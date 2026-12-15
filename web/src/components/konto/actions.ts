"use server";

import { redirect } from "next/navigation";
import { hasLocale } from "@/app/[lang]/dictionaries";
import { ApiError, apiFetch } from "@/lib/server/api";
import { field } from "@/lib/server/auth-helpers";
import { clearSessionCookie, requireUser } from "@/lib/server/session";
import { kontoText } from "@/content/konto";
import { defaultLocale, type Locale } from "@/lib/site-config";

export type KontoState =
  | {
      error?: string;
      fieldErrors?: Record<string, string | undefined>;
      done?: boolean;
      /** Neue Adresse, an die ein Bestätigungslink ging. */
      verifyEmail?: string;
    }
  | undefined;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function lang(formData: FormData): Locale {
  const raw = field(formData, "lang");
  return hasLocale(raw) ? raw : defaultLocale;
}

/** Übersetzt API-Fehler; abgelaufene Sitzung (401 ohne INVALID_PASSWORD) führt zur Anmeldung. */
async function apiError(l: Locale, error: unknown): Promise<string> {
  if (!(error instanceof ApiError)) throw error;
  if (error.status === 401 && error.code !== "INVALID_PASSWORD") {
    await clearSessionCookie();
    redirect(`/${l}/anmelden?next=${encodeURIComponent(`/${l}/konto`)}`);
  }
  const errors: Record<string, string> = kontoText[l].errors;
  return errors[error.code] ?? errors.GENERIC;
}

export async function updateProfile(
  _prev: KontoState,
  formData: FormData,
): Promise<KontoState> {
  const l = lang(formData);
  const t = kontoText[l];
  const user = await requireUser(l);
  const name = field(formData, "name").trim();
  const email = field(formData, "email").trim().toLowerCase();
  const currentPassword = field(formData, "currentPassword");
  const emailChanged = email !== user.email;

  const fieldErrors = {
    name: name && name.length <= 100 ? undefined : t.errors.missingName,
    email: EMAIL_RE.test(email) ? undefined : t.errors.invalidEmail,
    currentPassword:
      emailChanged && !currentPassword ? t.errors.passwordRequired : undefined,
    confirmEmail:
      emailChanged && formData.get("confirmEmail") !== "on"
        ? t.errors.emailNotConfirmed
        : undefined,
  };
  if (Object.values(fieldErrors).some(Boolean)) return { fieldErrors };

  try {
    const res = await apiFetch<{ emailVerificationRequired: boolean }>(
      "/v1/account/profile",
      {
        method: "PATCH",
        body: emailChanged ? { name, email, currentPassword } : { name, email },
      },
    );
    return {
      done: true,
      verifyEmail: res.emailVerificationRequired ? email : undefined,
    };
  } catch (error) {
    return { error: await apiError(l, error) };
  }
}

export async function changePassword(
  _prev: KontoState,
  formData: FormData,
): Promise<KontoState> {
  const l = lang(formData);
  const t = kontoText[l];
  await requireUser(l);
  const currentPassword = field(formData, "currentPassword");
  const newPassword = field(formData, "newPassword");
  const confirm = field(formData, "confirmPassword");

  const fieldErrors = {
    currentPassword: currentPassword ? undefined : t.errors.passwordRequired,
    newPassword:
      newPassword.length < 8
        ? t.errors.shortPassword
        : newPassword.length > 128
          ? t.errors.longPassword
          : undefined,
    confirmPassword: confirm === newPassword ? undefined : t.errors.passwordsDiffer,
  };
  if (Object.values(fieldErrors).some(Boolean)) return { fieldErrors };

  try {
    // Die API beendet alle anderen Sitzungen, die aktuelle bleibt gültig.
    await apiFetch("/v1/account/password", {
      method: "PATCH",
      body: { currentPassword, newPassword },
    });
    return { done: true };
  } catch (error) {
    return { error: await apiError(l, error) };
  }
}

export async function signOutEverywhere(
  _prev: KontoState,
  formData: FormData,
): Promise<KontoState> {
  const l = lang(formData);
  await requireUser(l);
  try {
    await apiFetch("/v1/auth/sign-out-all", { method: "POST" });
  } catch (error) {
    return { error: await apiError(l, error) };
  }
  await clearSessionCookie();
  redirect(`/${l}/anmelden?notice=signed-out-all`);
}

export async function deleteAccount(
  _prev: KontoState,
  formData: FormData,
): Promise<KontoState> {
  const l = lang(formData);
  const t = kontoText[l];
  await requireUser(l);
  const typed = field(formData, "confirmWord").trim().toLocaleUpperCase(l);
  if (typed !== t.danger.word) {
    return { fieldErrors: { confirmWord: t.errors.deleteWordMismatch } };
  }
  const password = field(formData, "password");
  if (!password) {
    return { fieldErrors: { password: t.errors.passwordRequired } };
  }
  try {
    await apiFetch("/v1/account", { method: "DELETE", body: { password } });
  } catch (error) {
    return { error: await apiError(l, error) };
  }
  await clearSessionCookie();
  redirect(`/konto-loeschen?deleted=1&lang=${l}`);
}
