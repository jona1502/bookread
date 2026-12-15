import Link from "next/link";
import type { Content } from "@/content/de";
import { BookstateMark } from "@/components/icons";
import { AuthNav } from "@/components/auth-nav";
import { LanguageSwitcher } from "@/components/language-switcher";
import { localePath, siteConfig, type Locale } from "@/lib/site-config";

type ChromeProps = { c: Content; lang: Locale };

export function SiteHeader({ c, lang }: ChromeProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link
          href={`/${lang}`}
          className="flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
        >
          <BookstateMark className="size-8 text-forest" />
          <span className="font-display text-lg font-semibold tracking-tight">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {c.nav.links.map((link) => (
            <Link
              key={link.href}
              href={localePath(lang, link.href)}
              className="text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <AuthNav a={c.account.nav} lang={lang} />
          <LanguageSwitcher current={lang} label={c.nav.switchLabel} />
          <Link
            href={localePath(lang, "#funktionen")}
            className="hidden rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:block"
          >
            {c.nav.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ c, lang }: ChromeProps) {
  return (
    <footer className="mt-auto border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <BookstateMark className="size-8 text-forest" />
            <span className="font-display text-lg font-semibold">
              {siteConfig.name}
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            {c.meta.tagline} {c.footer.blurb}
          </p>
        </div>

        {c.footer.groups.map((group) => (
          <nav key={group.group}>
            <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
              {group.group}
            </p>
            <ul className="mt-4 space-y-2.5">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={localePath(lang, item.href)}
                    className="text-sm text-muted transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-line/70">
        <p className="mx-auto max-w-6xl px-5 py-4 text-xs text-muted">
          © {new Date().getFullYear()} {siteConfig.name}. {c.footer.rights}
        </p>
      </div>
    </footer>
  );
}
