import { validIsbn13 } from './isbn';

export type MetadataBook = {
  isbn13: string;
  isbn10?: string | null;
  title: string;
  authors: string[];
  publisher?: string | null;
  publishedDate?: string | null;
  language?: string | null;
  description?: string | null;
  coverUrl?: string | null;
  source: 'google_books' | 'open_library';
};

function googleBook(info: any): MetadataBook | null {
  const isbn13 = info?.industryIdentifiers?.find((item: any) => item.type === 'ISBN_13')?.identifier?.replace(/\D/g, '');
  if (!info?.title || !isbn13 || !validIsbn13(isbn13)) return null;
  return {
    isbn13,
    isbn10: info.industryIdentifiers?.find((item: any) => item.type === 'ISBN_10')?.identifier ?? null,
    title: info.title,
    authors: info.authors ?? [],
    publisher: info.publisher ?? null,
    publishedDate: info.publishedDate ?? null,
    language: info.language ?? null,
    description: info.description ?? null,
    coverUrl: (info.imageLinks?.large || info.imageLinks?.medium || info.imageLinks?.thumbnail || null)?.replace('http:', 'https:'),
    source: 'google_books',
  };
}

async function googleSearch(query: string, maxResults: number): Promise<MetadataBook[]> {
  const url = new URL('https://www.googleapis.com/books/v1/volumes');
  url.searchParams.set('q', query);
  url.searchParams.set('maxResults', String(maxResults));
  if (process.env.GOOGLE_BOOKS_API_KEY) url.searchParams.set('key', process.env.GOOGLE_BOOKS_API_KEY);
  const response = await fetch(url, { signal: AbortSignal.timeout(6000) });
  if (!response.ok) throw new ProviderError('google_books', response.status);
  const result = await response.json() as any;
  return (result?.items ?? []).map((item: any) => googleBook(item.volumeInfo)).filter(Boolean);
}

async function openLibraryByIsbn(isbn13: string): Promise<MetadataBook | null> {
  const response = await fetch(`https://openlibrary.org/api/books?bibkeys=ISBN:${isbn13}&jscmd=data&format=json`, {
    headers: { 'User-Agent': 'Bookstate/1.0 (privacy@muhrindustries.com)' },
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new ProviderError('open_library', response.status);
  const info = (await response.json() as any)[`ISBN:${isbn13}`];
  if (!info?.title) return null;
  return {
    isbn13,
    title: info.title,
    authors: info.authors?.map((author: any) => author.name) ?? [],
    publisher: info.publishers?.[0]?.name ?? null,
    publishedDate: info.publish_date ?? null,
    description: null,
    coverUrl: info.cover?.large || info.cover?.medium || null,
    language: null,
    source: 'open_library',
  };
}

export class ProviderError extends Error {
  constructor(public provider: string, public status?: number) { super(`${provider} request failed${status ? ` with status ${status}` : ''}`); }
}

export type MetadataLookup =
  | { status: 'found'; book: MetadataBook }
  | { status: 'not_found' }
  | { status: 'error' };

type Warn = { warn: (obj: object, msg: string) => void };

/** Distinguishes a genuine "not found" from provider failures so callers do not cache failures. */
export async function lookupMetadataByIsbn(isbn13: string, logger?: Warn): Promise<MetadataLookup> {
  let failed = false;
  try {
    const google = await googleSearch(`isbn:${isbn13}`, 1);
    if (google[0]) return { status: 'found', book: google[0] };
  } catch (error) {
    failed = true;
    logger?.warn({ err: error, provider: 'google_books', status: (error as ProviderError).status }, 'Google Books lookup failed; falling back to Open Library');
  }
  try {
    const book = await openLibraryByIsbn(isbn13);
    if (book) return { status: 'found', book };
  } catch (error) {
    failed = true;
    logger?.warn({ err: error, provider: 'open_library', status: (error as ProviderError).status }, 'Open Library lookup failed');
  }
  return failed ? { status: 'error' } : { status: 'not_found' };
}

export const FOUND_TTL_MS = 30 * 86400000;
export const NOT_FOUND_TTL_MS = 24 * 3600000;

export function cacheTtlMs(payload: unknown): number {
  return (payload as { found?: boolean } | null)?.found ? FOUND_TTL_MS : NOT_FOUND_TTL_MS;
}
