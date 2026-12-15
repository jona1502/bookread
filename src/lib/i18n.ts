/* eslint-disable import/no-named-as-default-member */
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { Platform } from 'react-native';
import { brand } from '@/constants/brand';

const resources = {
  de: { translation: {
    appName: 'Bookread', library: 'Bibliothek', scan: 'Scannen', settings: 'Einstellungen',
    signIn: 'Anmelden', signUp: 'Konto erstellen', name: 'Name', email: 'E-Mail', password: 'Passwort',
    confirmPassword: 'Passwort wiederholen', forgotPassword: 'Passwort vergessen?',
    resetPassword: 'Reset-Link senden', noAccount: 'Noch kein Konto?', haveAccount: 'Schon registriert?',
    emailConfirmation: 'Bitte bestätige deine E-Mail-Adresse, bevor du dich anmeldest.',
    configurationMissing: 'Die API ist noch nicht konfiguriert. Ergänze zuerst EXPO_PUBLIC_API_URL in der .env-Datei.',
    required: 'Bitte fülle alle Pflichtfelder aus.', passwordsDiffer: 'Die Passwörter stimmen nicht überein.',
    booksCount: '{{count}} Bücher', emptyLibrary: 'Deine Bibliothek ist noch leer.',
    emptyLibraryHint: 'Scanne den Barcode deines ersten Buches.', search: 'Titel, Autor oder ISBN suchen',
    all: 'Alle', unread: 'Ungelesen', reading: 'Lese ich', read: 'Gelesen', paused: 'Pausiert',
    newest: 'Neueste', titleSort: 'Titel', authorSort: 'Autor', retry: 'Erneut versuchen',
    offlineReadOnly: 'Offline: Deine gespeicherte Bibliothek ist lesbar, Änderungen sind deaktiviert.',
    cameraPermission: 'Die Kamera wird benötigt, um Buchcodes zu scannen.', allowCamera: 'Kamera erlauben',
    openSettings: 'Einstellungen öffnen', pointCamera: 'Barcode auf der Buchrückseite scannen',
    invalidCode: 'Dieser Code enthält keine gültige ISBN.', scanAgain: 'Erneut scannen',
    alreadyExists: 'Dieses Buch ist bereits in deiner Bibliothek.', lookup: 'Buchdaten werden geladen …',
    noMetadata: 'Keine Buchdaten gefunden. Ergänze die Angaben manuell.', lookupUnreachable: 'Server nicht erreichbar. Buchdaten konnten nicht geladen werden – du kannst sie manuell ergänzen oder es erneut versuchen.', newBook: 'Buch hinzufügen',
    editBook: 'Buch bearbeiten', title: 'Titel', authors: 'Autoren (mit Komma trennen)',
    publisher: 'Verlag', publishedDate: 'Erscheinungsdatum', language: 'Sprache',
    description: 'Beschreibung', coverUrl: 'Cover-URL', status: 'Lesestatus', notes: 'Notizen',
    save: 'Speichern', moreDetails: 'Weitere Angaben', coverImageLink: 'Link zum Titelbild', authorsShort: 'Autoren', authorsHint: 'Mit Komma trennen', languageHint: 'z. B. de, en', untitledBook: 'Ohne Titel',
    langNames: { de: 'Deutsch', en: 'Englisch', fr: 'Französisch', es: 'Spanisch', it: 'Italienisch', pt: 'Portugiesisch', nl: 'Niederländisch', pl: 'Polnisch', ru: 'Russisch', ja: 'Japanisch', zh: 'Chinesisch', sv: 'Schwedisch', da: 'Dänisch', tr: 'Türkisch' },
    delete: 'Buch löschen', deleteConfirm: 'Dieses Buch wirklich löschen?',
    cancel: 'Abbrechen', account: 'Konto', accountDetails: 'Kontodetails', signOut: 'Abmelden', appLanguage: 'App-Sprache',
    currentPassword: 'Aktuelles Passwort', currentPasswordForEmail: 'Aktuelles Passwort (nur bei neuer E-Mail)',
    changePassword: 'Passwort ändern', confirmNewPassword: 'Neues Passwort wiederholen',
    saveProfile: 'Kontodaten speichern', profileUpdated: 'Deine Kontodaten wurden gespeichert.',
    emailChangeTitle: 'Bitte bestätige deine neue Adresse', emailChangeHint: 'Wir haben einen Bestätigungslink an {{email}} gesendet. Bis zur Bestätigung bleibst du auf diesem Gerät angemeldet; für eine neue Anmeldung musst du die Adresse zuerst bestätigen.',
    emailChangeConfirmTitle: 'Neue E-Mail-Adresse korrekt?', emailChangeConfirmMessage: 'Deine E-Mail-Adresse wird geändert zu {{email}}. Bitte prüfe sie auf Tippfehler.', confirm: 'Bestätigen',
    security: 'Sicherheit',
    german: 'Deutsch', english: 'Englisch', deleteAccount: 'Konto endgültig löschen',
    deleteAccountPassword: 'Aktuelles Passwort zur Bestätigung', deleteAccountConfirm: 'Konto und alle Bücher dauerhaft löschen? Dies kann nicht rückgängig gemacht werden.',
    dangerZone: 'Gefahrenbereich', offlineAction: 'Diese Aktion benötigt eine Internetverbindung.',
    genericError: 'Etwas ist schiefgelaufen. Bitte versuche es erneut.', resetSent: 'Prüfe dein E-Mail-Postfach.',
    a11yManualEntry: 'ISBN manuell eingeben', a11yAddBook: 'Buch hinzufügen', a11yClearSearch: 'Suche löschen',
    errorBoundaryTitle: 'Etwas ist schiefgelaufen', errorBoundaryHint: 'Keine Sorge, deine Bücher sind sicher. Bitte versuche es noch einmal.', errorBoundaryRetry: 'Erneut versuchen',
    requestTimeout: 'Der Server antwortet nicht. Bitte später erneut versuchen.', later: 'Später', networkError: 'Keine Verbindung zum Server. Prüfe deine Internetverbindung.',
    invalidCredentials: 'E-Mail oder Passwort ist falsch.', invalidPassword: 'Das aktuelle Passwort ist falsch.', alreadyExistsError: 'Diese Angabe ist bereits vergeben.', invalidToken: 'Der Link ist ungültig oder abgelaufen.', invalidIsbn: 'Die ISBN ist ungültig.', rateLimited: 'Zu viele Versuche. Bitte warte kurz und versuche es erneut.', invalidLinkTitle: 'Link ungültig', backToLogin: 'Zurück zur Anmeldung',
    bookNotFound: 'Buch nicht gefunden.', metadataSource: 'Datenquelle', manual: 'Manuell',
    newPassword: 'Neues Passwort', passwordUpdated: 'Dein Passwort wurde geändert.',
    welcomeChoice: 'Wie möchtest du deine Bibliothek verwenden?', continueAsGuest: 'Als Gast starten', guest: 'Gast',
    guestLocalHint: 'Nur auf diesem Gerät gespeichert', signInForSync: 'Anmelden und synchronisieren',
    privacy: 'Datenschutz', imprint: 'Impressum', support: 'Support',
    signOutEverywhere: 'Auf allen Geräten abmelden', signOutEverywhereConfirm: 'Alle Sitzungen beenden, auch in der Web-Bibliothek und auf anderen Geräten? Du wirst auch hier abgemeldet.',
    errorTitle: 'Fehler', ok: 'OK', close: 'Schließen', noResults: 'Keine Treffer', noResultsHint: 'Kein Buch passt zu Suche oder Filter.', resetFilters: 'Filter zurücksetzen',
    sectionAccount: 'Konto', sectionPreferences: 'Einstellungen', sectionAbout: 'Info', sectionData: 'Daten',
    deleteGuestLibraryHint: 'Entfernt alle Bücher und Notizen, die nur auf diesem Gerät gespeichert sind.',
    sortBy: 'Sortieren nach', a11ySort: 'Sortierung ändern',
    importGuestTitle: 'Gastbibliothek übernehmen',
    importGuestSummary: '{{count}} lokale Bücher, davon {{conflicts}} Konflikte.', conflictDefault: 'Bei Konflikten bleibt standardmäßig die Cloudversion erhalten.',
    useGuestVersion: 'Gastversion verwenden', useCloudVersion: 'Cloudversion behalten', confirmImport: 'Import bestätigen', importComplete: 'Die Gastbibliothek wurde übernommen.', noGuestBooks: 'Keine lokalen Gastbücher vorhanden.',
    verificationRunning: 'E-Mail-Adresse wird bestätigt …', verificationSuccess: 'E-Mail-Adresse bestätigt', verificationFailed: 'Bestätigung fehlgeschlagen', verificationFailedHint: 'Der Link ist ungültig oder abgelaufen.',
    emailNotVerified: 'E-Mail noch nicht bestätigt', emailNotVerifiedHint: 'Bestätige deine Adresse oder fordere eine neue E-Mail an.', resendVerification: 'Erneut senden', verificationResent: 'Die Bestätigungs-E-Mail wurde erneut gesendet.',
    deleteGuestLibrary: 'Lokale Gastbibliothek löschen', deleteGuestLibraryConfirm: 'Alle lokalen Bücher und Notizen auf diesem Gerät dauerhaft löschen?',
  } },
  en: { translation: {
    appName: 'Bookread', library: 'Library', scan: 'Scan', settings: 'Settings',
    signIn: 'Sign in', signUp: 'Create account', name: 'Name', email: 'Email', password: 'Password',
    confirmPassword: 'Repeat password', forgotPassword: 'Forgot password?', resetPassword: 'Send reset link',
    noAccount: 'No account yet?', haveAccount: 'Already registered?',
    emailConfirmation: 'Please confirm your email address before signing in.',
    configurationMissing: 'The API is not configured yet. Add EXPO_PUBLIC_API_URL to the .env file first.',
    required: 'Please complete all required fields.', passwordsDiffer: 'The passwords do not match.',
    booksCount: '{{count}} books', emptyLibrary: 'Your library is still empty.',
    emptyLibraryHint: 'Scan the barcode of your first book.', search: 'Search title, author or ISBN',
    all: 'All', unread: 'Unread', reading: 'Reading', read: 'Read', paused: 'Paused',
    newest: 'Newest', titleSort: 'Title', authorSort: 'Author', retry: 'Try again',
    offlineReadOnly: 'Offline: Your saved library is available, but changes are disabled.',
    cameraPermission: 'Camera access is needed to scan book codes.', allowCamera: 'Allow camera',
    openSettings: 'Open settings', pointCamera: 'Scan the barcode on the back of the book',
    invalidCode: 'This code does not contain a valid ISBN.', scanAgain: 'Scan again',
    alreadyExists: 'This book is already in your library.', lookup: 'Loading book data …',
    noMetadata: 'No book data found. Complete the fields manually.', lookupUnreachable: 'Server unreachable. Book data could not be loaded – complete the fields manually or try again.', newBook: 'Add book',
    editBook: 'Edit book', title: 'Title', authors: 'Authors (comma-separated)', publisher: 'Publisher',
    publishedDate: 'Publication date', language: 'Language', description: 'Description',
    coverUrl: 'Cover URL', status: 'Reading status', notes: 'Notes', save: 'Save', moreDetails: 'More details', coverImageLink: 'Cover image link', authorsShort: 'Authors', authorsHint: 'Separate with commas', languageHint: 'e.g. de, en', untitledBook: 'Untitled',
    langNames: { de: 'German', en: 'English', fr: 'French', es: 'Spanish', it: 'Italian', pt: 'Portuguese', nl: 'Dutch', pl: 'Polish', ru: 'Russian', ja: 'Japanese', zh: 'Chinese', sv: 'Swedish', da: 'Danish', tr: 'Turkish' },
    delete: 'Delete book', deleteConfirm: 'Really delete this book?', cancel: 'Cancel', account: 'Account',
    accountDetails: 'Account details', signOut: 'Sign out', appLanguage: 'App language',
    currentPassword: 'Current password', currentPasswordForEmail: 'Current password (only for a new email)',
    changePassword: 'Change password', confirmNewPassword: 'Repeat new password',
    saveProfile: 'Save account details', profileUpdated: 'Your account details have been saved.',
    emailChangeTitle: 'Please confirm your new address', emailChangeHint: 'We sent a verification link to {{email}}. Until you verify it, you stay signed in on this device; to sign in again you must verify the address first.',
    emailChangeConfirmTitle: 'Is the new email address correct?', emailChangeConfirmMessage: 'Your email address will be changed to {{email}}. Please check it for typos.', confirm: 'Confirm',
    security: 'Security',
    german: 'German', english: 'English',
    deleteAccount: 'Permanently delete account', signOutEverywhere: 'Sign out on all devices',
    signOutEverywhereConfirm: 'End all sessions, including the web library and other devices? You will be signed out here too.',
    deleteAccountPassword: 'Current password to confirm', deleteAccountConfirm: 'Permanently delete your account and all books? This cannot be undone.',
    dangerZone: 'Danger zone', offlineAction: 'This action requires an internet connection.',
    genericError: 'Something went wrong. Please try again.', resetSent: 'Check your email inbox.',
    a11yManualEntry: 'Enter ISBN manually', a11yAddBook: 'Add book', a11yClearSearch: 'Clear search',
    errorBoundaryTitle: 'Something went wrong', errorBoundaryHint: 'Do not worry, your books are safe. Please try again.', errorBoundaryRetry: 'Try again',
    requestTimeout: 'The server is not responding. Please try again later.', later: 'Later', networkError: 'Cannot reach the server. Check your internet connection.',
    invalidCredentials: 'Incorrect email or password.', invalidPassword: 'The current password is incorrect.', alreadyExistsError: 'This value is already taken.', invalidToken: 'The link is invalid or has expired.', invalidIsbn: 'The ISBN is invalid.', rateLimited: 'Too many attempts. Please wait a moment and try again.', invalidLinkTitle: 'Invalid link', backToLogin: 'Back to sign in',
    bookNotFound: 'Book not found.', metadataSource: 'Data source', manual: 'Manual',
    newPassword: 'New password', passwordUpdated: 'Your password has been changed.',
    welcomeChoice: 'How would you like to use your library?', continueAsGuest: 'Continue as guest', guest: 'Guest',
    guestLocalHint: 'Stored only on this device', signInForSync: 'Sign in and sync',
    privacy: 'Privacy', imprint: 'Imprint', support: 'Support',
    errorTitle: 'Error', ok: 'OK', close: 'Close', noResults: 'No results', noResultsHint: 'No book matches your search or filter.', resetFilters: 'Reset filters',
    sectionAccount: 'Account', sectionPreferences: 'Preferences', sectionAbout: 'About', sectionData: 'Data',
    deleteGuestLibraryHint: 'Removes all books and notes stored only on this device.',
    sortBy: 'Sort by', a11ySort: 'Change sort order',
    importGuestTitle: 'Import guest library',
    importGuestSummary: '{{count}} local books, including {{conflicts}} conflicts.', conflictDefault: 'For conflicts, the cloud version is kept by default.',
    useGuestVersion: 'Use guest version', useCloudVersion: 'Keep cloud version', confirmImport: 'Confirm import', importComplete: 'The guest library has been imported.', noGuestBooks: 'No local guest books found.',
    verificationRunning: 'Confirming email address …', verificationSuccess: 'Email address confirmed', verificationFailed: 'Confirmation failed', verificationFailedHint: 'The link is invalid or has expired.',
    emailNotVerified: 'Email not verified', emailNotVerifiedHint: 'Verify your address or request another email.', resendVerification: 'Send again', verificationResent: 'The verification email was sent again.',
    deleteGuestLibrary: 'Delete local guest library', deleteGuestLibraryConfirm: 'Permanently delete all local books and notes on this device?',
  } },
};

const deviceLanguage = Intl.DateTimeFormat().resolvedOptions().locale.startsWith('en') ? 'en' : 'de';
i18n.use(initReactI18next).init({ resources, lng: deviceLanguage, fallbackLng: 'de', interpolation: { escapeValue: false } });
if (Platform.OS !== 'web' || typeof window !== 'undefined') {
  (async () => {
    let value = await AsyncStorage.getItem(brand.storage.language);
    if (!value) {
      value = await AsyncStorage.getItem(brand.legacyStorage.language);
      if (value) await AsyncStorage.setItem(brand.storage.language, value);
    }
    await AsyncStorage.removeItem(brand.legacyStorage.language);
    if (value === 'de' || value === 'en') await i18n.changeLanguage(value);
  })();
}

export async function setAppLanguage(language: 'de' | 'en') {
  await i18n.changeLanguage(language);
  await AsyncStorage.setItem(brand.storage.language, language);
  await AsyncStorage.removeItem(brand.legacyStorage.language);
}

export default i18n;
