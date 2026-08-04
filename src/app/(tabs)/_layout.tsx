import { Redirect, Tabs } from 'expo-router';
import { Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { AuthLoading, useAuth } from '@/providers/app-provider';
import { colors } from '@/constants/colors';

export default function TabsLayout() {
  const { t } = useTranslation();
  const { user, loading } = useAuth();
  if (loading) return <AuthLoading />;
  if (!user) return <Redirect href="/(auth)/login" />;
  return <Tabs screenOptions={{ tabBarActiveTintColor: colors.primary, tabBarInactiveTintColor: colors.muted,
    tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border }, headerStyle: { backgroundColor: colors.background }, headerShadowVisible: false }}>
    <Tabs.Screen name="library" options={{ title: t('library'), tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>▤</Text> }} />
    <Tabs.Screen name="scan" options={{ title: t('scan'), tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 21 }}>▣</Text> }} />
    <Tabs.Screen name="settings" options={{ title: t('settings'), tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>⚙</Text> }} />
  </Tabs>;
}
