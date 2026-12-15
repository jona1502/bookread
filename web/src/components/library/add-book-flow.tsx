"use client";

import { useActionState, useState } from "react";
import { lookupIsbn, type LookupState } from "@/app/[lang]/bibliothek/actions";
import type { LibraryText } from "@/content/library";
import type { Locale } from "@/lib/site-config";
import { BookForm } from "./book-form";
import { useFormStatus } from "react-dom";
import { SubmitButton } from "./submit-button";
import { inputClass, Message, secondaryButton } from "./ui";

function ManualButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      name="manual"
      value="1"
      disabled={pending}
      className={secondaryButton}
    >
      {label}
    </button>
  );
}

export function AddBookFlow({ lang, t }: { lang: Locale; t: LibraryText }) {
  const [state, action] = useActionState<LookupState, FormData>(
    lookupIsbn,
    undefined,
  );
  const [dismissed, setDismissed] = useState<LookupState>(undefined);
  const draft = state?.draft && dismissed !== state ? state.draft : undefined;

  if (draft) {
    return (
      <div className="space-y-5">
        <Message kind={state?.found || state?.manual ? "ok" : "error"}>
          {state?.found
            ? t.neu.found
            : state?.manual
              ? t.neu.manualInfo
              : t.neu.notFound}
        </Message>
        <p className="text-sm text-muted">
          {t.isbn} {draft.isbn13}{" "}
          <button
            type="button"
            onClick={() => setDismissed(state)}
            className="font-medium text-forest underline-offset-4 hover:underline"
          >
            {t.neu.changeIsbn}
          </button>
        </p>
        <BookForm mode="create" lang={lang} t={t} book={draft} />
      </div>
    );
  }

  return (
    <form action={action} className="max-w-md space-y-4" noValidate>
      <input type="hidden" name="lang" value={lang} />
      {state?.error && <Message kind="error">{state.error}</Message>}
      <div>
        <label htmlFor="isbn" className="text-sm font-medium">
          {t.neu.isbnLabel}
        </label>
        <input
          id="isbn"
          name="isbn"
          inputMode="numeric"
          autoComplete="off"
          required
          defaultValue={state?.isbn}
          aria-invalid={state?.isbnError ? true : undefined}
          aria-describedby={state?.isbnError ? "isbn-error isbn-hint" : "isbn-hint"}
          className={inputClass}
        />
        <p id="isbn-hint" className="mt-1 text-xs text-muted">
          {t.neu.isbnHint}
        </p>
        {state?.isbnError && (
          <p id="isbn-error" className="mt-1 text-sm text-danger">
            {state.isbnError}
          </p>
        )}
      </div>
      <div className="flex flex-wrap gap-3">
        <SubmitButton label={t.neu.lookup} pendingLabel={t.neu.looking} />
        <ManualButton label={t.neu.manual} />
      </div>
    </form>
  );
}
