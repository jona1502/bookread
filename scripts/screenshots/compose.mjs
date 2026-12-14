#!/usr/bin/env node
/**
 * App-Store-Screenshots komponieren (iPhone 6.9", 1320x2868, PNG ohne Alpha).
 *
 * Usage:
 *   node scripts/screenshots/compose.mjs [rawDir] [outDir]
 *
 *   rawDir  Default: store/screenshots/raw   (enthält <lang>/<NN>-<name>.png, lang = de|en)
 *   outDir  Default: store/screenshots/ios   (schreibt <locale>/<NN>-<name>.png, locale = de-DE|en-US)
 *
 * Env: CHROME_BIN (Default /usr/bin/google-chrome-stable)
 *
 * Rendert pro Shot ein HTML-Template mit headless Chrome (CLI, keine npm-Deps)
 * und flacht das Ergebnis mit pngjs (aus node_modules) auf RGB ab.
 * Fehlende Rohdateien werden mit Warnung übersprungen.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const require = createRequire(path.join(root, 'package.json'));
const { PNG } = require('pngjs');

const rawDir = path.resolve(process.argv[2] ?? path.join(root, 'store/screenshots/raw'));
const outDir = path.resolve(process.argv[3] ?? path.join(root, 'store/screenshots/ios'));
const CHROME = process.env.CHROME_BIN ?? '/usr/bin/google-chrome-stable';
const W = 1320, H = 2868;

const C = { forest: '#174B35', cream: '#F5F1E8', surface: '#FFFCF6', ink: '#17231D', amber: '#A66428', sage: '#DCE9DF' };

const locales = { de: 'de-DE', en: 'en-US' };

// theme: 'cream' | 'forest' (abwechselnd). statusTone: Farbe der Statusleiste über dem App-Inhalt.
const shots = [
  { id: '01-library', theme: 'forest', statusTone: 'dark',
    de: ['Deine Bibliothek. Immer dabei.', 'Alle Bücher, Status und Notizen an einem Ort'],
    en: ['Your library. Always with you.', 'All your books, statuses and notes in one place'] },
  { id: '02-scan', theme: 'cream', statusTone: 'light',
    de: ['ISBN scannen. Fertig.', 'Barcode erfassen – Titel, Autor und Cover kommen automatisch'],
    en: ['Scan the ISBN. Done.', 'Title, author and cover fill in automatically'] },
  { id: '03-book-detail', theme: 'forest', statusTone: 'dark',
    de: ['Lesestatus & Notizen', 'Halte fest, was du liest und was du denkst'],
    en: ['Reading status & notes', 'Track what you read and what you think'] },
  { id: '04-library-filter', theme: 'cream', statusTone: 'dark',
    de: ['Finden statt suchen', 'Nach Status filtern und durchsuchen'],
    en: ['Find it in seconds', 'Filter by status and search your shelf'] },
  { id: '05-welcome', theme: 'forest', statusTone: 'dark',
    de: ['Sofort loslegen', 'Ohne Konto starten, später synchronisieren'],
    en: ['Start right away', 'No account needed – sync later if you like'] },
];

// Geometrie (Pixel im 1320x2868-Canvas)
const BEZEL = 22;
const SCREEN_W = 1020;
const SCREEN_H = Math.round((SCREEN_W * H) / W); // gleiches Seitenverhältnis wie Rohbild
const PHONE_W = SCREEN_W + 2 * BEZEL;
const PHONE_TOP = 545;
const STATUS_H = 112; // Höhe der Fake-Statusleiste im Screen
// Rohbild wird um diesen Betrag (in Screen-px) nach unten verschoben/oben beschnitten: 0 = keine Anpassung
const CONTENT_SHIFT = 0;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function html(shot, lang, rawFile) {
  const dark = shot.theme === 'forest';
  const bg = dark ? C.forest : C.cream;
  const fg = dark ? C.cream : C.forest;
  const subFg = dark ? C.sage : C.amber;
  const [title, sub] = shot[lang];
  const sc = shot.statusTone === 'light' ? '#fff' : C.ink;
  const img = pathToFileURL(rawFile).href;
  return `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
html,body{width:${W}px;height:${H}px;overflow:hidden;background:${bg}}
body{position:relative;font-family:"Inter","SF Pro Display","Helvetica Neue","Segoe UI","Noto Sans","DejaVu Sans",Arial,sans-serif;-webkit-font-smoothing:antialiased}
.glow{position:absolute;left:-200px;right:-200px;top:-500px;height:1400px;background:radial-gradient(closest-side,${dark ? 'rgba(220,233,223,.14)' : 'rgba(255,252,246,.9)'},transparent)}
.cap{position:absolute;left:100px;right:100px;top:120px;height:400px;text-align:center;display:flex;flex-direction:column;justify-content:flex-start;align-items:center}
h1{font-size:98px;line-height:1.08;font-weight:800;letter-spacing:-2.5px;color:${fg};max-width:1120px;text-wrap:balance}
p{margin-top:26px;font-size:44px;line-height:1.3;font-weight:500;color:${subFg};max-width:1000px;text-wrap:balance}
.phone{position:absolute;left:${(W - PHONE_W) / 2}px;top:${PHONE_TOP}px;width:${PHONE_W}px;height:${SCREEN_H + 2 * BEZEL}px;border-radius:150px;background:#0c0f0e;padding:${BEZEL}px;
 box-shadow:0 0 0 3px #2a302d inset,0 0 0 2px rgba(0,0,0,.35),0 50px 120px rgba(0,0,0,${dark ? .55 : .28}),0 14px 30px rgba(0,0,0,.2)}
.btn{position:absolute;width:8px;background:#1b201e;border-radius:4px}
.screen{position:relative;width:${SCREEN_W}px;height:${SCREEN_H}px;border-radius:${150 - BEZEL}px;overflow:hidden;background:${C.surface}}
.screen img{position:absolute;left:0;top:${CONTENT_SHIFT}px;width:${SCREEN_W}px;height:${SCREEN_H}px;display:block}
.island{position:absolute;left:50%;top:30px;width:236px;height:68px;margin-left:-118px;border-radius:34px;background:#000;z-index:3}
.status{position:absolute;left:0;right:0;top:0;height:${STATUS_H}px;z-index:2;color:${sc};font-weight:700}
.time{position:absolute;left:92px;top:34px;font-size:40px;letter-spacing:-.5px;line-height:68px;font-family:"SF Pro Text","Helvetica Neue","Noto Sans","DejaVu Sans",Arial,sans-serif}
.icons{position:absolute;right:78px;top:34px;height:68px;display:flex;align-items:center;gap:16px}
.home{position:absolute;left:50%;bottom:16px;width:330px;height:12px;margin-left:-165px;border-radius:6px;background:${C.ink};opacity:.85;z-index:3}
</style><body>
<div class="glow"></div>
<div class="cap"><h1>${esc(title)}</h1><p>${esc(sub)}</p></div>
<div class="phone">
  <div class="btn" style="left:-8px;top:360px;height:90px"></div>
  <div class="btn" style="left:-8px;top:500px;height:150px"></div>
  <div class="btn" style="left:-8px;top:690px;height:150px"></div>
  <div class="btn" style="right:-8px;top:560px;height:230px"></div>
  <div class="screen">
    <img src="${img}">
    <div class="island"></div>
    <div class="status"><span class="time">9:41</span>
      <div class="icons">
        <svg width="46" height="30" viewBox="0 0 46 30" fill="currentColor"><rect x="0" y="19" width="8" height="11" rx="2"/><rect x="12" y="13" width="8" height="17" rx="2"/><rect x="24" y="7" width="8" height="23" rx="2"/><rect x="36" y="0" width="8" height="30" rx="2"/></svg>
        <svg width="44" height="32" viewBox="0 0 44 32" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"><path d="M3 11.5a27 27 0 0 1 38 0"/><path d="M10 19a17 17 0 0 1 24 0"/><circle cx="22" cy="27" r="2.2" fill="currentColor" stroke="none"/></svg>
        <svg width="72" height="34" viewBox="0 0 72 34" fill="none"><rect x="1.5" y="1.5" width="62" height="31" rx="10" stroke="currentColor" stroke-opacity=".4" stroke-width="3"/><rect x="6" y="6" width="53" height="22" rx="6" fill="currentColor"/><path d="M67 12v10c3-1 5-3.500 5-5s-2-4-5-5z" fill="currentColor" fill-opacity=".45"/></svg>
      </div></div>
    <div class="home"></div>
  </div>
</div></body></html>`;
}

function flatten(file, bgHex) {
  const png = PNG.sync.read(fs.readFileSync(file));
  if (png.width !== W || png.height !== H) throw new Error(`${file}: ${png.width}x${png.height}, erwartet ${W}x${H}`);
  const bg = [1, 3, 5].map((i) => parseInt(bgHex.slice(i, i + 2), 16));
  const out = new PNG({ width: W, height: H, colorType: 2, inputColorType: 6, inputHasAlpha: true });
  const d = png.data, o = out.data;
  for (let i = 0; i < d.length; i += 4) {
    const a = d[i + 3] / 255;
    for (let c = 0; c < 3; c++) o[i + c] = Math.round(d[i + c] * a + bg[c] * (1 - a));
    o[i + 3] = 255;
  }
  // colorType 2 => pngjs schreibt RGB ohne Alpha-Kanal
  fs.writeFileSync(file, PNG.sync.write(out, { colorType: 2, inputColorType: 6, inputHasAlpha: true }));
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bookstate-shots-'));
let done = 0, skipped = 0;
for (const [lang, locale] of Object.entries(locales)) {
  for (const shot of shots) {
    const rawFile = path.join(rawDir, lang, `${shot.id}.png`);
    if (!fs.existsSync(rawFile)) {
      console.warn(`WARN: fehlt, übersprungen: ${rawFile}`);
      skipped++;
      continue;
    }
    const htmlFile = path.join(tmp, `${lang}-${shot.id}.html`);
    fs.writeFileSync(htmlFile, html(shot, lang, rawFile));
    const outFile = path.join(outDir, locale, `${shot.id}.png`);
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    const r = spawnSync(CHROME, [
      '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
      '--force-device-scale-factor=1', `--window-size=${W},${H}`,
      `--user-data-dir=${path.join(tmp, 'profile')}`, '--virtual-time-budget=3000',
      `--screenshot=${outFile}`, pathToFileURL(htmlFile).href,
    ], { encoding: 'utf8' });
    if (r.status !== 0 || !fs.existsSync(outFile)) {
      console.error(`FEHLER ${locale}/${shot.id}:\n${r.stderr}`);
      process.exitCode = 1;
      continue;
    }
    flatten(outFile, shot.theme === 'forest' ? C.forest : C.cream);
    console.log(`ok  ${outFile}`);
    done++;
  }
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`${done} erzeugt, ${skipped} übersprungen`);
