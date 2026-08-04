export function validIsbn13(isbn: string): boolean {
  if (!/^97[89]\d{10}$/.test(isbn)) return false;
  const sum = [...isbn.slice(0, 12)].reduce(
    (total, digit, index) => total + Number(digit) * (index % 2 ? 3 : 1),
    0,
  );
  return (10 - sum % 10) % 10 === Number(isbn[12]);
}

export function normalizeRecognizedIsbn(value?: string | null): string | null {
  const isbn = value?.replace(/\D/g, '') ?? '';
  return validIsbn13(isbn) ? isbn : null;
}
