import assert from 'node:assert/strict';
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {test} from 'node:test';
// @ts-expect-error reines JS-Modul ohne Typen
import {pruefeSzene} from '../scripts/kanal/szenen.mjs';
// @ts-expect-error reines JS-Modul ohne Typen
import {medienOrdner, pruefeMedien} from '../scripts/kanal/medien.mjs';
// @ts-expect-error reines JS-Modul ohne Typen
import {istAlt} from '../scripts/kanal/fakten.mjs';

type R = {fehler: string[]; hinweise: string[]};
const QUELLEN = `## Quellen

### Q1 · Statistisches Bundesamt: Verbraucherpreise
- Link: https://www.destatis.de/x

### Q2 · Deutsche Bundesbank: MFI-Zinsstatistik
- Link: https://www.bundesbank.de/x

## Kernaussagen

### A1 · Aktuell · geprüft
Satz.
- Quelle: Q1

### A2 · Aktuell · geprüft
Satz.
- Quelle: Q2

### A3 · Rechnung · geprüft
Satz.
- Wert: 82 Euro

### A4 · Tatsache · verworfen
Satz.
- Quelle: Q1
`;
// Freie Szene: keine Linie, keine Figur, kein fertiger Ort, kein Beleg-Ausschnitt, kein Diagramm, eigene Lage der Schrift
const FREI = `<svg><path d="M0 0H9" fill="#C98F62" /></svg>
<Quelle s={s} ab={1} bis={4} text="Quelle: Statistisches Bundesamt" beleg="A1" y={230} g={26} farbe="#3A2412" lage="left" />
<Quelle s={s} ab={M.zins} bis={M.ende} text="Quelle: Deutsche Bundesbank" beleg="A2" />
<Untertitel s={s} worte={Z.worte} y={1300} g={66} farbe="#3A2412" />`;
const szene = (code: string, x: object = {}): R => pruefeSzene({code, quellen: QUELLEN, ...x});

test('Freie Szene ohne Neonlinie, Figur, Ort, Beleg-Ausschnitt und Zeichnungen.tsx geht durch', () => {
  const r = szene(FREI, {zeichnungen: false}); assert.deepEqual(r.fehler, []);
  assert.ok(r.hinweise.length >= 1, 'Gestaltung bleibt als Hinweis sichtbar');
});
test('Klassische Szene geht weiter durch', () => assert.deepEqual(szene(`<Welt s={s} ort="kueche" zeit="abend" /><Beleg s={s} /><Linie s={s} />${FREI}`).fehler, []));

for (const [name, code, muster] of [
  ['Quelle ohne Zuordnung', FREI.replace(' beleg="A1"', ''), /ohne lesbare Zuordnung/],
  ['Zuordnung nur berechnet', FREI.replace('beleg="A1"', 'beleg={x}'), /ohne lesbare Zuordnung/],
  ['erfundene Aussage', FREI.replace('beleg="A1"', 'beleg="A1 A9"'), /A9, das steht nicht/],
  ['verworfene Aussage', FREI.replace('beleg="A1"', 'beleg="A1 A4"'), /„verworfen“/],
  ['Aussage ohne Quelle im Bild', FREI.replace(/<Quelle[^\n]*"A2"[^\n]*\n/, ''), /fehlt für A2/],
  ['auskommentierte Quelle zählt nicht', FREI.replace(/(<Quelle[^\n]*"A2"[^\n]*)/, '{/* $1 */}'), /fehlt für A2/],
  ['Quelle ohne Text', FREI.replace('text="Quelle: Statistisches Bundesamt"', 'text=""'), /ohne Text/],
  ['Quelle zu klein', FREI.replace('g={26}', 'g={14}'), /zu klein: 14/],
  ['Quelle unter den App-Knöpfen', FREI.replace('y={230}', 'y={1700}'), /App-Knöpfen/],
  ['Untertitel zu tief', FREI.replace('y={1300}', 'y={1540}'), /Untertitel liegt/],
  ['Quelle blitzt nur auf', FREI.replace('bis={4}', 'bis={1.6}'), /nur 0\.6 s/],
  ['Untertitel fehlen', FREI.replace(/<Untertitel.*/, ''), /Untertitel fehlen/],
  ['Platzhalter', `${FREI}{/* PLATZHALTER */}`, /PLATZHALTER/],
  ['Emoji', `${FREI}<text>💰</text>`, /Emojis/],
] as const) test(`Fehler wird erkannt: ${name}`, () => assert.match(szene(code).fehler.join('\n'), muster));
test('Eine Angabe darf mehrere Aussagen tragen, falscher Name fällt als Hinweis auf', () => {
  const r = szene('<Quelle s={s} ab={1} bis={4} text="Quelle: Bild-Zeitung" beleg="A1 A2" /><Untertitel s={s} worte={w} />');
  assert.deepEqual(r.fehler, []); assert.match(r.hinweise.join('\n'), /Gleiche Stelle/);
});

const EINTRAG = `## Medienrechte

### M1 · boerse.jpg
- Urheber: Erika Beispiel
- Fundstelle: https://commons.wikimedia.org/wiki/File:Boerse.jpg
- Lizenz: CC BY 4.0
- Personen: nicht erkennbar
- Mehrwert: zeigt den echten Handelssaal
- Stand: 23.12.2026
`;
const medien = (quellen: string, x: object = {}): R => pruefeMedien({dateien: ['boerse.jpg', 'voiceover.wav'], code: "<Img src={staticFile('reels/x/boerse.jpg')} />", quellen, texte: 'Foto: Erika Beispiel, CC BY 4.0', ...x});

test('Foto mit vollständigem Nachweis geht durch', () => assert.deepEqual(medien(EINTRAG).fehler, []));
test('Ohne Medien ist nichts nachzuweisen', () => assert.deepEqual(pruefeMedien({dateien: ['voiceover.wav'], code: FREI, quellen: ''}).fehler, []));
for (const [name, quellen, x, muster] of [
  ['kein Eintrag', '', {}, /kein Nachweis/],
  ['Foto liegt im Ordner, wird aber nur dort gefunden', '', {code: ''}, /kein Nachweis/],
  ['fremdes Bild nur im Code', EINTRAG, {code: "staticFile('kanal/haus.png')"}, /haus\.png: kein Nachweis/],
  ['Urheber fehlt', EINTRAG.replace('Erika Beispiel', '–'), {}, /„Urheber“ fehlt/],
  ['Lizenz nur Platzhalter', EINTRAG.replace('CC BY 4.0', 'PLATZHALTER'), {}, /„Lizenz“ fehlt/],
  ['Lizenz ausgedacht', EINTRAG.replace('CC BY 4.0', 'aus dem Internet'), {}, /unklar/],
  ['nicht kommerziell', EINTRAG.replace('CC BY 4.0', 'CC BY-NC 4.0'), {}, /keine Werbung/],
  ['keine Bearbeitung', EINTRAG.replace('CC BY 4.0', 'CC BY-ND 4.0'), {}, /keine Bearbeitung/],
  ['Nennung fehlt', EINTRAG, {texte: ''}, /verlangt die Nennung/],
  ['Personen ungeklärt', EINTRAG.replace('nicht erkennbar', 'zwei Händler'), {}, /Personen/],
  ['kein Link', EINTRAG.replace('https://commons.wikimedia.org/wiki/File:Boerse.jpg', 'Google'), {}, /https-Link/],
  ['Agentur ohne Nachweis', EINTRAG.replace('CC BY 4.0', 'Agenturlizenz'), {}, /„Nachweis“ fehlt/],
  ['unmögliches Datum', EINTRAG.replace('23.12.2026', '31.02.2026'), {}, /TT\.MM\.JJJJ/],
  ['doppelt eingetragen', EINTRAG + EINTRAG, {}, /mehrfach/],
  ['KI-Bild', EINTRAG.replace('CC BY 4.0', 'KI, Google Flow'), {}, /KI-Bilder/],
  ['Bild direkt aus dem Netz', EINTRAG, {code: '<Img src="https://example.com/a.jpg" />'}, /direkt aus dem Netz/],
  ['Dateiname erst beim Rendern', EINTRAG, {code: 'staticFile(`reels/x/${n}.jpg`)'}, /festem Namen/],
] as const) test(`Rechte-Fehler wird erkannt: ${name}`, () => assert.match(medien(quellen, x).fehler.join('\n'), muster));

test('Alle bestehenden Shorts bestehen die neue Bildprüfung so wie die alte', () => {
  let n = 0;
  for (const w of readdirSync('reels').filter((x) => /^\d{4}-/.test(x))) for (const r of readdirSync(join('reels', w))) {
    const o = join('reels', w, r); if (!existsSync(join(o, 'Short.tsx'))) continue;
    const code = ['Short.tsx', 'Zeichnungen.tsx'].filter((x) => existsSync(join(o, x))).map((x) => readFileSync(join(o, x), 'utf8')).join('\n'), alt = istAlt(o);
    if (!alt) continue; n++;
    // Alte Regel, wörtlich wie bis 23.12.2026: mindestens zwei <Quelle, kein PLATZHALTER, kein Emoji
    const frueher = (code.match(/<Quelle\b/g) ?? []).length >= 2 && !/PLATZHALTER/.test(code) && !/[\u{1F300}-\u{1FAFF}]/u.test(code), jetzt = pruefeSzene({code, alt}).fehler;
    assert.equal(jetzt.length === 0, frueher, `${o}: ${jetzt.join(' | ')}`);
    assert.ok(Array.isArray(medienOrdner(join('public/reels', r.replace(/^reel-\d+_/, '')))));
  }
  assert.ok(n >= 7, `nur ${n} Shorts gefunden`);
});
