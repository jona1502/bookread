# BookNest Website

Produktseite zur BookNest-App. Eigenständiges Next.js-Projekt mit eigener
`node_modules`, bewusst nicht als npm-Workspace eingebunden, damit Metros
Modulauflösung für die Expo-App unangetastet bleibt.

## Befehle

Aus diesem Verzeichnis:

- `npm run dev`: Entwicklungsserver auf Port `3001`
- `npm run build` und `npm run start`: Produktionsbuild und -server
- `npm run lint`: ESLint

Aus dem Wurzelverzeichnis stehen dieselben Befehle als `npm run site`,
`npm run site:build` und `npm run site:start` bereit. Ein `npm run dev` im
Wurzelverzeichnis startet die Website zusammen mit API und Expo.

## Aufbau

- `src/lib/site-config.ts`: sämtliche Texte, Links und Konfiguration
- `src/app/page.tsx`: die sechs Sektionen der Startseite
- `src/components/`: Header und Footer, Phone-Mockup, QR-Code, Icons
- `src/app/globals.css`: Farbtokens, gespiegelt aus `src/constants/colors.ts`
  der App — Änderungen dort sollten hier mitgezogen werden

## Konfiguration

Das Ziel des QR-Codes und der Schaltflächen kommt aus Umgebungsvariablen; die
Vorlage steht in `.env.example`. Ohne `.env.local` greifen die Standardwerte
aus `src/lib/site-config.ts`.

Die Seite rendert vollständig statisch und braucht zur Laufzeit kein
Client-JavaScript; der QR-Code entsteht beim Build als Inline-SVG.
