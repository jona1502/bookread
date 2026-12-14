import "server-only";
import { cookies, headers } from "next/headers";

export const SESSION_COOKIE = "bs_session";
const TIMEOUT_MS = 10_000;

export class ApiError extends Error {
  status: number;
  code: string;
  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

export type ApiInit = {
  method?: string;
  body?: unknown;
  /** Standard: true. Sendet das Sitzungs-Token aus dem Cookie. */
  auth?: boolean;
  query?: Record<string, string>;
};

function apiBase() {
  const url = process.env.API_URL;
  if (!url) throw new Error("API_URL ist nicht gesetzt");
  return url.replace(/\/+$/, "");
}

/** Wie `apiFetch`, liefert aber die rohe Response (z. B. für Datei-Downloads). */
export async function apiFetchRaw(
  path: string,
  init: ApiInit = {},
): Promise<Response> {
  const url = new URL(apiBase() + path);
  for (const [k, v] of Object.entries(init.query ?? {})) {
    url.searchParams.set(k, v);
  }

  const reqHeaders: Record<string, string> = { Accept: "application/json" };
  if (init.body !== undefined) reqHeaders["Content-Type"] = "application/json";

  if (init.auth !== false) {
    const token = (await cookies()).get(SESSION_COOKIE)?.value;
    if (token) reqHeaders.Authorization = `Bearer ${token}`;
  }

  // nginx setzt X-Real-IP / X-Forwarded-For auf die echte Client-IP.
  const incoming = await headers();
  const ip =
    incoming.get("x-real-ip") ??
    incoming.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (ip) reqHeaders["X-Forwarded-For"] = ip;

  try {
    return await fetch(url, {
      method: init.method ?? (init.body !== undefined ? "POST" : "GET"),
      headers: reqHeaders,
      body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new ApiError(503, "UNAVAILABLE", "API nicht erreichbar");
  }
}

async function toApiError(res: Response): Promise<ApiError> {
  let code = "UNKNOWN";
  let message = res.statusText;
  try {
    const data = (await res.json()) as { code?: string; message?: string };
    if (data.code) code = data.code;
    if (data.message) message = data.message;
  } catch {
    // kein JSON
  }
  if (res.status === 429) code = "RATE_LIMITED";
  return new ApiError(res.status, code, message);
}

export async function apiFetch<T>(path: string, init: ApiInit = {}): Promise<T> {
  const res = await apiFetchRaw(path, init);
  if (!res.ok) throw await toApiError(res);
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}
