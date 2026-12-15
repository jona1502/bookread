import Link from "next/link";
import { kontoText } from "@/content/konto";
import { ApiError } from "@/lib/server/api";
import { getCurrentUser } from "@/lib/server/session";
import { defaultLocale, locales, type Locale } from "@/lib/site-config";

export const metadata = { title: "Bookstate-Konto löschen" };

/**
 * Öffentliche Lösch-URL (Google Play). Dynamisch, weil die Seite die Sitzung
 * prüft und `?deleted=1` auswertet; der Info-Text bleibt ohne Anmeldung
 * erreichbar, und ein Ausfall der API darf die Seite nie unbrauchbar machen.
 */
export default async function DeleteAccountPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const rawLang = first(sp.lang);
  const lang: Locale = locales.includes(rawLang as Locale)
    ? (rawLang as Locale)
    : defaultLocale;
  const t = kontoText[lang];

  if (first(sp.deleted) === "1") {
    return (
      <main className="mx-auto min-h-screen max-w-2xl px-6 py-20">
        <h1 className="font-display text-4xl font-semibold">{t.deleted.title}</h1>
        <p role="status" className="mt-8 text-lg leading-relaxed text-muted">
          {t.deleted.body}
        </p>
        <p className="mt-6">
          <Link className="font-semibold text-forest underline" href={`/${lang}`}>
            {t.deleted.home}
          </Link>
        </p>
      </main>
    );
  }

  let loggedIn = false;
  try {
    loggedIn = Boolean(await getCurrentUser());
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
  }

  return (
    <main className="mx-auto min-h-screen max-w-2xl px-6 py-20">
      <h1 className="font-display text-4xl font-semibold">Bookstate-Konto löschen</h1>
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
        <p>
          Öffne in Bookstate <strong>Einstellungen → Kontodetails → Konto endgültig löschen</strong>, gib dein aktuelles Passwort ein und bestätige.
          Konto, aktive Sitzungen, gespeicherte Bücher und Notizen werden sofort dauerhaft entfernt.
        </p>
        <p>
          Du kannst dein Konto auch im Browser löschen:{" "}
          {loggedIn ? (
            <Link className="font-semibold text-forest underline" href="/de/konto#loeschen">
              {kontoText.de.deletePage.browserLink}
            </Link>
          ) : (
            <Link
              className="font-semibold text-forest underline"
              href={`/de/anmelden?next=${encodeURIComponent("/de/konto#loeschen")}`}
            >
              {kontoText.de.deletePage.loginLink}
            </Link>
          )}
        </p>
        <p>
          Wenn du die App nicht mehr öffnen kannst, sende die Anfrage von deiner registrierten E-Mail-Adresse an{" "}
          <a
            className="font-semibold text-forest underline"
            href="mailto:privacy@muhrindustries.com?subject=Bookstate%20Konto%20löschen"
          >
            privacy@muhrindustries.com
          </a>
          .
        </p>
        <p>
          Eine lokale Gastbibliothek ist keinem Konto zugeordnet und kann durch Löschen der App
          beziehungsweise der App-Daten entfernt werden.
        </p>
      </div>
    </main>
  );
}
