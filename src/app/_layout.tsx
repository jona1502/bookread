import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppProvider } from '@/providers/app-provider';
import { colors } from '@/constants/colors';
import { serif } from '@/constants/theme';

export default function RootLayout() {
  return <AppProvider>
    <StatusBar style="dark" />
    {/*
      * Zurück-Pfeil und Titel folgen der Marke: grüner Pfeil, Titel in derselben
      * Serife wie die großen Überschriften in der App.
      */}
    <Stack screenOptions={{
      headerStyle: { backgroundColor: colors.background },
      headerShadowVisible: false,
      headerTintColor: colors.primary,
      headerTitleStyle: { fontFamily: serif, fontSize: 18, fontWeight: '600', color: colors.ink },
      contentStyle: { backgroundColor: colors.background },
    }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="book/new" options={{ presentation: 'modal' }} />
      <Stack.Screen name="book/[id]" />
      <Stack.Screen name="update-password" options={{ headerShown: false }} />
    </Stack>
  </AppProvider>;
}
