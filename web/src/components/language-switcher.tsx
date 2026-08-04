"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/site-config";

const labels: Record<Locale, string> = { de: "DE", en: "EN" };
const titles: Record<Locale, string> = { de: "Deutsch", en: "English" };

/**
 * Wechselt die Sprache und bleibt dabei auf derselben Seite: aus `/de/beta`
 * wird `/en/beta`.
 */
export function LanguageSwitcher({
  current,
  label,
}: {
  current: Locale;
  label: string;
}) {
  const pathname = usePathname();

  function hrefFor(locale: Locale) {
    const segments = pathname.split("/");
    // segments[0] ist leer, segments[1] trägt die Sprache.
    segments[1] = locale;
    return segments.join("/") || `/${locale}`;
  }

  return (
    <div
      aria-label={label}
      className="flex items-center rounded-full border border-line bg-surface p-0.5"
    >
      {locales.map((locale) => {
        const active = locale === current;
        return (
          <Link
            key={locale}
            href={hrefFor(locale)}
            hrefLang={locale}
            title={titles[locale]}
            aria-current={active ? "true" : undefined}
            className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
              active ? "bg-forest text-white" : "text-muted hover:text-ink"
            }`}
          >
            {labels[locale]}
          </Link>
        );
      })}
    </div>
  );
}
