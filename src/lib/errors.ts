import type { TFunction } from 'i18next';

const codeKeys: Record<string, string> = {
  EMAIL_NOT_VERIFIED: 'emailNotVerified',
  INVALID_CREDENTIALS: 'invalidCredentials',
  INVALID_PASSWORD: 'invalidPassword',
  INVALID_RESET_TOKEN: 'invalidToken',
  INVALID_VERIFICATION_TOKEN: 'invalidToken',
  INVALID_ISBN: 'invalidIsbn',
  ALREADY_EXISTS: 'alreadyExistsError',
  TIMEOUT: 'requestTimeout',
  NETWORK_ERROR: 'networkError',
};

export function alreadyExistsError() { return Object.assign(new Error('Book already exists'), { code: 'ALREADY_EXISTS' }); }
export function isUniqueConstraintError(error: unknown) { return /UNIQUE constraint failed|SQLITE_CONSTRAINT_UNIQUE|constraint failed/i.test((error as { message?: string } | null)?.message ?? ''); }

export function errorText(error: unknown, t: TFunction): string {
  const text = errorKey(error);
  if (text === 'genericError' && typeof __DEV__ !== 'undefined' && __DEV__) console.warn('Unmapped error shown as generic:', error);
  return t(text);
}

function errorKey(error: unknown): string {
  const e = error as { name?: string; message?: string; code?: string; status?: number } | null;
  if (e && typeof e === 'object') {
    if (e.code && codeKeys[e.code]) return codeKeys[e.code];
    if (e.status === 429) return 'rateLimited';
    if (e.status === 409) return 'alreadyExistsError';
    if (e.name === 'AbortError' || e.code === 'TIMEOUT') return 'requestTimeout';
    if (error instanceof TypeError || e.message === 'Network request failed') return 'networkError';
  }
  return 'genericError';
}
