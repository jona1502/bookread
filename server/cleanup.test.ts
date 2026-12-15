import { describe, expect, it } from 'vitest';
import { unverifiedAccountWhere, unverifiedTtlDays } from './cleanup';

describe('unverifiedTtlDays', () => {
  it('defaults to 7', () => expect(unverifiedTtlDays({})).toBe(7));
  it('reads env override', () => expect(unverifiedTtlDays({ UNVERIFIED_ACCOUNT_TTL_DAYS: '14' })).toBe(14));
  it.each(['abc', '0', '-3', '1.5', '', '400'])('falls back for invalid %j', (v) => expect(unverifiedTtlDays({ UNVERIFIED_ACCOUNT_TTL_DAYS: v })).toBe(7));
});

describe('unverifiedAccountWhere', () => {
  it('targets never-verified accounts older than the cutoff', () => {
    const now = new Date('2026-12-15T00:00:00Z');
    expect(unverifiedAccountWhere(now, 7)).toEqual({ firstVerifiedAt: null, createdAt: { lt: new Date('2026-12-08T00:00:00Z') } });
  });
});
