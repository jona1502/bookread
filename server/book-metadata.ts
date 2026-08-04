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

type SearchTerms = { title?: string | null; authors?: string[] };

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
  if (!response.ok) return [];
  const result = await response.json() as any;
  return (result?.items ?? []).map((item: any) => googleBook(item.volumeInfo)).filter(Boolean);
}

async function openLibraryByIsbn(isbn13: string): Promise<MetadataBook | null> {
  const response = await fetch(`https://openlibrary.org/api/books?bibkeys=ISBN:${isbn13}&jscmd=data&format=json`, {
    headers: { 'User-Agent': 'BookNest/1.0 (privacy@muhrindustries.com)' },
    signal: AbortSignal.timeout(6000),
  });
  const info = response.ok ? (await response.json() as any)[`ISBN:${isbn13}`] : null;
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

async function openLibrarySearch({ title, authors = [] }: SearchTerms): Promise<MetadataBook[]> {
  if (!title) return [];
  const url = new URL('https://openlibrary.org/search.json');
  url.searchParams.set('title', title);
  if (authors[0]) url.searchParams.set('author', authors[0]);
  url.searchParams.set('fields', 'title,author_name,isbn,publisher,first_publish_year,language,cover_i');
  url.searchParams.set('limit', '5');
  const response = await fetch(url, {
    headers: { 'User-Agent': 'BookNest/1.0 (privacy@muhrindustries.com)' },
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) return [];
  const result = await response.json() as any;
  return (result?.docs ?? []).map((info: any): MetadataBook | null => {
    const isbn13 = info.isbn?.map((value: string) => value.replace(/\D/g, '')).find(validIsbn13);
    if (!info.title || !isbn13) return null;
    return {
      isbn13,
      title: info.title,
      authors: info.author_name ?? [],
      publisher: info.publisher?.[0] ?? null,
      publishedDate: info.first_publish_year ? String(info.first_publish_year) : null,
      language: info.language?.[0] ?? null,
      description: null,
      coverUrl: info.cover_i ? `https://covers.openlibrary.org/b/id/${info.cover_i}-L.jpg` : null,
      source: 'open_library',
    };
  }).filter(Boolean) as MetadataBook[];
}

export async function lookupMetadataByIsbn(isbn13: string): Promise<MetadataBook | null> {
  try {
    const google = await googleSearch(`isbn:${isbn13}`, 1);
    if (google[0]) return google[0];
  } catch { /* use fallback */ }
  try { return await openLibraryByIsbn(isbn13); } catch { return null; }
}

function normalized(value: string): string {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function relevance(book: MetadataBook, terms: SearchTerms): number {
  const wantedTitle = normalized(terms.title ?? '');
  const actualTitle = normalized(book.title);
  const titleScore = wantedTitle && (actualTitle.includes(wantedTitle) || wantedTitle.includes(actualTitle)) ? 2 : 0;
  const wantedAuthor = normalized(terms.authors?.[0] ?? '');
  const authorScore = wantedAuthor && book.authors.some((author) => {
    const actual = normalized(author); return actual.includes(wantedAuthor) || wantedAuthor.includes(actual);
  }) ? 1 : 0;
  return titleScore + authorScore;
}

export async function searchMetadataCandidates(terms: SearchTerms): Promise<MetadataBook[]> {
  if (!terms.title) return [];
  const query = [`intitle:${terms.title}`, terms.authors?.[0] ? `inauthor:${terms.authors[0]}` : ''].filter(Boolean).join(' ');
  const [google, openLibrary] = await Promise.all([
    googleSearch(query, 5).catch(() => []),
    openLibrarySearch(terms).catch(() => []),
  ]);
  const unique = new Map<string, MetadataBook>();
  for (const book of [...google, ...openLibrary]) if (!unique.has(book.isbn13)) unique.set(book.isbn13, book);
  return [...unique.values()].sort((a, b) => relevance(b, terms) - relevance(a, terms)).slice(0, 5);
}
