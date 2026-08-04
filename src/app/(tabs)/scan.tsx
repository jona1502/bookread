import { useRef, useState } from 'react';
import { ActivityIndicator, Linking, Pressable, View } from 'react-native';
import { CameraView, useCameraPermissions, type BarcodeScanningResult } from 'expo-camera';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Notice } from '@/components/core';
import { Icon } from '@/components/nativewindui/icon';
import { Text } from '@/components/nativewindui/text';
import { colors } from '@/constants/colors';
import { useOnline } from '@/hooks/use-online';
import { parseBookCode } from '@/lib/isbn';
import { findBookByIsbn } from '@/lib/books';

export default function ScanScreen() {
  const { t } = useTranslation(); const router = useRouter(); const online = useOnline(); const [permission, requestPermission] = useCameraPermissions();
  const lock = useRef(false); const [busy, setBusy] = useState(false); const [message, setMessage] = useState<string | null>(null);
  const reset = () => { lock.current = false; setBusy(false); setMessage(null); };
  const handleScan = async ({ type, data }: BarcodeScanningResult) => {
    if (lock.current || !online) return; lock.current = true; setBusy(true); setMessage(null);
    const parsed = parseBookCode(type, data); if (!parsed) { setMessage(t('invalidCode')); setBusy(false); return; }
    try { const existing = await findBookByIsbn(parsed.isbn13); if (existing) router.push({ pathname: '/book/[id]', params: { id: existing.id, existing: '1' } }); else router.push({ pathname: '/book/new', params: { isbn: parsed.isbn13 } }); }
    catch { setMessage(t('genericError')); setBusy(false); }
  };
  if (!permission) return <View className="flex-1 items-center justify-center bg-canvas"><ActivityIndicator color={colors.primary} /></View>;
  if (!permission.granted) return <View className="flex-1 items-center justify-center bg-canvas px-8"><View className="mb-6 h-24 w-24 items-center justify-center rounded-[32px] bg-sage"><Icon name="camera" size={38} color={colors.primary} /></View><Text variant="title" className="text-center">{t('cameraPermission')}</Text><Text tone="muted" className="mb-7 mt-3 text-center">{t('cameraPermissionHint')}</Text><Button className="w-full" title={permission.canAskAgain ? t('allowCamera') : t('openSettings')} onPress={() => permission.canAskAgain ? requestPermission() : Linking.openSettings()} /></View>;
  return <View className="flex-1 bg-black">
    <CameraView className="flex-1" facing="back" barcodeScannerSettings={{ barcodeTypes: ['ean13', 'qr'] }} onBarcodeScanned={busy || message ? undefined : handleScan}>
      <View className="flex-1 bg-black/30 px-6 pb-8 pt-6">
        <View className="flex-row items-center justify-between"><View><Text variant="caption" tone="inverse" className="uppercase tracking-[1.6px] opacity-80">BookNest</Text><Text variant="title" tone="inverse">{t('scan')}</Text></View><Pressable onPress={() => router.push('/book/new')} className="h-11 w-11 items-center justify-center rounded-2xl bg-white/20"><Icon name="edit-3" size={20} color="#FFFFFF" /></Pressable></View>
        {!online && <View className="mt-4"><Notice>{t('offlineAction')}</Notice></View>}
        <View className="flex-1 items-center justify-center"><View className="aspect-[1.6] w-full rounded-[30px] border-2 border-white bg-transparent"><View className="absolute -left-1 -top-1 h-12 w-12 rounded-tl-[30px] border-l-4 border-t-4 border-white" /><View className="absolute -right-1 -top-1 h-12 w-12 rounded-tr-[30px] border-r-4 border-t-4 border-white" /><View className="absolute -bottom-1 -left-1 h-12 w-12 rounded-bl-[30px] border-b-4 border-l-4 border-white" /><View className="absolute -bottom-1 -right-1 h-12 w-12 rounded-br-[30px] border-b-4 border-r-4 border-white" /></View>
          <Text variant="body" tone="inverse" className="mt-6 text-center">{t('pointCamera')}</Text>{busy && <ActivityIndicator className="mt-5" size="large" color="#FFFFFF" />}</View>
        {message && <View className="rounded-[24px] bg-paper p-5"><Text variant="heading" className="mb-4 text-center">{message}</Text><Button title={t('scanAgain')} onPress={reset} variant="secondary" /></View>}
      </View>
    </CameraView>
  </View>;
}
