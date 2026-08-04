import {
  ArrowRightIcon,
  CheckIcon,
  featureIcons,
  type FeatureIconName,
} from "@/components/icons";
import { PhoneMockup } from "@/components/phone-mockup";
import { QrCode } from "@/components/qr-code";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import {
  downloads,
  expoGo,
  features,
  privacyPoints,
  siteConfig,
  steps,
  techStack,
} from "@/lib/site-config";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <Steps />
        <Features />
        <TryIt />
        <Tech />
        <Privacy />
      </main>
      <SiteFooter />
    </>
  );
}

/* --------------------------------------------------------------- Bausteine */

function SectionHeading({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="max-w-2xl">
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

const heroStats = [
  { value: "2 Sek.", label: "vom Scan zum Eintrag" },
  { value: "2 Quellen", label: "Google Books & Open Library" },
  { value: "0", label: "Tracker im Client" },
] as const;

function Hero() {
  return (
    <section className="paper-grain relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-32 size-[38rem] rounded-full bg-forest-soft/60 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 py-16 lg:grid-cols-[1.05fr_auto] lg:items-center lg:gap-10 lg:py-24">
        <div>
          <h1 className="font-display text-5xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
            {siteConfig.tagline}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {siteConfig.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#testen"
              className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Auf dem Handy öffnen
              <ArrowRightIcon className="size-4" />
            </a>
            <a
              href="#so-gehts"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-forest hover:text-forest"
            >
              So funktioniert&apos;s
            </a>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-2xl font-semibold text-forest">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-muted">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <PhoneMockup />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- Steps */

function Steps() {
  return (
    <section id="so-gehts" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <SectionHeading
          eyebrow="So funktioniert's"
          title="Drei Schritte vom Regal in die Bibliothek"
          lead="Kein Abtippen von ISBN-Nummern, keine Formulare. Die Kamera macht den Anfang, den Rest übernimmt die App."
        />

        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.number}
              className="rounded-2xl border border-line bg-surface p-7"
            >
              <span className="font-display text-4xl leading-none font-semibold text-forest-soft">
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

function Features() {
  return (
    <section
      id="funktionen"
      className="scroll-mt-16 border-b border-line bg-surface"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <SectionHeading
          eyebrow="Funktionen"
          title="Alles, was eine private Bibliothek braucht"
          lead="Bewusst ohne soziale Feeds, Empfehlungsalgorithmen und Leseziele. BookNest verwaltet deine Bücher — mehr nicht."
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = featureIcons[feature.icon as FeatureIconName];
            return (
              <article key={feature.title} className="bg-surface p-6">
                <span className="grid size-10 place-items-center rounded-xl bg-forest-soft text-forest">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.body}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- TryIt */

const requirements = [
  {
    title: `Expo Go für SDK ${expoGo.sdkVersion}`,
    body: `Mindestens Client ${expoGo.requiredClient.ios} unter iOS beziehungsweise ${expoGo.requiredClient.android} unter Android. Ältere Versionen lehnen das Projekt ab.`,
  },
  {
    title: "Dasselbe WLAN",
    body: "Handy und Entwicklungsrechner müssen im selben Netz sein. Gäste-WLAN und Client-Isolation blockieren die Verbindung.",
  },
  {
    title: "Laufender Dev-Server",
    body: "Auf dem Rechner muss npm run dev laufen — der Link zeigt auf den Metro-Server, nicht auf einen öffentlichen Host.",
  },
] as const;

function TryIt() {
  const hasDownloads = Boolean(downloads.androidApk || downloads.iosTestflight);

  return (
    <section id="testen" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <SectionHeading
          eyebrow="Ausprobieren"
          title="Mit Expo Go auf dein Handy holen"
          lead="Scanne den Code mit der Kamera deines Handys. Er öffnet die aktuelle Entwicklungsversion direkt in Expo Go."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[auto_1fr]">
          <div className="flex flex-col items-center gap-5 rounded-2xl border border-line bg-surface p-8 text-center">
            <QrCode
              value={expoGo.url}
              label={`QR-Code zum Öffnen von ${siteConfig.name} in Expo Go`}
              className="size-44 [&>svg]:size-full"
            />
            <div>
              <p className="text-sm font-semibold">Mit der Kamera scannen</p>
              <code className="mt-1.5 block text-xs break-all text-muted">
                {expoGo.url}
              </code>
            </div>
            <a
              href={expoGo.url}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              In Expo Go öffnen
              <ArrowRightIcon className="size-4" />
            </a>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-8">
            <h3 className="font-display text-xl font-semibold">
              Das brauchst du dafür
            </h3>

            <ul className="mt-5 space-y-4">
              {requirements.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-forest-soft text-forest">
                    <CheckIcon className="size-3" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-7 rounded-xl border border-amber/25 bg-amber/10 p-5">
              <p className="text-sm font-semibold text-amber">
                Entwicklungslink, keine Veröffentlichung
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Diese Adresse funktioniert nur im lokalen Netz. Für Tests
                außerhalb braucht es einen Development Build oder eine
                Store-Version — beides ist im Projekt vorbereitet.
              </p>
            </div>

            {hasDownloads ? (
              <div className="mt-5 flex flex-wrap gap-3">
                {downloads.androidApk ? (
                  <a
                    href={downloads.androidApk}
                    className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-forest hover:text-forest"
                  >
                    APK für Android
                  </a>
                ) : null}
                {downloads.iosTestflight ? (
                  <a
                    href={downloads.iosTestflight}
                    className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-forest hover:text-forest"
                  >
                    TestFlight für iOS
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- Tech */

const architecture = [
  { label: "Expo App", note: "iOS & Android" },
  { label: "Cloudflare", note: "DNS, WAF, TLS" },
  { label: "Nginx", note: "Reverse Proxy" },
  { label: "Fastify API", note: "REST unter /v1" },
  { label: "PostgreSQL", note: "via Prisma, nur intern" },
] as const;

function Tech() {
  return (
    <section
      id="technik"
      className="scroll-mt-16 border-b border-line bg-surface"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <SectionHeading
          eyebrow="Technik"
          title="Selbst gehostet, von der Kamera bis zur Datenbank"
          lead="Kein Backend-as-a-Service. Die App spricht mit einer eigenen Fastify-API, die hinter Cloudflare und Nginx auf einem eigenen Server läuft."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div className="rounded-2xl border border-line bg-paper p-7">
            <p className="text-xs font-semibold tracking-[0.18em] text-muted uppercase">
              Datenweg
            </p>
            <ol className="mt-5">
              {architecture.map((node, index) => (
                <li key={node.label}>
                  <div className="flex items-baseline justify-between gap-4 rounded-xl border border-line bg-surface px-4 py-3">
                    <span className="text-sm font-semibold">{node.label}</span>
                    <span className="text-right text-xs text-muted">
                      {node.note}
                    </span>
                  </div>
                  {index < architecture.length - 1 ? (
                    <div
                      aria-hidden="true"
                      className="mx-auto h-4 w-px bg-line"
                    />
                  ) : null}
                </li>
              ))}
            </ol>
            <p className="mt-5 text-xs leading-relaxed text-muted">
              Metadaten kommen aus Google Books und Open Library — abgefragt
              ausschließlich serverseitig, damit keine API-Schlüssel im
              App-Bundle landen.
            </p>
          </div>

          <div className="space-y-8">
            {techStack.map((group) => (
              <div key={group.group}>
                <h3 className="font-display text-lg font-semibold">
                  {group.group}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-medium text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Privacy */

function Privacy() {
  return (
    <section id="datenschutz" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <SectionHeading
          eyebrow="Datenschutz"
          title="Deine Bücher gehören dir"
          lead="Eine Bibliothek verrät viel über einen Menschen. Deshalb bleibt sie auf eigener Infrastruktur und verlässt sie nur, wenn es technisch nötig ist."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {privacyPoints.map((point) => (
            <article
              key={point.title}
              className="rounded-2xl border border-line bg-surface p-7"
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
