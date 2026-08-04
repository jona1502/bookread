import { describe, expect, it } from 'vitest';
import { extractIsbnFromQr, isValidIsbn10, isValidIsbn13, isbn10To13, normalizeIsbn, parseBookCode } from './isbn';

describe('ISBN validation and normalization', () => {
  it('accepts valid ISBN-10 and converts it to ISBN-13', () => {
    expect(isValidIsbn10('3-86680-192-0')).toBe(true);
    expect(isbn10To13('3-86680-192-0')).toBe('9783866801929');
  });

  it('accepts a valid book EAN and rejects bad checksums and non-book EANs', () => {
    expect(isValidIsbn13('9783866801929')).toBe(true);
    expect(isValidIsbn13('9783866801928')).toBe(false);
    expect(isValidIsbn13('4006381333931')).toBe(false);
  });

  it('normalizes spaces and dashes', () => {
    expect(normalizeIsbn('978-3-86680-192-9')).toBe('9783866801929');
  });
});

describe('scanned code parsing', () => {
  it('reads plain and URL-embedded ISBNs from QR codes', () => {
    expect(extractIsbnFromQr('ISBN 978-3-86680-192-9')).toBe('9783866801929');
    expect(extractIsbnFromQr('https://example.test/books?isbn=9783866801929')).toBe('9783866801929');
  });

  it('rejects QR codes without an ISBN', () => {
    expect(parseBookCode('qr', 'https://example.test/about')).toBeNull();
  });

  it('returns a normalized scan contract', () => {
    expect(parseBookCode('ean13', '9783866801929')).toEqual({ format: 'ean13', rawValue: '9783866801929', isbn13: '9783866801929' });
  });
});
