import { useState } from 'react';
import { Image, Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button, Field } from './core';
import { StatusTabs } from './status-tabs';
import { Icon } from '@/components/nativewindui/icon';
import { Text } from '@/components/nativewindui/text';
import { colors } from '@/constants/colors';
import type { BookDraft, ReadingStatus } from '@/lib/types';

const STATUSES: ReadingStatus[] = ['unread', 'reading', 'read', 'paused'];

function initials(title: string) {
  return title.split(/\s+/).filter((word) => /^\p{L}/u.test(word)).slice(0, 2).map((word) => word[0]!.toUpperCase()).join('');
}

export function BookEditor({ initial, initialStatus = 'unread', initialNotes = '', onSave, loading, disabled }: {
  initial: BookDraft; initialStatus?: ReadingStatus; initialNotes?: string; onSave: (draft: BookDraft, status: ReadingStatus, notes: string) => void; loading?: boolean; disabled?: boolean;
}) {
  const { t } = useTranslation(); const [draft, setDraft] = useState(initial); const [authors, setAuthors] = useState(initial.authors.join(', '));
  const [status, setStatus] = useState<ReadingStatus>(initialStatus); const [notes, setNotes] = useState(initialNotes);
  const [more, setMore] = useState(Boolean(initial.description || initial.coverUrl));
  const [failedCover, setFailedCover] = useState<string | null>(null);
  const change = (key: keyof BookDraft, value: string) => setDraft((current) => ({ ...current, [key]: value }));
  const language = (draft.language || '').trim().toLowerCase();
  const languageName = language ? t(`langNames.${language.split('-')[0]}`, { defaultValue: '' }) : '';
  const year = (draft.publishedDate || '').match(/\d{4}/)?.[0];
  const meta = [draft.publisher?.trim(), year].filter(Boolean).join(' · ');
  const authorList = authors.split(',').map((value) => value.trim()).filter(Boolean).join(', ');
  const mark = initials(draft.title);
  return <View className="gap-5">
    <View className="flex-row items-center gap-4">
      {draft.coverUrl && failedCover !== draft.coverUrl ? <Image source={{ uri: draft.coverUrl }} className="h-[132px] w-[90px] rounded-xl bg-sage" resizeMode="cover" accessible={false} accessibilityIgnoresInvertColors onError={() => setFailedCover(draft.coverUrl!)} />
        : <View className="h-[132px] w-[90px] items-center justify-center gap-1 rounded-xl border border-forest/10 bg-sage">
          <Icon name="book" size={26} color={colors.primary} />{mark ? <Text variant="label" tone="brand">{mark}</Text> : null}</View>}
      <View className="min-w-0 flex-1 gap-1">
        <Text variant="title" numberOfLines={3}>{draft.title.trim() || t('untitledBook')}</Text>
        {authorList ? <Text variant="body" tone="muted" numberOfLines={2}>{authorList}</Text> : null}
        {meta ? <Text variant="body" tone="muted" numberOfLines={1}>{meta}</Text> : null}
        {draft.isbn13 ? <Text variant="caption" tone="muted" className="mt-1">ISBN {draft.isbn13}</Text> : null}
      </View>
    </View>
    <View className="gap-1"><Text variant="caption" tone="muted" className="px-1 uppercase tracking-[1.5px]">{t('status')}</Text>
      <StatusTabs value={status} onChange={setStatus} options={STATUSES.map((value) => ({ value, label: t(value) }))} /></View>
    <View className="overflow-hidden rounded-[24px] border border-line bg-paper">
      <Field inline grow label={`${t('title')} *`} value={draft.title} onChangeText={(v) => change('title', v)} />
      <View className="ml-4 h-px bg-line" />
      <Field inline grow label={t('authorsShort')} placeholder={t('authorsHint')} value={authors} onChangeText={setAuthors} />
      <View className="ml-4 h-px bg-line" />
      <Field inline grow label={t('publisher')} value={draft.publisher || ''} onChangeText={(v) => change('publisher', v)} />
      <View className="ml-4 h-px bg-line" />
      <Field inline label={t('publishedDate')} placeholder="2023-09-28" value={draft.publishedDate || ''} onChangeText={(v) => change('publishedDate', v)} />
      <View className="ml-4 h-px bg-line" />
      <View className="flex-row items-center"><Field inline className="flex-1" label={t('language')} placeholder={t('languageHint')} value={draft.language || ''} onChangeText={(v) => change('language', v)} autoCapitalize="none" autoCorrect={false} />
        {languageName ? <Text variant="body" tone="muted" className="-ml-2 mr-4 shrink-0" numberOfLines={1}>{languageName}</Text> : null}</View>
    </View>
    <View className="overflow-hidden rounded-[24px] border border-line bg-paper"><Field inline multiline label={t('notes')} value={notes} onChangeText={setNotes} /></View>
    <View className="overflow-hidden rounded-[24px] border border-line bg-paper">
      <Pressable accessibilityRole="button" accessibilityLabel={t('moreDetails')} accessibilityState={{ expanded: more }} onPress={() => setMore((value) => !value)} className="min-h-[52px] flex-row items-center justify-between px-4 active:bg-sage/50">
        <Text variant="body">{t('moreDetails')}</Text><Icon name={more ? 'chevron-up' : 'chevron-down'} size={20} color={colors.muted} /></Pressable>
      {more ? <>
        <View className="h-px bg-line" />
        <Field inline multiline label={t('description')} value={draft.description || ''} onChangeText={(v) => change('description', v)} />
        <View className="ml-4 h-px bg-line" />
        <Field inline grow label={t('coverImageLink')} placeholder="https://" value={draft.coverUrl || ''} onChangeText={(v) => change('coverUrl', v)} autoCapitalize="none" autoCorrect={false} keyboardType="url" />
      </> : null}
    </View>
    <Button title={t('save')} disabled={disabled || !draft.title.trim()} loading={loading} onPress={() => onSave({ ...draft, authors: authors.split(',').map((value) => value.trim()).filter(Boolean) }, status, notes)} />
  </View>;
}
