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

/**
 * Wortmarke: drei Buchrücken unterschiedlicher Höhe auf einem Regalbrett.
 * `currentColor` färbt das Feld, die Rücken bleiben cremefarben.
 */
export function BookstateMark(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <rect x="8" y="9" width="4" height="13" rx="1.2" fill="#F7F4ED" />
      <rect x="13.5" y="6.5" width="4" height="15.5" rx="1.2" fill="#DCECE2" />
      <path
        d="M20.6 9.9a1.2 1.2 0 0 1 1.5-.8l1.6.5a1.2 1.2 0 0 1 .8 1.5l-2.9 9.6a1.2 1.2 0 0 1-1.5.8l-1.6-.5a1.2 1.2 0 0 1-.8-1.5l2.9-9.6Z"
        fill="#F7F4ED"
        opacity="0.75"
      />
      <rect x="6" y="22.5" width="20" height="2.2" rx="1.1" fill="#F7F4ED" />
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

export function SearchIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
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

export function ChevronDownIcon(props: IconProps) {
  return (
    <Stroke {...props}>
      <path d="m6 9.5 6 6 6-6" />
    </Stroke>
  );
}

/** Zuordnung für die datengetriebene Feature-Liste in site-config.ts. */
export const featureIcons = {
  barcode: BarcodeIcon,
  sparkle: SparkleIcon,
  layers: LayersIcon,
  bookmark: BookmarkIcon,
} as const;

export type FeatureIconName = keyof typeof featureIcons;
