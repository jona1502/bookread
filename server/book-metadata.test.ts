vi.mock('./dnb', () => ({ dnbByIsbn: vi.fn(async () => null) }));

import { afterEach, describe, expect, it, vi } from 'vitest';
import { cacheTtlMs, lookupMetadataByIsbn } from './book-metadata';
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
      isbn13: ISBN, title: 'Die Herren von Winterfell', authors: ['George R. R. Martin'], publisher: 'Blanvalet', publishedDate: '2010',
      description: null, coverUrl: 'https://covers.openlibrary.org/b/id/11291770-L.jpg', language: 'de', source: 'open_library',
    } });
    const call = fetchMock.mock.calls.find((c: any) => String(c[0]).includes('openlibrary')) as any;
    const url = new URL(String(call[0]));
    expect(url.pathname).toBe('/search.json');
    expect(url.searchParams.get('isbn')).toBe(ISBN);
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
    expect(await lookupMetadataByIsbn(ISBN)).toEqual({ status: 'found', book });
    expect(dnbByIsbn).toHaveBeenCalledWith(ISBN);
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
});
