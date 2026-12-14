import { agb } from "@/content/legal/agb";
import { impressum } from "@/content/legal/impressum";
/**
 * Deutsche Fassung aller Texte. Diese Datei ist die Referenz: `en.ts` muss
 * dieselbe Form haben, sonst schlägt der Typecheck fehl.
 */
export const de = {
  locale: "de",
  localeName: "Deutsch",

  meta: {
    tagline: "Dein Regal. Immer dabei.",
    description:
      "Bookstate scannt deine Bücher in Sekunden und macht aus deinem Regal eine durchsuchbare Bibliothek — mit Lesestatus, Notizen und allem, was du besitzt.",
  },

  nav: {
    links: [
      { href: "#funktionen", label: "Funktionen" },
      { href: "#fragen", label: "Fragen" },
    ],
    cta: "Kostenlos starten",
    switchLabel: "Sprache wählen",
  },

  hero: {
    ctaPrimary: "Kostenlos starten",
    ctaSecondary: "Funktionen ansehen",
    proof: [
      "Kostenlos nutzbar",
      "Keine Werbung",
      "Keine Weitergabe deiner Daten",
    ],
  },

  problems: {
    eyebrow: "Warum",
    title:
      "Ein Regal ist ein schönes Möbelstück und ein schlechtes Verzeichnis.",
    lead: "Es sieht gut aus, aber es beantwortet keine Frage. Genau da setzt Bookstate an.",
    items: [
      {
        title: "Hab ich das schon?",
        body: "Im Buchladen, vor dem Regal, ohne Netz im Kopf. Zwei Exemplare desselben Titels sind teurer als jedes Abo.",
      },
      {
        title: "Verliehen und vergessen.",
        body: "Irgendwer hat es. Nur wer, weißt du nicht mehr — und fragen willst du auch nicht.",
      },
      {
        title: "Angefangen, weggelegt.",
        body: "Drei Bücher gleichzeitig, keins zu Ende. Welches lag nochmal auf Seite 80?",
      },
    ],
  },

  steps: {
    eyebrow: "So funktioniert's",
    title: "Vom Regal in die Bibliothek, in drei Schritten",
    items: [
      {
        number: "01",
        title: "Scannen",
        body: "Halte den Barcode auf der Rückseite in die Kamera. Bookstate erkennt EAN-13 und QR-Codes live, ohne Auslöser.",
      },
      {
        number: "02",
        title: "Bestätigen",
        body: "Titel, Autor, Verlag, Sprache und Cover sind sofort da. Ein Blick, ein Tipp — und das Buch steht im Regal.",
      },
      {
        number: "03",
        title: "Wiederfinden",
        body: "Suchen, filtern, sortieren. Lesestatus setzen, Notizen schreiben. Auch ohne Verbindung lesbar.",
      },
    ],
  },

  features: {
    eyebrow: "Funktionen",
    title: "Gebaut für Menschen, die zu viele Bücher haben",
    lead: "Keine sozialen Feeds, keine Empfehlungsalgorithmen, keine Leseziele. Bookstate verwaltet, was dir gehört.",
    items: [
      {
        icon: "barcode",
        eyebrow: "Scannen",
        title: "Ein Buch pro Sekunde",
        body: "Kein Abtippen von dreizehnstelligen Nummern. Die Kamera liest den Barcode im Vorbeigehen und prüft die ISBN gleich auf Gültigkeit. Ein ganzes Regal ist in wenigen Minuten erfasst.",
        points: [
          "EAN-13 und QR-Code",
          "Erkennung ohne Auslöser",
          "Warnung bei Duplikaten",
        ],
      },
      {
        icon: "sparkle",
        eyebrow: "Synchronisierung",
        title: "Lokal starten, später synchronisieren.",
        body: "Nutze Bookstate sofort als Gast. Wenn du später ein Konto erstellst, kannst du deine lokale Bibliothek nach einer Konfliktprüfung sicher übernehmen.",
        points: [
          "Gastmodus ohne Konto",
          "Bestätigter Datenimport",
          "Synchron auf mehreren Geräten",
        ],
      },
      {
        icon: "bookmark",
        eyebrow: "Ordnung",
        title: "Sortiert, wie du denkst",
        body: "Ungelesen, Lese ich, Gelesen, Pausiert. Dazu Notizen an jedem Buch — für Zitate, Gedanken oder den Namen der Person, die es gerade hat.",
        points: [
          "Vier Lesestatus als Filter",
          "Volltextsuche über alles",
          "Notizen pro Buch",
        ],
      },
    ],
    strip: [
      "Offline lesbar",
      "Deutsch und Englisch",
      "Kein Tracking",
      "Konto jederzeit löschbar",
    ],
  },

  faq: {
    eyebrow: "Fragen",
    title: "Was Leute vor der Anmeldung wissen wollen",
    items: [
      {
        question: "Brauche ich ein Konto?",
        answer:
          "Nein. Im Gastmodus bleibt deine Bibliothek auf deinem Gerät. Ein verifiziertes Konto brauchst du nur, wenn du deine Bücher sichern und auf mehreren Geräten synchronisieren möchtest.",
      },
      {
        question: "Was passiert beim Abmelden?",
        answer:
          "Deine Cloudbibliothek bleibt in deinem Konto. Melde dich erneut an, um sie zu öffnen; eine Gastbibliothek auf dem Gerät bleibt davon getrennt.",
      },
      {
        question: "Kann ich meine Daten löschen?",
        answer:
          "Ja. Du kannst dein Konto und die gesamte Cloudbibliothek jederzeit dauerhaft direkt in der App löschen.",
      },
      {
        question: "Brauche ich eine Internetverbindung?",
        answer:
          "Zum Lesen nicht. Deine zuletzt geladene Bibliothek bleibt offline verfügbar. Neue Bücher scannen und Änderungen speichern brauchen Verbindung.",
      },
      {
        question: "Verfolgt Bookstate mein Verhalten?",
        answer:
          "Nein. Version 1 enthält weder Werbe- noch Analyse-SDKs und verwendet keine Werbe-ID.",
      },
      {
        question: "Gibt es die App schon?",
        answer:
          "Noch nicht im Store. Wir bauen gerade die letzten Teile und suchen Leute, die früh mitlesen wollen. Trag dich in die Warteliste ein, dann melden wir uns.",
      },
    ],
  },

  trust: {
    eyebrow: "Datenschutz",
    title: "Deine Bibliothek verrät viel über dich",
    lead: "Deshalb bleibt sie auf eigener Infrastruktur und verlässt sie nur, wenn es technisch nötig ist.",
    items: [
      {
        title: "Keine Werbung, kein Weiterverkauf",
        body: "Bookstate enthält in Version 1 weder Werbung noch Tracking. Deine Bibliothek wird nicht verkauft oder für Werbeprofile verwendet.",
      },
      {
        title: "Kein Tracker in der App",
        body: "Kein Analytics-SDK, keine Werbe-ID, kein Verhaltensprofil. Die App spricht nur mit unserem eigenen Server.",
      },
      {
        title: "Löschen heißt löschen",
        body: "Eine Kontolöschung entfernt Konto, Sitzungen und alle Bücher in einem Zug. Ohne Rückfrage per Mail, ohne Restbestände.",
      },
    ],
  },

  finalCta: {
    title: "Schreib dein Regal einmal ab. Danach nie wieder.",
    body: "Bookstate ist noch nicht im Store. Trag dich ein, dann bekommst du Bescheid, sobald es losgeht.",
    cta: "Auf die Warteliste",
    note: "Eine Mail zum Start. Sonst nichts.",
  },

  footer: {
    blurb:
      "Deine Bücher, erfasst in Sekunden und durchsuchbar bis zur letzten Notiz.",
    groups: [
      {
        group: "Produkt",
        items: [
          { href: "#funktionen", label: "Funktionen" },
          { href: "#fragen", label: "Häufige Fragen" },
        ],
      },
      {
        group: "Rechtliches",
        items: [
          { href: "/impressum", label: "Impressum" },
          { href: "/datenschutz", label: "Datenschutz" },
          { href: "/agb", label: "Nutzungsbedingungen" },
        ],
      },
    ],
    rights: "Für iOS und Android.",
  },

  /* Beschriftungen in den CSS-Ausschnitten und im Telefon-Mockup. */
  visuals: {
    scanDetected: "ISBN 978-3-458-17376-3 erkannt",
    whichBook: "Welches Buch ist es?",
    veryLikely: "Sehr sicher",
    possible: "Möglich",
    autoFilled: "Automatisch übernommen",
    fields: [
      { label: "Titel", value: "Die Verwandlung" },
      { label: "Autor", value: "Franz Kafka" },
      { label: "Verlag", value: "Insel Verlag" },
      { label: "Erschienen", value: "2019" },
      { label: "Sprache", value: "Deutsch" },
    ],
    noteLabel: "Notiz",
    noteText:
      "Seite 80 — an Marie verliehen, März. Zweiter Teil deutlich stärker als der Anfang.",
    searchTerm: "kafka",
    filters: ["Alle", "Ungelesen", "Lese ich", "Gelesen", "Pausiert"],
  },

  phone: {
    library: "Bibliothek",
    booksCount: "128 Bücher",
    search: "Titel, Autor oder ISBN suchen",
    filters: ["Alle", "Ungelesen", "Lese ich", "Gelesen", "Pausiert"],
    tabs: ["Bibliothek", "Scannen", "Einstellungen"],
    scrollHint: "In der Vorschau scrollen",
    statusLabels: {
      unread: "Ungelesen",
      reading: "Lese ich",
      read: "Gelesen",
      paused: "Pausiert",
    },
    books: [
      { title: "Die Verwandlung", author: "Franz Kafka", status: "reading" },
      { title: "Der Steppenwolf", author: "Hermann Hesse", status: "read" },
      {
        title: "Faust. Eine Tragödie",
        author: "J. W. von Goethe",
        status: "unread",
      },
      { title: "Effi Briest", author: "Theodor Fontane", status: "read" },
      { title: "Der Process", author: "Franz Kafka", status: "paused" },
      { title: "Buddenbrooks", author: "Thomas Mann", status: "reading" },
      {
        title: "Die Leiden des jungen Werther",
        author: "J. W. von Goethe",
        status: "read",
      },
      { title: "Der Zauberberg", author: "Thomas Mann", status: "unread" },
      {
        title: "Also sprach Zarathustra",
        author: "Friedrich Nietzsche",
        status: "paused",
      },
      { title: "Siddhartha", author: "Hermann Hesse", status: "read" },
      {
        title: "Michael Kohlhaas",
        author: "Heinrich von Kleist",
        status: "unread",
      },
      { title: "Der Schimmelreiter", author: "Theodor Storm", status: "read" },
      { title: "Emilia Galotti", author: "G. E. Lessing", status: "unread" },
      { title: "Der Sandmann", author: "E. T. A. Hoffmann", status: "reading" },
    ],
  },

  legal: {
    noticeTitle: "Diese Seite ist noch nicht ausgefüllt",
    noticeBody:
      "Vor dem Start muss hier ein geprüfter Text stehen. Die folgende Liste ist eine Gedächtnisstütze, kein Rechtsrat und keine vollständige Aufzählung.",
    impressum: impressum.de,
    datenschutz: {
      title: "Datenschutzerklärung",
      intro:
        "Informationen zur Verarbeitung personenbezogener Daten nach Art. 13 und 14 DSGVO für die Bookstate-App (iOS und Android), die Website bookstate.muhrindustries.com und die Schnittstelle api.bookstate.muhrindustries.com.",
      draft:
        "Entwurf zur rechtlichen Prüfung. Angaben in eckigen Klammern [...] sind noch zu ergänzen.",
      updated: "Stand: Dezember 2026",
      sections: [
        {
          title: "1. Verantwortlicher",
          paragraphs: [
            "Verantwortlich im Sinne der DSGVO ist:",
            "[Name/Firma laut Impressum]\n[Anschrift laut Impressum]\nE-Mail: support@muhrindustries.com\nDatenschutzanfragen: privacy@muhrindustries.com",
            "[TODO: Datenschutzbeauftragte/r, falls benannt, mit Kontaktdaten; sonst Satz streichen.]",
          ],
        },
        {
          title: "2. Überblick",
          paragraphs: [
            "Bookstate ist eine App, mit der du Bücher per ISBN-Barcode erfasst und eine Bibliothek mit Lesestatus und Notizen führst. Du kannst die App ohne Konto (Gastmodus) oder mit Konto nutzen. Mit einem Konto kannst du deine Bibliothek zusätzlich im Browser auf der Website ansehen und verwalten. Wir verarbeiten nur die Daten, die dafür nötig sind.",
            "Wir setzen keine Werbung, keine Werbe-IDs und keine Analyse- oder Tracking-Dienste ein. Die Website setzt nur ein technisch notwendiges Cookie für die Anmeldung im Web-Konto (siehe Abschnitt 10). Wir geben deine Daten nicht zu Werbezwecken weiter und verkaufen sie nicht.",
          ],
        },
        {
          title: "3. Nutzung ohne Konto (Gastmodus)",
          paragraphs: [
            "Im Gastmodus bleibt deine Bibliothek ausschließlich auf deinem Gerät (lokale Datenbank und lokaler App-Speicher). Wir erhalten diese Daten nicht und haben keinen Zugriff darauf. Du entfernst sie, indem du die App oder ihre Daten löschst.",
            "Auch im Gastmodus fragt die App für einen gescannten Barcode die Buchdaten über unseren Server ab (siehe Abschnitt 5). Dabei fallen technisch Verbindungsdaten an (siehe Abschnitt 8).",
            "Erstellst du später ein Konto, kannst du deine lokale Bibliothek übernehmen. Erst dann werden diese Bücher und Notizen an unseren Server übertragen.",
          ],
        },
        {
          title: "4. Konto",
          paragraphs: [
            "Für ein Konto verarbeiten wir die folgenden Daten:",
          ],
          bullets: [
            "Name und E-Mail-Adresse,",
            "dein Passwort ausschließlich als Hash (scrypt mit Salt); das Klartextpasswort speichern wir nicht,",
            "Status der E-Mail-Bestätigung sowie Zeitpunkte der Anlage und der letzten Änderung des Kontos,",
            "Sitzungen: ein Hash des Sitzungstokens, das Ablaufdatum und die Art des Zugriffs (App oder Website). In der App liegt das Token auf deinem Gerät im sicheren Speicher (iOS-Schlüsselbund bzw. Android Keystore über expo-secure-store), im Browser in einem Cookie (siehe Abschnitt 10). App-Sitzungen laufen nach 30 Tagen ab, Sitzungen im Web-Konto nach 7 Tagen,",
            "Tokens zur E-Mail-Bestätigung und zum Zurücksetzen des Passworts, ebenfalls nur als Hash, mit Ablaufdatum,",
            "deine Bibliothek: siehe Abschnitt 5.",
          ],
          after: [
            "Zweck: Bereitstellung des Kontos, Anmeldung, Synchronisierung deiner Bibliothek und Schutz vor Missbrauch. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Vertrag bzw. vorvertragliche Maßnahmen). Ohne diese Angaben können wir kein Konto bereitstellen.",
            "Du kannst dein Konto in der App und im Browser auf der Website nutzen. Beide Zugänge greifen auf dieselben Kontodaten zu. Die Website leitet deine Anfragen dazu von ihrem Server an unsere Schnittstelle weiter (Server-zu-Server, innerhalb derselben Hosting-Infrastruktur); dabei übergibt sie auch deine IP-Adresse, damit die Schnittstelle Anfragen pro IP-Adresse begrenzen kann (siehe Abschnitt 8). Es kommen keine zusätzlichen Dienstleister hinzu.",
            "Die App speichert zudem einen Zwischenspeicher deiner abgerufenen Daten auf dem Gerät, damit sie schneller startet. Er wird beim An- und Abmelden geleert.",
          ],
        },
        {
          title: "5. Buchdaten und Metadatenabruf",
          paragraphs: [
            "Im Konto speichern wir pro Buch ISBN, Titel, Autoren, Verlag, Erscheinungsdatum, Sprache, Beschreibung, Cover-Adresse, Quelle der Daten, deinen Lesestatus und deine Notizen. Notizen sind privat und werden nie anderen Nutzern gezeigt. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO.",
            "Zum Nachschlagen eines Buchs sendet die App die ISBN an unseren Server. Dieser fragt die ISBN bei Google Books (Google) und bei Open Library (Internet Archive) ab. Dabei wird nur die ISBN übermittelt, nebst technisch nötigen Angaben des Servers (Server-IP-Adresse, bei Google ggf. ein API-Schlüssel, bei Open Library eine Kontaktkennung des Dienstes). Deine IP-Adresse und deine Kontodaten werden an diese Anbieter nicht weitergegeben. Die Ergebnisse speichern wir zur Entlastung der Anbieter in einem Zwischenspeicher (bis zu 30 Tage bei Treffern, 24 Stunden bei Nichttreffern); dieser enthält keine personenbezogenen Daten.",
            "Cover-Bilder lädt die App bzw. dein Browser (in der Bibliothek im Web-Konto) direkt von der im Buchdatensatz hinterlegten Adresse (in der Regel Server von Google bzw. Open Library). Dabei erfahren diese Anbieter deine IP-Adresse und technische Verbindungsdaten. Rechtsgrundlage: Art. 6 Abs. 1 lit. b bzw. f DSGVO (Anzeige der Cover als Teil der App-Funktion). [TODO: Prüfen, welche Cover-Hosts tatsächlich vorkommen, und ob ein Cover-Proxy gewünscht ist.]",
          ],
        },
        {
          title: "6. Kamera",
          paragraphs: [
            "Die App fragt die Berechtigung für die Kamera ab, um ISBN-Barcodes zu scannen. Die Kamerabilder werden nur auf dem Gerät ausgewertet, nicht gespeichert und nicht übertragen. Übermittelt wird allein die erkannte ISBN (siehe Abschnitt 5). Du kannst die Berechtigung jederzeit in den Systemeinstellungen widerrufen; dann kannst du ISBNs von Hand eingeben.",
          ],
        },
        {
          title: "7. E-Mail-Versand (Resend)",
          paragraphs: [
            "Für E-Mails zur Bestätigung der Adresse und zum Zurücksetzen des Passworts nutzen wir den Dienst Resend (Resend, Inc., USA). Resend erhält dafür deine E-Mail-Adresse, den Inhalt der Nachricht (einschließlich des Links mit Einmal-Token) und technische Versanddaten. Wir versenden keine Werbe- oder Newsletter-Mails.",
            "Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO. [TODO: Datenverarbeitungsregion von Resend (EU oder USA) bestätigen und eintragen; AVV und Standardvertragsklauseln prüfen.] Zur Drittlandübermittlung siehe Abschnitt 13.",
          ],
        },
        {
          title: "8. Hosting, Cloudflare und Server-Protokolle",
          paragraphs: [
            "Unsere Server (Website, Schnittstelle und Datenbank) laufen bei der Hetzner Online GmbH in Deutschland. [TODO: Standort des Rechenzentrums und Auftragsverarbeitungsvertrag (AVV) mit Hetzner bestätigen.]",
            "Vor unseren Servern steht der Dienst Cloudflare (Cloudflare, Inc., USA) als Proxy, Content-Delivery-Netzwerk und Schutz vor Angriffen. Cloudflare beendet die TLS-Verschlüsselung und verarbeitet dabei alle Anfragen an Website und Schnittstelle, also auch IP-Adresse, übertragene Inhalte und Anfragedaten. [TODO: AVV mit Cloudflare bestätigen; Cloudflare-Einstellungen prüfen (Logs, Analytics, Aufbewahrung durch Cloudflare) und hier die tatsächliche Dauer nennen.]",
            "Bei jedem Zugriff fallen auf unseren Servern Protokolldaten an: IP-Adresse (die ursprüngliche Adresse wird von Cloudflare weitergereicht), Datum und Uhrzeit, HTTP-Methode, aufgerufene Adresse (Pfad und Parameter), Statuscode, übertragene Datenmenge, Browser- bzw. App-Kennung sowie bei Fehlern Fehlermeldungen. Zudem begrenzt die Schnittstelle die Zahl der Anfragen pro IP-Adresse (Ratenbegrenzung); die Zähler liegen nur im Arbeitsspeicher und sind flüchtig.",
            "Zweck: Betrieb, Sicherheit, Fehleranalyse und Abwehr von Missbrauch. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren und stabilen Betrieb). Die Protokolle werden nach Größe rotiert (je Dienst höchstens 3 Dateien à 10 MB) und danach überschrieben; eine feste Zeitdauer gibt es nicht, sie hängt vom Aufkommen ab. [TODO: Tatsächliche typische Aufbewahrungsdauer ermitteln und als Zeitraum angeben, z. B. „in der Regel wenige Tage“.]",
            "Beim Aufruf der Bestätigungs- bzw. Passwort-Links steht ein Einmal-Token in der Adresse und kann dadurch in den Protokollen erscheinen. Es ist nur kurz gültig (siehe Abschnitt 11) und nach einmaliger Verwendung wertlos.",
          ],
        },
        {
          title: "9. Absturzberichte (Sentry)",
          paragraphs: [
            "Die App kann bei Abstürzen und Fehlern technische Berichte an Sentry senden (Functional Software, Inc., USA). Die Berichte enthalten Fehlermeldung, Ablaufspur (Stack Trace), Geräte- und App-Version, Betriebssystem sowie vereinzelt Leistungsdaten (Stichprobe von 10 % der Vorgänge). Vor dem Versand entfernen wir E-Mail-Adressen, Tokens, Passwörter und Autorisierungs-Header, Anfrageinhalte und Cookies. Wir übergeben Sentry keine Nutzerkennung und keine Kontodaten. Es erfolgt kein Tracking und keine Profilbildung. Sentry ist nur in veröffentlichten App-Versionen aktiv.",
            "Zweck: Stabilität und Fehlerbehebung. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO. Wir nutzen die EU-Datenregion (de.sentry.io). [TODO: Region im Sentry-Projekt bestätigen; AVV abschließen; prüfen, ob Sentry serverseitig IP-Adressen speichert, und Aufbewahrungsdauer im Projekt eintragen.] Zur Drittlandübermittlung siehe Abschnitt 13.",
          ],
        },
        {
          title: "10. Website",
          paragraphs: [
            "Die Website verwendet keine Analyse-, Tracking- oder Werbedienste. Die öffentlichen Seiten (z. B. Startseite, Datenschutz, Impressum, Support) setzen keine Cookies und speichern keine Informationen auf deinem Endgerät.",
            "Wenn du dich im Web-Konto anmeldest, setzen wir genau ein Cookie namens bs_session. Es enthält das Sitzungstoken, mit dem wir dich bei weiteren Aufrufen erkennen. Das Cookie ist ein httpOnly-Cookie (für Skripte im Browser nicht lesbar), mit SameSite=Lax, in der Produktivumgebung zusätzlich mit dem Secure-Attribut (nur über HTTPS), und läuft nach höchstens 7 Tagen ab; es wird bei der Abmeldung gelöscht. Es gibt keine weiteren Cookies. Das Cookie ist für die von dir gewünschte Anmeldung unbedingt erforderlich; daher ist keine Einwilligung nach § 25 Abs. 2 Nr. 2 TDDDG erforderlich. Die Verarbeitung des Tokens beruht auf Art. 6 Abs. 1 lit. b DSGVO.",
            "Schriften werden beim Erstellen der Seite abgelegt und von unserem eigenen Server ausgeliefert; es werden keine Schriften oder Skripte von fremden Servern nachgeladen. Einzige Ausnahme sind die Cover-Bilder in der Bibliothek des Web-Kontos, die dein Browser direkt von Google Books bzw. Open Library lädt (siehe Abschnitt 5); diese Anbieter erfahren dabei deine IP-Adresse.",
            "Beim Aufruf der Website fallen die Protokolldaten aus Abschnitt 8 an. Wenn du uns per E-Mail kontaktierst (z. B. über einen mailto-Link), verarbeiten wir deine Angaben zur Bearbeitung deiner Anfrage (Art. 6 Abs. 1 lit. b oder f DSGVO) und löschen sie, wenn die Anfrage erledigt ist und keine Aufbewahrungspflichten bestehen. [TODO: Konkrete Löschfrist für Support-E-Mails festlegen.]",
            "In der App öffnen die Links zu Datenschutz, Impressum und Support den Browser bzw. das Mailprogramm außerhalb der App. Für die dortige Verarbeitung gelten die Bestimmungen des jeweiligen Programms.",
          ],
        },
        {
          title: "11. Speicherdauer und Löschung",
          bullets: [
            "Kontodaten, Bücher und Notizen: bis zur Löschung deines Kontos.",
            "Konto löschen: in der App unter Einstellungen → Kontodetails → Konto endgültig löschen oder im Browser im Web-Konto unter /de/konto. Konto, Sitzungen, Bücher und Notizen werden sofort aus der Datenbank gelöscht. Alternativ per E-Mail an privacy@muhrindustries.com von deiner registrierten Adresse; siehe auch die Seite /konto-loeschen.",
            "Sitzungen: laufen in der App standardmäßig nach 30 Tagen ab, im Web-Konto standardmäßig nach 7 Tagen (jeweils konfigurierbar), das Cookie bs_session höchstens nach 7 Tagen; Sitzungen werden bei Abmeldung, Passwortänderung bzw. -zurücksetzung gelöscht; abgelaufene Sitzungen werden alle 6 Stunden entfernt.",
            "Token zur E-Mail-Bestätigung: 24 Stunden gültig. Token zum Zurücksetzen des Passworts: 1 Stunde gültig. Abgelaufene oder benutzte Tokens werden alle 6 Stunden gelöscht.",
            "Nicht bestätigte Konten werden nach 7 Tagen automatisch gelöscht.",
            "Buchdaten-Zwischenspeicher: 30 Tage (Treffer) bzw. 24 Stunden (Nichttreffer); ohne Personenbezug.",
            "Server-Protokolle: siehe Abschnitt 8. Absturzberichte: [TODO: Aufbewahrungsdauer bei Sentry].",
            "Sicherungen (Backups): Wir sichern die Datenbank täglich verschlüsselt. Es werden die täglichen Sicherungen der letzten 7 Tage, die wöchentlichen der letzten 4 Wochen und die monatlichen der letzten 6 Monate aufbewahrt. Gelöschte Daten bleiben deshalb noch bis zu etwa 6 Monate in diesen Sicherungen und werden nach Ablauf der Frist endgültig gelöscht.",
            "Gesetzliche Aufbewahrungspflichten bleiben unberührt. [TODO: Prüfen, ob solche für Support-Korrespondenz bestehen.]",
          ],
        },
        {
          title: "12. Empfänger und Auftragsverarbeiter",
          paragraphs: ["Empfänger deiner Daten sind, soweit oben beschrieben:"],
          bullets: [
            "Hetzner Online GmbH, Deutschland: Hosting.",
            "Cloudflare, Inc., USA: Proxy, CDN, Schutz vor Angriffen.",
            "Resend, Inc., USA: Versand von Bestätigungs- und Passwort-E-Mails.",
            "Functional Software, Inc. (Sentry), USA: Absturzberichte.",
            "Google (Google Books) und Internet Archive (Open Library): Abfrage von Buchdaten mit der ISBN sowie Auslieferung von Cover-Bildern. Sie sind keine Auftragsverarbeiter, sondern eigenständig Verantwortliche.",
            "[TODO: Anbieter der Datensicherung (Speicherort des restic-Repositorys) nennen.]",
            "Behörden und Gerichte, soweit wir gesetzlich dazu verpflichtet sind.",
          ],
          after: [
            "[TODO: Verträge nach Art. 28 DSGVO mit Hetzner, Cloudflare, Resend und Sentry bestätigen.] Außerdem verarbeiten Apple (App Store) und Google (Play Store) Daten im Rahmen des Downloads der App in eigener Verantwortung; darauf haben wir keinen Einfluss.",
          ],
        },
        {
          title: "13. Übermittlung in Drittländer",
          paragraphs: [
            "Cloudflare, Resend und Sentry sind Unternehmen mit Sitz in den USA. Eine Übermittlung personenbezogener Daten dorthin kann nicht ausgeschlossen werden. Grundlage ist, soweit der Anbieter zertifiziert ist, der Angemessenheitsbeschluss der EU-Kommission zum EU-US Data Privacy Framework (Art. 45 DSGVO), im Übrigen Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO).",
            "[TODO: Je Anbieter prüfen und eintragen: DPF-Zertifizierung (Cloudflare, Resend, Functional Software) bzw. abgeschlossene Standardvertragsklauseln sowie Region der Datenverarbeitung.]",
            "Google und Internet Archive erhalten bei Metadatenabfrage und Cover-Abruf Daten wie in Abschnitt 5 beschrieben. [TODO: Rechtsgrundlage der Übermittlung für Cover-Abrufe (Google, USA) prüfen.]",
          ],
        },
        {
          title: "14. Deine Rechte",
          paragraphs: [
            "Du hast gegenüber uns folgende Rechte:",
          ],
          bullets: [
            "Auskunft (Art. 15 DSGVO),",
            "Berichtigung (Art. 16 DSGVO),",
            "Löschung (Art. 17 DSGVO),",
            "Einschränkung der Verarbeitung (Art. 18 DSGVO),",
            "Datenübertragbarkeit (Art. 20 DSGVO): Du kannst deine Kontodaten und Bücher im Web-Konto als JSON- oder CSV-Datei exportieren (auch über unsere Schnittstelle abrufbar),",
            "Widerruf einer Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO), soweit wir eine solche einholen.",
          ],
          after: [
            "Widerspruchsrecht (Art. 21 DSGVO): Du kannst jederzeit aus Gründen, die sich aus deiner besonderen Situation ergeben, der Verarbeitung deiner Daten widersprechen, die wir auf Art. 6 Abs. 1 lit. f DSGVO stützen (Server-Protokolle, Absturzberichte). Wir verarbeiten die Daten dann nicht mehr, es sei denn, wir weisen zwingende schutzwürdige Gründe nach, die deine Interessen überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.",
            "Zur Ausübung deiner Rechte schreibe an privacy@muhrindustries.com. Zum Schutz deiner Daten können wir einen Nachweis verlangen, dass die Anfrage von dir stammt.",
            "Beschwerderecht: Du kannst dich bei einer Datenschutzaufsichtsbehörde beschweren (Art. 77 DSGVO), insbesondere am Ort deines Aufenthalts oder unseres Sitzes. Zuständig für uns ist: [TODO: zuständige Aufsichtsbehörde je nach Sitz des Verantwortlichen eintragen, Name und Anschrift].",
          ],
        },
        {
          title: "15. Keine automatisierte Entscheidungsfindung, kein Tracking",
          paragraphs: [
            "Es findet keine automatisierte Entscheidungsfindung einschließlich Profiling im Sinne des Art. 22 DSGVO statt. Wir betreiben keine Werbung und kein Tracking, nutzen keine Werbe-IDs und geben keine Daten zu Werbezwecken weiter. Die Bereitstellung deiner Daten ist weder gesetzlich noch vertraglich vorgeschrieben; ohne die Angaben in Abschnitt 4 kannst du jedoch kein Konto anlegen. Den Gastmodus kannst du ohne Konto nutzen.",
          ],
        },
        {
          title: "16. Kinder",
          paragraphs: [
            "Bookstate richtet sich nicht gezielt an Kinder. Wenn du jünger als 16 Jahre bist, nutze ein Konto bitte nur mit Zustimmung deiner Sorgeberechtigten. Wenn wir erfahren, dass wir ohne erforderliche Zustimmung Daten eines Kindes erhalten haben, löschen wir diese. [TODO: Altersgrenze und Formulierung juristisch prüfen.]",
          ],
        },
        {
          title: "17. Änderungen",
          paragraphs: [
            "Wir passen diese Erklärung an, wenn sich die App, die Website oder die Rechtslage ändern. Es gilt die jeweils hier veröffentlichte Fassung. Stand: Dezember 2026.",
          ],
        },
      ],
    },
    agb: agb.de,
  },

  account: {
    nav: { login: "Anmelden", library: "Meine Bibliothek", logout: "Abmelden" },
    labels: {
      name: "Name",
      email: "E-Mail-Adresse",
      password: "Passwort",
      newPassword: "Neues Passwort",
    },
    passwordHint: "Mindestens 8 Zeichen.",
    signIn: {
      title: "Anmelden",
      intro: "Melde dich an, um deine Bibliothek im Browser zu sehen.",
      signedOutAll: "Du wurdest auf allen Geräten abgemeldet.",
      submit: "Anmelden",
      forgot: "Passwort vergessen?",
      noAccount: "Noch kein Konto?",
      register: "Jetzt registrieren",
      unverifiedHint: "Bestätige zuerst deine E-Mail-Adresse über den Link in der Mail.",
      resend: "Bestätigungs-Mail erneut senden",
      resent: "Wir haben dir, falls nötig, eine neue Bestätigungs-Mail geschickt.",
    },
    signUp: {
      title: "Konto erstellen",
      intro: "Ein Konto für App und Browser.",
      submit: "Registrieren",
      haveAccount: "Schon ein Konto?",
      login: "Anmelden",
      checkTitle: "Prüfe dein Postfach",
      checkBody:
        "Wir haben dir eine Mail mit einem Bestätigungslink geschickt. Danach kannst du dich anmelden.",
      toLogin: "Zur Anmeldung",
    },
    forgot: {
      title: "Passwort vergessen",
      intro: "Wir senden dir einen Link zum Zurücksetzen.",
      submit: "Link senden",
      sentTitle: "Mail unterwegs",
      sentBody:
        "Falls ein Konto mit dieser Adresse existiert, haben wir einen Link zum Zurücksetzen geschickt.",
      back: "Zurück zur Anmeldung",
    },
    verify: {
      title: "E-Mail-Adresse bestätigen",
      intro: "Bestätige deine E-Mail-Adresse, um dein Konto zu aktivieren.",
      submit: "E-Mail-Adresse bestätigen",
      success: "Deine E-Mail-Adresse ist bestätigt. Du kannst dich jetzt anmelden.",
      missingToken: "Der Link ist unvollständig. Öffne ihn direkt aus der Mail.",
      browser: "Im Browser anmelden",
      app: "In der App öffnen",
    },
    reset: {
      title: "Passwort zurücksetzen",
      intro: "Vergib ein neues Passwort für dein Konto.",
      submit: "Passwort speichern",
      success: "Dein Passwort wurde geändert. Melde dich jetzt mit dem neuen Passwort an.",
      missingToken: "Der Link ist unvollständig. Öffne ihn direkt aus der Mail.",
      browser: "Im Browser anmelden",
      app: "In der App öffnen",
    },
    placeholder: {
      hello: "Hallo",
      library: { title: "Meine Bibliothek", soon: "Deine Bibliothek im Browser kommt gleich." },
      account: { title: "Konto", soon: "Die Kontoverwaltung kommt gleich." },
    },
    errors: {
      INVALID_CREDENTIALS: "E-Mail-Adresse oder Passwort stimmt nicht.",
      EMAIL_NOT_VERIFIED: "Deine E-Mail-Adresse ist noch nicht bestätigt.",
      ALREADY_EXISTS: "Mit dieser E-Mail-Adresse gibt es bereits ein Konto.",
      INVALID_VERIFICATION_TOKEN: "Der Bestätigungslink ist ungültig oder abgelaufen.",
      INVALID_RESET_TOKEN: "Der Link zum Zurücksetzen ist ungültig oder abgelaufen.",
      VALIDATION_ERROR: "Bitte prüfe deine Eingaben.",
      RATE_LIMITED: "Zu viele Versuche. Bitte warte einen Moment und versuche es erneut.",
      UNAVAILABLE: "Der Dienst ist gerade nicht erreichbar. Bitte versuche es später erneut.",
      GENERIC: "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
      invalidEmail: "Bitte gib eine gültige E-Mail-Adresse ein.",
      shortPassword: "Das Passwort braucht mindestens 8 Zeichen.",
      longPassword: "Das Passwort darf höchstens 128 Zeichen lang sein.",
      missingName: "Bitte gib deinen Namen an.",
    },
  },
};

/**
 * Bewusst ohne `as const`: sonst würden die deutschen Strings zu Literaltypen
 * und jede Übersetzung wäre ein Typfehler.
 */
export type Content = typeof de;
