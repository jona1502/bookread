import { useRef, useState } from 'react';
import { ActivityIndicator, Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions, type BarcodeScanningResult } from 'expo-camera';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Notice } from '@/components/core';
import { colors } from '@/constants/colors';
import { useOnline } from '@/hooks/use-online';
import { parseBookCode } from '@/lib/isbn';
import { findBookByIsbn, recognizeBookPhoto } from '@/lib/books';
import type { BookDraft } from '@/lib/types';

export default function ScanScreen() {
  const { t, i18n } = useTranslation(); const router = useRouter(); const online = useOnline();
  const [permission, requestPermission] = useCameraPermissions();
  const camera = useRef<CameraView>(null); const lock = useRef(false);
  const [busy, setBusy] = useState(false); const [message, setMessage] = useState<string | null>(null);
  const [candidates, setCandidates] = useState<BookDraft[]>([]); const [pictureSize, setPictureSize] = useState<string>();

  const reset = () => { lock.current = false; setBusy(false); setMessage(null); setCandidates([]); };
  const handleScan = async ({ type, data }: BarcodeScanningResult) => {
    if (lock.current || !online) return;
    lock.current = true; setBusy(true); setMessage(null);
    const parsed = parseBookCode(type, data);
    if (!parsed) { setMessage(t('invalidCode')); setBusy(false); return; }
    try {
      const existing = await findBookByIsbn(parsed.isbn13);
      if (existing) router.push({ pathname: '/book/[id]', params: { id: existing.id, existing: '1' } });
      else router.push({ pathname: '/book/new', params: { isbn: parsed.isbn13 } });
    } catch { setMessage(t('genericError')); setBusy(false); }
  };

  const prepareCamera = async () => {
    try {
      const sizes = await camera.current?.getAvailablePictureSizesAsync();
      const parsed = (sizes ?? []).map((size) => ({ size, parts: size.split('x').map(Number) }))
        .filter(({ parts }) => parts.length === 2 && parts.every(Number.isFinite));
      const affordable = parsed.filter(({ parts }) => Math.max(...parts) <= 2048).sort((a, b) => b.parts[0] * b.parts[1] - a.parts[0] * a.parts[1]);
      setPictureSize((affordable[0] ?? parsed.sort((a, b) => a.parts[0] * a.parts[1] - b.parts[0] * b.parts[1])[0])?.size);
    } catch { /* the camera default remains usable */ }
  };

  const handlePhoto = async () => {
    if (lock.current || !online || !camera.current) return;
    lock.current = true; setBusy(true); setMessage(null); setCandidates([]);
    try {
      const picture = await camera.current.takePictureAsync({ base64: true, quality: 0.6 });
      if (!picture?.base64) throw new Error('Camera did not return image data');
      const result = await recognizeBookPhoto(picture.base64, picture.format === 'png' ? 'image/png' : 'image/jpeg', i18n.language);
      if (!result.candidates.length) { setMessage(t('photoNoMatch')); setBusy(false); return; }
      setCandidates(result.candidates); setBusy(false);
    } catch { setMessage(t('photoRecognitionFailed')); setBusy(false); }
  };

  const chooseCandidate = async (book: BookDraft) => {
    setBusy(true);
    try {
      const existing = await findBookByIsbn(book.isbn13);
      if (existing) router.push({ pathname: '/book/[id]', params: { id: existing.id, existing: '1' } });
      else router.push({ pathname: '/book/new', params: { isbn: book.isbn13 } });
    } catch { setMessage(t('genericError')); setCandidates([]); setBusy(false); }
  };

  if (!permission) return <View style={styles.center}><ActivityIndicator color={colors.primary} /></View>;
  if (!permission.granted) return <View style={styles.permission}><Text style={styles.permissionTitle}>{t('cameraPermission')}</Text>
    <Button title={permission.canAskAgain ? t('allowCamera') : t('openSettings')} onPress={() => permission.canAskAgain ? requestPermission() : Linking.openSettings()} /></View>;
  return <View style={styles.screen}>{!online && <View style={styles.topNotice}><Notice>{t('offlineAction')}</Notice></View>}
    <CameraView ref={camera} style={styles.camera} facing="back" pictureSize={pictureSize} onCameraReady={prepareCamera}
      barcodeScannerSettings={{ barcodeTypes: ['ean13', 'qr'] }} onBarcodeScanned={busy || candidates.length ? undefined : handleScan}>
      <View style={styles.overlay}><View style={styles.frame} /><Text style={styles.hint}>{t('pointCamera')}</Text>
        {busy && <ActivityIndicator size="large" color={colors.white} />}
        {message && <View style={styles.message}><Text style={styles.messageText}>{message}</Text><Button title={t('scanAgain')} onPress={reset} variant="secondary" /></View>}
        {!busy && !message && !candidates.length && <View style={styles.photoAction}>
          <Button title={t('recognizePhoto')} onPress={handlePhoto} disabled={!online} />
          <Text style={styles.privacy}>{t('photoAiPrivacy')}</Text>
        </View>}
        {candidates.length > 0 && <View style={styles.results}>
          <Text style={styles.resultsTitle}>{t('photoMatches')}</Text>
          <ScrollView contentContainerStyle={styles.resultsList}>{candidates.map((book) => <Pressable key={book.isbn13} onPress={() => chooseCandidate(book)} style={styles.candidate}>
            {book.coverUrl ? <Image source={{ uri: book.coverUrl }} style={styles.cover} /> : <View style={styles.coverPlaceholder}><Text>B</Text></View>}
            <View style={styles.candidateText}><Text numberOfLines={2} style={styles.candidateTitle}>{book.title}</Text>
              <Text numberOfLines={1} style={styles.candidateAuthor}>{book.authors.join(', ') || '—'}</Text><Text style={styles.candidateIsbn}>ISBN {book.isbn13}</Text></View>
          </Pressable>)}</ScrollView>
          <Button title={t('scanAgain')} onPress={reset} variant="secondary" />
        </View>}
      </View>
    </CameraView>
  </View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.black }, camera: { flex: 1 }, overlay: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 22, backgroundColor: 'rgba(0,0,0,0.22)' },
  frame: { width: '82%', height: 220, borderWidth: 3, borderColor: colors.white, borderRadius: 22 }, hint: { color: colors.white, fontWeight: '700', textAlign: 'center', paddingHorizontal: 30, fontSize: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }, permission: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28, gap: 18, backgroundColor: colors.background },
  permissionTitle: { color: colors.ink, fontSize: 20, fontWeight: '700', textAlign: 'center' }, topNotice: { position: 'absolute', zIndex: 2, top: 14, left: 14, right: 14 },
  message: { position: 'absolute', bottom: 28, left: 20, right: 20, backgroundColor: colors.surface, padding: 16, borderRadius: 16, gap: 12 }, messageText: { color: colors.ink, textAlign: 'center', fontWeight: '700' },
  photoAction: { position: 'absolute', bottom: 24, left: 20, right: 20, gap: 8 }, privacy: { color: colors.white, textAlign: 'center', fontSize: 11 },
  results: { position: 'absolute', top: 30, bottom: 24, left: 16, right: 16, backgroundColor: colors.surface, borderRadius: 18, padding: 16, gap: 12 },
  resultsTitle: { color: colors.ink, fontWeight: '800', fontSize: 18 }, resultsList: { gap: 10 },
  candidate: { flexDirection: 'row', gap: 12, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 10, backgroundColor: colors.background },
  cover: { width: 52, height: 76, borderRadius: 6, backgroundColor: colors.primarySoft }, coverPlaceholder: { width: 52, height: 76, borderRadius: 6, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySoft },
  candidateText: { flex: 1, justifyContent: 'center', gap: 3 }, candidateTitle: { color: colors.ink, fontWeight: '700' }, candidateAuthor: { color: colors.muted }, candidateIsbn: { color: colors.muted, fontSize: 11 },
});
