import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors } from '@/constants/colors';
import type { LibraryBook } from '@/lib/types';

export function BookCard({ book, onPress }: { book: LibraryBook; onPress: () => void }) {
  const { t } = useTranslation();
  return <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && { opacity: 0.75 }]}>
    {book.coverUrl ? <Image source={{ uri: book.coverUrl }} style={styles.cover} /> : <View style={styles.placeholder}><Text style={styles.placeholderText}>B</Text></View>}
    <View style={styles.content}><Text style={styles.title} numberOfLines={2}>{book.title}</Text>
      <Text style={styles.author} numberOfLines={1}>{book.authors.join(', ') || '—'}</Text>
      <View style={styles.badge}><Text style={styles.badgeText}>{t(book.status)}</Text></View>
      <Text style={styles.isbn}>ISBN {book.isbn13}</Text></View>
  </Pressable>;
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', gap: 14, backgroundColor: colors.surface, borderRadius: 16, padding: 12, borderWidth: 1, borderColor: colors.border },
  cover: { width: 72, height: 104, borderRadius: 8, backgroundColor: colors.primarySoft },
  placeholder: { width: 72, height: 104, borderRadius: 8, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  placeholderText: { fontSize: 30, fontWeight: '900', color: colors.primary }, content: { flex: 1, gap: 5, justifyContent: 'center' },
  title: { fontSize: 17, fontWeight: '800', color: colors.ink }, author: { color: colors.muted },
  badge: { alignSelf: 'flex-start', backgroundColor: colors.primarySoft, borderRadius: 99, paddingHorizontal: 9, paddingVertical: 4 },
  badgeText: { color: colors.primary, fontSize: 12, fontWeight: '700' }, isbn: { color: colors.muted, fontSize: 11 },
});
