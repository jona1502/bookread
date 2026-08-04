import { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { BookCard } from '@/components/book-card';
import { Button, Notice, Segmented } from '@/components/core';
import { Icon } from '@/components/nativewindui/icon';
import { Text } from '@/components/nativewindui/text';
import { colors } from '@/constants/colors';
import { useLibrary } from '@/hooks/use-library';
import { useOnline } from '@/hooks/use-online';
import type { ReadingStatus } from '@/lib/types';

type Filter = ReadingStatus | 'all';
type Sort = 'newest' | 'title' | 'author';

export default function LibraryScreen() {
  const { t } = useTranslation(); const router = useRouter(); const online = useOnline();
  const { data = [], isLoading, error, refetch } = useLibrary();
  const [query, setQuery] = useState(''); const [filter, setFilter] = useState<Filter>('all'); const [sort, setSort] = useState<Sort>('newest');
  const books = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return data.filter((book) => filter === 'all' || book.status === filter)
      .filter((book) => !needle || `${book.title} ${book.authors.join(' ')} ${book.isbn13}`.toLocaleLowerCase().includes(needle))
      .sort((a, b) => sort === 'newest' ? b.createdAt.localeCompare(a.createdAt) : sort === 'title' ? a.title.localeCompare(b.title) : (a.authors[0] || '').localeCompare(b.authors[0] || ''));
  }, [data, filter, query, sort]);

  if (isLoading && !data.length) return <View className="flex-1 items-center justify-center bg-canvas"><ActivityIndicator size="large" color={colors.primary} /></View>;
  return <View className="flex-1 bg-canvas px-5 pt-4">
    <View className="mb-5 flex-row items-start justify-between">
      <View><Text variant="caption" tone="brand" className="mb-1 uppercase tracking-[1.6px]">BookNest</Text><Text variant="display">{t('library')}</Text>
        <Text variant="body" tone="muted" className="mt-1">{t('booksCount', { count: data.length })}</Text></View>
      <Pressable onPress={() => router.push('/(tabs)/scan')} className="mt-1 h-12 w-12 items-center justify-center rounded-2xl bg-forest active:opacity-80">
        <Icon name="plus" size={24} color="#FFFFFF" />
      </Pressable>
    </View>
    {!online && <View className="mb-4"><Notice>{t('offlineReadOnly')}</Notice></View>}
    <View className="mb-4 flex-row items-center rounded-2xl border border-line bg-paper px-4">
      <Icon name="search" size={19} color="#68746C" /><TextInput value={query} onChangeText={setQuery} placeholder={t('search')} placeholderTextColor="#89938C" className="h-[54px] flex-1 pl-3 text-base text-ink" />
      {query ? <Pressable onPress={() => setQuery('')}><Icon name="x-circle" size={18} color="#68746C" /></Pressable> : null}
    </View>
    <View className="mb-3"><Segmented compact value={filter} onChange={setFilter} options={(['all', 'unread', 'reading', 'read', 'paused'] as Filter[]).map((value) => ({ value, label: t(value) }))} /></View>
    <View className="mb-4"><Segmented compact value={sort} onChange={setSort} options={(['newest', 'title', 'author'] as Sort[]).map((value) => ({ value, label: t(value === 'title' ? 'titleSort' : value === 'author' ? 'authorSort' : 'newest') }))} /></View>
    {error && !data.length ? <View className="flex-1 items-center justify-center gap-4"><Text>{t('genericError')}</Text><Button title={t('retry')} onPress={() => refetch()} /></View> :
      <FlatList data={books} keyExtractor={(book) => book.id} showsVerticalScrollIndicator={false} contentContainerClassName={books.length ? 'gap-3 pb-32' : 'flex-grow'}
        renderItem={({ item }) => <BookCard book={item} onPress={() => router.push({ pathname: '/book/[id]', params: { id: item.id } })} />}
        ListEmptyComponent={<View className="flex-1 items-center justify-center px-8"><View className="mb-6 h-24 w-24 items-center justify-center rounded-[32px] bg-sage"><Icon name="book-open" size={40} color="#174B35" /></View><Text variant="title" className="text-center">{t('emptyLibrary')}</Text><Text tone="muted" className="mb-6 mt-2 text-center">{t('emptyLibraryHint')}</Text><Button className="w-full" title={t('scan')} onPress={() => router.push('/(tabs)/scan')} /></View>} />}
  </View>;
}
