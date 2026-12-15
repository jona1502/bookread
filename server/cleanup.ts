export const DEFAULT_UNVERIFIED_TTL_DAYS = 7;

export function unverifiedTtlDays(env: Record<string, string | undefined>): number {
  const raw = env.UNVERIFIED_ACCOUNT_TTL_DAYS;
  if (raw === undefined || raw.trim() === '') return DEFAULT_UNVERIFIED_TTL_DAYS;
  const days = Number(raw);
  return Number.isInteger(days) && days >= 1 && days <= 365 ? days : DEFAULT_UNVERIFIED_TTL_DAYS;
}

// Only accounts that never completed a verification (firstVerifiedAt IS NULL) are removed.
// emailVerified=false alone is not safe: an e-mail change resets it on established accounts.
export function unverifiedAccountWhere(now: Date, ttlDays: number) {
  return { firstVerifiedAt: null, createdAt: { lt: new Date(now.getTime() - ttlDays * 86_400_000) } };
}
