import AsyncStorage from '@react-native-async-storage/async-storage';
import { alreadyExistsError } from './errors';
import { uuid } from './uuid';
import type { BookDraft, LibraryBook, ReadingStatus } from './types';

const key = 'bookstate-guest-books';
async function read(): Promise<LibraryBook[]> { const value = await AsyncStorage.getItem(key); return value ? JSON.parse(value) as LibraryBook[] : []; }
async function write(books: LibraryBook[]) { await AsyncStorage.setItem(key, JSON.stringify(books)); }

export async function listGuestBooks(): Promise<LibraryBook[]> {
  return (await read()).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getGuestBook(id: string): Promise<LibraryBook> {
  const book = (await read()).find((item) => item.id === id); if (!book) throw new Error('Book not found'); return book;
}

export async function findGuestBookByIsbn(isbn13: string): Promise<LibraryBook | null> {
  return (await read()).find((item) => item.isbn13 === isbn13) ?? null;
}

export async function createGuestBook(draft: BookDraft, status: ReadingStatus, notes: string): Promise<LibraryBook> {
  const now = new Date().toISOString();
  const book: LibraryBook = { ...draft, id: uuid(), userId: 'guest', status, notes, createdAt: now, updatedAt: now };
  const books = await read(); if (books.some((item) => item.isbn13 === book.isbn13)) throw alreadyExistsError(); await write([book, ...books]);
  return book;
}

export async function updateGuestBook(id: string, draft: BookDraft, status: ReadingStatus, notes: string): Promise<LibraryBook> {
  const current = await getGuestBook(id);
  const book: LibraryBook = { ...current, ...draft, status, notes, updatedAt: new Date().toISOString() };
  const books = await read(); if (books.some((item) => item.id !== id && item.isbn13 === book.isbn13)) throw alreadyExistsError(); const index = books.findIndex((item) => item.id === id); if (index < 0) throw new Error('Book not found'); books[index] = book; await write(books);
  return book;
}

export async function deleteGuestBook(id: string): Promise<void> {
  await write((await read()).filter((item) => item.id !== id));
}

export async function clearGuestBooks(): Promise<void> {
  await AsyncStorage.removeItem(key);
}
