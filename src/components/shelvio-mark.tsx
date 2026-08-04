import { StyleSheet, View } from 'react-native';
import { colors } from '@/constants/colors';

/**
 * Bildmarke wie auf der Website: drei Buchrücken auf einem Regalbrett.
 * Die Maße stammen aus dem 32er-Raster von `web/src/components/icons.tsx`
 * und werden über eine Rastereinheit auf die gewünschte Größe gerechnet.
 */
export function ShelvioMark({ size = 64 }: { size?: number }) {
  const u = size / 32;
  return <View style={[styles.frame, { width: size, height: size, borderRadius: 9 * u }]}>
    <View style={[styles.part, { left: 8 * u, top: 9 * u, width: 4 * u, height: 13 * u, borderRadius: 1.2 * u, backgroundColor: colors.background }]} />
    <View style={[styles.part, { left: 13.5 * u, top: 6.5 * u, width: 4 * u, height: 15.5 * u, borderRadius: 1.2 * u, backgroundColor: colors.primarySoft }]} />
    <View style={[styles.part, { left: 20.85 * u, top: 9.1 * u, width: 3.4 * u, height: 11.8 * u, borderRadius: 1.2 * u, backgroundColor: colors.background, opacity: 0.75, transform: [{ rotate: '17deg' }] }]} />
    <View style={[styles.part, { left: 6 * u, top: 22.5 * u, width: 20 * u, height: 2.2 * u, borderRadius: 1.1 * u, backgroundColor: colors.background }]} />
  </View>;
}

const styles = StyleSheet.create({
  frame: { backgroundColor: colors.primary, overflow: 'hidden' },
  part: { position: 'absolute' },
});
