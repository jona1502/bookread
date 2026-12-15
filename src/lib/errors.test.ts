import { describe, expect, it } from 'vitest';
import type { TFunction } from 'i18next';
import { alreadyExistsError, errorText, isUniqueConstraintError } from './errors';

const t = ((key: string) => key) as unknown as TFunction;

describe('errorText', () => {
  it('maps the guest duplicate error to alreadyExistsError', () => {
    expect(errorText(alreadyExistsError(), t)).toBe('alreadyExistsError');
  });
  it('maps HTTP 409 to alreadyExistsError', () => {
    expect(errorText({ status: 409 }, t)).toBe('alreadyExistsError');
  });
  it('falls back to genericError', () => {
    expect(errorText(new ReferenceError('crypto is not defined'), t)).toBe('genericError');
  });
});

describe('isUniqueConstraintError', () => {
  it('detects SQLite unique violations', () => {
    expect(isUniqueConstraintError(new Error('UNIQUE constraint failed: guest_books.isbn13'))).toBe(true);
    expect(isUniqueConstraintError(new Error('code SQLITE_CONSTRAINT_UNIQUE'))).toBe(true);
    expect(isUniqueConstraintError(new Error('NOT NULL constraint failed: guest_books.payload'))).toBe(false);
    expect(isUniqueConstraintError(new Error('disk full'))).toBe(false);
    expect(isUniqueConstraintError(null)).toBe(false);
  });
});
