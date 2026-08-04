import { Redirect, Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Icon } from '@/components/nativewindui/icon';
import { AuthLoading, useAuth } from '@/providers/app-provider';
import { colors } from '@/constants/colors';

export default function TabsLayout() {
  const { t } = useTranslation(); const { user, loading } = useAuth(); const insets = useSafeAreaInsets();
  if (loading) return <AuthLoading />;
  if (!user) return <Redirect href="/(auth)/login" />;
  return <Tabs screenOptions={{
    headerShown: false, tabBarHideOnKeyboard: true, tabBarActiveTintColor: colors.primary, tabBarInactiveTintColor: '#89938C',
    tabBarLabelStyle: { fontWeight: '700', fontSize: 11 }, tabBarItemStyle: { paddingTop: 5 },
    tabBarStyle: { height: 58 + insets.bottom, paddingBottom: Math.max(insets.bottom, 6), paddingTop: 4, backgroundColor: colors.surface, borderTopColor: colors.border },
  }}>
    <Tabs.Screen name="library" options={{ title: t('library'), tabBarIcon: ({ color }) => <Icon name="book-open" color={color} size={21} /> }} />
    <Tabs.Screen name="scan" options={{ title: t('scan'), tabBarIcon: ({ color }) => <Icon name="maximize" color={color} size={22} /> }} />
    <Tabs.Screen name="settings" options={{ title: t('settings'), tabBarIcon: ({ color }) => <Icon name="user" color={color} size={21} /> }} />
  </Tabs>;
}
