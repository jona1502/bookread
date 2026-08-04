import { Redirect, Tabs } from 'expo-router';
import { StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { BarcodeIcon, BookmarkIcon, GearIcon } from '@/components/icons';
import { AuthLoading, useAuth } from '@/providers/app-provider';
import { colors } from '@/constants/colors';
import { space } from '@/constants/theme';

/*
 * Die Kopfzeilen der Navigation sind aus: jeder Reiter setzt seinen eigenen
 * Kopf. Die Bibliothek bekommt dadurch ihren großen Titel, und das Kamerabild
 * beim Scannen läuft bis unter die Statusleiste, statt unter einer hellen
 * Leiste anzufangen.
 */
export default function TabsLayout() {
  const { t } = useTranslation();
  const { user, loading } = useAuth();
  if (loading) return <AuthLoading />;
  if (!user) return <Redirect href="/(auth)/login" />;
  return <Tabs screenOptions={{
    headerShown: false,
    tabBarActiveTintColor: colors.primary,
    tabBarInactiveTintColor: colors.muted,
    tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
    tabBarItemStyle: { paddingTop: space.xs + 2 },
    tabBarStyle: { backgroundColor: colors.surface, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
  }}>
    <Tabs.Screen name="library" options={{ title: t('library'), tabBarIcon: ({ color }) => <BookmarkIcon size={22} color={color} /> }} />
    <Tabs.Screen name="scan" options={{ title: t('scan'), tabBarIcon: ({ color }) => <BarcodeIcon size={22} color={color} /> }} />
    <Tabs.Screen name="settings" options={{ title: t('settings'), tabBarIcon: ({ color }) => <GearIcon size={22} color={color} /> }} />
  </Tabs>;
}
