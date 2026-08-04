import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { QrCode } from "@/components/qr-code";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { expoGo, siteConfig } from "@/lib/site-config";
import { getDictionary, hasLocale } from "../dictionaries";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/beta">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = await getDictionary(lang);
  return {
    title: c.beta.eyebrow,
    description: c.beta.lead,
    // Nicht verlinkt und nicht für Suchmaschinen gedacht.
    robots: { index: false, follow: false },
  };
}

export default async function BetaPage({ params }: PageProps<"/[lang]/beta">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = await getDictionary(lang);

  return (
    <>
      <SiteHeader c={c} lang={lang} />
      <main>
        <section className="border-b border-line">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
                {c.beta.eyebrow}
              </p>
              <h1 className="font-display mt-3 text-4xl leading-tight font-semibold text-balance sm:text-5xl">
                {c.beta.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {c.beta.lead}
              </p>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-[auto_1fr]">
              <div className="flex flex-col items-center gap-5 rounded-2xl border border-line bg-surface p-8 text-center">
                <QrCode
                  value={expoGo.url}
                  label={`${c.beta.open} — ${siteConfig.name}`}
                  className="size-44 [&>svg]:size-full"
                />
                <div>
                  <p className="text-sm font-semibold">{c.beta.scanHint}</p>
                  <code className="mt-1.5 block text-xs break-all text-muted">
                    {expoGo.url}
                  </code>
                </div>
                <a
                  href={expoGo.url}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  {c.beta.open}
                  <ArrowRightIcon className="size-4" />
                </a>
              </div>

              <div className="rounded-2xl border border-line bg-surface p-8">
                <h2 className="font-display text-xl font-semibold">
                  {c.beta.requirementsTitle}
                </h2>

                <ul className="mt-5 space-y-4">
                  {c.beta.requirements.map((item, index) => (
                    <li key={item.title} className="flex gap-3">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-forest-soft text-forest">
                        <CheckIcon className="size-3" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold">{item.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {item.body}
                        </p>
                        {index === 0 ? (
                          <p className="mt-1.5 font-mono text-xs text-muted">
                            SDK {expoGo.sdkVersion} · iOS{" "}
                            {expoGo.requiredClient.ios} · Android{" "}
                            {expoGo.requiredClient.android}
                          </p>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 rounded-xl border border-amber/25 bg-amber/10 p-5">
                  <p className="text-sm font-semibold text-amber">
                    {c.beta.warningTitle}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {c.beta.warningBody}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter c={c} lang={lang} />
    </>
  );
}
