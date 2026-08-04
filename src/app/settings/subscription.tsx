import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Screen } from '@/components/core';
import { colors } from '@/constants/colors';
import { useAuth } from '@/providers/app-provider';

export default function SubscriptionSettingsScreen() {
  const { t } = useTranslation(); const { user } = useAuth();
  const plan = user?.subscriptionPlan ?? 'free';
  const planName = t(plan === 'free' ? 'freePlan' : plan === 'plus' ? 'plusPlan' : 'familyPlan');
  const description = t(plan === 'free' ? 'freePlanDescription' : plan === 'plus' ? 'plusPlanDescription' : 'familyPlanDescription');

  return <Screen scroll>
    <Text style={styles.section}>{t('subscription')}</Text>
    <View style={styles.card}>
      <Text style={styles.label}>{t('currentPlan')}</Text>
      <Text style={styles.plan}>{planName}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
    <Text style={styles.section}>{t('payments')}</Text>
    <View style={styles.card}>
      <Text style={styles.label}>{t('paymentMethod')}</Text>
      <Text style={styles.value}>{t('noPaymentMethod')}</Text>
    </View>
  </Screen>;
}

const styles = StyleSheet.create({
  section: { color: colors.ink, fontSize: 18, fontWeight: '800', marginTop: 4 },
  card: { backgroundColor: colors.surface, borderRadius: 16, padding: 18, gap: 7, borderWidth: 1, borderColor: colors.border },
  label: { color: colors.muted, fontSize: 13, fontWeight: '600' },
  plan: { color: colors.primary, fontSize: 26, fontWeight: '800' },
  value: { color: colors.ink, fontSize: 16, fontWeight: '600' },
  description: { color: colors.muted, lineHeight: 20 },
});
