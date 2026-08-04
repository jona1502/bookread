import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Constants from 'expo-constants';
import { useTranslation } from 'react-i18next';
import { Button, Card, Notice, Row, Screen, SectionHeader, Segmented } from '@/components/core';
import { GlobeIcon, SignOutIcon, TrashIcon } from '@/components/icons';
import { colors } from '@/constants/colors';
import { radius, space, type } from '@/constants/theme';
import { useAuth } from '@/providers/app-provider';
import { setAppLanguage } from '@/lib/i18n';
import { deleteAccount } from '@/lib/books';
import { authApi } from '@/lib/auth';
import { useOnline } from '@/hooks/use-online';

export default function SettingsScreen() {
  const { t, i18n } = useTranslation(); const { user } = useAuth(); const online = useOnline();
  const [busy, setBusy] = useState(false);
  const language: 'de' | 'en' = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'de';
  const initial = user?.email?.trim().charAt(0).toUpperCase() || '?';

  const performDelete = () => Alert.alert(t('deleteAccount'), t('deleteAccountConfirm'), [
    { text: t('cancel'), style: 'cancel' },
    { text: t('deleteAccount'), style: 'destructive', onPress: async () => {
      if (!online) return Alert.alert(t('offlineAction'));
      setBusy(true);
      try { await deleteAccount(); } catch (error) { Alert.alert(error instanceof Error ? error.message : t('genericError')); } finally { setBusy(false); }
    } },
  ]);

  return <SafeAreaView style={styles.screen} edges={['top']}>
    <View style={styles.header}><Text accessibilityRole="header" style={styles.title}>{t('settings')}</Text></View>
    <Screen scroll>
      {!online && <Notice tone="offline">{t('offlineReadOnly')}</Notice>}

      <SectionHeader title={t('account')} />
      <Card>
        {/* Der Anfangsbuchstabe gibt dem Konto ein Gesicht, ohne ein Profilbild zu verlangen. */}
        <View style={styles.identity}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{initial}</Text></View>
          <Text numberOfLines={1} style={styles.email}>{user?.email}</Text>
        </View>
        <Row icon={SignOutIcon} title={t('signOut')} onPress={() => authApi.signOut()} last />
      </Card>

      <SectionHeader title={t('appLanguage')} />
      <View style={styles.languageRow}>
        <GlobeIcon size={20} color={colors.muted} />
        <View style={styles.languageControl}>
          <Segmented value={language} onChange={setAppLanguage} label={t('appLanguage')}
            options={[{ value: 'de', label: t('german') }, { value: 'en', label: t('english') }]} />
        </View>
      </View>

      <SectionHeader title={t('dangerZone')} tone="danger" />
      <View style={styles.dangerCard}>
        <Text style={styles.dangerCopy}>{t('deleteAccountConfirm')}</Text>
        <Button title={t('deleteAccount')} variant="danger" icon={TrashIcon} onPress={performDelete} loading={busy} />
      </View>

      <Text style={styles.version}>{t('appName')} {Constants.expoConfig?.version ?? ''}</Text>
    </Screen>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: space.xl, paddingTop: space.sm, paddingBottom: space.md },
  title: { ...type.display },

  identity: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.lg,
    borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  avatar: { width: 40, height: 40, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySoft },
  avatarText: { ...type.heading, color: colors.primary, fontSize: 18 },
  email: { ...type.body, flex: 1 },

  languageRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  languageControl: { flex: 1 },

  dangerCard: { backgroundColor: colors.dangerSoft, borderRadius: radius.lg, padding: space.lg, gap: space.md },
  dangerCopy: { ...type.body, color: colors.danger },
  version: { ...type.caption, textAlign: 'center', marginTop: space.lg },
});
