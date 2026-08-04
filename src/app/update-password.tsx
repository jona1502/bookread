import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Field, Screen } from '@/components/core';
import { colors } from '@/constants/colors';
import { space, type } from '@/constants/theme';
import { authApi } from '@/lib/auth';

export default function UpdatePasswordScreen() {
  const { t } = useTranslation(); const router = useRouter(); const [password, setPassword] = useState('');
  const { token = '' } = useLocalSearchParams<{ token?: string }>();
  const [confirmation, setConfirmation] = useState(''); const [busy, setBusy] = useState(false);
  const update = async () => {
    if (!password || password.length < 8) return Alert.alert(t('required'));
    if (password !== confirmation) return Alert.alert(t('passwordsDiffer'));
    setBusy(true);
    try { await authApi.resetPassword(token, password); Alert.alert(t('passwordUpdated')); router.replace('/(auth)/login'); }
    catch (error) { Alert.alert(error instanceof Error ? error.message : t('genericError')); }
    finally { setBusy(false); }
  };
  return <Screen scroll><View style={styles.header}>
      <Text accessibilityRole="header" style={styles.title}>{t('newPassword')}</Text>
      <Text style={styles.hint}>{t('newPasswordHint')}</Text>
    </View>
    <Field label={t('newPassword')} value={password} onChangeText={setPassword} secureTextEntry />
    <Field label={t('confirmPassword')} value={confirmation} onChangeText={setConfirmation} secureTextEntry />
    <Button title={t('save')} onPress={update} loading={busy} />
  </Screen>;
}

const styles = StyleSheet.create({
  header: { marginTop: space.xxxl, marginBottom: space.xs, gap: space.xs },
  title: { ...type.display }, hint: { ...type.body, color: colors.muted },
});
