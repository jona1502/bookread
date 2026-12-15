import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LibraryShell } from "@/components/library/library-shell";
import {
  BookCover,
  inputClass,
  primaryButton,
  secondaryButton,
  StatusBadge,
} from "@/components/library/ui";
import { fmt, libraryText } from "@/content/library";
import { apiFetch } from "@/lib/server/api";
import { requireUser } from "@/lib/server/session";
import { normalizeIsbn } from "@/lib/shared/isbn";
import type { LibraryBook, ReadingStatus } from "@/lib/shared/types";
import { localePath } from "@/lib/site-config";
import { hasLocale } from "../dictionaries";

export const dynamic = "force-dynamic";

const STATUSES: ReadingStatus[] = ["unread", "reading", "read", "paused"];
const SORTS = ["newest", "title", "author"] as const;
type Sort = (typeof SORTS)[number];

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/bibliothek">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { title: libraryText[lang].title, robots: { index: false } };
}

function first(v: string | string[] | undefined) {
  return (Array.isArray(v) ? v[0] : v) ?? "";
}

export default async function LibraryPage({
  params,
  searchParams,
}: PageProps<"/[lang]/bibliothek">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  await requireUser(lang);
  const t = libraryText[lang];
  const sp = await searchParams;

  const q = first(sp.q).trim().slice(0, 200);
  const statusParam = first(sp.status);
  const status = STATUSES.find((s) => s === statusParam);
  const sortParam = first(sp.sort);
  const sort: Sort = SORTS.find((s) => s === sortParam) ?? "newest";

  const all = await apiFetch<LibraryBook[]>("/v1/books");

  const needle = q.toLowerCase();
  const needleIsbn = q.replace(/[\s-]/g, "");
  const normalized = normalizeIsbn(q);
  let books = all.filter((b) => {
    if (status && b.status !== status) return false;
    if (!needle) return true;
    return (
      b.title.toLowerCase().includes(needle) ||
      b.authors.some((a) => a.toLowerCase().includes(needle)) ||
      (needleIsbn.length >= 4 &&
        (b.isbn13.includes(needleIsbn) ||
          (b.isbn10 ?? "").includes(needleIsbn))) ||
      (normalized !== null && b.isbn13 === normalized)
    );
  });
  if (sort === "title") {
    books = [...books].sort((a, b) => a.title.localeCompare(b.title, lang));
  } else if (sort === "author") {
    books = [...books].sort((a, b) =>
      (a.authors[0] ?? "￿").localeCompare(b.authors[0] ?? "￿", lang),
    );
  }

  const filtered = Boolean(q || status);
  const countText = filtered
    ? fmt(t.filteredCount, { n: books.length, total: all.length })
    : all.length === 1
      ? t.count.one
      : fmt(t.count.other, { n: all.length });
  const addHref = localePath(lang, "/bibliothek/neu");

  return (
    <LibraryShell
      lang={lang}
      title={t.title}
      actions={
        <Link href={addHref} className={primaryButton}>
          {t.add}
        </Link>
      }
    >
      {all.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-surface px-6 py-14 text-center">
          <p className="font-display text-xl font-semibold">{t.empty}</p>
          <p className="mt-2 text-muted">{t.emptyHint}</p>
          <Link href={addHref} className={`${primaryButton} mt-6`}>
            {t.add}
          </Link>
        </div>
      ) : (
        <>
          <form
            method="get"
            role="search"
            className="grid gap-3 sm:grid-cols-[1fr_auto_auto_auto]"
          >
            <div>
              <label htmlFor="q" className="sr-only">
                {t.searchLabel}
              </label>
              <input
                id="q"
                name="q"
                type="search"
                defaultValue={q}
                placeholder={t.search}
                className={`${inputClass} mt-0`}
              />
            </div>
            <div>
              <label htmlFor="status" className="sr-only">
                {t.statusLabel}
              </label>
              <select
                id="status"
                name="status"
                defaultValue={status ?? ""}
                className={`${inputClass} mt-0`}
              >
                <option value="">
                  {t.statusLabel}: {t.all}
                </option>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {t.status[s]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="sort" className="sr-only">
                {t.sortLabel}
              </label>
              <select
                id="sort"
                name="sort"
                defaultValue={sort}
                className={`${inputClass} mt-0`}
              >
                {SORTS.map((s) => (
                  <option key={s} value={s}>
                    {t.sortLabel}: {t.sort[s]}
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className={secondaryButton}>
              {t.apply}
            </button>
          </form>

          <p className="mt-5 text-sm text-muted" aria-live="polite">
            {countText}
          </p>

          {books.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-line bg-surface px-6 py-12 text-center">
              <p className="font-display text-lg font-semibold">
                {t.noResults}
              </p>
              <p className="mt-1 text-muted">{t.noResultsHint}</p>
              <Link
                href={localePath(lang, "/bibliothek")}
                className={`${secondaryButton} mt-5`}
              >
                {t.resetFilters}
              </Link>
            </div>
          ) : (
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {books.map((b) => (
                <li key={b.id}>
                  <Link
                    href={localePath(lang, `/bibliothek/${b.id}`)}
                    className="flex h-full gap-4 rounded-2xl border border-line bg-surface p-3 transition-colors hover:border-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                  >
                    <BookCover
                      url={b.coverUrl}
                      title={b.title}
                      t={t}
                      className="h-28 w-20 shrink-0 rounded-lg"
                    />
                    <div className="min-w-0 space-y-1">
                      <h2 className="line-clamp-2 font-semibold leading-snug">
                        {b.title}
                      </h2>
                      <p className="line-clamp-1 text-sm text-muted">
                        {b.authors.join(", ") || t.unknownAuthor}
                      </p>
                      <p className="text-xs text-muted">
                        {t.isbn} {b.isbn13}
                      </p>
                      <StatusBadge status={b.status} t={t} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </LibraryShell>
  );
}
