import { afterEach, describe, expect, it, vi } from 'vitest';
import { cacheTtlMs, lookupMetadataByIsbn } from './book-metadata';
import { validIsbn13 } from './isbn';

afterEach(() => vi.unstubAllGlobals());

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
});
