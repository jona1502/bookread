import { apiFetch } from './api';
import { authApi } from './auth';
import type { BookDraft, BookLookupResult, BookRecognitionResult, LibraryBook, ReadingStatus } from './types';

export function listBooks(): Promise<LibraryBook[]> { return apiFetch('/v1/books'); }
export function getBook(id: string): Promise<LibraryBook> { return apiFetch(`/v1/books/${encodeURIComponent(id)}`); }
export async function findBookByIsbn(isbn13: string): Promise<LibraryBook | null> {
  return apiFetch(`/v1/books/by-isbn/${encodeURIComponent(isbn13)}`);
}
export function lookupBook(isbn13: string, locale: string): Promise<BookLookupResult> {
  return apiFetch('/v1/books/lookup', { method: 'POST', body: JSON.stringify({ isbn13, locale }) });
}
export function recognizeBookPhoto(imageBase64: string, mimeType: 'image/jpeg' | 'image/png', locale: string): Promise<BookRecognitionResult> {
  return apiFetch('/v1/books/recognize', { method: 'POST', body: JSON.stringify({ imageBase64, mimeType, locale }) });
}
export function createBook(draft: BookDraft, status: ReadingStatus, notes: string): Promise<LibraryBook> {
  return apiFetch('/v1/books', { method: 'POST', body: JSON.stringify({ ...draft, status, notes }) });
}
export function updateBook(id: string, draft: BookDraft, status: ReadingStatus, notes: string): Promise<LibraryBook> {
  return apiFetch(`/v1/books/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ ...draft, status, notes }) });
}
export function deleteBook(id: string): Promise<void> { return apiFetch(`/v1/books/${encodeURIComponent(id)}`, { method: 'DELETE' }); }
export async function deleteAccount(): Promise<void> {
  await apiFetch<void>('/v1/account', { method: 'DELETE' });
  await authApi.clearLocalSession();
}
