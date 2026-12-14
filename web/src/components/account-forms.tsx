"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { Content } from "@/content/de";
import {
  requestPasswordReset,
  resendVerification,
  signIn,
  signUp,
} from "@/app/[lang]/(account)/actions";
import { resetPassword, verifyEmail } from "@/app/(standalone)/auth/actions";
import { localePath, type Locale } from "@/lib/site-config";

type A = Content["account"];

const inputClass =
  "mt-1.5 block w-full rounded-xl border border-line bg-surface px-4 py-2.5 text-base text-ink outline-none focus-visible:border-forest focus-visible:ring-2 focus-visible:ring-forest/30 aria-[invalid=true]:border-danger";
const buttonClass =
  "w-full rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60";
export const linkClass =
  "font-medium text-forest underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest";

function Field({
  id,
  label,
  type = "text",
  autoComplete,
  error,
  hint,
  defaultValue,
  minLength,
}: {
  id: string;
  label: string;
  type?: string;
  autoComplete: string;
  error?: string;
  hint?: string;
  defaultValue?: string;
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
        required
        autoComplete={autoComplete}
        defaultValue={defaultValue}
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

export function Notice({ title, body }: { title?: string; body: string }) {
  return (
    <div role="status" className="rounded-xl bg-forest-soft px-4 py-3 text-sm">
      {title && <p className="font-semibold">{title}</p>}
      <p className={title ? "mt-1" : undefined}>{body}</p>
    </div>
  );
}

export function SignInForm({
  a,
  lang,
  next,
}: {
  a: A;
  lang: Locale;
  next?: string;
}) {
  const [state, action, pending] = useActionState(signIn, undefined);
  const [resend, resendAction, resendPending] = useActionState(
    resendVerification,
    undefined,
  );
  return (
    <div className="space-y-5">
      <form action={action} className="space-y-4" noValidate>
        <input type="hidden" name="lang" value={lang} />
        {next && <input type="hidden" name="next" value={next} />}
        <FormError message={state?.error} />
        <Field
          id="email"
          label={a.labels.email}
          type="email"
          autoComplete="email"
          defaultValue={state?.email}
          error={state?.fieldErrors?.email}
        />
        <Field
          id="password"
          label={a.labels.password}
          type="password"
          autoComplete="current-password"
          error={state?.fieldErrors?.password}
        />
        <button type="submit" disabled={pending} className={buttonClass}>
          {a.signIn.submit}
        </button>
      </form>

      {state?.needsVerification && (
        <form action={resendAction} className="space-y-3">
          <input type="hidden" name="lang" value={lang} />
          <input type="hidden" name="email" value={state.email ?? ""} />
          <p className="text-sm text-muted">{a.signIn.unverifiedHint}</p>
          {resend?.done ? (
            <Notice body={a.signIn.resent} />
          ) : (
            <>
              <FormError message={resend?.error} />
              <button
                type="submit"
                disabled={resendPending}
                className="w-full rounded-full border border-line px-5 py-3 text-sm font-semibold hover:bg-surface disabled:opacity-60"
              >
                {a.signIn.resend}
              </button>
            </>
          )}
        </form>
      )}

      <p className="text-center text-sm">
        <Link href={localePath(lang, "/passwort-vergessen")} className={linkClass}>
          {a.signIn.forgot}
        </Link>
      </p>
      <p className="text-center text-sm text-muted">
        {a.signIn.noAccount}{" "}
        <Link href={localePath(lang, "/registrieren")} className={linkClass}>
          {a.signIn.register}
        </Link>
      </p>
    </div>
  );
}

export function SignUpForm({ a, lang }: { a: A; lang: Locale }) {
  const [state, action, pending] = useActionState(signUp, undefined);
  if (state?.done) {
    return (
      <div className="space-y-5">
        <Notice title={a.signUp.checkTitle} body={a.signUp.checkBody} />
        <p className="text-center text-sm">
          <Link href={localePath(lang, "/anmelden")} className={linkClass}>
            {a.signUp.toLogin}
          </Link>
        </p>
      </div>
    );
  }
  return (
    <div className="space-y-5">
      <form action={action} className="space-y-4" noValidate>
        <FormError message={state?.error} />
        <Field
          id="name"
          label={a.labels.name}
          autoComplete="name"
          error={state?.fieldErrors?.name}
        />
        <Field
          id="email"
          label={a.labels.email}
          type="email"
          autoComplete="email"
          defaultValue={state?.email}
          error={state?.fieldErrors?.email}
        />
        <Field
          id="password"
          label={a.labels.password}
          type="password"
          autoComplete="new-password"
          hint={a.passwordHint}
          minLength={8}
          error={state?.fieldErrors?.password}
        />
        <input type="hidden" name="lang" value={lang} />
        <button type="submit" disabled={pending} className={buttonClass}>
          {a.signUp.submit}
        </button>
      </form>
      <p className="text-center text-sm text-muted">
        {a.signUp.haveAccount}{" "}
        <Link href={localePath(lang, "/anmelden")} className={linkClass}>
          {a.signUp.login}
        </Link>
      </p>
    </div>
  );
}

export function ForgotPasswordForm({ a, lang }: { a: A; lang: Locale }) {
  const [state, action, pending] = useActionState(
    requestPasswordReset,
    undefined,
  );
  return (
    <div className="space-y-5">
      {state?.done ? (
        <Notice title={a.forgot.sentTitle} body={a.forgot.sentBody} />
      ) : (
        <form action={action} className="space-y-4" noValidate>
          <input type="hidden" name="lang" value={lang} />
          <FormError message={state?.error} />
          <Field
            id="email"
            label={a.labels.email}
            type="email"
            autoComplete="email"
            defaultValue={state?.email}
            error={state?.fieldErrors?.email}
          />
          <button type="submit" disabled={pending} className={buttonClass}>
            {a.forgot.submit}
          </button>
        </form>
      )}
      <p className="text-center text-sm">
        <Link href={localePath(lang, "/anmelden")} className={linkClass}>
          {a.forgot.back}
        </Link>
      </p>
    </div>
  );
}

/** Für die eigenständigen Mail-Link-Seiten: Anmelden im Browser oder in der App. */
function NextSteps({
  browserLabel,
  appLabel,
  lang,
  deepLink,
}: {
  browserLabel: string;
  appLabel: string;
  lang: Locale;
  deepLink: string;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
      <Link
        href={localePath(lang, "/anmelden")}
        className="rounded-full bg-forest px-6 py-3 font-semibold text-white"
      >
        {browserLabel}
      </Link>
      <a
        href={deepLink}
        className="rounded-full border border-line px-6 py-3 font-semibold"
      >
        {appLabel}
      </a>
    </div>
  );
}

export function VerifyEmailForm({
  a,
  lang,
  token,
  deepLink,
}: {
  a: A;
  lang: Locale;
  token: string;
  deepLink: string;
}) {
  const [state, action, pending] = useActionState(verifyEmail, undefined);
  if (state?.done) {
    return (
      <div className="space-y-6">
        <Notice body={a.verify.success} />
        <NextSteps
          browserLabel={a.verify.browser}
          appLabel={a.verify.app}
          lang={lang}
          deepLink={deepLink}
        />
      </div>
    );
  }
  return (
    <div className="space-y-6">
      <form action={action} className="space-y-4">
        <input type="hidden" name="lang" value={lang} />
        <input type="hidden" name="token" value={token} />
        <FormError message={state?.error} />
        <button type="submit" disabled={pending} className={buttonClass}>
          {a.verify.submit}
        </button>
      </form>
      <NextSteps
        browserLabel={a.verify.browser}
        appLabel={a.verify.app}
        lang={lang}
        deepLink={deepLink}
      />
    </div>
  );
}

export function ResetPasswordForm({
  a,
  lang,
  token,
  deepLink,
}: {
  a: A;
  lang: Locale;
  token: string;
  deepLink: string;
}) {
  const [state, action, pending] = useActionState(resetPassword, undefined);
  if (state?.done) {
    return (
      <div className="space-y-6">
        <Notice body={a.reset.success} />
        <NextSteps
          browserLabel={a.reset.browser}
          appLabel={a.reset.app}
          lang={lang}
          deepLink={deepLink}
        />
      </div>
    );
  }
  return (
    <div className="space-y-6 text-left">
      <form action={action} className="space-y-4" noValidate>
        <input type="hidden" name="lang" value={lang} />
        <input type="hidden" name="token" value={token} />
        <FormError message={state?.error} />
        <Field
          id="password"
          label={a.labels.newPassword}
          type="password"
          autoComplete="new-password"
          hint={a.passwordHint}
          minLength={8}
          error={state?.fieldErrors?.password}
        />
        <button type="submit" disabled={pending} className={buttonClass}>
          {a.reset.submit}
        </button>
      </form>
      <a
        href={deepLink}
        className="block text-center text-sm font-medium text-forest hover:underline"
      >
        {a.reset.app}
      </a>
    </div>
  );
}
