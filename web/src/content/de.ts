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
      { href: "#preise", label: "Preise" },
      { href: "#fragen", label: "Fragen" },
    ],
    cta: "Kostenlos starten",
    switchLabel: "Sprache wählen",
  },

  hero: {
    ctaPrimary: "Kostenlos starten",
    ctaSecondary: "Funktionen ansehen",
    proof: [
      "Kostenlos bis 50 Bücher",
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
        eyebrow: "Fotoerkennung",
        title: "Kein Barcode? Foto genügt.",
        body: "Alte Ausgaben, Antiquariat, beschädigte Rückseiten: Fotografiere Cover oder Buchrücken, und Bookstate schlägt passende Titel zur Auswahl vor.",
        points: [
          "Erkennt Titel und Autor",
          "Auswahl statt Raten",
          "Foto wird nicht gespeichert",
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

  pricing: {
    eyebrow: "Preise",
    title: "Klein anfangen, später entscheiden",
    lead: "Der freie Tarif ist kein Testzeitraum, sondern dauerhaft nutzbar. Bezahlen musst du erst, wenn dein Regal größer wird als 50 Bücher.",
    periodLabel: "Abrechnungszeitraum",
    monthly: "Monatlich",
    yearly: "Jährlich",
    saveBadge: "−2 Monate",
    popular: "Am beliebtesten",
    perYear: "Jahr",
    perMonth: "Monat",
    freeNote: "Dauerhaft kostenlos",
    monthlyNote: "monatlich kündbar",
    /** `{value}` wird durch den Monatsbetrag ersetzt — bewusst keine Funktion,
     *  die käme nicht durch die Grenze zur Client-Komponente. */
    yearlyNote: "entspricht {value} pro Monat",
    note: "Preise inklusive Mehrwertsteuer. Monatlich kündbar, keine Mindestlaufzeit. Nach einer Kündigung bleiben deine Bücher lesbar — nur das Hinzufügen ist wieder auf den freien Umfang begrenzt.",
    waitlistSubject: "Warteliste",
    plans: [
      {
        id: "free",
        name: "Kostenlos",
        pitch: "Für alle, die erstmal sehen wollen, was im Regal steht.",
        monthly: 0,
        yearly: 0,
        cta: "Kostenlos starten",
        featured: false,
        features: [
          "Bis zu 50 Bücher",
          "Barcode-Scan ohne Limit",
          "10 Fotoerkennungen pro Monat",
          "Lesestatus und Notizen",
          "Ein Gerät",
        ],
      },
      {
        id: "plus",
        name: "Plus",
        pitch: "Für Regale, die längst über 50 Bücher hinaus sind.",
        monthly: 2.99,
        yearly: 29,
        cta: "Plus wählen",
        featured: true,
        features: [
          "Unbegrenzt viele Bücher",
          "Fotoerkennung ohne Limit",
          "Alle Geräte synchron",
          "Export als CSV",
          "Lesestatistik",
        ],
      },
      {
        id: "family",
        name: "Familie",
        pitch: "Ein Haushalt, ein Regal, mehrere Lesende.",
        monthly: 4.99,
        yearly: 49,
        cta: "Familie wählen",
        featured: false,
        features: [
          "Alles aus Plus",
          "Bis zu fünf Personen",
          "Gemeinsame Regale",
          "Wer hat welches Buch",
          "Getrennte Lesestatus",
        ],
      },
    ],
  },

  faq: {
    eyebrow: "Fragen",
    title: "Was Leute vor der Anmeldung wissen wollen",
    items: [
      {
        question: "Warum kostet die Fotoerkennung im freien Tarif etwas?",
        answer:
          "Weil sie uns bei jeder Anfrage selbst Geld kostet. Der Barcode-Scan läuft auf deinem Gerät und ist deshalb unbegrenzt frei. Zehn Erkennungen im Monat reichen für die Bücher, bei denen der Barcode nicht mehr lesbar ist.",
      },
      {
        question: "Was passiert mit meinen Büchern, wenn ich kündige?",
        answer:
          "Sie bleiben vollständig sichtbar und durchsuchbar. Du kannst weiterhin Lesestatus und Notizen ändern. Begrenzt ist nur das Hinzufügen neuer Bücher — wieder auf 50.",
      },
      {
        question: "Kann ich meine Daten mitnehmen?",
        answer:
          "Ja. Plus und Familie exportieren die vollständige Bibliothek als CSV, inklusive Notizen und Lesestatus. Ein Export ist auch nach der Kündigung noch möglich.",
      },
      {
        question: "Brauche ich eine Internetverbindung?",
        answer:
          "Zum Lesen nicht. Deine zuletzt geladene Bibliothek bleibt offline verfügbar. Neue Bücher scannen und Änderungen speichern brauchen Verbindung.",
      },
      {
        question: "Werden meine Fotos gespeichert?",
        answer:
          "Nein. Ein Foto zur Bucherkennung wird einmalig ausgewertet und danach verworfen. Es landet in keiner Datenbank und wird nicht zum Trainieren verwendet.",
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
        body: "Bookstate verdient an Abos. Deshalb müssen wir deine Bibliothek nicht zu Geld machen.",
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
          { href: "#preise", label: "Preise" },
          { href: "#fragen", label: "Häufige Fragen" },
        ],
      },
      {
        group: "Rechtliches",
        items: [
          { href: "/impressum", label: "Impressum" },
          { href: "/datenschutz", label: "Datenschutz" },
          { href: "/agb", label: "AGB" },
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

  beta: {
    eyebrow: "Beta",
    title: "Entwicklungsversion öffnen",
    lead: "Diese Seite ist nicht verlinkt und richtet sich an Testende. Scanne den Code mit der Kamera deines Handys, um den aktuellen Stand in Expo Go zu laden.",
    scanHint: "Mit der Kamera scannen",
    open: "In Expo Go öffnen",
    requirementsTitle: "Das brauchst du dafür",
    requirements: [
      {
        title: "Passende Expo-Go-Version",
        body: "Ältere Clients lehnen das Projekt ab. Die benötigten Versionsnummern stehen unten.",
      },
      {
        title: "Dasselbe WLAN",
        body: "Handy und Entwicklungsrechner müssen im selben Netz sein. Gäste-WLAN und Client-Isolation blockieren die Verbindung.",
      },
      {
        title: "Laufender Dev-Server",
        body: "Auf dem Rechner muss npm run dev laufen — der Link zeigt auf den Metro-Server, nicht auf einen öffentlichen Host.",
      },
    ],
    warningTitle: "Entwicklungslink, keine Veröffentlichung",
    warningBody:
      "Diese Adresse funktioniert nur im lokalen Netz. Für Tests außerhalb braucht es einen Development Build oder eine Store-Version.",
  },

  legal: {
    noticeTitle: "Diese Seite ist noch nicht ausgefüllt",
    noticeBody:
      "Vor dem Start muss hier ein geprüfter Text stehen. Die folgende Liste ist eine Gedächtnisstütze, kein Rechtsrat und keine vollständige Aufzählung.",
    impressum: {
      title: "Impressum",
      intro: "Anbieterkennzeichnung nach § 5 Digitale-Dienste-Gesetz.",
      checklist: [
        "Vollständiger Name und ladungsfähige Anschrift des Anbieters — ein Postfach genügt nicht.",
        "Rechtsform sowie Vertretungsberechtigte, sofern es keine Einzelperson ist.",
        "Kontakt: E-Mail-Adresse und ein zweiter Weg für unmittelbare Kommunikation.",
        "Registergericht und Registernummer, falls eingetragen.",
        "Umsatzsteuer-Identifikationsnummer nach § 27 a UStG, falls vorhanden.",
        "Hinweis auf die EU-Plattform zur Online-Streitbeilegung und Angabe, ob an einem Verbraucherschlichtungsverfahren teilgenommen wird.",
      ],
    },
    datenschutz: {
      title: "Datenschutz",
      intro:
        "Informationen zur Verarbeitung personenbezogener Daten nach Art. 13 und 14 DSGVO.",
      checklist: [
        "Verantwortliche Stelle mit Kontaktdaten; Datenschutzbeauftragte nur, falls die Schwellen erreicht sind.",
        "Verarbeitungszwecke und Rechtsgrundlagen für Konto, Bibliothek, Zahlungsabwicklung und Support.",
        "Auftragsverarbeiter benennen: Hosting, Zahlungsdienstleister, der Anbieter der Bilderkennung sowie die Buchdatenbanken.",
        "Übermittlung in Drittländer und die Grundlage dafür — die Bilderkennung verlässt den EU-Raum.",
        "Speicherdauer je Datenkategorie und was bei einer Kontolöschung passiert.",
        "Betroffenenrechte: Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch, Beschwerderecht bei der Aufsichtsbehörde.",
        "Aussage zu Protokolldaten der Website und dazu, dass keine Analyse- oder Werbedienste eingebunden sind.",
      ],
    },
    agb: {
      title: "Allgemeine Geschäftsbedingungen",
      intro:
        "Vertragsbedingungen für die kostenlose Nutzung und für die kostenpflichtigen Tarife.",
      checklist: [
        "Vertragsgegenstand und Beschreibung der Leistung je Tarif, einschließlich der Grenzen des freien Tarifs.",
        "Zustandekommen des Vertrags und Ablauf der Bestellung.",
        "Preise, Fälligkeit, Zahlungsmittel und Umgang mit fehlgeschlagenen Abbuchungen.",
        "Laufzeit, Verlängerung und Kündigungsfristen — dazu die gesetzlich vorgeschriebene Kündigungsschaltfläche für Verbraucherverträge.",
        "Widerrufsbelehrung mit Muster-Widerrufsformular sowie der Hinweis zum vorzeitigen Beginn der Leistung.",
        "Was mit den Daten nach Kündigung oder Downgrade geschieht, und wie lange ein Export möglich bleibt.",
        "Haftung, Verfügbarkeit, Änderungsvorbehalt, anwendbares Recht und Gerichtsstand.",
      ],
    },
  },
};

/**
 * Bewusst ohne `as const`: sonst würden die deutschen Strings zu Literaltypen
 * und jede Übersetzung wäre ein Typfehler.
 */
export type Content = typeof de;
