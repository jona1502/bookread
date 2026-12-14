import type { Content } from "@/content/de";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import type { Locale } from "@/lib/site-config";

type PolicySection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  after?: string[];
};

type Section = {
  title: string;
  intro: string;
  /** Gerüst-Seiten (Impressum, AGB): Gedächtnisstütze statt Text. */
  checklist?: string[];
  /** Ausgefüllte Seiten (Datenschutz): Überschriften, Absätze, Listen. */
  sections?: PolicySection[];
  draft?: string;
  updated?: string;
};

/** Hebt Platzhalter in eckigen Klammern hervor, damit sie nicht untergehen. */
function Text({ children }: { children: string }) {
  return children.split(/(\[[^\]]+\])/).map((part, i) =>
    part.startsWith("[") && part.endsWith("]") ? (
      <mark key={i} className="rounded bg-amber/20 px-1 text-ink">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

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

            {section.sections ? (
              <>
                {section.draft && (
                  <p className="mt-6 rounded-xl border border-amber/25 bg-amber/10 px-5 py-3 text-sm leading-relaxed text-muted">
                    <Text>{section.draft}</Text>
                  </p>
                )}
                {section.updated && (
                  <p className="mt-4 text-sm text-muted">{section.updated}</p>
                )}
                {section.sections.map((s) => (
                  <section key={s.title} className="mt-10">
                    <h2 className="font-display text-2xl font-semibold">
                      {s.title}
                    </h2>
                    {s.paragraphs?.map((p) => (
                      <p
                        key={p}
                        className="mt-3 text-base leading-relaxed whitespace-pre-line text-muted"
                      >
                        <Text>{p}</Text>
                      </p>
                    ))}
                    {s.bullets && (
                      <ul className="mt-3 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted">
                        {s.bullets.map((b) => (
                          <li key={b}>
                            <Text>{b}</Text>
                          </li>
                        ))}
                      </ul>
                    )}
                    {s.after?.map((p) => (
                      <p
                        key={p}
                        className="mt-3 text-base leading-relaxed text-muted"
                      >
                        <Text>{p}</Text>
                      </p>
                    ))}
                  </section>
                ))}
              </>
            ) : (
              <>
                <div className="mt-10 rounded-2xl border border-amber/25 bg-amber/10 p-6">
                  <p className="text-sm font-semibold text-amber">
                    {c.legal.noticeTitle}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {c.legal.noticeBody}
                  </p>
                </div>

                <ul className="mt-8 space-y-3">
                  {section.checklist?.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-line bg-surface px-5 py-3.5 text-sm leading-relaxed"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>
      </main>
      <SiteFooter c={c} lang={lang} />
    </>
  );
}
