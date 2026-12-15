import * as SQLite from 'expo-sqlite';
import { alreadyExistsError, isUniqueConstraintError } from './errors';
import { uuid } from './uuid';
import type { BookDraft, LibraryBook, ReadingStatus } from './types';

const database = SQLite.openDatabaseAsync('bookstate-guest.db');
async function db() {
  const connection = await database;
  await connection.execAsync('PRAGMA journal_mode = WAL; CREATE TABLE IF NOT EXISTS guest_books (id TEXT PRIMARY KEY NOT NULL, isbn13 TEXT NOT NULL UNIQUE, payload TEXT NOT NULL, created_at TEXT NOT NULL, updated_at TEXT NOT NULL);');
  return connection;
}
const parse = (row: { payload: string }) => JSON.parse(row.payload) as LibraryBook;
export async function listGuestBooks() { return (await (await db()).getAllAsync<{ payload: string }>('SELECT payload FROM guest_books ORDER BY created_at DESC')).map(parse); }
export async function getGuestBook(id: string) { const row = await (await db()).getFirstAsync<{ payload: string }>('SELECT payload FROM guest_books WHERE id = ?', id); if (!row) throw new Error('Book not found'); return parse(row); }
export async function findGuestBookByIsbn(isbn13: string) { const row = await (await db()).getFirstAsync<{ payload: string }>('SELECT payload FROM guest_books WHERE isbn13 = ?', isbn13); return row ? parse(row) : null; }
export async function createGuestBook(draft: BookDraft, status: ReadingStatus, notes: string) { const now = new Date().toISOString(); const book: LibraryBook = { ...draft, id: uuid(), userId: 'guest', status, notes, createdAt: now, updatedAt: now }; try { await (await db()).runAsync('INSERT INTO guest_books (id, isbn13, payload, created_at, updated_at) VALUES (?, ?, ?, ?, ?)', book.id, book.isbn13, JSON.stringify(book), now, now); } catch (error) { throw isUniqueConstraintError(error) ? alreadyExistsError() : error; } return book; }
export async function updateGuestBook(id: string, draft: BookDraft, status: ReadingStatus, notes: string) { const current = await getGuestBook(id); const book: LibraryBook = { ...current, ...draft, status, notes, updatedAt: new Date().toISOString() }; let result; try { result = await (await db()).runAsync('UPDATE guest_books SET isbn13 = ?, payload = ?, updated_at = ? WHERE id = ?', book.isbn13, JSON.stringify(book), book.updatedAt, id); } catch (error) { throw isUniqueConstraintError(error) ? alreadyExistsError() : error; } if (!result.changes) throw new Error('Book not found'); return book; }
export async function deleteGuestBook(id: string) { await (await db()).runAsync('DELETE FROM guest_books WHERE id = ?', id); }
export async function clearGuestBooks() { await (await db()).runAsync('DELETE FROM guest_books'); }
