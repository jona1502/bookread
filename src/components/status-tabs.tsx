import { Pressable, ScrollView, View } from 'react-native';
import { Text } from '@/components/nativewindui/text';

export function StatusTabs<T extends string>({ options, value, onChange }: {
  options: { value: T; label: string }[]; value: T; onChange: (value: T) => void;
}) {
  return <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityRole="tablist" className="-mx-5 grow-0" contentContainerClassName="gap-5 px-5">
    {options.map((option) => {
      const active = option.value === value;
      return <Pressable key={option.value} accessibilityRole="tab" accessibilityState={{ selected: active }} onPress={() => onChange(option.value)} hitSlop={{ top: 6, bottom: 6, left: 4, right: 4 }} className="active:opacity-70">
        <Text variant="label" tone={active ? 'default' : 'muted'} numberOfLines={1} className="py-2">{option.label}</Text>
        <View className={active ? 'h-0.5 rounded-full bg-forest' : 'h-0.5 rounded-full bg-transparent'} />
      </Pressable>;
    })}
  </ScrollView>;
}
