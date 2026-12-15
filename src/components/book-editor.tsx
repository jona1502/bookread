import { useState } from 'react';
import { Image, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button, Field, Segmented } from './core';
import { Icon } from '@/components/nativewindui/icon';
import { Text } from '@/components/nativewindui/text';
import type { BookDraft, ReadingStatus } from '@/lib/types';

export function BookEditor({ initial, initialStatus = 'unread', initialNotes = '', onSave, loading, disabled }: {
  initial: BookDraft; initialStatus?: ReadingStatus; initialNotes?: string; onSave: (draft: BookDraft, status: ReadingStatus, notes: string) => void; loading?: boolean; disabled?: boolean;
}) {
  const { t } = useTranslation(); const [draft, setDraft] = useState(initial); const [authors, setAuthors] = useState(initial.authors.join(', '));
  const [status, setStatus] = useState<ReadingStatus>(initialStatus); const [notes, setNotes] = useState(initialNotes);
  const change = (key: keyof BookDraft, value: string) => setDraft((current) => ({ ...current, [key]: value }));
  return <View className="gap-5">
    <View className="items-center py-2">{draft.coverUrl ? <Image source={{ uri: draft.coverUrl }} className="h-[230px] w-[156px] rounded-2xl bg-sage" resizeMode="cover" /> : <View className="h-[210px] w-[144px] items-center justify-center rounded-2xl bg-sage"><Icon name="book-open" size={42} color="#397154" /></View>}
      <View className="-mt-4 rounded-full border-4 border-canvas bg-paper px-4 py-2"><Text variant="caption" tone="muted">ISBN {draft.isbn13 || '—'}</Text></View></View>
    <View className="gap-4 rounded-[28px] border border-line bg-paper p-5"><Text variant="heading">{t('bookDetails')}</Text>
      <Field grow label={`${t('title')} *`} value={draft.title} onChangeText={(v) => change('title', v)} /><Field grow label={t('authors')} value={authors} onChangeText={setAuthors} />
      <Field grow label={t('publisher')} value={draft.publisher || ''} onChangeText={(v) => change('publisher', v)} /><Field label={t('publishedDate')} value={draft.publishedDate || ''} onChangeText={(v) => change('publishedDate', v)} />
      <Field label={t('language')} value={draft.language || ''} onChangeText={(v) => change('language', v)} autoCapitalize="none" /><Field label={t('description')} value={draft.description || ''} onChangeText={(v) => change('description', v)} multiline />
      <Field label={t('coverUrl')} value={draft.coverUrl || ''} onChangeText={(v) => change('coverUrl', v)} autoCapitalize="none" keyboardType="url" />
    </View>
    <View className="gap-3 rounded-[28px] border border-line bg-paper p-5"><Text variant="heading">{t('status')}</Text><Segmented value={status} onChange={setStatus} options={(['unread', 'reading', 'read', 'paused'] as ReadingStatus[]).map((value) => ({ value, label: t(value) }))} /><Field className="mt-2" label={t('notes')} value={notes} onChangeText={setNotes} multiline /></View>
    <Button title={t('save')} disabled={disabled || !draft.title.trim()} loading={loading} onPress={() => onSave({ ...draft, authors: authors.split(',').map((value) => value.trim()).filter(Boolean) }, status, notes)} />
  </View>;
}
