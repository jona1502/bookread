import type { FastifyRequest } from 'fastify';
import { prisma } from './prisma';
import { tokenHash } from './security';

export class HttpError extends Error {
  constructor(public statusCode: number, public code: string, message: string) { super(message); }
}

export async function requireUser(request: FastifyRequest) {
  const authorization = request.headers.authorization;
  if (!authorization?.startsWith('Bearer ')) throw new HttpError(401, 'UNAUTHORIZED', 'Authentication required');
  const session = await prisma.session.findUnique({
    where: { tokenHash: tokenHash(authorization.slice(7)) },
    include: { user: true },
  });
  if (!session || session.expiresAt <= new Date()) throw new HttpError(401, 'SESSION_EXPIRED', 'Session expired');
  return { user: session.user, session };
}

export const readingStatus = {
  unread: 'UNREAD', reading: 'READING', read: 'READ', paused: 'PAUSED',
} as const;
export const metadataSource = {
  google_books: 'GOOGLE_BOOKS', open_library: 'OPEN_LIBRARY', dnb: 'DNB', manual: 'MANUAL',
} as const;

export function serializeBook(book: {
  id: string; userId: string; isbn13: string; isbn10: string | null; title: string; authors: string[];
  publisher: string | null; publishedDate: string | null; language: string | null; description: string | null;
  coverUrl: string | null; metadataSource: string; status: string; notes: string; createdAt: Date; updatedAt: Date;
}) {
  return {
    id: book.id, userId: book.userId, isbn13: book.isbn13, isbn10: book.isbn10, title: book.title,
    authors: book.authors, publisher: book.publisher, publishedDate: book.publishedDate, language: book.language,
    description: book.description, coverUrl: book.coverUrl,
    source: book.metadataSource.toLowerCase(), status: book.status.toLowerCase(), notes: book.notes,
    createdAt: book.createdAt.toISOString(), updatedAt: book.updatedAt.toISOString(),
  };
}
