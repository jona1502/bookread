import { describe, expect, it } from 'vitest';
import { booksToCsv, csvCell } from './csv';

describe('csv helper', () => {
  it('escapes quotes, commas and newlines', () => {
    expect(csvCell('a,b')).toBe('"a,b"');
    expect(csvCell('say "hi"')).toBe('"say ""hi"""');
    expect(csvCell('x\ny')).toBe('"x\ny"');
    expect(csvCell(null)).toBe('');
  });
  it('neutralises formula injection', () => {
    expect(csvCell('=SUM(A1)')).toBe("'=SUM(A1)");
  });
  it('builds book rows with joined authors', () => {
    const csv = booksToCsv([{ isbn13: '9780306406157', title: 'T, 1', authors: ['A', 'B'], publisher: null, publishedDate: '2020', language: 'de', status: 'read', notes: 'n', createdAt: new Date('2026-01-01T00:00:00Z'), updatedAt: '2026-01-02T00:00:00.000Z' }]);
    expect(csv.split('\r\n')[0]).toBe('isbn13,title,authors,publisher,publishedDate,language,status,notes,createdAt,updatedAt');
    expect(csv.split('\r\n')[1]).toBe('9780306406157,"T, 1",A; B,,2020,de,read,n,2026-01-01T00:00:00.000Z,2026-01-02T00:00:00.000Z');
  });
});
