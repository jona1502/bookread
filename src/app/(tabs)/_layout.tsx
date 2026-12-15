import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Icon } from '@/components/nativewindui/icon';
import { AuthLoading, useAuth } from '@/providers/app-provider';
import { colors } from '@/constants/colors';
import type { ColorValue } from 'react-native';

// Tab tints are plain strings here; the navigator types them as the wider ColorValue.
const tint = (color: ColorValue) => (typeof color === 'string' ? color : undefined);

export default function TabsLayout() {
  const { t } = useTranslation(); const { loading } = useAuth(); const insets = useSafeAreaInsets();
  if (loading) return <AuthLoading />;
  return <Tabs screenOptions={{
    headerShown: false, tabBarHideOnKeyboard: true, tabBarActiveTintColor: colors.primary, tabBarInactiveTintColor: '#89938C',
    tabBarLabelStyle: { fontWeight: '700', fontSize: 11 }, tabBarItemStyle: { paddingTop: 5 },
    tabBarStyle: { height: 58 + insets.bottom, paddingBottom: Math.max(insets.bottom, 6), paddingTop: 4, backgroundColor: colors.surface, borderTopColor: colors.border },
  }}>
    <Tabs.Screen name="library" options={{ title: t('library'), tabBarIcon: ({ color }) => <Icon name="book-open" color={tint(color)} size={21} /> }} />
    <Tabs.Screen name="scan" options={{ title: t('scan'), tabBarIcon: ({ color }) => <Icon name="maximize" color={tint(color)} size={22} /> }} />
    <Tabs.Screen name="settings" options={{ title: t('settings'), tabBarIcon: ({ color }) => <Icon name="user" color={tint(color)} size={21} /> }} />
  </Tabs>;
}
