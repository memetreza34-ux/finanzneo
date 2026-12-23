#!/usr/bin/env node
// Schutz alter Videos: dieselben Zeitpunkte vor und nach einer Änderung rendern und Bildpunkt für Bildpunkt vergleichen.
//   node scripts/kanal/altbestand.mjs erfassen <ordner>              vor der Änderung
//   node scripts/kanal/altbestand.mjs vergleichen <vorher> <nachher> danach: rendert nach <nachher> und vergleicht
// Keine Toleranz: Jede Abweichung wird mit Zahl der Bildpunkte genannt. Das Rendern selbst schwankt selten (23.12.2026: ein Bild, zwei Varianten, gleicher Code).
// Deshalb wird ein abweichendes Bild bis zu fünfmal neu gerendert. Als gleich zählt es nur, wenn der alte Stand dabei exakt wieder entsteht, und das wird gemeldet.
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {existsSync, mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

export const REPO = resolve(fileURLToPath(new URL('../..', import.meta.url)));
/** Vertreter: verschiedene Wochen, Bausteine (Beleg, Chart, Kapitel, eigene Motive), dazu Cover, Kataloge und zwei Langvideo-Layouts */
export const STELLEN = [
  ['Short-umtausch-laden', [0.02, 0.25, 0.5, 0.75, 0.97]], ['Short-paket-weg', [0.02, 0.25, 0.5, 0.75, 0.97]],
  ['Short-etf-nvidia', [0.02, 0.25, 0.5, 0.75, 0.97]], ['Short-inflation', [0.02, 0.25, 0.5, 0.75, 0.97]],
  ['Short-inflation-Cover', [0]], ['ShortsMotivkatalog', [0]], ['ShortsWelten', [0]],
  ['GirokontoSchlicht', [0.05, 0.4, 0.8]], ['MusterSchlicht', [0.7]], ['MusterLangDunkel', [0.5]],
];
const roh = (datei) => { const r = spawnSync('ffmpeg', ['-v', 'error', '-i', datei, '-f', 'rawvideo', '-pix_fmt', 'rgba', '-'], {maxBuffer: 2 ** 30}); if (r.status !== 0) throw new Error(`Bild nicht lesbar: ${datei}`); return r.stdout; };
/** Zahl verschiedener Bildpunkte. Andere Bildgröße zählt als ganz verschieden */
export const abweichung = (a, b) => {
  const x = roh(a), y = roh(b); if (x.length !== y.length) return Infinity; if (x.equals(y)) return 0;
  let n = 0; for (let i = 0; i < x.length; i += 4) if (x.readUInt32LE(i) !== y.readUInt32LE(i)) n++; return n;
};
/** nur: Namen einzelner Bilder, sonst alle */
export async function erfassen(ordner, nur) {
  const {bundle} = await import('@remotion/bundler'), {getCompositions, openBrowser, renderStill} = await import('@remotion/renderer');
  mkdirSync(ordner, {recursive: true});
  const outDir = join(ordner, '_bundle'); rmSync(outDir, {recursive: true, force: true}); // public ist darin nur ein Verweis
  const serveUrl = await bundle({entryPoint: join(REPO, 'src/index.ts'), outDir, symlinkPublicDir: true});
  // swiftshader schwankt am wenigsten. angle und swangle schwankten schon ohne Änderung um einige Bildpunkte
  const chromiumOptions = {gl: 'swiftshader'}, browser = await openBrowser('chrome', {chromiumOptions}), alle = await getCompositions(serveUrl, {puppeteerInstance: browser, chromiumOptions});
  const plan = STELLEN.flatMap(([id, wo]) => { const c = alle.find((x) => x.id === id); if (!c) throw new Error(`Komposition fehlt: ${id}`); return wo.map((w) => ({c, frame: Math.floor((c.durationInFrames - 1) * w)})); }).filter(({c, frame}) => !nur || nur.includes(`${c.id}_${frame}.png`));
  const liste = {}; let i = 0;
  await Promise.all([0, 1, 2].map(async () => { while (i < plan.length) { const {c, frame} = plan[i++], name = `${c.id}_${frame}.png`; await renderStill({composition: c, serveUrl, output: join(ordner, name), frame, puppeteerInstance: browser, chromiumOptions, overwrite: true}); liste[name] = createHash('sha256').update(roh(join(ordner, name))).digest('hex'); } }));
  await browser.close({silent: true});
  const git = (...a) => spawnSync('git', a, {cwd: REPO, encoding: 'utf8'}).stdout.trim();
  writeFileSync(join(ordner, 'liste.json'), JSON.stringify({commit: git('rev-parse', 'HEAD'), offen: git('status', '--short').split('\n').length, node: process.version, bilder: Object.fromEntries(Object.entries(liste).sort())}, null, 1));
  return Object.keys(liste).length;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [, , befehl, a, b] = process.argv;
  if (befehl === 'erfassen' && a) console.log(`✓ ${await erfassen(resolve(a))} Bilder in ${a}`);
  else if (befehl === 'vergleichen' && a && b) {
    if (!existsSync(join(a, 'liste.json'))) { console.error('✗ Kein Ausgangszustand. Erst: erfassen'); process.exit(1); }
    await erfassen(resolve(b));
    const vor = JSON.parse(readFileSync(join(a, 'liste.json'), 'utf8')).bilder, nach = JSON.parse(readFileSync(join(b, 'liste.json'), 'utf8')).bilder; let n = 0;
    for (let v = 1, rest; v <= 5 && (rest = Object.keys(vor).filter((x) => nach[x] && nach[x] !== vor[x])).length; v++) {
      const w = join(b, `wiederholung-${v}`); await erfassen(w, rest); const neu = JSON.parse(readFileSync(join(w, 'liste.json'), 'utf8')).bilder;
      for (const x of rest) if (neu[x] === vor[x]) { console.log(`⚠ ${x}: erst ${abweichung(join(a, x), join(b, x))} Bildpunkte anders, ${v}. Wiederholung exakt gleich. Das Rendern schwankt, nicht der Code`); nach[x] = neu[x]; }
    }
    for (const name of new Set([...Object.keys(vor), ...Object.keys(nach)])) { const d = vor[name] === nach[name] ? 0 : vor[name] && nach[name] ? abweichung(join(a, name), join(b, name)) : Infinity; if (d) { n++; console.log(`✗ ${name}: ${d === Infinity ? 'fehlt oder andere Größe' : `${d} Bildpunkte anders`}`); } }
    console.log(n ? `✗ ${n} von ${Object.keys(vor).length} Bildern verändert` : `✓ alle ${Object.keys(vor).length} Bilder pixelgleich`); process.exitCode = n ? 1 : 0;
  } else { console.log('Aufruf: altbestand.mjs erfassen <ordner> | vergleichen <vorher> <nachher>'); process.exitCode = 1; }
}
