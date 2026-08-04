import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button, Notice, Screen, Segmented } from '@/components/core';
import { colors } from '@/constants/colors';
import { useAuth } from '@/providers/app-provider';
import { setAppLanguage } from '@/lib/i18n';
import { deleteAccount } from '@/lib/books';
import { authApi } from '@/lib/auth';
import { useOnline } from '@/hooks/use-online';

export default function SettingsScreen() {
  const { t, i18n } = useTranslation(); const { user } = useAuth(); const online = useOnline();
  const [busy, setBusy] = useState(false); const language: 'de' | 'en' = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'de';
  const performDelete = () => Alert.alert(t('deleteAccount'), t('deleteAccountConfirm'), [
    { text: t('cancel'), style: 'cancel' },
    { text: t('deleteAccount'), style: 'destructive', onPress: async () => {
      if (!online) return Alert.alert(t('offlineAction'));
      setBusy(true); try { await deleteAccount(); } catch (error) { Alert.alert(error instanceof Error ? error.message : t('genericError')); } finally { setBusy(false); }
    } },
  ]);
  return <Screen scroll>{!online && <Notice>{t('offlineReadOnly')}</Notice>}
    <Text style={styles.section}>{t('account')}</Text><View style={styles.card}><Text style={styles.email}>{user?.email}</Text>
      <Button title={t('signOut')} variant="secondary" onPress={() => authApi.signOut()} /></View>
    <Text style={styles.section}>{t('appLanguage')}</Text><Segmented value={language} onChange={setAppLanguage} options={[{ value: 'de', label: t('german') }, { value: 'en', label: t('english') }]} />
    <Text style={[styles.section, styles.danger]}>{t('dangerZone')}</Text><View style={styles.dangerCard}>
      <Text style={styles.dangerCopy}>{t('deleteAccountConfirm')}</Text><Button title={t('deleteAccount')} variant="danger" onPress={performDelete} loading={busy} /></View>
  </Screen>;
}

const styles = StyleSheet.create({
  section: { color: colors.ink, fontSize: 18, fontWeight: '800', marginTop: 4 }, card: { backgroundColor: colors.surface, borderRadius: 16, padding: 16, gap: 16, borderWidth: 1, borderColor: colors.border },
  email: { color: colors.ink, fontSize: 16 }, danger: { color: colors.danger, marginTop: 18 }, dangerCard: { backgroundColor: colors.dangerSoft, borderRadius: 16, padding: 16, gap: 14 }, dangerCopy: { color: colors.danger, lineHeight: 20 },
});
