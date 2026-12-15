import { useState } from 'react';
import { Alert, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button, Field, Notice, Screen } from '@/components/core';
import { authApi } from '@/lib/auth';
import { useOnline } from '@/hooks/use-online';

export default function SecuritySettingsScreen() {
  const { t } = useTranslation(); const online = useOnline();
  const [currentPassword, setCurrentPassword] = useState(''); const [newPassword, setNewPassword] = useState('');
  const [confirmation, setConfirmation] = useState(''); const [busy, setBusy] = useState(false);

  const savePassword = async () => {
    if (!currentPassword || !newPassword || !confirmation) return Alert.alert(t('required'));
    if (newPassword !== confirmation) return Alert.alert(t('passwordsDiffer'));
    if (!online) return Alert.alert(t('offlineAction'));
    setBusy(true);
    try {
      await authApi.changePassword(currentPassword, newPassword);
      setCurrentPassword(''); setNewPassword(''); setConfirmation('');
      Alert.alert(t('passwordUpdated'));
    } catch (error) {
      Alert.alert(error instanceof Error ? error.message : t('genericError'));
    } finally { setBusy(false); }
  };

  const signOutEverywhere = () => {
    if (!online) return Alert.alert(t('offlineAction'));
    Alert.alert(t('signOutEverywhere'), t('signOutEverywhereConfirm'), [
      { text: t('cancel'), style: 'cancel' },
      { text: t('signOutEverywhere'), style: 'destructive', onPress: async () => {
        setBusy(true);
        try { await authApi.signOutEverywhere(); } catch (error) { Alert.alert(error instanceof Error ? error.message : t('genericError')); } finally { setBusy(false); }
      } },
    ]);
  };

  return <Screen scroll>
    {!online && <Notice>{t('offlineReadOnly')}</Notice>}
    <View>
      <Field label={t('currentPassword')} value={currentPassword} onChangeText={setCurrentPassword} secureTextEntry autoComplete="current-password" />
    </View>
    <Field label={t('newPassword')} value={newPassword} onChangeText={setNewPassword} secureTextEntry autoComplete="new-password" />
    <Field label={t('confirmNewPassword')} value={confirmation} onChangeText={setConfirmation} secureTextEntry autoComplete="new-password" />
    <Button title={t('changePassword')} onPress={savePassword} loading={busy} disabled={!online} />
    <Button title={t('signOutEverywhere')} onPress={signOutEverywhere} disabled={!online || busy} />
  </Screen>;
}
