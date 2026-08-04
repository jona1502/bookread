# Bookstate Website

Produktseite zur App. Eigenständiges Next.js-Projekt mit eigener
`node_modules`, bewusst nicht als npm-Workspace eingebunden, damit Metros
Modulauflösung für die Expo-App unangetastet bleibt.

Achtung: Die App heißt im Code noch `Bookstate` — siehe `app.json` und
`src/lib/i18n.ts` im Wurzelverzeichnis. Der Name wurde bisher nur auf der
Website umgestellt.

## Befehle

Aus diesem Verzeichnis:

- `npm run dev`: Entwicklungsserver auf Port `3001`
- `npm run build` und `npm run start`: Produktionsbuild und -server
- `npm run lint`: ESLint

Aus dem Wurzelverzeichnis dieselben Befehle als `npm run site`,
`npm run site:build` und `npm run site:start`. Ein `npm run dev` im
Wurzelverzeichnis startet die Website zusammen mit API und Expo.

## Sprachen

Die Seite gibt es auf Deutsch und Englisch. Jede Sprache hat eigene, statisch
erzeugte Adressen unter `/de` und `/en`; `/` leitet auf `/de` weiter. Der
Umschalter oben rechts bleibt dabei auf derselben Seite — aus `/de/beta` wird
`/en/beta`.

Beide Fassungen liegen in `src/content/`. `de.ts` ist die Referenz: aus ihr
wird der Typ `Content` abgeleitet, gegen den `en.ts` geprüft wird. Ein fehlender
oder umbenannter Schlüssel bricht damit den Build, statt still einen leeren
Text auszugeben.

## Seiten

- `/de`, `/en` — Startseite: Hero, Problem, Ablauf, Funktionen, Preise, Fragen,
  Datenschutz, Abschluss-CTA
- `/de/beta` — Expo-Go-Link mit QR-Code, nicht verlinkt und auf `noindex`
- `/de/impressum`, `/de/datenschutz`, `/de/agb` — Gerüste mit Checklisten statt
  Rechtstext; **vor dem Start ausfüllen und prüfen lassen**

## Aufbau

- `src/content/de.ts`, `src/content/en.ts`: sämtliche Texte, Tarife und Links
- `src/lib/site-config.ts`: alles Sprachneutrale — Name, Adressen, Preisformat
- `src/app/[lang]/`: Layout und Seiten, alle statisch über
  `generateStaticParams`
- `src/components/pricing.tsx`: zusammen mit dem Sprachumschalter das einzige
  Client-JavaScript der Seite
- `src/components/phone-mockup.tsx`: die Bibliotheksansicht in den Maßen des
  iPhone 17 (402 × 874 Punkte), mit rollbarer Buchliste, stehender Kopfzeile
  und stehender Tableiste
- `src/components/feature-visuals.tsx`: UI-Ausschnitte als CSS statt
  Screenshots — sie übersetzen sich mit
- `src/components/shelf-motif.tsx`: angedeutete Buchrücken als unterer
  Abschluss der dunklen Sektionen
- `src/app/globals.css`: Farbtokens sowie die Maße und Skalierung des
  Telefons; die mittleren Farbtöne spiegeln `src/constants/colors.ts` der App

Das Telefon behält innen feste Maße, damit das nachgebaute Layout stimmt;
skaliert wird das fertige Gerät über `--phone-scale` in vier Stufen. Die
Bücherliste in `phone.books` sollte länger bleiben als der Bildschirm — sonst
ist nicht zu erkennen, dass sich die Vorschau rollen lässt.

## Konfiguration

Alle Ziele kommen aus Umgebungsvariablen, die Vorlage steht in `.env.example`.
Ohne `.env.local` greifen die Standardwerte aus `src/lib/site-config.ts`.

Die Preise stehen in `pricing.plans` in beiden Inhaltsdateien. Es gibt bislang
**keine Zahlungsabwicklung**: alle Tarif-Schaltflächen öffnen eine Mail an die
Warteliste.
