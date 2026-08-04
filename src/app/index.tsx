import { Redirect } from 'expo-router';
import { AuthLoading, useAuth } from '@/providers/app-provider';

export default function Index() {
  const { user, loading } = useAuth();
  if (loading) return <AuthLoading />;
  return <Redirect href={user ? '/(tabs)/library' : '/(auth)/login'} />;
}
