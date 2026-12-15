import { z } from 'zod';
import { prisma } from './prisma';
import { hashPassword, verifyPassword } from './security';

const adminSchema = z.object({
  email: z.string().email().transform((value) => value.trim().toLowerCase()),
  password: z.string().min(8).max(128),
});

export type AdminEnv = { ADMIN_EMAIL?: string; ADMIN_PASSWORD?: string };

export type AdminCredentials =
  | { status: 'skipped' }
  | { status: 'invalid'; reason: string }
  | { status: 'ok'; email: string; password: string };

export type AdminSeedResult = { status: 'skipped' | 'invalid' | 'created' | 'updated' | 'unchanged'; email?: string; reason?: string };

/** Liest ADMIN_EMAIL/ADMIN_PASSWORD und prüft sie gegen dieselben Regeln wie die Anmeldung. */
export function parseAdminCredentials(env: AdminEnv): AdminCredentials {
  const email = env.ADMIN_EMAIL?.trim();
  const password = env.ADMIN_PASSWORD;
  if (!email || !password) return { status: 'skipped' };
  const parsed = adminSchema.safeParse({ email, password });
  if (parsed.success) return { status: 'ok', ...parsed.data };
  const issue = parsed.error.issues[0];
  return { status: 'invalid', reason: `ADMIN_${issue.path[0] === 'email' ? 'EMAIL' : 'PASSWORD'}: ${issue.message}` };
}

/**
 * Legt den in ADMIN_EMAIL/ADMIN_PASSWORD hinterlegten Account beim API-Start an
 * und hält sein Passwort mit der Umgebung synchron, damit die Anmeldung in Web
 * und Mobile ohne vorherige Registrierung funktioniert.
 */
export async function seedAdminUser(env: AdminEnv = process.env as AdminEnv): Promise<AdminSeedResult> {
  const credentials = parseAdminCredentials(env);
  if (credentials.status !== 'ok') return credentials;

  const existing = await prisma.user.findUnique({ where: { email: credentials.email } });
  if (!existing) {
    await prisma.user.create({ data: { email: credentials.email, passwordHash: await hashPassword(credentials.password), emailVerified: true, firstVerifiedAt: new Date() } });
    return { status: 'created', email: credentials.email };
  }
  if (await verifyPassword(credentials.password, existing.passwordHash)) return { status: 'unchanged', email: credentials.email };

  const passwordHash = await hashPassword(credentials.password);
  await prisma.$transaction([
    prisma.user.update({ where: { id: existing.id }, data: { passwordHash, emailVerified: true, firstVerifiedAt: existing.firstVerifiedAt ?? new Date() } }),
    prisma.session.deleteMany({ where: { userId: existing.id } }),
  ]);
  return { status: 'updated', email: credentials.email };
}
