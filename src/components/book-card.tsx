import { useState } from 'react';
import { Image, Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Icon } from '@/components/nativewindui/icon';
import { Text } from '@/components/nativewindui/text';
import { colors } from '@/constants/colors';
import { cn } from '@/lib/cn';
import type { LibraryBook } from '@/lib/types';

const statusStyles = { unread: 'bg-canvas', reading: 'bg-moss/20', read: 'bg-sage', paused: 'bg-clay/20' } as const;
export function BookCard({ book, onPress }: { book: LibraryBook; onPress: () => void }) {
  const { t } = useTranslation(); const [failedCover, setFailedCover] = useState<string | null>(null);
  return <Pressable accessibilityRole="button" accessibilityLabel={`${book.title}, ${t(book.status)}`} onPress={onPress} className="flex-row gap-4 rounded-[24px] border border-line bg-paper p-3 active:opacity-80">
    <View className="h-[112px] w-[76px] shrink-0 overflow-hidden rounded-xl bg-sage">{book.coverUrl && failedCover !== book.coverUrl ? <Image source={{ uri: book.coverUrl }} className="h-full w-full" resizeMode="cover" accessible={false} accessibilityIgnoresInvertColors onError={() => setFailedCover(book.coverUrl!)} /> : <View className="h-full w-full items-center justify-center"><Icon name="book-open" size={28} color={colors.primary} /></View>}</View>
    <View className="min-w-0 flex-1 justify-center py-1"><View className={cn('mb-2 self-start rounded-full px-2.5 py-1', statusStyles[book.status])}><Text variant="caption" tone="brand">{t(book.status)}</Text></View>
      <Text variant="heading" numberOfLines={2}>{book.title}</Text><Text variant="body" tone="muted" className="mt-1" numberOfLines={1}>{book.authors.join(', ') || '—'}</Text>
      <View className="mt-2 flex-row items-center justify-between"><Text variant="caption" tone="muted" numberOfLines={1} className="min-w-0 flex-1">ISBN {book.isbn13}</Text><Icon name="chevron-right" size={18} color={colors.muted} /></View>
    </View>
  </Pressable>;
}
