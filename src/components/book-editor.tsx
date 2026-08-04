import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button, Field, Segmented } from './core';
import { colors } from '@/constants/colors';
import type { BookDraft, ReadingStatus } from '@/lib/types';

export function BookEditor({ initial, initialStatus = 'unread', initialNotes = '', onSave, loading, disabled }: {
  initial: BookDraft; initialStatus?: ReadingStatus; initialNotes?: string;
  onSave: (draft: BookDraft, status: ReadingStatus, notes: string) => void; loading?: boolean; disabled?: boolean;
}) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState(initial); const [authors, setAuthors] = useState(initial.authors.join(', '));
  const [status, setStatus] = useState<ReadingStatus>(initialStatus); const [notes, setNotes] = useState(initialNotes);
  const change = (key: keyof BookDraft, value: string) => setDraft((current) => ({ ...current, [key]: value }));
  return <View style={styles.form}>{draft.coverUrl ? <Image source={{ uri: draft.coverUrl }} style={styles.cover} resizeMode="contain" /> : null}
    <View style={styles.isbn}><Text style={styles.isbnLabel}>ISBN-13</Text><Text style={styles.isbnValue}>{draft.isbn13}</Text></View>
    <Field label={`${t('title')} *`} value={draft.title} onChangeText={(v) => change('title', v)} />
    <Field label={t('authors')} value={authors} onChangeText={setAuthors} />
    <Field label={t('publisher')} value={draft.publisher || ''} onChangeText={(v) => change('publisher', v)} />
    <Field label={t('publishedDate')} value={draft.publishedDate || ''} onChangeText={(v) => change('publishedDate', v)} />
    <Field label={t('language')} value={draft.language || ''} onChangeText={(v) => change('language', v)} autoCapitalize="none" />
    <Field label={t('description')} value={draft.description || ''} onChangeText={(v) => change('description', v)} multiline />
    <Field label={t('coverUrl')} value={draft.coverUrl || ''} onChangeText={(v) => change('coverUrl', v)} autoCapitalize="none" keyboardType="url" />
    <Text style={styles.label}>{t('status')}</Text><Segmented value={status} onChange={setStatus} options={(['unread', 'reading', 'read', 'paused'] as ReadingStatus[]).map((value) => ({ value, label: t(value) }))} />
    <Field label={t('notes')} value={notes} onChangeText={setNotes} multiline />
    <Button title={t('save')} disabled={disabled || !draft.title.trim()} loading={loading}
      onPress={() => onSave({ ...draft, authors: authors.split(',').map((value) => value.trim()).filter(Boolean) }, status, notes)} />
  </View>;
}

const styles = StyleSheet.create({
  form: { gap: 16 }, cover: { alignSelf: 'center', width: 150, height: 215, borderRadius: 10, backgroundColor: colors.primarySoft },
  isbn: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: colors.primarySoft, padding: 12, borderRadius: 12 },
  isbnLabel: { color: colors.primary, fontWeight: '700' }, isbnValue: { color: colors.ink, fontWeight: '700' }, label: { fontSize: 14, fontWeight: '600', color: colors.ink },
});
