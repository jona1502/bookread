import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** Gemeinsame Grundeinstellung: 24er-Raster, Strichzeichnung, erbt die Textfarbe. */
function Stroke({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function BookNestMark(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <path
        d="M9 9.5h5.2c1.3 0 2.3 1 2.3 2.3v11.4c0-1-.8-1.8-1.8-1.8H9V9.5Z"
        fill="#F7F4ED"
      />
      <path
        d="M23 9.5h-5.2c-1.3 0-2.3 1-2.3 2.3v11.4c0-1 .8-1.8 1.8-1.8H23V9.5Z"
        fill="#DCECE2"
      />
    </svg>
  );
}

export function BarcodeIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M3 7V5.5A1.5 1.5 0 0 1 4.5 4H6M18 4h1.5A1.5 1.5 0 0 1 21 5.5V7M21 17v1.5a1.5 1.5 0 0 1-1.5 1.5H18M6 20H4.5A1.5 1.5 0 0 1 3 18.5V17" />
      <path d="M7 8v8M10 8v8M13.5 8v8M17 8v8" />
    </Stroke>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9 12 3.5Z" />
      <path d="M18.5 15.5 19.2 18l2.3.7-2.3.7-.7 2.4-.7-2.4-2.3-.7 2.3-.7.7-2.5Z" />
    </Stroke>
  );
}

export function LayersIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z" />
      <path d="m4 12 8 4.2 8-4.2M4 16.5 12 20.7l8-4.2" />
    </Stroke>
  );
}

export function BookmarkIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M7 4h10a1 1 0 0 1 1 1v15l-6-3.6L6 20V5a1 1 0 0 1 1-1Z" />
    </Stroke>
  );
}

export function PencilIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M4 20h4L20 8a2.1 2.1 0 0 0-3-3L5 17v3Z" />
      <path d="m15 6 3 3" />
    </Stroke>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </Stroke>
  );
}

export function OfflineIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M6.5 18.5a4 4 0 0 1-.4-8 6 6 0 0 1 10.5-2.4" />
      <path d="M18 10.2a4.2 4.2 0 0 1 .7 8.3H10" />
      <path d="m4 3.5 16.5 17" />
    </Stroke>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.2 2.4 3.3 5.3 3.3 8.5S14.2 18.1 12 20.5c-2.2-2.4-3.3-5.3-3.3-8.5S9.8 5.9 12 3.5Z" />
    </Stroke>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="M4.5 12h15M13.5 6l6 6-6 6" />
    </Stroke>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="m4.5 12.5 5 5 10-11" />
    </Stroke>
  );
}

/** Zuordnung für die datengetriebene Feature-Liste in site-config.ts. */
export const featureIcons = {
  barcode: BarcodeIcon,
  sparkle: SparkleIcon,
  layers: LayersIcon,
  bookmark: BookmarkIcon,
  pencil: PencilIcon,
  search: SearchIcon,
  offline: OfflineIcon,
  globe: GlobeIcon,
} as const;

export type FeatureIconName = keyof typeof featureIcons;
