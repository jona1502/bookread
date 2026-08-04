import { describe, expect, it } from 'vitest';
import { parseAdminCredentials } from './admin-seed';

describe('parseAdminCredentials', () => {
  it('normalizes the configured admin email', () => {
    expect(parseAdminCredentials({ ADMIN_EMAIL: ' Admin@Shelvio.com ', ADMIN_PASSWORD: 'admin123' }))
      .toEqual({ status: 'ok', email: 'admin@shelvio.com', password: 'admin123' });
  });

  it('skips when either variable is missing', () => {
    expect(parseAdminCredentials({ ADMIN_EMAIL: 'admin@shelvio.com' }).status).toBe('skipped');
    expect(parseAdminCredentials({ ADMIN_PASSWORD: 'admin123' }).status).toBe('skipped');
    expect(parseAdminCredentials({}).status).toBe('skipped');
  });

  it('rejects a password the sign-in endpoint would refuse', () => {
    const result = parseAdminCredentials({ ADMIN_EMAIL: 'admin@shelvio.com', ADMIN_PASSWORD: 'short' });
    expect(result.status).toBe('invalid');
    expect(result.status === 'invalid' && result.reason).toContain('ADMIN_PASSWORD');
  });

  it('rejects a malformed email', () => {
    const result = parseAdminCredentials({ ADMIN_EMAIL: 'not-an-email', ADMIN_PASSWORD: 'admin123' });
    expect(result.status).toBe('invalid');
    expect(result.status === 'invalid' && result.reason).toContain('ADMIN_EMAIL');
  });
});
