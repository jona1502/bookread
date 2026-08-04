# BookNest

Mobile Buchbibliothek für iOS und Android: ISBN-/QR-Scan, Metadatenabruf,
Lesestatus, Notizen und Synchronisierung über eine eigene Fastify-API.

## Lokaler Start

Voraussetzungen sind Node.js, npm und ein laufendes Docker Desktop.

1. `npm install` ausführen.
2. Mit `npm run dev` den vollständigen Entwicklungsstack starten. Der Befehl
   startet PostgreSQL in Docker, spielt Prisma-Migrationen ein und startet
   Fastify sowie Expo parallel.
3. Mit `npm run mobile` ausschließlich Expo starten. In diesem Fall muss eine
   API bereits laufen; standardmäßig wird `http://localhost:3000` verwendet.

Für ein echtes Mobilgerät `EXPO_PUBLIC_API_URL` in `.env` auf die LAN-Adresse
des Entwicklungsrechners setzen, beispielsweise `http://192.168.1.20:3000`.

Weitere Befehle:

- `npm run api`: nur die Fastify-API im Watch-Modus
- `npm run db:up`: nur PostgreSQL starten
- `npm run db:down`: PostgreSQL stoppen; das Daten-Volume bleibt erhalten
- `npm run db:migrate -- --name <name>`: neue Prisma-Migration erzeugen
- `npm run db:studio`: Prisma Studio öffnen

Prüfungen: `npm test`, `npm run typecheck` und `npm run lint`.

Die zuletzt geladene Bibliothek wird lokal gecacht. Änderungen und Scans
benötigen in Version 1 eine Internetverbindung.
