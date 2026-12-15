vi.mock('./dnb', () => ({ dnbByIsbn: vi.fn(async () => null) }));

import { afterEach, describe, expect, it, vi } from 'vitest';
import { cacheTtlMs, lookupMetadataByIsbn, sanitizeBook } from './book-metadata';
import { dnbByIsbn } from './dnb';
import { validIsbn13 } from './isbn';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.mocked(dnbByIsbn).mockReset();
  vi.mocked(dnbByIsbn).mockResolvedValue(null);
});

const ISBN = '9783442267743';
const vol = (title: string, ids: Array<[string, string]>) => ({ volumeInfo: { title, authors: ['A'], language: 'de', industryIdentifiers: ids.map(([type, identifier]) => ({ type, identifier })) } });
const json = (body: unknown) => new Response(JSON.stringify(body), { status: 200 });
const olDoc = { title: 'Die Herren von Winterfell', author_name: ['George R. R. Martin'], cover_i: 11291770, first_publish_year: 1997, isbn: [ISBN, '3442267749'], language: ['ger'], publish_date: ['2010', 'October 1, 1997'], publisher: ['Blanvalet', 'Goldmann'] };

describe('metadata lookup', () => {
  it('reports provider failures as error, not not_found', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 429 })));
    const warn = vi.fn();
    expect(await lookupMetadataByIsbn('9780306406157', { warn })).toEqual({ status: 'error' });
    expect(warn).toHaveBeenCalled();
  });
  it('reports not_found when providers answer empty', async () => {
    vi.stubGlobal('fetch', vi.fn(async (u: any) => new Response(String(u).includes('openlibrary') ? '{}' : '{"items":[]}', { status: 200 })));
    expect(await lookupMetadataByIsbn('9780306406157')).toEqual({ status: 'not_found' });
  });
  it('uses 24h ttl for not-found and 30d for found', () => {
    expect(cacheTtlMs({ found: false })).toBe(86400000);
    expect(cacheTtlMs({ found: true })).toBe(30 * 86400000);
  });
  it('validates ISBN-13 checksum', () => {
    expect(validIsbn13('9780306406157')).toBe(true);
    expect(validIsbn13('9780306406158')).toBe(false);
  });

  it('picks the Google volume matching the scanned ISBN and requests 10 results', async () => {
    const fetchMock = vi.fn(async () => json({ items: [vol('Other edition', [['ISBN_13', '9780306406157']]), vol('Match', [['ISBN_13', ISBN]])] }));
    vi.stubGlobal('fetch', fetchMock);
    const result = await lookupMetadataByIsbn(ISBN);
    expect(result).toMatchObject({ status: 'found', book: { title: 'Match', isbn13: ISBN, source: 'google_books' } });
    const url = new URL(String((fetchMock.mock.calls[0] as any)[0]));
    expect(url.searchParams.get('maxResults')).toBe('10');
    expect(url.searchParams.get('q')).toBe(`isbn:${ISBN}`);
  });
  it('matches a Google volume by ISBN-10 and keeps the scanned ISBN-13', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => json({ items: [vol('Ten', [['ISBN_10', '3442267749']])] })));
    expect(await lookupMetadataByIsbn(ISBN)).toMatchObject({ status: 'found', book: { title: 'Ten', isbn13: ISBN, isbn10: '3442267749' } });
  });
  it('falls through to Open Library when Google only has another edition', async () => {
    vi.stubGlobal('fetch', vi.fn(async (u: any) => String(u).includes('openlibrary') ? json({ docs: [olDoc] }) : json({ items: [vol('Other', [['ISBN_13', '9780306406157']])] })));
    expect(await lookupMetadataByIsbn(ISBN)).toMatchObject({ status: 'found', book: { source: 'open_library', isbn13: ISBN } });
  });
  it('maps the Open Library search response and sends the User-Agent', async () => {
    const fetchMock = vi.fn(async (u: any) => String(u).includes('openlibrary') ? json({ docs: [olDoc] }) : json({ items: [] }));
    vi.stubGlobal('fetch', fetchMock);
    const result = await lookupMetadataByIsbn(ISBN);
    expect(result).toEqual({ status: 'found', book: {
      isbn13: ISBN, isbn10: null, title: 'Die Herren von Winterfell', authors: ['George R. R. Martin'], publisher: null, publishedDate: null,
      description: null, coverUrl: 'https://covers.openlibrary.org/b/id/11291770-L.jpg', language: null, source: 'open_library',
    } });
    const call = fetchMock.mock.calls.find((c: any) => String(c[0]).includes('openlibrary')) as any;
    const url = new URL(String(call[0]));
    expect(url.pathname).toBe('/search.json');
    expect(url.searchParams.get('isbn')).toBe(ISBN);
    expect(url.searchParams.get('fields')).toBe('title,author_name,cover_i,isbn');
    expect(url.searchParams.get('limit')).toBe('1');
    expect(call[1].headers['User-Agent']).toBe('Bookread/1.0 (privacy@muhrindustries.com)');
  });
  it('treats an Open Library doc without the scanned ISBN as not found', async () => {
    vi.stubGlobal('fetch', vi.fn(async (u: any) => String(u).includes('openlibrary') ? json({ docs: [{ ...olDoc, isbn: ['9780306406157'] }] }) : json({ items: [] })));
    expect(await lookupMetadataByIsbn(ISBN)).toEqual({ status: 'not_found' });
  });
  it('asks DNB after an Open Library miss and returns its book', async () => {
    vi.stubGlobal('fetch', vi.fn(async (u: any) => String(u).includes('openlibrary') ? json({ docs: [] }) : json({ items: [] })));
    const book = { isbn13: ISBN, title: 'DNB Titel', authors: [], source: 'dnb' as const };
    vi.mocked(dnbByIsbn).mockResolvedValue(book);
    expect(await lookupMetadataByIsbn(ISBN)).toMatchObject({ status: 'found', book });
    expect(dnbByIsbn).toHaveBeenCalledWith(ISBN, expect.anything());
  });
  it('does not call further providers when the first hit is complete', async () => {
    const info = { ...vol('Match', [['ISBN_13', ISBN]]).volumeInfo, publisher: 'P', publishedDate: '2020', description: 'D', imageLinks: { thumbnail: 'http://img' } };
    const fetch = vi.fn(async () => json({ items: [{ volumeInfo: info }] }));
    vi.stubGlobal('fetch', fetch);
    await lookupMetadataByIsbn(ISBN);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(dnbByIsbn).not.toHaveBeenCalled();
  });
  it('fills fields missing from the first hit from later providers', async () => {
    vi.stubGlobal('fetch', vi.fn(async (u: any) => String(u).includes('openlibrary') ? json({ docs: [] }) : json({ items: [vol('Google title', [['ISBN_13', ISBN]])] })));
    vi.mocked(dnbByIsbn).mockResolvedValue({ isbn13: ISBN, title: 'DNB title', authors: ['B'], publisher: 'Cornelsen', publishedDate: '2023', language: 'de', description: null, coverUrl: null, source: 'dnb' });
    const result = await lookupMetadataByIsbn(ISBN);
    expect(result).toMatchObject({ status: 'found', book: { title: 'Google title', authors: ['A'], publisher: 'Cornelsen', publishedDate: '2023', source: 'google_books' } });
  });
  it('keeps the first hit when a provider used only for filling fails', async () => {
    vi.stubGlobal('fetch', vi.fn(async (u: any) => String(u).includes('openlibrary') ? new Response('', { status: 503 }) : json({ items: [vol('Google title', [['ISBN_13', ISBN]])] })));
    vi.mocked(dnbByIsbn).mockResolvedValue(null);
    expect(await lookupMetadataByIsbn(ISBN, { warn: vi.fn() })).toMatchObject({ status: 'found', book: { title: 'Google title' } });
  });
  it('reports error when DNB fails and nothing else found', async () => {
    vi.stubGlobal('fetch', vi.fn(async (u: any) => String(u).includes('openlibrary') ? json({ docs: [] }) : json({ items: [] })));
    vi.mocked(dnbByIsbn).mockRejectedValue(new Error('down'));
    const warn = vi.fn();
    expect(await lookupMetadataByIsbn(ISBN, { warn })).toEqual({ status: 'error' });
    expect(warn).toHaveBeenCalled();
  });

  it('takes no publisher, date or language from Open Library', async () => {
    vi.stubGlobal('fetch', vi.fn(async (u: any) => String(u).includes('openlibrary') ? json({ docs: [olDoc] }) : json({ items: [] })));
    vi.mocked(dnbByIsbn).mockResolvedValue({ isbn13: ISBN, title: 'D', authors: [], publisher: 'Suhrkamp', publishedDate: '2015', language: 'de', source: 'dnb' });
    const result = await lookupMetadataByIsbn(ISBN);
    expect(result).toMatchObject({ status: 'found', book: { source: 'open_library', publisher: 'Suhrkamp', publishedDate: '2015', language: 'de', coverUrl: expect.stringContaining('11291770') } });
  });
  it('keeps the cover of a Google volume that only has an ISBN-10', async () => {
    const info = { ...vol('Ten', [['ISBN_10', '3442267749']]).volumeInfo, imageLinks: { thumbnail: 'http://img/t.jpg' } };
    vi.stubGlobal('fetch', vi.fn(async () => json({ items: [{ volumeInfo: info }] })));
    expect(await lookupMetadataByIsbn(ISBN)).toMatchObject({ status: 'found', book: { coverUrl: 'https://img/t.jpg' } });
  });
  it('returns coverUrl null when Google has no image', async () => {
    vi.stubGlobal('fetch', vi.fn(async (u: any) => String(u).includes('openlibrary') ? json({ docs: [] }) : json({ items: [vol('Match', [['ISBN_13', ISBN]])] })));
    const result = await lookupMetadataByIsbn(ISBN);
    expect(result).toMatchObject({ status: 'found', book: { coverUrl: null } });
  });
  it('queries Open Library and DNB in parallel after Google', async () => {
    let started = 0;
    vi.stubGlobal('fetch', vi.fn(async (u: any) => {
      if (String(u).includes('openlibrary')) { started++; return json({ docs: [] }); }
      return json({ items: [] });
    }));
    vi.mocked(dnbByIsbn).mockImplementation(async () => { expect(started).toBe(0); return null; });
    await lookupMetadataByIsbn(ISBN);
    expect(dnbByIsbn).toHaveBeenCalledTimes(1);
    expect(started).toBe(1);
  });
  it('only calls providers that can fill a missing field', async () => {
    const info = { ...vol('Match', [['ISBN_13', ISBN]]).volumeInfo, publisher: 'P', publishedDate: '2020', description: 'D' };
    const fetchMock = vi.fn(async (u: any) => String(u).includes('openlibrary') ? json({ docs: [] }) : json({ items: [{ volumeInfo: info }] }));
    vi.stubGlobal('fetch', fetchMock);
    await lookupMetadataByIsbn(ISBN);
    expect(fetchMock.mock.calls.some((c: any) => String(c[0]).includes('openlibrary'))).toBe(true);
    expect(dnbByIsbn).not.toHaveBeenCalled();
  });
  it('returns what arrived when the deadline hits and marks it partial', async () => {
    vi.useFakeTimers();
    try {
      vi.stubGlobal('fetch', vi.fn(async (u: any) => String(u).includes('openlibrary') ? new Promise(() => {}) : json({ items: [vol('Google title', [['ISBN_13', ISBN]])] })));
      vi.mocked(dnbByIsbn).mockImplementation(() => new Promise(() => {}));
      const warn = vi.fn();
      const pending = lookupMetadataByIsbn(ISBN, { warn }, 8000);
      await vi.advanceTimersByTimeAsync(8000);
      expect(await pending).toMatchObject({ status: 'found', partial: true, book: { title: 'Google title' } });
      expect(warn).toHaveBeenCalled();
    } finally { vi.useRealTimers(); }
  });
  it('reports error when the deadline hits without any hit', async () => {
    vi.useFakeTimers();
    try {
      vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})));
      vi.mocked(dnbByIsbn).mockImplementation(() => new Promise(() => {}));
      const pending = lookupMetadataByIsbn(ISBN, { warn: vi.fn() }, 8000);
      await vi.advanceTimersByTimeAsync(8000);
      expect(await pending).toEqual({ status: 'error' });
    } finally { vi.useRealTimers(); }
  });
  it('marks a found book partial when a filling provider failed', async () => {
    vi.stubGlobal('fetch', vi.fn(async (u: any) => String(u).includes('openlibrary') ? new Response('', { status: 503 }) : json({ items: [vol('G', [['ISBN_13', ISBN]])] })));
    expect(await lookupMetadataByIsbn(ISBN, { warn: vi.fn() })).toMatchObject({ status: 'found', partial: true });
  });
  it('uses a short ttl for partial results', () => {
    expect(cacheTtlMs({ found: true, partial: true })).toBe(86400000);
  });
  it('sanitizes provider results to the create schema limits', () => {
    const book = sanitizeBook({ isbn13: ISBN, title: ` ${'t'.repeat(600)} `, authors: [' ', ...Array.from({ length: 40 }, (_, i) => `A${i}`)], publisher: 'p'.repeat(400), publishedDate: 'd'.repeat(50), language: 'l'.repeat(30), coverUrl: 'http://x/y.jpg', source: 'dnb' })!;
    expect(book.title).toHaveLength(500);
    expect(book.authors).toHaveLength(30);
    expect(book.publisher).toHaveLength(300);
    expect(book.publishedDate).toHaveLength(40);
    expect(book.language).toHaveLength(20);
    expect(book.coverUrl).toBe('https://x/y.jpg');
    expect(sanitizeBook({ isbn13: ISBN, title: '  ', authors: [], source: 'dnb' })).toBeNull();
  });
});
