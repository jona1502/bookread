import Link from "next/link";
import { notFound } from "next/navigation";
import type { Content } from "@/content/de";
import {
  ArrowRightIcon,
  CheckIcon,
  featureIcons,
  type FeatureIconName,
} from "@/components/icons";
import { Faq } from "@/components/faq";
import { featureVisuals } from "@/components/feature-visuals";
import { PhoneMockup } from "@/components/phone-mockup";
import { Pricing } from "@/components/pricing";
import { ShelfMotif } from "@/components/shelf-motif";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import {
  localePath,
  siteConfig,
  waitlistHref,
  type Locale,
} from "@/lib/site-config";
import { getDictionary, hasLocale } from "./dictionaries";

type Props = { c: Content; lang: Locale };

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = await getDictionary(lang);

  return (
    <>
      <SiteHeader c={c} lang={lang} />
      <main>
        <Hero c={c} lang={lang} />
        <Problems c={c} lang={lang} />
        <Steps c={c} lang={lang} />
        <Features c={c} lang={lang} />
        <PricingSection c={c} lang={lang} />
        <FaqSection c={c} lang={lang} />
        <Trust c={c} lang={lang} />
        <FinalCta c={c} lang={lang} />
      </main>
      <SiteFooter c={c} lang={lang} />
    </>
  );
}

/* --------------------------------------------------------------- Bausteine */

function SectionHeading({
  eyebrow,
  title,
  lead,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-xs font-semibold tracking-[0.18em] text-forest uppercase">
        {eyebrow}
      </p>
      <h2 className="font-display mt-3 text-3xl leading-tight font-semibold text-balance sm:text-4xl">
        {title}
      </h2>
      {lead ? (
        <p className="mt-4 text-base leading-relaxed text-muted">{lead}</p>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------- Hero */

function Hero({ c, lang }: Props) {
  return (
    <section className="relative overflow-hidden bg-deep text-paper">
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pt-16 pb-28 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 lg:pt-20 lg:pb-32">
        <div>
          <h1 className="font-display text-5xl leading-[1.03] font-semibold tracking-tight text-balance sm:text-6xl lg:text-[4.5rem]">
            {c.meta.tagline}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/70">
            {c.meta.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href={localePath(lang, "#preise")}
              className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3.5 text-sm font-semibold text-deep transition-opacity hover:opacity-90"
            >
              {c.hero.ctaPrimary}
              <ArrowRightIcon className="size-4" />
            </Link>
            <Link
              href={localePath(lang, "#funktionen")}
              className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:border-paper/60 hover:bg-paper/5"
            >
              {c.hero.ctaSecondary}
            </Link>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5">
            {c.hero.proof.map((proof) => (
              <li
                key={proof}
                className="flex items-center gap-2 text-sm text-paper/60"
              >
                <CheckIcon className="size-4 text-forest-soft" />
                {proof}
              </li>
            ))}
          </ul>
        </div>

        <PhoneMockup c={c} />
      </div>

      <ShelfMotif />
    </section>
  );
}

/* ---------------------------------------------------------------- Problems */

function Problems({ c }: Props) {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <SectionHeading
          eyebrow={c.problems.eyebrow}
          title={c.problems.title}
          lead={c.problems.lead}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {c.problems.items.map((problem) => (
            <article
              key={problem.title}
              className="rounded-2xl border border-line bg-surface p-7"
            >
              <h3 className="font-display text-xl font-semibold">
                {problem.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {problem.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- Steps */

function Steps({ c }: Props) {
  return (
    <section className="border-b border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <SectionHeading eyebrow={c.steps.eyebrow} title={c.steps.title} centered />

        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {c.steps.items.map((step) => (
            <li
              key={step.number}
              className="rounded-2xl border border-line bg-paper p-7"
            >
              <span className="font-display text-4xl leading-none font-semibold text-forest/30">
                {step.number}
              </span>
              <h3 className="font-display mt-4 text-xl font-semibold">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Features */

function Features({ c }: Props) {
  return (
    <section id="funktionen" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <SectionHeading
          eyebrow={c.features.eyebrow}
          title={c.features.title}
          lead={c.features.lead}
        />

        <div className="mt-14 space-y-14 lg:space-y-20">
          {c.features.items.map((feature, index) => {
            const Icon = featureIcons[feature.icon as FeatureIconName];
            const Visual =
              featureVisuals[feature.icon as keyof typeof featureVisuals];
            const flipped = index % 2 === 1;

            if (!Icon || !Visual) return null;

            return (
              <div
                key={feature.title}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
              >
                <div className={flipped ? "lg:order-2" : undefined}>
                  <span className="inline-flex items-center gap-2 rounded-full bg-forest-soft px-3 py-1.5 text-xs font-semibold text-forest">
                    <Icon className="size-4" />
                    {feature.eyebrow}
                  </span>
                  <h3 className="font-display mt-4 text-2xl leading-tight font-semibold text-balance sm:text-3xl">
                    {feature.title}
                  </h3>
                  <p className="mt-3.5 text-base leading-relaxed text-muted">
                    {feature.body}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {feature.points.map((point) => (
                      <li key={point} className="flex items-center gap-2.5">
                        <CheckIcon className="size-4 shrink-0 text-forest" />
                        <span className="text-sm font-medium">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={flipped ? "lg:order-1" : undefined}>
                  <Visual c={c} />
                </div>
              </div>
            );
          })}
        </div>

        <ul className="mt-16 flex flex-wrap justify-center gap-3 border-t border-line pt-10">
          {c.features.strip.map((item) => (
            <li
              key={item}
              className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Preise */

function PricingSection({ c, lang }: Props) {
  return (
    <section id="preise" className="scroll-mt-16 border-b border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <SectionHeading
          eyebrow={c.pricing.eyebrow}
          title={c.pricing.title}
          lead={c.pricing.lead}
          centered
        />
        <div className="mt-12">
          <Pricing c={c} lang={lang} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Fragen */

function FaqSection({ c }: Props) {
  return (
    <section id="fragen" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
        <SectionHeading eyebrow={c.faq.eyebrow} title={c.faq.title} centered />
        <div className="mt-12">
          <Faq c={c} />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Vertrauen */

function Trust({ c }: Props) {
  return (
    <section className="border-b border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <SectionHeading
          eyebrow={c.trust.eyebrow}
          title={c.trust.title}
          lead={c.trust.lead}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {c.trust.items.map((point) => (
            <article
              key={point.title}
              className="rounded-2xl border border-line bg-paper p-7"
            >
              <h3 className="font-display text-lg font-semibold">
                {point.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {point.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Abschluss */

function FinalCta({ c }: Props) {
  return (
    <section className="relative overflow-hidden bg-deep text-paper">
      <div className="relative mx-auto max-w-3xl px-5 py-20 text-center sm:py-24">
        <h2 className="font-display text-4xl leading-tight font-semibold text-balance sm:text-5xl">
          {c.finalCta.title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-paper/70">
          {c.finalCta.body}
        </p>
        <a
          href={waitlistHref(`${c.pricing.waitlistSubject} — ${siteConfig.name}`)}
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-paper px-7 py-4 text-sm font-semibold text-deep transition-opacity hover:opacity-90"
        >
          {c.finalCta.cta}
          <ArrowRightIcon className="size-4" />
        </a>
        <p className="mt-4 text-xs text-paper/50">{c.finalCta.note}</p>
      </div>
    </section>
  );
}
