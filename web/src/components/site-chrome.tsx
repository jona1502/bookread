import { BookNestMark } from "@/components/icons";
import { navLinks, siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5">
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
        >
          <BookNestMark className="size-8 text-forest" />
          <span className="font-display text-lg font-semibold tracking-tight">
            {siteConfig.name}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#testen"
          className="rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Ausprobieren
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <BookNestMark className="size-7 text-forest" />
          <div>
            <p className="font-display text-base font-semibold">
              {siteConfig.name}
            </p>
            <p className="text-xs text-muted">{siteConfig.tagline}</p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="border-t border-line/70">
        <p className="mx-auto max-w-6xl px-5 py-4 text-xs text-muted">
          Ein Projekt für iOS und Android. Gebaut mit Expo, Fastify und
          PostgreSQL.
        </p>
      </div>
    </footer>
  );
}
