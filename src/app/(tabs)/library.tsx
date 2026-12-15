import { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, RefreshControl, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { BookCard } from '@/components/book-card';
import { Button, Notice } from '@/components/core';
import { Icon } from '@/components/nativewindui/icon';
import { Text } from '@/components/nativewindui/text';
import { SortMenu } from '@/components/sort-menu';
import { StatusTabs } from '@/components/status-tabs';
import { colors } from '@/constants/colors';
import { useLibrary } from '@/hooks/use-library';
import { useOnline } from '@/hooks/use-online';
import { useAuth } from '@/providers/app-provider';
import type { ReadingStatus } from '@/lib/types';

type Filter = ReadingStatus | 'all';
type Sort = 'newest' | 'title' | 'author';

export default function LibraryScreen() {
  const { t } = useTranslation(); const router = useRouter(); const online = useOnline(); const { user } = useAuth();
  const { data = [], isLoading, error, refetch, isRefetching } = useLibrary();
  const [query, setQuery] = useState(''); const [filter, setFilter] = useState<Filter>('all'); const [sort, setSort] = useState<Sort>('newest');
  const hasBooks = data.length > 0;
  const books = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return data.filter((book) => filter === 'all' || book.status === filter)
      .filter((book) => !needle || `${book.title} ${book.authors.join(' ')} ${book.isbn13}`.toLocaleLowerCase().includes(needle))
      .sort((a, b) => sort === 'newest' ? b.createdAt.localeCompare(a.createdAt) : sort === 'title' ? a.title.localeCompare(b.title) : (a.authors[0] || '').localeCompare(b.authors[0] || ''));
  }, [data, filter, query, sort]);
  if (isLoading && !data.length) return <SafeAreaView className="flex-1 items-center justify-center bg-canvas" edges={['top', 'left', 'right']}><ActivityIndicator size="large" color={colors.primary} /></SafeAreaView>;
  return <SafeAreaView className="flex-1 bg-canvas" edges={['top', 'left', 'right']}>
    <View className="flex-1 px-5 pt-3">
      <View className="mb-4 flex-row items-start justify-between"><View className="min-w-0 flex-1 pr-4"><Text variant="display" numberOfLines={1} adjustsFontSizeToFit>{t('library')}</Text>
        <Text variant="body" tone="muted" className="mt-1">{t('booksCount', { count: data.length })}</Text></View>
        <Pressable accessibilityRole="button" accessibilityLabel={t('a11yAddBook')} onPress={() => router.push('/(tabs)/scan')} className="h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest active:opacity-80"><Icon name="plus" size={24} color={colors.white} /></Pressable></View>
      {user && !online && <View className="mb-3"><Notice>{t('offlineReadOnly')}</Notice></View>}
      {hasBooks ? <>
        <View className="mb-3 flex-row items-center gap-3">
          <View className="min-w-0 flex-1 flex-row items-center rounded-2xl border border-line bg-paper px-4"><Icon name="search" size={19} color={colors.muted} /><TextInput value={query} onChangeText={setQuery} placeholder={t('search')} placeholderTextColor="#89938C" accessibilityLabel={t('search')} returnKeyType="search" autoCorrect={false} className="h-[52px] min-w-0 flex-1 pl-3 text-base text-ink" />
            {query ? <Pressable hitSlop={10} accessibilityRole="button" accessibilityLabel={t('a11yClearSearch')} onPress={() => setQuery('')}><Icon name="x-circle" size={18} color={colors.muted} /></Pressable> : null}</View>
          <SortMenu value={sort} onChange={setSort} defaultValue="newest" options={(['newest', 'title', 'author'] as Sort[]).map((value) => ({ value, label: t(value === 'title' ? 'titleSort' : value === 'author' ? 'authorSort' : 'newest') }))} />
        </View>
        <View className="mb-3"><StatusTabs value={filter} onChange={setFilter} options={(['all', 'unread', 'reading', 'read', 'paused'] as Filter[]).map((value) => ({ value, label: t(value) }))} /></View>
      </> : null}
      {error && !data.length ? <View className="flex-1 items-center justify-center gap-4"><Text>{t('genericError')}</Text><Button title={t('retry')} onPress={() => refetch()} /></View> :
        <FlatList data={books} keyExtractor={(book) => book.id} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={() => { refetch(); }} tintColor={colors.primary} />} contentContainerClassName={books.length ? 'gap-3 pb-6' : 'flex-grow'}
          renderItem={({ item }) => <BookCard book={item} onPress={() => router.push({ pathname: '/book/[id]', params: { id: item.id } })} />}
          ListEmptyComponent={hasBooks ? <View className="flex-1 items-center justify-center px-6 pb-10"><Text variant="title" className="text-center">{t('noResults')}</Text><Text tone="muted" className="mb-5 mt-2 text-center">{t('noResultsHint')}</Text><Button className="w-full" variant="secondary" title={t('resetFilters')} onPress={() => { setQuery(''); setFilter('all'); }} /></View> : <View className="flex-1 items-center justify-center px-6 pb-10"><View className="mb-5 h-20 w-20 items-center justify-center rounded-[28px] bg-sage"><Icon name="book-open" size={34} color={colors.primary} /></View><Text variant="title" className="text-center">{t('emptyLibrary')}</Text><Text tone="muted" className="mb-5 mt-2 text-center">{t('emptyLibraryHint')}</Text><Button className="w-full" title={t('scan')} onPress={() => router.push('/(tabs)/scan')} /></View>} />}
    </View>
  </SafeAreaView>;
}
