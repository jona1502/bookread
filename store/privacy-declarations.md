# Store-Datenschutzdeklaration – Arbeitsgrundlage

Vor Einreichung anhand eines Release-Binaries und Netzwerkprotokolls erneut prüfen.

| Datentyp | Erhoben | Mit Identität verknüpft | Zweck | Geteilt |
|---|---:|---:|---|---:|
| Name | Nur Cloudkonto | Ja | Kontoverwaltung | Nein |
| E-Mail-Adresse | Nur Cloudkonto | Ja | Login, Verifikation, Reset, Support | Resend als Auftragsverarbeiter |
| Bibliothek, Lesestatus, Notizen | Nur Cloudkonto | Ja | App-Funktion und Synchronisierung | Nein |
| IP-/Serverprotokolle | Bei API-Nutzung | Indirekt möglich | Sicherheit, Missbrauchsschutz, Betrieb | Cloudflare/Hetzner als Auftragsverarbeiter |
| Absturzdaten (Crash Data) | Ja, bei Abstürzen | Nein | App-Funktion (Stabilität) | Sentry (Functional Software Inc.) als Auftragsverarbeiter |
| Leistungsdaten (Performance Data) | Ja, Stichprobe 10 % | Nein | App-Funktion | Sentry (Functional Software Inc.) als Auftragsverarbeiter |
| Kamera-/Videodaten | Nein | Nein | Barcodeerkennung auf dem Gerät | Nein |

- Keine Werbung, Werbe-ID, Analytics, Standortdaten, Kontakte oder Tracking.
- Transportverschlüsselung per HTTPS; Kontolöschung in der App und unter der öffentlichen Löschseite.
- Im Gastmodus verlassen Bibliotheksdaten und Notizen das Gerät nicht. Nur die ISBN wird für die Metadatensuche an die Bookstate-API übertragen.
- Sentry: Apple-Kategorie Diagnostics (Crash Data, Performance Data), nicht mit dem Nutzer verknüpft, nicht für Tracking, Zweck App-Funktionalität. Keine User-ID, E-Mail oder Request-Bodies; `sendDefaultPii` ist aus, E-Mails und Session-Token werden vor dem Senden entfernt (`src/lib/sentry.ts`).
