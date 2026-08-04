import { Platform, type TextStyle, type ViewStyle } from 'react-native';
import { colors } from './colors';

/*
 * Ein einziger Satz Maße für die ganze App. Vorher erfand jede Datei eigene
 * Zahlen — Radien von 8 bis 22, Abstände von 5 bis 30 —, wodurch nichts
 * zueinander passte. Alles hier ist ein Vielfaches von 4.
 */
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28, xxxl: 40 } as const;

export const radius = { sm: 8, md: 12, lg: 16, xl: 22, pill: 999 } as const;

/*
 * Überschriften laufen in einer Serife und greifen damit die Fraunces der
 * Website auf. Eigene Schriftdateien lädt die App bewusst nicht: Georgia
 * beziehungsweise Noto Serif sind auf beiden Systemen vorhanden, der Start
 * bleibt dadurch ohne Ladephase und ohne Schriftsprung.
 */
export const serif = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia, serif' });

export const type = {
  display: { fontFamily: serif, fontSize: 30, lineHeight: 36, fontWeight: '600', color: colors.ink },
  title: { fontFamily: serif, fontSize: 22, lineHeight: 28, fontWeight: '600', color: colors.ink },
  heading: { fontSize: 17, lineHeight: 22, fontWeight: '700', color: colors.ink },
  body: { fontSize: 15, lineHeight: 21, color: colors.ink },
  label: { fontSize: 13, lineHeight: 17, fontWeight: '600', color: colors.inkSoft },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '500', color: colors.muted },
} satisfies Record<string, TextStyle>;

/*
 * Zwei Höhenstufen, mehr braucht die App nicht: Karten liegen flach auf dem
 * Papier, nur schwebende Elemente wie die Foto-Leiste heben sich deutlich ab.
 */
export const shadow = {
  card: Platform.select<ViewStyle>({
    ios: { shadowColor: colors.deep, shadowOpacity: 0.06, shadowRadius: 10, shadowOffset: { width: 0, height: 3 } },
    default: { elevation: 1 },
  }),
  floating: Platform.select<ViewStyle>({
    ios: { shadowColor: colors.deep, shadowOpacity: 0.18, shadowRadius: 24, shadowOffset: { width: 0, height: 10 } },
    default: { elevation: 8 },
  }),
} as const;

/** Kleine Ziele bekommen die von iOS und Android geforderten 44 pt angetastet. */
export const hitSlop = { top: 10, bottom: 10, left: 10, right: 10 } as const;

/** Mindesthöhe für alles, was man antippen kann. */
export const tapSize = 44;
