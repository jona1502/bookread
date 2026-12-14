import { useState } from 'react';
import { errorText } from '@/lib/errors';
import { Alert, View } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Field, Notice, Screen } from './core';
import { Icon } from '@/components/nativewindui/icon';
import { Text } from '@/components/nativewindui/text';
import { ApiError, isApiConfigured } from '@/lib/api';
import { authApi } from '@/lib/auth';

export function AuthForm({ mode }: { mode: 'login' | 'register' | 'reset' }) {
  const { t } = useTranslation(); const router = useRouter();
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState(''); const [loading, setLoading] = useState(false);
  const submit = async () => {
    if (!email || (mode === 'register' && !name.trim()) || (mode !== 'reset' && !password)) return Alert.alert(t('required'));
    if (mode === 'register' && password !== confirmation) return Alert.alert(t('passwordsDiffer'));
    if (!isApiConfigured) return Alert.alert(t('configurationMissing'));
    setLoading(true);
    try {
      if (mode === 'login') await authApi.signIn(email.trim(), password);
      else if (mode === 'register') { const result = await authApi.signUp(name.trim(), email.trim(), password); if (result.requiresEmailVerification) Alert.alert(t('emailConfirmation')); router.replace('/(auth)/login'); }
      else { await authApi.requestPasswordReset(email.trim()); Alert.alert(t('resetSent')); router.back(); }
    } catch (error) {
      if (mode === 'login' && error instanceof ApiError && error.code === 'EMAIL_NOT_VERIFIED') {
        Alert.alert(t('emailNotVerified'), t('emailNotVerifiedHint'), [{ text: t('cancel'), style: 'cancel' }, { text: t('resendVerification'), onPress: () => authApi.resendVerification(email.trim()).then(() => Alert.alert(t('verificationResent'))).catch(() => Alert.alert(t('genericError'))) }]);
      } else Alert.alert(t('genericError'), errorText(error, t));
    } finally { setLoading(false); }
  };
  const title = t(mode === 'login' ? 'signIn' : mode === 'register' ? 'signUp' : 'resetPassword');
  return <Screen scroll safeTop><View className="items-center pb-2 pt-3"><View className="mb-4 h-20 w-20 items-center justify-center rounded-[28px] bg-forest"><Icon name="book-open" size={34} color="#FFFFFF" /></View>
    <Text variant="caption" tone="brand" className="uppercase tracking-[2px]">{t('appName')}</Text><Text variant="display" className="mt-2 text-center">{title}</Text>
    <Text tone="muted" className="mt-2 max-w-[300px] text-center">{mode === 'login' ? t('authWelcome') : mode === 'register' ? t('authCreateHint') : t('authResetHint')}</Text></View>
    {!isApiConfigured && <Notice danger>{t('configurationMissing')}</Notice>}
    <View className="gap-4 rounded-[28px] border border-line bg-paper p-5">{mode === 'register' && <Field label={t('name')} value={name} onChangeText={setName} autoCapitalize="words" autoComplete="name" />}
      <Field label={t('email')} value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" autoComplete="email" />
      {mode !== 'reset' && <Field label={t('password')} value={password} onChangeText={setPassword} secureTextEntry autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />}
      {mode === 'register' && <Field label={t('confirmPassword')} value={confirmation} onChangeText={setConfirmation} secureTextEntry />}
      <Button title={title} onPress={submit} loading={loading} />{mode === 'login' && <Link href="/(auth)/reset" className="py-1 text-center font-bold text-forest">{t('forgotPassword')}</Link>}
    </View>
    {mode !== 'reset' && <View className="flex-row flex-wrap justify-center gap-2"><Text tone="muted">{t(mode === 'login' ? 'noAccount' : 'haveAccount')}</Text><Link href={mode === 'login' ? '/(auth)/register' : '/(auth)/login'} className="font-bold text-forest">{t(mode === 'login' ? 'signUp' : 'signIn')}</Link></View>}
  </Screen>;
}
