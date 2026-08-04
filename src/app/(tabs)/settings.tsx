import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Notice, Screen } from '@/components/core';
import { Icon } from '@/components/nativewindui/icon';
import { Text } from '@/components/nativewindui/text';
import { useOnline } from '@/hooks/use-online';
import { useAuth } from '@/providers/app-provider';

type SettingsRoute = '/settings/account' | '/settings/security' | '/settings/subscription' | '/settings/language';
type IconName = 'user' | 'shield' | 'credit-card' | 'globe';
function SettingsRow({ title, description, route, icon }: { title: string; description: string; route: SettingsRoute; icon: IconName }) {
  const router = useRouter();
  return <Pressable accessibilityRole="button" onPress={() => router.push(route)} className="flex-row items-center border-b border-line px-4 py-4 active:bg-sage/50">
    <View className="mr-4 h-11 w-11 items-center justify-center rounded-2xl bg-sage"><Icon name={icon} size={20} color="#174B35" /></View>
    <View className="flex-1"><Text variant="heading">{title}</Text><Text variant="caption" tone="muted" className="mt-1">{description}</Text></View><Icon name="chevron-right" size={20} color="#89938C" />
  </Pressable>;
}
export default function SettingsScreen() {
  const { t } = useTranslation(); const online = useOnline(); const { user } = useAuth();
  const initials = (user?.name || user?.email || 'B').split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();
  return <Screen scroll><View className="pb-1 pt-1"><Text variant="caption" tone="brand" className="mb-1 uppercase tracking-[1.6px]">BookNest</Text><Text variant="display">{t('settings')}</Text></View>
    {!online && <Notice>{t('offlineReadOnly')}</Notice>}
    <View className="flex-row items-center rounded-[28px] bg-forest p-5"><View className="mr-4 h-16 w-16 items-center justify-center rounded-[22px] bg-white/15"><Text variant="title" tone="inverse">{initials}</Text></View><View className="flex-1"><Text variant="heading" tone="inverse">{user?.name || t('account')}</Text><Text variant="body" tone="inverse" className="mt-1 opacity-70" numberOfLines={1}>{user?.email}</Text></View></View>
    <View className="overflow-hidden rounded-[24px] border border-line bg-paper">
      <SettingsRow icon="user" title={t('accountDetails')} description={t('accountDetailsHint')} route="/settings/account" />
      <SettingsRow icon="shield" title={t('security')} description={t('securityHint')} route="/settings/security" />
      <SettingsRow icon="credit-card" title={t('subscriptionPayments')} description={t('subscriptionHint')} route="/settings/subscription" />
      <SettingsRow icon="globe" title={t('appLanguage')} description={t('languageHint')} route="/settings/language" />
    </View>
  </Screen>;
}
