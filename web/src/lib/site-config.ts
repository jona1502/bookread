/**
 * Zentrale Inhalte und Konfiguration der Website.
 *
 * Alles, was du regelmäßig anfasst, steht hier — die Sektionen in
 * `src/app/page.tsx` lesen nur noch daraus.
 */

export const siteConfig = {
  name: "BookNest",
  tagline: "Deine Bibliothek. Ein Scan.",
  description:
    "BookNest erkennt deine Bücher am Barcode oder direkt am Cover, holt die Metadaten automatisch und verwaltet Lesestatus und Notizen in deiner persönlichen Bibliothek.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://booknest.example",
} as const;

/**
 * Ziel des "Auf dem Handy öffnen"-Buttons und des QR-Codes.
 *
 * Eine `exp://`-Adresse zeigt auf einen laufenden Metro-Dev-Server im
 * lokalen Netz — sie funktioniert nur, solange `npm run dev` läuft und das
 * Handy im selben WLAN ist. Für echte Verteilung später auf einen
 * EAS-Update-Link oder eine Store-URL umstellen.
 */
export const expoGo = {
  url: process.env.NEXT_PUBLIC_EXPO_GO_URL ?? "exp://192.168.178.33:8081",
  sdkVersion: "57",
  requiredClient: { ios: "57.0.6", android: "57.0.3" },
} as const;

/** Optionale Download-Links. Leer lassen blendet die jeweilige Karte aus. */
export const downloads = {
  androidApk: process.env.NEXT_PUBLIC_ANDROID_APK_URL ?? "",
  iosTestflight: process.env.NEXT_PUBLIC_TESTFLIGHT_URL ?? "",
} as const;

export const steps = [
  {
    number: "01",
    title: "Scannen",
    body: "Barcode auf der Rückseite, QR-Code oder einfach ein Foto vom Cover. Die Kamera liest EAN-13 und ISBN direkt aus dem Bild.",
  },
  {
    number: "02",
    title: "Erkennen",
    body: "BookNest fragt Google Books, dann Open Library. Findet keiner etwas, erkennt die Fotoerkennung Titel und Autor vom Buchrücken.",
  },
  {
    number: "03",
    title: "Sammeln",
    body: "Lesestatus setzen, Notizen schreiben, filtern und sortieren. Alles landet in deiner Bibliothek und synchronisiert über deine eigene API.",
  },
] as const;

export const features = [
  {
    icon: "barcode",
    title: "Barcode-Scan",
    body: "EAN-13 und QR-Codes werden live im Kamerabild erkannt und zu einer geprüften ISBN-13 normalisiert — inklusive Prüfziffer.",
  },
  {
    icon: "sparkle",
    title: "Fotoerkennung",
    body: "Kein Barcode? Ein Foto von Cover oder Buchrücken genügt. Die Erkennung schlägt passende Titel zur Auswahl vor.",
  },
  {
    icon: "layers",
    title: "Metadaten-Kaskade",
    body: "Google Books, dann Open Library, dann manuell. Ergebnisse werden serverseitig zwischengespeichert, damit derselbe Titel nicht doppelt abgefragt wird.",
  },
  {
    icon: "bookmark",
    title: "Vier Lesestatus",
    body: "Ungelesen, Lese ich, Gelesen und Pausiert — sichtbar als Filter direkt über der Bibliothek.",
  },
  {
    icon: "pencil",
    title: "Notizen pro Buch",
    body: "Gedanken, Zitate oder Verleih-Notizen landen beim Buch statt in einer separaten App.",
  },
  {
    icon: "search",
    title: "Suche & Sortierung",
    body: "Volltextsuche über Titel, Autor und ISBN. Sortierbar nach Neuestem, Titel oder Autor.",
  },
  {
    icon: "offline",
    title: "Offline lesbar",
    body: "Die zuletzt geladene Bibliothek bleibt ohne Verbindung sichtbar. Änderungen und Scans brauchen Internet.",
  },
  {
    icon: "globe",
    title: "Deutsch & Englisch",
    body: "Die App startet in der Gerätesprache und lässt sich in den Einstellungen jederzeit umstellen.",
  },
] as const;

export const techStack = [
  {
    group: "Mobile",
    items: [
      "Expo SDK 57",
      "React Native 0.86",
      "Expo Router",
      "TanStack Query",
      "Expo Camera",
      "i18next",
    ],
  },
  {
    group: "Backend",
    items: [
      "Fastify 5",
      "Prisma 7",
      "PostgreSQL 17",
      "Zod",
      "Pino",
      "TypeScript strict",
    ],
  },
  {
    group: "Infrastruktur",
    items: [
      "Docker Compose",
      "Nginx",
      "Cloudflare",
      "Hetzner",
      "Prisma Migrate",
      "Tägliche Backups",
    ],
  },
] as const;

export const privacyPoints = [
  {
    title: "Eigene API statt Fremd-Backend",
    body: "BookNest spricht ausschließlich mit einer selbst betriebenen Fastify-API auf eigener Hardware. Kein Analytics-SDK, kein Tracker im Client.",
  },
  {
    title: "Fotos werden nicht gespeichert",
    body: "Ein Foto zur Bucherkennung wird einmalig zur Auswertung übertragen und danach verworfen. Es landet in keiner Datenbank.",
  },
  {
    title: "Strikte Nutzer-Trennung",
    body: "Jede Datenbankabfrage kombiniert Datensatz-ID und Session-Nutzer. Eine vom Client geschickte Nutzer-ID wird nie zur Autorisierung verwendet.",
  },
  {
    title: "Konto wirklich löschbar",
    body: "Die Löschung entfernt Konto, Sessions und sämtliche Bücher in einem Zug — ohne Restbestände und ohne Nachfrage per Mail.",
  },
] as const;

export const navLinks = [
  { href: "#so-gehts", label: "So funktioniert's" },
  { href: "#funktionen", label: "Funktionen" },
  { href: "#technik", label: "Technik" },
  { href: "#datenschutz", label: "Datenschutz" },
] as const;
