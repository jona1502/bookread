# App Store Connect – Ausfüll-Checkliste (iOS)

Reihenfolge entspricht den Bildschirmen in App Store Connect (ASC). Stand: 2026-12. Apple-Formulare ändern sich; Antworten vor dem Absenden mit der aktuellen Oberfläche abgleichen. Texte (Beschreibung, Keywords, Untertitel) stehen in `store/de-DE/` und `store/en-US/`, Screenshots in `store/screenshots/`.

## 1. App-Informationen

| Feld | Wert |
|---|---|
| Name | Bookstate |
| Bundle-ID | `com.muhrindustries.bookstate` (aus `app.json`; in ASC vorher unter Zertifikate, IDs & Profile registrieren, bzw. durch EAS anlegen lassen) |
| SKU | `bookstate-ios` (intern, später nicht änderbar) |
| Primärsprache | Deutsch (de-DE). Zusätzliche Lokalisierung: Englisch (US) |
| Primäre Kategorie | **Bücher** |
| Sekundäre Kategorie | **Produktivität** (alternativ Lebensstil; Produktivität passt zu Bibliothek/Notizen/Lesestatus) |
| Datenschutz-URL | https://bookstate.muhrindustries.com/de/datenschutz |

Begründung Kategorie: Kernfunktion ist ISBN-Scan, Bibliothek und Lesestatus. Nutzer suchen in „Bücher“; dort ist die Konkurrenz thematisch gleich (Buchverwaltung). Produktivität als zweite Kategorie deckt Notizen/Organisation ab.

### Content Rights (Inhaltsrechte)

Frage: „Enthält, zeigt oder greift deine App auf Inhalte von Drittanbietern zu?“

Empfehlung: **Ja**, und bestätigen, dass die nötigen Rechte vorliegen. Grund: Die Server-API holt Titel, Autoren, Beschreibung und Cover-URLs über die ISBN von Google Books und Open Library; die App zeigt diese an. Das sind keine eigenen Inhalte. Rechtsgrundlage: Google Books API (Nutzung nach Google-API-Bedingungen, Quellenhinweis/Link beachten) und Open Library (offene Daten/Cover-API). Die App stellt keine Buchinhalte (Volltexte) bereit.

TODO: Nutzungsbedingungen von Google Books API und Open Library Cover-API einmal gegenlesen (Namensnennung, Caching-Dauer: Server cacht Metadaten in `BookMetadataCache`).

### Altersfreigabe (Fragebogen, aktuelle Fassung mit Ergänzungen von 2025)

Alle Fragen mit **Keine/Nein**, außer wie vermerkt:

| Bereich | Antwort | Anmerkung |
|---|---|---|
| In-App-Steuerungen: Kindersicherung | Nein | nicht vorhanden |
| In-App-Steuerungen: Altersüberprüfung | Nein | nicht vorhanden |
| Unbegrenzter Webzugriff | **Nein** | Siehe unten |
| Nutzergenerierte Inhalte | **Nein** | Notizen sind privat, werden nie anderen Nutzern gezeigt oder geteilt |
| Nachrichten und Chat | Nein | kein Chat, keine Nutzerkommunikation |
| Werbung | Nein | keine Werbung, keine Werbe-ID |
| Medizinische oder Behandlungsinformationen | Keine | |
| Gesundheits- oder Wellness-Themen | Nein | |
| Sexuelle Inhalte oder Nacktheit | Keine | |
| Gewalt: Cartoon/Fantasie, realistisch, anhaltend/drastisch, Waffen | Keine | alle vier |
| Obszönität/derber Humor | Keine | |
| Horror/Angst-Themen | Keine | |
| Alkohol, Tabak, Drogen (Bezug/Verwendung) | Keine | |
| Simuliertes Glücksspiel | Keine | |
| Echtes Glücksspiel | Nein | |
| Wettbewerbe / Gewinnspiele | Keine | |
| Lootboxen/zufallsbasierte Käufe | Nein | |

Erwartetes Ergebnis: **4+**. Keine Altersfreigabe-Überschreibung nötig. Beim Absenden erscheint ggf. die Frage nach Änderungen für Regionen mit eigenen Regeln (z. B. Brasilien); dort greift ebenfalls 4+ ohne Eingaben.

Hinweis zu Buchinhalten: Beschreibungen/Cover kommen von Dritten und könnten theoretisch jugendgefährdende Bücher betreffen. Der Fragebogen fragt aber nach Inhalten der App, nicht nach Metadaten beliebiger Bücher. Kein Handlungsbedarf, aber bewusst entschieden.

**Webzugriff:** Die Links „Datenschutz“, „Impressum“ (`src/app/(tabs)/settings.tsx`) und „Support“ (`mailto:`) laufen über `Linking.openURL`. Das öffnet Safari bzw. das Mail-Programm außerhalb der App. `expo-web-browser` steht zwar in `package.json`, wird aber im Code nicht verwendet (geprüft: keine Treffer in `src/`). Es gibt keine WebView, keine Adressleiste, keine frei eingebbaren URLs. Die verlinkten Seiten gehören der eigenen Domain. Daraus folgt: **kein** unbegrenzter Webzugriff. Sollte später ein In-App-Browser (`openBrowserAsync`) eingebaut werden, bleibt die Antwort Nein, solange nur eigene Seiten geöffnet werden; dann erneut prüfen.

## 2. Preise und Verfügbarkeit

- Preis: **Gratis** (Preisstufe 0).
- In-App-Käufe/Abos: keine. Keine IAP-Produkte anlegen.
- Länder: Empfehlung **alle Länder/Regionen**. Die App ist DE/EN, der Dienst braucht keine Länderbeschränkung. Alternative für kontrollierten Start: DACH plus EU/EWR, UK, USA, Kanada, Australien. China-Festland ggf. abwählen (ICP-Nachweis erforderlich).
- Verfügbarkeit vor Veröffentlichung: Vorbestellung nein.
- Vereinbarungen/Steuern (Business → Vereinbarungen): nur die **Vereinbarung für kostenlose Apps (Free Apps Agreement)** muss aktiv sein. Bank- und Steuerdaten sind nur für kostenpflichtige Apps/IAP nötig; hier nicht erforderlich.
- **EU-Händlerstatus (Digital Services Act, DSA):** Weil das Unternehmen in der EU veröffentlicht und die App im Rahmen einer gewerblichen Tätigkeit anbietet, muss der Account-Inhaber unter Business → Compliance → „Händlerstatus“ erklären, **Händler (Trader)** zu sein. Angeben: Rechtsträger, Anschrift, Telefonnummer, E-Mail. Diese Daten erscheinen auf der Produktseite in den EU-Stores. Ohne Erklärung wird die App in der EU entfernt/nicht veröffentlicht. Telefonnummer und Adresse sollten mit dem Impressum übereinstimmen.
  - TODO: Abstimmen, welche Adresse/Telefonnummer öffentlich sichtbar sein darf (Geschäftsadresse statt Privatadresse).

## 3. App-Datenschutz (Datenschutz-„Nährwertkennzeichnung“)

Frage 1: „Erhebt ihr oder Drittpartner Daten aus dieser App?“ → **Ja**.

Maßgeblich ist die gesamte App inklusive Cloud-Konto, Sentry und Server. Der Gastmodus erhebt nichts (alles bleibt in lokaler SQLite-Datenbank), die Angaben gelten aber für den Cloud-Modus. „Erhoben“ heißt bei Apple: Daten verlassen das Gerät und werden länger als für die Echtzeit-Anfrage gespeichert.

Kein Datentyp wird für **Tracking** genutzt (kein IDFA, keine Werbe-SDKs, kein Datenaustausch mit Datenhändlern). Die Frage nach Tracking daher überall Nein; ATT-Abfrage nicht nötig; `NSUserTrackingUsageDescription` nicht setzen.

| Apple-Kategorie → Datentyp | Erhoben | Mit Nutzer verknüpft | Tracking | Zweck(e) |
|---|---|---|---|---|
| Kontaktinformationen → Name | Ja | Ja | Nein | App-Funktionalität |
| Kontaktinformationen → E-Mail-Adresse | Ja | Ja | Nein | App-Funktionalität (Login, Verifizierung, Passwort-Reset, Support-Kommunikation) |
| Nutzerinhalte → Sonstige Nutzerinhalte | Ja | Ja | Nein | App-Funktionalität (Bibliothek, Lesestatus, Notizen, Cloud-Sync) |
| Kennungen → Nutzer-ID | Ja | Ja | Nein | App-Funktionalität (interne Konto-UUID `User.id`, Sitzungen) |
| Diagnose → Absturzdaten | Ja | **Nein** | Nein | App-Funktionalität (Fehleranalyse/Stabilität) |
| Diagnose → Leistungsdaten | Ja | **Nein** | Nein | App-Funktionalität (Performance-Stichprobe 10 %) |
| Diagnose → Sonstige Diagnosedaten | Nein | | | siehe Hinweis Sentry |
| Standort, Kontakte, Fotos/Videos, Audio, Gesundheit, Finanzen, Browserverlauf, Suchverlauf, Käufe, Nutzungsdaten (Produktinteraktion), Werbedaten, Gerätekennung | **Nein** | | | |
| Sensible Informationen | Nein | | | |

Begründungen:

- **Name/E-Mail:** Pflichtfelder bei Registrierung (`User.name`, `User.email`). Passwort wird nur als Hash gespeichert (`passwordHash`); Passwörter sind laut Apple keine eigene Kategorie, die Übertragung ist durch HTTPS geschützt. Verifizierungs-/Reset-Mails gehen über Resend (Auftragsverarbeiter) → Weitergabe an Auftragsverarbeiter zählt bei Apple nicht als „Tracking“ und muss nicht gesondert deklariert werden, nur die Erhebung.
- **Sonstige Nutzerinhalte:** Bücher (ISBN, Titel, Autoren, Status) und freie Notizen je Konto. Gibt es kein Konto, wird nichts übertragen.
- **Nutzer-ID:** Die Konto-ID und Session-Token werden serverseitig verwaltet und mit dem Konto verknüpft. Konservativ als erhoben deklarieren. Session-Token liegt im iOS-Schlüsselbund (`expo-secure-store`).
- **Sentry (Absturz-/Leistungsdaten):** `src/lib/sentry.ts`: `sendDefaultPii: false`, `tracesSampleRate: 0.1`, `enabled: !__DEV__`, `beforeSend` löscht `user`, `request.data`, Cookies und sensible Header und ersetzt E-Mail-Adressen sowie Bearer-Token. Es wird keine User-ID gesetzt. Deshalb **nicht mit Identität verknüpft**. Zweck: App-Funktionalität (nicht Analytics, da nur Fehlerbehebung/Stabilität). Hinweis: Sentry-Events enthalten Gerätemodell, OS-Version, App-Version; das ist durch Absturz-/Leistungsdaten abgedeckt. Wer streng sein will, setzt zusätzlich „Sonstige Diagnosedaten“ (nicht verknüpft, App-Funktionalität); das ist nicht falsch, aber nicht zwingend.
- **IP-Adresse:** Der API-Server verarbeitet die IP für Rate-Limiting (`@fastify/rate-limit`, im Speicher, kurzlebig) und schreibt sie in Fastify-Zugriffsprotokolle (Standard-Logger loggt `remoteAddress`). Sentry erhält die IP wegen `sendDefaultPii: false` nicht. Apple-Definition: Daten sind nur dann „erhoben“, wenn sie dauerhaft gespeichert oder für andere Zwecke als die Echtzeit-Verarbeitung genutzt werden; Daten, die ausschließlich transient zur Anfragebearbeitung, Missbrauchsabwehr bzw. Sicherheit verarbeitet werden, gelten nicht als erhoben. Es gibt keine eigene Apple-Kategorie „IP-Adresse“; sie fiele unter „Kennungen → Geräte-ID“ nur bei Nutzung als Gerätekennung. Entscheidung: **nicht deklarieren**, solange Logs kurz rotieren und nicht für Profilbildung genutzt werden. Dafür muss die Datenschutzerklärung Server-Logs inkl. IP und Speicherdauer nennen.
  - TODO: Log-Aufbewahrung (Docker-Log-Rotation/nginx) festlegen und in der Datenschutzerklärung nennen. Bei langer Aufbewahrung (> wenige Tage) vorsichtshalber „Kennungen → Geräte-ID“ nicht verknüpft/App-Funktionalität ergänzen oder die Logs kürzen.
- **ISBN an Google Books/Open Library:** Beim Scan sendet der Bookstate-Server (nicht die App) die ISBN an `googleapis.com/books/v1` und `openlibrary.org`. Die ISBN ist kein Nutzerbezug; Nutzer-IP, E-Mail oder ID werden nicht weitergegeben. Daher keine zusätzliche Deklaration. Die App selbst spricht nur mit `api.bookstate.muhrindustries.com`.
- **Kamera:** Nur für Barcodeerkennung auf dem Gerät; Bilder werden weder gespeichert noch hochgeladen → keine Foto-/Videoerhebung. Kameraberechtigungstext steht in `app.json`.
- **Gastmodus:** Alle Daten lokal in SQLite; bei reinem Gastbetrieb wird nichts außer der ISBN-Metadatenabfrage (siehe oben) an den Server geschickt, ohne Kontobezug. Nicht erhoben.
- **Verknüpfung insgesamt:** Alle Konto-Daten sind mit der Identität verknüpft; nur Sentry-Diagnosen nicht.
- **Kontolöschung:** In der App (Einstellungen → Kontodetails) und unter https://bookstate.muhrindustries.com/konto-loeschen. Apple verlangt In-App-Löschung für Apps mit Kontoerstellung (erfüllt). Löschung ist zusätzlich im Browser möglich (`/de/konto`); das ersetzt die In-App-Löschung nicht. Löschung entfernt Konto und Bücher kaskadierend (`onDelete: Cascade`).

Datenschutz-URL (App-Informationen und Datenschutz-Bildschirm): https://bookstate.muhrindustries.com/de/datenschutz. Optional „Datenschutzoptionen“-URL: nicht nötig.

Vorlage der Zusammenfassung, wie sie in der Store-Anzeige erscheint: „Mit dir verknüpfte Daten: Kontaktinformationen, Nutzerinhalte, Kennungen. Nicht mit dir verknüpfte Daten: Diagnose.“ Details: `store/privacy-declarations.md`.

Hinweis Website: Das Konto lässt sich auch auf der Website (Bibliothek, Export, Löschung) verwalten. Die Privacy-Labels gelten nur für die App; die Website-Cookie-Angaben stehen in der Datenschutzerklärung (Abschnitt 10). Ob die Produktbeschreibung das Web-Konto erwähnt, entscheidet der Nutzer (optional). Prüfen: Aussagen wie „nur in der App“ in Beschreibung/Screenshots anpassen, falls vorhanden (aktuell keine gefunden).

## 4. App-Review-Informationen

| Feld | Wert |
|---|---|
| Anmeldung erforderlich | Ja (optional; Gastmodus reicht für alle Kernfunktionen) |
| Benutzername | TODO: Wert von `ADMIN_EMAIL` aus `.env.production` |
| Passwort | TODO: Wert von `ADMIN_PASSWORD` aus `.env.production` (nie ins Repository schreiben) |
| Kontakt Vorname/Nachname | TODO |
| Telefon | TODO (mit Landesvorwahl) |
| E-Mail | TODO (z. B. support@muhrindustries.com) |
| Notizen | Inhalt von `store/review-notes.md` einfügen (Zugang, Scan/manuelle ISBN, Kontolöschung, Links) |
| Anhang | nicht nötig |

Vor Einreichung prüfen: Demo-Konto per Login testen (`server/admin-seed.ts` legt es verifiziert an: `emailVerified` ist wahr, kein Mailabruf nötig). Der Server muss während der Review erreichbar sein (`/health/ready`). Mindestpasswortlänge der Anmeldung beachten: 8 Zeichen.

## 5. Version 1.0

| Feld | Wert |
|---|---|
| Support-URL | https://bookstate.muhrindustries.com/support |
| Marketing-URL | https://bookstate.muhrindustries.com |
| Datenschutz-URL | https://bookstate.muhrindustries.com/de/datenschutz |
| Copyright | `2026 <TODO: Rechtsträger laut Impressum>` (Rechtsträger noch unbekannt; erst nach Anbieterangaben im Impressum einsetzen) |
| Versionsnummer | 1.0.0 (`app.json`) |
| „Was ist neu“ | entfällt bei 1.0 |
| Build | Nach `npx eas-cli build --platform ios --profile production` und `submit` in ASC unter „Build“ auswählen (Verarbeitung dauert, Build-Nummer wird per `autoIncrement` gesetzt) |
| Exportvorschriften | `ITSAppUsesNonExemptEncryption=false` ist gesetzt (nur HTTPS/Standardverschlüsselung) → keine Frage mehr |
| Werbe-ID (IDFA) | **Nein**, wird nicht verwendet (keine Anzeigen, kein Tracking, keine Attribution) |
| Inhaltsrechte | siehe Abschnitt 1 |
| Altersfreigabe | 4+ |
| Veröffentlichung | Empfehlung: **manuell freigeben**, damit die Web-Seiten (Datenschutz, Impressum, Support, Löschseite), Server und Universal Links (AASA mit Team ID) vor Livegang geprüft sind |
| Phasenweise Veröffentlichung | Empfehlung: **Ja** (7 Tage, betrifft nur automatische Updates, nicht Neuinstallationen). Sinnvoll für spätere Updates; bei 1.0 ohne Wirkung auf neue Nutzer, schadet aber nicht |

Vorab-Check Website: `/de/datenschutz`, `/de/impressum`, `/support`, `/konto-loeschen` müssen ohne Platzhalter erreichbar sein (laut `RELEASE.md` sind die Legal-Seiten noch Platzhalter und dürfen nicht veröffentlicht werden).

## 6. Screenshots

- Erforderlich: **6,9"-iPhone-Set** (z. B. 1320 × 2868 px), 3 bis 10 Bilder pro Lokalisierung. Kleinere iPhone-Größen skaliert ASC automatisch.
- Ablage: `store/screenshots/ios/de-DE/` und `store/screenshots/ios/en-US/` (Rohmaterial in `store/screenshots/raw/`).
- **iPad nicht nötig:** `supportsTablet` ist in `app.json` nicht gesetzt, die App ist iPhone-only (Hinweis: In Expo SDK-Standard ist `supportsTablet` ohne Eintrag falsch; vor Einreichung `expo config` kurz prüfen, ob `ios.supportsTablet` nicht doch implizit aktiv wird. Falls ja, sind iPad-Screenshots (13") Pflicht).
- Keine App-Vorschau (Video) nötig.

## 7a. Lizenzvereinbarung (EULA)

Empfehlung: in App Store Connect die **Standard-EULA von Apple** verwenden (unter „App-Informationen“ → „Lizenzvereinbarung“ nichts Eigenes eintragen). Eine eigene EULA ist nicht nötig. Die Nutzungsbedingungen (`web/src/content/legal/agb.ts`, Seite `/de/agb`) verweisen in Abschnitt 10 auf die Apple-Standard-EULA und nennen Apple als Drittbegünstigten. Link zu den Nutzungsbedingungen in die Beschreibung aufnehmen (z. B. „Nutzungsbedingungen: https://bookstate.muhrindustries.com/de/agb“) und/oder in der App verlinken.

Offene Platzhalter in den Nutzungsbedingungen (auf der Seite gelb markiert):

- TODO: `[Anbieter]` (Name/Firma, Anschrift) laut Impressum.
- TODO: `[Mindestalter]` mit der Altersgrenze in der Datenschutzerklärung abstimmen.
- TODO: `[Dauer]` für Beendigung inaktiver Konten (Vorschlag 24 Monate) festlegen oder Klausel streichen.
- TODO: VSBG-Aussage (nicht bereit/verpflichtet) mit dem Impressum abgleichen.
- TODO: Seite `/agb` in Website und App verlinken; anwaltliche Prüfung.

## 7. Offene TODOs

1. Apple Team ID und `ascAppId` in `eas.json` unter `submit.production` eintragen (aktuell leer); Team ID auch in `web/public/.well-known/apple-app-site-association`.
2. Rechtsträger laut Impressum für Copyright-Zeile und DSA-Händlerangaben festlegen.
3. DSA-Händlerstatus in ASC ausfüllen (Name, Adresse, Telefon, E-Mail).
4. Free Apps Agreement aktiv bestätigen.
5. Datenschutzerklärung ist als Entwurf (DE/EN) in `web/src/content/{de,en}.ts` (`legal.datenschutz`) geschrieben, aber noch nicht anwaltlich geprüft. Offene `[TODO ...]`-Platzhalter (auf der Seite gelb markiert): Verantwortlicher/Anschrift laut Impressum, Datenschutzbeauftragte/r, Aufsichtsbehörde, Resend-Region, Hetzner-Standort, AVV mit Hetzner/Cloudflare/Resend/Sentry, DPF-/SCC-Status je Anbieter, Cloudflare-Log-Aufbewahrung, typische Aufbewahrungsdauer der Server-Logs, Sentry-Region/IP-Speicherung/Aufbewahrung, Löschfrist Support-E-Mails, Backup-Speicherort, Cover-Hosts/Rechtsgrundlage, Altersgrenze Kinder. Impressum ist weiterhin Platzhalter; AGB liegen als Entwurf in `web/src/content/legal/agb.ts` (siehe 7a).
6. Sentry: Projekt in EU-Region, DPA abschließen, `EXPO_PUBLIC_SENTRY_DSN` in EAS setzen.
7. Log-Aufbewahrung für API/nginx festlegen (Basis für die IP-Entscheidung in Abschnitt 3). Ist: Docker json-file, 3 x 10 MB je Dienst, nginx-Access-Log mit IP/URL/User-Agent, keine feste Zeitdauer.
8. Review-Demo-Konto: `ADMIN_EMAIL`/`ADMIN_PASSWORD` in `.env.production` setzen, Login testen, Daten in ASC eintragen.
9. Kontaktdaten (Name, Telefon, E-Mail) für App-Review-Informationen.
10. Prüfen, ob `ios.supportsTablet` effektiv aus ist (Abschnitt 6).
11. API-Bedingungen Google Books/Open Library gegenlesen (Content Rights).
12. Produktions-API und Website live (`/health/ready`, Mailversand per Resend verifiziert: SPF/DKIM/DMARC).
13. Datenschutzangaben (Abschnitt 3) nach Release-Build und Netzwerkprotokoll erneut verifizieren; bei neuen SDKs oder Analytics aktualisieren.
14. Review-Notes (`store/review-notes.md`) in ASC einfügen.
15. Cover-Bilder lädt die App direkt von Drittservern (`coverUrl` aus Google Books/Open Library in `book-card.tsx`/`book-editor.tsx`); das widerspricht der Aussage in Abschnitt 6, die App spreche nur mit `api.bookstate.muhrindustries.com`. Entweder Cover über die eigene API proxyen oder Abschnitt 3/6 und Datenschutzerklärung (Abschnitt 5) anpassen.
