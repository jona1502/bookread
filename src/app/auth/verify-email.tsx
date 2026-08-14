import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Notice, Screen } from '@/components/core';
import { Text } from '@/components/nativewindui/text';
import { authApi } from '@/lib/auth';
import { colors } from '@/constants/colors';

export default function VerifyEmailScreen() {
  const { token } = useLocalSearchParams<{ token?: string }>(); const router = useRouter(); const { t } = useTranslation();
  const [state, setState] = useState<'loading' | 'success' | 'error'>(token ? 'loading' : 'error');
  useEffect(() => { if (token) authApi.verifyEmail(token).then(() => setState('success')).catch(() => setState('error')); }, [token]);
  return <Screen safeTop><View className="flex-1 items-center justify-center gap-5 px-6">
    {state === 'loading' && <ActivityIndicator size="large" color={colors.primary} />}
    <Text variant="title" className="text-center">{t(state === 'success' ? 'verificationSuccess' : state === 'error' ? 'verificationFailed' : 'verificationRunning')}</Text>
    {state === 'error' && <Notice danger>{t('verificationFailedHint')}</Notice>}
    {state !== 'loading' && <Button className="w-full" title={t('signIn')} onPress={() => router.replace('/(auth)/login')} />}
  </View></Screen>;
}
