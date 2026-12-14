"use client";

import { useActionState, useState } from "react";
import {
  deleteBook,
  updateBook,
  createBook,
  type BookFormState,
} from "@/app/[lang]/bibliothek/actions";
import type { LibraryText } from "@/content/library";
import type { BookDraft, ReadingStatus } from "@/lib/shared/types";
import type { Locale } from "@/lib/site-config";
import { SubmitButton } from "./submit-button";
import { inputClass, Message, secondaryButton } from "./ui";

const STATUSES: ReadingStatus[] = ["unread", "reading", "read", "paused"];

type Initial = BookDraft & { status?: ReadingStatus; notes?: string };

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function BookForm({
  mode,
  lang,
  t,
  book,
  id,
}: {
  mode: "create" | "edit";
  lang: Locale;
  t: LibraryText;
  book: Initial;
  id?: string;
}) {
  const [state, action] = useActionState<BookFormState, FormData>(
    mode === "create" ? createBook : updateBook,
    undefined,
  );
  const v = state?.values;
  const val = (key: string, fallback: string) => v?.[key] ?? fallback;
  const status = (val("status", book.status ?? "unread") as ReadingStatus);
  const titleError = state?.fieldErrors?.title;
  const f = t.fields;

  return (
    <form action={action} className="space-y-5" noValidate>
      <input type="hidden" name="lang" value={lang} />
      {id && <input type="hidden" name="id" value={id} />}
      <input type="hidden" name="isbn13" value={book.isbn13} />
      <input type="hidden" name="isbn10" value={book.isbn10 ?? ""} />
      <input type="hidden" name="coverUrl" value={book.coverUrl ?? ""} />
      <input type="hidden" name="source" value={book.source ?? "manual"} />

      {state?.error && <Message kind="error">{state.error}</Message>}
      {state?.saved && <Message kind="ok">{t.detail.saved}</Message>}

      <Field id="title" label={f.title} error={titleError}>
        <input
          id="title"
          name="title"
          required
          maxLength={500}
          defaultValue={val("title", book.title)}
          aria-invalid={titleError ? true : undefined}
          aria-describedby={titleError ? "title-error" : undefined}
          className={inputClass}
        />
      </Field>
      <Field id="authors" label={f.authors} hint={f.authorsHint}>
        <input
          id="authors"
          name="authors"
          aria-describedby="authors-hint"
          defaultValue={val("authors", book.authors.join(", "))}
          className={inputClass}
        />
      </Field>
      <div className="grid gap-5 sm:grid-cols-3">
        <Field id="publisher" label={f.publisher}>
          <input
            id="publisher"
            name="publisher"
            maxLength={300}
            defaultValue={val("publisher", book.publisher ?? "")}
            className={inputClass}
          />
        </Field>
        <Field id="publishedDate" label={f.publishedDate}>
          <input
            id="publishedDate"
            name="publishedDate"
            maxLength={40}
            defaultValue={val("publishedDate", book.publishedDate ?? "")}
            className={inputClass}
          />
        </Field>
        <Field id="language" label={f.language}>
          <input
            id="language"
            name="language"
            maxLength={20}
            defaultValue={val("language", book.language ?? "")}
            className={inputClass}
          />
        </Field>
      </div>
      <Field id="description" label={f.description}>
        <textarea
          id="description"
          name="description"
          rows={5}
          maxLength={20000}
          defaultValue={val("description", book.description ?? "")}
          className={inputClass}
        />
      </Field>

      <fieldset>
        <legend className="text-sm font-medium">{f.status}</legend>
        <div className="mt-1.5 flex flex-wrap gap-2">
          {STATUSES.map((s) => (
            <label key={s} className="cursor-pointer">
              <input
                type="radio"
                name="status"
                value={s}
                defaultChecked={status === s}
                className="peer sr-only"
              />
              <span className="inline-block rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium transition-colors peer-checked:border-forest peer-checked:bg-forest peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-forest">
                {t.status[s]}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field id="notes" label={f.notes}>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          maxLength={20000}
          defaultValue={val("notes", book.notes ?? "")}
          className={inputClass}
        />
      </Field>

      <SubmitButton
        label={mode === "create" ? t.neu.create : t.detail.save}
        pendingLabel={mode === "create" ? t.neu.creating : t.detail.saving}
      />
    </form>
  );
}

export function DeleteBook({
  id,
  lang,
  t,
}: {
  id: string;
  lang: Locale;
  t: LibraryText;
}) {
  const [open, setOpen] = useState(false);
  const [state, action] = useActionState<BookFormState, FormData>(
    deleteBook,
    undefined,
  );
  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full border border-danger/40 px-5 py-2.5 text-sm font-semibold text-danger transition-colors hover:bg-danger/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger"
      >
        {t.detail.delete}
      </button>
    );
  }
  return (
    <form
      action={action}
      role="alertdialog"
      aria-labelledby="delete-title"
      aria-describedby="delete-hint"
      className="space-y-3 rounded-2xl border border-danger/30 bg-danger/5 p-4"
    >
      <input type="hidden" name="lang" value={lang} />
      <input type="hidden" name="id" value={id} />
      {state?.error && <Message kind="error">{state.error}</Message>}
      <p id="delete-title" className="font-semibold">
        {t.detail.deleteConfirm}
      </p>
      <p id="delete-hint" className="text-sm text-muted">
        {t.detail.deleteConfirmHint}
      </p>
      <div className="flex flex-wrap gap-3">
        <SubmitButton
          label={t.detail.deleteYes}
          pendingLabel={t.detail.deleting}
          className="inline-flex items-center rounded-full bg-danger px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger disabled:opacity-60"
        />
        <button
          type="button"
          autoFocus
          onClick={() => setOpen(false)}
          className={secondaryButton}
        >
          {t.detail.cancel}
        </button>
      </div>
    </form>
  );
}
