"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ApiError, apiFetch } from "@/lib/server/api";
import { clearSessionCookie, requireUser } from "@/lib/server/session";
import { field } from "@/lib/server/auth-helpers";
import { isValidIsbn13, normalizeIsbn } from "@/lib/shared/isbn";
import type {
  BookDraft,
  BookLookupResult,
  LibraryBook,
  ReadingStatus,
} from "@/lib/shared/types";
import { libraryText } from "@/content/library";
import { defaultLocale, type Locale } from "@/lib/site-config";
import { hasLocale } from "../dictionaries";

export type BookFormState =
  | {
      error?: string;
      fieldErrors?: { title?: string };
      values?: Record<string, string>;
      saved?: boolean;
    }
  | undefined;

export type LookupState =
  | {
      error?: string;
      isbn?: string;
      isbnError?: string;
      draft?: BookDraft;
      found?: boolean;
      manual?: boolean;
    }
  | undefined;

const STATUSES: ReadingStatus[] = ["unread", "reading", "read", "paused"];
const SOURCES = ["google_books", "open_library", "manual"] as const;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function getLang(formData: FormData): Locale {
  const raw = field(formData, "lang");
  return hasLocale(raw) ? raw : defaultLocale;
}

/** Übersetzt API-Fehler; 401 leitet zur Anmeldung, Unbekanntes wird weitergeworfen. */
async function failure(lang: Locale, error: unknown): Promise<string> {
  if (!(error instanceof ApiError)) throw error;
  if (error.status === 401) {
    await clearSessionCookie();
    redirect(`/${lang}/anmelden?next=${encodeURIComponent(`/${lang}/bibliothek`)}`);
  }
  const errors: Record<string, string> = libraryText[lang].errors;
  return errors[error.code] ?? errors.GENERIC;
}

function nullable(formData: FormData, key: string): string | null {
  const v = field(formData, key).trim();
  return v === "" ? null : v;
}

function parseBook(formData: FormData, lang: Locale) {
  const t = libraryText[lang];
  const values: Record<string, string> = {};
  for (const key of [
    "title",
    "authors",
    "publisher",
    "publishedDate",
    "language",
    "description",
    "status",
    "notes",
  ]) {
    values[key] = field(formData, key);
  }

  const title = values.title.trim();
  const fieldErrors: { title?: string } = {};
  if (!title || title.length > 500) fieldErrors.title = t.errors.missingTitle;

  const isbn13 = field(formData, "isbn13");
  const statusRaw = values.status as ReadingStatus;
  const sourceRaw = field(formData, "source");
  const coverRaw = field(formData, "coverUrl");

  const body = {
    isbn13,
    isbn10: nullable(formData, "isbn10"),
    title,
    authors: values.authors
      .split(/[,;\n]/)
      .map((a) => a.trim())
      .filter(Boolean),
    publisher: nullable(formData, "publisher"),
    publishedDate: nullable(formData, "publishedDate"),
    language: nullable(formData, "language"),
    description: nullable(formData, "description"),
    coverUrl: coverRaw.startsWith("https://") ? coverRaw : null,
    source: (SOURCES as readonly string[]).includes(sourceRaw)
      ? sourceRaw
      : "manual",
    status: STATUSES.includes(statusRaw) ? statusRaw : "unread",
    notes: values.notes,
  };
  return { body, values, fieldErrors };
}

export async function lookupIsbn(
  _prev: LookupState,
  formData: FormData,
): Promise<LookupState> {
  const lang = getLang(formData);
  await requireUser(lang);
  const t = libraryText[lang];
  const isbn = field(formData, "isbn").trim();
  const isbn13 = normalizeIsbn(isbn);
  if (!isbn) return { isbn, isbnError: t.errors.isbnRequired };
  if (!isbn13) return { isbn, isbnError: t.errors.INVALID_ISBN };

  let existingId: string | undefined;
  let result: BookLookupResult | undefined;
  try {
    const existing = await apiFetch<LibraryBook | null>(
      `/v1/books/by-isbn/${isbn13}`,
    );
    if (existing) existingId = existing.id;
    else if (field(formData, "manual") !== "1") {
      result = await apiFetch<BookLookupResult>("/v1/books/lookup", {
        method: "POST",
        body: { isbn13 },
      });
    }
  } catch (error) {
    return { isbn, error: await failure(lang, error) };
  }
  if (existingId) redirect(`/${lang}/bibliothek/${existingId}?notice=exists`);

  const draft: BookDraft = result?.found
    ? { ...result.book, isbn13 }
    : { isbn13, title: "", authors: [], source: "manual" };
  return {
    isbn,
    draft,
    found: result?.found ?? false,
    manual: field(formData, "manual") === "1",
  };
}

export async function createBook(
  _prev: BookFormState,
  formData: FormData,
): Promise<BookFormState> {
  const lang = getLang(formData);
  await requireUser(lang);
  const { body, values, fieldErrors } = parseBook(formData, lang);
  if (!isValidIsbn13(body.isbn13)) {
    return { error: libraryText[lang].errors.INVALID_ISBN, values };
  }
  if (fieldErrors.title) return { fieldErrors, values };

  let id: string;
  try {
    ({ id } = await apiFetch<LibraryBook>("/v1/books", { body }));
  } catch (error) {
    return { error: await failure(lang, error), values };
  }
  revalidatePath(`/${lang}/bibliothek`);
  redirect(`/${lang}/bibliothek/${id}?notice=added`);
}

export async function updateBook(
  _prev: BookFormState,
  formData: FormData,
): Promise<BookFormState> {
  const lang = getLang(formData);
  await requireUser(lang);
  const id = field(formData, "id");
  if (!UUID_RE.test(id)) return { error: libraryText[lang].errors.BOOK_NOT_FOUND };
  const { body, values, fieldErrors } = parseBook(formData, lang);
  if (fieldErrors.title) return { fieldErrors, values };

  try {
    await apiFetch<LibraryBook>(`/v1/books/${id}`, { method: "PATCH", body });
  } catch (error) {
    return { error: await failure(lang, error), values };
  }
  revalidatePath(`/${lang}/bibliothek`);
  revalidatePath(`/${lang}/bibliothek/${id}`);
  return { saved: true, values };
}

export async function deleteBook(
  _prev: BookFormState,
  formData: FormData,
): Promise<BookFormState> {
  const lang = getLang(formData);
  await requireUser(lang);
  const id = field(formData, "id");
  if (!UUID_RE.test(id)) return { error: libraryText[lang].errors.BOOK_NOT_FOUND };
  try {
    await apiFetch(`/v1/books/${id}`, { method: "DELETE" });
  } catch (error) {
    if (!(error instanceof ApiError && error.status === 404)) {
      return { error: await failure(lang, error) };
    }
  }
  revalidatePath(`/${lang}/bibliothek`);
  revalidatePath(`/${lang}/bibliothek/${id}`);
  redirect(`/${lang}/bibliothek`);
}
