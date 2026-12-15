import type { PropsWithChildren, ReactNode } from 'react';
import { Pressable, ScrollView, TextInput, type TextInputProps, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from '@/components/nativewindui/text';
import { Button as GluestackButton } from '@/components/ui/button';
import { cn } from '@/lib/cn';

type ScreenProps = PropsWithChildren<{ scroll?: boolean; safeTop?: boolean; tab?: boolean; className?: string }>;

export function Screen({ children, scroll = false, safeTop = false, tab = false, className }: ScreenProps) {
  const edges = [...(safeTop ? ['top' as const] : []), ...(tab ? [] : ['bottom' as const]), 'left' as const, 'right' as const];
  if (scroll) {
    return <SafeAreaView className={cn('flex-1 bg-canvas', className)} edges={edges}>
      <ScrollView keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets contentInsetAdjustmentBehavior="automatic"
        contentContainerClassName="gap-5 px-5 pb-10 pt-4">{children}</ScrollView>
    </SafeAreaView>;
  }
  return <SafeAreaView className={cn('flex-1 bg-canvas', className)} edges={edges}>{children}</SafeAreaView>;
}

export function Button({ title, onPress, disabled, variant = 'primary', loading, className }: {
  title: string; onPress: () => void; disabled?: boolean; variant?: 'primary' | 'secondary' | 'danger' | 'ghost'; loading?: boolean; className?: string;
}) {
  const action = variant === 'secondary' ? 'secondary' : variant === 'ghost' ? 'ghost' : variant;
  return <GluestackButton title={title} onPress={onPress} disabled={disabled} loading={loading} action={action} className={className} />;
}

// `grow`: a single-value field (no line breaks) whose box grows with long values instead of overflowing.
// Font size is set without Tailwind's line-height: on iOS a lineHeight on TextInput shifts the text out of the box.
export function Field({ label, multiline, grow, inline, className, ...props }: TextInputProps & { label: string; className?: string; grow?: boolean; inline?: boolean }) {
  const wraps = multiline || grow;
  // `inline`: label left, borderless value right; meant for rows inside a grouped card.
  if (inline) {
    return <View className={cn('min-h-[52px] flex-row items-start px-4', className)}>
      <Text variant="body" tone="muted" className="w-[104px] shrink-0 pt-[14px]" numberOfLines={2}>{label}</Text>
      <TextInput {...props} accessibilityLabel={label} multiline={wraps} scrollEnabled={wraps ? false : undefined} submitBehavior={grow ? 'blurAndSubmit' : undefined} placeholderTextColor="#89938C"
        className={cn('min-w-0 flex-1 py-[14px] text-[16px] text-ink', multiline && 'min-h-[96px]')} textAlignVertical="top" />
    </View>;
  }
  return <View className={cn('gap-2', className)}><Text variant="label" className="ml-1">{label}</Text>
    <TextInput {...props} multiline={wraps} scrollEnabled={wraps ? false : undefined} submitBehavior={grow ? 'blurAndSubmit' : undefined} placeholderTextColor="#89938C"
      className={cn('min-h-[54px] rounded-2xl border border-line bg-paper px-4 text-[16px] text-ink', wraps && 'pb-[15px] pt-[15px]', multiline && 'min-h-[124px]')}
      textAlignVertical={wraps ? 'top' : 'center'} />
  </View>;
}

export function Notice({ children, danger = false }: { children: ReactNode; danger?: boolean }) {
  return <View className={cn('flex-row items-start rounded-2xl border border-forest/10 bg-sage px-4 py-3', danger && 'border-danger/10 bg-red-50')}>
    <View className={cn('mr-3 mt-1 h-2 w-2 rounded-full bg-moss', danger && 'bg-danger')} />
    <Text className="min-w-0 flex-1" variant="body" tone={danger ? 'danger' : 'default'}>{children}</Text>
  </View>;
}

export function Segmented<T extends string>({ value, options, onChange, compact = false, wrap = true }: {
  value: T; options: { value: T; label: string }[]; onChange: (value: T) => void; compact?: boolean; wrap?: boolean;
}) {
  return <View className={cn('flex-row gap-2', wrap && 'flex-wrap')}>{options.map((option) => {
    const active = value === option.value;
    return <Pressable key={option.value} accessibilityRole="button" accessibilityState={{ selected: active }} onPress={() => onChange(option.value)} className={cn(
      'rounded-full border border-line bg-paper px-4 py-2.5 active:opacity-70', compact && 'px-3 py-2', active && 'border-forest bg-forest',
    )}><Text variant="caption" tone={active ? 'inverse' : 'muted'} numberOfLines={1}>{option.label}</Text></Pressable>;
  })}</View>;
}

export function SectionHeader({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: ReactNode }) {
  return <View className="flex-row items-end justify-between"><View className="min-w-0 flex-1">
    {eyebrow ? <Text variant="caption" tone="brand" className="mb-1 uppercase tracking-[1.5px]">{eyebrow}</Text> : null}
    <Text variant="title">{title}</Text>
  </View>{action}</View>;
}
