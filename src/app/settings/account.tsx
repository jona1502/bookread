import { useEffect, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button, Field, Notice, Screen } from '@/components/core';
import { useAuth } from '@/providers/app-provider';
import { deleteAccount } from '@/lib/books';
import { authApi } from '@/lib/auth';
import { useOnline } from '@/hooks/use-online';

export default function AccountSettingsScreen() {
  const { t } = useTranslation(); const { user } = useAuth(); const online = useOnline();
  const [name, setName] = useState(user?.name ?? ''); const [email, setEmail] = useState(user?.email ?? '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [profileBusy, setProfileBusy] = useState(false); const [deleteBusy, setDeleteBusy] = useState(false);
  const emailChanged = email.trim().toLowerCase() !== user?.email;

  useEffect(() => {
    setName(user?.name ?? '');
    setEmail(user?.email ?? '');
  }, [user?.name, user?.email]);

  const saveProfile = async () => {
    if (!name.trim() || !email.trim()) return Alert.alert(t('required'));
    if (!online) return Alert.alert(t('offlineAction'));
    setProfileBusy(true);
    try {
      await authApi.updateProfile(name.trim(), email.trim(), currentPassword);
      setCurrentPassword('');
      Alert.alert(t('profileUpdated'));
    } catch (error) {
      Alert.alert(error instanceof Error ? error.message : t('genericError'));
    } finally { setProfileBusy(false); }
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
    <Field label={t('name')} value={name} onChangeText={setName} autoCapitalize="words" autoComplete="name" />
    <Field label={t('email')} value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" autoComplete="email" />
    {emailChanged && <Field label={t('currentPassword')} value={currentPassword} onChangeText={setCurrentPassword} secureTextEntry autoComplete="current-password" />}
    <Button title={t('saveProfile')} onPress={saveProfile} loading={profileBusy} disabled={!online} />
    <Button title={t('signOut')} variant="secondary" onPress={() => authApi.signOut()} />
    <View style={styles.deleteButton}>
      <Button title={t('deleteAccount')} variant="danger" onPress={performDelete} loading={deleteBusy} disabled={!online} />
    </View>
  </Screen>;
}

const styles = StyleSheet.create({ deleteButton: { marginTop: 36 } });
