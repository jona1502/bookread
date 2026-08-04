import { describe, expect, it } from 'vitest';
import { hashPassword, newToken, tokenHash, verifyPassword } from './security';

describe('server security helpers', () => {
  it('hashes passwords with a unique salt and verifies them', async () => {
    const first = await hashPassword('Testpass123!');
    const second = await hashPassword('Testpass123!');
    expect(first).not.toBe(second);
    await expect(verifyPassword('Testpass123!', first)).resolves.toBe(true);
    await expect(verifyPassword('wrong password', first)).resolves.toBe(false);
  });

  it('creates opaque tokens and stable one-way token hashes', () => {
    const token = newToken();
    expect(token.length).toBeGreaterThan(30);
    expect(tokenHash(token)).toBe(tokenHash(token));
    expect(tokenHash(token)).not.toContain(token);
  });
});
