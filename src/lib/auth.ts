import AsyncStorage from '@react-native-async-storage/async-storage';
import { brand } from '@/constants/brand';
import { ApiError, apiFetch, type ApiSession, type ApiUser, readStoredSession, setUnauthorizedHandler, storeSession } from './api';

type Listener = (session: ApiSession | null) => void;
const listeners = new Set<Listener>();
const publish = (session: ApiSession | null) => listeners.forEach((listener) => listener(session));
setUnauthorizedHandler(() => publish(null));

async function getValidatedSession(): Promise<ApiSession | null> {
  const session = await readStoredSession();
  if (!session) return null;
  try {
    const { user } = await apiFetch<{ user: ApiUser }>('/v1/auth/me');
    const refreshed = { ...session, user };
    await storeSession(refreshed);
    return refreshed;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    return session;
  }
}

export const authApi = {
  getSession: getValidatedSession,
  subscribe(listener: Listener) { listeners.add(listener); return () => { listeners.delete(listener); }; },
  async signIn(email: string, password: string) { const session = await apiFetch<ApiSession>('/v1/auth/sign-in', { method: 'POST', body: JSON.stringify({ email, password }) }, false); await storeSession(session); await AsyncStorage.removeItem(brand.storage.guestMode); publish(session); return session; },
  async signUp(name: string, email: string, password: string) { return apiFetch<{ requiresEmailVerification: boolean }>('/v1/auth/sign-up', { method: 'POST', body: JSON.stringify({ name, email, password }) }, false); },
  requestPasswordReset(email: string) { return apiFetch<void>('/v1/auth/request-password-reset', { method: 'POST', body: JSON.stringify({ email }) }, false); },
  verifyEmail(token: string) { return apiFetch<void>('/v1/auth/verify-email', { method: 'POST', body: JSON.stringify({ token }) }, false); },
  resendVerification(email: string) { return apiFetch<void>('/v1/auth/resend-verification', { method: 'POST', body: JSON.stringify({ email }) }, false); },
  resetPassword(token: string, password: string) { return apiFetch<void>('/v1/auth/reset-password', { method: 'POST', body: JSON.stringify({ token, password }) }, false); },
  async updateProfile(name: string, email: string, currentPassword?: string) {
    const result = await apiFetch<{ user: ApiUser; emailVerificationRequired?: boolean }>('/v1/account/profile', { method: 'PATCH', body: JSON.stringify({ name, email, currentPassword: currentPassword || undefined }) });
    const session = await readStoredSession(); if (!session) throw new Error('Authentication required');
    const nextSession = { ...session, user: result.user }; await storeSession(nextSession); publish(nextSession); return { user: result.user, emailVerificationRequired: result.emailVerificationRequired === true };
  },
  changePassword(currentPassword: string, newPassword: string) { return apiFetch<void>('/v1/account/password', { method: 'PATCH', body: JSON.stringify({ currentPassword, newPassword }) }); },
  async signOut() { try { await apiFetch<void>('/v1/auth/sign-out', { method: 'POST' }); } finally { await storeSession(null); publish(null); } },
  async signOutEverywhere() { await apiFetch<void>('/v1/auth/sign-out-all', { method: 'POST' }); await storeSession(null); publish(null); },
  async clearLocalSession() { await storeSession(null); publish(null); },
};
