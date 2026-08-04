/* eslint-disable import/no-named-as-default-member */
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { Platform } from 'react-native';

const resources = {
  de: { translation: {
    appName: 'Shelvio', library: 'Bibliothek', scan: 'Scannen', settings: 'Einstellungen',
    signIn: 'Anmelden', signUp: 'Konto erstellen', email: 'E-Mail', password: 'Passwort',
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
    cameraPermission: 'Die Kamera wird benötigt, um Buchcodes und Bücher zu erkennen.', allowCamera: 'Kamera erlauben',
    openSettings: 'Einstellungen öffnen', pointCamera: 'Barcode scannen oder Cover/Buchrücken fotografieren',
    invalidCode: 'Dieser Code enthält keine gültige ISBN.', scanAgain: 'Erneut scannen',
    recognizePhoto: 'Cover oder Buchrücken erkennen', photoMatches: 'Welches Buch ist es?',
    photoNoMatch: 'Kein passendes Buch gefunden. Fotografiere Titel und Autor möglichst scharf.',
    photoRecognitionFailed: 'Das Foto konnte nicht erkannt werden. Bitte versuche es erneut.',
    photoAiPrivacy: 'Das Foto wird zur Erkennung einmalig an OpenAI übertragen und nicht von Shelvio gespeichert.',
    alreadyExists: 'Dieses Buch ist bereits in deiner Bibliothek.', lookup: 'Buchdaten werden geladen …',
    noMetadata: 'Keine Buchdaten gefunden. Ergänze die Angaben manuell.', newBook: 'Buch hinzufügen',
    editBook: 'Buch bearbeiten', title: 'Titel', authors: 'Autoren (mit Komma trennen)',
    publisher: 'Verlag', publishedDate: 'Erscheinungsdatum', language: 'Sprache',
    description: 'Beschreibung', coverUrl: 'Cover-URL', status: 'Lesestatus', notes: 'Notizen',
    save: 'Speichern', delete: 'Buch löschen', deleteConfirm: 'Dieses Buch wirklich löschen?',
    cancel: 'Abbrechen', account: 'Konto', signOut: 'Abmelden', appLanguage: 'App-Sprache',
    german: 'Deutsch', english: 'Englisch', deleteAccount: 'Konto endgültig löschen',
    deleteAccountConfirm: 'Konto und alle Bücher dauerhaft löschen? Dies kann nicht rückgängig gemacht werden.',
    dangerZone: 'Gefahrenbereich', offlineAction: 'Diese Aktion benötigt eine Internetverbindung.',
    genericError: 'Etwas ist schiefgelaufen. Bitte versuche es erneut.', resetSent: 'Prüfe dein E-Mail-Postfach.',
    bookNotFound: 'Buch nicht gefunden.', metadataSource: 'Datenquelle', manual: 'Manuell',
    newPassword: 'Neues Passwort', passwordUpdated: 'Dein Passwort wurde geändert.',
  } },
  en: { translation: {
    appName: 'Shelvio', library: 'Library', scan: 'Scan', settings: 'Settings',
    signIn: 'Sign in', signUp: 'Create account', email: 'Email', password: 'Password',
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
    cameraPermission: 'Camera access is needed to scan book codes and recognize books.', allowCamera: 'Allow camera',
    openSettings: 'Open settings', pointCamera: 'Scan a barcode or photograph a cover/book spine',
    invalidCode: 'This code does not contain a valid ISBN.', scanAgain: 'Scan again',
    recognizePhoto: 'Recognize cover or book spine', photoMatches: 'Which book is it?',
    photoNoMatch: 'No matching book was found. Photograph the title and author as sharply as possible.',
    photoRecognitionFailed: 'The photo could not be recognized. Please try again.',
    photoAiPrivacy: 'The photo is sent once to OpenAI for recognition and is not stored by Shelvio.',
    alreadyExists: 'This book is already in your library.', lookup: 'Loading book data …',
    noMetadata: 'No book data found. Complete the fields manually.', newBook: 'Add book',
    editBook: 'Edit book', title: 'Title', authors: 'Authors (comma-separated)', publisher: 'Publisher',
    publishedDate: 'Publication date', language: 'Language', description: 'Description',
    coverUrl: 'Cover URL', status: 'Reading status', notes: 'Notes', save: 'Save',
    delete: 'Delete book', deleteConfirm: 'Really delete this book?', cancel: 'Cancel', account: 'Account',
    signOut: 'Sign out', appLanguage: 'App language', german: 'German', english: 'English',
    deleteAccount: 'Permanently delete account',
    deleteAccountConfirm: 'Permanently delete your account and all books? This cannot be undone.',
    dangerZone: 'Danger zone', offlineAction: 'This action requires an internet connection.',
    genericError: 'Something went wrong. Please try again.', resetSent: 'Check your email inbox.',
    bookNotFound: 'Book not found.', metadataSource: 'Data source', manual: 'Manual',
    newPassword: 'New password', passwordUpdated: 'Your password has been changed.',
  } },
};

const languageKey = 'shelvio-language';
/** Schlüssel aus der Zeit vor der Umbenennung; wird einmalig übernommen. */
const legacyLanguageKey = 'booknest-language';

const deviceLanguage = Intl.DateTimeFormat().resolvedOptions().locale.startsWith('en') ? 'en' : 'de';
i18n.use(initReactI18next).init({ resources, lng: deviceLanguage, fallbackLng: 'de', interpolation: { escapeValue: false } });
if (Platform.OS !== 'web' || typeof window !== 'undefined') {
  AsyncStorage.multiGet([languageKey, legacyLanguageKey]).then(async ([[, stored], [, legacy]]) => {
    const value = stored ?? legacy;
    if (value !== 'de' && value !== 'en') return;
    if (!stored) await AsyncStorage.setItem(languageKey, value);
    if (legacy) await AsyncStorage.removeItem(legacyLanguageKey);
    await i18n.changeLanguage(value);
  });
}

export async function setAppLanguage(language: 'de' | 'en') {
  await i18n.changeLanguage(language);
  await AsyncStorage.setItem(languageKey, language);
}

export default i18n;
