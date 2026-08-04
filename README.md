# BookNest

Mobile Buchbibliothek für iOS und Android: ISBN-/QR-Scan, Metadatenabruf,
Lesestatus, Notizen und Synchronisierung über eine eigene Fastify-API.

## Lokaler Start

Voraussetzungen sind Node.js, npm und ein laufendes Docker Desktop.

1. `npm install` ausführen.
2. Mit `npm run dev` den vollständigen Entwicklungsstack starten. Der Befehl
   startet PostgreSQL in Docker, spielt Prisma-Migrationen ein und startet
   Fastify, Expo und die Website parallel.
3. Mit `npm run mobile` ausschließlich Expo starten. In diesem Fall muss eine
   API bereits laufen; standardmäßig wird `http://localhost:3000` verwendet.

`npm run dev` belegt drei Ports: `3000` für die API, `3001` für die Website und
`8081` für den Metro-Bundler.

Für ein echtes Mobilgerät `EXPO_PUBLIC_API_URL` in `.env` auf die LAN-Adresse
des Entwicklungsrechners setzen, beispielsweise `http://192.168.1.20:3000`.

Für Buchmetadaten und die optionale Cover-/Buchrückenerkennung werden die
folgenden ausschließlich serverseitigen Variablen verwendet:

```env
GOOGLE_BOOKS_API_KEY=
OPENAI_API_KEY=
OPENAI_VISION_MODEL=gpt-5.6-luna
```

Fotos werden für die Erkennung mit `store: false` an die OpenAI Responses API
übertragen und von BookNest nicht gespeichert. Fotoerkennung ist pro Nutzer auf
sechs Anfragen pro Minute begrenzt. Erkannte Angaben werden mit Google Books
und Open Library abgeglichen, bevor ein Buch zur Auswahl angeboten wird.

Weitere Befehle:

- `npm run api`: nur die Fastify-API im Watch-Modus
- `npm run db:up`: nur PostgreSQL starten
- `npm run db:down`: PostgreSQL stoppen; das Daten-Volume bleibt erhalten
- `npm run db:migrate -- --name <name>`: neue Prisma-Migration erzeugen
- `npm run db:studio`: Prisma Studio öffnen

Prüfungen: `npm test`, `npm run typecheck` und `npm run lint`.

Die zuletzt geladene Bibliothek wird lokal gecacht. Änderungen und Scans
benötigen in Version 1 eine Internetverbindung.

## Website

Unter `web/` liegt die Produktseite als eigenständiges Next.js-Projekt mit
eigener `node_modules`. Sie ist bewusst nicht als npm-Workspace eingebunden,
damit Metros Modulauflösung für die Expo-App unangetastet bleibt.

`npm run dev` startet die Website auf Port `3001` mit. Einzeln geht es auch:

- `npm run site`: nur die Website im Entwicklungsmodus
- `npm run site:build` und `npm run site:start`: Produktionsbuild und -server
- `npm run site:install`: Abhängigkeiten nachinstallieren; ein `npm install` im
  Wurzelverzeichnis erledigt das über `postinstall` bereits automatisch

Inhalte und Links liegen gebündelt in `web/src/lib/site-config.ts`. Das Ziel
des QR-Codes auf der Startseite kommt aus `NEXT_PUBLIC_EXPO_GO_URL`; die
Vorlage dafür steht in `web/.env.example`. Die Farbwerte in
`web/src/app/globals.css` spiegeln `src/constants/colors.ts` der App.
