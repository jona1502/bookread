import type { Content } from "@/content/de";
import { CheckIcon, SearchIcon } from "@/components/icons";

/**
 * Kleine UI-Ausschnitte als reines CSS statt Screenshots. Sie zeigen echte
 * Zustände der App und bleiben bei einer Textänderung automatisch korrekt.
 */

type VisualProps = { c: Content };

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-paper p-5 sm:p-7">
      {children}
    </div>
  );
}

const barWidths = [3, 1, 2, 1, 1, 3, 2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2];

/** Scanrahmen mit erkanntem Barcode. */
export function ScanVisual({ c }: VisualProps) {
  return (
    <Frame>
      <div className="rounded-xl bg-ink p-8">
        <div className="mx-auto flex h-28 w-full max-w-64 items-center justify-center gap-[3px] rounded-lg border-2 border-white/90 bg-white/5 px-4">
          {barWidths.map((width, index) => (
            <span
              key={index}
              style={{ width: `${width * 2}px` }}
              className="h-14 rounded-[1px] bg-white"
            />
          ))}
        </div>
        <div className="mt-5 flex items-center justify-center gap-2 rounded-full bg-forest px-4 py-2 text-center text-xs font-semibold text-white">
          <CheckIcon className="size-3.5 shrink-0" />
          {c.visuals.scanDetected}
        </div>
      </div>
    </Frame>
  );
}

/** Vorschlagsliste nach einer Fotoerkennung. */
export function RecognizeVisual({ c }: VisualProps) {
  const candidates = [
    { title: c.phone.books[0].title, author: c.phone.books[0].author },
    { title: c.visuals.fields[0].value, author: c.phone.books[0].author },
    { title: c.phone.books[2].title, author: c.phone.books[2].author },
  ];

  return (
    <Frame>
      <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
        {c.visuals.whichBook}
      </p>
      <ul className="mt-4 space-y-2">
        {candidates.map((candidate, index) => (
          <li
            key={`${candidate.title}-${index}`}
            className={`flex items-center gap-3 rounded-xl border bg-surface p-3 ${
              index === 0 ? "border-forest" : "border-line"
            }`}
          >
            <span className="h-14 w-9 shrink-0 rounded-[3px] bg-gradient-to-b from-[#3D5A45] to-[#223529]" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold">
                {candidate.title}
              </span>
              <span className="block truncate text-xs text-muted">
                {candidate.author}
              </span>
            </span>
            <span
              className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                index === 0
                  ? "bg-forest-soft text-forest"
                  : "bg-line/60 text-muted"
              }`}
            >
              {index === 0 ? c.visuals.veryLikely : c.visuals.possible}
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

/** Filterleiste, Suche und eine Notiz. */
export function OrganizeVisual({ c }: VisualProps) {
  return (
    <Frame>
      <div className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3.5 py-2.5">
        <SearchIcon className="size-4 shrink-0 text-muted" />
        <span className="text-sm text-muted">{c.visuals.searchTerm}</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {c.visuals.filters.map((filter, index) => (
          <span
            key={filter}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
              index === 2
                ? "border-forest bg-forest text-white"
                : "border-line bg-surface text-ink"
            }`}
          >
            {filter}
          </span>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-line bg-surface p-4">
        <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
          {c.visuals.noteLabel}
        </p>
        <p className="mt-2 text-sm leading-relaxed">{c.visuals.noteText}</p>
      </div>
    </Frame>
  );
}

/** Zuordnung passend zu den Icon-Schlüsseln in den Inhaltsdateien. */
export const featureVisuals = {
  barcode: ScanVisual,
  sparkle: RecognizeVisual,
  bookmark: OrganizeVisual,
} as const;
