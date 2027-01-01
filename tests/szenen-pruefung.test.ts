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
  ['Sprechtext mit zwei Zeilen zu tief', FREI.replace(/<Untertitel.*/, '<Sprechtext s={s} worte={Z.worte} zeilen={2} y={1450} />'), /Untertitel liegt/],
  ['Untertitel fehlen', FREI.replace(/<Untertitel.*/, ''), /Untertitel fehlen/],
  ['Platzhalter', `${FREI}{/* PLATZHALTER */}`, /PLATZHALTER/],
  // Phase 09E1: von ChatGPT nachgestellt, vorher akzeptiert
  ['Quelle weit außerhalb des Bildes', FREI.replace('beleg="A1"', 'beleg="A1" links={5000}'), /außerhalb/],
  ['Quelle links aus dem Bild geschoben', FREI.replace('beleg="A1"', 'beleg="A1" links={-900}'), /außerhalb/],
  ['Kasten schmaler als das längste Wort', FREI.replace('beleg="A1"', 'beleg="A1" links={500} rechts={500}'), /außerhalb/],
  ['Quelle in totem Zweig', FREI.replace(/(<Quelle[^\n]*"A1"[^\n]*)/, '{false && $1}'), /fehlt für A1/],
  ['Untertitel in totem Zweig', FREI.replace(/(<Untertitel.*)/, '{false && <>$1</>}'), /Untertitel fehlen/],
  ['toter Zweig über eine Konstante', `const ZEIGEN = false;\n${FREI.replace(/(<Quelle[^\n]*"A2"[^\n]*)/, '{ZEIGEN && $1}')}`, /fehlt für A2/],
  ['toter Zweig hinter echter Bedingung', FREI.replace(/(<Quelle[^\n]*"A1"[^\n]*)/, '{s > 2 && false && $1}'), /fehlt für A1/],
  ['toter Zweig in der Auswahl', FREI.replace(/(<Quelle[^\n]*"A1"[^\n]*)/, '{true ? null : $1}'), /fehlt für A1/],
  ['unsichtbarer Behälter', FREI.replace(/(<Quelle[^\n]*"A1"[^\n]*)/, "<div style={{display: 'none'}}>$1</div>"), /fehlt für A1/],
  ['Szene wird nie benutzt', `const Alt = () => ${/<Quelle[^\n]*"A2"[^\n]*/.exec(FREI)![0]};\n${FREI.replace(/<Quelle[^\n]*"A2"[^\n]*\n/, '')}`, /fehlt für A2/],
  ['Quelle durchsichtig', FREI.replace('farbe="#3A2412" lage', 'farbe="transparent" lage'), /durchsichtig/],
  ['Zeit steht still', FREI.replace('<Quelle s={s} ab={1}', '<Quelle s={0} ab={1}'), /Zeit steht fest/],
  ['Untertitel ohne Wörter', FREI.replace('worte={Z.worte}', 'worte={[]}'), /ohne Wörter/],
] as const) test(`Fehler wird erkannt: ${name}`, () => assert.match(szene(code).fehler.join('\n'), muster));
test('Quelle nach dem Ende des Videos wird erkannt', () => {
  assert.deepEqual(szene(FREI, {dauer: 40}).fehler, []); assert.match(szene(FREI.replace('ab={1} bis={4}', 'ab={90} bis={95}'), {dauer: 40}).fehler.join('\n'), /nach dem Ende/);
});
test('Angegebene Zeit „Im Bild“ und Zeit im Code müssen zusammenpassen', () => {
  const mit = (z: string) => ({quellen: QUELLEN.replace('- Quelle: Q1\n', `- Quelle: Q1\n- Im Bild: ${z}\n`)});
  assert.deepEqual(szene(FREI, mit('1,2–3,8 s')).fehler, []); assert.match(szene(FREI, mit('20–24 s')).fehler.join('\n'), /A1: laut quellen\.md/);
});
test('Emojis sind Geschmack: Hinweis, kein Stopp', () => { const r = szene(`${FREI}<text>💰</text>`); assert.deepEqual(r.fehler, []); assert.match(r.hinweise.join('\n'), /Emojis/); });
for (const [name, code] of [
  ['echte Bedingungen und Schleifen', `{s > 3 && ${FREI.split('\n')[1]}}{ORTE.map((o) => <g key={o} />)}{s < 9 ? ${FREI.split('\n')[2]} : null}${FREI.split('\n')[3]}`],
  ['eigene Bauteile mit durchgereichten Werten', `const Fuss = ({s, x}) => <>${FREI.split('\n')[1].replace('y={230}', 'y={x}')}</>;\nexport const Short = () => <><Fuss s={s} x={240 + weg} />${FREI.split('\n').slice(2).join('\n')}</>;`],
  ['Text am Rand, schmaler Kasten, gerechnete feste Werte', `const RAND = 80;\n${FREI.replace('beleg="A1"', 'beleg="A1" links={RAND} rechts={1080 - RAND - 520}')}`],
  ['wahrer Schalter', `const ZEIGEN = true;\n{ZEIGEN && ${FREI.split('\n')[1]}}${FREI.split('\n').slice(2).join('\n')}`],
  ['gleicher Name als Parameter ist nicht die Konstante', `const an = false;\nconst Teil = ({an}) => <>{an && ${FREI.split('\n')[1]}}</>;\nexport const Short = () => <><Teil an />${FREI.split('\n').slice(2).join('\n')}</>;`],
] as const) test(`Freie Szene bleibt erlaubt: ${name}`, () => assert.deepEqual(szene(code).fehler, []));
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
const medien = (quellen: string, x: object = {}): R => pruefeMedien({dateien: ['public/reels/x/boerse.jpg', 'public/reels/x/voiceover.wav'], code: "<Img src={staticFile('reels/x/boerse.jpg')} />", quellen, texte: 'Foto: Erika Beispiel, CC BY 4.0', ...x});

test('Foto mit vollständigem Nachweis geht durch', () => assert.deepEqual(medien(EINTRAG).fehler, []));
// Phase 09E1: Dateinamen sind kein Nachweis, gleiche Namen sind nicht dasselbe Bild
const AUSSCHNITT = `${QUELLEN}\n${EINTRAG.replace('boerse.jpg', 'beleg-destatis.png').replace('https://commons.wikimedia.org/wiki/File:Boerse.jpg', 'https://www.destatis.de/x/tabelle').replace('CC BY 4.0', 'Zitat').replace('- Stand', '- Quelle: Q1\n- Stand')}`;
const zwei = (q: string): R => pruefeMedien({dateien: ['public/reels/x/a/foto.jpg', 'public/reels/x/b/foto.jpg'], quellen: q, texte: 'Erika Beispiel'}), einzeln = (id: string, d: string) => EINTRAG.replace('M1 · boerse.jpg', `${id} · ${d}`);
test('Datei „beleg-…“ braucht einen Nachweis wie jede andere', () => {
  assert.match(pruefeMedien({dateien: ['beleg-fremdfoto.jpg']}).fehler.join('\n'), /beleg-fremdfoto\.jpg: kein Nachweis/);
  assert.deepEqual(pruefeMedien({dateien: ['public/reels/x/beleg-destatis.png'], quellen: AUSSCHNITT}).fehler, []);
});
for (const [name, q, muster] of [
  ['ohne Quellennummer', AUSSCHNITT.replace('- Quelle: Q1\n- Stand', '- Stand'), /welcher Quelle/],
  ['erfundene Quelle', AUSSCHNITT.replace('- Quelle: Q1\n- Stand', '- Quelle: Q9\n- Stand'), /welcher Quelle/],
  ['Fundstelle gehört nicht zur Quelle', AUSSCHNITT.replace('https://www.destatis.de/x/tabelle', 'https://bilder.example/foto'), /gehört nicht zu Q1/],
  ['Quelle trägt keine geprüfte Aussage', AUSSCHNITT.replace('### A1 · Aktuell · geprüft', '### A1 · Aktuell · offen'), /keine geprüfte Aussage/],
] as const) test(`Ausschnitt einer Quelle wird abgelehnt: ${name}`, () => assert.match(pruefeMedien({dateien: ['public/reels/x/beleg-destatis.png'], quellen: q}).fehler.join('\n'), muster));
test('Gleicher Dateiname in zwei Ordnern: jede Datei braucht ihren eigenen Eintrag', () => {
  assert.match(zwei(einzeln('M1', 'foto.jpg')).fehler.join('\n'), /nicht eindeutig/);
  assert.match(zwei(einzeln('M1', 'a/foto.jpg')).fehler.join('\n'), /b\/foto\.jpg: kein Nachweis/);
  assert.deepEqual(zwei(einzeln('M1', 'a/foto.jpg') + einzeln('M2', 'b/foto.jpg')).fehler, []);
  assert.match(medien(EINTRAG, {code: "staticFile('reels/anderer-short/boerse.jpg')"}).fehler.join('\n'), /nicht eindeutig/, 'gleicher Name aus einem fremden Short');
  assert.match(zwei(einzeln('M1', 'a/foto.jpg') + einzeln('M1', 'b/foto.jpg')).fehler.join('\n'), /M1 doppelt/);
});
test('Bild neben dem Code statt in public/ wird erkannt', () => assert.match(medien(EINTRAG, {code: "import f from './foto.jpg'"}).fehler.join('\n'), /nach public/));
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
  // 2099- sind kurzlebige Ordner anderer Tests, die parallel laufen
  for (const w of readdirSync('reels').filter((x) => /^\d{4}-/.test(x) && !x.startsWith('2099-'))) for (const r of readdirSync(join('reels', w))) {
    const o = join('reels', w, r); if (!existsSync(join(o, 'Short.tsx'))) continue;
    const code = ['Short.tsx', 'Zeichnungen.tsx'].filter((x) => existsSync(join(o, x))).map((x) => readFileSync(join(o, x), 'utf8')).join('\n'), alt = istAlt(o);
    if (!alt) continue; n++;
    // Alte Regel, wörtlich wie bis 23.12.2026: mindestens zwei <Quelle, kein PLATZHALTER, kein Emoji
    const frueher = (code.match(/<Quelle\b/g) ?? []).length >= 2 && !/PLATZHALTER/.test(code) && !/[\u{1F300}-\u{1FAFF}]/u.test(code), jetzt = pruefeSzene({code, alt}).fehler;
    assert.equal(jetzt.length === 0, frueher, `${o}: ${jetzt.join(' | ')}`);
    const m: R = pruefeMedien({dateien: medienOrdner(join('public/reels', r.replace(/^reel-\d+_/, ''))), code, alt});
    assert.ok(!m.fehler.some((x) => /beleg/i.test(x)), `${o}: ${m.fehler.join(' | ')}`);
  }
  assert.ok(n >= 7, `nur ${n} Shorts gefunden`);
});
