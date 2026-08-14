import { Redirect, useRouter } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { AuthLoading, useAuth } from '@/providers/app-provider';
import { Button, Screen } from '@/components/core';
import { Text } from '@/components/nativewindui/text';
import { Icon } from '@/components/nativewindui/icon';

export default function Index() {
  const { user, mode, loading, startGuest, chooseAccount } = useAuth(); const router = useRouter(); const { t } = useTranslation();
  if (loading) return <AuthLoading />;
  if (user || mode === 'guest') return <Redirect href="/(tabs)/library" />;
  return <Screen safeTop><View className="flex-1 justify-center gap-5 px-6"><View className="items-center pb-5"><View className="mb-5 h-24 w-24 items-center justify-center rounded-[32px] bg-forest"><Icon name="book-open" size={40} color="#FFFFFF" /></View><Text variant="display">Bookstate</Text><Text tone="muted" className="mt-3 text-center">{t('welcomeChoice')}</Text></View>
    <Button title={t('continueAsGuest')} onPress={() => startGuest()} />
    <Button title={t('signIn')} variant="secondary" onPress={async () => { await chooseAccount(); router.push('/(auth)/login'); }} />
    <Button title={t('signUp')} variant="ghost" onPress={async () => { await chooseAccount(); router.push('/(auth)/register'); }} />
  </View></Screen>;
}
