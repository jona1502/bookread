import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

const configuredUrl = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '');
export const isApiConfigured = true;
export const apiUrl = configuredUrl || 'http://localhost:3000';
const keyStorage = (key: string) => ({
  get: () => Platform.OS === 'web' ? AsyncStorage.getItem(key) : SecureStore.getItemAsync(key),
  set: (value: string) => Platform.OS === 'web' ? AsyncStorage.setItem(key, value) : SecureStore.setItemAsync(key, value),
  remove: () => Platform.OS === 'web' ? AsyncStorage.removeItem(key) : SecureStore.deleteItemAsync(key),
});

const sessionStorage = keyStorage('shelvio-session');
/** Ablage aus der Zeit vor der Umbenennung; eine bestehende Anmeldung wird einmalig übernommen. */
const legacySessionStorage = keyStorage('booknest-session');

export type ApiSession = { sessionToken: string; user: { id: string; email: string } };

async function readSessionValue(): Promise<string | null> {
  const value = await sessionStorage.get();
  if (value) return value;
  const legacy = await legacySessionStorage.get();
  if (!legacy) return null;
  await sessionStorage.set(legacy);
  await legacySessionStorage.remove();
  return legacy;
}

export async function readStoredSession(): Promise<ApiSession | null> {
  const value = await readSessionValue();
  if (!value) return null;
  try { return JSON.parse(value) as ApiSession; } catch { await sessionStorage.remove(); return null; }
}

export async function storeSession(session: ApiSession | null): Promise<void> {
  if (session) await sessionStorage.set(JSON.stringify(session));
  else await sessionStorage.remove();
}

export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string) { super(message); }
}

export async function apiFetch<T>(path: string, init: RequestInit = {}, authenticated = true): Promise<T> {
  const session = authenticated ? await readStoredSession() : null;
  const response = await fetch(`${apiUrl}${path}`, {
    ...init,
    headers: {
      Accept: 'application/json',
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...(session ? { Authorization: `Bearer ${session.sessionToken}` } : {}),
      ...init.headers,
    },
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({ code: 'REQUEST_FAILED', message: response.statusText }));
    throw new ApiError(response.status, error.code || 'REQUEST_FAILED', error.message || response.statusText);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}
