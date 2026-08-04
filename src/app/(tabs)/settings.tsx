import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Notice, Screen } from '@/components/core';
import { colors } from '@/constants/colors';
import { useOnline } from '@/hooks/use-online';

type SettingsRoute = '/settings/account' | '/settings/security' | '/settings/subscription' | '/settings/language';

function SettingsRow({ title, description, route }: { title: string; description: string; route: SettingsRoute }) {
  const router = useRouter();
  return <Pressable accessibilityRole="button" onPress={() => router.push(route)}
    style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
    <View style={styles.rowText}>
      <Text style={styles.rowTitle}>{title}</Text>
      <Text style={styles.rowDescription}>{description}</Text>
    </View>
    <Text style={styles.chevron}>›</Text>
  </Pressable>;
}

export default function SettingsScreen() {
  const { t } = useTranslation(); const online = useOnline();
  return <Screen scroll>
    {!online && <Notice>{t('offlineReadOnly')}</Notice>}
    <View style={styles.menu}>
      <SettingsRow title={t('accountDetails')} description={t('accountDetailsHint')} route="/settings/account" />
      <SettingsRow title={t('security')} description={t('securityHint')} route="/settings/security" />
      <SettingsRow title={t('subscriptionPayments')} description={t('subscriptionHint')} route="/settings/subscription" />
      <SettingsRow title={t('appLanguage')} description={t('languageHint')} route="/settings/language" />
    </View>
  </Screen>;
}

const styles = StyleSheet.create({
  menu: { overflow: 'hidden', borderWidth: 1, borderColor: colors.border, borderRadius: 16, backgroundColor: colors.surface },
  row: { minHeight: 78, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  rowText: { flex: 1, gap: 4 }, rowTitle: { color: colors.ink, fontSize: 17, fontWeight: '700' },
  rowDescription: { color: colors.muted, fontSize: 13, lineHeight: 18 }, chevron: { color: colors.muted, fontSize: 30, marginLeft: 12 },
  pressed: { backgroundColor: colors.primarySoft },
});
