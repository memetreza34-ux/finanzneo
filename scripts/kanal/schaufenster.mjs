#!/usr/bin/env node
// Schaufenster: So klein und so beschnitten sehen Zuschauer Vorschaubild und Titel. Eine Ansicht zum Hinsehen, keine Prüfung.
//   node scripts/kanal/schaufenster.mjs bild.png="Titel" [weitere.png="Titel" …] [--aus datei.png] [--allein]
// Quer (16:9) = YouTube-Video, hoch (9:16) = Short. Ohne --allein stehen die zuletzt fertigen Bilder aus dem Repo daneben, damit Ähnlichkeit auffällt.
import {execFileSync} from 'node:child_process';
import {existsSync, globSync, mkdirSync, mkdtempSync, readFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

/** „bild.png=Titel“ trennen; im Titel darf = vorkommen */
export const teile = (a) => { const i = a.search(/\.(png|jpe?g|webp)=/i); return i < 0 ? {datei: a, titel: ''} : {datei: a.slice(0, a.indexOf('=', i)), titel: a.slice(a.indexOf('=', i) + 1)}; };
const sicher = (s) => s.replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
const quer = (b) => b.w > b.h;
export function seite(neu, alt = []) {
  const karte = (b, breite, zeilen, g = 15) => `<div class="k${b.alt ? ' alt' : ''}" style="width:${breite}px"><div class="r" style="height:${Math.round(quer(b) ? breite * 9 / 16 : breite * 16 / 9)}px"><img src="${b.url ?? ''}">${quer(b) ? '<i>8:24</i>' : ''}</div>${zeilen ? `<p style="font-size:${g}px;-webkit-line-clamp:${zeilen}">${sicher(b.titel || '(ohne Titel)')}</p>` : ''}</div>`;
  const reihe = (t, h, dunkel) => `<section class="${dunkel ? 'd' : ''}"><h2>${t}</h2><div class="z">${h}</div></section>`, q = neu.filter(quer), s = neu.filter((b) => !quer(b)), mit = (l, f) => [...l, ...alt.filter(f)];
  const h = (q.length ? 310 + 205 * Math.ceil(mit(q, quer).length / 7) : 0) + (s.length ? 295 + 400 * Math.ceil(mit(s, (b) => !quer(b)).length / 7) : 0) + (s.length ? 270 : 170);
  return `<div class="b" data-h="${h}"><style>*{box-sizing:border-box;margin:0}html,body{background:#fff}.b{width:1500px;font-family:Roboto,Arial,sans-serif;background:#fff}section{padding:18px 24px;color:#0f0f0f}.d{background:#0f0f0f;color:#f1f1f1}h2{font-size:15px;font-weight:500;opacity:.65;margin-bottom:12px}.z{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start}.r{position:relative;border-radius:10px;overflow:hidden}.r img{width:100%;height:100%;object-fit:cover;display:block}.r i{position:absolute;right:6px;bottom:6px;background:rgba(0,0,0,.8);color:#fff;font:500 12px Roboto,Arial;padding:2px 5px;border-radius:4px}p{margin-top:8px;line-height:1.35;font-weight:500;display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden}.ig{width:128px;height:171px;overflow:hidden}.ig img{width:100%;height:100%;object-fit:cover;display:block}.g{gap:2px}.grau{filter:grayscale(1)}</style>${
    q.length ? reihe('Handy, Startseite (360 px breit, Titel zwei Zeilen)', q.map((b) => karte(b, 344, 2)).join('')) + reihe('Neben einem Video (168 px), dunkel, mit bisherigen Bildern', mit(q, quer).map((b) => karte(b, 168, 2, 14)).join(''), true) : ''}${
    s.length ? reihe('Shorts-Regal (180 px, Titel zwei Zeilen), mit bisherigen Bildern', mit(s, (b) => !quer(b)).map((b) => karte(b, 180, 2, 14)).join(''), true) + reihe('Instagram-Profil: 3:4 aus der Mitte, oben und unten fehlt je ein Achtel', mit(s, (b) => !quer(b)).map((b) => `<div class="ig"><img src="${b.url ?? ''}"></div>`).join('')).replace('class="z"', 'class="z g"') : ''}${reihe('Ohne Farbe: Trägt der Kontrast allein?', `<div class="z grau">${neu.map((b) => karte(b, quer(b) ? 168 : 110, 0)).join('')}</div>`)}</div>`;
}
const masse = (datei) => { const [w, h] = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', datei], {encoding: 'utf8'}).trim().split(',').map(Number); return {w, h}; };
const titelZu = (d) => { for (const f of ['titel.txt', '../_intern/05-publishing/final-title.txt']) if (existsSync(join(dirname(d), f))) return readFileSync(join(dirname(d), f), 'utf8').trim(); return ''; };

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const arg = process.argv.slice(2), i = arg.indexOf('--aus'), aus = resolve(i < 0 ? 'out/schaufenster.png' : arg.splice(i, 2)[1] ?? ''), allein = arg.includes('--allein'), bilder = arg.filter((a) => !a.startsWith('--')).map(teile);
  const fehlt = bilder.find((b) => !existsSync(b.datei)); if (!bilder.length || fehlt) { console.error(fehlt ? `Nicht gefunden: ${fehlt.datei}` : 'Aufruf: node scripts/kanal/schaufenster.mjs bild.png="Titel" [--aus datei.png] [--allein]'); process.exit(1); }
  const neu = bilder.map((b) => ({...b, titel: b.titel || titelZu(b.datei), ...masse(b.datei)})), da = new Set(neu.map((b) => resolve(b.datei)));
  const alt = allein ? [] : [...globSync('reels/*/*/export/cover.png').sort().slice(-4), ...globSync('youtube/*/{export,5-export}/{thumbnail,cover}.png').sort().slice(-4)].filter((d) => !da.has(resolve(d))).map((datei) => ({datei, titel: titelZu(datei), alt: true, ...masse(datei)}));
  for (const b of [...neu, ...alt]) b.url = `data:image/jpeg;base64,${execFileSync('ffmpeg', ['-v', 'error', '-i', b.datei, '-vf', 'scale=720:-2', '-q:v', '3', '-frames:v', '1', '-f', 'mjpeg', '-'], {maxBuffer: 1e8}).toString('base64')}`;
  const [{bundle}, {openBrowser, renderStill, selectComposition}] = await Promise.all([import('@remotion/bundler'), import('@remotion/renderer')]), inputProps = {html: seite(neu, alt)};
  const leer = mkdtempSync(join(tmpdir(), 'schaufenster-')), serveUrl = await bundle({entryPoint: join(dirname(fileURLToPath(import.meta.url)), 'schaufenster-ansicht.tsx'), publicDir: leer}), puppeteerInstance = await openBrowser('chrome', {chromiumOptions: {gl: 'angle'}});
  mkdirSync(dirname(aus), {recursive: true}); await renderStill({serveUrl, composition: await selectComposition({serveUrl, id: 'schaufenster', inputProps, puppeteerInstance}), inputProps, output: aus, puppeteerInstance}); await puppeteerInstance.close({silent: true}); rmSync(leer, {recursive: true}); rmSync(serveUrl, {recursive: true, force: true});
  console.log(`✓ ${aus}\nAnsehen: Erkennt man das Motiv? Ist jedes Wort lesbar? Sagen Bild und Titel zusammen mehr als einzeln? Wäre es zwischen den anderen zu verwechseln?`);
}
