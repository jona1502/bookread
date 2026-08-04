import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import { QueryClient, onlineManager } from '@tanstack/react-query';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { createContext, type PropsWithChildren, useContext, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, View } from 'react-native';
import '@/lib/i18n';
import { authApi } from '@/lib/auth';
import type { ApiSession } from '@/lib/api';
import { brand } from '@/constants/brand';
import { colors } from '@/constants/colors';

const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000, gcTime: 1000 * 60 * 60 * 24, retry: 1 } } });
const serverStorage = { getItem: async () => null, setItem: async () => undefined, removeItem: async () => undefined };
const storage = Platform.OS === 'web' && typeof window === 'undefined' ? serverStorage : AsyncStorage;
const persister = createAsyncStoragePersister({ storage, key: brand.storage.queryCache });

type AuthValue = { session: ApiSession | null; user: ApiSession['user'] | null; loading: boolean };
const AuthContext = createContext<AuthValue>({ session: null, user: null, loading: true });

function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<ApiSession | null>(null); const [loading, setLoading] = useState(true);
  useEffect(() => { authApi.getSession().then((nextSession) => { setSession(nextSession); setLoading(false); }); const unsubscribe = authApi.subscribe((nextSession) => { setSession(nextSession); if (!nextSession) { queryClient.clear(); persister.removeClient(); } }); return unsubscribe; }, []);
  const value = useMemo(() => ({ session, user: session?.user ?? null, loading }), [session, loading]);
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
  useEffect(() => NetInfo.addEventListener((state) => onlineManager.setOnline(Boolean(state.isConnected))), []);
  useEffect(() => { migrateQueryCache().finally(() => setStorageReady(true)); }, []);
  if (!storageReady) return <AuthLoading />;
  return <PersistQueryClientProvider client={queryClient} persistOptions={{ persister, buster: 'bookstate-v1' }}><AuthProvider>{children}</AuthProvider></PersistQueryClientProvider>;
}

export function useAuth() { return useContext(AuthContext); }
export function AuthLoading() { return <View style={styles.loading}><ActivityIndicator size="large" color={colors.primary} /></View>; }
const styles = StyleSheet.create({ loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background } });
