import type { Content } from "@/content/de";
import { BarcodeIcon, BookmarkIcon, SearchIcon } from "@/components/icons";

/**
 * Nachbau der Bibliotheksansicht in den Maßen des iPhone 17 (402 × 874
 * logische Punkte). Die Liste ist wirklich rollbar — die Maße und die Anzahl
 * der Bücher sind so gewählt, dass unten sichtbar etwas abgeschnitten ist.
 */

/** Rückenfarben, der Reihe nach durchlaufen. */
const spineTones = [
  "from-[#3D5A45] to-[#223529]",
  "from-[#9A6700] to-[#5E3F0B]",
  "from-[#7C5A4A] to-[#43302A]",
  "from-[#2F4858] to-[#1B2C36]",
  "from-[#6B4A63] to-[#3A2836]",
  "from-[#8A4A3C] to-[#4E2820]",
];

const statusStyles: Record<string, string> = {
  reading: "bg-forest text-white",
  read: "bg-forest-soft text-forest",
  unread: "bg-line text-muted",
  paused: "bg-amber/15 text-amber",
};

export function PhoneMockup({ c }: { c: Content }) {
  const p = c.phone;
  const statusLabels = p.statusLabels as Record<string, string>;

  return (
    <div className="mx-auto flex flex-col items-center">
      <div className="phone-shell">
        <div className="phone-device rounded-[3.4rem] border border-white/12 bg-[#1a1c1a] shadow-[0_60px_110px_-40px_rgba(0,0,0,0.85)]">
          <div className="phone-screen relative overflow-hidden rounded-[2.8rem] bg-paper">
            {/* Rollbereich */}
            <div
              role="region"
              tabIndex={0}
              aria-label={p.library}
              className="no-scrollbar absolute inset-0 overflow-y-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-forest"
            >
              <header className="sticky top-0 z-20 border-b border-line bg-paper/92 backdrop-blur-md">
                <StatusBar />

                <div className="px-5 pb-3">
                  <h3 className="font-display text-[30px] leading-none font-semibold">
                    {p.library}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-muted">
                    {p.booksCount}
                  </p>

                  <div className="mt-3.5 flex items-center gap-2 rounded-xl border border-line bg-surface px-3.5 py-2.5">
                    <SearchIcon className="size-4 shrink-0 text-muted" />
                    <span className="truncate text-[14px] text-muted">
                      {p.search}
                    </span>
                  </div>

                  <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
                    {p.filters.map((filter, index) => (
                      <span
                        key={filter}
                        className={`shrink-0 rounded-full border px-3 py-1.5 text-[12px] font-semibold ${
                          index === 0
                            ? "border-forest bg-forest text-white"
                            : "border-line bg-surface text-ink"
                        }`}
                      >
                        {filter}
                      </span>
                    ))}
                  </div>
                </div>
              </header>

              <ul className="space-y-2.5 px-5 pt-3.5 pb-28">
                {p.books.map((book, index) => (
                  <li
                    key={book.title}
                    className="flex gap-3.5 rounded-2xl border border-line bg-surface p-3"
                  >
                    <div
                      className={`flex h-[68px] w-[46px] shrink-0 items-end rounded-[4px] bg-gradient-to-b p-1.5 ${
                        spineTones[index % spineTones.length]
                      }`}
                    >
                      <span className="text-[8px] leading-tight font-semibold text-white/85">
                        {book.author.split(" ").at(-1)}
                      </span>
                    </div>
                    <div className="flex min-w-0 flex-col justify-center gap-1">
                      <p className="truncate text-[15px] leading-tight font-semibold text-ink">
                        {book.title}
                      </p>
                      <p className="truncate text-[13px] text-muted">
                        {book.author}
                      </p>
                      <span
                        className={`mt-0.5 w-fit rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          statusStyles[book.status]
                        }`}
                      >
                        {statusLabels[book.status]}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dynamic Island, liegt über dem Rollbereich */}
            <div className="pointer-events-none absolute top-[11px] left-1/2 z-30 h-[37px] w-[125px] -translate-x-1/2 rounded-full bg-black" />

            {/* Tableiste, bleibt stehen */}
            <div className="absolute inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 px-8 pt-2.5 pb-2 backdrop-blur-md">
              <div className="flex items-start justify-between">
                <TabItem label={p.tabs[0]} active>
                  <BookmarkIcon className="size-[22px]" />
                </TabItem>
                <TabItem label={p.tabs[1]}>
                  <BarcodeIcon className="size-[22px]" />
                </TabItem>
                <TabItem label={p.tabs[2]}>
                  <GearIcon />
                </TabItem>
              </div>
              <div className="mx-auto mt-2 h-[5px] w-[140px] rounded-full bg-ink/85" />
            </div>
          </div>
        </div>
      </div>

      <p className="mt-5 text-xs text-paper/45">{p.scrollHint}</p>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="flex h-[54px] items-end justify-between px-8 pb-2">
      <span className="text-[15px] font-semibold text-ink">9:41</span>
      <span className="flex items-center gap-1.5 text-ink">
        <SignalIcon />
        <WifiIcon />
        <BatteryIcon />
      </span>
    </div>
  );
}

function SignalIcon() {
  return (
    <svg width="17" height="11" viewBox="0 0 17 11" aria-hidden="true">
      {[0, 1, 2, 3].map((bar) => (
        <rect
          key={bar}
          x={bar * 4.5}
          y={8 - bar * 2.4}
          width="3"
          height={3 + bar * 2.4}
          rx="1"
          fill="currentColor"
          opacity={bar === 3 ? 0.35 : 1}
        />
      ))}
    </svg>
  );
}

function WifiIcon() {
  return (
    <svg width="16" height="11" viewBox="0 0 16 12" aria-hidden="true">
      <path
        d="M8 10.6 6.1 8.4a2.9 2.9 0 0 1 3.8 0L8 10.6Z"
        fill="currentColor"
      />
      <path
        d="M3.6 5.6a6.6 6.6 0 0 1 8.8 0M1 2.9a10.3 10.3 0 0 1 14 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function BatteryIcon() {
  return (
    <svg width="26" height="12" viewBox="0 0 26 12" aria-hidden="true">
      <rect
        x="0.6"
        y="0.6"
        width="22"
        height="10.8"
        rx="3.2"
        stroke="currentColor"
        strokeOpacity="0.4"
        fill="none"
      />
      <rect x="2.4" y="2.4" width="14" height="7.2" rx="2" fill="currentColor" />
      <path
        d="M24.2 4.2v3.6a2 2 0 0 0 0-3.6Z"
        fill="currentColor"
        opacity="0.4"
      />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-[22px]"
    >
      <circle cx="12" cy="12" r="3.2" />
      <path d="M19.4 14a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1v.2a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-2.8-1.1l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.5 13h-.2a2 2 0 0 1 0-4h.1a1.6 1.6 0 0 0 1.1-2.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1A1.6 1.6 0 0 0 10.2 2v-.2a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.7h.2a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1.1Z" />
    </svg>
  );
}

function TabItem({
  children,
  label,
  active = false,
}: {
  children: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center gap-1 ${active ? "text-forest" : "text-muted"}`}
    >
      {children}
      <span className="text-[10px] font-semibold">{label}</span>
    </div>
  );
}
