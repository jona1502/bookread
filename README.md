# Bookstate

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

Für Buchmetadaten kann der folgende ausschließlich serverseitige API-Schlüssel
verwendet werden:

```env
GOOGLE_BOOKS_API_KEY=
```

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

Die Website tritt unter dem Namen **Bookstate** auf. Die App heißt im Code
weiterhin `Bookstate` — der Name ist bisher nur auf der Website umgestellt.

`npm run dev` startet die Website auf Port `3001` mit. Einzeln geht es auch:

- `npm run site`: nur die Website im Entwicklungsmodus
- `npm run site:build` und `npm run site:start`: Produktionsbuild und -server
- `npm run site:install`: Abhängigkeiten nachinstallieren; ein `npm install` im
  Wurzelverzeichnis erledigt das über `postinstall` bereits automatisch

Die Seite gibt es auf Deutsch und Englisch unter `/de` und `/en`; `/` leitet
auf `/de` weiter. Die Texte beider Sprachen liegen in `web/src/content/`.

Der QR-Code für Expo Go liegt auf der unverlinkten Seite `/de/beta` und liest
sein Ziel aus `NEXT_PUBLIC_EXPO_GO_URL`; die Vorlage steht in
`web/.env.example`. Details in `web/README.md`.
