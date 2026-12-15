import { apiFetch, readStoredSession } from './api';
import { authApi } from './auth';
import type { BookDraft, BookLookupResult, LibraryBook, ReadingStatus } from './types';
import { clearGuestBooks, createGuestBook, deleteGuestBook, findGuestBookByIsbn, getGuestBook, listGuestBooks, updateGuestBook } from './guest-books';

async function cloudEnabled() { return Boolean(await readStoredSession()); }
export async function listBooks(): Promise<LibraryBook[]> { return await cloudEnabled() ? apiFetch('/v1/books') : listGuestBooks(); }
export async function getBook(id: string): Promise<LibraryBook> { return await cloudEnabled() ? apiFetch(`/v1/books/${encodeURIComponent(id)}`) : getGuestBook(id); }
export async function findBookByIsbn(isbn13: string): Promise<LibraryBook | null> {
  return await cloudEnabled() ? apiFetch(`/v1/books/by-isbn/${encodeURIComponent(isbn13)}`) : findGuestBookByIsbn(isbn13);
}
export function lookupBook(isbn13: string, locale: string): Promise<BookLookupResult> {
  return apiFetch('/v1/books/lookup', { method: 'POST', body: JSON.stringify({ isbn13, locale }) }, false);
}
export async function createBook(draft: BookDraft, status: ReadingStatus, notes: string): Promise<LibraryBook> {
  return await cloudEnabled() ? apiFetch('/v1/books', { method: 'POST', body: JSON.stringify({ ...draft, status, notes }) }) : createGuestBook(draft, status, notes);
}
export async function updateBook(id: string, draft: BookDraft, status: ReadingStatus, notes: string): Promise<LibraryBook> {
  return await cloudEnabled() ? apiFetch(`/v1/books/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ ...draft, status, notes }) }) : updateGuestBook(id, draft, status, notes);
}
export async function deleteBook(id: string): Promise<void> { return await cloudEnabled() ? apiFetch(`/v1/books/${encodeURIComponent(id)}`, { method: 'DELETE' }) : deleteGuestBook(id); }
export async function deleteAccount(password: string): Promise<void> {
  await apiFetch<void>('/v1/account', { method: 'DELETE', body: JSON.stringify({ password }) });
  await authApi.clearLocalSession();
}
export { listGuestBooks };
export async function deleteGuestLibrary() { await clearGuestBooks(); }
export async function importGuestBooks(books: (BookDraft & { status: ReadingStatus; notes: string; resolution: 'guest' | 'cloud' })[]) {
  const result = await apiFetch<{ imported: number; replaced: number; skipped: number }>('/v1/books/import', { method: 'POST', body: JSON.stringify({ books }) });
  await clearGuestBooks();
  return result;
}
