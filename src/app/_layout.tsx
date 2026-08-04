import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppProvider } from '@/providers/app-provider';
import { colors } from '@/constants/colors';

export default function RootLayout() {
  return <AppProvider>
    <StatusBar style="dark" />
    <Stack screenOptions={{ headerStyle: { backgroundColor: colors.background }, headerShadowVisible: false, headerTintColor: colors.ink }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="settings" options={{ headerShown: false }} />
      <Stack.Screen name="book/new" options={{ presentation: 'modal' }} />
      <Stack.Screen name="book/[id]" />
      <Stack.Screen name="update-password" options={{ headerShown: false }} />
    </Stack>
  </AppProvider>;
}
