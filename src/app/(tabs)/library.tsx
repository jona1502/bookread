import { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { BookCard } from '@/components/book-card';
import { Button, Notice, Segmented } from '@/components/core';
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

  if (isLoading && !data.length) return <View style={styles.center}><ActivityIndicator size="large" color={colors.primary} /></View>;
  return <View style={styles.screen}>{!online && <Notice>{t('offlineReadOnly')}</Notice>}
    <Text style={styles.count}>{t('booksCount', { count: data.length })}</Text>
    <TextInput value={query} onChangeText={setQuery} placeholder={t('search')} placeholderTextColor={colors.muted} style={styles.search} />
    <Segmented value={filter} onChange={setFilter} options={(['all', 'unread', 'reading', 'read', 'paused'] as Filter[]).map((value) => ({ value, label: t(value) }))} />
    <Segmented value={sort} onChange={setSort} options={(['newest', 'title', 'author'] as Sort[]).map((value) => ({ value, label: t(value === 'title' ? 'titleSort' : value === 'author' ? 'authorSort' : 'newest') }))} />
    {error && !data.length ? <View style={styles.center}><Text>{t('genericError')}</Text><Button title={t('retry')} onPress={() => refetch()} /></View> :
      <FlatList data={books} keyExtractor={(book) => book.id} contentContainerStyle={books.length ? styles.list : styles.empty}
        renderItem={({ item }) => <BookCard book={item} onPress={() => router.push({ pathname: '/book/[id]', params: { id: item.id } })} />}
        ListEmptyComponent={<View style={styles.emptyInner}><Text style={styles.emptyTitle}>{t('emptyLibrary')}</Text><Text style={styles.emptyText}>{t('emptyLibraryHint')}</Text>
          <Button title={t('scan')} onPress={() => router.push('/(tabs)/scan')} /></View>} />}
  </View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12, backgroundColor: colors.background }, center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14, backgroundColor: colors.background },
  count: { color: colors.muted, fontWeight: '700' }, search: { minHeight: 48, paddingHorizontal: 14, borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, color: colors.ink },
  list: { gap: 12, paddingBottom: 24 }, empty: { flexGrow: 1 }, emptyInner: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10, padding: 30 },
  emptyTitle: { fontSize: 22, fontWeight: '800', color: colors.ink }, emptyText: { color: colors.muted, textAlign: 'center', marginBottom: 8 },
});
