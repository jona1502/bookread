import { useState } from 'react';
import { Modal, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Icon } from '@/components/nativewindui/icon';
import { Text } from '@/components/nativewindui/text';
import { colors } from '@/constants/colors';

export function SortMenu<T extends string>({ options, value, onChange, defaultValue }: {
  options: { value: T; label: string }[]; value: T; onChange: (value: T) => void; defaultValue?: T;
}) {
  const { t } = useTranslation(); const insets = useSafeAreaInsets(); const [open, setOpen] = useState(false);
  return <>
    <Pressable accessibilityRole="button" accessibilityLabel={t('a11ySort')} onPress={() => setOpen(true)} className="h-[54px] w-[54px] shrink-0 items-center justify-center rounded-2xl border border-line bg-paper active:opacity-70">
      <Icon name="sliders" size={20} color={colors.ink} />
      {defaultValue !== undefined && value !== defaultValue ? <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border border-paper bg-forest" /> : null}
    </Pressable>
    <Modal transparent animationType="fade" visible={open} onRequestClose={() => setOpen(false)} statusBarTranslucent>
      <View className="flex-1 justify-end">
        <Pressable accessibilityRole="button" accessibilityLabel={t('close')} onPress={() => setOpen(false)} className="absolute inset-0 bg-black/40" />
        <View className="rounded-t-3xl bg-paper px-5 pt-5" style={{ paddingBottom: insets.bottom + 16 }}>
          <Text variant="heading" className="mb-2">{t('sortBy')}</Text>
          {options.map((option) => {
            const active = option.value === value;
            return <Pressable key={option.value} accessibilityRole="radio" accessibilityState={{ checked: active }} onPress={() => { onChange(option.value); setOpen(false); }} className="min-h-[52px] flex-row items-center justify-between active:opacity-70">
              <Text tone={active ? 'default' : 'muted'} className={active ? 'font-bold' : undefined}>{option.label}</Text>
              {active ? <Icon name="check" size={20} color={colors.primary} /> : null}
            </Pressable>;
          })}
        </View>
      </View>
    </Modal>
  </>;
}
