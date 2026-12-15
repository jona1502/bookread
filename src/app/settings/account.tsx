import { useState } from 'react';
import { errorText } from '@/lib/errors';
import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button, Field, Notice, Screen } from '@/components/core';
import { useAuth } from '@/providers/app-provider';
import { deleteAccount } from '@/lib/books';
import { authApi } from '@/lib/auth';
import { useOnline } from '@/hooks/use-online';
import { useRouter } from 'expo-router';
import { confirm, notify } from '@/lib/dialog';

export default function AccountSettingsScreen() {
  const { t } = useTranslation(); const { user } = useAuth(); const online = useOnline(); const router = useRouter();
  const [name, setName] = useState(user?.name ?? ''); const [email, setEmail] = useState(user?.email ?? '');
  const [currentPassword, setCurrentPassword] = useState(''); const [deletePassword, setDeletePassword] = useState('');
  const [profileBusy, setProfileBusy] = useState(false); const [deleteBusy, setDeleteBusy] = useState(false);
  const emailChanged = email.trim().toLowerCase() !== (user?.email ?? '').trim().toLowerCase();

  const submitProfile = async () => {
    setProfileBusy(true);
    try {
      const nextEmail = email.trim();
      const result = await authApi.updateProfile(name.trim(), nextEmail, currentPassword);
      setCurrentPassword('');
      setEmail(result.user.email);
      if (result.emailVerificationRequired) notify(t('emailChangeTitle'), t('emailChangeHint', { email: result.user.email }));
      else notify(t('profileUpdated'));
    } catch (error) {
      notify(t('genericError'), errorText(error, t));
    } finally { setProfileBusy(false); }
  };

  const saveProfile = async () => {
    if (!name.trim() || !email.trim()) return notify(t('required'));
    if (!online) return notify(t('offlineAction'));
    if (!emailChanged) return void submitProfile();
    if (await confirm({ title: t('emailChangeConfirmTitle'), message: t('emailChangeConfirmMessage', { email: email.trim() }), confirmText: t('confirm'), cancelText: t('cancel') })) void submitProfile();
  };

  const performDelete = async () => {
    if (!await confirm({ title: t('deleteAccount'), message: t('deleteAccountConfirm'), confirmText: t('deleteAccount'), cancelText: t('cancel'), destructive: true })) return;
    if (!online) return notify(t('offlineAction'));
    setDeleteBusy(true);
    try { await deleteAccount(deletePassword); setDeletePassword(''); }
    catch (error) { notify(t('genericError'), errorText(error, t)); }
    finally { setDeleteBusy(false); }
  };

  return <Screen scroll>
    {!online && <Notice>{t('offlineReadOnly')}</Notice>}
    <Field label={t('name')} value={name} onChangeText={setName} autoCapitalize="words" autoComplete="name" />
    <Field label={t('email')} value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" autoComplete="email" />
    {emailChanged && <Field label={t('currentPassword')} value={currentPassword} onChangeText={setCurrentPassword} secureTextEntry autoComplete="current-password" />}
    <Button title={t('saveProfile')} onPress={() => { void saveProfile(); }} loading={profileBusy} disabled={!online} />
    <Button title={t('signOut')} variant="secondary" onPress={async () => { await authApi.signOut(); router.replace('/'); }} />
    <View style={styles.deleteButton}>
      <Field label={t('deleteAccountPassword')} value={deletePassword} onChangeText={setDeletePassword} secureTextEntry autoComplete="current-password" autoCapitalize="none" />
      <Button title={t('deleteAccount')} variant="danger" onPress={() => { void performDelete(); }} loading={deleteBusy} disabled={!online || !deletePassword} />
    </View>
  </Screen>;
}

const styles = StyleSheet.create({ deleteButton: { marginTop: 36, gap: 16 } });
