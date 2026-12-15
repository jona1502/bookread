# Store-Datenschutzdeklaration – Arbeitsgrundlage

Vor Einreichung anhand eines Release-Binaries und Netzwerkprotokolls erneut prüfen. Maßgebliche Zuordnung zu Apples Kategorien: `store/app-store-connect.md`, Abschnitt 3.

## Apple-Datenschutzangaben (App Store)

Tracking: **Nein** (kein IDFA, keine Werbe-SDKs, keine Weitergabe an Datenhändler).

| Apple-Datentyp | Erhoben | Mit Identität verknüpft | Tracking | Zweck |
|---|---:|---:|---:|---|
| Kontaktinformationen: Name | Ja (nur Cloudkonto) | Ja | Nein | App-Funktionalität |
| Kontaktinformationen: E-Mail-Adresse | Ja (nur Cloudkonto) | Ja | Nein | App-Funktionalität (Login, Verifikation, Reset, Support) |
| Nutzerinhalte: Sonstige Nutzerinhalte (Bücher, Lesestatus, Notizen) | Ja (nur Cloudkonto) | Ja | Nein | App-Funktionalität (Synchronisierung) |
| Kennungen: Nutzer-ID (Konto-UUID, Sitzung) | Ja (nur Cloudkonto) | Ja | Nein | App-Funktionalität |
| Diagnose: Absturzdaten | Ja, bei Abstürzen | Nein | Nein | App-Funktionalität (Stabilität) |
| Diagnose: Leistungsdaten | Ja, Stichprobe 10 % | Nein | Nein | App-Funktionalität |
| Fotos/Videos (Kamera) | Nein | Nein | Nein | nur Barcodeerkennung auf dem Gerät |
| Standort, Kontakte, Gesundheit, Finanzen, Suchverlauf, Nutzungsdaten, Werbedaten | Nein | | | |

## Datenflüsse im Detail

| Daten | Wann | Empfänger / Rolle | Anmerkung |
|---|---|---|---|
| Name, E-Mail | Registrierung (Cloudkonto) | Bookstate-API (Hetzner, hinter Cloudflare) | Gespeichert in PostgreSQL |
| Passwort | Registrierung/Anmeldung | Bookstate-API | Nur als Hash (`passwordHash`) gespeichert; Übertragung per HTTPS |
| Sitzungs- und Verifikations-/Reset-Token | Anmeldung, Mails | Bookstate-API | Nur als Hash (`tokenHash`) in der Datenbank; Token auf dem Gerät im Schlüsselbund (`expo-secure-store`) |
| E-Mail-Adresse, Name, Link | Verifikations-/Reset-Mails | Resend (Auftragsverarbeiter) | Nur transaktionale Mails |
| Bibliothek, Lesestatus, Notizen | Nutzung mit Cloudkonto | Bookstate-API | Kaskadenlöschung mit dem Konto |
| ISBN | Scan/manuelle Eingabe, Metadatensuche | Bookstate-API → Google Books und Open Library (vom Server aus) | Ohne Nutzerbezug (keine IP, E-Mail oder ID an Dritte); Ergebnis wird in `BookMetadataCache` zwischengespeichert. Die App ruft die Drittdienste nicht direkt auf |
| IP-Adresse, Zugriffsprotokolle | Jede API-Anfrage | Bookstate-API, nginx, Cloudflare/Hetzner (Auftragsverarbeiter) | Rate-Limiting (kurzlebig, im Speicher) und Serverlogs für Sicherheit/Betrieb. Nicht als „erhoben“ deklariert, solange nur transient/kurz zur Missbrauchsabwehr genutzt; Aufbewahrung festlegen und in der Datenschutzerklärung nennen |
| Absturz-/Leistungsdaten | Release-Builds | Sentry (Functional Software Inc., EU-Region empfohlen) als Auftragsverarbeiter | `sendDefaultPii: false`, keine User-ID, `user`, Request-Bodies, Cookies, Auth-Header entfernt, E-Mails und Bearer-Token geschwärzt (`src/lib/sentry.ts`); Traces-Stichprobe 10 % |
| Kamerabild | Scannen | nur Gerät | Barcodeerkennung lokal, Bilder werden weder gespeichert noch übertragen |

## Hinweise

- Keine Werbung, Werbe-ID, Analytics, Standortdaten, Kontakte oder Tracking.
- Transportverschlüsselung per HTTPS; Kontolöschung in der App (Einstellungen → Kontodetails) und unter der öffentlichen Löschseite https://bookstate.muhrindustries.com/konto-loeschen.
- Im Gastmodus verlassen Bibliotheksdaten und Notizen das Gerät nicht. Es wird nur die ISBN für die Metadatensuche an die Bookstate-API übertragen (ohne Kontobezug); der Server fragt damit Google Books und Open Library ab. Cover-Bilder lädt die App direkt von den Bildservern dieser Anbieter; dabei sehen diese die IP-Adresse des Geräts (kein Kontobezug, kein Tracking, keine Erhebung durch Bookstate).
- Sentry: Apple-Kategorie Diagnose (Absturzdaten, Leistungsdaten), nicht mit dem Nutzer verknüpft, nicht für Tracking, Zweck App-Funktionalität.
- Offen: Datenschutzerklärung muss Sentry (AVV/DPA), Resend, Hosting, Google Books/Open Library, Server-Logs inkl. IP mit Speicherdauer nennen.

## Website / Web-Konto

- Die Website bietet Anmeldung, Registrierung, Passwort-Reset (inkl. Mail-Links im Browser) und einen Bibliotheks-/Kontobereich (`web/src/app/[lang]/(account)/**`, `web/src/lib/server/session.ts`).
- Cookie: genau eines, `bs_session` (httpOnly, SameSite=Lax, Secure in Produktion, max. 7 Tage), enthält das Sitzungstoken. Unbedingt erforderlich: § 25 Abs. 2 Nr. 2 TDDDG (keine Einwilligung), Art. 6 Abs. 1 lit. b DSGVO. Öffentliche Seiten setzen keine Cookies. Kein Tracking, keine Analytics.
- Sitzungen: Web `WEB_SESSION_TTL_DAYS` (Standard 7), App 30 Tage (`server/index.ts`).
- Der Next.js-Server leitet Anfragen server-zu-server an die API weiter und gibt die Client-IP für das Rate-Limiting mit. Gleiche Auftragsverarbeiter (Hetzner, Cloudflare), keine neuen Dritten.
- Cover im Web-Konto lädt der Browser direkt von Google Books / Open Library (IP sichtbar), wie in der App.
- Datenexport (JSON/CSV, Art. 20 DSGVO) im Web-Konto und über `GET /v1/account/export`; die App bietet keinen Export. Kontolöschung zusätzlich im Browser (`/de/konto`).
- Apple-Angaben (Abschnitt oben) bleiben unverändert: Sie beziehen sich nur auf die App-Binary und deren Datenerhebung. Die Website fällt nicht unter die App-Store-Labels; dieselben Kontodaten sind dort bereits als „mit Identität verknüpft“ deklariert. Web-Cookie und Web-Zugriff sind in der Datenschutzerklärung abgedeckt (Abschnitte 4, 10, 11, 14).
- Offen: Rechtsgrundlage Cover-Abruf (Google, USA) und weitere [TODO] der Datenschutzerklärung bleiben bestehen.
