import { redirect } from "next/navigation";
import { ApiError, apiFetchRaw } from "@/lib/server/api";
import { defaultLocale, locales, type Locale } from "@/lib/site-config";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };

/** Datenexport: reicht die Datei der API mit dem Sitzungs-Cookie des Nutzers durch. */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const format = params.get("format") ?? "json";
  if (format !== "json" && format !== "csv") {
    return new Response("Invalid format", { status: 400, headers: NO_STORE });
  }
  const rawLang = params.get("lang");
  const lang: Locale = locales.includes(rawLang as Locale)
    ? (rawLang as Locale)
    : defaultLocale;

  let res: Response;
  try {
    res = await apiFetchRaw("/v1/account/export", { query: { format } });
  } catch (error) {
    if (error instanceof ApiError) {
      return new Response("Service unavailable", { status: 503, headers: NO_STORE });
    }
    throw error;
  }

  if (res.status === 401) {
    redirect(`/${lang}/anmelden?next=${encodeURIComponent(`/${lang}/konto`)}`);
  }
  if (!res.ok) {
    return new Response("Export failed", {
      status: res.status === 429 ? 429 : 502,
      headers: NO_STORE,
    });
  }

  const headers = new Headers(NO_STORE);
  headers.set("X-Content-Type-Options", "nosniff");
  for (const name of ["Content-Type", "Content-Disposition"]) {
    const value = res.headers.get(name);
    if (value) headers.set(name, value);
  }
  return new Response(res.body, { status: 200, headers });
}
