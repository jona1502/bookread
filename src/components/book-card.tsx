import { Image, Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Icon } from '@/components/nativewindui/icon';
import { Text } from '@/components/nativewindui/text';
import { cn } from '@/lib/cn';
import type { LibraryBook } from '@/lib/types';

const statusStyles = {
  unread: 'bg-stone-100', reading: 'bg-amber-100', read: 'bg-sage', paused: 'bg-orange-100',
} as const;

export function BookCard({ book, onPress }: { book: LibraryBook; onPress: () => void }) {
  const { t } = useTranslation();
  return (
    <Pressable onPress={onPress} className="flex-row gap-4 rounded-[24px] border border-line bg-paper p-3 active:scale-[0.99] active:opacity-80">
      <View className="h-[118px] w-[80px] overflow-hidden rounded-xl bg-sage">
        {book.coverUrl ? <Image source={{ uri: book.coverUrl }} className="h-full w-full" resizeMode="cover" /> : (
          <View className="h-full w-full items-center justify-center"><Icon name="book-open" size={28} color="#397154" /></View>
        )}
      </View>
      <View className="flex-1 justify-center py-1">
        <View className={cn('mb-2 self-start rounded-full px-2.5 py-1', statusStyles[book.status])}>
          <Text variant="caption" tone="brand">{t(book.status)}</Text>
        </View>
        <Text variant="heading" numberOfLines={2}>{book.title}</Text>
        <Text variant="body" tone="muted" className="mt-1" numberOfLines={1}>{book.authors.join(', ') || '—'}</Text>
        <View className="mt-2 flex-row items-center justify-between">
          <Text variant="caption" tone="muted">ISBN {book.isbn13}</Text>
          <Icon name="chevron-right" size={18} color="#68746C" />
        </View>
      </View>
    </Pressable>
  );
}
