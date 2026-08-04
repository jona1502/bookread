import type { Content } from "@/content/de";

/** Englische Fassung. Die Form wird gegen `de.ts` geprüft. */
export const en: Content = {
  locale: "en",
  localeName: "English",

  meta: {
    tagline: "Your shelf, wherever you are.",
    description:
      "Bookstate scans your books in seconds and turns your shelf into a searchable library — with reading status, notes and everything you own.",
  },

  nav: {
    links: [
      { href: "#funktionen", label: "Features" },
      { href: "#preise", label: "Pricing" },
      { href: "#fragen", label: "Questions" },
    ],
    cta: "Start for free",
    switchLabel: "Choose language",
  },

  hero: {
    ctaPrimary: "Start for free",
    ctaSecondary: "See the features",
    proof: ["Free up to 50 books", "No ads", "Your data stays yours"],
  },

  problems: {
    eyebrow: "Why",
    title: "A shelf is a lovely piece of furniture and a terrible index.",
    lead: "It looks good, but it answers no questions. That is where Bookstate comes in.",
    items: [
      {
        title: "Do I already own this?",
        body: "In the bookshop, standing at the shelf, with no way to check. Two copies of the same title cost more than any subscription.",
      },
      {
        title: "Lent out and forgotten.",
        body: "Someone has it. Who exactly, you no longer know — and asking around feels awkward.",
      },
      {
        title: "Started, put down.",
        body: "Three books at once, none of them finished. Which one were you on page 80 of?",
      },
    ],
  },

  steps: {
    eyebrow: "How it works",
    title: "From shelf to library in three steps",
    items: [
      {
        number: "01",
        title: "Scan",
        body: "Point the camera at the barcode on the back. Bookstate reads EAN-13 and QR codes live, with no shutter button.",
      },
      {
        number: "02",
        title: "Confirm",
        body: "Title, author, publisher, language and cover appear at once. One glance, one tap — and the book is on your shelf.",
      },
      {
        number: "03",
        title: "Find again",
        body: "Search, filter, sort. Set a reading status, write notes. Readable even without a connection.",
      },
    ],
  },

  features: {
    eyebrow: "Features",
    title: "Built for people who own too many books",
    lead: "No social feeds, no recommendation engine, no reading goals. Bookstate manages what belongs to you.",
    items: [
      {
        icon: "barcode",
        eyebrow: "Scanning",
        title: "One book per second",
        body: "No typing thirteen-digit numbers. The camera reads the barcode as you go and checks the ISBN for validity right away. A whole shelf takes minutes.",
        points: [
          "EAN-13 and QR codes",
          "Recognition without a shutter",
          "Warns about duplicates",
        ],
      },
      {
        icon: "sparkle",
        eyebrow: "Photo recognition",
        title: "No barcode? A photo will do.",
        body: "Older editions, second-hand finds, damaged backs: photograph the cover or spine and Bookstate suggests matching titles to choose from.",
        points: [
          "Reads title and author",
          "You choose, it doesn't guess",
          "The photo is never stored",
        ],
      },
      {
        icon: "bookmark",
        eyebrow: "Order",
        title: "Sorted the way you think",
        body: "Unread, Reading, Read, Paused. Plus notes on every book — for quotes, thoughts, or the name of whoever borrowed it.",
        points: [
          "Four reading states as filters",
          "Full-text search across everything",
          "Notes on every book",
        ],
      },
    ],
    strip: [
      "Readable offline",
      "German and English",
      "No tracking",
      "Delete your account anytime",
    ],
  },

  pricing: {
    eyebrow: "Pricing",
    title: "Start small, decide later",
    lead: "The free plan is not a trial, it stays free. You only pay once your shelf grows past 50 books.",
    periodLabel: "Billing period",
    monthly: "Monthly",
    yearly: "Yearly",
    saveBadge: "−2 months",
    popular: "Most popular",
    perYear: "year",
    perMonth: "month",
    freeNote: "Free forever",
    monthlyNote: "cancel any month",
    yearlyNote: "that is {value} per month",
    note: "Prices include VAT. Cancel monthly, no minimum term. After cancelling, your books stay readable — only adding new ones returns to the free limit.",
    waitlistSubject: "Waitlist",
    plans: [
      {
        id: "free",
        name: "Free",
        pitch: "For anyone who just wants to see what is on the shelf.",
        monthly: 0,
        yearly: 0,
        cta: "Start for free",
        featured: false,
        features: [
          "Up to 50 books",
          "Unlimited barcode scanning",
          "10 photo recognitions per month",
          "Reading status and notes",
          "One device",
        ],
      },
      {
        id: "plus",
        name: "Plus",
        pitch: "For shelves that passed 50 books a long time ago.",
        monthly: 2.99,
        yearly: 29,
        cta: "Choose Plus",
        featured: true,
        features: [
          "Unlimited books",
          "Unlimited photo recognition",
          "All devices in sync",
          "CSV export",
          "Reading statistics",
        ],
      },
      {
        id: "family",
        name: "Family",
        pitch: "One household, one shelf, several readers.",
        monthly: 4.99,
        yearly: 49,
        cta: "Choose Family",
        featured: false,
        features: [
          "Everything in Plus",
          "Up to five people",
          "Shared shelves",
          "See who has which book",
          "Separate reading states",
        ],
      },
    ],
  },

  faq: {
    eyebrow: "Questions",
    title: "What people ask before signing up",
    items: [
      {
        question: "Why is photo recognition limited on the free plan?",
        answer:
          "Because every request costs us real money. Barcode scanning runs on your device, so it is unlimited everywhere. Ten recognitions a month cover the books whose barcode is no longer readable.",
      },
      {
        question: "What happens to my books if I cancel?",
        answer:
          "They stay fully visible and searchable. You can still change reading status and notes. Only adding new books is limited again — back to 50.",
      },
      {
        question: "Can I take my data with me?",
        answer:
          "Yes. Plus and Family export the full library as CSV, including notes and reading status. Exporting still works after you cancel.",
      },
      {
        question: "Do I need an internet connection?",
        answer:
          "Not for reading. Your most recently loaded library stays available offline. Scanning new books and saving changes need a connection.",
      },
      {
        question: "Are my photos stored?",
        answer:
          "No. A photo used for recognition is evaluated once and then discarded. It never reaches a database and is not used for training.",
      },
      {
        question: "Is the app out yet?",
        answer:
          "Not in the stores yet. We are building the last pieces and looking for people who want to read along early. Join the waitlist and we will be in touch.",
      },
    ],
  },

  trust: {
    eyebrow: "Privacy",
    title: "Your library says a lot about you",
    lead: "That is why it stays on our own infrastructure and only leaves it when there is a technical reason.",
    items: [
      {
        title: "No ads, no reselling",
        body: "Bookstate earns from subscriptions. That means we never have to turn your library into revenue.",
      },
      {
        title: "No tracker in the app",
        body: "No analytics SDK, no advertising ID, no behavioural profile. The app talks only to our own server.",
      },
      {
        title: "Deleted means deleted",
        body: "Deleting your account removes the account, its sessions and every book in one go. No confirmation emails, no leftovers.",
      },
    ],
  },

  finalCta: {
    title: "Catalogue your shelf once. Never again after that.",
    body: "Bookstate is not in the stores yet. Sign up and we will let you know the moment it is.",
    cta: "Join the waitlist",
    note: "One email at launch. Nothing else.",
  },

  footer: {
    blurb:
      "Your books, captured in seconds and searchable down to the last note.",
    groups: [
      {
        group: "Product",
        items: [
          { href: "#funktionen", label: "Features" },
          { href: "#preise", label: "Pricing" },
          { href: "#fragen", label: "Questions" },
        ],
      },
      {
        group: "Legal",
        items: [
          { href: "/impressum", label: "Imprint" },
          { href: "/datenschutz", label: "Privacy" },
          { href: "/agb", label: "Terms" },
        ],
      },
    ],
    rights: "For iOS and Android.",
  },

  visuals: {
    scanDetected: "ISBN 978-0-14-118290-1 detected",
    whichBook: "Which book is it?",
    veryLikely: "Very likely",
    possible: "Possible",
    autoFilled: "Filled in automatically",
    fields: [
      { label: "Title", value: "Metamorphosis" },
      { label: "Author", value: "Franz Kafka" },
      { label: "Publisher", value: "Penguin Classics" },
      { label: "Published", value: "2019" },
      { label: "Language", value: "English" },
    ],
    noteLabel: "Note",
    noteText:
      "Page 80 — lent to Marie in March. Second half far stronger than the opening.",
    searchTerm: "kafka",
    filters: ["All", "Unread", "Reading", "Read", "Paused"],
  },

  phone: {
    library: "Library",
    booksCount: "128 books",
    search: "Search title, author or ISBN",
    filters: ["All", "Unread", "Reading", "Read", "Paused"],
    tabs: ["Library", "Scan", "Settings"],
    scrollHint: "Scroll inside the preview",
    statusLabels: {
      unread: "Unread",
      reading: "Reading",
      read: "Read",
      paused: "Paused",
    },
    books: [
      { title: "Metamorphosis", author: "Franz Kafka", status: "reading" },
      { title: "Steppenwolf", author: "Hermann Hesse", status: "read" },
      {
        title: "Faust. A Tragedy",
        author: "J. W. von Goethe",
        status: "unread",
      },
      { title: "Effi Briest", author: "Theodor Fontane", status: "read" },
      { title: "The Trial", author: "Franz Kafka", status: "paused" },
      { title: "Buddenbrooks", author: "Thomas Mann", status: "reading" },
      {
        title: "The Sorrows of Young Werther",
        author: "J. W. von Goethe",
        status: "read",
      },
      { title: "The Magic Mountain", author: "Thomas Mann", status: "unread" },
      {
        title: "Thus Spoke Zarathustra",
        author: "Friedrich Nietzsche",
        status: "paused",
      },
      { title: "Siddhartha", author: "Hermann Hesse", status: "read" },
      {
        title: "Michael Kohlhaas",
        author: "Heinrich von Kleist",
        status: "unread",
      },
      {
        title: "The Rider on the White Horse",
        author: "Theodor Storm",
        status: "read",
      },
      { title: "Emilia Galotti", author: "G. E. Lessing", status: "unread" },
      { title: "The Sandman", author: "E. T. A. Hoffmann", status: "reading" },
    ],
  },

  beta: {
    eyebrow: "Beta",
    title: "Open the development build",
    lead: "This page is unlinked and meant for testers. Scan the code with your phone camera to load the current state in Expo Go.",
    scanHint: "Scan with your camera",
    open: "Open in Expo Go",
    requirementsTitle: "What you need",
    requirements: [
      {
        title: "A matching Expo Go version",
        body: "Older clients refuse the project. The required version numbers are listed below.",
      },
      {
        title: "The same Wi-Fi",
        body: "Phone and development machine must be on the same network. Guest Wi-Fi and client isolation block the connection.",
      },
      {
        title: "A running dev server",
        body: "npm run dev has to be running on the machine — the link points at the Metro server, not at a public host.",
      },
    ],
    warningTitle: "A development link, not a release",
    warningBody:
      "This address only works inside the local network. Testing beyond it needs a development build or a store release.",
  },

  legal: {
    noticeTitle: "This page has not been written yet",
    noticeBody:
      "A reviewed text has to go here before launch. The list below is a reminder, not legal advice, and not exhaustive.",
    impressum: {
      title: "Imprint",
      intro: "Provider identification under § 5 of the German Digital Services Act.",
      checklist: [
        "Full name and a physical address of the provider — a PO box is not enough.",
        "Legal form and authorised representatives, unless it is a sole trader.",
        "Contact: an email address and a second route for direct communication.",
        "Register court and registration number, if registered.",
        "VAT identification number under § 27 a UStG, if one exists.",
        "Reference to the EU online dispute resolution platform and whether you take part in consumer arbitration.",
      ],
    },
    datenschutz: {
      title: "Privacy",
      intro:
        "Information on the processing of personal data under Art. 13 and 14 GDPR.",
      checklist: [
        "The controller with contact details; a data protection officer only if the thresholds apply.",
        "Purposes and legal bases for the account, the library, payment handling and support.",
        "Name the processors: hosting, payment provider, the image recognition vendor and the book databases.",
        "Transfers to third countries and their legal basis — image recognition leaves the EU.",
        "Retention period per data category and what happens when an account is deleted.",
        "Data subject rights: access, rectification, erasure, restriction, portability, objection, and the right to complain to a supervisory authority.",
        "A statement about website log data and the absence of analytics or advertising services.",
      ],
    },
    agb: {
      title: "Terms and Conditions",
      intro: "Contract terms for free use and for the paid plans.",
      checklist: [
        "Subject matter and description of the service per plan, including the limits of the free plan.",
        "How the contract is formed and how ordering works.",
        "Prices, due dates, payment methods and how failed payments are handled.",
        "Term, renewal and notice periods — plus the cancellation button required for consumer contracts.",
        "Right of withdrawal with the model withdrawal form and the notice about starting the service early.",
        "What happens to data after cancellation or downgrade, and how long export remains possible.",
        "Liability, availability, right to amend, applicable law and place of jurisdiction.",
      ],
    },
  },
};
