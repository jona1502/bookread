import * as Sentry from '@sentry/react-native';

const dsn = process.env.EXPO_PUBLIC_SENTRY_DSN;

export const navigationIntegration = Sentry.reactNavigationIntegration();

const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const BEARER_RE = /Bearer\s+[A-Za-z0-9._~+/=-]+/gi;
const SENSITIVE_HEADERS = ['authorization', 'cookie', 'set-cookie', 'x-session-token'];

function scrubString(value: string) {
  return value.replace(BEARER_RE, 'Bearer [redacted]').replace(EMAIL_RE, '[email]');
}

function scrubDeep<T>(value: T): T {
  if (typeof value === 'string') return scrubString(value) as T;
  if (Array.isArray(value)) return value.map(scrubDeep) as T;
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
      out[key] = /token|password|authorization/i.test(key) ? '[redacted]' : scrubDeep(item);
    }
    return out as T;
  }
  return value;
}

export function scrubEvent<T extends Sentry.ErrorEvent>(event: T): T {
  const scrubbed = scrubDeep(event);
  delete scrubbed.user;
  if (scrubbed.request) {
    delete scrubbed.request.data;
    delete scrubbed.request.cookies;
    if (scrubbed.request.headers) {
      for (const name of Object.keys(scrubbed.request.headers)) {
        if (SENSITIVE_HEADERS.includes(name.toLowerCase())) delete scrubbed.request.headers[name];
      }
    }
  }
  return scrubbed;
}

if (dsn) {
  Sentry.init({
    dsn,
    enabled: !__DEV__,
    environment: process.env.EXPO_PUBLIC_APP_ENV || 'production',
    sendDefaultPii: false,
    tracesSampleRate: 0.1,
    integrations: [navigationIntegration],
    beforeSend: scrubEvent,
    beforeBreadcrumb: (breadcrumb) => scrubDeep(breadcrumb),
  });
}

export { Sentry };
