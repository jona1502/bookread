import '@/lib/design-translations';
import { cva, type VariantProps } from 'class-variance-authority';
import { Text as RNText, type TextProps } from 'react-native';
import { cn } from '@/lib/cn';

const textVariants = cva('text-ink', {
  variants: {
    variant: {
      display: 'text-[34px] leading-[40px] font-extrabold tracking-[-0.8px]', title: 'text-[24px] leading-8 font-extrabold tracking-[-0.35px]',
      heading: 'text-[18px] leading-6 font-bold', body: 'text-base leading-6', label: 'text-sm leading-5 font-bold', caption: 'text-xs leading-4 font-semibold',
    },
    tone: { default: 'text-ink', muted: 'text-muted', brand: 'text-forest', inverse: 'text-white', danger: 'text-danger' },
  },
  defaultVariants: { variant: 'body', tone: 'default' },
});
export function Text({ className, variant, tone, ...props }: TextProps & VariantProps<typeof textVariants>) {
  return <RNText className={cn(textVariants({ variant, tone }), className)} {...props} />;
}
