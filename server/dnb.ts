import { isbn10To13 } from './isbn';
import type { MetadataBook } from './book-metadata';

const SRU_URL = 'https://services.dnb.de/sru/dnb';

class DnbError extends Error {
  provider = 'dnb' as const;
  constructor(public status: number) {
    super(`dnb responded ${status}`);
  }
}

const LANGUAGES: Record<string, string> = { ger: 'de', eng: 'en' };

function decodeXml(text: string): string {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
}

type Field = { tag: string; subs: { code: string; value: string }[] };

function parseRecord(xml: string): { controls: Map<string, string>; fields: Field[] } {
  const controls = new Map<string, string>();
  const fields: Field[] = [];
  const controlRe = /<(?:\w+:)?controlfield\b([^>]*)>([\s\S]*?)<\/(?:\w+:)?controlfield>/g;
  for (const m of xml.matchAll(controlRe)) {
    const tag = /\btag="([^"]*)"/.exec(m[1])?.[1];
    if (tag && !controls.has(tag)) controls.set(tag, decodeXml(m[2]));
  }
  const fieldRe = /<(?:\w+:)?datafield\b([^>]*)>([\s\S]*?)<\/(?:\w+:)?datafield>/g;
  for (const m of xml.matchAll(fieldRe)) {
    const tag = /\btag="([^"]*)"/.exec(m[1])?.[1];
    if (!tag) continue;
    const subs: Field['subs'] = [];
    for (const s of m[2].matchAll(/<(?:\w+:)?subfield\b([^>]*)>([\s\S]*?)<\/(?:\w+:)?subfield>/g)) {
      const code = /\bcode="([^"]*)"/.exec(s[1])?.[1];
      if (code) subs.push({ code, value: decodeXml(s[2]) });
    }
    fields.push({ tag, subs });
  }
  return { controls, fields };
}

function clean(text: string): string {
  return text
    .replace(/[\u0098\u009c¬]/g, '')
    .replace(/\s+\/\s.*$/, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*[/:;,=]+\s*$/, '')
    .trim();
}

function sub(field: Field | undefined, code: string): string | undefined {
  return field?.subs.find((s) => s.code === code)?.value;
}

function personName(raw: string): string {
  const cleaned = clean(raw);
  const i = cleaned.indexOf(',');
  if (i < 0) return cleaned;
  const last = cleaned.slice(0, i).trim();
  const first = cleaned.slice(i + 1).trim();
  return first ? `${first} ${last}` : last;
}

const ABBREVIATIONS = new Set(['dr', 'prof', 'med', 'jur', 'phil', 'ing', 'dipl', 'mag', 'hrsg', 'bearb', 'übers', 'ill', 'komm', 'u', 'a', 'v', 'st']);
const ROLE_MARKER = /(^|[\s(])(hrsg|bearb|übers|übertr|mit|ill|komm|und andere|u\.\s?a)(?=$|[\s.,;:)])/i;

/** Splits at ". " / " ; " but not after initials (J. K.) or titles (Dr.). */
function firstSentence(statement: string): string {
  const re = /\.\s+|\s;\s/g;
  for (let m = re.exec(statement); m; m = re.exec(statement)) {
    if (m[0].trim() === '.') {
      const token = /(\S+)$/.exec(statement.slice(0, m.index))?.[1] ?? '';
      if (token.length <= 2 || ABBREVIATIONS.has(token.toLowerCase())) continue;
    }
    return statement.slice(0, m.index);
  }
  return statement.replace(/\.$/, '');
}

/** Author names from a 245 $c statement; empty when it names an editor, translator or similar instead. */
export function authorsFromStatement(statement: string): string[] {
  const sentence = firstSentence(statement.trim()).trim();
  if (!sentence || ROLE_MARKER.test(sentence)) return [];
  return sentence
    .replace(/\([^)]*\)/g, ' ')
    .split(/\s+und\s+|\s*&\s*|,\s+/i)
    .map((name) => name.replace(/\s+(hrsg|bearb|ill|übers|autor|autorin)\.?$/i, '').replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

// Normalized to ISBN-13 so records that only list an ISBN-10 still match the scanned code.
function recordIsbns(fields: Field[]): string[] {
  return fields.filter((f) => f.tag === '020').flatMap((f) => f.subs.filter((s) => s.code === 'a' || s.code === '9').map((s) => s.value.replace(/[^0-9Xx]/g, '')))
    .map((isbn) => (isbn.length === 10 ? isbn10To13(isbn) ?? isbn : isbn));
}

function toBook(record: ReturnType<typeof parseRecord>, isbn13: string): MetadataBook | null {
  const { controls, fields } = record;
  const f245 = fields.find((f) => f.tag === '245');
  const parts: string[] = [];
  for (const s of f245?.subs ?? []) {
    if (s.code === 'a' || s.code === 'p') parts.push(clean(s.value));
    else if (s.code === 'n' && !s.value.trim().startsWith('[')) parts.push(clean(s.value));
    else if (s.code === 'b' && parts.length) parts.push(clean(s.value));
  }
  const title = parts.filter(Boolean).join(' ').replace(/\.$/, '').trim();
  if (!title) return null;

  const authors = fields
    .filter((f) => f.tag === '100' || f.tag === '700')
    .filter((f) => {
      const rel = (sub(f, '4') ?? '').toLowerCase();
      return f.tag === '100' || rel === 'aut' || rel === '';
    })
    .map((f) => sub(f, 'a'))
    .filter((a): a is string => !!a)
    .map(personName)
    .filter(Boolean);
  // Older records have no 100/700 fields; the author then only appears in the 245 $c statement.
  if (!authors.length) authors.push(...authorsFromStatement(clean(sub(f245, 'c') ?? '')));

  const imprint = fields.find((f) => f.tag === '264' && f.subs.some((s) => s.code === 'b')) ?? fields.find((f) => f.tag === '260');
  const publisher = sub(imprint, 'b') ? clean(sub(imprint, 'b')!) : null;
  const year = /\b(1\d{3}|20\d{2})\b/.exec(sub(imprint, 'c') ?? '')?.[1] ?? /^.{7}(\d{4})/.exec(controls.get('008') ?? '')?.[1] ?? null;

  const lang = sub(fields.find((f) => f.tag === '041'), 'a') ?? /^.{35}([a-z]{3})/.exec(controls.get('008') ?? '')?.[1];

  return {
    isbn13,
    title,
    authors: [...new Set(authors)],
    publisher: publisher || null,
    publishedDate: year && /^\d{4}$/.test(year) ? year : null,
    language: (lang && LANGUAGES[lang.toLowerCase()]) || null,
    description: null,
    coverUrl: null,
    source: 'dnb',
  };
}

export async function dnbByIsbn(isbn13: string, signal?: AbortSignal): Promise<MetadataBook | null> {
  const url = `${SRU_URL}?version=1.1&operation=searchRetrieve&query=${encodeURIComponent(`isbn=${isbn13}`)}&recordSchema=MARC21-xml&maximumRecords=10`;
  const response = await fetch(url, {
    signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(6000)]) : AbortSignal.timeout(6000),
    headers: { 'User-Agent': 'Bookread/1.0 (privacy@muhrindustries.com)', Accept: 'application/xml' },
  });
  if (!response.ok) throw new DnbError(response.status);
  const xml = await response.text();
  const count = Number(/<(?:\w+:)?numberOfRecords>\s*(\d+)\s*</.exec(xml)?.[1] ?? 0);
  if (!count) return null;

  const records = [...xml.matchAll(/<(?:\w+:)?recordData\b[^>]*>([\s\S]*?)<\/(?:\w+:)?recordData>/g)].map((m) => parseRecord(m[1]));
  const match = records.find((r) => recordIsbns(r.fields).includes(isbn13));
  return match ? toBook(match, isbn13) : null;
}
