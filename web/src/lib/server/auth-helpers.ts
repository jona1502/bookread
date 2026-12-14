import "server-only";
import type { Content } from "@/content/de";
import { ApiError } from "./api";

export type FormState = {
  error?: string;
  fieldErrors?: { name?: string; email?: string; password?: string };
  needsVerification?: boolean;
  email?: string;
  done?: boolean;
} | undefined;

type Errors = Content["account"]["errors"];

export function apiErrorMessage(c: Content, error: unknown): string {
  const errors: Record<string, string> = c.account.errors;
  if (error instanceof ApiError) return errors[error.code] ?? errors.GENERIC;
  throw error;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(e: Errors, value: string) {
  return EMAIL_RE.test(value) ? undefined : e.invalidEmail;
}

export function validatePassword(e: Errors, value: string) {
  if (value.length < 8) return e.shortPassword;
  if (value.length > 128) return e.longPassword;
  return undefined;
}

export function field(formData: FormData, key: string): string {
  const v = formData.get(key);
  return typeof v === "string" ? v : "";
}
