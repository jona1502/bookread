import { tva, type VariantProps } from '@gluestack-ui/utils/nativewind-utils';
import { ActivityIndicator, Pressable, type PressableProps } from 'react-native';
import { Text } from '@/components/nativewindui/text';
import { cn } from '@/lib/cn';

const buttonStyle = tva({
  base: 'min-h-[52px] flex-row items-center justify-center rounded-2xl px-5 active:opacity-80',
  variants: { action: { primary: 'bg-forest', secondary: 'bg-sage', outline: 'border border-line bg-paper', danger: 'bg-danger', ghost: 'bg-transparent' }, size: { sm: 'min-h-[42px] rounded-xl px-4', md: '', lg: 'min-h-[58px] rounded-[20px]' } },
  defaultVariants: { action: 'primary', size: 'md' },
});
type Props = PressableProps & VariantProps<typeof buttonStyle> & { title: string; loading?: boolean; className?: string };
export function Button({ title, loading, disabled, action = 'primary', size = 'md', className, ...props }: Props) {
  const inverse = action === 'primary' || action === 'danger';
  return <Pressable accessibilityRole="button" className={cn(buttonStyle({ action, size }), (disabled || loading) && 'opacity-40', className)} disabled={disabled || loading} {...props}>
    {loading ? <ActivityIndicator color={inverse ? '#FFFFFF' : '#174B35'} /> : <Text variant="label" tone={inverse ? 'inverse' : 'brand'}>{title}</Text>}
  </Pressable>;
}
