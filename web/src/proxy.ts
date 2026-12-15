import { NextResponse, type NextRequest } from "next/server";

const SESSION_COOKIE = "bs_session";
const locales = ["de", "en"];

/**
 * Optimistische Prüfung: ohne Sitzungs-Cookie direkt zur Anmeldung. Die
 * eigentliche Prüfung (Token gültig?) macht `requireUser` in der Seite.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const lang = pathname.split("/")[1];
  if (!locales.includes(lang)) return NextResponse.next();

  if (!request.cookies.has(SESSION_COOKIE)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${lang}/anmelden`;
    url.search = `?next=${encodeURIComponent(pathname + search)}`;
    return NextResponse.redirect(url);
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", pathname + search);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/:lang/bibliothek/:path*", "/:lang/konto/:path*"],
};
