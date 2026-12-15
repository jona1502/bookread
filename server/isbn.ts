export function validIsbn13(isbn: string): boolean {
  if (!/^97[89]\d{10}$/.test(isbn)) return false;
  const sum = [...isbn.slice(0, 12)].reduce(
    (total, digit, index) => total + Number(digit) * (index % 2 ? 3 : 1),
    0,
  );
  return (10 - sum % 10) % 10 === Number(isbn[12]);
}

export function isbn10To13(isbn10: string): string | null {
  const digits = isbn10.replace(/[-\s]/g, '');
  if (!/^\d{9}[\dXx]$/.test(digits)) return null;
  const base = `978${digits.slice(0, 9)}`;
  const sum = [...base].reduce((total, digit, index) => total + Number(digit) * (index % 2 ? 3 : 1), 0);
  return `${base}${(10 - sum % 10) % 10}`;
}
