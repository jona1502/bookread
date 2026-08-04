import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button, Field, Notice, Screen, Segmented } from '@/components/core';
import { colors } from '@/constants/colors';
import { useAuth } from '@/providers/app-provider';
import { setAppLanguage } from '@/lib/i18n';
import { deleteAccount } from '@/lib/books';
import { authApi } from '@/lib/auth';
import { useOnline } from '@/hooks/use-online';

export default function SettingsScreen() {
  const { t, i18n } = useTranslation(); const { user } = useAuth(); const online = useOnline();
  const language: 'de' | 'en' = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'de';
  const subscriptionPlan = user?.subscriptionPlan ?? 'free';
  const [name, setName] = useState(user?.name ?? ''); const [email, setEmail] = useState(user?.email ?? '');
  const [profilePassword, setProfilePassword] = useState('');
  const [currentPassword, setCurrentPassword] = useState(''); const [newPassword, setNewPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [profileBusy, setProfileBusy] = useState(false); const [passwordBusy, setPasswordBusy] = useState(false);
  const [deleteBusy, setDeleteBusy] = useState(false);

  useEffect(() => {
    setName(user?.name ?? '');
    setEmail(user?.email ?? '');
  }, [user?.name, user?.email]);

  const saveProfile = async () => {
    if (!name.trim() || !email.trim()) return Alert.alert(t('required'));
    if (!online) return Alert.alert(t('offlineAction'));
    setProfileBusy(true);
    try {
      await authApi.updateProfile(name.trim(), email.trim(), profilePassword);
      setProfilePassword('');
      Alert.alert(t('profileUpdated'));
    } catch (error) {
      Alert.alert(error instanceof Error ? error.message : t('genericError'));
    } finally { setProfileBusy(false); }
  };

  const savePassword = async () => {
    if (!currentPassword || !newPassword || !passwordConfirmation) return Alert.alert(t('required'));
    if (newPassword !== passwordConfirmation) return Alert.alert(t('passwordsDiffer'));
    if (!online) return Alert.alert(t('offlineAction'));
    setPasswordBusy(true);
    try {
      await authApi.changePassword(currentPassword, newPassword);
      setCurrentPassword(''); setNewPassword(''); setPasswordConfirmation('');
      Alert.alert(t('passwordUpdated'));
    } catch (error) {
      Alert.alert(error instanceof Error ? error.message : t('genericError'));
    } finally { setPasswordBusy(false); }
  };

  const performDelete = () => Alert.alert(t('deleteAccount'), t('deleteAccountConfirm'), [
    { text: t('cancel'), style: 'cancel' },
    { text: t('deleteAccount'), style: 'destructive', onPress: async () => {
      if (!online) return Alert.alert(t('offlineAction'));
      setDeleteBusy(true);
      try { await deleteAccount(); }
      catch (error) { Alert.alert(error instanceof Error ? error.message : t('genericError')); }
      finally { setDeleteBusy(false); }
    } },
  ]);

  return <Screen scroll>
    {!online && <Notice>{t('offlineReadOnly')}</Notice>}

    <Text style={styles.section}>{t('accountDetails')}</Text>
    <View style={styles.card}>
      <Field label={t('name')} value={name} onChangeText={setName} autoCapitalize="words" autoComplete="name" />
      <Field label={t('email')} value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" autoComplete="email" />
      <Field label={t('currentPasswordForEmail')} value={profilePassword} onChangeText={setProfilePassword} secureTextEntry autoComplete="current-password" />
      <Button title={t('saveProfile')} onPress={saveProfile} loading={profileBusy} disabled={!online} />
    </View>

    <Text style={styles.section}>{t('subscription')}</Text>
    <View style={[styles.card, styles.subscriptionCard]}>
      <View>
        <Text style={styles.planLabel}>{t('currentPlan')}</Text>
        <Text style={styles.planName}>{t(subscriptionPlan === 'free' ? 'freePlan' : subscriptionPlan === 'plus' ? 'plusPlan' : 'familyPlan')}</Text>
      </View>
      <Text style={styles.planDescription}>
        {t(subscriptionPlan === 'free' ? 'freePlanDescription' : subscriptionPlan === 'plus' ? 'plusPlanDescription' : 'familyPlanDescription')}
      </Text>
    </View>

    <Text style={styles.section}>{t('changePassword')}</Text>
    <View style={styles.card}>
      <Field label={t('currentPassword')} value={currentPassword} onChangeText={setCurrentPassword} secureTextEntry autoComplete="current-password" />
      <Field label={t('newPassword')} value={newPassword} onChangeText={setNewPassword} secureTextEntry autoComplete="new-password" />
      <Field label={t('confirmNewPassword')} value={passwordConfirmation} onChangeText={setPasswordConfirmation} secureTextEntry autoComplete="new-password" />
      <Button title={t('changePassword')} onPress={savePassword} loading={passwordBusy} disabled={!online} />
    </View>

    <Text style={styles.section}>{t('appLanguage')}</Text>
    <Segmented value={language} onChange={setAppLanguage} options={[{ value: 'de', label: t('german') }, { value: 'en', label: t('english') }]} />

    <Button title={t('signOut')} variant="secondary" onPress={() => authApi.signOut()} />
    <View style={styles.deleteButton}>
      <Button title={t('deleteAccount')} variant="danger" onPress={performDelete} loading={deleteBusy} disabled={!online} />
    </View>
  </Screen>;
}

const styles = StyleSheet.create({
  section: { color: colors.ink, fontSize: 18, fontWeight: '800', marginTop: 4 },
  card: { backgroundColor: colors.surface, borderRadius: 16, padding: 16, gap: 16, borderWidth: 1, borderColor: colors.border },
  subscriptionCard: { gap: 8 },
  planLabel: { color: colors.muted, fontSize: 13, fontWeight: '600' },
  planName: { color: colors.primary, fontSize: 24, fontWeight: '800', marginTop: 2 },
  planDescription: { color: colors.muted, lineHeight: 20 },
  deleteButton: { marginTop: 28 },
});
