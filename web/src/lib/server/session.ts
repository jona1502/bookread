import "server-only";
import { cache } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { ApiError, apiFetch, SESSION_COOKIE } from "./api";
import type { Locale } from "@/lib/site-config";

export type SessionUser = { id: string; name: string; email: string };

const DEFAULT_MAX_AGE = 7 * 24 * 60 * 60;

/** Aktueller Nutzer oder null (nicht angemeldet / Sitzung abgelaufen). Pro Request gecacht. */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { user } = await apiFetch<{ user: SessionUser }>("/v1/auth/me");
    return user;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    throw error;
  }
});

/** Nur relative Pfade zulassen, nie `//host` oder `/\host` (Open Redirect). */
export function safeNext(next: unknown, fallback: string): string {
  if (typeof next !== "string") return fallback;
  // Nur relative Pfade derselben Origin; Steuerzeichen/Leerzeichen und
  // Backslashes würden Browser sonst als Protokoll-relative URL auslegen.
  if (!next.startsWith("/") || next.startsWith("//") || /[\x00-\x20\\]/.test(next)) {
    return fallback;
  }
  const base = "http://internal.invalid";
  try {
    const url = new URL(next, base);
    if (url.origin !== base) return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}

export async function requireUser(lang: Locale): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (user) return user;
  // x-pathname setzt proxy.ts für die geschützten Bereiche.
  const path = (await headers()).get("x-pathname");
  const next = safeNext(path, `/${lang}/bibliothek`);
  redirect(`/${lang}/anmelden?next=${encodeURIComponent(next)}`);
}

export async function setSessionCookie(token: string, expiresAt?: Date) {
  const maxAge = expiresAt
    ? Math.max(1, Math.floor((expiresAt.getTime() - Date.now()) / 1000))
    : DEFAULT_MAX_AGE;
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  });
}

export async function clearSessionCookie() {
  (await cookies()).delete(SESSION_COOKIE);
}
