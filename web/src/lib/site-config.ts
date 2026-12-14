/**
 * Sprachneutrale Konfiguration. Sämtliche Texte stehen in `src/content/`.
 */

export const siteConfig = {
  name: "Bookstate",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://bookstate.muhrindustries.com",
  /** Ziel aller Warteliste-Schaltflächen, solange es keine Anmeldung gibt. */
  waitlistEmail:
    process.env.NEXT_PUBLIC_WAITLIST_EMAIL ?? "support@muhrindustries.com",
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
