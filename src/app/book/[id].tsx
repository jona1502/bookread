import { Alert, StyleSheet, View } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { BookEditor } from '@/components/book-editor';
import { Button, EmptyState, Loading, Notice } from '@/components/core';
import { AlertIcon, TrashIcon } from '@/components/icons';
import { colors } from '@/constants/colors';
import { useBook, useDeleteBook, useUpdateBook } from '@/hooks/use-library';
import { useOnline } from '@/hooks/use-online';
import type { BookDraft, ReadingStatus } from '@/lib/types';

export default function BookDetailScreen() {
  const { id, existing } = useLocalSearchParams<{ id: string; existing?: string }>(); const { t } = useTranslation();
  const router = useRouter(); const online = useOnline(); const bookQuery = useBook(id); const update = useUpdateBook(); const remove = useDeleteBook();

  const save = async (draft: BookDraft, status: ReadingStatus, notes: string) => {
    if (!online) return Alert.alert(t('offlineAction'));
    try { await update.mutateAsync({ id, draft, status, notes }); router.back(); }
    catch (error) { Alert.alert(error instanceof Error ? error.message : t('genericError')); }
  };
  const confirmDelete = () => Alert.alert(t('delete'), t('deleteConfirm'), [
    { text: t('cancel'), style: 'cancel' },
    { text: t('delete'), style: 'destructive', onPress: async () => {
      if (!online) return Alert.alert(t('offlineAction'));
      try { await remove.mutateAsync(id); router.replace('/(tabs)/library'); } catch { Alert.alert(t('genericError')); }
    } },
  ]);

  if (bookQuery.isLoading) return <Loading />;
  if (!bookQuery.data) return <View style={styles.screen}><EmptyState icon={AlertIcon} title={t('bookNotFound')} /></View>;
  const book = bookQuery.data;

  return <View style={styles.screen}>
    <Stack.Screen options={{ title: t('editBook') }} />
    <BookEditor initial={book} initialStatus={book.status} initialNotes={book.notes} onSave={save}
      loading={update.isPending} disabled={!online}
      header={<>
        {existing === '1' ? <Notice>{t('alreadyExists')}</Notice> : null}
        {!online ? <Notice tone="offline">{t('offlineReadOnly')}</Notice> : null}
      </>}
      footer={<Button title={t('delete')} variant="danger" icon={TrashIcon} onPress={confirmDelete}
        loading={remove.isPending} disabled={!online} />} />
  </View>;
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: colors.background } });
