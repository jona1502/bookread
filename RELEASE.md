# Bookstate Release Runbook

## Noch extern bereitzustellen

1. Cloudflare-DNS für `bookstate.muhrindustries.com` und `api.bookstate.muhrindustries.com`, Origin-Zertifikat und Hetzner-Firewall einrichten.
2. `.env.production` aus der Vorlage mit zufälligem Datenbankpasswort, Resend-Key und Google-Books-Key erstellen; nie committen.
3. Resend-Domain mit SPF, DKIM und DMARC verifizieren.
4. Vollständige, anwaltlich geprüfte Anbieterangaben, Datenschutztexte und gegebenenfalls Nutzungsbedingungen einsetzen. Die bestehenden Legal-Seiten sind ausdrücklich noch Platzhalter und dürfen nicht veröffentlicht werden.
5. Apple Team ID und Android SHA-256-Zertifikat beschaffen und `apple-app-site-association` sowie `.well-known/assetlinks.json` auf der Website veröffentlichen.
6. EAS-Projekt verknüpfen (`projectId`), Apple `ascAppId` und Google Service Account konfigurieren.
7. Externe Restic-Ablage konfigurieren, täglichen Backup-Job und monatlichen Restore-Test einrichten.

## Deployment

```text
docker compose -f docker-compose.production.yml build
docker compose -f docker-compose.production.yml run --rm migrate
docker compose -f docker-compose.production.yml up -d postgres api web nginx
```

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
