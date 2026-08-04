import { useRef, useState } from 'react';
import { ActivityIndicator, Linking, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions, type BarcodeScanningResult } from 'expo-camera';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Notice } from '@/components/core';
import { colors } from '@/constants/colors';
import { useOnline } from '@/hooks/use-online';
import { parseBookCode } from '@/lib/isbn';
import { findBookByIsbn } from '@/lib/books';

export default function ScanScreen() {
  const { t } = useTranslation(); const router = useRouter(); const online = useOnline();
  const [permission, requestPermission] = useCameraPermissions();
  const lock = useRef(false);
  const [busy, setBusy] = useState(false); const [message, setMessage] = useState<string | null>(null);

  const reset = () => { lock.current = false; setBusy(false); setMessage(null); };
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

  if (!permission) return <View style={styles.center}><ActivityIndicator color={colors.primary} /></View>;
  if (!permission.granted) return <View style={styles.permission}><Text style={styles.permissionTitle}>{t('cameraPermission')}</Text>
    <Button title={permission.canAskAgain ? t('allowCamera') : t('openSettings')} onPress={() => permission.canAskAgain ? requestPermission() : Linking.openSettings()} /></View>;
  return <View style={styles.screen}>{!online && <View style={styles.topNotice}><Notice>{t('offlineAction')}</Notice></View>}
    <CameraView style={styles.camera} facing="back"
      barcodeScannerSettings={{ barcodeTypes: ['ean13', 'qr'] }} onBarcodeScanned={busy || message ? undefined : handleScan}>
      <View style={styles.overlay}><View style={styles.frame} /><Text style={styles.hint}>{t('pointCamera')}</Text>
        {busy && <ActivityIndicator size="large" color={colors.white} />}
        {message && <View style={styles.message}><Text style={styles.messageText}>{message}</Text><Button title={t('scanAgain')} onPress={reset} variant="secondary" /></View>}
      </View>
    </CameraView>
  </View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.black }, camera: { flex: 1 }, overlay: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 22, backgroundColor: 'rgba(0,0,0,0.22)' },
  frame: { width: '92%', height: '75%', borderWidth: 3, borderColor: colors.white, borderRadius: 22 }, hint: { color: colors.white, fontWeight: '700', textAlign: 'center', paddingHorizontal: 30, fontSize: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background }, permission: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28, gap: 18, backgroundColor: colors.background },
  permissionTitle: { color: colors.ink, fontSize: 20, fontWeight: '700', textAlign: 'center' }, topNotice: { position: 'absolute', zIndex: 2, top: 14, left: 14, right: 14 },
  message: { position: 'absolute', bottom: 28, left: 20, right: 20, backgroundColor: colors.surface, padding: 16, borderRadius: 16, gap: 12 }, messageText: { color: colors.ink, textAlign: 'center', fontWeight: '700' },
});
