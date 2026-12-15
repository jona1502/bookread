/**
 * Texte des Konto-Bereichs (/[lang]/konto) und der Löschbestätigung.
 * Formulierungen orientieren sich an der mobilen App (src/lib/i18n.ts).
 */
const de = {
  metaTitle: "Mein Konto",
  intro: "Profil, Sicherheit, Datenexport und Kontolöschung.",
  signedInAs: "Angemeldet als",
  errors: {
    INVALID_PASSWORD: "Das aktuelle Passwort ist falsch.",
    ALREADY_EXISTS: "Diese E-Mail-Adresse ist bereits vergeben.",
    VALIDATION_ERROR: "Bitte prüfe deine Eingaben.",
    RATE_LIMITED: "Zu viele Versuche. Bitte warte einen Moment und versuche es erneut.",
    UNAVAILABLE: "Der Dienst ist gerade nicht erreichbar. Bitte versuche es später erneut.",
    GENERIC: "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
    missingName: "Bitte gib deinen Namen an.",
    invalidEmail: "Bitte gib eine gültige E-Mail-Adresse ein.",
    passwordRequired: "Bitte gib dein aktuelles Passwort ein.",
    shortPassword: "Das Passwort braucht mindestens 8 Zeichen.",
    longPassword: "Das Passwort darf höchstens 128 Zeichen lang sein.",
    passwordsDiffer: "Die Passwörter stimmen nicht überein.",
    emailNotConfirmed: "Bitte bestätige, dass die neue Adresse korrekt ist.",
    deleteWordMismatch: "Bitte tippe das Bestätigungswort genau so ein.",
  },
  profile: {
    title: "Profil",
    name: "Name",
    email: "E-Mail-Adresse",
    currentPasswordForEmail: "Aktuelles Passwort (zur Bestätigung der neuen Adresse)",
    emailConfirmTitle: "Neue E-Mail-Adresse korrekt?",
    emailConfirmMessage:
      "Deine E-Mail-Adresse wird geändert zu {{email}}. Bitte prüfe sie auf Tippfehler.",
    emailConfirmCheckbox: "Ja, die neue Adresse ist korrekt.",
    submit: "Profil speichern",
    saved: "Dein Profil wurde gespeichert.",
    emailChangeTitle: "Bitte bestätige deine neue Adresse",
    emailChangeHint:
      "Wir haben einen Bestätigungslink an {{email}} gesendet. Bis zur Bestätigung bleibst du auf diesem Gerät angemeldet; für eine neue Anmeldung musst du die Adresse zuerst bestätigen.",
  },
  password: {
    title: "Passwort ändern",
    current: "Aktuelles Passwort",
    next: "Neues Passwort",
    confirm: "Neues Passwort wiederholen",
    hint: "Mindestens 8 Zeichen.",
    submit: "Passwort ändern",
    saved: "Dein Passwort wurde geändert. Auf allen anderen Geräten wurdest du abgemeldet.",
  },
  exportData: {
    title: "Daten exportieren",
    body: "Lade deine Bücher und Kontodaten als Datei herunter.",
    json: "JSON herunterladen",
    csv: "CSV herunterladen",
  },
  sessions: {
    title: "Sitzungen",
    body: "Meldet dich auf diesem und allen anderen Geräten ab, auch in der App.",
    submit: "Auf allen Geräten abmelden",
    signOut: "Abmelden",
  },
  danger: {
    title: "Konto löschen",
    body: "Dein Konto, alle aktiven Sitzungen sowie gespeicherte Bücher und Notizen werden dauerhaft gelöscht. Das kann nicht rückgängig gemacht werden.",
    guestNote:
      "Eine lokale Gastbibliothek in der App auf deinem Gerät ist keinem Konto zugeordnet und bleibt unberührt. Sicherungskopien werden gemäß Datenschutzerklärung nach Ablauf der dort genannten Frist gelöscht.",
    word: "LÖSCHEN",
    confirmLabel: "Tippe {{word}} zur Bestätigung",
    passwordLabel: "Aktuelles Passwort zur Bestätigung",
    submit: "Konto endgültig löschen",
  },
  deleted: {
    title: "Konto gelöscht",
    body: "Dein Bookstate-Konto wurde dauerhaft gelöscht. Eine lokale Gastbibliothek in der App bleibt unberührt.",
    home: "Zur Startseite",
  },
  deletePage: {
    browserTitle: "Im Browser löschen",
    browserLink: "Jetzt im Browser löschen",
    loginLink: "Anmelden, um dein Konto im Browser zu löschen",
  },
  pending: "Bitte warten …",
};

const en: typeof de = {
  metaTitle: "My account",
  intro: "Profile, security, data export and account deletion.",
  signedInAs: "Signed in as",
  errors: {
    INVALID_PASSWORD: "The current password is incorrect.",
    ALREADY_EXISTS: "This email address is already taken.",
    VALIDATION_ERROR: "Please check your input.",
    RATE_LIMITED: "Too many attempts. Please wait a moment and try again.",
    UNAVAILABLE: "The service is currently unavailable. Please try again later.",
    GENERIC: "Something went wrong. Please try again.",
    missingName: "Please enter your name.",
    invalidEmail: "Please enter a valid email address.",
    passwordRequired: "Please enter your current password.",
    shortPassword: "The password needs at least 8 characters.",
    longPassword: "The password may be at most 128 characters long.",
    passwordsDiffer: "The passwords do not match.",
    emailNotConfirmed: "Please confirm that the new address is correct.",
    deleteWordMismatch: "Please type the confirmation word exactly as shown.",
  },
  profile: {
    title: "Profile",
    name: "Name",
    email: "Email address",
    currentPasswordForEmail: "Current password (to confirm the new address)",
    emailConfirmTitle: "Is the new email address correct?",
    emailConfirmMessage:
      "Your email address will be changed to {{email}}. Please check it for typos.",
    emailConfirmCheckbox: "Yes, the new address is correct.",
    submit: "Save profile",
    saved: "Your profile has been saved.",
    emailChangeTitle: "Please confirm your new address",
    emailChangeHint:
      "We sent a verification link to {{email}}. Until you verify it, you stay signed in on this device; to sign in again you must verify the address first.",
  },
  password: {
    title: "Change password",
    current: "Current password",
    next: "New password",
    confirm: "Repeat new password",
    hint: "At least 8 characters.",
    submit: "Change password",
    saved: "Your password has been changed. You were signed out on all other devices.",
  },
  exportData: {
    title: "Export data",
    body: "Download your books and account data as a file.",
    json: "Download JSON",
    csv: "Download CSV",
  },
  sessions: {
    title: "Sessions",
    body: "Signs you out on this and all other devices, including the app.",
    submit: "Sign out on all devices",
    signOut: "Sign out",
  },
  danger: {
    title: "Delete account",
    body: "Your account, all active sessions and saved books and notes will be permanently deleted. This cannot be undone.",
    guestNote:
      "A local guest library in the app on your device is not linked to an account and is not affected. Backups are purged according to the privacy policy once the retention period stated there has passed.",
    word: "DELETE",
    confirmLabel: "Type {{word}} to confirm",
    passwordLabel: "Current password to confirm",
    submit: "Permanently delete account",
  },
  deleted: {
    title: "Account deleted",
    body: "Your Bookstate account has been permanently deleted. A local guest library in the app is not affected.",
    home: "Back to home",
  },
  deletePage: {
    browserTitle: "Delete in the browser",
    browserLink: "Delete now in the browser",
    loginLink: "Sign in to delete your account in the browser",
  },
  pending: "Please wait …",
};

export const kontoText = { de, en };
export type KontoText = typeof de;
