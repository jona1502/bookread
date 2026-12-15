import 'dotenv/config';
import { setInterval } from 'node:timers';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import { z, ZodError } from 'zod';
import { prisma } from './prisma';
import { hashPassword, newToken, tokenHash, verifyPassword } from './security';
import { HttpError, metadataSource, readingStatus, requireUser, serializeBook } from './http';
import { cacheTtlMs, lookupMetadataByIsbn } from './book-metadata';
import { validIsbn13 } from './isbn';
import { seedAdminUser } from './admin-seed';
import { sendAuthMail } from './mail';
import { booksToCsv } from './csv';
import { unverifiedAccountWhere, unverifiedTtlDays } from './cleanup';

const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:3001').split(',').map((value) => value.trim()).filter(Boolean);
// nginx overwrites X-Forwarded-For with the real client IP; only trust private/docker hops.
const trustProxy = (process.env.TRUST_PROXY || '127.0.0.1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16').split(',').map((value) => value.trim()).filter(Boolean);
const app = Fastify({ logger: { redact: ['req.headers.authorization', 'req.headers.cookie'] }, trustProxy, bodyLimit: 256 * 1024 });
app.register(cors, { origin: allowedOrigins, credentials: false });
app.register(helmet);
app.register(rateLimit, { max: 120, timeWindow: '1 minute' });

const emailSchema = z.string().email().transform((value) => value.trim().toLowerCase());
const credentialsSchema = z.object({ email: emailSchema, password: z.string().min(8).max(128) });
const signUpSchema = credentialsSchema.extend({ name: z.string().trim().min(1).max(100) });
const statusSchema = z.enum(['unread', 'reading', 'read', 'paused']);
const sourceSchema = z.enum(['google_books', 'open_library', 'dnb', 'manual']);
const bookSchema = z.object({
  isbn13: z.string().regex(/^97[89]\d{10}$/), isbn10: z.string().nullable().optional(), title: z.string().trim().min(1).max(500),
  authors: z.array(z.string().trim().min(1)).max(30).default([]), publisher: z.string().trim().max(300).nullable().optional(),
  publishedDate: z.string().trim().max(40).nullable().optional(), language: z.string().trim().max(20).nullable().optional(),
  description: z.string().trim().max(20000).nullable().optional(), coverUrl: z.string().url().max(2000).transform((value) => value.replace(/^http:\/\//i, 'https://')).refine((value) => value.startsWith('https://'), 'coverUrl must be an https URL').nullable().optional(),
  source: sourceSchema.default('manual'), status: statusSchema.default('unread'), notes: z.string().max(20000).default(''),
});

async function createSession(user: { id: string; name: string; email: string }, client: 'web' | 'app' = 'app') {
  const sessionToken = newToken();
  const envName = client === 'web' ? 'WEB_SESSION_TTL_DAYS' : 'SESSION_TTL_DAYS';
  const days = Number(process.env[envName] || (client === 'web' ? 7 : 30));
  if (!Number.isInteger(days) || days < 1 || days > 365) throw new Error(`${envName} must be an integer between 1 and 365`);
  const expiresAt = new Date(Date.now() + days * 86400000);
  await prisma.session.create({ data: { userId: user.id, tokenHash: tokenHash(sessionToken), expiresAt } });
  return { sessionToken, expiresAt: expiresAt.toISOString(), user: { id: user.id, name: user.name, email: user.email } };
}

app.setErrorHandler((error, _request, reply) => {
  if (error instanceof ZodError) return reply.status(400).send({ code: 'VALIDATION_ERROR', message: 'Invalid request', fieldErrors: error.flatten().fieldErrors });
  if (error instanceof HttpError) return reply.status(error.statusCode).send({ code: error.code, message: error.message });
  const databaseCode = (error as { code?: string }).code;
  if (databaseCode === 'P2002') return reply.status(409).send({ code: 'ALREADY_EXISTS', message: 'Resource already exists' });
  // Fastify and its plugins (rate limit, body parser) attach a 4xx statusCode; keep it instead of turning it into a 500.
  const statusCode = (error as { statusCode?: number }).statusCode;
  if (statusCode === 429) return reply.status(429).send({ code: 'RATE_LIMITED', message: 'Too many requests' });
  if (statusCode && statusCode >= 400 && statusCode < 500) return reply.status(statusCode).send({ code: 'BAD_REQUEST', message: 'Invalid request' });
  app.log.error(error);
  return reply.status(500).send({ code: 'INTERNAL_ERROR', message: 'Internal server error' });
});

app.addHook('onSend', async (request, reply) => {
  if (request.url.startsWith('/v1/')) reply.header('Cache-Control', 'no-store');
});

app.get('/health/live', async () => ({ status: 'ok' }));
app.get('/health/ready', async () => { await prisma.$queryRaw`SELECT 1`; return { status: 'ready' }; });

app.post('/v1/auth/sign-up', { config: { rateLimit: { max: 10, timeWindow: '1 minute' } } }, async (request, reply) => {
  const input = signUpSchema.parse(request.body);
  const user = await prisma.user.create({ data: { name: input.name, email: input.email, passwordHash: await hashPassword(input.password), emailVerified: false } });
  const token = newToken();
  await prisma.emailVerification.create({ data: { userId: user.id, tokenHash: tokenHash(token), expiresAt: new Date(Date.now() + 24 * 3600000) } });
  try { await sendAuthMail(user.email, token, 'verify'); } catch (error) { await prisma.user.delete({ where: { id: user.id } }); throw error; }
  reply.status(201); return { requiresEmailVerification: true };
});

app.post('/v1/auth/verify-email', { config: { rateLimit: { max: 10, timeWindow: '15 minutes' } } }, async (request, reply) => {
  const { token } = z.object({ token: z.string().min(20) }).parse(request.body);
  const verification = await prisma.emailVerification.findUnique({ where: { tokenHash: tokenHash(token) } });
  if (!verification || verification.usedAt || verification.expiresAt <= new Date()) throw new HttpError(400, 'INVALID_VERIFICATION_TOKEN', 'Verification token is invalid or expired');
  await prisma.$transaction([
    prisma.user.update({ where: { id: verification.userId }, data: { emailVerified: true } }),
    prisma.user.updateMany({ where: { id: verification.userId, firstVerifiedAt: null }, data: { firstVerifiedAt: new Date() } }),
    prisma.emailVerification.update({ where: { id: verification.id }, data: { usedAt: new Date() } }),
  ]);
  reply.status(204).send();
});

app.post('/v1/auth/resend-verification', { config: { rateLimit: { max: 3, timeWindow: '15 minutes' } } }, async (request, reply) => {
  const { email } = z.object({ email: emailSchema }).parse(request.body);
  const user = await prisma.user.findUnique({ where: { email } });
  if (user && !user.emailVerified) {
    const token = newToken();
    await prisma.emailVerification.create({ data: { userId: user.id, tokenHash: tokenHash(token), expiresAt: new Date(Date.now() + 24 * 3600000) } });
    await sendAuthMail(user.email, token, 'verify');
  }
  reply.status(204).send();
});

app.post('/v1/auth/sign-in', { config: { rateLimit: { max: 10, timeWindow: '1 minute' } } }, async (request) => {
  const input = credentialsSchema.extend({ client: z.enum(['web', 'app']).default('app') }).parse(request.body);
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  if (!user || !await verifyPassword(input.password, user.passwordHash)) throw new HttpError(401, 'INVALID_CREDENTIALS', 'Invalid email or password');
  if (!user.emailVerified) throw new HttpError(403, 'EMAIL_NOT_VERIFIED', 'Email address is not verified');
  return createSession(user, input.client);
});

app.get('/v1/auth/me', async (request) => {
  const { user } = await requireUser(request);
  return { user: { id: user.id, name: user.name, email: user.email } };
});

app.post('/v1/auth/sign-out', async (request, reply) => {
  const { session } = await requireUser(request); await prisma.session.delete({ where: { id: session.id } }); reply.status(204).send();
});

app.post('/v1/auth/sign-out-all', async (request, reply) => {
  const { user } = await requireUser(request); await prisma.session.deleteMany({ where: { userId: user.id } }); reply.status(204).send();
});

app.post('/v1/auth/request-password-reset', { config: { rateLimit: { max: 5, timeWindow: '15 minutes' } } }, async (request, reply) => {
  const input = z.object({ email: z.string().email().transform((value) => value.trim().toLowerCase()) }).parse(request.body);
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  if (user) {
    const token = newToken();
    await prisma.passwordReset.create({ data: { userId: user.id, tokenHash: tokenHash(token), expiresAt: new Date(Date.now() + 3600000) } });
    await sendAuthMail(user.email, token, 'reset');
  }
  reply.status(204).send();
});

app.post('/v1/auth/reset-password', async (request, reply) => {
  const input = z.object({ token: z.string().min(20), password: z.string().min(8).max(128) }).parse(request.body);
  const reset = await prisma.passwordReset.findUnique({ where: { tokenHash: tokenHash(input.token) } });
  if (!reset || reset.usedAt || reset.expiresAt <= new Date()) throw new HttpError(400, 'INVALID_RESET_TOKEN', 'Reset token is invalid or expired');
  const passwordHash = await hashPassword(input.password);
  await prisma.$transaction([
    prisma.user.update({ where: { id: reset.userId }, data: { passwordHash } }),
    prisma.passwordReset.update({ where: { id: reset.id }, data: { usedAt: new Date() } }),
    prisma.session.deleteMany({ where: { userId: reset.userId } }),
  ]);
  reply.status(204).send();
});

app.get('/v1/books', async (request) => {
  const { user } = await requireUser(request);
  return (await prisma.book.findMany({ where: { userId: user.id }, orderBy: { createdAt: 'desc' } })).map(serializeBook);
});

app.get('/v1/books/by-isbn/:isbn13', async (request) => {
  const { user } = await requireUser(request); const { isbn13 } = z.object({ isbn13: z.string() }).parse(request.params);
  if (!validIsbn13(isbn13)) throw new HttpError(400, 'INVALID_ISBN', 'Invalid ISBN-13');
  const book = await prisma.book.findUnique({ where: { userId_isbn13: { userId: user.id, isbn13 } } });
  return book ? serializeBook(book) : null;
});

app.get('/v1/books/:id', async (request) => {
  const { user } = await requireUser(request); const { id } = z.object({ id: z.string().uuid() }).parse(request.params);
  const book = await prisma.book.findFirst({ where: { id, userId: user.id } });
  if (!book) throw new HttpError(404, 'BOOK_NOT_FOUND', 'Book not found'); return serializeBook(book);
});

app.post('/v1/books', async (request, reply) => {
  const { user } = await requireUser(request); const input = bookSchema.parse(request.body);
  if (!validIsbn13(input.isbn13)) throw new HttpError(400, 'INVALID_ISBN', 'Invalid ISBN-13');
  const book = await prisma.book.create({ data: {
    userId: user.id, isbn13: input.isbn13, isbn10: input.isbn10, title: input.title, authors: input.authors,
    publisher: input.publisher, publishedDate: input.publishedDate, language: input.language, description: input.description,
    coverUrl: input.coverUrl, metadataSource: metadataSource[input.source], status: readingStatus[input.status], notes: input.notes,
  } });
  reply.status(201); return serializeBook(book);
});

app.patch('/v1/books/:id', async (request) => {
  const { user } = await requireUser(request); const { id } = z.object({ id: z.string().uuid() }).parse(request.params); const input = bookSchema.parse(request.body);
  if (!validIsbn13(input.isbn13)) throw new HttpError(400, 'INVALID_ISBN', 'Invalid ISBN-13');
  const result = await prisma.book.updateMany({ where: { id, userId: user.id }, data: {
    isbn13: input.isbn13, isbn10: input.isbn10, title: input.title, authors: input.authors, publisher: input.publisher,
    publishedDate: input.publishedDate, language: input.language, description: input.description, coverUrl: input.coverUrl,
    metadataSource: metadataSource[input.source], status: readingStatus[input.status], notes: input.notes,
  } });
  if (!result.count) throw new HttpError(404, 'BOOK_NOT_FOUND', 'Book not found');
  return serializeBook(await prisma.book.findFirstOrThrow({ where: { id, userId: user.id } }));
});

app.delete('/v1/books/:id', async (request, reply) => {
  const { user } = await requireUser(request); const { id } = z.object({ id: z.string().uuid() }).parse(request.params);
  const result = await prisma.book.deleteMany({ where: { id, userId: user.id } });
  if (!result.count) throw new HttpError(404, 'BOOK_NOT_FOUND', 'Book not found'); reply.status(204).send();
});

app.post('/v1/books/lookup', { config: { rateLimit: { max: 30, timeWindow: '15 minutes' } } }, async (request) => {
  const { isbn13 } = z.object({ isbn13: z.string() }).parse(request.body);
  if (!validIsbn13(isbn13)) throw new HttpError(400, 'INVALID_ISBN', 'Invalid ISBN-13');
  const cached = await prisma.bookMetadataCache.findUnique({ where: { isbn13 } });
  if (cached && Date.now() - cached.fetchedAt.getTime() < cacheTtlMs(cached.payload)) return cached.payload;
  const result = await lookupMetadataByIsbn(isbn13, request.log);
  const found = result.status === 'found';
  const payload = { found, ...(found && result.partial ? { partial: true } : {}), book: found ? result.book : { isbn13, title: '', authors: [], source: 'manual' } };
  if (result.status !== 'error') await prisma.bookMetadataCache.upsert({ where: { isbn13 }, update: { payload, fetchedAt: new Date() }, create: { isbn13, payload } });
  return payload;
});

app.post('/v1/books/import', async (request) => {
  const { user } = await requireUser(request);
  const input = z.object({ books: z.array(bookSchema.extend({ resolution: z.enum(['guest', 'cloud']).default('guest') })).max(500) }).parse(request.body);
  if (input.books.some((book) => !validIsbn13(book.isbn13))) throw new HttpError(400, 'INVALID_ISBN', 'Invalid ISBN-13');
  let imported = 0; let replaced = 0; let skipped = 0;
  await prisma.$transaction(async (tx) => {
    for (const book of input.books) {
      const existing = await tx.book.findUnique({ where: { userId_isbn13: { userId: user.id, isbn13: book.isbn13 } } });
      if (existing && book.resolution === 'cloud') { skipped++; continue; }
      const data = { isbn10: book.isbn10, title: book.title, authors: book.authors, publisher: book.publisher, publishedDate: book.publishedDate, language: book.language, description: book.description, coverUrl: book.coverUrl, metadataSource: metadataSource[book.source], status: readingStatus[book.status], notes: book.notes };
      if (existing) { await tx.book.update({ where: { id: existing.id }, data }); replaced++; }
      else { await tx.book.create({ data: { ...data, userId: user.id, isbn13: book.isbn13 } }); imported++; }
    }
  });
  return { imported, replaced, skipped };
});

app.get('/v1/account/export', async (request, reply) => {
  const { user } = await requireUser(request);
  const { format } = z.object({ format: z.enum(['json', 'csv']).default('json') }).parse(request.query);
  const books = (await prisma.book.findMany({ where: { userId: user.id }, orderBy: { createdAt: 'desc' } })).map(serializeBook);
  const date = new Date().toISOString().slice(0, 10);
  reply.header('Content-Disposition', `attachment; filename="bookread-export-${date}.${format}"`);
  if (format === 'csv') return reply.type('text/csv; charset=utf-8').send(booksToCsv(books));
  return { exportedAt: new Date().toISOString(), user: { name: user.name, email: user.email, createdAt: user.createdAt }, books };
});

app.patch('/v1/account/profile', async (request) => {
  const { user } = await requireUser(request);
  const input = z.object({
    name: z.string().trim().min(1).max(100),
    email: emailSchema,
    currentPassword: z.string().max(128).optional(),
  }).parse(request.body);
  if (input.email !== user.email && (!input.currentPassword || !await verifyPassword(input.currentPassword, user.passwordHash))) {
    throw new HttpError(401, 'INVALID_PASSWORD', 'Current password is incorrect');
  }
  const emailChanged = input.email !== user.email;
  const updated = await prisma.user.update({
    where: { id: user.id },
    data: emailChanged ? { name: input.name, email: input.email, emailVerified: false } : { name: input.name },
  });
  if (emailChanged) {
    // Re-verify the new address; existing sessions stay valid, next sign-in requires verification.
    try {
      const token = newToken();
      await prisma.emailVerification.create({ data: { userId: user.id, tokenHash: tokenHash(token), expiresAt: new Date(Date.now() + 24 * 3600000) } });
      await sendAuthMail(updated.email, token, 'verify');
    } catch (error) {
      await prisma.user.update({ where: { id: user.id }, data: { email: user.email, emailVerified: user.emailVerified } });
      throw error;
    }
  }
  return { user: { id: updated.id, name: updated.name, email: updated.email }, emailVerificationRequired: emailChanged };
});

app.patch('/v1/account/password', {
  config: { rateLimit: { max: 5, timeWindow: '15 minutes' } },
}, async (request, reply) => {
  const { user, session } = await requireUser(request);
  const input = z.object({
    currentPassword: z.string().min(8).max(128),
    newPassword: z.string().min(8).max(128),
  }).parse(request.body);
  if (!await verifyPassword(input.currentPassword, user.passwordHash)) {
    throw new HttpError(401, 'INVALID_PASSWORD', 'Current password is incorrect');
  }
  const passwordHash = await hashPassword(input.newPassword);
  await prisma.$transaction([
    prisma.user.update({ where: { id: user.id }, data: { passwordHash } }),
    prisma.session.deleteMany({ where: { userId: user.id, id: { not: session.id } } }),
  ]);
  reply.status(204).send();
});

app.delete('/v1/account', {
  config: { rateLimit: { max: 5, timeWindow: '15 minutes' } },
}, async (request, reply) => {
  const { user } = await requireUser(request);
  const input = z.object({ password: z.string().min(1).max(128) }).parse(request.body);
  if (!await verifyPassword(input.password, user.passwordHash)) {
    throw new HttpError(401, 'INVALID_PASSWORD', 'Current password is incorrect');
  }
  await prisma.user.delete({ where: { id: user.id } });
  reply.status(204).send();
});

const port = Number(process.env.API_PORT || 3000);

function validateProductionEnvironment() {
  if (process.env.NODE_ENV !== 'production') return;
  for (const key of ['DATABASE_URL', 'PUBLIC_APP_URL', 'RESEND_API_KEY', 'MAIL_FROM', 'CORS_ORIGINS']) if (!process.env[key]) throw new Error(`${key} is required in production`);
  if (!process.env.PUBLIC_APP_URL?.startsWith('https://')) throw new Error('PUBLIC_APP_URL must use HTTPS in production');
  if (allowedOrigins.some((origin) => !origin.startsWith('https://'))) throw new Error('All production CORS origins must use HTTPS');
}

async function start() {
  try {
    validateProductionEnvironment();
    const admin = await seedAdminUser();
    if (admin.status === 'invalid') app.log.warn({ reason: admin.reason }, 'Admin account not seeded');
    else if (admin.status !== 'skipped') app.log.info({ email: admin.email, status: admin.status }, 'Admin account ready');
  } catch (error) {
    app.log.warn({ err: error }, 'Admin account could not be seeded; API starts anyway');
  }
  await app.listen({ port, host: '0.0.0.0' });
  const cleanup = setInterval(async () => {
    try {
      const now = new Date();
      const [, , , removed] = await prisma.$transaction([
        prisma.session.deleteMany({ where: { expiresAt: { lt: now } } }),
        prisma.passwordReset.deleteMany({ where: { OR: [{ expiresAt: { lt: now } }, { usedAt: { not: null } }] } }),
        prisma.emailVerification.deleteMany({ where: { OR: [{ expiresAt: { lt: now } }, { usedAt: { not: null } }] } }),
        prisma.user.deleteMany({ where: unverifiedAccountWhere(now, unverifiedTtlDays(process.env)) }),
      ]);
      if (removed.count > 0) app.log.info({ count: removed.count }, 'Deleted never-verified accounts');
    } catch (error) { app.log.warn({ err: error }, 'Expired authentication data cleanup failed'); }
  }, 6 * 3600000);
  (cleanup as unknown as NodeJS.Timeout).unref();
}

start().catch((error) => {
  app.log.error(error);
  process.exit(1);
});

const shutdown = async () => { await app.close(); await prisma.$disconnect(); process.exit(0); };
process.on('SIGINT', shutdown); process.on('SIGTERM', shutdown);
