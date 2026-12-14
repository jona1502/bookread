/**
 * Raw App Store screenshots of Bookstate, rendered from the web build with Playwright.
 *
 * Run (from repo root):
 *   npx expo export --platform web --output-dir <WEB_DIR>
 *   PLAYWRIGHT_DIR=<dir containing node_modules/playwright-core> WEB_DIR=<WEB_DIR> node scripts/screenshots/capture.mjs
 *
 * Env:
 *   WEB_DIR         web export directory (default: ./dist)
 *   PLAYWRIGHT_DIR  directory with node_modules/playwright-core (default: resolve normally).
 *                   playwright-core is NOT a project dependency; install it elsewhere, e.g. `npm i playwright-core` in a temp dir.
 *   CHROME          browser executable (default: /usr/bin/google-chrome-stable)
 *   OUT_DIR         output root (default: store/screenshots/raw)
 *   TMP_DIR         scratch dir for the fake camera video (default: os tmpdir)
 *
 * Note: the web camera preview is mirrored, so the fake video is pre-flipped (hflip) to appear upright.
 * Output: <OUT_DIR>/<de|en>/{01-library,02-scan,03-book-detail,04-library-filter,05-welcome}.png at 1320x2868.
 * All books are fictional; ISBNs use the 979-8 prefix with valid checksums; covers are generated SVGs.
 * The scan shot uses a fake camera (Chrome fake-device flags) fed with a generated still image (needs ffmpeg).
 */
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const webDir = path.resolve(process.env.WEB_DIR ?? path.join(root, 'dist'));
const outRoot = path.resolve(process.env.OUT_DIR ?? path.join(root, 'store/screenshots/raw'));
const tmp = fs.mkdtempSync(path.join(process.env.TMP_DIR ?? os.tmpdir(), 'bookstate-shots-'));
const chromePath = process.env.CHROME ?? '/usr/bin/google-chrome-stable';
const require = createRequire(path.join(process.env.PLAYWRIGHT_DIR ?? root, 'noop.js'));
const { chromium } = require('playwright-core');
const { PNG } = createRequire(path.join(root, 'noop.js'))('pngjs'); // from the app's node_modules (transitive dep); not added to package.json
// Web has no safe-area insets: capture at 440x860 and pad 62pt (top, status bar) and 34pt (bottom, home indicator) at 3x
// by replicating the first/last pixel row, so the final PNG is 1320x2868.
const TOP = 62 * 3, BOTTOM = 34 * 3;
function padSafeAreas(buf) {
  const src = PNG.sync.read(buf); const { width: w, height: h } = src; const out = new PNG({ width: w, height: h + TOP + BOTTOM });
  for (let y = 0; y < out.height; y++) { const sy = Math.min(h - 1, Math.max(0, y - TOP)); src.data.copy(out.data, y * w * 4, sy * w * 4, (sy + 1) * w * 4); }
  return PNG.sync.write(out);
}

// ---------- data ----------
const isbn = (body) => { // body: 12 digits starting 9798
  const s = [...body].reduce((a, d, i) => a + Number(d) * (i % 2 ? 3 : 1), 0);
  return body + ((10 - (s % 10)) % 10);
};
const palette = { forest: '#174B35', cream: '#F5F1E8', amber: '#A66428', clay: '#C76D4B', sage: '#DCE9DF', ink: '#17231D' };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function cover(title, author, bg, fg, motif) {
  const lines = title.split('|');
  const t = lines.map((l, i) => `<text x="150" y="${150 + i * 34}" text-anchor="middle" font-family="Georgia,serif" font-size="30" font-weight="700" fill="${fg}">${esc(l)}</text>`).join('');
  const m = { circle: `<circle cx="150" cy="320" r="46" fill="none" stroke="${fg}" stroke-width="2"/><circle cx="150" cy="320" r="26" fill="${fg}" opacity=".25"/>`,
    lines: [0, 1, 2, 3, 4].map((i) => `<path d="M90 ${290 + i * 12} Q150 ${275 + i * 12} 210 ${290 + i * 12}" fill="none" stroke="${fg}" stroke-width="2" opacity=".6"/>`).join(''),
    tri: `<path d="M150 275 L195 355 L105 355 Z" fill="${fg}" opacity=".3"/><path d="M150 295 L180 350 L120 350 Z" fill="none" stroke="${fg}" stroke-width="2"/>`,
    sun: `<circle cx="150" cy="330" r="34" fill="${fg}" opacity=".35"/><path d="M60 360 H240" stroke="${fg}" stroke-width="2"/>`,
    grid: [0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${112 + c * 30}" y="${290 + r * 24}" width="24" height="18" fill="${fg}" opacity="${0.2 + ((r + c) % 3) * 0.2}"/>`).join('')).join('') }[motif];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="440" viewBox="0 0 300 440"><rect width="300" height="440" fill="${bg}"/><rect x="14" y="14" width="272" height="412" fill="none" stroke="${fg}" stroke-width="1.5" opacity=".6"/>${t}${m}<text x="150" y="410" text-anchor="middle" font-family="Georgia,serif" font-size="15" letter-spacing="3" fill="${fg}">${esc(author.toUpperCase())}</text></svg>`;
  return svg;
}
const P = palette;
// status, colors, motif, author, year; per-language title / cover lines / blurb / notes (all fictional)
const defs = [
  { s: 'reading', bg: P.forest, fg: P.cream, m: 'sun', a: 'Mara Veldkamp', y: 2024,
    de: { t: 'Das Salz der Dämmerung', c: 'Das Salz|der|Dämmerung', d: 'Eine Fischerin kehrt nach zwanzig Jahren in ihr Heimatdorf an der Nordsee zurück und findet dort mehr als nur alte Netze.', n: 'Kapitel 7: Die Szene im Hafen ist stark. Zitat auf S. 112 markieren.' },
    en: { t: 'The Salt of Dusk', c: 'The Salt|of|Dusk', d: 'A fisherwoman returns to her North Sea village after twenty years and finds far more than old nets waiting for her.', n: 'Chapter 7: the harbour scene is great. Mark the quote on p. 112.' } },
  { s: 'read', bg: P.cream, fg: P.forest, m: 'lines', a: 'Jonas Albrecht', y: 2023,
    de: { t: 'Leuchtfeuer im Nebel', c: 'Leuchtfeuer|im Nebel', d: 'Ein Leuchtturmwärter und eine Funkerin retten einander in einem Winter, der nicht enden will.', n: 'Ruhig erzählt, schönes Ende. Nochmal lesen.' },
    en: { t: 'Beacon in the Fog', c: 'Beacon|in the Fog', d: 'A lighthouse keeper and a radio operator save each other through a winter that refuses to end.', n: 'Quietly told, lovely ending. Worth a reread.' } },
  { s: 'unread', bg: P.amber, fg: P.cream, m: 'circle', a: 'Elena Marchetti', y: 2025,
    de: { t: 'Der stille Obstgarten', c: 'Der stille|Obstgarten', d: 'Drei Generationen, ein Apfelhain und ein Geheimnis, das seit dem Sommer 1962 unter den Wurzeln liegt.', n: '' },
    en: { t: 'The Quiet Orchard', c: 'The Quiet|Orchard', d: 'Three generations, one apple grove and a secret that has lain under its roots since the summer of 1962.', n: '' } },
  { s: 'paused', bg: P.sage, fg: P.ink, m: 'grid', a: 'Tobias Wren', y: 2022,
    de: { t: 'Kartografen des Regens', c: 'Kartografen|des Regens', d: 'Ein Team von Landvermessern zeichnet eine Stadt, die sich jede Nacht ein wenig verändert.', n: 'Nach Teil 2 pausiert, später weiter.' },
    en: { t: 'Cartographers of Rain', c: 'Cartographers|of Rain', d: 'A team of surveyors maps a city that quietly rearranges itself every night.', n: 'Paused after part 2, continue later.' } },
  { s: 'read', bg: P.clay, fg: P.cream, m: 'lines', a: 'Lina Hartmann', y: 2021,
    de: { t: 'Zwischen den Gezeiten', c: 'Zwischen|den|Gezeiten', d: 'Zwei Schwestern teilen sich ein Haus auf einer Hallig und alte Kränkungen, die bei Flut wieder hochkommen.', n: 'Geschenk für Mama.' },
    en: { t: 'Between the Tides', c: 'Between|the|Tides', d: 'Two sisters share a house on a tidal island, and old grievances that surface with every flood.', n: 'Gift idea for Mum.' } },
  { s: 'reading', bg: P.ink, fg: P.sage, m: 'tri', a: 'Priya Nandakumar', y: 2024,
    de: { t: 'Feldführer zur Stille', c: 'Feldführer|zur|Stille', d: 'Essays über das Zuhören: im Wald, in der Stadt und zwischen zwei Menschen am Küchentisch.', n: 'Gute Ideen für den Alltag, Kapitel 3 zweimal lesen.' },
    en: { t: 'A Field Guide to Silence', c: 'A Field|Guide to|Silence', d: 'Essays on listening: in the woods, in the city and between two people at a kitchen table.', n: 'Great everyday ideas; read chapter 3 twice.' } },
  { s: 'unread', bg: P.forest, fg: P.sage, m: 'circle', a: 'Felix Brandt', y: 2025,
    de: { t: 'Der Uhrmacher von Halden', c: 'Der Uhrmacher|von Halden', d: 'In einem Dorf ohne Kirchturm baut ein alter Uhrmacher die einzige Uhr, die rückwärts geht.', n: '' },
    en: { t: 'Der Uhrmacher von Halden', c: 'Der Uhrmacher|von Halden', d: 'In a village without a church tower, an old clockmaker builds the only clock that runs backwards.', n: '' } },
  { s: 'read', bg: P.amber, fg: P.ink, m: 'sun', a: 'Noor Haddad', y: 2023,
    de: { t: 'Salz & Laterne', c: 'Salz &|Laterne', d: 'Eine Hafenstadt, ein Laternenanzünder und die Frage, wem das Licht eigentlich gehört.', n: 'Lieblingsbuch dieses Jahres.' },
    en: { t: 'Salt & Lantern', c: 'Salt &|Lantern', d: 'A harbour town, a lamplighter and the question of who the light really belongs to.', n: 'Favourite book this year.' } },
  { s: 'paused', bg: P.sage, fg: P.forest, m: 'tri', a: 'Greta Solberg', y: 2020,
    de: { t: 'Winterbriefe', c: 'Winter-|briefe', d: 'Ein Briefwechsel zwischen einer Ärztin im Norden und ihrem Bruder, der nie zurückgeschrieben hat.', n: 'Zu düster für den Moment.' },
    en: { t: 'Winterbriefe', c: 'Winter-|briefe', d: 'A correspondence between a doctor in the far north and her brother, who never wrote back.', n: 'Too gloomy for now.' } },
  { s: 'unread', bg: P.clay, fg: P.ink, m: 'grid', a: 'Oliver Penhale', y: 2022,
    de: { t: 'Das Leuchtturm-Almanach', c: 'Das|Leuchtturm-|Almanach', d: 'Ein Jahr an der Küste in Wetterberichten, Gezeitentafeln und kleinen Geschichten.', n: '' },
    en: { t: 'The Lighthouse Almanac', c: 'The|Lighthouse|Almanac', d: 'A year on the coast told in weather reports, tide tables and small stories.', n: '' } },
];
const publishers = ['Nordlicht Verlag', 'Fernweh Press', 'Silberstreif Verlag', 'Harbor & Pine'];
const covers = {}; // `${lang}-${n}` -> PNG buffer, served at /covers/<lang>-<n>.png
const coverSvgs = {};
function makeBooks(lang, origin) {
  const t0 = Date.parse('2026-12-01T10:00:00Z');
  return defs.map((b, i) => {
    const v = b[lang];
    coverSvgs[`${lang}-${i + 1}`] = cover(v.c, b.a, b.bg, b.fg, b.m);
    const id = `00000000-0000-4000-8000-0000000000${String(i + 1).padStart(2, '0')}`;
    const created = new Date(t0 - i * 86400000).toISOString();
    return { id, userId: 'guest', isbn13: isbn('979800000' + String(100 + i * 7)), title: v.t, authors: [b.a], publisher: publishers[i % 4], publishedDate: String(b.y), language: lang === 'en' && i !== 6 && i !== 8 ? 'en' : 'de',
      description: v.d, coverUrl: `${origin}/covers/${lang}-${i + 1}.png`, source: 'manual', status: b.s, notes: v.n, createdAt: created, updatedAt: created };
  });
}

// ---------- fake camera ----------
async function makeFakeVideo(browser) {
  const bars = (() => { // EAN-13 style bars (visual only)
    let x = 0, out = ''; const code = '979800000107'; let seed = 7;
    for (let i = 0; i < 95; i++) { seed = (seed * 31 + Number(code[i % 12])) % 97; if (seed % 2 === 0 || i < 3 || i > 91) { out += `<rect x="${x}" y="0" width="2.4" height="${i % 47 < 3 ? 190 : 170}" fill="#111"/>`; } x += 2.8; }
    return out;
  })();
  const html = `<html><body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 720 1280">
  <defs><linearGradient id="w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a7653"/><stop offset="1" stop-color="#6e4f35"/></linearGradient>
  <filter id="s"><feDropShadow dx="10" dy="22" stdDeviation="18" flood-opacity=".45"/></filter></defs>
  <rect width="720" height="1280" fill="url(#w)"/>${[...Array(14)].map((_, i) => `<path d="M0 ${i * 95 + 20} H720" stroke="#5a3f2a" stroke-opacity=".35" stroke-width="3"/>`).join('')}
  <g filter="url(#s)" transform="rotate(-2 360 640)"><rect x="120" y="190" width="480" height="800" rx="8" fill="#F5F1E8"/>
  <rect x="120" y="190" width="26" height="800" fill="#174B35"/>
  <text x="380" y="320" text-anchor="middle" font-family="Georgia,serif" font-size="40" font-weight="700" fill="#174B35">Das Salz der Dämmerung</text>
  <text x="380" y="372" text-anchor="middle" font-family="Georgia,serif" font-size="24" fill="#17231D">Mara Veldkamp</text>
  <rect x="190" y="420" width="340" height="3" fill="#A66428"/>
  <text x="380" y="490" text-anchor="middle" font-family="Georgia,serif" font-size="22" fill="#17231D">"Ein leiser, kraftvoller Roman."</text>
  <rect x="215" y="760" width="330" height="190" fill="#fff"/><g transform="translate(232 770) scale(1.0)">${bars}</g>
  </g></svg></body></html>`;
  const page = await browser.newPage({ viewport: { width: 720, height: 1280 } });
  await page.setContent(html); const png = path.join(tmp, 'camera.png'); await page.screenshot({ path: png }); await page.close();
  const y4m = path.join(tmp, 'camera.y4m');
  execFileSync(process.env.FFMPEG ?? 'ffmpeg', ['-y', '-loglevel', 'error', '-loop', '1', '-i', png, '-vf', 'hflip', '-t', '2', '-r', '5', '-pix_fmt', 'yuv420p', y4m]);
  return y4m;
}

// ---------- static server with SPA fallback ----------
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.ttf': 'font/ttf', '.otf': 'font/otf', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.map': 'application/json' };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const cm = p.match(/^\/covers\/([a-z]+-\d+)\.png$/); if (cm && covers[cm[1]]) { res.writeHead(200, { 'content-type': 'image/png' }); return res.end(covers[cm[1]]); }
  const cands = [p, p + '.html', path.join(p, 'index.html')].map((c) => path.join(webDir, c));
  const file = cands.find((c) => c.startsWith(webDir) && fs.existsSync(c) && fs.statSync(c).isFile()) ?? path.join(webDir, 'index.html');
  res.writeHead(200, { 'content-type': mime[path.extname(file)] ?? 'application/octet-stream' }); fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

// ---------- capture ----------
const UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
// Web-only flexbox quirk: text and horizontal chip scrollers get squashed (flex-shrink:1) by react-native-web; native iOS does not.
const hideCss = `[dir=auto]{flex-shrink:0!important}[class*="max-h-10"]{flex-shrink:0!important}*::-webkit-scrollbar{display:none!important}*{scrollbar-width:none!important;caret-color:transparent}`;
let browser;
try {
  browser = await chromium.launch({ executablePath: chromePath, headless: true, args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--hide-scrollbars'] });
  const y4m = await makeFakeVideo(browser); await browser.close();
  browser = await chromium.launch({ executablePath: chromePath, headless: true, args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-video-capture=${y4m}`, '--hide-scrollbars'] });

  for (const lang of ['de', 'en']) {
    const out = path.join(outRoot, lang); fs.mkdirSync(out, { recursive: true });
    const books = makeBooks(lang, base);
    { const cp = await browser.newPage({ viewport: { width: 300, height: 440 }, deviceScaleFactor: 2 }); // render SVG covers to PNG (expo-image on web does not show them)
      for (const k of Object.keys(coverSvgs).filter((k) => k.startsWith(lang + '-'))) { await cp.setContent(`<body style="margin:0">${coverSvgs[k]}</body>`); covers[k] = await cp.screenshot({ type: 'png' }); }
      await cp.close(); }
    const ctx = async (guest) => {
      const c = await browser.newContext({ viewport: { width: 440, height: 956 - 62 - 34 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: UA, locale: lang === 'de' ? 'de-DE' : 'en-US', permissions: ['camera'] });
      await c.addInitScript(({ guest, lang, books }) => {
        localStorage.clear();
        localStorage.setItem('bookstate-language', lang);
        if (guest) { localStorage.setItem('bookstate-guest-mode', 'true'); localStorage.setItem('bookstate-guest-books', JSON.stringify(books)); }
      }, { guest, lang, books });
      const page = await c.newPage(); await page.addStyleTag?.({ content: '' }).catch(() => {});
      page.on('pageerror', (e) => console.warn('pageerror', e.message));
      return { c, page };
    };
    const settle = async (page, ms = 1200) => { await page.addStyleTag({ content: hideCss }); await page.waitForLoadState('networkidle'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(ms); };
    const shot = async (page, name) => { fs.writeFileSync(path.join(out, name), padSafeAreas(await page.screenshot())); console.log('saved', lang, name); };
    const T = { de: { library: 'Bibliothek', scan: 'Scannen', read: 'Gelesen' }, en: { library: 'Library', scan: 'Scan', read: 'Read' } }[lang];

    // guest flow
    let { c, page } = await ctx(true);
    await page.goto(base + '/library'); await page.getByText(books[0].title).first().waitFor(); await settle(page);
    await shot(page, '01-library.png');

    // filter
    await page.getByText(T.read, { exact: true }).first().click(); await page.waitForTimeout(600); await settle(page, 600);
    await shot(page, '04-library-filter.png');
    await page.getByText('Alle|All'.split('|')[lang === 'de' ? 0 : 1], { exact: true }).first().click(); await page.waitForTimeout(400);

    // detail (READING book with notes)
    await page.getByText(books[0].title).first().click(); await page.waitForURL(/book\//); await page.waitForTimeout(500); await settle(page);
    // scroll so reading status and notes are visible (Cover URL field stays out of view)
    await page.getByText(lang === 'de' ? 'Cover-URL' : 'Cover URL', { exact: true }).evaluate((el) => {
      // hide the technical Cover URL field for the screenshot, then scroll to the bottom (description, status, notes)
      const wrap = el.parentElement; wrap.style.display = 'none';
      let sc = el.parentElement; while (sc && !/(auto|scroll)/.test(getComputedStyle(sc).overflowY)) sc = sc.parentElement;
      sc.scrollTop = sc.scrollHeight;
    }); await page.waitForTimeout(500);
    await shot(page, '03-book-detail.png');
    await c.close();

    // scan
    ({ c, page } = await ctx(true));
    await page.goto(base + '/scan'); await page.waitForTimeout(500);
    await page.locator('video').first().waitFor({ timeout: 15000 }).catch(() => console.warn('no <video> element'));
    await settle(page, 2500);
    await shot(page, '02-scan.png');
    await c.close();

    // welcome
    ({ c, page } = await ctx(false));
    await page.goto(base + '/'); await page.getByText('Bookstate').first().waitFor(); await settle(page);
    await shot(page, '05-welcome.png');
    await c.close();
  }
} finally {
  await browser?.close(); server.close(); fs.rmSync(tmp, { recursive: true, force: true });
}
