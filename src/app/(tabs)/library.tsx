import { useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, RefreshControl, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { BookCard } from '@/components/book-card';
import { Button, ChipGroup, EmptyState, IconButton, Loading, Notice } from '@/components/core';
import { AlertIcon, BarcodeIcon, CheckIcon, CloseIcon, OpenBookIcon, SearchIcon, SortIcon } from '@/components/icons';
import { colors } from '@/constants/colors';
import { radius, shadow, space, tapSize, type } from '@/constants/theme';
import { useLibrary } from '@/hooks/use-library';
import { useOnline } from '@/hooks/use-online';
import type { ReadingStatus } from '@/lib/types';

type Filter = ReadingStatus | 'all';
type Sort = 'newest' | 'title' | 'author';

const FILTERS: Filter[] = ['all', 'reading', 'unread', 'read', 'paused'];
const SORTS: Sort[] = ['newest', 'title', 'author'];
const sortLabel: Record<Sort, string> = { newest: 'newest', title: 'titleSort', author: 'authorSort' };

export default function LibraryScreen() {
  const { t } = useTranslation(); const router = useRouter(); const online = useOnline();
  const { data = [], isLoading, isRefetching, error, refetch } = useLibrary();
  const [query, setQuery] = useState(''); const [filter, setFilter] = useState<Filter>('all');
  const [sort, setSort] = useState<Sort>('newest'); const [sortOpen, setSortOpen] = useState(false);

  /* Die Zähler stehen an den Filtern, damit man vor dem Tippen sieht, was dahinter liegt. */
  const counts = useMemo(() => data.reduce((total, book) => {
    total[book.status] = (total[book.status] ?? 0) + 1; return total;
  }, { all: data.length } as Record<string, number>), [data]);

  const books = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return data.filter((book) => filter === 'all' || book.status === filter)
      .filter((book) => !needle || `${book.title} ${book.authors.join(' ')} ${book.isbn13}`.toLocaleLowerCase().includes(needle))
      .sort((a, b) => sort === 'newest' ? b.createdAt.localeCompare(a.createdAt)
        : sort === 'title' ? a.title.localeCompare(b.title)
        : (a.authors[0] || '').localeCompare(b.authors[0] || ''));
  }, [data, filter, query, sort]);

  const filtered = Boolean(query.trim()) || filter !== 'all';
  if (isLoading && !data.length) return <SafeAreaView style={styles.screen} edges={['top']}><Loading /></SafeAreaView>;

  return <SafeAreaView style={styles.screen} edges={['top']}>
    {/*
      * Kopf und Filter bleiben stehen, nur die Liste rollt — dieselbe Aufteilung
      * wie im Telefon-Mockup der Website. Vorher rollte alles mit, und die zwei
      * umbrechenden Pillenreihen nahmen bis zu ein Drittel des Bildschirms ein.
      */}
    <View style={styles.header}>
      <View style={styles.titleRow}>
        <View style={styles.titleText}>
          <Text accessibilityRole="header" style={styles.title}>{t('library')}</Text>
          <Text style={styles.count}>{t('booksCount', { count: data.length })}</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel={t('sortBy')} onPress={() => setSortOpen(true)}
          style={({ pressed }) => [styles.sortButton, pressed && styles.pressed]}>
          <SortIcon size={16} color={colors.primary} />
          <Text style={styles.sortText}>{t(sortLabel[sort])}</Text>
        </Pressable>
      </View>

      <View style={styles.search}>
        <SearchIcon size={18} color={colors.muted} />
        <TextInput value={query} onChangeText={setQuery} placeholder={t('search')} accessibilityLabel={t('search')}
          placeholderTextColor={colors.muted} style={styles.searchInput} returnKeyType="search" autoCorrect={false} />
        {query ? <IconButton icon={CloseIcon} label={t('clearSearch')} onPress={() => setQuery('')} /> : null}
      </View>

      <ChipGroup value={filter} onChange={setFilter} label={t('filterBy')}
        options={FILTERS.map((value) => ({ value, label: t(value), count: counts[value] ?? 0 }))} />
    </View>

    {!online && <View style={styles.notice}><Notice tone="offline">{t('offlineReadOnly')}</Notice></View>}

    {error && !data.length
      ? <EmptyState icon={AlertIcon} title={t('genericError')} action={<Button title={t('retry')} onPress={() => refetch()} />} />
      : <FlatList data={books} keyExtractor={(book) => book.id} contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag"
          refreshControl={<RefreshControl refreshing={isRefetching && !isLoading} onRefresh={refetch}
            tintColor={colors.primary} colors={[colors.primary]} />}
          renderItem={({ item }) => <BookCard book={item} onPress={() => router.push({ pathname: '/book/[id]', params: { id: item.id } })} />}
          ListEmptyComponent={filtered
            ? <EmptyState icon={SearchIcon} title={t('noResults')} text={t('noResultsHint')}
                action={<Button title={t('resetFilters')} variant="secondary" onPress={() => { setQuery(''); setFilter('all'); }} />} />
            : <EmptyState icon={OpenBookIcon} title={t('emptyLibrary')} text={t('emptyLibraryHint')}
                action={<Button title={t('scan')} icon={BarcodeIcon} onPress={() => router.push('/(tabs)/scan')} />} />} />}

    <SortSheet open={sortOpen} value={sort} onClose={() => setSortOpen(false)}
      onChange={(next) => { setSort(next); setSortOpen(false); }} />
  </SafeAreaView>;
}

/*
 * Die Sortierung lag früher als zweite Pillenreihe dauerhaft im Kopf. Als Blatt
 * von unten kostet sie keinen Platz und zeigt trotzdem, was gerade aktiv ist.
 */
function SortSheet({ open, value, onChange, onClose }: {
  open: boolean; value: Sort; onChange: (value: Sort) => void; onClose: () => void;
}) {
  const { t } = useTranslation();
  return <Modal visible={open} transparent animationType="slide" onRequestClose={onClose}>
    <Pressable style={styles.backdrop} accessibilityLabel={t('cancel')} onPress={onClose} />
    <SafeAreaView edges={['bottom']} style={styles.sheet}>
      <View style={styles.grabber} />
      <Text accessibilityRole="header" style={styles.sheetTitle}>{t('sortBy')}</Text>
      {SORTS.map((option) => {
        const active = option === value;
        return <Pressable key={option} accessibilityRole="radio" accessibilityState={{ selected: active }}
          onPress={() => onChange(option)} style={({ pressed }) => [styles.sheetRow, pressed && styles.sheetRowPressed]}>
          <Text style={[styles.sheetLabel, active && styles.sheetLabelActive]}>{t(sortLabel[option])}</Text>
          {active ? <CheckIcon size={18} color={colors.primary} /> : null}
        </Pressable>;
      })}
    </SafeAreaView>
  </Modal>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: space.xl, paddingTop: space.sm, paddingBottom: space.md, gap: space.md,
    borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  titleText: { flex: 1 },
  title: { ...type.display },
  count: { ...type.caption, marginTop: 2 },
  sortButton: { flexDirection: 'row', alignItems: 'center', gap: space.xs + 2, minHeight: tapSize - 8,
    paddingHorizontal: space.md, borderRadius: radius.pill, backgroundColor: colors.primarySoft },
  sortText: { ...type.label, color: colors.primary, fontWeight: '700' },
  pressed: { opacity: 0.85, transform: [{ scale: 0.985 }] },

  search: { flexDirection: 'row', alignItems: 'center', gap: space.sm, minHeight: tapSize + 2, paddingLeft: space.lg,
    paddingRight: space.xs, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  searchInput: { flex: 1, color: colors.ink, fontSize: 15, paddingVertical: space.sm },

  notice: { paddingHorizontal: space.xl, paddingTop: space.md },
  list: { padding: space.xl, gap: space.md, paddingBottom: space.xxxl, flexGrow: 1 },

  backdrop: { flex: 1, backgroundColor: colors.scrim },
  sheet: { backgroundColor: colors.surface, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl,
    paddingHorizontal: space.xl, paddingTop: space.md, paddingBottom: space.md, ...shadow.floating },
  grabber: { alignSelf: 'center', width: 40, height: 4, borderRadius: radius.pill, backgroundColor: colors.border },
  sheetTitle: { ...type.heading, marginTop: space.lg, marginBottom: space.sm },
  sheetRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: tapSize + 8,
    borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
  sheetRowPressed: { opacity: 0.6 },
  sheetLabel: { ...type.body, fontSize: 16 },
  sheetLabelActive: { color: colors.primary, fontWeight: '700' },
});
