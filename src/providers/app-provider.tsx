import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import { QueryClient, focusManager, onlineManager } from '@tanstack/react-query';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { createContext, type PropsWithChildren, useContext, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, AppState, type AppStateStatus, Platform, StyleSheet, View } from 'react-native';
import '@/lib/i18n';
import { authApi } from '@/lib/auth';
import type { ApiSession } from '@/lib/api';
import { brand } from '@/constants/brand';
import { colors } from '@/constants/colors';

const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 30_000, gcTime: 1000 * 60 * 60 * 24, retry: 1 } } });
const serverStorage = { getItem: async () => null, setItem: async () => undefined, removeItem: async () => undefined };
const storage = Platform.OS === 'web' && typeof window === 'undefined' ? serverStorage : AsyncStorage;
const persister = createAsyncStoragePersister({ storage, key: brand.storage.queryCache });

export type AppMode = 'undecided' | 'guest' | 'account';
type AuthValue = { session: ApiSession | null; user: ApiSession['user'] | null; mode: AppMode; loading: boolean; startGuest: () => Promise<void>; chooseAccount: () => Promise<void> };
const AuthContext = createContext<AuthValue>({ session: null, user: null, mode: 'undecided', loading: true, startGuest: async () => undefined, chooseAccount: async () => undefined });

function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<ApiSession | null>(null); const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<AppMode>('undecided');
  useEffect(() => {
    Promise.all([authApi.getSession(), AsyncStorage.getItem(brand.storage.guestMode)]).then(([nextSession, guest]) => {
      setSession(nextSession); setMode(nextSession ? 'account' : guest === 'true' ? 'guest' : 'undecided'); setLoading(false);
    }).catch(() => { setSession(null); setMode('undecided'); setLoading(false); });
    const unsubscribe = authApi.subscribe((nextSession) => { setSession(nextSession); queryClient.clear(); persister.removeClient(); if (nextSession) setMode('account'); else setMode('undecided'); }); return unsubscribe;
  }, []);
  const startGuest = async () => { await AsyncStorage.setItem(brand.storage.guestMode, 'true'); setMode('guest'); queryClient.clear(); };
  const chooseAccount = async () => { await AsyncStorage.removeItem(brand.storage.guestMode); setMode('account'); queryClient.clear(); };
  const value = useMemo(() => ({ session, user: session?.user ?? null, mode, loading, startGuest, chooseAccount }), [session, mode, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

async function migrateQueryCache() {
  if (Platform.OS === 'web' && typeof window === 'undefined') return;
  const current = await AsyncStorage.getItem(brand.storage.queryCache);
  if (!current) { const legacy = await AsyncStorage.getItem(brand.legacyStorage.queryCache); if (legacy) await AsyncStorage.setItem(brand.storage.queryCache, legacy); }
  await AsyncStorage.removeItem(brand.legacyStorage.queryCache);
}

export function AppProvider({ children }: PropsWithChildren) {
  const [storageReady, setStorageReady] = useState(false);
  useEffect(() => NetInfo.addEventListener((state) => onlineManager.setOnline(state.isConnected !== false && state.isInternetReachable !== false)), []);
  // Refetch stale queries when the app returns to the foreground so web changes show up.
  useEffect(() => {
    if (Platform.OS === 'web') return;
    const subscription = AppState.addEventListener('change', (status: AppStateStatus) => focusManager.setFocused(status === 'active'));
    return () => subscription.remove();
  }, []);
  useEffect(() => { migrateQueryCache().finally(() => setStorageReady(true)); }, []);
  if (!storageReady) return <AuthLoading />;
  return <PersistQueryClientProvider client={queryClient} persistOptions={{ persister, buster: 'bookstate-v1' }}><AuthProvider>{children}</AuthProvider></PersistQueryClientProvider>;
}

export function useAuth() { return useContext(AuthContext); }
export function AuthLoading() { return <View style={styles.loading}><ActivityIndicator size="large" color={colors.primary} /></View>; }
const styles = StyleSheet.create({ loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background } });
