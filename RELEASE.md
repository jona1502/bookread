# Bookstate Release Runbook

## Noch extern bereitzustellen

1. Cloudflare-DNS für `bookstate.muhrindustries.com` und `api.bookstate.muhrindustries.com`, Origin-Zertifikat und Hetzner-Firewall einrichten.
2. `.env.production` aus der Vorlage mit zufälligem Datenbankpasswort, Resend-Key und Google-Books-Key erstellen; nie committen.
3. Resend-Domain mit SPF, DKIM und DMARC verifizieren.
4. Vollständige, anwaltlich geprüfte Anbieterangaben, Datenschutztexte und gegebenenfalls Nutzungsbedingungen einsetzen. Die bestehenden Legal-Seiten sind ausdrücklich noch Platzhalter und dürfen nicht veröffentlicht werden.
5. Apple Team ID und Android SHA-256-Zertifikat beschaffen und `apple-app-site-association` sowie `.well-known/assetlinks.json` auf der Website veröffentlichen.
6. EAS-Projekt verknüpfen (`projectId`), Apple `ascAppId` und Google Service Account konfigurieren.
7. In `eas.json` unter `submit.production` die iOS-Werte `ascAppId` und `appleTeamId` eintragen (aktuell leer).
8. Review-Konto: `ADMIN_EMAIL` und `ADMIN_PASSWORD` in `.env.production` setzen, damit das verifizierte Konto angelegt wird; Zugangsdaten in App Store Connect im Feld „Anmeldeinformationen“ hinterlegen (siehe `store/review-notes.md`).
9. Externe Restic-Ablage konfigurieren, täglichen Backup-Job und monatlichen Restore-Test einrichten.

## Universal Links / App Links

1. In `web/public/.well-known/apple-app-site-association` den Platzhalter `TEAMID` durch die Apple Team ID ersetzen.
2. In `web/public/.well-known/assetlinks.json` `REPLACE_WITH_ANDROID_SHA256` durch den SHA-256-Fingerabdruck des Android-Signaturzertifikats ersetzen.
3. Website neu bauen und deployen, dann prüfen:

```text
curl -sI https://bookstate.muhrindustries.com/.well-known/apple-app-site-association
```

Erwartet: `HTTP/2 200`, `content-type: application/json`, keine Weiterleitung (kein 301/302). Dasselbe für `assetlinks.json`.

## Deployment

```text
docker compose -f docker-compose.production.yml build
docker compose -f docker-compose.production.yml run --rm migrate
docker compose -f docker-compose.production.yml up -d postgres api web nginx
```

`NEXT_PUBLIC_SITE_URL` und `NEXT_PUBLIC_WAITLIST_EMAIL` werden beim Build der Website eingebacken (Build-Argumente, Standardwerte in `docker-compose.production.yml`); nach einer Änderung `web` neu bauen.

`API_URL` (Server-seitig, nur zur Laufzeit gelesen) zeigt für die Website auf die API; im Compose-Setup `http://api:3000` (in `docker-compose.production.yml` gesetzt, `web` hängt von `api` ab). Lokal steht der Wert in `web/.env.example` (`http://localhost:3000`).

Angemeldeter Webbereich: Das Sitzungs-Token liegt im httpOnly-Cookie `bs_session` (secure in Produktion, SameSite=Lax, Pfad `/`, 7 Tage). Neue Routen: `/{de,en}/anmelden`, `/registrieren`, `/passwort-vergessen`, geschützt `/{de,en}/bibliothek` und `/{de,en}/konto` (ohne Cookie Weiterleitung zur Anmeldung), `/api/session` (Sitzungsstatus für die Kopfzeile) sowie die Mail-Links `/auth/verify-email` und `/auth/reset-password`, die jetzt im Browser funktionieren. Die Sign-in-Anfrage sendet `client: "web"`; die API muss das akzeptieren. nginx reicht `Host` und `X-Real-IP` bereits durch, daher ist keine `serverActions.allowedOrigins`-Konfiguration nötig.

Danach `/health/live`, `/health/ready`, Website, Verifikationsmail, Resetmail, Deep-Link-Fallback und Kontolöschung prüfen.

## Mobile Release

```text
npx expo-doctor
npm run typecheck
npm run lint
npm test
npx eas-cli build --platform all --profile production
npx eas-cli submit --platform ios --profile production
```

Die erste Android-Version wird manuell als AAB in den internen Track hochgeladen; danach Closed Test beziehungsweise Production Access durchführen. Storetexte liegen unter `store/de-DE`.

## Sentry (Crash-Reporting)

- Sentry-Projekt anlegen, EU-Region empfohlen (de.sentry.io, DSGVO).
- EAS-Umgebungsvariablen setzen: `EXPO_PUBLIC_SENTRY_DSN`, `SENTRY_AUTH_TOKEN` (Secret), `SENTRY_ORG`, `SENTRY_PROJECT`. Das Config-Plugin liest Organisation und Projekt aus `SENTRY_ORG`/`SENTRY_PROJECT`; für die EU-Region zusätzlich `SENTRY_URL=https://de.sentry.io/`.
- Ohne `EXPO_PUBLIC_SENTRY_DSN` ist Sentry inaktiv. Ohne `SENTRY_AUTH_TOKEN` schlägt der Source-Map-Upload fehl; lokal/CI dann `SENTRY_DISABLE_AUTO_UPLOAD=true` setzen.
- Sentry meldet nur in Release-Builds (`enabled: !__DEV__`).
- Die Datenschutzerklärung muss Sentry (Functional Software Inc.) als Auftragsverarbeiter nennen; AVV/DPA mit Sentry abschließen.
