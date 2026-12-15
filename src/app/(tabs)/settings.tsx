import { Linking, View } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Notice, Screen } from '@/components/core';
import { SettingsGroup, SettingsRow } from '@/components/settings-list';
import { Icon } from '@/components/nativewindui/icon';
import { Text } from '@/components/nativewindui/text';
import { colors } from '@/constants/colors';
import { useOnline } from '@/hooks/use-online';
import { useAuth } from '@/providers/app-provider';
import { confirm } from '@/lib/dialog';
import { deleteGuestLibrary } from '@/lib/books';
import { useQueryClient } from '@tanstack/react-query';

const LANGUAGE_NAMES: Record<string, string> = { de: 'Deutsch', en: 'English' };

export default function SettingsScreen() {
  const { t, i18n } = useTranslation(); const online = useOnline(); const { user } = useAuth(); const router = useRouter(); const queryClient = useQueryClient();
  const go = (route: string) => () => router.push(route as Href);
  const initials = (user?.name || user?.email || '').split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();
  const languageName = LANGUAGE_NAMES[i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'de'];
  const webLang = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'de';
  const confirmDelete = async () => {
    if (!await confirm({ title: t('deleteGuestLibrary'), message: t('deleteGuestLibraryConfirm'), confirmText: t('deleteGuestLibrary'), cancelText: t('cancel'), destructive: true })) return;
    await deleteGuestLibrary(); await queryClient.invalidateQueries({ queryKey: ['library'] });
  };
  return <Screen scroll safeTop tab>
    <View className="pb-1"><Text variant="display" numberOfLines={1} adjustsFontSizeToFit>{t('settings')}</Text></View>
    {user && !online && <Notice>{t('offlineReadOnly')}</Notice>}
    <View className="rounded-[24px] border border-line bg-paper p-5">
      <View className="flex-row items-center">
        <View className="mr-4 h-14 w-14 shrink-0 items-center justify-center rounded-[20px] bg-sage">
          {user ? <Text variant="title" tone="brand">{initials}</Text> : <Icon name="user" size={26} color={colors.primary} />}
        </View>
        <View className="min-w-0 flex-1">
          <Text variant="heading" numberOfLines={1}>{user?.name || t('guest')}</Text>
          <Text variant="body" tone="muted" className="mt-0.5" numberOfLines={user ? 1 : 2}>{user?.email || t('guestLocalHint')}</Text>
        </View>
      </View>
      {!user && <View className="mt-5 gap-2">
        <Button title={t('signInForSync')} onPress={() => router.push('/(auth)/login')} />
        <Button title={t('signUp')} variant="ghost" onPress={() => router.push('/(auth)/register')} />
      </View>}
    </View>
    {user && <SettingsGroup title={t('sectionAccount')}>
      <SettingsRow icon="user" title={t('accountDetails')} onPress={go('/settings/account')} />
      <SettingsRow icon="shield" title={t('security')} onPress={go('/settings/security')} />
      <SettingsRow last icon="book-open" title={t('importGuestTitle')} onPress={go('/settings/import-guest')} />
    </SettingsGroup>}
    <SettingsGroup title={t('sectionPreferences')}>
      <SettingsRow last icon="globe" title={t('appLanguage')} value={languageName} onPress={go('/settings/language')} />
    </SettingsGroup>
    <SettingsGroup title={t('sectionAbout')}>
      <SettingsRow trailing="external" title={t('privacy')} onPress={() => Linking.openURL(`https://bookread.muhrindustries.com/${webLang}/datenschutz`)} />
      <SettingsRow trailing="external" title={t('imprint')} onPress={() => Linking.openURL(`https://bookread.muhrindustries.com/${webLang}/impressum`)} />
      <SettingsRow last trailing="external" title={t('support')} onPress={() => Linking.openURL('mailto:support@muhrindustries.com')} />
    </SettingsGroup>
    {!user && <SettingsGroup title={t('sectionData')} footer={t('deleteGuestLibraryHint')}>
      <SettingsRow last destructive trailing="none" title={t('deleteGuestLibrary')} onPress={confirmDelete} />
    </SettingsGroup>}
  </Screen>;
}
