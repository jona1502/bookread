import type { Content } from "@/content/de";
import { ChevronDownIcon } from "@/components/icons";

/**
 * Aufklappbare Fragen über `details`/`summary` — das braucht kein JavaScript
 * und bleibt auch dann bedienbar, wenn das Bundle nicht lädt.
 */
export function Faq({ c }: { c: Content }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
      {c.faq.items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-6 text-base font-semibold marker:content-none hover:bg-paper/60">
            {item.question}
            <ChevronDownIcon className="size-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <p className="px-6 pb-6 text-sm leading-relaxed text-muted">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
