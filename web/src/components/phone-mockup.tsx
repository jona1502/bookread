import { BarcodeIcon, BookmarkIcon, SearchIcon } from "@/components/icons";

/** Beispielbücher für die Vorschau — bewusst gemeinfreie Titel. */
const books = [
  {
    title: "Die Verwandlung",
    author: "Franz Kafka",
    status: "Lese ich",
    tone: "reading",
    spine: "from-[#3D5A45] to-[#223529]",
  },
  {
    title: "Der Steppenwolf",
    author: "Hermann Hesse",
    status: "Gelesen",
    tone: "read",
    spine: "from-[#9A6700] to-[#5E3F0B]",
  },
  {
    title: "Faust. Eine Tragödie",
    author: "J. W. von Goethe",
    status: "Ungelesen",
    tone: "unread",
    spine: "from-[#7C5A4A] to-[#43302A]",
  },
] as const;

const statusStyles: Record<string, string> = {
  reading: "bg-forest text-white",
  read: "bg-forest-soft text-forest",
  unread: "bg-line text-muted",
};

const filters = ["Alle", "Ungelesen", "Lese ich", "Gelesen"] as const;

export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[310px]">
      {/* Gehäuse */}
      <div className="relative rounded-[2.75rem] border border-line/80 bg-ink p-[10px] shadow-[0_40px_80px_-30px_rgba(23,33,27,0.55)]">
        <div className="relative overflow-hidden rounded-[2.15rem] bg-paper">
          {/* Dynamic Island */}
          <div className="absolute left-1/2 top-2.5 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-ink" />

          {/* Statusleiste */}
          <div className="flex items-center justify-between px-6 pb-1 pt-3.5 text-[10px] font-semibold text-ink">
            <span>9:41</span>
            <span className="tracking-tight">▮▮▮ ▲ ▰</span>
          </div>

          {/* Kopfbereich */}
          <div className="px-4 pt-3">
            <h3 className="font-display text-2xl leading-none font-semibold">
              Bibliothek
            </h3>
            <p className="mt-1 text-[11px] text-muted">128 Bücher</p>

            <div className="mt-3 flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2">
              <SearchIcon className="size-3.5 shrink-0 text-muted" />
              <span className="truncate text-[11px] text-muted">
                Titel, Autor oder ISBN suchen
              </span>
            </div>

            <div className="mt-2.5 flex gap-1.5 overflow-hidden">
              {filters.map((filter, index) => (
                <span
                  key={filter}
                  className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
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

          {/* Buchliste */}
          <div className="mt-3 space-y-2 px-4 pb-3">
            {books.map((book) => (
              <div
                key={book.title}
                className="flex gap-3 rounded-xl border border-line bg-surface p-2.5"
              >
                <div
                  className={`flex h-[58px] w-10 shrink-0 items-end rounded-[4px] bg-gradient-to-b ${book.spine} p-1`}
                >
                  <span className="text-[7px] leading-tight font-semibold text-white/85">
                    {book.author.split(" ").at(-1)}
                  </span>
                </div>
                <div className="flex min-w-0 flex-col justify-center gap-1">
                  <p className="truncate text-[12px] leading-tight font-semibold text-ink">
                    {book.title}
                  </p>
                  <p className="truncate text-[10px] text-muted">
                    {book.author}
                  </p>
                  <span
                    className={`w-fit rounded-full px-2 py-0.5 text-[9px] font-semibold ${statusStyles[book.tone]}`}
                  >
                    {book.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Tableiste */}
          <div className="flex items-center justify-around border-t border-line bg-surface px-4 pt-2.5 pb-5">
            <TabItem label="Bibliothek" active>
              <BookmarkIcon className="size-[18px]" />
            </TabItem>
            <TabItem label="Scannen">
              <BarcodeIcon className="size-[18px]" />
            </TabItem>
            <TabItem label="Einstellungen">
              <span className="grid size-[18px] place-items-center text-base leading-none">
                ⚙
              </span>
            </TabItem>
          </div>
        </div>
      </div>
    </div>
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
      <span className="text-[9px] font-semibold">{label}</span>
    </div>
  );
}
