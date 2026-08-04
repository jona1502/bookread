import type { Content } from "@/content/de";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import type { Locale } from "@/lib/site-config";

type Section = { title: string; intro: string; checklist: string[] };

/**
 * Gerüst für die Pflichtseiten. Bewusst ohne fertigen Rechtstext: die Inhalte
 * hängen an Rechtsform, Anschrift und den tatsächlich eingesetzten Diensten
 * und gehören vor der Veröffentlichung juristisch geprüft.
 */
export function LegalPage({
  c,
  lang,
  section,
}: {
  c: Content;
  lang: Locale;
  section: Section;
}) {
  return (
    <>
      <SiteHeader c={c} lang={lang} />
      <main>
        <section className="border-b border-line">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
            <h1 className="font-display text-4xl leading-tight font-semibold text-balance sm:text-5xl">
              {section.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {section.intro}
            </p>

            <div className="mt-10 rounded-2xl border border-amber/25 bg-amber/10 p-6">
              <p className="text-sm font-semibold text-amber">
                {c.legal.noticeTitle}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {c.legal.noticeBody}
              </p>
            </div>

            <ul className="mt-8 space-y-3">
              {section.checklist.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-line bg-surface px-5 py-3.5 text-sm leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter c={c} lang={lang} />
    </>
  );
}
