import { dnbByIsbn } from './dnb';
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
  source: 'google_books' | 'open_library' | 'dnb';
};

function googleCover(info: any): string | null {
  const link = info?.imageLinks?.large || info?.imageLinks?.medium || info?.imageLinks?.thumbnail;
  return typeof link === 'string' && link ? link.replace(/^http:/i, 'https:') : null;
}

function toGoogleBook(info: any, isbn13: string): MetadataBook {
  return {
    isbn13,
    isbn10: info.industryIdentifiers?.find((item: any) => item.type === 'ISBN_10')?.identifier ?? null,
    title: info.title,
    authors: info.authors ?? [],
    publisher: info.publisher ?? null,
    publishedDate: info.publishedDate ?? null,
    language: info.language ?? null,
    description: info.description ?? null,
    coverUrl: googleCover(info),
    source: 'google_books',
  };
}

function googleBook(info: any): MetadataBook | null {
  const isbn13 = info?.industryIdentifiers?.find((item: any) => item.type === 'ISBN_13')?.identifier?.replace(/\D/g, '');
  if (!info?.title || !isbn13 || !validIsbn13(isbn13)) return null;
  return toGoogleBook(info, isbn13);
}

async function googleVolumes(query: string, maxResults: number, signal?: AbortSignal): Promise<any[]> {
  const url = new URL('https://www.googleapis.com/books/v1/volumes');
  url.searchParams.set('q', query);
  url.searchParams.set('maxResults', String(maxResults));
  url.searchParams.set('fields', 'items(volumeInfo(title,authors,publisher,publishedDate,description,language,industryIdentifiers,imageLinks))');
  if (process.env.GOOGLE_BOOKS_API_KEY) url.searchParams.set('key', process.env.GOOGLE_BOOKS_API_KEY);
  const response = await fetch(url, { signal: withTimeout(signal) });
  if (!response.ok) throw new ProviderError('google_books', response.status);
  const result = await response.json() as any;
  return (result?.items ?? []).map((item: any) => item.volumeInfo).filter(Boolean);
}

export async function googleSearch(query: string, maxResults: number): Promise<MetadataBook[]> {
  return (await googleVolumes(query, maxResults)).map(googleBook).filter(Boolean) as MetadataBook[];
}

function isbn10To13(isbn10: string): string | null {
  const digits = isbn10.replace(/[-\s]/g, '');
  if (!/^\d{9}[\dXx]$/.test(digits)) return null;
  const base = `978${digits.slice(0, 9)}`;
  const sum = [...base].reduce((total, digit, index) => total + Number(digit) * (index % 2 ? 3 : 1), 0);
  return `${base}${(10 - sum % 10) % 10}`;
}

/** Picks the volume that is really the scanned edition; the result always carries the scanned ISBN-13. */
async function googleByIsbn(isbn13: string, signal?: AbortSignal): Promise<MetadataBook | null> {
  for (const info of await googleVolumes(`isbn:${isbn13}`, 10, signal)) {
    const ids: any[] = info.industryIdentifiers ?? [];
    const matches = ids.some((item) => {
      const id = String(item.identifier ?? '').replace(/[-\s]/g, '');
      return (item.type === 'ISBN_13' && id === isbn13) || (item.type === 'ISBN_10' && isbn10To13(id) === isbn13);
    });
    if (!matches || !info.title) continue;
    return { ...toGoogleBook(info, isbn13), isbn10: ids.find((item) => item.type === 'ISBN_10')?.identifier ?? null };
  }
  return null;
}

/** Open Library search returns work-level docs: publisher, date and language come from an arbitrary edition, so only title, authors and the work cover are used. */
async function openLibraryByIsbn(isbn13: string, signal?: AbortSignal): Promise<MetadataBook | null> {
  const url = new URL('https://openlibrary.org/search.json');
  url.searchParams.set('isbn', isbn13);
  url.searchParams.set('fields', 'title,author_name,cover_i,isbn');
  url.searchParams.set('limit', '1');
  const response = await fetch(url, {
    headers: { 'User-Agent': 'Bookread/1.0 (privacy@muhrindustries.com)' },
    signal: withTimeout(signal),
  });
  if (!response.ok) throw new ProviderError('open_library', response.status);
  const doc = ((await response.json() as any)?.docs ?? [])[0];
  if (!doc?.title || !Array.isArray(doc.isbn) || !doc.isbn.includes(isbn13)) return null;
  return {
    isbn13,
    title: doc.title,
    authors: doc.author_name ?? [],
    publisher: null,
    publishedDate: null,
    language: null,
    description: null,
    // Cover-ID URLs are not rate limited, unlike ISBN-keyed cover URLs.
    coverUrl: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg` : null,
    source: 'open_library',
  };
}

const PROVIDER_TIMEOUT_MS = 6000;
export const LOOKUP_DEADLINE_MS = 8000;

function withTimeout(signal?: AbortSignal): AbortSignal {
  const own = AbortSignal.timeout(PROVIDER_TIMEOUT_MS);
  return signal ? AbortSignal.any([signal, own]) : own;
}

export class ProviderError extends Error {
  constructor(public provider: string, public status?: number) { super(`${provider} request failed${status ? ` with status ${status}` : ''}`); }
}

export type MetadataLookup =
  | { status: 'found'; book: MetadataBook; partial?: true }
  | { status: 'not_found' }
  | { status: 'error' };

type Warn = { warn: (obj: object, msg: string) => void };
type Fillable = 'publisher' | 'publishedDate' | 'language' | 'coverUrl' | 'description';

/** Each provider declares what it can supply, so it is only asked when it can fill something still missing. */
const providers: { name: MetadataBook['source']; supplies: readonly Fillable[]; lookup: (isbn13: string, signal?: AbortSignal) => Promise<MetadataBook | null> }[] = [
  { name: 'google_books', supplies: ['publisher', 'publishedDate', 'language', 'coverUrl', 'description'], lookup: googleByIsbn },
  { name: 'open_library', supplies: ['coverUrl'], lookup: openLibraryByIsbn },
  { name: 'dnb', supplies: ['publisher', 'publishedDate', 'language'], lookup: dnbByIsbn },
];
const fillable: readonly Fillable[] = ['publisher', 'publishedDate', 'language', 'coverUrl', 'description'];
const missing = (book: MetadataBook) => fillable.filter((key) => !book[key]);

const text = (value: unknown, max: number): string | null => {
  if (typeof value !== 'string') return null;
  const trimmed = value.replace(/\s+/g, ' ').trim();
  return trimmed ? trimmed.slice(0, max).trim() : null;
};

/** Normalizes a provider result so it always satisfies the create schema in index.ts. */
export function sanitizeBook(book: MetadataBook): MetadataBook | null {
  const title = text(book.title, 500);
  if (!title) return null;
  const authors = (Array.isArray(book.authors) ? book.authors : []).map((a) => text(a, 200)).filter((a): a is string => !!a).slice(0, 30);
  let coverUrl = text(book.coverUrl, 2000)?.replace(/^http:\/\//i, 'https://') ?? null;
  if (coverUrl) { try { if (!/^https:\/\//.test(coverUrl)) coverUrl = null; else new URL(coverUrl); } catch { coverUrl = null; } }
  return {
    isbn13: book.isbn13,
    isbn10: text(book.isbn10, 20),
    title,
    authors,
    publisher: text(book.publisher, 300),
    publishedDate: text(book.publishedDate, 40),
    language: text(book.language, 20),
    description: text(book.description, 20000),
    coverUrl,
    source: book.source,
  };
}

/** Distinguishes a genuine "not found" from provider failures so callers do not cache failures. */
export async function lookupMetadataByIsbn(isbn13: string, logger?: Warn, deadlineMs = LOOKUP_DEADLINE_MS): Promise<MetadataLookup> {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<'deadline'>((resolve) => {
    timer = setTimeout(() => { resolve('deadline'); controller.abort(); }, deadlineMs);
  });
  let failed = false;
  const hits = new Map<MetadataBook['source'], MetadataBook>();

  const run = async (provider: (typeof providers)[number]) => {
    try {
      const result = await Promise.race([provider.lookup(isbn13, controller.signal), deadline]);
      if (result === 'deadline') { failed = true; logger?.warn({ provider: provider.name }, `${provider.name} lookup hit the deadline`); return; }
      const hit = result && sanitizeBook(result);
      if (hit) hits.set(provider.name, hit);
    } catch (error) {
      failed = true;
      logger?.warn({ err: error, provider: provider.name, status: (error as ProviderError).status }, `${provider.name} lookup failed`);
    }
  };
  const primary = () => providers.map((p) => hits.get(p.name)).find(Boolean);

  try {
    await run(providers[0]);
    const first = primary();
    const gaps = first ? missing(first) : [];
    const rest = providers.slice(1).filter((p) => !first || p.supplies.some((key) => gaps.includes(key)));
    if (rest.length && !controller.signal.aborted) await Promise.all(rest.map(run));
  } finally {
    clearTimeout(timer);
  }

  // Precedence google > open_library > dnb: the first hit is the source, later ones only fill gaps.
  const ordered = providers.map((p) => hits.get(p.name)).filter((b): b is MetadataBook => !!b);
  if (!ordered.length) return failed ? { status: 'error' } : { status: 'not_found' };
  const book: MetadataBook = { ...ordered[0] };
  for (const hit of ordered.slice(1)) for (const key of missing(book)) if (hit[key]) book[key] = hit[key];
  return failed ? { status: 'found', book, partial: true } : { status: 'found', book };
}

export const FOUND_TTL_MS = 30 * 86400000;
export const NOT_FOUND_TTL_MS = 24 * 3600000;
/** A book found while a provider failed or timed out may lack fields; retry soon. */
export const PARTIAL_TTL_MS = 24 * 3600000;

export function cacheTtlMs(payload: unknown): number {
  const p = payload as { found?: boolean; partial?: boolean } | null;
  if (!p?.found) return NOT_FOUND_TTL_MS;
  return p.partial ? PARTIAL_TTL_MS : FOUND_TTL_MS;
}
