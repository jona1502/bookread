import { useEffect } from 'react';
import { Stack, useNavigationContainerRef, type ErrorBoundaryProps } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Sentry, navigationIntegration } from '@/lib/sentry';
import '@/lib/i18n';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import '../../global.css';
import { AppProvider } from '@/providers/app-provider';
import { colors } from '@/constants/colors';
import { Button } from '@/components/core';
import { Text } from '@/components/nativewindui/text';

export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  const { t } = useTranslation();
  useEffect(() => { Sentry.captureException(error); }, [error]);
  return <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 16, backgroundColor: colors.background }}>
    <Text variant="title" className="text-center">{t('errorBoundaryTitle')}</Text>
    <Text tone="muted" className="text-center">{t('errorBoundaryHint')}</Text>
    <Button title={t('errorBoundaryRetry')} onPress={retry} />
  </View>;
}

function RootLayout() {
  const navigationRef = useNavigationContainerRef();
  useEffect(() => { navigationIntegration.registerNavigationContainer(navigationRef); }, [navigationRef]);
  return <SafeAreaProvider><AppProvider><StatusBar style="dark" />
    <Stack screenOptions={{ contentStyle: { backgroundColor: colors.background }, headerStyle: { backgroundColor: colors.background }, headerShadowVisible: false, headerTintColor: colors.ink, headerTitleStyle: { fontWeight: '800' }, headerBackButtonDisplayMode: 'minimal' }}>
      <Stack.Screen name="index" options={{ headerShown: false }} /><Stack.Screen name="(auth)" options={{ headerShown: false }} /><Stack.Screen name="(tabs)" options={{ headerShown: false }} /><Stack.Screen name="settings" options={{ headerShown: false }} />
      <Stack.Screen name="book/new" options={{ presentation: 'modal' }} /><Stack.Screen name="book/[id]" /><Stack.Screen name="update-password" options={{ headerShown: false }} />
    </Stack>
  </AppProvider></SafeAreaProvider>;
}

export default Sentry.wrap(RootLayout);
