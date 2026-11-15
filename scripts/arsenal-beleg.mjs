#!/usr/bin/env node
// FinanzNeo-Arsenal: echter Quellen-Screenshot für Shorts (Baustein <Beleg/>).
//
//   node scripts/arsenal-beleg.mjs <name> <https-url> "<exakter Satz auf der Seite>" [quellenArt] ["Quelle"]
//
// Nutzt das geprüfte YouTube-Beleg-Werkzeug (scripts/youtube-belege.mjs: Chrome headless, Cookie-Banner weg,
// Satz im echten Seitentext suchen) und schneidet daraus eine Karte rund um die markierte Stelle zu.
// Ergebnis: public/arsenal/belege/<name>.png + <name>.json { seitenverh, marker:[{x,y,w,h}] (Anteile 0–1), quelle, url }
// quellenArt: gesetz | behoerde | statistik | verbraucherschutz | unternehmen | presse (Standard: presse)

import {execFileSync} from 'node:child_process';
import {mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';

const [name, url, satz, art = 'presse', quelle] = process.argv.slice(2);
if (!name || !url || !satz) {
  console.error('Aufruf: node scripts/arsenal-beleg.mjs <name> <https-url> "<exakter Satz>" [quellenArt] ["Quelle"]');
  process.exit(1);
}
const projekt = mkdtempSync(join(tmpdir(), 'arsenal-beleg-'));
const intern = join(projekt, '_intern');
mkdirSync(join(intern, '04-visuals'), {recursive: true});
const visual = {
  id: 'visual-01', type: 'beleg', url, quelle: quelle ?? new URL(url).hostname.replace(/^www\./, ''), quellenArt: art,
  markierungen: [{text: satz, cue: 'beleg'}], belegFile: 'beleg.png', belegDatenFile: 'beleg.json',
};
writeFileSync(join(intern, '04-visuals/visual-index.json'), JSON.stringify({visuals: [visual]}, null, 2));
try {
  execFileSync('node', [resolve('scripts/youtube-belege.mjs'), projekt], {stdio: 'inherit'});
} catch {
  console.error('Beleg-Aufnahme fehlgeschlagen (Satz nicht gefunden oder Seite blockiert).');
  process.exit(1);
}
const daten = JSON.parse(readFileSync(join(intern, 'beleg.json'), 'utf8'));
const m = daten.markierungen[0];
const rects = m.rects;
// Ausschnitt: Markierung ± 2 Zeilen, volle Breite (640er-System, Bild ist skala-fach größer)
const k = daten.skala;
const RAND = Number(process.env.BELEG_RAND) || 30; // Shorts: ganze Passage zeigen (z. B. 90)
const y0 = Math.max(0, Math.min(...rects.map((r) => r.y)) - RAND);
const y1 = Math.min(daten.bildHoehe, Math.max(...rects.map((r) => r.y + r.h)) + RAND);
const aus = {x: 0, y: y0, w: daten.bildBreite, h: y1 - y0};
const zielDir = resolve('public/arsenal/belege');
mkdirSync(zielDir, {recursive: true});
const ziel = join(zielDir, `${name}.png`);
execFileSync('python3', ['-c', `
import sys
from PIL import Image
im=Image.open(sys.argv[1]); k=${k}
im.crop((${aus.x}*k, ${aus.y}*k, (${aus.x}+${aus.w})*k, (${aus.y}+${aus.h})*k)).save(sys.argv[2])`, join(intern, 'beleg.png'), ziel]);
const marker = rects.map((r) => ({x: (r.x - 2) / aus.w, y: (r.y - aus.y - 1) / aus.h, w: (r.w + 4) / aus.w, h: (r.h + 3) / aus.h}));
writeFileSync(join(zielDir, `${name}.json`), `${JSON.stringify({bild: `arsenal/belege/${name}.png`, seitenverh: aus.w / aus.h, marker, quelle: visual.quelle, url, satz, abgerufenAm: new Date().toISOString().slice(0, 10)}, null, 2)}\n`);
rmSync(projekt, {recursive: true, force: true});
console.log(`✓ public/arsenal/belege/${name}.png (+ .json), Seitenverhältnis ${(aus.w / aus.h).toFixed(2)}`);
