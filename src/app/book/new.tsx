import { Alert, StyleSheet, View } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { BookEditor } from '@/components/book-editor';
import { Loading, Notice } from '@/components/core';
import { colors } from '@/constants/colors';
import { useCreateBook } from '@/hooks/use-library';
import { useOnline } from '@/hooks/use-online';
import { lookupBook } from '@/lib/books';
import type { BookDraft, ReadingStatus } from '@/lib/types';

export default function NewBookScreen() {
  const { isbn = '' } = useLocalSearchParams<{ isbn: string }>(); const { t, i18n } = useTranslation();
  const router = useRouter(); const online = useOnline(); const create = useCreateBook();
  const lookup = useQuery({ queryKey: ['lookup', isbn, i18n.language], queryFn: () => lookupBook(isbn, i18n.language), enabled: Boolean(isbn && online), retry: 1 });
  const manual: BookDraft = { isbn13: isbn, title: '', authors: [], source: 'manual' };
  const draft = lookup.data?.book ?? manual;

  const save = async (book: BookDraft, status: ReadingStatus, notes: string) => {
    if (!online) return Alert.alert(t('offlineAction'));
    try { const saved = await create.mutateAsync({ draft: book, status, notes }); router.replace({ pathname: '/book/[id]', params: { id: saved.id } }); }
    catch (error) { Alert.alert(error instanceof Error ? error.message : t('genericError')); }
  };

  return <View style={styles.screen}>
    <Stack.Screen options={{ title: t('newBook') }} />
    {lookup.isLoading
      ? <Loading label={t('lookup')} />
      : <BookEditor initial={draft} onSave={save} loading={create.isPending} disabled={!online}
          header={<>
            {lookup.isError || lookup.data?.found === false ? <Notice>{t('noMetadata')}</Notice> : null}
            {!online ? <Notice danger>{t('offlineAction')}</Notice> : null}
          </>} />}
  </View>;
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: colors.background } });
