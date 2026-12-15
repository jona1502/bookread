import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { confirm, notify } from '@/lib/dialog';
import { errorText } from '@/lib/errors';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { BookEditor } from '@/components/book-editor';
import { Button, Notice, Screen } from '@/components/core';
import { colors } from '@/constants/colors';
import { useBook, useDeleteBook, useUpdateBook } from '@/hooks/use-library';
import { useOnline } from '@/hooks/use-online';
import type { BookDraft, ReadingStatus } from '@/lib/types';
import { useAuth } from '@/providers/app-provider';

export default function BookDetailScreen() {
  const { id, existing } = useLocalSearchParams<{ id: string; existing?: string }>(); const { t } = useTranslation();
  const router = useRouter(); const online = useOnline(); const { user } = useAuth(); const bookQuery = useBook(id); const update = useUpdateBook(); const remove = useDeleteBook();
  const save = async (draft: BookDraft, status: ReadingStatus, notes: string) => {
    if (user && !online) return notify(t('offlineAction'));
    try { await update.mutateAsync({ id, draft, status, notes }); router.back(); }
    catch (error) { notify(t('errorTitle'), errorText(error, t)); }
  };
  const confirmDelete = async () => {
    if (!await confirm({ title: t('delete'), message: t('deleteConfirm'), confirmText: t('delete'), cancelText: t('cancel'), destructive: true })) return;
    if (user && !online) return notify(t('offlineAction'));
    try { await remove.mutateAsync(id); router.replace('/(tabs)/library'); } catch (error) { notify(t('errorTitle'), errorText(error, t)); }
  };
  if (bookQuery.isLoading) return <View style={styles.center}><ActivityIndicator size="large" color={colors.primary} /></View>;
  if (!bookQuery.data) return <View style={styles.center}><Text>{t('bookNotFound')}</Text></View>;
  const book = bookQuery.data;
  return <Screen scroll><Stack.Screen options={{ title: t('editBook') }} />
    {existing === '1' && <Notice>{t('alreadyExists')}</Notice>}{!online && user && <Notice>{t('offlineReadOnly')}</Notice>}
    <BookEditor initial={book} initialStatus={book.status} initialNotes={book.notes} onSave={save} loading={update.isPending} disabled={Boolean(user && !online)} />
    <Button title={t('delete')} variant="danger" onPress={confirmDelete} loading={remove.isPending} disabled={Boolean(user && !online)} />
  </Screen>;
}

const styles = StyleSheet.create({ center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background } });
