export function csvCell(value: unknown): string {
  let text = value === null || value === undefined ? '' : String(value);
  // Neutralise spreadsheet formula injection.
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function toCsv(header: string[], rows: unknown[][]): string {
  return [header, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n') + '\r\n';
}

export type ExportBook = {
  isbn13: string; title: string; authors: string[]; publisher: string | null; publishedDate: string | null;
  language: string | null; status: string; notes: string; createdAt: string | Date; updatedAt: string | Date;
};

export const booksCsvHeader = ['isbn13', 'title', 'authors', 'publisher', 'publishedDate', 'language', 'status', 'notes', 'createdAt', 'updatedAt'];

export function booksToCsv(books: ExportBook[]): string {
  const iso = (value: string | Date) => value instanceof Date ? value.toISOString() : value;
  return toCsv(booksCsvHeader, books.map((b) => [b.isbn13, b.title, b.authors.join('; '), b.publisher, b.publishedDate, b.language, b.status, b.notes, iso(b.createdAt), iso(b.updatedAt)]));
}
