"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { signOut } from "@/app/[lang]/(account)/actions";
import type { Content } from "@/content/de";
import { localePath, type Locale } from "@/lib/site-config";

/**
 * Statisch ausgelieferte Seiten kennen die Sitzung nicht. Standardmäßig steht
 * hier „Anmelden“; nach dem Laden fragt der Browser /api/session und tauscht
 * bei bestehender Sitzung gegen „Meine Bibliothek“ + „Abmelden“. So bleiben
 * alle Marketing-Seiten statisch.
 */
export function AuthNav({ a, lang }: { a: Content["account"]["nav"]; lang: Locale }) {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/session", { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { user: unknown } | null) => setLoggedIn(Boolean(data?.user)))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const linkClass =
    "rounded-md text-sm font-medium text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest";

  if (!loggedIn) {
    return (
      <Link href={localePath(lang, "/anmelden")} className={linkClass}>
        {a.login}
      </Link>
    );
  }
  return (
    <>
      <Link href={localePath(lang, "/bibliothek")} className={linkClass}>
        {a.library}
      </Link>
      <form action={signOut}>
        <input type="hidden" name="lang" value={lang} />
        <button type="submit" className={linkClass}>
          {a.logout}
        </button>
      </form>
    </>
  );
}
