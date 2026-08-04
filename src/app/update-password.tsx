import { useState } from 'react';
import { Alert, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Field, Screen } from '@/components/core';
import { Icon } from '@/components/nativewindui/icon';
import { Text } from '@/components/nativewindui/text';
import { authApi } from '@/lib/auth';

export default function UpdatePasswordScreen() {
  const { t } = useTranslation(); const router = useRouter(); const [password, setPassword] = useState('');
  const { token = '' } = useLocalSearchParams<{ token?: string }>(); const [confirmation, setConfirmation] = useState(''); const [busy, setBusy] = useState(false);
  const update = async () => {
    if (!password || password.length < 8) return Alert.alert(t('required'));
    if (password !== confirmation) return Alert.alert(t('passwordsDiffer'));
    setBusy(true);
    try { await authApi.resetPassword(token, password); Alert.alert(t('passwordUpdated')); router.replace('/(auth)/login'); }
    catch (error) { Alert.alert(error instanceof Error ? error.message : t('genericError')); } finally { setBusy(false); }
  };
  return <Screen scroll safeTop><View className="items-center pb-2 pt-3"><View className="mb-5 h-20 w-20 items-center justify-center rounded-[28px] bg-sage"><Icon name="key" size={32} color="#174B35" /></View><Text variant="display" className="text-center">{t('newPassword')}</Text></View>
    <View className="gap-4 rounded-[28px] border border-line bg-paper p-5"><Field label={t('newPassword')} value={password} onChangeText={setPassword} secureTextEntry autoComplete="new-password" />
      <Field label={t('confirmPassword')} value={confirmation} onChangeText={setConfirmation} secureTextEntry autoComplete="new-password" /><Button title={t('save')} onPress={update} loading={busy} /></View>
  </Screen>;
}
