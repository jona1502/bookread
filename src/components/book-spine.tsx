import { useId } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { spineToneFor } from '@/constants/colors';
import { radius, space } from '@/constants/theme';

/*
 * Ersatz für Bücher ohne Cover. Vorher stand dort für jedes Buch ein „B" auf
 * hellgrünem Grund, wodurch eine Bibliothek ohne Cover völlig uniform aussah.
 * Jetzt bekommt jedes Buch aus seinem Titel einen von sechs Rückentönen und
 * trägt den Nachnamen der Autorin oder des Autors — dieselbe Darstellung wie
 * im Mockup auf der Website.
 */
export function BookSpine({ seed, label, width, height }: {
  seed: string; label?: string; width: number; height: number;
}) {
  const gradientId = `spine-${useId()}`;
  const [from, to] = spineToneFor(seed);
  return <View style={[styles.spine, { width, height }]}>
    <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
      <Defs>
        <LinearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={from} /><Stop offset="1" stopColor={to} />
        </LinearGradient>
      </Defs>
      <Rect width={width} height={height} rx={radius.sm - 4} fill={`url(#${gradientId})`} />
      {/* Der helle Strich liest sich als Falz und macht die Fläche zum Buchrücken. */}
      <Rect x={width * 0.17} y={space.sm} width={1} height={height - space.lg} fill="#FFFFFF" opacity={0.2} />
    </Svg>
    {label ? <Text numberOfLines={2} style={styles.label}>{label}</Text> : null}
  </View>;
}

const styles = StyleSheet.create({
  spine: { justifyContent: 'flex-end', padding: space.xs + 2, overflow: 'hidden', borderRadius: radius.sm - 4 },
  label: { color: 'rgba(255,255,255,0.9)', fontSize: 9, lineHeight: 11, fontWeight: '600' },
});
