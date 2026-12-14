import type { Content } from "@/content/de";
import { agb } from "@/content/legal/agb";
import { impressum } from "@/content/legal/impressum";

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
      { href: "#fragen", label: "Questions" },
    ],
    cta: "Start for free",
    switchLabel: "Choose language",
  },

  hero: {
    ctaPrimary: "Start for free",
    ctaSecondary: "See the features",
    proof: ["Free to use", "No ads", "Your data stays yours"],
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
        eyebrow: "Sync",
        title: "Start locally, sync later.",
        body: "Use Bookstate immediately as a guest. If you create an account later, you can safely import your local library after reviewing conflicts.",
        points: [
          "Guest mode without an account",
          "Confirmed data import",
          "Sync across devices",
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

  faq: {
    eyebrow: "Questions",
    title: "What people ask before signing up",
    items: [
      {
        question: "Do I need an account?",
        answer:
          "No. In guest mode your library stays on your device. You only need a verified account to back up and sync books across devices.",
      },
      {
        question: "What happens when I sign out?",
        answer:
          "Your cloud library remains in your account. Sign in again to access it; a guest library on the device stays separate.",
      },
      {
        question: "Can I delete my data?",
        answer:
          "Yes. You can permanently delete your account and its entire cloud library from the app at any time.",
      },
      {
        question: "Do I need an internet connection?",
        answer:
          "Not for reading. Your most recently loaded library stays available offline. Scanning new books and saving changes need a connection.",
      },
      {
        question: "Does Bookstate track me?",
        answer:
          "No. Version 1 contains no advertising SDK, analytics SDK or advertising identifier.",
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
        body: "Bookstate version 1 contains no advertising or tracking. Your library is never sold or used to build advertising profiles.",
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

  legal: {
    noticeTitle: "This page has not been written yet",
    noticeBody:
      "A reviewed text has to go here before launch. The list below is a reminder, not legal advice, and not exhaustive.",
    impressum: impressum.en,
    datenschutz: {
      title: "Privacy policy",
      intro:
        "Information on the processing of personal data under Articles 13 and 14 GDPR for the Bookstate app (iOS and Android), the website bookstate.muhrindustries.com and the interface api.bookstate.muhrindustries.com.",
      draft:
        "Draft for legal review. Items in square brackets [...] still need to be completed.",
      updated: "As of: December 2026",
      sections: [
        {
          title: "1. Controller",
          paragraphs: [
            "The controller within the meaning of the GDPR is:",
            "[Name/company as in the legal notice]\n[Address as in the legal notice]\nEmail: support@muhrindustries.com\nData protection requests: privacy@muhrindustries.com",
            "[TODO: Data protection officer, if appointed, with contact details; otherwise delete this line.]",
          ],
        },
        {
          title: "2. Overview",
          paragraphs: [
            "Bookstate is an app for capturing books by ISBN barcode and keeping a library with reading status and notes. You can use the app without an account (guest mode) or with an account. With an account you can also view and manage your library in the browser on the website. We process only the data needed for that.",
            "We do not use advertising, advertising IDs or analytics or tracking services. The website sets only one technically necessary cookie for signing in to the web account (see section 10). We do not pass on your data for advertising purposes and we do not sell it.",
          ],
        },
        {
          title: "3. Use without an account (guest mode)",
          paragraphs: [
            "In guest mode your library stays on your device only (local database and local app storage). We do not receive this data and have no access to it. You remove it by deleting the app or its data.",
            "In guest mode too, the app looks up book data for a scanned barcode through our server (see section 5). This creates technical connection data (see section 8).",
            "If you create an account later, you can take over your local library. Only then are these books and notes transmitted to our server.",
          ],
        },
        {
          title: "4. Account",
          paragraphs: ["For an account we process the following data:"],
          bullets: [
            "name and email address,",
            "your password only as a hash (scrypt with salt); we do not store the plain-text password,",
            "email verification status and the times the account was created and last changed,",
            "sessions: a hash of the session token, its expiry date and the type of access (app or website). In the app the token is kept on your device in secure storage (iOS Keychain or Android Keystore via expo-secure-store), in the browser in a cookie (see section 10). App sessions expire after 30 days, web account sessions after 7 days,",
            "tokens for email verification and password reset, also only as a hash, with an expiry date,",
            "your library: see section 5.",
          ],
          after: [
            "Purpose: providing the account, sign-in, synchronising your library and protection against abuse. Legal basis: Art. 6(1)(b) GDPR (contract or pre-contractual steps). Without this data we cannot provide an account.",
            "You can use your account in the app and in the browser on the website. Both use the same account data. For this, the website's server forwards your requests to our API (server to server, within the same hosting infrastructure); it also passes on your IP address so that the API can limit requests per IP address (see section 8). No additional service providers are involved.",
            "The app also keeps a cache of retrieved data on the device so that it starts faster. It is cleared on sign-in and sign-out.",
          ],
        },
        {
          title: "5. Book data and metadata lookup",
          paragraphs: [
            "In your account we store, per book, the ISBN, title, authors, publisher, publication date, language, description, cover address, source of the data, your reading status and your notes. Notes are private and never shown to other users. Legal basis: Art. 6(1)(b) GDPR.",
            "To look up a book, the app sends the ISBN to our server. The server queries the ISBN at Google Books (Google) and Open Library (Internet Archive). Only the ISBN is transmitted, together with the technically necessary details of the server (server IP address, for Google possibly an API key, for Open Library a contact identifier of the service). Your IP address and account data are not passed on to these providers. To relieve the providers we keep the results in a cache (up to 30 days for hits, 24 hours for misses); it contains no personal data.",
            "The app (and your browser, in the library of the web account) loads cover images directly from the address stored in the book record (usually servers of Google or Open Library). These providers thereby learn your IP address and technical connection data. Legal basis: Art. 6(1)(b) or (f) GDPR (displaying covers as part of the app function). [TODO: Check which cover hosts actually occur and whether a cover proxy is wanted.]",
          ],
        },
        {
          title: "6. Camera",
          paragraphs: [
            "The app asks for camera permission to scan ISBN barcodes. Camera images are evaluated on the device only; they are not stored and not transmitted. Only the recognised ISBN is transmitted (see section 5). You can revoke the permission at any time in your system settings; you can then enter ISBNs by hand.",
          ],
        },
        {
          title: "7. Email delivery (Resend)",
          paragraphs: [
            "For emails confirming your address and resetting your password we use the service Resend (Resend, Inc., USA). For this Resend receives your email address, the content of the message (including the link with a one-time token) and technical delivery data. We send no advertising emails or newsletters.",
            "Legal basis: Art. 6(1)(b) GDPR. [TODO: Confirm and enter Resend's data processing region (EU or USA); check the data processing agreement and standard contractual clauses.] On third-country transfers see section 13.",
          ],
        },
        {
          title: "8. Hosting, Cloudflare and server logs",
          paragraphs: [
            "Our servers (website, interface and database) run at Hetzner Online GmbH in Germany. [TODO: Confirm the data centre location and the data processing agreement (DPA) with Hetzner.]",
            "In front of our servers sits the service Cloudflare (Cloudflare, Inc., USA) as proxy, content delivery network and protection against attacks. Cloudflare terminates the TLS encryption and thereby processes all requests to the website and interface, including IP address, transmitted content and request data. [TODO: Confirm the DPA with Cloudflare; check Cloudflare settings (logs, analytics, retention at Cloudflare) and state the actual period here.]",
            "Every access creates log data on our servers: IP address (the original address is passed on by Cloudflare), date and time, HTTP method, requested address (path and parameters), status code, amount of data transferred, browser or app identifier and, in case of errors, error messages. The interface also limits the number of requests per IP address (rate limiting); the counters exist only in working memory and are volatile.",
            "Purpose: operation, security, error analysis and defence against abuse. Legal basis: Art. 6(1)(f) GDPR (legitimate interest in secure and stable operation). Logs are rotated by size (at most 3 files of 10 MB per service) and then overwritten; there is no fixed time period, it depends on traffic. [TODO: Determine the actual typical retention and state it as a period, e.g. \"usually a few days\".]",
            "When you open the confirmation or password links, a one-time token is part of the address and may therefore appear in the logs. It is valid only briefly (see section 11) and worthless after a single use.",
          ],
        },
        {
          title: "9. Crash reports (Sentry)",
          paragraphs: [
            "In case of crashes and errors the app can send technical reports to Sentry (Functional Software, Inc., USA). Reports contain the error message, stack trace, device and app version, operating system and occasionally performance data (a sample of 10% of operations). Before sending, we remove email addresses, tokens, passwords and authorisation headers, request bodies and cookies. We do not give Sentry a user ID or account data. There is no tracking and no profiling. Sentry is active only in released app versions.",
            "Purpose: stability and bug fixing. Legal basis: Art. 6(1)(f) GDPR. We use the EU data region (de.sentry.io). [TODO: Confirm the region in the Sentry project; conclude a DPA; check whether Sentry stores IP addresses on the server side and enter the retention period set in the project.] On third-country transfers see section 13.",
          ],
        },
        {
          title: "10. Website",
          paragraphs: [
            "The website uses no analytics, tracking or advertising services. The public pages (e.g. home page, privacy policy, legal notice, support) set no cookies and store no information on your device.",
            "When you sign in to the web account, we set exactly one cookie called bs_session. It contains the session token we use to recognise you on later requests. It is an httpOnly cookie (not readable by scripts in the browser) with SameSite=Lax, in production also with the Secure attribute (HTTPS only), and expires after 7 days at most; it is deleted when you sign out. There are no other cookies. The cookie is strictly necessary for the sign-in you request, so consent under section 25(2) no. 2 TDDDG is not required. Processing of the token is based on Art. 6(1)(b) GDPR.",
            "Fonts are stored when the site is built and delivered from our own server; no fonts or scripts are loaded from third-party servers. The only exception are the cover images in the library of the web account, which your browser loads directly from Google Books or Open Library (see section 5); these providers learn your IP address in the process.",
            "When you visit the website, the log data from section 8 is created. If you contact us by email (e.g. via a mailto link), we process your details to handle your request (Art. 6(1)(b) or (f) GDPR) and delete them once the request is dealt with and no retention duties apply. [TODO: Set a concrete deletion period for support emails.]",
            "In the app, the links to privacy policy, legal notice and support open the browser or mail program outside the app. The terms of that program apply to processing there.",
          ],
        },
        {
          title: "11. Storage period and deletion",
          bullets: [
            "Account data, books and notes: until you delete your account.",
            "Deleting the account: in the app under Settings → Account details → Delete account permanently, or in the browser in the web account at /de/konto. Account, sessions, books and notes are deleted from the database immediately. Alternatively by email to privacy@muhrindustries.com from your registered address; see also the page /konto-loeschen.",
            "Sessions: expire by default after 30 days in the app and after 7 days in the web account (both configurable), the bs_session cookie after 7 days at most; sessions are deleted on sign-out and on password change or reset; expired sessions are removed every 6 hours.",
            "Email verification token: valid for 24 hours. Password reset token: valid for 1 hour. Expired or used tokens are deleted every 6 hours.",
            "Unverified accounts are deleted automatically after 7 days.",
            "Book data cache: 30 days (hits) or 24 hours (misses); no personal reference.",
            "Server logs: see section 8. Crash reports: [TODO: retention period at Sentry].",
            "Backups: We back up the database daily in encrypted form. We keep the daily backups of the last 7 days, the weekly backups of the last 4 weeks and the monthly backups of the last 6 months. Deleted data therefore remains in these backups for up to about 6 months and is finally deleted when the period expires.",
            "Statutory retention duties remain unaffected. [TODO: Check whether any apply to support correspondence.]",
          ],
        },
        {
          title: "12. Recipients and processors",
          paragraphs: ["Recipients of your data, as described above, are:"],
          bullets: [
            "Hetzner Online GmbH, Germany: hosting.",
            "Cloudflare, Inc., USA: proxy, CDN, protection against attacks.",
            "Resend, Inc., USA: sending confirmation and password emails.",
            "Functional Software, Inc. (Sentry), USA: crash reports.",
            "Google (Google Books) and Internet Archive (Open Library): lookup of book data by ISBN and delivery of cover images. They are not processors but independent controllers.",
            "[TODO: Name the backup provider (storage location of the restic repository).]",
            "Authorities and courts, where we are legally obliged to disclose.",
          ],
          after: [
            "[TODO: Confirm contracts under Art. 28 GDPR with Hetzner, Cloudflare, Resend and Sentry.] In addition, Apple (App Store) and Google (Play Store) process data on their own responsibility when you download the app; we have no influence on that.",
          ],
        },
        {
          title: "13. Transfers to third countries",
          paragraphs: [
            "Cloudflare, Resend and Sentry are companies based in the USA. A transfer of personal data there cannot be ruled out. The basis is, where the provider is certified, the European Commission's adequacy decision on the EU-US Data Privacy Framework (Art. 45 GDPR), and otherwise standard contractual clauses (Art. 46(2)(c) GDPR).",
            "[TODO: Check and enter per provider: DPF certification (Cloudflare, Resend, Functional Software) or concluded standard contractual clauses, and the data processing region.]",
            "Google and Internet Archive receive data during metadata lookups and cover retrieval as described in section 5. [TODO: Check the legal basis for the transfer in cover retrievals (Google, USA).]",
          ],
        },
        {
          title: "14. Your rights",
          paragraphs: ["You have the following rights against us:"],
          bullets: [
            "access (Art. 15 GDPR),",
            "rectification (Art. 16 GDPR),",
            "erasure (Art. 17 GDPR),",
            "restriction of processing (Art. 18 GDPR),",
            "data portability (Art. 20 GDPR): you can export your account data and books as a JSON or CSV file in the web account (also available through our API),",
            "withdrawal of consent with effect for the future (Art. 7(3) GDPR), where we obtain consent.",
          ],
          after: [
            "Right to object (Art. 21 GDPR): You may object at any time, on grounds relating to your particular situation, to processing of your data that we base on Art. 6(1)(f) GDPR (server logs, crash reports). We will then no longer process the data unless we demonstrate compelling legitimate grounds that override your interests, or the processing serves the establishment, exercise or defence of legal claims.",
            "To exercise your rights, write to privacy@muhrindustries.com. To protect your data we may ask for proof that the request comes from you.",
            "Right to lodge a complaint: You may complain to a data protection supervisory authority (Art. 77 GDPR), in particular at your place of residence or at our seat. The authority responsible for us is: [TODO: enter the competent supervisory authority according to the controller's seat, name and address].",
          ],
        },
        {
          title: "15. No automated decision-making, no tracking",
          paragraphs: [
            "No automated decision-making including profiling within the meaning of Art. 22 GDPR takes place. We run no advertising and no tracking, use no advertising IDs and pass on no data for advertising purposes. Providing your data is neither legally nor contractually required; however, without the details in section 4 you cannot create an account. You can use guest mode without an account.",
          ],
        },
        {
          title: "16. Children",
          paragraphs: [
            "Bookstate is not aimed specifically at children. If you are under 16, please use an account only with the consent of your parents or guardians. If we learn that we have received a child's data without the required consent, we will delete it. [TODO: Have the age limit and wording reviewed legally.]",
          ],
        },
        {
          title: "17. Changes",
          paragraphs: [
            "We update this policy when the app, the website or the law changes. The version published here applies. As of: December 2026.",
          ],
        },
      ],
    },
    agb: agb.en,
  },

  account: {
    nav: { login: "Sign in", library: "My library", logout: "Sign out" },
    labels: {
      name: "Name",
      email: "Email address",
      password: "Password",
      newPassword: "New password",
    },
    passwordHint: "At least 8 characters.",
    signIn: {
      title: "Sign in",
      intro: "Sign in to see your library in the browser.",
      signedOutAll: "You have been signed out on all devices.",
      submit: "Sign in",
      forgot: "Forgot your password?",
      noAccount: "No account yet?",
      register: "Register now",
      unverifiedHint: "Please confirm your email address first using the link in the email.",
      resend: "Resend confirmation email",
      resent: "If needed, we have sent you a new confirmation email.",
    },
    signUp: {
      title: "Create account",
      intro: "One account for the app and the browser.",
      submit: "Register",
      haveAccount: "Already have an account?",
      login: "Sign in",
      checkTitle: "Check your inbox",
      checkBody:
        "We sent you an email with a confirmation link. After that you can sign in.",
      toLogin: "Go to sign in",
    },
    forgot: {
      title: "Forgot password",
      intro: "We will email you a reset link.",
      submit: "Send link",
      sentTitle: "Email on its way",
      sentBody:
        "If an account exists for this address, we have sent a link to reset the password.",
      back: "Back to sign in",
    },
    verify: {
      title: "Confirm email address",
      intro: "Confirm your email address to activate your account.",
      submit: "Confirm email address",
      success: "Your email address is confirmed. You can sign in now.",
      missingToken: "The link is incomplete. Open it directly from the email.",
      browser: "Sign in in the browser",
      app: "Open in the app",
    },
    reset: {
      title: "Reset password",
      intro: "Choose a new password for your account.",
      submit: "Save password",
      success: "Your password has been changed. Sign in with your new password.",
      missingToken: "The link is incomplete. Open it directly from the email.",
      browser: "Sign in in the browser",
      app: "Open in the app",
    },
    placeholder: {
      hello: "Hello",
      library: { title: "My library", soon: "Your library in the browser is coming soon." },
      account: { title: "Account", soon: "Account management is coming soon." },
    },
    errors: {
      INVALID_CREDENTIALS: "Email address or password is incorrect.",
      EMAIL_NOT_VERIFIED: "Your email address is not confirmed yet.",
      ALREADY_EXISTS: "An account with this email address already exists.",
      INVALID_VERIFICATION_TOKEN: "The confirmation link is invalid or has expired.",
      INVALID_RESET_TOKEN: "The reset link is invalid or has expired.",
      VALIDATION_ERROR: "Please check your input.",
      RATE_LIMITED: "Too many attempts. Please wait a moment and try again.",
      UNAVAILABLE: "The service is currently unavailable. Please try again later.",
      GENERIC: "Something went wrong. Please try again.",
      invalidEmail: "Please enter a valid email address.",
      shortPassword: "The password needs at least 8 characters.",
      longPassword: "The password must be at most 128 characters.",
      missingName: "Please enter your name.",
    },
  },
};
