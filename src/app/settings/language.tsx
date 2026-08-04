import { useTranslation } from 'react-i18next';
import { Screen, Segmented } from '@/components/core';
import { setAppLanguage } from '@/lib/i18n';

export default function LanguageSettingsScreen() {
  const { t, i18n } = useTranslation();
  const language: 'de' | 'en' = i18n.resolvedLanguage?.startsWith('en') ? 'en' : 'de';
  return <Screen scroll>
    <Segmented value={language} onChange={setAppLanguage} options={[
      { value: 'de', label: t('german') },
      { value: 'en', label: t('english') },
    ]} />
  </Screen>;
}
