import { Redirect, Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Icon } from '@/components/nativewindui/icon';
import { AuthLoading, useAuth } from '@/providers/app-provider';
import { colors } from '@/constants/colors';

export default function TabsLayout() {
  const { t } = useTranslation(); const { user, loading } = useAuth();
  if (loading) return <AuthLoading />;
  if (!user) return <Redirect href="/(auth)/login" />;
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.primary, tabBarInactiveTintColor: '#89938C', tabBarLabelStyle: { fontWeight: '700', fontSize: 11, marginTop: 3 }, tabBarStyle: { height: 78, paddingTop: 10, paddingBottom: 10, backgroundColor: colors.surface, borderTopColor: colors.border } }}>
    <Tabs.Screen name="library" options={{ title: t('library'), tabBarIcon: ({ color }) => <Icon name="book-open" color={color} size={21} /> }} />
    <Tabs.Screen name="scan" options={{ title: t('scan'), tabBarIcon: ({ color }) => <Icon name="maximize" color={color} size={22} /> }} />
    <Tabs.Screen name="settings" options={{ title: t('settings'), tabBarIcon: ({ color }) => <Icon name="user" color={color} size={21} /> }} />
  </Tabs>;
}
