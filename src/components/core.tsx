import type { PropsWithChildren, ReactNode } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, type TextInputProps, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/constants/colors';

export function Screen({ children, scroll = false }: PropsWithChildren<{ scroll?: boolean }>) {
  if (scroll) {
    return <SafeAreaView style={styles.screen} edges={['bottom']}><ScrollView contentContainerStyle={styles.scroll}>{children}</ScrollView></SafeAreaView>;
  }
  return <SafeAreaView style={styles.screen} edges={['bottom']}>{children}</SafeAreaView>;
}

export function Button({ title, onPress, disabled, variant = 'primary', loading }: {
  title: string; onPress: () => void; disabled?: boolean; variant?: 'primary' | 'secondary' | 'danger' | 'ghost'; loading?: boolean;
}) {
  return <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled || loading}
    style={({ pressed }) => [styles.button, styles[variant], (disabled || loading) && styles.disabled, pressed && styles.pressed]}>
    {loading ? <ActivityIndicator color={variant === 'primary' || variant === 'danger' ? colors.white : colors.primary} /> :
      <Text style={[styles.buttonText, variant !== 'primary' && variant !== 'danger' && styles.secondaryText]}>{title}</Text>}
  </Pressable>;
}

export function Field({ label, multiline, ...props }: TextInputProps & { label: string }) {
  return <View style={styles.field}><Text style={styles.label}>{label}</Text>
    <TextInput {...props} multiline={multiline} placeholderTextColor={colors.muted}
      style={[styles.input, multiline && styles.multiline]} /></View>;
}

export function Notice({ children, danger = false }: { children: ReactNode; danger?: boolean }) {
  return <View style={[styles.notice, danger && styles.noticeDanger]}><Text style={[styles.noticeText, danger && styles.dangerText]}>{children}</Text></View>;
}

export function Segmented<T extends string>({ value, options, onChange }: {
  value: T; options: { value: T; label: string }[]; onChange: (value: T) => void;
}) {
  return <View style={styles.segments}>{options.map((option) => <Pressable key={option.value} onPress={() => onChange(option.value)}
    style={[styles.segment, value === option.value && styles.segmentActive]}><Text style={[styles.segmentText, value === option.value && styles.segmentTextActive]}>{option.label}</Text></Pressable>)}</View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background }, scroll: { padding: 20, gap: 16 },
  button: { minHeight: 50, borderRadius: 14, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  primary: { backgroundColor: colors.primary }, secondary: { backgroundColor: colors.primarySoft },
  danger: { backgroundColor: colors.danger }, ghost: { backgroundColor: 'transparent' },
  buttonText: { color: colors.white, fontSize: 16, fontWeight: '700' }, secondaryText: { color: colors.primary },
  dangerText: { color: colors.danger }, disabled: { opacity: 0.45 }, pressed: { opacity: 0.8 },
  field: { gap: 6 }, label: { fontSize: 14, fontWeight: '600', color: colors.ink },
  input: { minHeight: 50, borderRadius: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, paddingHorizontal: 14, color: colors.ink, fontSize: 16 },
  multiline: { minHeight: 110, paddingTop: 14, textAlignVertical: 'top' },
  notice: { backgroundColor: colors.primarySoft, borderRadius: 12, padding: 12 },
  noticeDanger: { backgroundColor: colors.dangerSoft }, noticeText: { color: colors.ink, lineHeight: 20 },
  segments: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  segment: { borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingVertical: 8, paddingHorizontal: 12, backgroundColor: colors.surface },
  segmentActive: { borderColor: colors.primary, backgroundColor: colors.primary }, segmentText: { color: colors.ink, fontSize: 13, fontWeight: '600' },
  segmentTextActive: { color: colors.white },
});
