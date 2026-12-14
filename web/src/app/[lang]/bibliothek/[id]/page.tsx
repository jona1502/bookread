import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookForm, DeleteBook } from "@/components/library/book-form";
import { LibraryShell } from "@/components/library/library-shell";
import { BookCover, Message, StatusBadge } from "@/components/library/ui";
import { libraryText } from "@/content/library";
import { ApiError, apiFetch } from "@/lib/server/api";
import { requireUser } from "@/lib/server/session";
import type { LibraryBook } from "@/lib/shared/types";
import { localePath } from "@/lib/site-config";
import { hasLocale } from "../../dictionaries";

export const dynamic = "force-dynamic";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function loadBook(id: string): Promise<LibraryBook> {
  if (!UUID_RE.test(id)) notFound();
  try {
    return await apiFetch<LibraryBook>(`/v1/books/${id}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/bibliothek/[id]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { title: libraryText[lang].title, robots: { index: false } };
}

export default async function BookPage({
  params,
  searchParams,
}: PageProps<"/[lang]/bibliothek/[id]">) {
  const { lang, id } = await params;
  if (!hasLocale(lang)) notFound();
  await requireUser(lang);
  const t = libraryText[lang];
  const book = await loadBook(id);
  const sp = await searchParams;
  const notice = Array.isArray(sp.notice) ? sp.notice[0] : sp.notice;
  const noticeText =
    notice === "added"
      ? t.detail.added
      : notice === "exists"
        ? t.detail.exists
        : undefined;

  return (
    <LibraryShell
      lang={lang}
      title={book.title}
      actions={
        <Link
          href={localePath(lang, "/bibliothek")}
          className="text-sm font-medium text-forest underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          {t.back}
        </Link>
      }
    >
      {noticeText && (
        <div className="mb-6">
          <Message kind="ok">{noticeText}</Message>
        </div>
      )}
      <div className="grid gap-8 md:grid-cols-[14rem_1fr]">
        <aside className="space-y-3">
          <BookCover
            url={book.coverUrl}
            title={book.title}
            t={t}
            className="aspect-[2/3] w-40 rounded-xl md:w-full"
          />
          <StatusBadge status={book.status} t={t} />
          <p className="text-sm text-muted">
            {t.isbn} {book.isbn13}
          </p>
        </aside>
        <section aria-labelledby="edit-title" className="space-y-10">
          <div>
            <h2 id="edit-title" className="mb-5 font-display text-xl font-semibold">
              {t.detail.editTitle}
            </h2>
            <BookForm mode="edit" lang={lang} t={t} book={book} id={book.id} />
          </div>
          <DeleteBook id={book.id} lang={lang} t={t} />
        </section>
      </div>
    </LibraryShell>
  );
}
