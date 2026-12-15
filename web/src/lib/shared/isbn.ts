// Kopie von src/lib/isbn.ts, synchron halten.
export type ParsedBookCode = { format: 'ean13' | 'qr'; rawValue: string; isbn13: string };

const digitsAndX = (value: string) => value.toUpperCase().replace(/[^0-9X]/g, '');

export function isValidIsbn10(value: string): boolean {
  const isbn = digitsAndX(value);
  if (!/^\d{9}[\dX]$/.test(isbn)) return false;
  const total = [...isbn].reduce((sum, char, index) =>
    sum + (char === 'X' ? 10 : Number(char)) * (10 - index), 0);
  return total % 11 === 0;
}

export function isValidIsbn13(value: string): boolean {
  const isbn = digitsAndX(value);
  if (!/^\d{13}$/.test(isbn) || (!isbn.startsWith('978') && !isbn.startsWith('979'))) return false;
  const total = [...isbn.slice(0, 12)].reduce(
    (sum, char, index) => sum + Number(char) * (index % 2 === 0 ? 1 : 3), 0);
  return (10 - (total % 10)) % 10 === Number(isbn[12]);
}

export function isbn10To13(value: string): string | null {
  if (!isValidIsbn10(value)) return null;
  const firstTwelve = `978${digitsAndX(value).slice(0, 9)}`;
  const total = [...firstTwelve].reduce(
    (sum, char, index) => sum + Number(char) * (index % 2 === 0 ? 1 : 3), 0);
  return `${firstTwelve}${(10 - total % 10) % 10}`;
}

export function normalizeIsbn(value: string): string | null {
  const compact = digitsAndX(value);
  if (isValidIsbn13(compact)) return compact;
  return isbn10To13(compact);
}

export function extractIsbnFromQr(value: string): string | null {
  const decoded = (() => { try { return decodeURIComponent(value); } catch { return value; } })();
  const candidates = decoded.match(/(?:97[89][\d\s-]{10,20}|\d[\d\s-]{7,15}[\dX])/gi) ?? [];
  for (const candidate of candidates) {
    const normalized = normalizeIsbn(candidate);
    if (normalized) return normalized;
  }
  return null;
}

export function parseBookCode(type: string, value: string): ParsedBookCode | null {
  if (type === 'ean13') {
    const isbn13 = normalizeIsbn(value);
    return isbn13 ? { format: 'ean13', rawValue: value, isbn13 } : null;
  }
  if (type === 'qr') {
    const isbn13 = extractIsbnFromQr(value);
    return isbn13 ? { format: 'qr', rawValue: value, isbn13 } : null;
  }
  return null;
}
