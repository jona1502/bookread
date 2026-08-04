/**
 * Sprachneutrale Konfiguration. Sämtliche Texte stehen in `src/content/`.
 */

export const siteConfig = {
  name: "Bookstate",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://bookstate.example",
  /** Ziel aller Warteliste-Schaltflächen, solange es keine Anmeldung gibt. */
  waitlistEmail:
    process.env.NEXT_PUBLIC_WAITLIST_EMAIL ?? "hallo@bookstate.example",
} as const;

/**
 * Ziel des QR-Codes auf der unverlinkten Beta-Seite.
 *
 * Eine `exp://`-Adresse zeigt auf einen laufenden Metro-Dev-Server im lokalen
 * Netz — sie funktioniert nur, solange `npm run dev` läuft und das Handy im
 * selben WLAN ist.
 */
export const expoGo = {
  url: process.env.NEXT_PUBLIC_EXPO_GO_URL ?? "exp://192.168.178.33:8081",
  sdkVersion: "57",
  requiredClient: { ios: "57.0.6", android: "57.0.3" },
} as const;

export const locales = ["de", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "de";

/** Stellt der Adresse die aktive Sprache voran: `#preise` → `/de#preise`. */
export function localePath(locale: Locale, href: string) {
  return `/${locale}${href}`;
}

export function waitlistHref(subject: string) {
  return `mailto:${siteConfig.waitlistEmail}?subject=${encodeURIComponent(subject)}`;
}

/**
 * Von Hand formatiert statt über Intl: der Betrag wird auf Server und Client
 * gerendert, und die ICU-Daten von Node und Browser setzen bei Währungen
 * unterschiedliche Leerzeichen — das kostet sonst eine Hydration-Warnung.
 */
export function formatPrice(value: number, locale: Locale) {
  const rounded = Math.round(value * 100) / 100;
  const integer = Number.isInteger(rounded);

  if (locale === "en") {
    return `€${integer ? rounded : rounded.toFixed(2)}`;
  }

  const text = integer ? String(rounded) : rounded.toFixed(2).replace(".", ",");
  return `${text} €`;
}
