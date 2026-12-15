import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { getDictionary } from "@/app/[lang]/dictionaries";
import type { Locale } from "@/lib/site-config";

/** Breite Variante der AccountShell für Bibliothek (Raster, Formular neben Cover). */
export async function LibraryShell({
  lang,
  title,
  actions,
  children,
}: {
  lang: Locale;
  title: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const c = await getDictionary(lang);
  return (
    <>
      <SiteHeader c={c} lang={lang} />
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-3xl font-semibold tracking-tight">
            {title}
          </h1>
          {actions}
        </div>
        <div className="mt-8">{children}</div>
      </main>
      <SiteFooter c={c} lang={lang} />
    </>
  );
}
