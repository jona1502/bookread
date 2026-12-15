import { useCallback, useRef, useState } from 'react';
import { ActivityIndicator, Linking, Pressable, StyleSheet, View } from 'react-native';
import { CameraView, useCameraPermissions, type BarcodeScanningResult } from 'expo-camera';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect, useIsFocused, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Button, Notice, Screen } from '@/components/core';
import { Icon } from '@/components/nativewindui/icon';
import { Text } from '@/components/nativewindui/text';
import { colors } from '@/constants/colors';
import { useOnline } from '@/hooks/use-online';
import { parseBookCode } from '@/lib/isbn';
import { findBookByIsbn } from '@/lib/books';
import { useAuth } from '@/providers/app-provider';

export default function ScanScreen() {
  const { t } = useTranslation(); const router = useRouter(); const online = useOnline(); const { user } = useAuth(); const insets = useSafeAreaInsets();
  const [permission, requestPermission] = useCameraPermissions(); const lock = useRef(false);
  const [busy, setBusy] = useState(false); const [message, setMessage] = useState<string | null>(null);
  const reset = () => { lock.current = false; setBusy(false); setMessage(null); };
  const focused = useIsFocused();
  useFocusEffect(useCallback(() => { reset(); }, []));
  const handleScan = async ({ type, data }: BarcodeScanningResult) => {
    if (lock.current) return; lock.current = true;
    if (user && !online) { setMessage(t('offlineAction')); return; }
    setBusy(true); setMessage(null);
    const parsed = parseBookCode(type, data); if (!parsed) { setMessage(t('invalidCode')); setBusy(false); return; }
    try { const existing = await findBookByIsbn(parsed.isbn13); if (existing) router.push({ pathname: '/book/[id]', params: { id: existing.id, existing: '1' } }); else router.push({ pathname: '/book/new', params: { isbn: parsed.isbn13 } }); }
    catch { setMessage(t('genericError')); setBusy(false); }
  };
  if (!permission) return <Screen safeTop><View className="flex-1 items-center justify-center"><ActivityIndicator color={colors.primary} /></View></Screen>;
  if (!permission.granted) return <Screen safeTop><StatusBar style="dark" /><View className="flex-1 items-center justify-center px-8"><View className="mb-6 h-24 w-24 items-center justify-center rounded-[32px] bg-sage"><Icon name="camera" size={38} color={colors.primary} /></View><Text variant="title" className="text-center">{t('cameraPermission')}</Text><Text tone="muted" className="mb-7 mt-3 text-center">{t('cameraPermissionHint')}</Text><Button className="w-full" title={permission.canAskAgain ? t('allowCamera') : t('openSettings')} onPress={() => permission.canAskAgain ? requestPermission() : Linking.openSettings()} /></View></Screen>;
  return <View className="flex-1 bg-black"><StatusBar style="light" />
    {focused && <CameraView style={StyleSheet.absoluteFill} facing="back" barcodeScannerSettings={{ barcodeTypes: ['ean13', 'qr'] }} onBarcodeScanned={busy || message ? undefined : handleScan} />}
    <View className="flex-1 bg-black/30 px-6" style={{ paddingTop: insets.top + 12, paddingBottom: Math.max(insets.bottom, 16) + 8 }}>
        <View className="flex-row items-center justify-between"><Text variant="title" tone="inverse">{t('scan')}</Text><Pressable hitSlop={10} accessibilityRole="button" accessibilityLabel={t('a11yManualEntry')} onPress={() => router.push('/book/new')} className="h-11 w-11 items-center justify-center rounded-2xl bg-white/20"><Icon name="edit-3" size={20} color="#FFFFFF" /></Pressable></View>
        {!online && <View className="mt-4"><Notice>{t('offlineAction')}</Notice></View>}
        {/* Frame sits between the header (title + 44px button) and the hint text, so they never overlap. */}
        <View pointerEvents="box-none" className="absolute left-0 right-0 items-center px-6" style={{ top: insets.top + 76, bottom: 80 }}>
          <View className="w-full max-w-[520px] flex-1 rounded-[28px] border border-white/40 bg-transparent">
            <View className="absolute -left-0.5 -top-0.5 h-12 w-12 rounded-tl-[28px] border-l-[3px] border-t-[3px] border-white" /><View className="absolute -right-0.5 -top-0.5 h-12 w-12 rounded-tr-[28px] border-r-[3px] border-t-[3px] border-white" />
            <View className="absolute -bottom-0.5 -left-0.5 h-12 w-12 rounded-bl-[28px] border-b-[3px] border-l-[3px] border-white" /><View className="absolute -bottom-0.5 -right-0.5 h-12 w-12 rounded-br-[28px] border-b-[3px] border-r-[3px] border-white" />
          </View>
        </View>
        <View pointerEvents="none" className="absolute bottom-5 left-6 right-6 items-center"><Text variant="body" tone="inverse" className="text-center">{t('pointCamera')}</Text>{busy && <ActivityIndicator className="mt-4" size="large" color="#FFFFFF" />}</View>
        {message && <View className="absolute bottom-6 left-6 right-6 rounded-[24px] bg-paper p-5"><Text variant="heading" className="mb-4 text-center">{message}</Text><Button title={t('scanAgain')} onPress={reset} variant="secondary" /></View>}
    </View>
  </View>;
}
