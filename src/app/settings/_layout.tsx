import { Redirect, Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { AuthLoading, useAuth } from '@/providers/app-provider';
import { colors } from '@/constants/colors';

export default function SettingsLayout() {
  const { t } = useTranslation(); const { user, loading } = useAuth();
  if (loading) return <AuthLoading />;
  if (!user) return <Redirect href="/(auth)/login" />;
  return <Stack screenOptions={{
    headerStyle: { backgroundColor: colors.background },
    headerShadowVisible: false,
    headerTintColor: colors.ink,
  }}>
    <Stack.Screen name="account" options={{ title: t('accountDetails') }} />
    <Stack.Screen name="security" options={{ title: t('security') }} />
    <Stack.Screen name="subscription" options={{ title: t('subscriptionPayments') }} />
    <Stack.Screen name="language" options={{ title: t('appLanguage') }} />
  </Stack>;
}
