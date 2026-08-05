import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { brand } from '@/constants/brand';

const configuredUrl = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '');
export const isApiConfigured = true;
export const apiUrl = configuredUrl || 'http://localhost:3000';

const getSessionValue = (key: string) => Platform.OS === 'web' ? AsyncStorage.getItem(key) : SecureStore.getItemAsync(key);
const setSessionValue = (key: string, value: string) => Platform.OS === 'web' ? AsyncStorage.setItem(key, value) : SecureStore.setItemAsync(key, value);
const removeSessionValue = (key: string) => Platform.OS === 'web' ? AsyncStorage.removeItem(key) : SecureStore.deleteItemAsync(key);

export type SubscriptionPlan = 'free' | 'plus' | 'family';
export type ApiUser = { id: string; name: string; email: string; subscriptionPlan: SubscriptionPlan };
export type ApiSession = { sessionToken: string; user: ApiUser };

let unauthorizedHandler: (() => void) | null = null;
export function setUnauthorizedHandler(handler: () => void): void { unauthorizedHandler = handler; }

export async function readStoredSession(): Promise<ApiSession | null> {
  let value = await getSessionValue(brand.storage.session);
  if (!value) {
    value = await getSessionValue(brand.legacyStorage.session);
    if (value) {
      await setSessionValue(brand.storage.session, value);
      await removeSessionValue(brand.legacyStorage.session);
    }
  }
  if (!value) return null;
  try { return JSON.parse(value) as ApiSession; }
  catch { await Promise.all([removeSessionValue(brand.storage.session), removeSessionValue(brand.legacyStorage.session)]); return null; }
}

export async function storeSession(session: ApiSession | null): Promise<void> {
  if (session) await setSessionValue(brand.storage.session, JSON.stringify(session));
  else await Promise.all([removeSessionValue(brand.storage.session), removeSessionValue(brand.legacyStorage.session)]);
}

export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string) { super(message); }
}

export async function apiFetch<T>(path: string, init: RequestInit = {}, authenticated = true): Promise<T> {
  const session = authenticated ? await readStoredSession() : null;
  const response = await fetch(`${apiUrl}${path}`, { ...init, headers: { Accept: 'application/json', ...(init.body ? { 'Content-Type': 'application/json' } : {}), ...(session ? { Authorization: `Bearer ${session.sessionToken}` } : {}), ...init.headers } });
  if (!response.ok) {
    const error = await response.json().catch(() => ({ code: 'REQUEST_FAILED', message: response.statusText }));
    if (authenticated && response.status === 401 && ['UNAUTHORIZED', 'SESSION_EXPIRED'].includes(error.code)) {
      await storeSession(null);
      unauthorizedHandler?.();
    }
    throw new ApiError(response.status, error.code || 'REQUEST_FAILED', error.message || response.statusText);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}
