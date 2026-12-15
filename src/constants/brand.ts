export const brand = {
  name: 'Bookread',
  scheme: 'bookread',
  storage: {
    session: 'bookstate-session',
    language: 'bookstate-language',
    queryCache: 'bookstate-query-cache',
    guestMode: 'bookstate-guest-mode',
  },
  legacyStorage: {
    session: 'booknest-session',
    language: 'booknest-language',
    queryCache: 'booknest-query-cache',
  },
} as const;
