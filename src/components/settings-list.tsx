import type { PropsWithChildren } from 'react';
import { Pressable, View } from 'react-native';
import { colors } from '@/constants/colors';
import { Icon } from '@/components/nativewindui/icon';
import { Text } from '@/components/nativewindui/text';
import { cn } from '@/lib/cn';

type IconName = React.ComponentProps<typeof Icon>['name'];

export function SettingsGroup({ title, footer, children }: PropsWithChildren<{ title?: string; footer?: string }>) {
  return <View>
    {title ? <Text variant="caption" tone="muted" className="mb-2 px-1 uppercase tracking-[1.5px]">{title}</Text> : null}
    <View className="overflow-hidden rounded-[24px] border border-line bg-paper">{children}</View>
    {footer ? <Text variant="caption" tone="muted" className="mt-2 px-1">{footer}</Text> : null}
  </View>;
}

export function SettingsRow({ title, icon, value, onPress, trailing = 'chevron', destructive = false, last = false }: {
  title: string; icon?: IconName; value?: string; onPress: () => void; trailing?: 'chevron' | 'external' | 'none'; destructive?: boolean; last?: boolean;
}) {
  return <Pressable accessibilityRole="button" onPress={onPress}
    className={cn('min-h-[52px] flex-row items-center px-4 py-3.5 active:bg-sage/50', !last && 'border-b border-line')}>
    {icon ? <View className="mr-3 h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sage"><Icon name={icon} size={18} color={colors.primary} /></View> : null}
    <Text variant="body" tone={destructive ? 'danger' : 'default'} className="min-w-0 flex-1" numberOfLines={1}>{title}</Text>
    {value ? <Text variant="body" tone="muted" className="ml-3 shrink-0" numberOfLines={1}>{value}</Text> : null}
    {trailing === 'chevron' ? <Icon name="chevron-right" size={20} color={colors.muted} style={{ marginLeft: 8 }} /> : null}
    {trailing === 'external' ? <Icon name="external-link" size={18} color={colors.muted} style={{ marginLeft: 8 }} /> : null}
  </Pressable>;
}
