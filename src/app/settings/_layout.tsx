import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { AuthLoading, useAuth } from '@/providers/app-provider';
import { colors } from '@/constants/colors';

export default function SettingsLayout() {
  const { t } = useTranslation(); const { loading } = useAuth();
  if (loading) return <AuthLoading />;
  return <Stack screenOptions={{
    headerStyle: { backgroundColor: colors.background },
    headerShadowVisible: false,
    headerTintColor: colors.ink,
  }}>
    <Stack.Screen name="account" options={{ title: t('accountDetails') }} />
    <Stack.Screen name="security" options={{ title: t('security') }} />
    <Stack.Screen name="import-guest" options={{ title: t('importGuestTitle') }} />
    <Stack.Screen name="language" options={{ title: t('appLanguage') }} />
  </Stack>;
}
