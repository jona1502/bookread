import { useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button, Field, Notice, Screen } from '@/components/core';
import { authApi } from '@/lib/auth';
import { useOnline } from '@/hooks/use-online';
import { errorText } from '@/lib/errors';
import { confirm, notify } from '@/lib/dialog';

export default function SecuritySettingsScreen() {
  const { t } = useTranslation(); const online = useOnline();
  const [currentPassword, setCurrentPassword] = useState(''); const [newPassword, setNewPassword] = useState('');
  const [confirmation, setConfirmation] = useState(''); const [busy, setBusy] = useState(false);

  const savePassword = async () => {
    if (!currentPassword || !newPassword || !confirmation) return notify(t('required'));
    if (newPassword !== confirmation) return notify(t('passwordsDiffer'));
    if (!online) return notify(t('offlineAction'));
    setBusy(true);
    try {
      await authApi.changePassword(currentPassword, newPassword);
      setCurrentPassword(''); setNewPassword(''); setConfirmation('');
      notify(t('passwordUpdated'));
    } catch (error) {
      notify(t('genericError'), errorText(error, t));
    } finally { setBusy(false); }
  };

  const signOutEverywhere = async () => {
    if (!online) return notify(t('offlineAction'));
    if (!await confirm({ title: t('signOutEverywhere'), message: t('signOutEverywhereConfirm'), confirmText: t('signOutEverywhere'), cancelText: t('cancel'), destructive: true })) return;
    setBusy(true);
    try { await authApi.signOutEverywhere(); } catch (error) { notify(t('genericError'), errorText(error, t)); } finally { setBusy(false); }
  };

  return <Screen scroll>
    {!online && <Notice>{t('offlineReadOnly')}</Notice>}
    <View>
      <Field label={t('currentPassword')} value={currentPassword} onChangeText={setCurrentPassword} secureTextEntry autoComplete="current-password" />
    </View>
    <Field label={t('newPassword')} value={newPassword} onChangeText={setNewPassword} secureTextEntry autoComplete="new-password" />
    <Field label={t('confirmNewPassword')} value={confirmation} onChangeText={setConfirmation} secureTextEntry autoComplete="new-password" />
    <Button title={t('changePassword')} onPress={savePassword} loading={busy} disabled={!online} />
    <Button title={t('signOutEverywhere')} variant="secondary" onPress={() => { void signOutEverywhere(); }} disabled={!online || busy} />
  </Screen>;
}
