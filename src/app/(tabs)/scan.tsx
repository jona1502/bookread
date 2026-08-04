import { useRef, useState } from 'react';
import { ActivityIndicator, Linking, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { CameraView, useCameraPermissions, type BarcodeScanningResult } from 'expo-camera';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { BookSpine } from '@/components/book-spine';
import { Button, EmptyState, IconButton, Notice } from '@/components/core';
import { BarcodeIcon, FlashIcon, FlashOffIcon, SparkleIcon } from '@/components/icons';
import { colors } from '@/constants/colors';
import { radius, shadow, space, type } from '@/constants/theme';
import { useOnline } from '@/hooks/use-online';
import { parseBookCode } from '@/lib/isbn';
import { findBookByIsbn, recognizeBookPhoto } from '@/lib/books';
import type { BookDraft } from '@/lib/types';

export default function ScanScreen() {
  const { t, i18n } = useTranslation(); const router = useRouter(); const online = useOnline();
  const { width } = useWindowDimensions();
  const [permission, requestPermission] = useCameraPermissions();
  const camera = useRef<CameraView>(null); const lock = useRef(false);
  const [busy, setBusy] = useState(false); const [message, setMessage] = useState<string | null>(null);
  const [candidates, setCandidates] = useState<BookDraft[]>([]); const [pictureSize, setPictureSize] = useState<string>();
  const [torch, setTorch] = useState(false);

  const reset = () => { lock.current = false; setBusy(false); setMessage(null); setCandidates([]); };
  const handleScan = async ({ type: codeType, data }: BarcodeScanningResult) => {
    if (lock.current || !online) return;
    lock.current = true; setBusy(true); setMessage(null);
    const parsed = parseBookCode(codeType, data);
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
  if (!permission.granted) return <SafeAreaView style={styles.permission} edges={['top', 'bottom']}>
    <EmptyState icon={BarcodeIcon} title={t('cameraPermission')} text={t('cameraPermissionHint')}
      action={<Button title={permission.canAskAgain ? t('allowCamera') : t('openSettings')}
        onPress={() => permission.canAskAgain ? requestPermission() : Linking.openSettings()} />} />
  </SafeAreaView>;

  /*
   * Das Zielfenster ist ein echter Ausschnitt: vier abgedunkelte Flächen lassen
   * die Mitte frei. Vorher lag nur ein weißer Rahmen auf einem gleichmäßig
   * abgedunkelten Bild — das Fenster war als Ziel nicht zu erkennen.
   */
  const windowWidth = Math.min(width - space.xxl * 2, 340);
  const windowHeight = Math.round(windowWidth * 0.64);

  return <View style={styles.screen}>
    {/* Auf dem dunklen Kamerabild muss die Statusleiste hell sein. */}
    <StatusBar style="light" />
    <CameraView ref={camera} style={StyleSheet.absoluteFill} facing="back" pictureSize={pictureSize}
      enableTorch={torch} onCameraReady={prepareCamera}
      barcodeScannerSettings={{ barcodeTypes: ['ean13', 'qr'] }}
      onBarcodeScanned={busy || message || candidates.length ? undefined : handleScan} />

    <View style={styles.mask}>
      <View style={styles.dim} />
      <View style={[styles.maskRow, { height: windowHeight }]}>
        <View style={styles.dim} />
        <View style={{ width: windowWidth }}>
          <Corner style={styles.cornerTopLeft} /><Corner style={styles.cornerTopRight} />
          <Corner style={styles.cornerBottomLeft} /><Corner style={styles.cornerBottomRight} />
          {busy ? <View style={styles.busy}><ActivityIndicator size="large" color={colors.white} /></View> : null}
        </View>
        <View style={styles.dim} />
      </View>
      <View style={[styles.dim, styles.dimBottom]} />
    </View>

    <SafeAreaView style={styles.chrome} edges={['top', 'bottom']} pointerEvents="box-none">
      <View style={styles.topBar} pointerEvents="box-none">
        <View style={styles.topNotice}>{!online ? <Notice tone="offline">{t('offlineAction')}</Notice> : null}</View>
        <IconButton icon={torch ? FlashIcon : FlashOffIcon} tone="onDark"
          label={t(torch ? 'torchOff' : 'torchOn')} onPress={() => setTorch((value) => !value)} />
      </View>

      <View style={styles.bottom} pointerEvents="box-none">
        {message ? <View style={styles.card}>
          <Text style={styles.cardText}>{message}</Text>
          <Button title={t('scanAgain')} onPress={reset} variant="secondary" />
        </View> : null}

        {!busy && !message && !candidates.length ? <>
          <Text style={styles.hint}>{t('pointCamera')}</Text>
          <Button title={t('recognizePhoto')} icon={SparkleIcon} onPress={handlePhoto} disabled={!online} />
          <Text style={styles.privacy}>{t('photoAiPrivacy')}</Text>
        </> : null}
      </View>
    </SafeAreaView>

    {candidates.length > 0 ? <SafeAreaView style={styles.sheet} edges={['bottom']}>
      <View style={styles.grabber} />
      <Text accessibilityRole="header" style={styles.sheetTitle}>{t('photoMatches')}</Text>
      <ScrollView contentContainerStyle={styles.sheetList}>
        {candidates.map((book) => <Pressable key={book.isbn13} accessibilityRole="button" onPress={() => chooseCandidate(book)}
          style={({ pressed }) => [styles.candidate, pressed && styles.candidatePressed]}>
          {book.coverUrl
            ? <Image source={{ uri: book.coverUrl }} style={styles.candidateCover} contentFit="cover" transition={180} />
            : <BookSpine seed={book.title || book.isbn13} label={book.authors[0]?.split(/\s+/).at(-1)} width={44} height={64} />}
          <View style={styles.candidateText}>
            <Text numberOfLines={2} style={styles.candidateTitle}>{book.title}</Text>
            <Text numberOfLines={1} style={styles.candidateAuthor}>{book.authors.join(', ') || t('unknownAuthor')}</Text>
            <Text style={styles.candidateIsbn}>ISBN {book.isbn13}</Text>
          </View>
        </Pressable>)}
      </ScrollView>
      <Button title={t('scanAgain')} onPress={reset} variant="secondary" />
    </SafeAreaView> : null}
  </View>;
}

/** Eckwinkel des Zielfensters — vier gleiche Ecken, je zwei Kanten sichtbar. */
function Corner({ style }: { style: object }) {
  return <View style={[styles.corner, style]} pointerEvents="none" />;
}

const CORNER = 26;
const CORNER_WIDTH = 3;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.black },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  permission: { flex: 1, justifyContent: 'center', backgroundColor: colors.background },

  mask: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  maskRow: { flexDirection: 'row' },
  dim: { flex: 1, backgroundColor: colors.overlay },
  dimBottom: { flex: 1.35 },

  corner: { position: 'absolute', width: CORNER, height: CORNER, borderColor: colors.white },
  cornerTopLeft: { top: 0, left: 0, borderTopWidth: CORNER_WIDTH, borderLeftWidth: CORNER_WIDTH, borderTopLeftRadius: radius.md },
  cornerTopRight: { top: 0, right: 0, borderTopWidth: CORNER_WIDTH, borderRightWidth: CORNER_WIDTH, borderTopRightRadius: radius.md },
  cornerBottomLeft: { bottom: 0, left: 0, borderBottomWidth: CORNER_WIDTH, borderLeftWidth: CORNER_WIDTH, borderBottomLeftRadius: radius.md },
  cornerBottomRight: { bottom: 0, right: 0, borderBottomWidth: CORNER_WIDTH, borderRightWidth: CORNER_WIDTH, borderBottomRightRadius: radius.md },
  busy: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },

  chrome: { flex: 1, justifyContent: 'space-between' },
  topBar: { flexDirection: 'row', alignItems: 'flex-start', gap: space.md, padding: space.lg },
  topNotice: { flex: 1 },
  bottom: { padding: space.xl, gap: space.md },
  hint: { ...type.body, color: colors.white, fontWeight: '600', textAlign: 'center' },
  privacy: { ...type.caption, color: 'rgba(255,255,255,0.75)', textAlign: 'center' },
  card: { backgroundColor: colors.surface, padding: space.lg, borderRadius: radius.lg, gap: space.md, ...shadow.floating },
  cardText: { ...type.body, textAlign: 'center', fontWeight: '600' },

  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: '78%', backgroundColor: colors.surface,
    borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, padding: space.xl, gap: space.md, ...shadow.floating },
  grabber: { alignSelf: 'center', width: 40, height: 4, borderRadius: radius.pill, backgroundColor: colors.border },
  sheetTitle: { ...type.title, fontSize: 20 },
  sheetList: { gap: space.sm },
  candidate: { flexDirection: 'row', gap: space.md, alignItems: 'center', borderWidth: 1, borderColor: colors.border,
    borderRadius: radius.md, padding: space.md, backgroundColor: colors.background },
  candidatePressed: { opacity: 0.85, backgroundColor: colors.surfaceMuted },
  candidateCover: { width: 44, height: 64, borderRadius: radius.sm - 4, backgroundColor: colors.surfaceMuted },
  candidateText: { flex: 1, justifyContent: 'center', gap: 2 },
  candidateTitle: { ...type.heading, fontSize: 15, lineHeight: 20 },
  candidateAuthor: { ...type.body, fontSize: 13, color: colors.muted },
  candidateIsbn: { ...type.caption, fontSize: 11 },
});
