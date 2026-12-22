import assert from 'node:assert/strict';
import {mkdirSync, mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
// @ts-expect-error reines JS-Modul ohne Typen
import {ausOrdner, linkHinweise, pruefe, pruefsumme} from '../scripts/kanal/fakten.mjs';
// @ts-expect-error reines JS-Modul ohne Typen
import {findeZahlen, rechne, vergleiche} from '../scripts/kanal/zahlen.mjs';

// Phase 07a: Vorzeichen, Grenzen und Sichtprüfung. Alle Angaben sind erfunden.
type Ergebnis = {fehler: string[]; hinweise: string[]};
const werte = (t: string): number[] => findeZahlen(t).map((z: {wert: number}) => z.wert);
const v = (t: string, w: number | string): string | null => vergleiche(findeZahlen(t)[0], typeof w === 'string' ? findeZahlen(w)[0] : w);
const akte = (felder: string, typ = 'Tatsache') => `## Quellen\n\n### Q1 · Testbehörde: Muster\n- Link: https://test.example/a\n- Art: Statistik\n- Stand: 2030\n- Gelesen: 10.06.2030\n\n## Kernaussagen\n\n### A1 · ${typ} · geprüft\nEin Musterwert.\n${felder}\n- Quelle: Q1, S. 1\n\n## Freigabe\n\nZahlen ohne Beleg: –\nSichtprüfung: offen\n`;
const lauf = (felder: string, satz: string, mehr: Record<string, unknown> = {}, typ?: string): Ergebnis => {
  const e = pruefe({quellen: akte(felder, typ), script: satz, heute: new Date('2030-06-15T12:00:00Z'), ...mehr});
  return {...e, fehler: e.fehler.filter((f: string) => !f.startsWith('Sichtprüfung'))};
};
const gut = (e: Ergebnis) => assert.deepEqual(e.fehler, []);
const falsch = (e: Ergebnis, muster = /./) => assert.ok(e.fehler.some((f) => muster.test(f)), `${muster} fehlt in: ${e.fehler.join(' | ') || '(keine Fehler)'}`);
const hinweis = (e: Ergebnis, muster: RegExp) => { gut(e); assert.ok(e.hinweise.some((h) => muster.test(h)), `${muster} fehlt in: ${e.hinweise.join(' | ')}`); };

// ─── Fehler 1: Vorzeichen ───
test('Vorzeichen: alle Schreibweisen', () => {
  for (const t of ['-21', '−21', '–21', 'minus 21', 'Minus einundzwanzig', 'minus rund 21', 'rund minus 21', '(−21)', 'Ergebnis: -21']) assert.deepEqual(werte(t), [-21], t);
  for (const t of ['+21', 'plus 21', '21']) assert.deepEqual(werte(t), [21], t);
  assert.deepEqual(werte('−21 Millionen Euro'), [-21e6]); assert.deepEqual(werte('minus 2,5 Prozent'), [-2.5]); assert.deepEqual(werte('minus zwei Komma fünf Prozent'), [-2.5]);
  assert.deepEqual(werte('−1.342,5 Mio. €'), [-1342.5e6]); assert.deepEqual(werte('minus fünfzig Cent'), [-0.5]); assert.deepEqual(werte('−500 €/MWh'), [-500]);
  assert.deepEqual(werte('minus fünfzehn Euro fünfzig'), [-15.5]); assert.deepEqual(werte('minus zwei Millionen dreihunderttausend Euro'), [-2.3e6]);
});
test('Vorzeichen: Bindestrich, Gedankenstrich, Bereich und Rechnung sind kein Minus', () => {
  for (const [t, w] of [['100-200 Euro', [100, 200]], ['100–200 Euro', [100, 200]], ['100 - 200 Euro', [100, 200]], ['2025-2026', [2025, 2026]], ['EU-27', [27]], ['der Zins – 4 Prozent', [4]], ['- 21 Euro', [21]], ['100-Euro-Schein', [100]], ['100 Euro minus 20 Euro', [100, 20]], ['100 € − 20 €', [100, 20]]] as [string, number[]][]) assert.deepEqual(werte(t), w, t);
  assert.deepEqual(werte('−5 bis −2 Prozent'), [-5, -2]); assert.deepEqual(werte('100 € −20 %'), [100, -20]);
});
test('Vorzeichenwechsel wird nie gleichgesetzt', () => {
  assert.equal(v('21 Millionen Euro', -21e6), null); assert.equal(v('−21 Millionen Euro', 21e6), null); assert.equal(v('−21 Millionen Euro', -21e6), 'gleich');
  assert.equal(v('rund 21 Millionen Euro', -21e6), null); assert.equal(v('minus rund 21 Millionen Euro', -21.2e6), 'gleich');
});
test('Vorzeichen bis zur Faktenprüfung: Skript, Bild, Zitat und Rechnung', () => {
  const f = '- Wert: −21 Mio. €\n- Zitat: „−21 Mio. €“';
  gut(lauf(f, 'Das Ergebnis lag bei minus einundzwanzig Millionen Euro.'));
  falsch(lauf(f, 'Das Ergebnis lag bei einundzwanzig Millionen Euro.'), /Vorzeichen/);
  falsch(lauf('- Wert: 21 Mio. €\n- Zitat: „21 Mio. €“', 'Das Ergebnis lag bei minus 21 Millionen Euro.'), /Vorzeichen/);
  falsch(lauf('- Wert: 21 Mio. €\n- Zitat: „−21 Mio. €“', 'Es waren 21 Millionen Euro.'), /Vorzeichen/);
  falsch(lauf(f, 'Es ging bergab.', {code: '<Zahl s={s} ab={1} text="21 Mio. €" unter="Ergebnis" />'}), /Bild \(große Zahl\).*Vorzeichen/);
  gut(lauf(f, 'Es ging bergab.', {code: '<Zahl s={s} ab={1} text="−21 Mio. €" unter="Ergebnis" />'}));
  gut(lauf('- Wert: −80 €/MWh\n- Zitat: „−80 €/MWh“', 'Der Strompreis fiel auf minus achtzig Euro pro Megawattstunde.', {code: '<Zaehler s={s} ab={1} ziel={-80} nachText=" €/MWh" />'}));
  falsch(lauf('- Wert: −80 €/MWh\n- Zitat: „−80 €/MWh“', 'Der Strompreis war negativ.', {code: '<Zaehler s={s} ab={1} ziel={80} nachText=" €/MWh" nach={0} />', texte: {'titel.txt': 'Strom für 80 €/MWh'}}), /titel\.txt.*Vorzeichen/);
  falsch(lauf('- Wert: 20 %\n- Annahme: a = 100 €; b = 80 €\n- Rechnung: veraenderung(a, b)', 'Zum Beispiel zwanzig Prozent.', {}, 'Rechnung'), /Rechnung ergibt -20/);
});
test('„21 Millionen Verlust“ ist nicht „minus 21 Millionen“: ein Mensch entscheidet', () => {
  hinweis(lauf('- Wert: −21 Mio. €\n- Größe: Gewinn\n- Zitat: „−21 Mio. €“', 'Die Firma machte 21 Millionen Euro Verlust.'), /Vorzeichen.*selbst entscheiden/);
  hinweis(lauf('- Wert: −21 Mio. €\n- Zitat: „ein Verlust von 21 Mio. €“', 'Es waren minus 21 Millionen Euro.'), /Vorzeichen.*selbst entscheiden/);
  falsch(lauf('- Wert: 21 Mio. €\n- Größe: Gewinn\n- Zitat: „21 Mio. €“', 'Die Firma machte 21 Millionen Euro Verlust.'), /ist Gewinn, der Text sagt Verlust/);
  gut(lauf('- Wert: 21 Mio. €\n- Größe: Verlust\n- Zitat: „Verlust 21 Mio. €“', 'Die Firma machte 21 Millionen Euro Verlust.'));
});
test('Kontostand und Rabatt mit Minuszeichen: Die Aussage muss das Minus nennen', () => {
  const code = '<Zahl s={s} ab={1} text="−1.000 €" />', f = '- Wert: 1.000 €\n- Zitat: „1.000 Euro“';
  falsch(lauf(f, 'Es sind tausend Euro.', {code}), /falsches Vorzeichen/); hinweis(lauf(f.replace('„1.000 Euro“', '„1.000 Euro im Minus“'), 'Es sind tausend Euro.', {code}), /Vorzeichen.*selbst entscheiden/);
});
test('Steigt oder fällt: Widerspruch zur Aussage wird gemeldet', () => hinweis(lauf('- Wert: 3 %\n- Zitat: „Die Preise stiegen um 3 %“', 'Die Preise sanken um drei Prozent.'), /Richtung/));

// ─── Fehler 2: über, unter, knapp ───
test('Grenzwörter gegen exakt 100', () => {
  const soll: Record<string, boolean> = {'100 Euro': true, 'über 100 Euro': false, 'mehr als 100 Euro': false, 'unter 100 Euro': false, 'weniger als 100 Euro': false, 'knapp 100 Euro': false, 'fast 100 Euro': false, 'knapp über 100 Euro': false, 'knapp unter 100 Euro': false, 'gut 100 Euro': false,
    'rund 100 Euro': true, 'circa 100 Euro': true, 'mindestens 100 Euro': true, 'höchstens 100 Euro': true, 'maximal 100 Euro': true, 'bis zu 100 Euro': true, 'mindestens ungefähr 100 Euro': true, 'nicht mehr als 100 Euro': true, '100 Euro oder mehr': true};
  for (const [t, ok] of Object.entries(soll)) assert.equal(v(t, 100) !== null, ok, t);
});
test('Grenzwörter neben der Grenze', () => {
  const ja: [string, number][] = [['über 100 Euro', 100.01], ['unter 100 Euro', 99.99], ['knapp 100 Euro', 97], ['fast 100 Euro', 97], ['knapp über 100 Euro', 103], ['knapp unter 100 Euro', 97], ['mindestens 100 Euro', 110], ['höchstens 100 Euro', 90], ['bis zu 100 Euro', 90], ['mindestens ungefähr 100 Euro', 98]];
  const nein: [string, number][] = [['über 100 Euro', 99.99], ['unter 100 Euro', 100.01], ['knapp 100 Euro', 101], ['fast 100 Euro', 80], ['knapp über 100 Euro', 130], ['knapp unter 100 Euro', 70], ['mindestens 100 Euro', 99.99], ['höchstens 100 Euro', 100.01], ['bis zu 100 Euro', 101], ['mindestens ungefähr 100 Euro', 90], ['nicht mehr als 100 Euro', 110]];
  for (const [t, w] of ja) assert.equal(v(t, w), 'gleich', `${t} bei ${w}`);
  for (const [t, w] of nein) assert.equal(v(t, w), null, `${t} bei ${w}`);
});
test('Negative Grenzwerte: −20 ist größer als −30', () => {
  assert.notEqual(v('über −30 Euro', -20), null); assert.equal(v('unter −30 Euro', -20), null); assert.equal(v('über −20 Euro', -30), null); assert.notEqual(v('unter −20 Euro', -30), null);
  assert.equal(v('über −20 Euro', -20), null); assert.equal(v('mindestens −20 Euro', -20), 'gleich'); assert.equal(v('höchstens −20 Euro', -19), null);
  assert.equal(v('knapp minus 20 Euro', -19.5), 'gleich'); assert.equal(v('knapp minus 20 Euro', -20.5), null);
});
test('Wahr, aber weit entfernt: nur mit ausdrücklicher Zuordnung und Hinweis', () => {
  assert.equal(v('über 100 Euro', 500), 'weit'); assert.equal(v('über 100 Euro', 115), 'gleich');
  const f = '- Wert: 500 €\n- Zitat: „500 Euro“';
  falsch(lauf(f, 'Es kostet über 100 Euro.'), /mathematisch richtig/);
  hinweis(lauf(`${f}\n- Skript: Es kostet über 100 Euro`, 'Es kostet über 100 Euro.'), /mathematisch richtig/);
});
test('Grenzen bis zur Faktenprüfung: Skript, Bild und Caption', () => {
  const f = '- Wert: 100 €\n- Zitat: „100 Euro“';
  gut(lauf(f, 'Es sind hundert Euro.')); gut(lauf(f, 'Es sind höchstens hundert Euro.')); gut(lauf(f, 'Es sind rund hundert Euro.'));
  for (const w of ['über', 'unter', 'knapp', 'mehr als', 'fast']) falsch(lauf(f, `Es sind ${w} hundert Euro.`), /passt nicht zu A1/);
  falsch(lauf(f, 'Es sind hundert Euro.', {code: '<Zahl s={s} ab={1} text="über 100 €" />'}), /Bild/); falsch(lauf(f, 'Es sind hundert Euro.', {texte: {'caption.txt': 'Mehr als 100 €!'}}), /caption/);
});
test('„über“ mit zweiter Bedeutung stoppt nicht, wird aber gemeldet', () => {
  hinweis(lauf('- Wert: 10.000 €\n- Zitat: „10.000 Euro“', 'Du nimmst einen Kredit über zehntausend Euro.'), /über.*zwei Bedeutungen|zwei Bedeutungen.*über/);
  hinweis(lauf('- Wert: 30 Jahre\n- Zitat: „30 Jahre“', 'Du zahlst über dreißig Jahre.'), /zwei Bedeutungen/);
});

// ─── Fehler 3: Quellenvergleich nur in eine Richtung ───
test('Zitat mit Vergleichswort: Die Quelle entscheidet, nicht die Umkehrung', () => {
  falsch(lauf('- Wert: über 100 €\n- Zitat: „100 Euro“', 'Es sind über 100 Euro.'), /steht nicht im eigenen Zitat/);
  falsch(lauf('- Wert: 100 €\n- Zitat: „über 100 Euro“', 'Es sind 100 Euro.'), /steht nicht im eigenen Zitat/);
  gut(lauf('- Wert: über 100 €\n- Zitat: „über 100 Euro“', 'Es sind mehr als hundert Euro.'));
  falsch(lauf('- Wert: über 100 €\n- Zitat: „über 100 Euro“', 'Es sind hundert Euro.')); falsch(lauf('- Wert: über 100 €\n- Zitat: „über 100 Euro“', 'Es sind unter hundert Euro.'));
  falsch(lauf('- Wert: höchstens 100 €\n- Zitat: „höchstens 100 Euro“', 'Es sind mindestens hundert Euro.')); hinweis(lauf('- Wert: höchstens 100 €\n- Zitat: „höchstens 100 Euro“', 'Es sind hundert Euro.'), /Grenze/);
  hinweis(lauf('- Wert: rund 100 €\n- Zitat: „rund 100 Euro“', 'Es sind hundert Euro.'), /rund/);
  gut(lauf('- Wert: über 100 €\n- Zitat: (englisch) „more than €100“', 'Es sind über hundert Euro.'));
});
test('Genauer als die Quelle geht nicht', () => { falsch(lauf('- Wert: 1,54 %\n- Zitat: „1,5 Prozent“', 'Es sind 1,54 Prozent.'), /steht nicht im eigenen Zitat/); gut(lauf('- Wert: 1,5 %\n- Zitat: „1,54 Prozent“', 'Es sind 1,5 Prozent.')); });
test('Vergleichswörter untereinander', () => {
  assert.equal(v('über 100 Euro', 'über 100 Euro'), 'gleich'); assert.equal(v('mindestens 100 Euro', 'über 100 Euro'), 'gleich'); assert.equal(v('über 100 Euro', 'mindestens 100 Euro'), null);
  assert.equal(v('unter 100 Euro', 'knapp 100 Euro'), 'gleich'); assert.equal(v('über 100 Euro', 'rund 100 Euro'), null); assert.equal(v('höchstens 100 Euro', 'mindestens 100 Euro'), null);
});
test('Links: Zahl steht dort nur mit anderem Vorzeichen', async () => assert.match((await linkHinweise(akte('- Wert: −21 Mio. €\n- Zitat: „−21 Mio. €“'), async () => 'Ergebnis 21 Mio. €'))[0], /Vorzeichen/));

// ─── Weitere Gegenproben ───
test('Null', () => {
  assert.deepEqual(werte('-0 Euro').map((x) => Object.is(x, -0)), [false]); assert.equal(v('0 Euro', 0), 'gleich'); assert.equal(v('0 Euro', 5), null); assert.equal(v('über 0 Euro', 0), null); assert.equal(v('unter 0 Euro', -5), 'gleich'); assert.equal(v('unter 0 Euro', 5), null);
  gut(lauf('- Wert: −80 €/MWh\n- Zitat: „−80 €/MWh“', 'Der Preis fiel unter null.'));
});
test('Rundungsgrenzen: kaufmännisch, auch im Minus', () => {
  assert.equal(v('2,5 Prozent', 2.549), 'gerundet'); assert.equal(v('2,5 Prozent', 2.55), null); assert.equal(v('2,6 Prozent', 2.55), 'gerundet');
  assert.equal(v('−2,5 Prozent', -2.549), 'gerundet'); assert.equal(v('−2,5 Prozent', -2.55), null); assert.equal(v('−2,6 Prozent', -2.55), 'gerundet');
});
test('Prozentpunkte mit Vorzeichen', () => {
  const f = '- Wert: −1,5 Prozentpunkte\n- Zitat: „−1,5 Prozentpunkte“';
  gut(lauf(f, 'Das sind minus eineinhalb Prozentpunkte.')); falsch(lauf(f, 'Das sind minus eineinhalb Prozent.'), /falsche Einheit/); falsch(lauf(f, 'Das sind plus eineinhalb Prozentpunkte.'), /Vorzeichen/);
});
test('Zahlenbereiche: beide Enden zählen, mit gemeinsamer Einheit', () => {
  assert.deepEqual(findeZahlen('fünf bis zehn Millionen Euro').map((z: {wert: number; einheit: string}) => [z.wert, z.einheit]), [[5e6, '€'], [10e6, '€']]);
  const f = '- Wert: 5 bis 10 %\n- Zitat: „5 bis 10 Prozent“';
  gut(lauf(f, 'Es sind fünf bis zehn Prozent.')); gut(lauf(f, 'Es sind zwischen fünf und zehn Prozent.')); falsch(lauf(f, 'Es sind fünf bis zwölf Prozent.')); assert.deepEqual(findeZahlen('zwischen −5 und 5 Prozent').map((z: {einheit: string}) => z.einheit), ['%', '%']); falsch(lauf(f, 'Es sind zwei bis zehn Prozent.'));
});
test('Gemischte Einheiten', () => {
  gut(lauf('- Wert: −80 €/MWh\n- Zitat: „−80 €/MWh“', 'Das sind minus acht Cent pro Kilowattstunde.')); assert.equal(v('minus 50 Cent', -0.5), 'gleich');
  const w = {k: {v: 100, e: '€'}, p: {v: 1, e: '%', takt: 'Monat'}, j: {v: 3, e: 'Jahre'}, m: {v: 3, e: 'Monate'}, a: {v: -21, e: '€'}, b: {v: 10, e: '€'}};
  assert.equal(rechne('zinsen(k, p, m)', w).v, 3); assert.throws(() => rechne('zinsen(k, p, j)', w), /Monat/);
  assert.equal(rechne('b − k', w).v, -90); assert.throws(() => rechne('veraenderung(a, b)', w), /negativ/); assert.equal(rechne('anteil(a, k)', w).v, -21);
});
test('Zaehler: geprüft wird die sichtbare, gerundete Zahl', () => {
  const f = '- Wert: 2,54 €\n- Zitat: „2,54 Euro“';
  falsch(lauf(f, 'Es sind 2,54 Euro.', {code: '<Zaehler s={s} ab={1} ziel={2.54} />'}), /Zaehler.*3 €/); gut(lauf(f, 'Es sind 2,54 Euro.', {code: '<Zaehler s={s} ab={1} ziel={2.54} nach={2} />'}));
});

// ─── Sichtprüfung: alles, was das Bild über Importe verändert ───
test('Sichtprüfung verfällt bei Daten, Bauteilen und Grafiken, nicht bei Unbeteiligtem', () => {
  const w = mkdtempSync(join(tmpdir(), 'sicht-')), o = join(w, 'reels/2030-06-10_bis_2030-06-16/reel-01_x'), s = (p: string, t: string) => { mkdirSync(join(w, p, '..'), {recursive: true}); writeFileSync(join(w, p), t); };
  try {
    s('package.json', '{}'); s('src/shorts/kern.tsx', "import {F} from './farben';\nexport const A = F;"); s('src/shorts/farben.ts', "export const F = 'rot';"); s('src/shorts/fremd.tsx', 'export const B = 1;'); s('public/reels/x/karte.png', 'bild-1');
    const r = 'reels/2030-06-10_bis_2030-06-16/reel-01_x'; s(`${r}/daten.json`, '[1, 2]'); s(`${r}/Szene.tsx`, "export const S = () => <Zahl s={s} ab={1} text=\"80 €\" />;"); s(`${r}/_stimme/1-script/script.txt`, 'Hallo.'); s(`${r}/quellen.md`, '');
    s(`${r}/Short.tsx`, "import {A} from '../../../src/shorts/kern';\nimport daten from './daten.json';\nimport {S} from './Szene';\nexport const X = () => <Beleg bild=\"reels/x/karte.png\" />;");
    const stand = () => { const x = ausOrdner(o, {bild: true}); return pruefsumme(x.script, x.code, x.stand); }; let vorher = stand(); assert.equal(stand(), vorher);
    s('src/shorts/fremd.tsx', 'export const B = 2;'); assert.equal(stand(), vorher, 'unbeteiligte Datei');
    for (const [p, t] of [[`${r}/daten.json`, '[1, 9]'], [`${r}/Szene.tsx`, "export const S = () => <Zahl s={s} ab={1} text=\"90 €\" />;"], ['src/shorts/farben.ts', "export const F = 'blau';"], ['public/reels/x/karte.png', 'bild-2']]) { s(p, t); const neu = stand(); assert.notEqual(neu, vorher, p); vorher = neu; }
    assert.match(ausOrdner(o, {bild: true}).code, /90 €/, 'Zahlen in eigenen ausgelagerten Szenen werden mitgelesen');
    // Sammeldatei: ein neues, nicht benutztes Motiv entwertet nichts, ein benutztes schon
    s('src/shorts/m1.tsx', 'export const Haus = 1;'); s('src/shorts/m2.tsx', 'export const Baum = 1;'); s('src/shorts/motive.tsx', "export {Haus} from './m1';\n");
    s(`${r}/Szene.tsx`, "import {Haus} from '../../../src/shorts/motive';\nexport const S = Haus;"); vorher = stand();
    s('src/shorts/motive.tsx', "export {Haus} from './m1';\nexport {Baum} from './m2';\n"); assert.equal(stand(), vorher, 'neues Motiv in der Sammeldatei'); s('src/shorts/m1.tsx', 'export const Haus = 2;'); assert.notEqual(stand(), vorher, 'benutztes Motiv');
    assert.match(ausOrdner(o, {bild: true}).luecken.join(), /daten\.json/);
  } finally { rmSync(w, {recursive: true}); }
});
