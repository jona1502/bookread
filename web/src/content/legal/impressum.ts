/**
 * Impressum (Anbieterkennzeichnung nach § 5 DDG) für Bookstate.
 * Angaben in eckigen Klammern sind Platzhalter und werden auf der Seite
 * hervorgehoben. Struktur kompatibel mit Section/PolicySection in
 * components/legal-page.tsx.
 */
type ImpressumSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  after?: string[];
};

type ImpressumPage = {
  title: string;
  intro: string;
  sections: ImpressumSection[];
  draft: string;
  updated: string;
};

const de: ImpressumPage = {
  title: "Impressum",
  intro:
    "Anbieterkennzeichnung nach § 5 Digitale-Dienste-Gesetz (DDG) für die Bookstate-App (iOS und Android) und die Website bookstate.muhrindustries.com. Dieses Impressum gilt auch für die App.",
  draft:
    "Entwurf zur rechtlichen Prüfung. Angaben in eckigen Klammern [...] sind noch zu ergänzen. Hinweis: Anzugeben ist eine ladungsfähige Anschrift; ein Postfach genügt nicht. Dieser Text ist keine Rechtsberatung.",
  updated: "Stand: Dezember 2026",
  sections: [
    {
      title: "Angaben gemäß § 5 DDG",
      paragraphs: [
        "[Vollständiger Name / Firma]\n[Rechtsform, falls Unternehmen]\n[Vertretungsberechtigte Person, falls juristische Person]\n[Straße und Hausnummer]\n[PLZ Ort]\nDeutschland",
        "Bookstate wird unter der Marke muhrindustries betrieben.",
      ],
    },
    {
      title: "Kontakt",
      paragraphs: [
        "E-Mail: support@muhrindustries.com\nTelefon: [Telefonnummer]",
        "[Hinweis: Neben der E-Mail-Adresse ist ein zweiter Weg für schnelle, unmittelbare Kommunikation nötig, z. B. eine Telefonnummer oder ein Kontaktformular.]",
      ],
    },
    {
      title: "Registereintrag und Steuernummern",
      paragraphs: [
        "Handelsregister: [falls vorhanden: Registergericht, Registernummer]",
        "Umsatzsteuer-Identifikationsnummer nach § 27a UStG: [falls vorhanden]",
        "Wirtschafts-Identifikationsnummer nach § 139c AO: [falls vorhanden]",
      ],
    },
    {
      title: "Verantwortlich für journalistisch-redaktionelle Inhalte (nur falls erforderlich)",
      paragraphs: [
        "Bookstate ist eine Produktseite und enthält keine journalistisch-redaktionellen Inhalte. Sollte sich das ändern, gilt nach § 18 Abs. 2 MStV:",
        "[Nur falls erforderlich: Name und Anschrift der verantwortlichen Person; sonst diesen Abschnitt streichen.]",
      ],
    },
    {
      title: "Verbraucherstreitbeilegung",
      paragraphs: [
        "Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
      ],
    },
    {
      title: "Hinweis zu Buchdaten",
      paragraphs: [
        "Titel, Autor:innen, Beschreibungen und Cover in Bookstate stammen aus öffentlichen Quellen wie Google Books und Open Library. Die Rechte daran liegen bei den jeweiligen Rechteinhabern.",
      ],
    },
  ],
};

const en: ImpressumPage = {
  title: "Legal notice (Impressum)",
  intro:
    "Provider identification under section 5 of the German Digital Services Act (DDG) for the Bookstate app (iOS and Android) and the website bookstate.muhrindustries.com. This notice also applies to the app.",
  draft:
    "Draft pending legal review. Items in square brackets [...] still need to be filled in. Note: a physical address at which legal documents can be served is required; a P.O. box is not sufficient. This text is not legal advice. This is a courtesy translation; the German version is binding.",
  updated: "As of: December 2026",
  sections: [
    {
      title: "Information pursuant to section 5 DDG",
      paragraphs: [
        "[Full name / company name]\n[Legal form, if a company]\n[Authorised representative, if a legal entity]\n[Street and number]\n[Postcode and city]\nGermany",
        "Bookstate is operated under the brand muhrindustries.",
      ],
    },
    {
      title: "Contact",
      paragraphs: [
        "Email: support@muhrindustries.com\nPhone: [phone number]",
        "[Note: besides the email address, a second channel for fast, direct communication is required, e.g. a phone number or a contact form.]",
      ],
    },
    {
      title: "Register entry and tax numbers",
      paragraphs: [
        "Commercial register: [if applicable: register court, register number]",
        "VAT identification number under section 27a UStG: [if applicable]",
        "Business identification number under section 139c AO: [if applicable]",
      ],
    },
    {
      title: "Responsible for journalistic-editorial content (only if required)",
      paragraphs: [
        "Bookstate is a product site and contains no journalistic-editorial content. If that changes, section 18(2) MStV applies:",
        "[Only if required: name and address of the responsible person; otherwise delete this section.]",
      ],
    },
    {
      title: "Consumer dispute resolution",
      paragraphs: [
        "We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.",
      ],
    },
    {
      title: "Note on book data",
      paragraphs: [
        "Titles, authors, descriptions and covers in Bookstate come from public sources such as Google Books and Open Library. The rights belong to the respective rights holders.",
      ],
    },
  ],
};

export const impressum = { de, en };
