"use client";

import { useState } from "react";
import type { Content } from "@/content/de";
import { CheckIcon } from "@/components/icons";
import { formatPrice, waitlistHref, type Locale } from "@/lib/site-config";

type Period = "monthly" | "yearly";
type Plan = Content["pricing"]["plans"][number];

export function Pricing({ c, lang }: { c: Content; lang: Locale }) {
  const [period, setPeriod] = useState<Period>("yearly");
  const t = c.pricing;

  return (
    <div>
      <div className="flex justify-center">
        <div
          role="radiogroup"
          aria-label={t.periodLabel}
          className="inline-flex items-center gap-1 rounded-full border border-line bg-surface p-1"
        >
          {(
            [
              { value: "monthly", label: t.monthly },
              { value: "yearly", label: t.yearly },
            ] as const
          ).map((option) => {
            const active = period === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setPeriod(option.value)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  active ? "bg-forest text-white" : "text-muted hover:text-ink"
                }`}
              >
                {option.label}
                {option.value === "yearly" ? (
                  <span
                    className={`ml-2 rounded-full px-2 py-0.5 text-[11px] ${
                      active ? "bg-white/20" : "bg-forest-soft text-forest"
                    }`}
                  >
                    {t.saveBadge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid items-start gap-5 lg:grid-cols-3">
        {t.plans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            period={period}
            c={c}
            lang={lang}
          />
        ))}
      </div>

      <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-muted">
        {t.note}
      </p>
    </div>
  );
}

function PlanCard({
  plan,
  period,
  c,
  lang,
}: {
  plan: Plan;
  period: Period;
  c: Content;
  lang: Locale;
}) {
  const t = c.pricing;
  const free = plan.monthly === 0;
  const amount = period === "yearly" ? plan.yearly : plan.monthly;

  return (
    <article
      className={`relative rounded-2xl border p-7 ${
        plan.featured
          ? "border-forest bg-surface shadow-[0_24px_50px_-32px_rgba(36,107,74,0.6)] lg:-mt-3 lg:pb-10"
          : "border-line bg-surface"
      }`}
    >
      {plan.featured ? (
        <span className="absolute -top-3 left-7 rounded-full bg-forest px-3 py-1 text-[11px] font-semibold text-white">
          {t.popular}
        </span>
      ) : null}

      <h3 className="font-display text-2xl font-semibold">{plan.name}</h3>
      <p className="mt-1.5 min-h-10 text-sm leading-relaxed text-muted">
        {plan.pitch}
      </p>

      <p className="mt-6 flex items-baseline gap-1.5">
        <span className="font-display text-4xl font-semibold">
          {formatPrice(amount, lang)}
        </span>
        {!free ? (
          <span className="text-sm text-muted">
            / {period === "yearly" ? t.perYear : t.perMonth}
          </span>
        ) : null}
      </p>
      <p className="mt-1 text-xs text-muted">
        {free
          ? t.freeNote
          : period === "yearly"
            ? t.yearlyNote.replace(
                "{value}",
                formatPrice(plan.yearly / 12, lang),
              )
            : t.monthlyNote}
      </p>

      <a
        href={waitlistHref(`${t.waitlistSubject} — ${plan.name}`)}
        className={`mt-6 block rounded-full px-5 py-3 text-center text-sm font-semibold transition-opacity hover:opacity-90 ${
          plan.featured
            ? "bg-forest text-white"
            : "border border-line text-ink hover:border-forest hover:text-forest"
        }`}
      >
        {plan.cta}
      </a>

      <ul className="mt-7 space-y-3 border-t border-line pt-6">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-2.5 text-sm">
            <CheckIcon className="mt-0.5 size-4 shrink-0 text-forest" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
