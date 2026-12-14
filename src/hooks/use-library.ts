import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createBook, deleteBook, getBook, listBooks, updateBook } from '@/lib/books';
import type { BookDraft, ReadingStatus } from '@/lib/types';

export const libraryKey = ['library'] as const;
export function useLibrary() { return useQuery({ queryKey: libraryKey, queryFn: listBooks, staleTime: 30_000, refetchOnWindowFocus: true, refetchOnReconnect: true }); }
export function useBook(id?: string) {
  const client = useQueryClient();
  const cached = client.getQueryData<import('@/lib/types').LibraryBook[]>(libraryKey)?.find((book) => book.id === id);
  const cachedAt = client.getQueryState(libraryKey)?.dataUpdatedAt;
  return useQuery({ queryKey: ['book', id], queryFn: () => getBook(id!), enabled: Boolean(id), initialData: cached, initialDataUpdatedAt: cachedAt, staleTime: 30_000, refetchOnWindowFocus: true, refetchOnReconnect: true });
}

export function useCreateBook() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ draft, status, notes }: { draft: BookDraft; status: ReadingStatus; notes: string }) => createBook(draft, status, notes),
    onSuccess: (book) => { client.setQueryData(['book', book.id], book); client.invalidateQueries({ queryKey: libraryKey }); },
  });
}

export function useUpdateBook() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ id, draft, status, notes }: { id: string; draft: BookDraft; status: ReadingStatus; notes: string }) => updateBook(id, draft, status, notes),
    onSuccess: (book) => { client.setQueryData(['book', book.id], book); client.invalidateQueries({ queryKey: libraryKey }); },
  });
}

export function useDeleteBook() {
  const client = useQueryClient();
  return useMutation({ mutationFn: deleteBook, onSuccess: (_, id) => { client.removeQueries({ queryKey: ['book', id] }); client.invalidateQueries({ queryKey: libraryKey }); } });
}
