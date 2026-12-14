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

export function errorText(error: unknown, t: TFunction): string {
  const e = error as { name?: string; message?: string; code?: string; status?: number } | null;
  if (e && typeof e === 'object') {
    if (e.code && codeKeys[e.code]) return t(codeKeys[e.code]);
    if (e.status === 429) return t('rateLimited');
    if (e.status === 409) return t('alreadyExistsError');
    if (e.name === 'AbortError' || e.code === 'TIMEOUT') return t('requestTimeout');
    if (error instanceof TypeError || e.message === 'Network request failed') return t('networkError');
  }
  return t('genericError');
}
