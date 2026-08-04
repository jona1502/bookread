import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import { BookSpine } from './book-spine';
import { StatusBadge } from './core';
import { ChevronRightIcon } from './icons';
import { colors } from '@/constants/colors';
import { radius, shadow, space, type } from '@/constants/theme';
import type { LibraryBook } from '@/lib/types';

const COVER_WIDTH = 54;
const COVER_HEIGHT = 80;

export function BookCard({ book, onPress }: { book: LibraryBook; onPress: () => void }) {
  const { t } = useTranslation();
  const authors = book.authors.join(', ');
  const surname = book.authors[0]?.trim().split(/\s+/).at(-1);
  return <Pressable onPress={onPress} accessibilityRole="button"
    accessibilityLabel={`${book.title}. ${authors || t('unknownAuthor')}. ${t(book.status)}`}
    style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
    {book.coverUrl
      ? <Image source={{ uri: book.coverUrl }} style={styles.cover} contentFit="cover" transition={180}
          accessibilityIgnoresInvertColors />
      : <BookSpine seed={book.title || book.isbn13} label={surname} width={COVER_WIDTH} height={COVER_HEIGHT} />}
    <View style={styles.content}>
      <Text style={styles.title} numberOfLines={2}>{book.title}</Text>
      <Text style={styles.author} numberOfLines={1}>{authors || t('unknownAuthor')}</Text>
      <View style={styles.meta}>
        <StatusBadge status={book.status} size="sm" />
        {book.notes.trim() ? <Text style={styles.note}>{t('hasNotes')}</Text> : null}
      </View>
    </View>
    <ChevronRightIcon size={18} color={colors.borderStrong} />
  </Pressable>;
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: space.md, backgroundColor: colors.surface,
    borderRadius: radius.lg, padding: space.md, borderWidth: 1, borderColor: colors.border, ...shadow.card },
  pressed: { opacity: 0.9, transform: [{ scale: 0.99 }] },
  cover: { width: COVER_WIDTH, height: COVER_HEIGHT, borderRadius: radius.sm - 4, backgroundColor: colors.surfaceMuted },
  content: { flex: 1, gap: space.xs, justifyContent: 'center' },
  /*
   * Die ISBN stand hier früher als vierte Zeile. Sie hilft beim Überfliegen
   * nicht und drückte die Karte auf über 100 pt Höhe; sie steht jetzt nur noch
   * auf der Detailseite.
   */
  title: { ...type.heading, fontSize: 16, lineHeight: 21 },
  author: { ...type.body, fontSize: 13, lineHeight: 17, color: colors.muted },
  meta: { flexDirection: 'row', alignItems: 'center', gap: space.sm, marginTop: 2 },
  note: { ...type.caption, fontSize: 11 },
});
