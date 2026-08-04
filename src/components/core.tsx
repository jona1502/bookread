import { type ComponentType, type PropsWithChildren, type ReactNode, useState } from 'react';
import {
  ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text,
  TextInput, type TextInputProps, View, type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { AlertIcon, type IconProps, InfoIcon, WifiOffIcon } from './icons';
import { colors, statusTone } from '@/constants/colors';
import { hitSlop, radius, shadow, space, tapSize, type } from '@/constants/theme';

type IconComponent = ComponentType<IconProps>;

export function Screen({ children, scroll = false, padded = true }: PropsWithChildren<{ scroll?: boolean; padded?: boolean }>) {
  if (!scroll) return <SafeAreaView style={styles.screen} edges={['bottom']}>{children}</SafeAreaView>;
  return <SafeAreaView style={styles.screen} edges={['bottom']}>
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={[styles.scroll, !padded && styles.scrollFlush]}
        keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">{children}</ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>;
}

/*
 * Gedrückt wird sichtbar: der Ton wird kräftiger und die Fläche schrumpft
 * minimal. Vorher gab es nur `opacity: 0.8`, was auf hellem Papier kaum auffiel.
 */
export function Button({ title, onPress, disabled, variant = 'primary', size = 'md', loading, icon: Icon, style }: {
  title: string; onPress: () => void; disabled?: boolean; loading?: boolean; style?: ViewStyle;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'; size?: 'md' | 'sm'; icon?: IconComponent;
}) {
  const tone = variant === 'primary' ? colors.white : variant === 'danger' ? colors.danger : colors.primary;
  return <Pressable accessibilityRole="button" accessibilityState={{ disabled: disabled || loading }}
    onPress={onPress} disabled={disabled || loading}
    style={({ pressed }) => [styles.button, styles[variant], size === 'sm' && styles.buttonSmall,
      (disabled || loading) && styles.disabled, pressed && styles.pressed,
      pressed && variant === 'primary' && styles.primaryPressed, style]}>
    {loading ? <ActivityIndicator color={tone} /> : <View style={styles.buttonInner}>
      {Icon ? <Icon size={size === 'sm' ? 16 : 18} color={tone} /> : null}
      <Text style={[styles.buttonText, size === 'sm' && styles.buttonTextSmall, { color: tone }]}>{title}</Text>
    </View>}
  </Pressable>;
}

/*
 * Das Feld zeigt seinen Fokus an — auf Android gab es dafür bisher gar kein
 * Signal. Fehler stehen unter dem Feld statt in einem Systemdialog.
 */
export function Field({ label, hint, error, multiline, ...props }: TextInputProps & {
  label: string; hint?: string; error?: string;
}) {
  const [focused, setFocused] = useState(false);
  return <View style={styles.field}>
    <Text style={styles.fieldLabel}>{label}</Text>
    <TextInput {...props} multiline={multiline} placeholderTextColor={colors.muted} accessibilityLabel={label}
      onFocus={(event) => { setFocused(true); props.onFocus?.(event); }}
      onBlur={(event) => { setFocused(false); props.onBlur?.(event); }}
      style={[styles.input, multiline && styles.multiline, focused && styles.inputFocused, Boolean(error) && styles.inputError]} />
    {error ? <Text style={styles.fieldError}>{error}</Text> : hint ? <Text style={styles.fieldHint}>{hint}</Text> : null}
  </View>;
}

const noticeIcons = { info: InfoIcon, offline: WifiOffIcon, danger: AlertIcon } as const;

export function Notice({ children, tone = 'info', danger }: { children: ReactNode; tone?: keyof typeof noticeIcons; danger?: boolean }) {
  const resolved = danger ? 'danger' : tone;
  const Icon = noticeIcons[resolved];
  const color = resolved === 'danger' ? colors.danger : colors.primary;
  return <View accessibilityRole="alert" style={[styles.notice, resolved === 'danger' && styles.noticeDanger]}>
    <Icon size={18} color={color} />
    <Text style={[styles.noticeText, resolved === 'danger' && styles.noticeTextDanger]}>{children}</Text>
  </View>;
}

/** Gleich breite Segmente in einer Spur — für zwei bis drei Alternativen. */
export function Segmented<T extends string>({ value, options, onChange, label }: {
  value: T; options: { value: T; label: string }[]; onChange: (value: T) => void; label?: string;
}) {
  return <View accessibilityRole="tablist" accessibilityLabel={label} style={styles.track}>
    {options.map((option) => {
      const active = value === option.value;
      return <Pressable key={option.value} accessibilityRole="tab" accessibilityState={{ selected: active }}
        onPress={() => onChange(option.value)} style={[styles.segment, active && styles.segmentActive]}>
        <Text numberOfLines={1} style={[styles.segmentText, active && styles.segmentTextActive]}>{option.label}</Text>
      </Pressable>;
    })}
  </View>;
}

/*
 * Rollende Pillen für vier und mehr Alternativen. Vorher brach die Filterreihe
 * über zwei Zeilen um und schob die Liste nach unten; jetzt bleibt sie einzeilig.
 */
export function ChipGroup<T extends string>({ value, options, onChange, label }: {
  value: T; options: { value: T; label: string; count?: number }[]; onChange: (value: T) => void; label?: string;
}) {
  return <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityRole="tablist"
    accessibilityLabel={label} contentContainerStyle={styles.chipRow} keyboardShouldPersistTaps="handled">
    {options.map((option) => {
      const active = value === option.value;
      return <Pressable key={option.value} accessibilityRole="tab" accessibilityState={{ selected: active }}
        onPress={() => onChange(option.value)} style={({ pressed }) => [styles.chip, active && styles.chipActive, pressed && styles.pressed]}>
        <Text style={[styles.chipText, active && styles.chipTextActive]}>{option.label}</Text>
        {option.count === undefined ? null : <Text style={[styles.chipCount, active && styles.chipCountActive]}>{option.count}</Text>}
      </Pressable>;
    })}
  </ScrollView>;
}

export function StatusBadge({ status, size = 'md' }: { status: string; size?: 'md' | 'sm' }) {
  const { t } = useTranslation();
  const tone = statusTone[status] ?? statusTone.unread;
  return <View style={[styles.badge, size === 'sm' && styles.badgeSmall, { backgroundColor: tone.background }]}>
    <Text style={[styles.badgeText, size === 'sm' && styles.badgeTextSmall, { color: tone.text }]}>{t(status)}</Text>
  </View>;
}

export function Card({ children, style }: PropsWithChildren<{ style?: ViewStyle }>) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function SectionHeader({ title, hint, tone = 'default' }: { title: string; hint?: string; tone?: 'default' | 'danger' }) {
  return <View style={styles.sectionHeader}>
    <Text accessibilityRole="header" style={[styles.sectionTitle, tone === 'danger' && styles.sectionTitleDanger]}>{title}</Text>
    {hint ? <Text style={styles.sectionHint}>{hint}</Text> : null}
  </View>;
}

/** Antippbare Zeile mit Symbol und Wert — der Baustein der Einstellungen. */
export function Row({ icon: Icon, title, value, onPress, tone = 'default', last = false }: {
  icon?: IconComponent; title: string; value?: string; onPress?: () => void; tone?: 'default' | 'danger'; last?: boolean;
}) {
  const content = <View style={[styles.row, !last && styles.rowDivider]}>
    {Icon ? <Icon size={20} color={tone === 'danger' ? colors.danger : colors.muted} /> : null}
    <Text numberOfLines={1} style={[styles.rowTitle, tone === 'danger' && styles.rowTitleDanger]}>{title}</Text>
    {value ? <Text numberOfLines={1} style={styles.rowValue}>{value}</Text> : null}
  </View>;
  if (!onPress) return content;
  return <Pressable accessibilityRole="button" onPress={onPress}
    style={({ pressed }) => pressed && styles.rowPressed}>{content}</Pressable>;
}

export function EmptyState({ icon: Icon, title, text, action }: {
  icon: IconComponent; title: string; text?: string; action?: ReactNode;
}) {
  return <View style={styles.empty}>
    <View style={styles.emptyIcon}><Icon size={30} color={colors.primary} /></View>
    <Text style={styles.emptyTitle}>{title}</Text>
    {text ? <Text style={styles.emptyText}>{text}</Text> : null}
    {action ? <View style={styles.emptyAction}>{action}</View> : null}
  </View>;
}

export function Loading({ label }: { label?: string }) {
  return <View style={styles.center}><ActivityIndicator size="large" color={colors.primary} />
    {label ? <Text style={styles.loadingLabel}>{label}</Text> : null}</View>;
}

/** Runder Knopf für Symbole ohne Beschriftung; `onDark` steht auf dem Kamerabild. */
export function IconButton({ icon: Icon, label, onPress, tone = 'default' }: {
  icon: IconComponent; label: string; onPress: () => void; tone?: 'default' | 'onDark';
}) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} hitSlop={hitSlop} onPress={onPress}
    style={({ pressed }) => [styles.iconButton, tone === 'onDark' && styles.iconButtonDark, pressed && styles.pressed]}>
    <Icon size={20} color={tone === 'onDark' ? colors.white : colors.muted} />
  </Pressable>;
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: space.xl, gap: space.lg, paddingBottom: space.xxxl },
  scrollFlush: { padding: 0 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space.md, backgroundColor: colors.background },
  loadingLabel: { ...type.caption },

  button: { minHeight: tapSize + 6, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', paddingHorizontal: space.xl },
  buttonSmall: { minHeight: tapSize - 6, borderRadius: radius.sm, paddingHorizontal: space.lg },
  buttonInner: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  buttonText: { fontSize: 16, fontWeight: '700' },
  buttonTextSmall: { fontSize: 14 },
  primary: { backgroundColor: colors.primary },
  primaryPressed: { backgroundColor: colors.primaryPressed },
  secondary: { backgroundColor: colors.primarySoft },
  danger: { backgroundColor: colors.dangerSoft },
  ghost: { backgroundColor: 'transparent' },
  disabled: { opacity: 0.4 },
  pressed: { opacity: 0.85, transform: [{ scale: 0.985 }] },

  field: { gap: space.xs + 2 },
  fieldLabel: { ...type.label },
  input: { minHeight: tapSize + 6, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border,
    backgroundColor: colors.surface, paddingHorizontal: space.lg, color: colors.ink, fontSize: 16 },
  inputFocused: { borderColor: colors.primary, borderWidth: 2, paddingHorizontal: space.lg - 1 },
  inputError: { borderColor: colors.danger, borderWidth: 2, paddingHorizontal: space.lg - 1 },
  multiline: { minHeight: 112, paddingTop: space.md, textAlignVertical: 'top' },
  fieldHint: { ...type.caption },
  fieldError: { ...type.caption, color: colors.danger },

  notice: { flexDirection: 'row', alignItems: 'flex-start', gap: space.md, backgroundColor: colors.primarySoft,
    borderRadius: radius.md, paddingVertical: space.md, paddingHorizontal: space.lg },
  noticeDanger: { backgroundColor: colors.dangerSoft },
  noticeText: { ...type.body, flex: 1, color: colors.inkSoft },
  noticeTextDanger: { color: colors.danger },

  track: { flexDirection: 'row', backgroundColor: colors.surfaceMuted, borderRadius: radius.md, padding: space.xs, gap: space.xs },
  segment: { flex: 1, minHeight: tapSize - 8, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center', paddingHorizontal: space.sm },
  segmentActive: { backgroundColor: colors.surface, ...shadow.card },
  segmentText: { ...type.label, color: colors.muted },
  segmentTextActive: { color: colors.ink, fontWeight: '700' },

  chipRow: { gap: space.sm, paddingRight: space.xl },
  chip: { flexDirection: 'row', alignItems: 'center', gap: space.xs + 2, minHeight: tapSize - 8, borderWidth: 1,
    borderColor: colors.border, borderRadius: radius.pill, paddingHorizontal: space.lg - 2, backgroundColor: colors.surface },
  chipActive: { borderColor: colors.primary, backgroundColor: colors.primary },
  chipText: { ...type.label, color: colors.inkSoft },
  chipTextActive: { color: colors.white, fontWeight: '700' },
  chipCount: { ...type.caption, fontSize: 11, color: colors.muted },
  chipCountActive: { color: colors.primarySoft },

  badge: { alignSelf: 'flex-start', borderRadius: radius.pill, paddingHorizontal: space.md - 2, paddingVertical: space.xs + 1 },
  badgeSmall: { paddingHorizontal: space.sm + 2, paddingVertical: 2 },
  badgeText: { fontSize: 12, fontWeight: '700' },
  badgeTextSmall: { fontSize: 11 },

  card: { backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, ...shadow.card },

  sectionHeader: { gap: space.xs, marginTop: space.sm },
  sectionTitle: { ...type.heading, fontSize: 13, letterSpacing: 0.6, textTransform: 'uppercase', color: colors.muted },
  sectionTitleDanger: { color: colors.danger },
  sectionHint: { ...type.caption },

  row: { flexDirection: 'row', alignItems: 'center', gap: space.md, minHeight: tapSize + 8, paddingHorizontal: space.lg },
  rowDivider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  rowPressed: { backgroundColor: colors.surfaceMuted },
  rowTitle: { ...type.body, flex: 1 },
  rowTitleDanger: { color: colors.danger, fontWeight: '600' },
  rowValue: { ...type.body, color: colors.muted },

  empty: { alignItems: 'center', justifyContent: 'center', gap: space.md, paddingHorizontal: space.xxl, paddingVertical: space.xxxl },
  emptyIcon: { width: 64, height: 64, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySoft },
  emptyTitle: { ...type.title, textAlign: 'center' },
  emptyText: { ...type.body, color: colors.muted, textAlign: 'center' },
  emptyAction: { marginTop: space.sm, alignSelf: 'stretch' },

  iconButton: { width: tapSize, height: tapSize, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center' },
  iconButtonDark: { backgroundColor: 'rgba(255,255,255,0.16)' },
});
