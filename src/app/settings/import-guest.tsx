import { useEffect, useMemo, useState } from 'react';
import { Pressable } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Notice, Screen } from '@/components/core';
import { Text } from '@/components/nativewindui/text';
import { notify } from '@/lib/dialog';
import { importGuestBooks, listBooks, listGuestBooks } from '@/lib/books';
import type { LibraryBook } from '@/lib/types';

export default function ImportGuestScreen() {
  const { t } = useTranslation(); const router = useRouter(); const [guest, setGuest] = useState<LibraryBook[]>([]); const [cloud, setCloud] = useState<LibraryBook[]>([]);
  const [guestWins, setGuestWins] = useState<Set<string>>(new Set()); const [loading, setLoading] = useState(true); const [busy, setBusy] = useState(false);
  useEffect(() => { Promise.all([listGuestBooks(), listBooks()]).then(([g, c]) => { setGuest(g); setCloud(c); }).catch(() => notify(t('genericError'))).finally(() => setLoading(false)); }, [t]);
  const cloudIsbns = useMemo(() => new Set(cloud.map((book) => book.isbn13)), [cloud]); const conflicts = guest.filter((book) => cloudIsbns.has(book.isbn13));
  const submit = async () => { setBusy(true); try { await importGuestBooks(guest.map((book) => ({ ...book, resolution: cloudIsbns.has(book.isbn13) && !guestWins.has(book.isbn13) ? 'cloud' : 'guest' }))); notify(t('importComplete')); router.replace('/(tabs)/library'); } catch { notify(t('genericError')); } finally { setBusy(false); } };
  return <Screen scroll><Stack.Screen options={{ title: t('importGuestTitle') }} />
    <Text variant="title">{t('importGuestTitle')}</Text><Text tone="muted">{t('importGuestSummary', { count: guest.length, conflicts: conflicts.length })}</Text>
    {conflicts.length > 0 && <Notice>{t('conflictDefault')}</Notice>}
    {conflicts.map((book) => { const selected = guestWins.has(book.isbn13); return <Pressable key={book.id} onPress={() => setGuestWins((current) => { const next = new Set(current); if (next.has(book.isbn13)) next.delete(book.isbn13); else next.add(book.isbn13); return next; })} className="rounded-2xl border border-line bg-paper p-4"><Text variant="heading">{book.title}</Text><Text tone="muted">{selected ? t('useGuestVersion') : t('useCloudVersion')}</Text></Pressable>; })}
    {!loading && guest.length === 0 && <Notice>{t('noGuestBooks')}</Notice>}
    <Button title={t('confirmImport')} onPress={submit} loading={busy || loading} disabled={!guest.length} />
    <Button title={t('later')} variant="secondary" onPress={() => router.replace('/(tabs)/library')} disabled={busy} />
  </Screen>;
}
