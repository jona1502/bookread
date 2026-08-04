export type ReadingStatus = 'unread' | 'reading' | 'read' | 'paused';

export type BookDraft = {
  isbn13: string;
  isbn10?: string | null;
  title: string;
  authors: string[];
  publisher?: string | null;
  publishedDate?: string | null;
  language?: string | null;
  description?: string | null;
  coverUrl?: string | null;
  source?: 'google_books' | 'open_library' | 'manual';
};

export type LibraryBook = BookDraft & {
  id: string;
  userId: string;
  status: ReadingStatus;
  notes: string;
  createdAt: string;
  updatedAt: string;
};

export type BookLookupResult = { found: boolean; book: BookDraft };

export type BookRecognitionResult = {
  found: boolean;
  confidence: number;
  extracted: {
    isbn13: string | null;
    title: string | null;
    authors: string[];
    publisher: string | null;
    language: string | null;
    visibleText: string[];
    confidence: number;
  };
  candidates: BookDraft[];
};
