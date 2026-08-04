import { apiFetch, type ApiSession, readStoredSession, storeSession } from './api';

type Listener = (session: ApiSession | null) => void;
const listeners = new Set<Listener>();
const publish = (session: ApiSession | null) => listeners.forEach((listener) => listener(session));

export const authApi = {
  getSession: readStoredSession,
  subscribe(listener: Listener) { listeners.add(listener); return () => { listeners.delete(listener); }; },
  async signIn(email: string, password: string) {
    const session = await apiFetch<ApiSession>('/v1/auth/sign-in', { method: 'POST', body: JSON.stringify({ email, password }) }, false);
    await storeSession(session); publish(session); return session;
  },
  async signUp(email: string, password: string) {
    return apiFetch<{ requiresEmailVerification: boolean }>('/v1/auth/sign-up', { method: 'POST', body: JSON.stringify({ email, password }) }, false);
  },
  requestPasswordReset(email: string) {
    return apiFetch<void>('/v1/auth/request-password-reset', { method: 'POST', body: JSON.stringify({ email, callbackUrl: 'booknest://update-password' }) }, false);
  },
  resetPassword(token: string, password: string) {
    return apiFetch<void>('/v1/auth/reset-password', { method: 'POST', body: JSON.stringify({ token, password }) }, false);
  },
  async signOut() {
    try { await apiFetch<void>('/v1/auth/sign-out', { method: 'POST' }); } finally { await storeSession(null); publish(null); }
  },
  async clearLocalSession() { await storeSession(null); publish(null); },
};
