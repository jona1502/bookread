type CryptoLike = { randomUUID?: () => string; getRandomValues?: <T extends ArrayBufferView>(array: T) => T };

// crypto.randomUUID only exists in secure contexts (https/localhost); getRandomValues also works on plain http.
export function uuid(): string {
  const c = (globalThis as { crypto?: CryptoLike }).crypto;
  if (c?.randomUUID) return c.randomUUID();
  if (c?.getRandomValues) {
    const b = c.getRandomValues(new Uint8Array(16));
    b[6] = (b[6]! & 0x0f) | 0x40; b[8] = (b[8]! & 0x3f) | 0x80;
    const h = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
  }
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  return (require('expo-crypto') as typeof import('expo-crypto')).randomUUID();
}
