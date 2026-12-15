import { useState } from 'react';
import { errorText } from '@/lib/errors';
import { View } from 'react-native';
import { notify } from '@/lib/dialog';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Field, Screen } from '@/components/core';
import { Icon } from '@/components/nativewindui/icon';
import { Text } from '@/components/nativewindui/text';
import { authApi } from '@/lib/auth';

export default function UpdatePasswordScreen() {
  const { t } = useTranslation(); const router = useRouter(); const [password, setPassword] = useState('');
  const { token = '' } = useLocalSearchParams<{ token?: string }>(); const [confirmation, setConfirmation] = useState(''); const [busy, setBusy] = useState(false);
  const missingToken = !token;
  const update = async () => {
    if (!password || password.length < 8) return notify(t('required'));
    if (password !== confirmation) return notify(t('passwordsDiffer'));
    setBusy(true);
    try { await authApi.resetPassword(token, password); notify(t('passwordUpdated')); router.replace('/(auth)/login'); }
    catch (error) { notify(t('errorTitle'), errorText(error, t)); } finally { setBusy(false); }
  };
  if (missingToken) return <Screen scroll safeTop><View className="items-center gap-4 pt-6"><View className="mb-1 h-20 w-20 items-center justify-center rounded-[28px] bg-sage"><Icon name="key" size={32} color="#174B35" /></View>
    <Text variant="display" className="text-center">{t('invalidLinkTitle')}</Text><Text tone="muted" className="text-center">{t('invalidToken')}</Text>
    <Button title={t('resetPassword')} onPress={() => router.replace('/(auth)/reset')} /><Button title={t('backToLogin')} variant="secondary" onPress={() => router.replace('/(auth)/login')} /></View></Screen>;
  return <Screen scroll safeTop><View className="items-center pb-2 pt-3"><View className="mb-5 h-20 w-20 items-center justify-center rounded-[28px] bg-sage"><Icon name="key" size={32} color="#174B35" /></View><Text variant="display" className="text-center">{t('newPassword')}</Text></View>
    <View className="gap-4 rounded-[28px] border border-line bg-paper p-5"><Field label={t('newPassword')} value={password} onChangeText={setPassword} secureTextEntry autoComplete="new-password" />
      <Field label={t('confirmPassword')} value={confirmation} onChangeText={setConfirmation} secureTextEntry autoComplete="new-password" /><Button title={t('save')} onPress={update} loading={busy} /></View>
  </Screen>;
}
