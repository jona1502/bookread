import type { ReadingStatus } from "@/lib/shared/types";
import type { LibraryText } from "@/content/library";

export const inputClass =
  "mt-1.5 block w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-base text-ink outline-none focus-visible:border-forest focus-visible:ring-2 focus-visible:ring-forest/30 aria-[invalid=true]:border-danger";
export const primaryButton =
  "inline-flex items-center justify-center rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest disabled:opacity-60";
export const secondaryButton =
  "inline-flex items-center justify-center rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-forest-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest disabled:opacity-60";

const badgeTone: Record<ReadingStatus, string> = {
  unread: "bg-line text-ink",
  reading: "bg-forest-soft text-forest",
  read: "bg-forest text-white",
  paused: "bg-amber/15 text-amber",
};

export function StatusBadge({
  status,
  t,
}: {
  status: ReadingStatus;
  t: LibraryText;
}) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeTone[status]}`}
    >
      {t.status[status]}
    </span>
  );
}

/** Externe Cover-URLs (Google/Open Library): bewusst ein einfaches <img>. */
export function BookCover({
  url,
  title,
  t,
  className = "",
}: {
  url?: string | null;
  title: string;
  t: LibraryText;
  className?: string;
}) {
  if (url && url.startsWith("https://")) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={url}
        alt={t.coverAlt.replace("{title}", title)}
        loading="lazy"
        referrerPolicy="no-referrer"
        className={`bg-forest-soft object-cover ${className}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={t.noCover}
      className={`flex items-center justify-center bg-forest-soft p-2 text-center text-xs text-muted ${className}`}
    >
      {t.noCover}
    </div>
  );
}

export function Message({
  kind,
  children,
}: {
  kind: "error" | "ok";
  children: React.ReactNode;
}) {
  return kind === "error" ? (
    <p
      role="alert"
      className="rounded-xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger"
    >
      {children}
    </p>
  ) : (
    <p role="status" className="rounded-xl bg-forest-soft px-4 py-3 text-sm">
      {children}
    </p>
  );
}
