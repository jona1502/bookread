import { Redirect, Stack, type Href } from 'expo-router';
import { AuthLoading, useAuth } from '@/providers/app-provider';
import { useEffect, useState } from 'react';
import { listGuestBooks } from '@/lib/guest-books';

export default function AuthLayout() {
  const { user, loading } = useAuth();
  const [destination, setDestination] = useState<'checking' | 'library' | 'import'>('checking');
  useEffect(() => { if (user) listGuestBooks().then((books) => setDestination(books.length ? 'import' : 'library')).catch(() => setDestination('library')); }, [user]);
  if (loading) return <AuthLoading />;
  if (user && destination === 'checking') return <AuthLoading />;
  if (user) return <Redirect href={(destination === 'import' ? '/settings/import-guest' : '/(tabs)/library') as Href} />;
  return <Stack screenOptions={{ headerShown: false }} />;
}
