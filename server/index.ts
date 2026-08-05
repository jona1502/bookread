import 'dotenv/config';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import { z, ZodError } from 'zod';
import { prisma } from './prisma';
import { hashPassword, newToken, tokenHash, verifyPassword } from './security';
import { HttpError, metadataSource, readingStatus, requireUser, serializeBook } from './http';
import { lookupMetadataByIsbn } from './book-metadata';
import { validIsbn13 } from './isbn';
import { seedAdminUser } from './admin-seed';

const app = Fastify({ logger: true, trustProxy: true });
app.register(cors, { origin: true, credentials: false });
app.register(helmet);
app.register(rateLimit, { max: 120, timeWindow: '1 minute' });

const emailSchema = z.string().email().transform((value) => value.trim().toLowerCase());
const credentialsSchema = z.object({ email: emailSchema, password: z.string().min(8).max(128) });
const signUpSchema = credentialsSchema.extend({ name: z.string().trim().min(1).max(100) });
const statusSchema = z.enum(['unread', 'reading', 'read', 'paused']);
const sourceSchema = z.enum(['google_books', 'open_library', 'manual']);
const bookSchema = z.object({
  isbn13: z.string().regex(/^97[89]\d{10}$/), isbn10: z.string().nullable().optional(), title: z.string().trim().min(1).max(500),
  authors: z.array(z.string().trim().min(1)).max(30).default([]), publisher: z.string().trim().max(300).nullable().optional(),
  publishedDate: z.string().trim().max(40).nullable().optional(), language: z.string().trim().max(20).nullable().optional(),
  description: z.string().trim().max(20000).nullable().optional(), coverUrl: z.string().url().max(2000).nullable().optional(),
  source: sourceSchema.default('manual'), status: statusSchema.default('unread'), notes: z.string().max(20000).default(''),
});

async function createSession(user: { id: string; name: string; email: string; subscriptionPlan: string }) {
  const sessionToken = newToken();
  const days = Number(process.env.SESSION_TTL_DAYS || 30);
  await prisma.session.create({ data: { userId: user.id, tokenHash: tokenHash(sessionToken), expiresAt: new Date(Date.now() + days * 86400000) } });
  return { sessionToken, user: { id: user.id, name: user.name, email: user.email, subscriptionPlan: user.subscriptionPlan.toLowerCase() } };
}

app.setErrorHandler((error, _request, reply) => {
  if (error instanceof ZodError) return reply.status(400).send({ code: 'VALIDATION_ERROR', message: 'Invalid request', fieldErrors: error.flatten().fieldErrors });
  if (error instanceof HttpError) return reply.status(error.statusCode).send({ code: error.code, message: error.message });
  const databaseCode = (error as { code?: string }).code;
  if (databaseCode === 'P2002') return reply.status(409).send({ code: 'ALREADY_EXISTS', message: 'Resource already exists' });
  app.log.error(error);
  return reply.status(500).send({ code: 'INTERNAL_ERROR', message: 'Internal server error' });
});

app.get('/health/live', async () => ({ status: 'ok' }));
app.get('/health/ready', async () => { await prisma.$queryRaw`SELECT 1`; return { status: 'ready' }; });

app.post('/v1/auth/sign-up', { config: { rateLimit: { max: 10, timeWindow: '1 minute' } } }, async (request, reply) => {
  const input = signUpSchema.parse(request.body);
  const user = await prisma.user.create({ data: { name: input.name, email: input.email, passwordHash: await hashPassword(input.password) } });
  reply.status(201); return { requiresEmailVerification: !user.emailVerified };
});

app.post('/v1/auth/sign-in', { config: { rateLimit: { max: 10, timeWindow: '1 minute' } } }, async (request) => {
  const input = credentialsSchema.parse(request.body);
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  if (!user || !await verifyPassword(input.password, user.passwordHash)) throw new HttpError(401, 'INVALID_CREDENTIALS', 'Invalid email or password');
  return createSession(user);
});

app.get('/v1/auth/me', async (request) => {
  const { user } = await requireUser(request);
  return { user: { id: user.id, name: user.name, email: user.email, subscriptionPlan: user.subscriptionPlan.toLowerCase() } };
});

app.post('/v1/auth/sign-out', async (request, reply) => {
  const { session } = await requireUser(request); await prisma.session.delete({ where: { id: session.id } }); reply.status(204).send();
});

app.post('/v1/auth/request-password-reset', { config: { rateLimit: { max: 5, timeWindow: '15 minutes' } } }, async (request, reply) => {
  const input = z.object({ email: z.string().email().transform((value) => value.trim().toLowerCase()), callbackUrl: z.string().startsWith('bookstate://') }).parse(request.body);
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  if (user) {
    const token = newToken();
    await prisma.passwordReset.create({ data: { userId: user.id, tokenHash: tokenHash(token), expiresAt: new Date(Date.now() + 3600000) } });
    if (process.env.NODE_ENV !== 'production') app.log.info({ resetUrl: `${input.callbackUrl}?token=${encodeURIComponent(token)}` }, 'Development password reset link');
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

app.post('/v1/books/lookup', async (request) => {
  await requireUser(request);
  const { isbn13 } = z.object({ isbn13: z.string() }).parse(request.body);
  if (!validIsbn13(isbn13)) throw new HttpError(400, 'INVALID_ISBN', 'Invalid ISBN-13');
  const cached = await prisma.bookMetadataCache.findUnique({ where: { isbn13 } });
  if (cached && Date.now() - cached.fetchedAt.getTime() < 30 * 86400000) return cached.payload;
  const book = await lookupMetadataByIsbn(isbn13);
  const payload = { found: Boolean(book), book: book ?? { isbn13, title: '', authors: [], source: 'manual' } };
  await prisma.bookMetadataCache.upsert({ where: { isbn13 }, update: { payload, fetchedAt: new Date() }, create: { isbn13, payload } }); return payload;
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
  const updated = await prisma.user.update({
    where: { id: user.id },
    data: { name: input.name, email: input.email },
  });
  return { user: { id: updated.id, name: updated.name, email: updated.email, subscriptionPlan: updated.subscriptionPlan.toLowerCase() } };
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

app.delete('/v1/account', async (request, reply) => {
  const { user } = await requireUser(request); await prisma.user.delete({ where: { id: user.id } }); reply.status(204).send();
});

const port = Number(process.env.API_PORT || 3000);

async function start() {
  try {
    const admin = await seedAdminUser();
    if (admin.status === 'invalid') app.log.warn({ reason: admin.reason }, 'Admin account not seeded');
    else if (admin.status !== 'skipped') app.log.info({ email: admin.email, status: admin.status }, 'Admin account ready');
  } catch (error) {
    app.log.warn({ err: error }, 'Admin account could not be seeded; API starts anyway');
  }
  await app.listen({ port, host: '0.0.0.0' });
}

start().catch((error) => {
  app.log.error(error);
  process.exit(1);
});

const shutdown = async () => { await app.close(); await prisma.$disconnect(); process.exit(0); };
process.on('SIGINT', shutdown); process.on('SIGTERM', shutdown);
