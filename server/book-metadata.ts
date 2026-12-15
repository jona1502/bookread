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

async function googleVolumes(query: string, maxResults: number): Promise<any[]> {
  const url = new URL('https://www.googleapis.com/books/v1/volumes');
  url.searchParams.set('q', query);
  url.searchParams.set('maxResults', String(maxResults));
  url.searchParams.set('fields', 'items(volumeInfo(title,authors,publisher,publishedDate,description,language,industryIdentifiers,imageLinks))');
  if (process.env.GOOGLE_BOOKS_API_KEY) url.searchParams.set('key', process.env.GOOGLE_BOOKS_API_KEY);
  const response = await fetch(url, { signal: AbortSignal.timeout(6000) });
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
async function googleByIsbn(isbn13: string): Promise<MetadataBook | null> {
  for (const info of await googleVolumes(`isbn:${isbn13}`, 10)) {
    const ids: any[] = info.industryIdentifiers ?? [];
    const matches = ids.some((item) => {
      const id = String(item.identifier ?? '').replace(/[-\s]/g, '');
      return (item.type === 'ISBN_13' && id === isbn13) || (item.type === 'ISBN_10' && isbn10To13(id) === isbn13);
    });
    if (!matches || !info.title) continue;
    const book = googleBook(info);
    return {
      ...(book ?? { title: info.title, authors: info.authors ?? [], publisher: info.publisher ?? null, publishedDate: info.publishedDate ?? null, language: info.language ?? null, description: info.description ?? null, coverUrl: null, source: 'google_books' as const }),
      isbn13,
      isbn10: ids.find((item) => item.type === 'ISBN_10')?.identifier ?? null,
    };
  }
  return null;
}

const OL_LANGUAGES: Record<string, string> = { ger: 'de', eng: 'en', fre: 'fr', spa: 'es', ita: 'it', dut: 'nl', por: 'pt', rus: 'ru', pol: 'pl', swe: 'sv', dan: 'da', nor: 'no', fin: 'fi', cze: 'cs', tur: 'tr', jpn: 'ja', chi: 'zh', lat: 'la', gre: 'el', hun: 'hu' };

async function openLibraryByIsbn(isbn13: string): Promise<MetadataBook | null> {
  const url = new URL('https://openlibrary.org/search.json');
  url.searchParams.set('isbn', isbn13);
  url.searchParams.set('fields', 'title,author_name,publisher,publish_date,first_publish_year,cover_i,isbn,language');
  url.searchParams.set('limit', '1');
  const response = await fetch(url, {
    headers: { 'User-Agent': 'Bookread/1.0 (privacy@muhrindustries.com)' },
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new ProviderError('open_library', response.status);
  const doc = ((await response.json() as any)?.docs ?? [])[0];
  if (!doc?.title || !Array.isArray(doc.isbn) || !doc.isbn.includes(isbn13)) return null;
  const language = (doc.language ?? []).map((code: string) => OL_LANGUAGES[code]).find(Boolean) ?? null;
  return {
    isbn13,
    title: doc.title,
    authors: doc.author_name ?? [],
    publisher: doc.publisher?.[0] ?? null,
    publishedDate: doc.publish_date?.[0] ?? (doc.first_publish_year ? String(doc.first_publish_year) : null),
    description: null,
    // Cover-ID URLs are not rate limited, unlike ISBN-keyed cover URLs.
    coverUrl: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg` : null,
    language,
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
    const google = await googleByIsbn(isbn13);
    if (google) return { status: 'found', book: google };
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
  try {
    const book = await dnbByIsbn(isbn13);
    if (book) return { status: 'found', book };
  } catch (error) {
    failed = true;
    logger?.warn({ err: error, provider: 'dnb', status: (error as ProviderError).status }, 'DNB lookup failed');
  }
  return failed ? { status: 'error' } : { status: 'not_found' };
}

export const FOUND_TTL_MS = 30 * 86400000;
export const NOT_FOUND_TTL_MS = 24 * 3600000;

export function cacheTtlMs(payload: unknown): number {
  return (payload as { found?: boolean } | null)?.found ? FOUND_TTL_MS : NOT_FOUND_TTL_MS;
}
