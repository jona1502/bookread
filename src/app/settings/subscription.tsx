import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Screen } from '@/components/core';
import { Icon } from '@/components/nativewindui/icon';
import { Text } from '@/components/nativewindui/text';
import { useAuth } from '@/providers/app-provider';

export default function SubscriptionSettingsScreen() {
  const { t } = useTranslation(); const { user } = useAuth(); const plan = user?.subscriptionPlan ?? 'free';
  const planName = t(plan === 'free' ? 'freePlan' : plan === 'plus' ? 'plusPlan' : 'familyPlan');
  const description = t(plan === 'free' ? 'freePlanDescription' : plan === 'plus' ? 'plusPlanDescription' : 'familyPlanDescription');
  return <Screen scroll><Text variant="caption" tone="brand" className="uppercase tracking-[1.5px]">{t('subscription')}</Text>
    <View className="overflow-hidden rounded-[28px] bg-forest p-6"><View className="mb-8 flex-row items-start justify-between"><View className="h-12 w-12 items-center justify-center rounded-2xl bg-white/15"><Icon name="bookmark" size={22} color="#FFFFFF" /></View><Text variant="caption" tone="inverse" className="rounded-full bg-white/15 px-3 py-2">Bookstate</Text></View><Text variant="caption" tone="inverse" className="opacity-60">{t('currentPlan')}</Text><Text variant="display" tone="inverse" className="mt-1">{planName}</Text><Text variant="body" tone="inverse" className="mt-2 opacity-70">{description}</Text></View>
    <Text variant="heading">{t('payments')}</Text><View className="flex-row items-center rounded-[24px] border border-line bg-paper p-5"><View className="mr-4 h-12 w-12 items-center justify-center rounded-2xl bg-sage"><Icon name="credit-card" size={21} color="#174B35" /></View><View className="flex-1"><Text variant="caption" tone="muted">{t('paymentMethod')}</Text><Text variant="body" className="mt-1 font-bold">{t('noPaymentMethod')}</Text></View></View>
  </Screen>;
}
