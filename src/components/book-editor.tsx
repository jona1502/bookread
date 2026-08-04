import { type ReactNode, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import { BookSpine } from './book-spine';
import { Button, ChipGroup, Field, SectionHeader } from './core';
import { colors } from '@/constants/colors';
import { radius, shadow, space, type } from '@/constants/theme';
import type { BookDraft, ReadingStatus } from '@/lib/types';

const STATUSES: ReadingStatus[] = ['unread', 'reading', 'read', 'paused'];
const COVER_WIDTH = 128;
const COVER_HEIGHT = 188;

/*
 * Das Formular war eine Kette aus sieben gleich aussehenden Feldern, in der
 * Titel und Lesestatus genauso viel Gewicht trugen wie die Cover-URL. Jetzt
 * stehen die Angaben in drei benannten Gruppen, und „Speichern" liegt in einer
 * festen Leiste, statt am Ende wegzurollen.
 */
export function BookEditor({ initial, initialStatus = 'unread', initialNotes = '', onSave, loading, disabled, header, footer }: {
  initial: BookDraft; initialStatus?: ReadingStatus; initialNotes?: string; header?: ReactNode; footer?: ReactNode;
  onSave: (draft: BookDraft, status: ReadingStatus, notes: string) => void; loading?: boolean; disabled?: boolean;
}) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState(initial); const [authors, setAuthors] = useState(initial.authors.join(', '));
  const [status, setStatus] = useState<ReadingStatus>(initialStatus); const [notes, setNotes] = useState(initialNotes);
  const change = (key: keyof BookDraft, value: string) => setDraft((current) => ({ ...current, [key]: value }));
  const missingTitle = !draft.title.trim();

  return <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
      {header}

      <View style={styles.preview}>
        {/* Der Schatten sitzt am Rahmen, nicht am Bild: so wirft auch der Buchrücken einen. */}
        <View style={styles.coverFrame}>
          {draft.coverUrl
            ? <Image source={{ uri: draft.coverUrl }} style={styles.cover} contentFit="cover" transition={180} />
            : <BookSpine seed={draft.title || draft.isbn13} label={authors.split(',')[0]?.trim().split(/\s+/).at(-1)}
                width={COVER_WIDTH} height={COVER_HEIGHT} />}
        </View>
        <Text style={styles.isbn}>ISBN {draft.isbn13 || '—'}</Text>
      </View>

      <SectionHeader title={t('book')} />
      <Field label={`${t('title')} *`} value={draft.title} onChangeText={(value) => change('title', value)}
        error={missingTitle ? t('titleRequired') : undefined} />
      <Field label={t('authors')} value={authors} onChangeText={setAuthors} />
      <Field label={t('publisher')} value={draft.publisher || ''} onChangeText={(value) => change('publisher', value)} />
      <Field label={t('publishedDate')} value={draft.publishedDate || ''} onChangeText={(value) => change('publishedDate', value)} />
      <Field label={t('language')} value={draft.language || ''} onChangeText={(value) => change('language', value)} autoCapitalize="none" />

      <SectionHeader title={t('myReading')} />
      <Text style={styles.label}>{t('status')}</Text>
      <ChipGroup value={status} onChange={setStatus} label={t('status')}
        options={STATUSES.map((value) => ({ value, label: t(value) }))} />
      <Field label={t('notes')} value={notes} onChangeText={setNotes} multiline />

      <SectionHeader title={t('details')} hint={t('detailsHint')} />
      <Field label={t('description')} value={draft.description || ''} onChangeText={(value) => change('description', value)} multiline />
      <Field label={t('coverUrl')} value={draft.coverUrl || ''} onChangeText={(value) => change('coverUrl', value)}
        autoCapitalize="none" keyboardType="url" />

      {footer}
    </ScrollView>

    <SafeAreaView edges={['bottom']} style={styles.saveBar}>
      <Button title={t('save')} disabled={disabled || missingTitle} loading={loading}
        onPress={() => onSave({ ...draft, authors: authors.split(',').map((value) => value.trim()).filter(Boolean) }, status, notes)} />
    </SafeAreaView>
  </KeyboardAvoidingView>;
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: space.xl, gap: space.lg, paddingBottom: space.xxxl },
  preview: { alignItems: 'center', gap: space.sm, paddingVertical: space.sm },
  coverFrame: { borderRadius: radius.sm, backgroundColor: colors.surfaceMuted, ...shadow.floating },
  cover: { width: COVER_WIDTH, height: COVER_HEIGHT, borderRadius: radius.sm },
  isbn: { ...type.caption },
  label: { ...type.label, marginBottom: -space.sm },
  saveBar: { backgroundColor: colors.surface, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border,
    paddingHorizontal: space.xl, paddingTop: space.md, paddingBottom: space.md },
});
