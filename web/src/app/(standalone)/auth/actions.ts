"use server";

import { getDictionary, hasLocale } from "@/app/[lang]/dictionaries";
import { apiFetch } from "@/lib/server/api";
import {
  apiErrorMessage,
  field,
  validatePassword,
  type FormState,
} from "@/lib/server/auth-helpers";
import { defaultLocale } from "@/lib/site-config";

async function context(formData: FormData) {
  const raw = field(formData, "lang");
  return await getDictionary(hasLocale(raw) ? raw : defaultLocale);
}

export async function verifyEmail(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const c = await context(formData);
  try {
    await apiFetch("/v1/auth/verify-email", {
      body: { token: field(formData, "token") },
      auth: false,
    });
  } catch (error) {
    return { error: apiErrorMessage(c, error) };
  }
  return { done: true };
}

export async function resetPassword(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const c = await context(formData);
  const password = field(formData, "password");
  const passwordError = validatePassword(c.account.errors, password);
  if (passwordError) return { fieldErrors: { password: passwordError } };

  try {
    await apiFetch("/v1/auth/reset-password", {
      body: { token: field(formData, "token"), password },
      auth: false,
    });
  } catch (error) {
    return { error: apiErrorMessage(c, error) };
  }
  return { done: true };
}
