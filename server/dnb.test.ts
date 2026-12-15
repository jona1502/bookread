import { afterEach, describe, expect, it, vi } from 'vitest';
import { dnbByIsbn } from './dnb';

afterEach(() => vi.unstubAllGlobals());

const wrap = (records: string[]) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<searchRetrieveResponse xmlns="http://www.loc.gov/zing/srw/"><version>1.1</version><numberOfRecords>${records.length}</numberOfRecords><records>${records
    .map((r) => `<record><recordSchema>MARC21-xml</recordSchema><recordPacking>xml</recordPacking><recordData>${r}</recordData></record>`)
    .join('')}</records></searchRetrieveResponse>`;

// Trimmed real DNB response for 9783442267743.
const got = `<record xmlns="http://www.loc.gov/MARC21/slim" type="Bibliographic">
    <leader>00000nam a2200000 cc4500</leader>
    <controlfield tag="001">1009021397</controlfield>
    <controlfield tag="008">101213s2010    gw ||||| |||| 00||||ger  </controlfield>
    <datafield tag="020" ind1=" " ind2=" ">
      <subfield code="a">9783442267743</subfield>
      <subfield code="c">kart. : EUR 15.00</subfield>
    </datafield>
    <datafield tag="041" ind1=" " ind2=" ">
      <subfield code="a">ger</subfield>
      <subfield code="h">eng</subfield>
    </datafield>
    <datafield tag="100" ind1="1" ind2=" ">
      <subfield code="a">Martin, George R. R.</subfield>
      <subfield code="d">1948-</subfield>
      <subfield code="4">aut</subfield>
    </datafield>
    <datafield tag="245" ind1="1" ind2="0">
      <subfield code="a">&#152;Das&#156; Lied von Eis und Feuer</subfield>
      <subfield code="n">1.</subfield>
      <subfield code="p">&#152;Die&#156; Herren von Winterfell / ins Dt. übertr. von Jörn Ingwersen</subfield>
      <subfield code="c">George R. R. Martin</subfield>
    </datafield>
    <datafield tag="264" ind1="3" ind2="1">
      <subfield code="a">München</subfield>
      <subfield code="b">Penhaligon</subfield>
      <subfield code="c">2010</subfield>
    </datafield>
    <datafield tag="700" ind1="1" ind2=" ">
      <subfield code="a">Ingwersen, Jörn</subfield>
      <subfield code="4">trl</subfield>
    </datafield>
  </record>`;

const other = `<record xmlns="http://www.loc.gov/MARC21/slim" type="Bibliographic">
    <controlfield tag="008">121105s2012    gw ||||| |||| 00||||eng  </controlfield>
    <datafield tag="020" ind1=" " ind2=" "><subfield code="a">9783060085699</subfield></datafield>
    <datafield tag="245" ind1="0" ind2="0"><subfield code="a">Wrong book :</subfield></datafield>
  </record>`;

const stub = (body: string, status = 200) => {
  const fn = vi.fn(async () => new Response(body, { status }));
  vi.stubGlobal('fetch', fn);
  return fn;
};

describe('dnbByIsbn', () => {
  it('maps a MARC21 record', async () => {
    const fn = stub(wrap([got]));
    expect(await dnbByIsbn('9783442267743')).toEqual({
      isbn13: '9783442267743',
      title: 'Das Lied von Eis und Feuer 1. Die Herren von Winterfell',
      authors: ['George R. R. Martin'],
      publisher: 'Penhaligon',
      publishedDate: '2010',
      language: 'de',
      description: null,
      coverUrl: null,
      source: 'dnb',
    });
    const [url, init] = fn.mock.calls[0] as any;
    expect(String(url)).toContain('query=isbn%3D9783442267743');
    expect(init.headers['User-Agent']).toBe('Bookread/1.0 (privacy@muhrindustries.com)');
  });
  it('reorders names, drops translators, cleans trailing punctuation', async () => {
    stub(wrap([got.replace('Penhaligon', 'Blanvalet :')]));
    const result = await dnbByIsbn('9783442267743');
    expect(result?.authors).toEqual(['George R. R. Martin']);
    expect(result?.publisher).toBe('Blanvalet');
    expect(result?.title).not.toMatch(/[\u0098\u009c¬/]/);
  });
  it('returns null when there are no records', async () => {
    stub(wrap([]));
    expect(await dnbByIsbn('9780000000002')).toBeNull();
  });
  it('throws a provider error on HTTP failure', async () => {
    stub('', 503);
    await expect(dnbByIsbn('9783442267743')).rejects.toMatchObject({ provider: 'dnb', status: 503 });
  });
  it('picks the record containing the scanned ISBN', async () => {
    stub(wrap([other, got]));
    expect((await dnbByIsbn('9783442267743'))?.title).toMatch(/^Das Lied/);
  });
  it('falls back to the 245 $c statement when there are no name fields', async () => {
    const record = (statement: string) => `<record xmlns="http://www.loc.gov/MARC21/slim" type="Bibliographic">
    <datafield tag="020" ind1=" " ind2=" "><subfield code="a">9783464121146</subfield></datafield>
    <datafield tag="245" ind1="1" ind2="0"><subfield code="a">Dantons Tod</subfield><subfield code="c">${statement}</subfield></datafield>
  </record>`;
    stub(wrap([record('Georg Büchner. Bearb. von Klaus Peter und Ingeborg Radmehr')]));
    expect((await dnbByIsbn('9783464121146'))?.authors).toEqual(['Georg Büchner']);
    stub(wrap([record('hrsg. von Klaus Peter')]));
    expect((await dnbByIsbn('9783464121146'))?.authors).toEqual([]);
  });
  it('parses 245 $c author statements', async () => {
    const record = (statement: string) => `<record xmlns="http://www.loc.gov/MARC21/slim" type="Bibliographic">
    <datafield tag="020" ind1=" " ind2=" "><subfield code="a">9783464121146</subfield></datafield>
    <datafield tag="245" ind1="1" ind2="0"><subfield code="a">T</subfield><subfield code="c">${statement}</subfield></datafield>
  </record>`;
    const authors = async (statement: string) => { stub(wrap([record(statement)])); return (await dnbByIsbn('9783464121146'))?.authors; };
    expect(await authors('J. K. Rowling')).toEqual(['J. K. Rowling']);
    expect(await authors('Dr. Hans Müller')).toEqual(['Dr. Hans Müller']);
    expect(await authors('Alexander von Humboldt')).toEqual(['Alexander von Humboldt']);
    expect(await authors('Übers. Anna Müller')).toEqual([]);
    expect(await authors('Georg Büchner. Bearb. von Klaus Peter')).toEqual(['Georg Büchner']);
    expect(await authors('Anna A und Bernd B')).toEqual(['Anna A', 'Bernd B']);
  });
  it('returns null when no record contains the scanned ISBN', async () => {
    stub(wrap([other]));
    expect(await dnbByIsbn('9783442267743')).toBeNull();
  });
  it('matches records that only list an ISBN-10', async () => {
    stub(wrap([got.replace('<subfield code="a">9783442267743</subfield>', '<subfield code="a">3-442-26774-9</subfield>')]));
    expect((await dnbByIsbn('9783442267743'))?.isbn13).toBe('9783442267743');
  });
  it('maps unknown languages to null', async () => {
    stub(wrap([got.replace('<subfield code="a">ger</subfield>', '<subfield code="a">fre</subfield>')]));
    expect((await dnbByIsbn('9783442267743'))?.language).toBeNull();
  });
});
