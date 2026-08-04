import { Redirect, Stack } from 'expo-router';
import { AuthLoading, useAuth } from '@/providers/app-provider';

export default function AuthLayout() {
  const { user, loading } = useAuth();
  if (loading) return <AuthLoading />;
  if (user) return <Redirect href="/(tabs)/library" />;
  return <Stack screenOptions={{ headerShown: false }} />;
}
