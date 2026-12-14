import type { Content } from "@/content/de";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import type { Locale } from "@/lib/site-config";

export function AccountShell({
  c,
  lang,
  title,
  intro,
  children,
}: {
  c: Content;
  lang: Locale;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader c={c} lang={lang} />
      <main className="mx-auto w-full max-w-md flex-1 px-5 py-14">
        <h1 className="font-display text-3xl font-semibold tracking-tight">
          {title}
        </h1>
        {intro && <p className="mt-2 text-muted">{intro}</p>}
        <div className="mt-8">{children}</div>
      </main>
      <SiteFooter c={c} lang={lang} />
    </>
  );
}
