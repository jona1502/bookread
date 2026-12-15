import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { brand } from '@/constants/brand';

const configuredUrl = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '');
export const isApiConfigured = Boolean(configuredUrl) || __DEV__;
export const apiUrl = configuredUrl || (__DEV__ ? 'http://localhost:3000' : '');
if (!isApiConfigured) console.error('EXPO_PUBLIC_API_URL is not set');
const REQUEST_TIMEOUT_MS = 10_000;

const getSessionValue = (key: string) => Platform.OS === 'web' ? AsyncStorage.getItem(key) : SecureStore.getItemAsync(key);
const setSessionValue = (key: string, value: string) => Platform.OS === 'web' ? AsyncStorage.setItem(key, value) : SecureStore.setItemAsync(key, value);
const removeSessionValue = (key: string) => Platform.OS === 'web' ? AsyncStorage.removeItem(key) : SecureStore.deleteItemAsync(key);

export type ApiUser = { id: string; name: string; email: string };
export type ApiSession = { sessionToken: string; user: ApiUser };

let unauthorizedHandler: (() => void) | null = null;
let clearingSession = false;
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

export function isNetworkError(error: unknown): boolean {
  return (error instanceof ApiError && (error.code === 'TIMEOUT' || error.code === 'NETWORK_ERROR')) || error instanceof TypeError;
}

export async function apiFetch<T>(path: string, init: RequestInit = {}, authenticated = true): Promise<T> {
  const session = authenticated ? await readStoredSession() : null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  let response: Response;
  try {
    const extraHeaders = Object.fromEntries(new Headers(init.headers).entries());
    response = await fetch(`${apiUrl}${path}`, { ...init, signal: controller.signal, headers: { Accept: 'application/json', ...(init.body ? { 'Content-Type': 'application/json' } : {}), ...(session ? { Authorization: `Bearer ${session.sessionToken}` } : {}), ...extraHeaders } });
  } catch (error) {
    if (controller.signal.aborted) throw new ApiError(0, 'TIMEOUT', 'Request timed out');
    throw new ApiError(0, 'NETWORK_ERROR', error instanceof Error ? error.message : 'Network error');
  } finally { clearTimeout(timer); }
  if (!response.ok) {
    const error = await response.json().catch(() => ({ code: 'REQUEST_FAILED', message: response.statusText }));
    if (authenticated && response.status === 401 && ['UNAUTHORIZED', 'SESSION_EXPIRED'].includes(error.code)) {
      if (!clearingSession) {
        clearingSession = true;
        try { await storeSession(null); unauthorizedHandler?.(); } finally { clearingSession = false; }
      }
    }
    throw new ApiError(response.status, error.code || 'REQUEST_FAILED', error.message || response.statusText);
  }
  if (response.status === 204) return undefined as T;
  try { return await response.json() as T; }
  catch { throw new ApiError(response.status, 'INVALID_RESPONSE', 'Invalid response from server'); }
}
