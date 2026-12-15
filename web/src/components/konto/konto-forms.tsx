"use client";

import { useActionState, useState } from "react";
import { signOut } from "@/app/[lang]/(account)/actions";
import type { KontoText } from "@/content/konto";
import type { Locale } from "@/lib/site-config";
import {
  changePassword,
  deleteAccount,
  signOutEverywhere,
  updateProfile,
} from "./actions";

const inputClass =
  "mt-1.5 block w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-base text-ink outline-none focus-visible:border-forest focus-visible:ring-2 focus-visible:ring-forest/30 aria-[invalid=true]:border-danger";
const buttonClass =
  "rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60";
const secondaryClass =
  "inline-block rounded-full border border-line px-5 py-3 text-sm font-semibold hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest disabled:opacity-60";
const dangerClass =
  "rounded-full bg-danger px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60";

function Field({
  id,
  label,
  type = "text",
  autoComplete,
  error,
  hint,
  defaultValue,
  value,
  onChange,
  required = true,
  minLength,
}: {
  id: string;
  label: string;
  type?: string;
  autoComplete: string;
  error?: string;
  hint?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (v: string) => void;
  required?: boolean;
  minLength?: number;
}) {
  const describedBy = [error && `${id}-error`, hint && `${id}-hint`]
    .filter(Boolean)
    .join(" ");
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        minLength={minLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        className={inputClass}
      />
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

function FormError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p
      role="alert"
      className="rounded-xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger"
    >
      {message}
    </p>
  );
}

function Notice({ title, body }: { title?: string; body: string }) {
  return (
    <div role="status" className="rounded-xl bg-forest-soft px-4 py-3 text-sm">
      {title && <p className="font-semibold">{title}</p>}
      <p className={title ? "mt-1" : undefined}>{body}</p>
    </div>
  );
}

const fill = (s: string, vars: Record<string, string>) =>
  s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => vars[k] ?? "");

export function ProfileForm({
  t,
  lang,
  name,
  email,
}: {
  t: KontoText;
  lang: Locale;
  name: string;
  email: string;
}) {
  const [state, action, pending] = useActionState(updateProfile, undefined);
  const [draft, setDraft] = useState(email);
  const draftEmail = draft.trim().toLowerCase();
  const changed = draftEmail !== email;
  const fe = state?.fieldErrors;

  return (
    <form action={action} className="space-y-4" noValidate>
      <input type="hidden" name="lang" value={lang} />
      <FormError message={state?.error} />
      {state?.done &&
        (state.verifyEmail ? (
          <Notice
            title={t.profile.emailChangeTitle}
            body={fill(t.profile.emailChangeHint, { email: state.verifyEmail })}
          />
        ) : (
          <Notice body={t.profile.saved} />
        ))}
      <Field
        id="name"
        label={t.profile.name}
        autoComplete="name"
        defaultValue={name}
        error={fe?.name}
      />
      <Field
        id="email"
        label={t.profile.email}
        type="email"
        autoComplete="email"
        value={draft}
        onChange={setDraft}
        error={fe?.email}
      />
      {changed && (
        <div className="space-y-4 rounded-xl border border-line p-4">
          <Field
            id="currentPassword"
            label={t.profile.currentPasswordForEmail}
            type="password"
            autoComplete="current-password"
            error={fe?.currentPassword}
          />
          <div role="group" aria-labelledby="confirm-email-title">
            <p id="confirm-email-title" className="text-sm font-semibold">
              {t.profile.emailConfirmTitle}
            </p>
            <p className="mt-1 text-sm text-muted">
              {fill(t.profile.emailConfirmMessage, { email: draftEmail })}
            </p>
            <label className="mt-2 flex items-start gap-2 text-sm">
              <input
                type="checkbox"
                name="confirmEmail"
                required
                aria-invalid={fe?.confirmEmail ? true : undefined}
                aria-describedby={fe?.confirmEmail ? "confirmEmail-error" : undefined}
                className="mt-0.5 size-4 accent-forest"
              />
              {t.profile.emailConfirmCheckbox}
            </label>
            {fe?.confirmEmail && (
              <p id="confirmEmail-error" className="mt-1 text-sm text-danger">
                {fe.confirmEmail}
              </p>
            )}
          </div>
        </div>
      )}
      <button type="submit" disabled={pending} className={buttonClass}>
        {pending ? t.pending : t.profile.submit}
      </button>
    </form>
  );
}

export function PasswordForm({ t, lang }: { t: KontoText; lang: Locale }) {
  const [state, action, pending] = useActionState(changePassword, undefined);
  const fe = state?.fieldErrors;
  return (
    <form action={action} className="space-y-4" noValidate>
      <input type="hidden" name="lang" value={lang} />
      <FormError message={state?.error} />
      {state?.done && <Notice body={t.password.saved} />}
      <Field
        id="currentPassword"
        label={t.password.current}
        type="password"
        autoComplete="current-password"
        error={fe?.currentPassword}
      />
      <Field
        id="newPassword"
        label={t.password.next}
        type="password"
        autoComplete="new-password"
        hint={t.password.hint}
        minLength={8}
        error={fe?.newPassword}
      />
      <Field
        id="confirmPassword"
        label={t.password.confirm}
        type="password"
        autoComplete="new-password"
        error={fe?.confirmPassword}
      />
      <button type="submit" disabled={pending} className={buttonClass}>
        {pending ? t.pending : t.password.submit}
      </button>
    </form>
  );
}

export function SessionsForm({ t, lang }: { t: KontoText; lang: Locale }) {
  const [state, action, pending] = useActionState(signOutEverywhere, undefined);
  return (
    <div className="space-y-4">
      <form action={action} className="space-y-3">
        <input type="hidden" name="lang" value={lang} />
        <FormError message={state?.error} />
        <button type="submit" disabled={pending} className={secondaryClass}>
          {pending ? t.pending : t.sessions.submit}
        </button>
      </form>
      <form action={signOut}>
        <input type="hidden" name="lang" value={lang} />
        <button type="submit" className={secondaryClass}>
          {t.sessions.signOut}
        </button>
      </form>
    </div>
  );
}

export function DeleteAccountForm({ t, lang }: { t: KontoText; lang: Locale }) {
  const [state, action, pending] = useActionState(deleteAccount, undefined);
  const [typed, setTyped] = useState("");
  const [password, setPassword] = useState("");
  const matches =
    typed.trim().toLocaleUpperCase(lang) === t.danger.word && password !== "";
  return (
    <form action={action} className="space-y-4" noValidate>
      <input type="hidden" name="lang" value={lang} />
      <FormError message={state?.error} />
      <Field
        id="confirmWord"
        label={fill(t.danger.confirmLabel, { word: t.danger.word })}
        autoComplete="off"
        value={typed}
        onChange={setTyped}
        error={state?.fieldErrors?.confirmWord}
      />
      <Field
        id="password"
        label={t.danger.passwordLabel}
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={setPassword}
        error={state?.fieldErrors?.password}
      />
      <button
        type="submit"
        disabled={pending || !matches}
        className={dangerClass}
      >
        {pending ? t.pending : t.danger.submit}
      </button>
    </form>
  );
}
