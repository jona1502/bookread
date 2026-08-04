import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Field, Notice, Screen } from './core';
import { colors } from '@/constants/colors';
import { isApiConfigured } from '@/lib/api';
import { authApi } from '@/lib/auth';

export function AuthForm({ mode }: { mode: 'login' | 'register' | 'reset' }) {
  const { t } = useTranslation();
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!email || (mode === 'register' && !name.trim()) || (mode !== 'reset' && !password)) return Alert.alert(t('required'));
    if (mode === 'register' && password !== confirmation) return Alert.alert(t('passwordsDiffer'));
    if (!isApiConfigured) return Alert.alert(t('configurationMissing'));
    setLoading(true);
    try {
      if (mode === 'login') {
        await authApi.signIn(email.trim(), password);
      } else if (mode === 'register') {
        const result = await authApi.signUp(name.trim(), email.trim(), password);
        if (result.requiresEmailVerification) Alert.alert(t('emailConfirmation'));
        router.replace('/(auth)/login');
      } else {
        await authApi.requestPasswordReset(email.trim());
        Alert.alert(t('resetSent'));
        router.back();
      }
    } catch (error) { Alert.alert(error instanceof Error ? error.message : t('genericError')); }
    finally { setLoading(false); }
  };

  return <Screen scroll><View style={styles.hero}><Text style={styles.logo}>◉</Text><Text style={styles.brand}>{t('appName')}</Text>
    <Text style={styles.title}>{t(mode === 'login' ? 'signIn' : mode === 'register' ? 'signUp' : 'resetPassword')}</Text></View>
    {!isApiConfigured && <Notice danger>{t('configurationMissing')}</Notice>}
    {mode === 'register' && <Field label={t('name')} value={name} onChangeText={setName} autoCapitalize="words" autoComplete="name" />}
    <Field label={t('email')} value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" autoComplete="email" />
    {mode !== 'reset' && <Field label={t('password')} value={password} onChangeText={setPassword} secureTextEntry autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />}
    {mode === 'register' && <Field label={t('confirmPassword')} value={confirmation} onChangeText={setConfirmation} secureTextEntry />}
    <Button title={t(mode === 'login' ? 'signIn' : mode === 'register' ? 'signUp' : 'resetPassword')} onPress={submit} loading={loading} />
    {mode === 'login' && <Link href="/(auth)/reset" style={styles.link}>{t('forgotPassword')}</Link>}
    {mode !== 'reset' && <View style={styles.switch}><Text>{t(mode === 'login' ? 'noAccount' : 'haveAccount')}</Text>
      <Link href={mode === 'login' ? '/(auth)/register' : '/(auth)/login'} style={styles.link}>{t(mode === 'login' ? 'signUp' : 'signIn')}</Link></View>}
  </Screen>;
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', marginTop: 48, marginBottom: 18, gap: 8 }, logo: { fontSize: 46, color: colors.primary },
  brand: { color: colors.primary, fontSize: 18, fontWeight: '800' }, title: { color: colors.ink, fontSize: 30, fontWeight: '800' },
  link: { color: colors.primary, fontWeight: '700', textAlign: 'center' }, switch: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
});
