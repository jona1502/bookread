import type { ReactNode } from 'react';
import type { ColorValue } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { colors } from '@/constants/colors';

/*
 * Dieselben Pfade wie web/src/components/icons.tsx, damit App und Website
 * dieselbe Strichzeichnung tragen. Vorher standen hier Unicode-Zeichen
 * (▤ ▣ ⚙), die je nach Gerät in einer anderen Schrift und Strichstärke
 * ankamen. 24er-Raster, Strichstärke 1.7, runde Enden.
 */
export type IconProps = { size?: number; color?: ColorValue };

function Stroke({ size = 22, color = colors.ink, children }: IconProps & { children: ReactNode }) {
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
    strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">{children}</Svg>;
}

export function BookmarkIcon(props: IconProps) {
  return <Stroke {...props}><Path d="M7 4h10a1 1 0 0 1 1 1v15l-6-3.6L6 20V5a1 1 0 0 1 1-1Z" /></Stroke>;
}

export function BarcodeIcon(props: IconProps) {
  return <Stroke {...props}>
    <Path d="M3 7V5.5A1.5 1.5 0 0 1 4.5 4H6M18 4h1.5A1.5 1.5 0 0 1 21 5.5V7M21 17v1.5a1.5 1.5 0 0 1-1.5 1.5H18M6 20H4.5A1.5 1.5 0 0 1 3 18.5V17" />
    <Path d="M7 8v8M10 8v8M13.5 8v8M17 8v8" /></Stroke>;
}

export function GearIcon(props: IconProps) {
  return <Stroke {...props}><Circle cx="12" cy="12" r="3.2" />
    <Path d="M19.4 14a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1v.2a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-2.8-1.1l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.5 13h-.2a2 2 0 0 1 0-4h.1a1.6 1.6 0 0 0 1.1-2.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1A1.6 1.6 0 0 0 10.2 2v-.2a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.7h.2a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1.1Z" /></Stroke>;
}

export function SearchIcon(props: IconProps) {
  return <Stroke {...props}><Circle cx="11" cy="11" r="6.5" /><Path d="m16 16 4.5 4.5" /></Stroke>;
}

export function SparkleIcon(props: IconProps) {
  return <Stroke {...props}><Path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9 12 3.5Z" />
    <Path d="M18.5 15.5 19.2 18l2.3.7-2.3.7-.7 2.4-.7-2.4-2.3-.7 2.3-.7.7-2.5Z" /></Stroke>;
}

export function CheckIcon(props: IconProps) {
  return <Stroke {...props}><Path d="m4.5 12.5 5 5 10-11" /></Stroke>;
}

export function ChevronRightIcon(props: IconProps) {
  return <Stroke {...props}><Path d="m9.5 6 6 6-6 6" /></Stroke>;
}

export function CloseIcon(props: IconProps) {
  return <Stroke {...props}><Path d="M6 6l12 12M18 6 6 18" /></Stroke>;
}

export function SortIcon(props: IconProps) {
  return <Stroke {...props}><Path d="M4 7h11M4 12h7M4 17h4M15.5 14.5 18.5 18l3-3.5M18.5 18V7" /></Stroke>;
}

export function FlashIcon(props: IconProps) {
  return <Stroke {...props}><Path d="M13.5 2 5 13.5h6L10.5 22 19 10.5h-6L13.5 2Z" /></Stroke>;
}

export function FlashOffIcon(props: IconProps) {
  return <Stroke {...props}><Path d="M13.5 2 5 13.5h6L10.5 22 19 10.5h-6L13.5 2Z" />
    <Path d="M3.5 3.5 20.5 20.5" /></Stroke>;
}

export function TrashIcon(props: IconProps) {
  return <Stroke {...props}><Path d="M4 6.5h16M9.5 6.5V4.8A1.3 1.3 0 0 1 10.8 3.5h2.4a1.3 1.3 0 0 1 1.3 1.3v1.7" />
    <Path d="M6.5 6.5 7.4 19a1.6 1.6 0 0 0 1.6 1.5h6a1.6 1.6 0 0 0 1.6-1.5l.9-12.5M10.5 10v7M13.5 10v7" /></Stroke>;
}

export function SignOutIcon(props: IconProps) {
  return <Stroke {...props}><Path d="M9.5 4.5H6A1.5 1.5 0 0 0 4.5 6v12A1.5 1.5 0 0 0 6 19.5h3.5M15 8l4 4-4 4M19 12H9.5" /></Stroke>;
}

export function GlobeIcon(props: IconProps) {
  return <Stroke {...props}><Circle cx="12" cy="12" r="8.5" />
    <Path d="M3.5 12h17M12 3.5c2.2 2.4 3.3 5.3 3.3 8.5S14.2 18.1 12 20.5c-2.2-2.4-3.3-5.3-3.3-8.5S9.8 5.9 12 3.5Z" /></Stroke>;
}

export function WifiOffIcon(props: IconProps) {
  return <Stroke {...props}><Path d="M12 18.5h.01M8.6 15.2a4.8 4.8 0 0 1 6.8 0M5.2 11.8a9.6 9.6 0 0 1 4-2.4M18.8 11.8a9.6 9.6 0 0 0-2.4-1.6M2 8.4a14.4 14.4 0 0 1 5-3.1M22 8.4a14.4 14.4 0 0 0-8.7-3.3M3 3l18 18" /></Stroke>;
}

export function AlertIcon(props: IconProps) {
  return <Stroke {...props}><Circle cx="12" cy="12" r="8.5" /><Path d="M12 7.5v5.5M12 16.5h.01" /></Stroke>;
}

export function InfoIcon(props: IconProps) {
  return <Stroke {...props}><Circle cx="12" cy="12" r="8.5" /><Path d="M12 11v5.5M12 7.5h.01" /></Stroke>;
}

/** Leerer Zustand der Bibliothek: aufgeschlagenes Buch. */
export function OpenBookIcon(props: IconProps) {
  return <Stroke {...props}><Path d="M12 7.2C10.4 5.9 8.4 5.2 6 5.2H3.5v13H6c2.4 0 4.4.7 6 2 1.6-1.3 3.6-2 6-2h2.5v-13H18c-2.4 0-4.4.7-6 2Z" />
    <Path d="M12 7.2v14" /></Stroke>;
}
