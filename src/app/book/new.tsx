import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { notify } from '@/lib/dialog';
import { errorText } from '@/lib/errors';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { BookEditor } from '@/components/book-editor';
import { Button, Notice, Screen } from '@/components/core';
import { colors } from '@/constants/colors';
import { useCreateBook } from '@/hooks/use-library';
import { useOnline } from '@/hooks/use-online';
import { useAuth } from '@/providers/app-provider';
import { isNetworkError } from '@/lib/api';
import { lookupBook } from '@/lib/books';
import type { BookDraft, ReadingStatus } from '@/lib/types';

export default function NewBookScreen() {
  const { isbn = '' } = useLocalSearchParams<{ isbn: string }>(); const { t, i18n } = useTranslation();
  const router = useRouter(); const online = useOnline(); const create = useCreateBook(); const { user } = useAuth();
  const lookup = useQuery({ queryKey: ['lookup', isbn, i18n.language], queryFn: () => lookupBook(isbn, i18n.language), enabled: Boolean(isbn && online),
    // Metadata does not change while the form is open; a background refetch would remount the editor and drop edits.
    staleTime: Infinity, refetchOnWindowFocus: false, refetchOnReconnect: false, retry: (count, error) => !isNetworkError(error) && count < 1 });
  const manual: BookDraft = { isbn13: isbn, title: '', authors: [], source: 'manual' };
  const draft = lookup.data?.book ?? manual;
  const save = async (book: BookDraft, status: ReadingStatus, notes: string) => {
    try { const saved = await create.mutateAsync({ draft: book, status, notes }); router.replace({ pathname: '/book/[id]', params: { id: saved.id } }); }
    catch (error) { notify(t('errorTitle'), errorText(error, t)); }
  };
  return <Screen scroll><Stack.Screen options={{ title: t('newBook') }} />
    {lookup.isLoading ? <View style={styles.loading}><ActivityIndicator color={colors.primary} /><Text>{t('lookup')}</Text></View> : null}
    {lookup.isError && <View style={styles.error}>
      <Notice danger>{isNetworkError(lookup.error) ? t('lookupUnreachable') : t('genericError')}</Notice>
      <Button title={t('retry')} variant="secondary" onPress={() => { void lookup.refetch(); }} loading={lookup.isFetching} />
    </View>}
    {!lookup.isError && lookup.data?.found === false && <Notice>{t('noMetadata')}</Notice>}
    {!online && user && <Notice danger>{t('offlineAction')}</Notice>}
    {!lookup.isLoading && <BookEditor key={`${isbn}-${lookup.data ? 'found' : 'manual'}`} initial={draft} onSave={save} loading={create.isPending} disabled={Boolean(user && !online)} />}
  </Screen>;
}

const styles = StyleSheet.create({ error: { gap: 12 }, loading: { paddingVertical: 40, alignItems: 'center', gap: 12 } });
