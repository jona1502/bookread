"use server";

import { redirect } from "next/navigation";
import { getDictionary, hasLocale } from "../dictionaries";
import { apiFetch } from "@/lib/server/api";
import {
  apiErrorMessage,
  field,
  validateEmail,
  validatePassword,
  type FormState,
} from "@/lib/server/auth-helpers";
import {
  clearSessionCookie,
  safeNext,
  setSessionCookie,
} from "@/lib/server/session";
import { defaultLocale } from "@/lib/site-config";

async function context(formData: FormData) {
  const raw = field(formData, "lang");
  const lang = hasLocale(raw) ? raw : defaultLocale;
  return { lang, c: await getDictionary(lang) };
}

export async function signIn(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const { lang, c } = await context(formData);
  const email = field(formData, "email").trim().toLowerCase();
  const password = field(formData, "password");

  const fieldErrors = {
    email: validateEmail(c.account.errors, email),
    password: password ? undefined : c.account.errors.shortPassword,
  };
  if (fieldErrors.email || fieldErrors.password) return { fieldErrors, email };

  try {
    const { sessionToken, expiresAt } = await apiFetch<{
      sessionToken: string;
      expiresAt?: string;
    }>(
      "/v1/auth/sign-in",
      { body: { email, password, client: "web" }, auth: false },
    );
    await setSessionCookie(
      sessionToken,
      expiresAt ? new Date(expiresAt) : undefined,
    );
  } catch (error) {
    const needsVerification =
      (error as { code?: string }).code === "EMAIL_NOT_VERIFIED";
    return {
      error: apiErrorMessage(c, error),
      needsVerification,
      email,
    };
  }

  redirect(safeNext(field(formData, "next"), `/${lang}/bibliothek`));
}

export async function signUp(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const { c } = await context(formData);
  const name = field(formData, "name").trim();
  const email = field(formData, "email").trim().toLowerCase();
  const password = field(formData, "password");

  const fieldErrors = {
    name: name && name.length <= 100 ? undefined : c.account.errors.missingName,
    email: validateEmail(c.account.errors, email),
    password: validatePassword(c.account.errors, password),
  };
  if (fieldErrors.name || fieldErrors.email || fieldErrors.password) {
    return { fieldErrors, email };
  }

  try {
    await apiFetch("/v1/auth/sign-up", {
      body: { name, email, password },
      auth: false,
    });
  } catch (error) {
    return { error: apiErrorMessage(c, error), email };
  }
  return { done: true, email };
}

export async function resendVerification(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const { c } = await context(formData);
  const email = field(formData, "email").trim().toLowerCase();
  try {
    await apiFetch("/v1/auth/resend-verification", {
      body: { email },
      auth: false,
    });
  } catch (error) {
    return { error: apiErrorMessage(c, error), needsVerification: true, email };
  }
  return { done: true, needsVerification: true, email };
}

export async function requestPasswordReset(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const { c } = await context(formData);
  const email = field(formData, "email").trim().toLowerCase();
  const emailError = validateEmail(c.account.errors, email);
  if (emailError) return { fieldErrors: { email: emailError }, email };

  try {
    await apiFetch("/v1/auth/request-password-reset", {
      body: { email },
      auth: false,
    });
  } catch (error) {
    return { error: apiErrorMessage(c, error), email };
  }
  return { done: true, email };
}

export async function signOut(formData: FormData) {
  const raw = field(formData, "lang");
  const lang = hasLocale(raw) ? raw : defaultLocale;
  try {
    await apiFetch("/v1/auth/sign-out", { method: "POST" });
  } catch {
    // Token ist ohnehin ungültig oder die API nicht erreichbar: Cookie trotzdem löschen.
  }
  await clearSessionCookie();
  redirect(`/${lang}`);
}
