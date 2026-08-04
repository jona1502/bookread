# Bookstate – technischer Umsetzungsplan

## 1. Zielbild

Bookstate wird als mobile iOS-/Android-App mit eigener API und selbst gehosteter
PostgreSQL-Datenbank betrieben. Die bestehende Expo-App, der ISBN-/QR-Scanner,
die Bibliotheksfunktionen und der Offline-Lesecache bleiben erhalten. Die
mobile App kommuniziert ausschließlich mit einer eigenen Fastify-API, die
Better Auth und Prisma verwendet.

```text
Expo Mobile App
      │ HTTPS / JSON
      ▼
Cloudflare DNS / Proxy / WAF
      │
      ▼
Nginx auf Hetzner
      │
      ▼
Fastify API ── Prisma ── PostgreSQL
      │
      ├── Google Books
      ├── Open Library
      └── später Cloudflare R2
```

## 2. Festgelegter Tech-Stack

### Mobile-App

- Expo SDK 57, React Native und TypeScript im Strict Mode
- Expo Router für Navigation und Deep Links
- NativeWind mit stabilem Tailwind CSS 3.4
- React Native Reusables als shadcn-artiges, kopierbares Komponentensystem
- RN Primitives für zugängliche Dialoge, Menüs und Select-Komponenten
- Lucide React Native für Icons
- TanStack Query für Server-State und persistierten Offline-Lesecache
- React Hook Form und Zod für Formulare und Validierung
- Expo Camera für EAN-13-/ISBN- und QR-Erkennung
- Better Auth Expo Client mit `expo-secure-store` für Sessions
- i18next für Deutsch und Englisch

Das originale `shadcn/ui` wird nicht eingebunden, weil dessen Komponenten auf
DOM und Web-Primitives basieren. Benötigte React-Native-Reusables-Komponenten
werden in `packages/ui` übernommen und dort projektspezifisch angepasst.

### Backend

- Node.js LTS und TypeScript
- Fastify 5 als REST-API
- Zod und Fastify Type Provider für Request- und Response-Schemas
- OpenAPI-Dokument aus denselben Schemas
- Better Auth mit E-Mail-/Passwort-Login und Prisma-Adapter
- Prisma ORM und Prisma Migrate
- PostgreSQL 17
- Pino für strukturierte Logs
- Serverseitige Provider-Adapter für Google Books und Open Library

### Infrastruktur

- Docker Compose für lokale Entwicklung und Produktion
- Hetzner-Server als Docker-Host
- Nginx als Reverse Proxy und einziger öffentlich erreichbarer Dienst auf dem
  Hetzner-Server
- Cloudflare als vorgeschalteter DNS-Proxy mit WAF, DDoS-Schutz und TLS
- Cloudflare SSL-Modus `Full (strict)` mit gültigem Origin-Zertifikat für Nginx
- PostgreSQL ausschließlich im internen Docker-Netz ohne veröffentlichten Port
- Persistentes Datenbank-Volume, tägliche verschlüsselte Backups und getesteter
  Restore-Prozess
- Cloudflare R2 erst bei eigenen Cover-Uploads; externe Cover-URLs bleiben im MVP

## 3. Zielstruktur

```text
apps/
  mobile/                 Expo-App
  api/                    Fastify-API
packages/
  contracts/              Gemeinsame Zod-Schemas und API-Typen
  ui/                     React-Native-Reusables-Komponenten und Tokens
prisma/
  schema.prisma
  migrations/
infra/
  docker-compose.yml
  docker-compose.production.yml
  Dockerfile.api
  nginx/
    nginx.conf
    conf.d/api.conf
```

Der bestehende mobile Quelltext wird nach `apps/mobile` verschoben. Prisma und
Datenbankzugriffe dürfen nur aus `apps/api` importiert werden. Mobile und API
verwenden die Schemas aus `packages/contracts`, aber keinen gemeinsam
ausgeführten Servercode.

## 4. Datenmodell

### Better-Auth-Modelle

Better Auth verwaltet mindestens `User`, `Session`, `Account` und
`Verification`. Passwörter oder Session-Tokens werden nie in eigenen
Bookstate-Tabellen gespeichert.

### `Book`

- `id`: UUID
- `userId`: Fremdschlüssel zu `User`, Löschung kaskadiert
- `isbn13`: normalisierte ISBN-13
- `isbn10`: optional
- `title`: Pflichtfeld
- `authors`: String-Array
- `publisher`, `publishedDate`, `language`, `description`, `coverUrl`: optional
- `metadataSource`: `GOOGLE_BOOKS`, `OPEN_LIBRARY` oder `MANUAL`
- `status`: `UNREAD`, `READING`, `READ` oder `PAUSED`
- `notes`: Text, standardmäßig leer
- `createdAt`, `updatedAt`
- Eindeutiger Index auf `(userId, isbn13)`

### `BookMetadataCache`

- `isbn13`: Primärschlüssel
- `payload`: JSON
- `source`: Metadatenquelle
- `fetchedAt`: Zeitpunkt der letzten erfolgreichen Abfrage
- Cache-Laufzeit: 30 Tage

Alle Buchabfragen werden serverseitig auf die User-ID der validierten Session
eingeschränkt. Eine vom Client übertragene `userId` wird niemals zur
Autorisierung verwendet.

## 5. API-Vertrag

Alle Endpunkte liegen unter `/v1`. Fehler verwenden die Form
`{ code: string, message: string, fieldErrors?: Record<string, string[]> }`.

- `GET /v1/books`: Bibliothek des angemeldeten Nutzers
- `GET /v1/books/:id`: einzelnes eigenes Buch
- `GET /v1/books/by-isbn/:isbn13`: Duplikatprüfung
- `POST /v1/books`: Buch anlegen
- `PATCH /v1/books/:id`: Buch, Status oder Notizen bearbeiten
- `DELETE /v1/books/:id`: Buch löschen
- `POST /v1/books/lookup`: Metadaten zu einer validierten ISBN laden
- `DELETE /v1/account`: Konto, Sessions und Bücher dauerhaft löschen
- `GET /health/live`: Prozessstatus
- `GET /health/ready`: Datenbankverbindung und Migrationsstatus
- Better Auth wird unter `/api/auth/*` eingebunden

`POST /v1/books/lookup` normalisiert und validiert die ISBN, prüft zuerst den
Cache, danach Google Books und anschließend Open Library. Sind keine Daten
verfügbar, liefert die API einen manuellen Entwurf mit der ISBN und `found:
false`. Provider-Schlüssel verbleiben ausschließlich auf dem Server.

## 6. Umsetzungsschritte

### Phase 1 – Monorepo und UI-Basis

1. npm Workspaces für `apps/*` und `packages/*` konfigurieren.
2. Expo-App ohne Funktionsänderung nach `apps/mobile` verschieben.
3. NativeWind/Tailwind einrichten und zentrale Tokens für Farben, Abstände,
   Radien und Typografie definieren.
4. React Native Reusables für Button, Input, Textarea, Card, Badge, Dialog,
   Select, Tabs, Toast und Skeleton übernehmen.
5. Vorhandene `StyleSheet`-Basiskomponenten schrittweise durch die neue UI-
   Schicht ersetzen; Scanner-Overlay bleibt eine native Spezialkomponente.

### Phase 2 – API und Datenbank

1. Fastify-App mit Umgebungsvalidierung, Pino, CORS, Security Headers,
   Rate-Limits und globaler Fehlerbehandlung erstellen.
2. PostgreSQL per Docker Compose hinzufügen; Port nur im Development-Profil an
   `127.0.0.1` binden.
3. Prisma-Schema für Auth, Bücher und Metadaten-Cache erstellen.
4. Initiale Prisma-Migration erzeugen und Integrationsdatenbank für Tests
   bereitstellen.
5. Book-Repositories und REST-Endpunkte mit konsequenter User-Isolation bauen.
6. Google-Books-/Open-Library-Lookup in serverseitigen Provider-Adaptern
   implementieren.

### Phase 3 – Authentifizierung

1. Better Auth mit Prisma-Adapter, E-Mail/Passwort, E-Mail-Verifikation,
   Passwort-Reset und Session-Ablauf konfigurieren.
2. Expo-Plugin und SecureStore im Mobile-Client einrichten.
3. Bestehende Login-, Registrierung-, Reset- und Kontolöschungsansichten an den
   Better-Auth-Client anschließen.
4. Geschützte API-Anfragen zentral über einen Client senden, der die Better-
   Auth-Session mitsendet und `401` einheitlich behandelt.
5. Deep Links für Verifikation und Passwort-Reset auf Development, Staging und
   Production begrenzen; keine allgemeinen `exp://*`-Origins in Produktion.

### Phase 4 – Mobile Datenmigration

1. Den neutralen HTTP-Client mit dem vollständigen typisierten API-Vertrag
   verbinden.
2. TanStack-Query-Keys und Offline-Cache beibehalten; Cache-Version beim
   Wechsel des API-Vertrags erhöhen.
3. Scannen, Duplikatprüfung, Lookup, Hinzufügen, Bearbeiten und Löschen gegen
   die neue API verbinden.
4. Offline bleiben Liste und Details lesbar. Schreibaktionen und Scans bleiben
   im MVP onlinepflichtig.
5. Sämtliche End-to-End-Tests gegen Fastify ausführen und erst danach den neuen
   API-Vertrag als stabil markieren.

### Phase 5 – Docker und Deployment

1. Multi-Stage-Dockerfile für die API mit non-root Runtime-User erstellen.
2. Production Compose mit `nginx`, `api` und `postgres` erstellen.
3. Secrets ausschließlich über Hetzner-/Server-Environment bereitstellen;
   keine Secrets im Image oder Repository.
4. Cloudflare-DNS für `api.<domain>` als proxied Record auf die Hetzner-IP
   richten. Nginx terminiert die Origin-TLS-Verbindung und leitet intern an den
   API-Container weiter.
5. Migrationen als kontrollierten Deployment-Schritt mit `prisma migrate
   deploy` vor dem Start der neuen API-Version ausführen.
6. PostgreSQL-Backups täglich außerhalb des Servers speichern, Aufbewahrung
   definieren und einen Restore in einer separaten Datenbank testen.
7. Die Hetzner-Firewall öffnet nur `80` und `443` für Webverkehr sowie einen
   administrativ eingeschränkten SSH-Zugang. Der API-Port und Port `5432`
   bleiben geschlossen.
8. Nginx erhält Request-Größenlimits, Timeouts, Security Header und
   Rate-Limits für besonders sensible Auth-Endpunkte.
9. Healthchecks, Container-Restarts, Log-Rotation und Speicherüberwachung
   aktivieren.

## 7. Sicherheitsregeln

- PostgreSQL ist niemals öffentlich erreichbar.
- Fastify ist nur im internen Docker-Netz erreichbar; sämtlicher externer
  API-Traffic läuft über Cloudflare und Nginx.
- API-, Datenbank-, Better-Auth- und Provider-Secrets werden nicht mit
  `EXPO_PUBLIC_` veröffentlicht.
- Jede Book-Operation kombiniert Datensatz-ID und Session-User-ID in derselben
  Prisma-Abfrage.
- Rate-Limits gelten besonders für Login, Registrierung, Passwort-Reset,
  Metadaten-Lookup und Kontolöschung.
- Eingaben werden serverseitig erneut mit Zod validiert; Mobile-Validierung ist
  nur Benutzerkomfort.
- CORS erlaubt nur die festgelegten Web-Ursprünge. Native Apps verlassen sich
  nicht auf CORS als Sicherheitsmechanismus.
- Logs enthalten keine Passwörter, Session-Cookies, Provider-Schlüssel oder
  vollständigen Reset-Tokens.
- Account-Löschung entfernt Auth-Daten, Sessions und Bücher in einer
  konsistenten Transaktion beziehungsweise über kaskadierende Constraints.

## 8. Test- und Abnahmekriterien

### Automatisierte Tests

- Unit-Tests für ISBN-Prüfung, QR-Auswertung, Provider-Normalisierung und
  gemeinsame Zod-Verträge
- API-Integrationstests gegen temporäres PostgreSQL für Auth und alle
  Book-Endpunkte
- Isolationstest: Nutzer A kann Bücher von Nutzer B weder lesen noch verändern
  oder löschen
- Tests für Duplikate, ungültige ISBN, Provider-Timeouts, Cache-Treffer und
  manuelle Fallbacks
- Mobile-Komponententests für Formulare, Filter, Statusauswahl und Offline-
  Zustände
- End-to-End-Test für Registrierung, Scan, Speichern, Bearbeiten, zweites Gerät
  und Kontolöschung

### Definition of Done

- TypeScript, Lint, Unit-, Integrations- und End-to-End-Tests sind grün.
- Expo Doctor und Android-/iOS-Produktionsbuild bestehen.
- `docker compose up` startet lokal API und PostgreSQL reproduzierbar.
- Eine frische Datenbank wird allein durch Prisma-Migrationen vollständig
  aufgebaut.
- Die App verwendet ausschließlich die eigene Fastify-API.
- Die API ist über `Cloudflare → Nginx` erreichbar, während Fastify- und
  PostgreSQL-Ports am Hetzner-Origin nicht öffentlich exponiert sind.
- Backup und Restore wurden dokumentiert und praktisch getestet.

## 9. Nicht im ersten Umbau enthalten

- Soziale Funktionen und geteilte Bibliotheken
- Ausleihverwaltung
- Mehrere physische Exemplare derselben ISBN
- Offline-Schreibwarteschlange mit Konfliktauflösung
- Eigene Cover-Uploads und R2-Anbindung
- Kubernetes oder horizontale Skalierung

Diese Funktionen werden erst nach dem stabilen Hetzner-Deployment geplant.
