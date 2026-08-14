import { Alert, Linking, Pressable, View } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Notice, Screen } from '@/components/core';
import { Icon } from '@/components/nativewindui/icon';
import { Text } from '@/components/nativewindui/text';
import { useOnline } from '@/hooks/use-online';
import { useAuth } from '@/providers/app-provider';
import { deleteGuestLibrary } from '@/lib/books';
import { useQueryClient } from '@tanstack/react-query';

type SettingsRoute = '/settings/account' | '/settings/security' | '/settings/language' | '/settings/import-guest';
type IconName = 'user' | 'shield' | 'globe' | 'book-open';
function SettingsRow({ title, description, route, icon, last = false }: { title: string; description: string; route: SettingsRoute; icon: IconName; last?: boolean }) {
  const router = useRouter();
  return <Pressable accessibilityRole="button" onPress={() => router.push(route as Href)} className={`flex-row items-center px-4 py-4 active:bg-sage/50 ${last ? '' : 'border-b border-line'}`}>
    <View className="mr-4 h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sage"><Icon name={icon} size={20} color="#174B35" /></View>
    <View className="min-w-0 flex-1"><Text variant="heading" numberOfLines={1}>{title}</Text><Text variant="caption" tone="muted" className="mt-1" numberOfLines={2}>{description}</Text></View><Icon name="chevron-right" size={20} color="#89938C" />
  </Pressable>;
}
export default function SettingsScreen() {
  const { t } = useTranslation(); const online = useOnline(); const { user, chooseAccount } = useAuth(); const router = useRouter(); const queryClient = useQueryClient();
  const initials = (user?.name || user?.email || 'B').split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();
  return <Screen scroll safeTop><View className="pb-1"><Text variant="display" numberOfLines={1} adjustsFontSizeToFit>{t('settings')}</Text></View>
    {!online && <Notice>{t('offlineReadOnly')}</Notice>}
    <View className="flex-row items-center rounded-[28px] bg-forest p-5"><View className="mr-4 h-16 w-16 shrink-0 items-center justify-center rounded-[22px] bg-white/15"><Text variant="title" tone="inverse">{initials}</Text></View><View className="min-w-0 flex-1"><Text variant="heading" tone="inverse" numberOfLines={1}>{user?.name || t('guest')}</Text><Text variant="body" tone="inverse" className="mt-1 opacity-70" numberOfLines={1}>{user?.email || t('guestLocalHint')}</Text></View></View>
    {!user && <View className="gap-3"><Button title={t('signInForSync')} onPress={async () => { await chooseAccount(); router.push('/(auth)/login'); }} /><Button title={t('signUp')} variant="secondary" onPress={async () => { await chooseAccount(); router.push('/(auth)/register'); }} /></View>}
    <View className="overflow-hidden rounded-[24px] border border-line bg-paper">{user && <SettingsRow icon="user" title={t('accountDetails')} description={t('accountDetailsHint')} route="/settings/account" />}
      {user && <SettingsRow icon="shield" title={t('security')} description={t('securityHint')} route="/settings/security" />}{user && <SettingsRow icon="book-open" title={t('importGuestTitle')} description={t('importGuestHint')} route="/settings/import-guest" />}
      <SettingsRow last icon="globe" title={t('appLanguage')} description={t('languageHint')} route="/settings/language" /></View>
    <View className="gap-3"><Button title={t('privacy')} variant="ghost" onPress={() => Linking.openURL('https://bookstate.muhrindustries.com/de/datenschutz')} /><Button title={t('imprint')} variant="ghost" onPress={() => Linking.openURL('https://bookstate.muhrindustries.com/de/impressum')} /><Button title={t('support')} variant="ghost" onPress={() => Linking.openURL('mailto:support@muhrindustries.com')} /></View>
    {!user && <Button title={t('deleteGuestLibrary')} variant="danger" onPress={() => Alert.alert(t('deleteGuestLibrary'), t('deleteGuestLibraryConfirm'), [{ text: t('cancel'), style: 'cancel' }, { text: t('deleteGuestLibrary'), style: 'destructive', onPress: async () => { await deleteGuestLibrary(); await queryClient.invalidateQueries({ queryKey: ['library'] }); } }])} />}
  </Screen>;
}
