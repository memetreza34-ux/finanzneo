import assert from 'node:assert/strict';
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import {test} from 'node:test';
// @ts-expect-error reines JS-Modul ohne Typen
import {bericht, istAlt, linkHinweise, pruefe, pruefsumme, VORLAGE} from '../scripts/kanal/fakten.mjs';
// @ts-expect-error reines JS-Modul ohne Typen
import {filmmarke, sprechzeit} from '../scripts/kanal/film.mjs';
// @ts-expect-error reines JS-Modul ohne Typen
import {findeZahlen, rechne, vergleiche} from '../scripts/kanal/zahlen.mjs';

// Alles hier ist erfunden: Firma, Bank, Quellen und Zahlen gibt es nicht.
type Ergebnis = {fehler: string[]; hinweise: string[]};
type Eingabe = {quellen?: string; script?: string; code?: string; texte?: Record<string, string>; alt?: boolean; karte?: boolean};
const HEUTE = new Date('2030-06-15T12:00:00Z');
const QUELLEN = `## Quellen

### Q1 · Testbehörde: Musterstatistik
- Link: https://testbehoerde.example/statistik
- Art: Statistik
- Stand: 01.06.2030
- Gelesen: 10.06.2030

### Q2 · Muster AG: Geschäftsbericht
- Link: https://muster.example/bericht
- Art: Unternehmen
- Stand: 2029
- Gelesen: 10.06.2030

## Kernaussagen

### A1 · Aktuell · geprüft
Der Musterzins liegt bei 4,0 Prozent.
- Wert: 4,0 % im Jahr
- Quelle: Q1, Tabelle 1
- Zitat: „Musterzins 4,0 Prozent“
- Gilt: Bayern, 2030
- Skript: Regel

### A2 · Tatsache · geprüft
Umsatz der Muster AG.
- Wert: 5 Mio. €
- Größe: Umsatz
- Quelle: Q2, S. 12
- Zitat: „Umsatz 5 Millionen Euro“
- Gilt: Muster AG, 2029

### A3 · Tatsache · geprüft
Der Musterzins ist gestiegen.
- Wert: 1,5 Prozentpunkte
- Quelle: Q1, Tabelle 2
- Zitat: „plus 1,5 Prozentpunkte“

### A4 · Rechnung · geprüft
Zinsen auf 2.000 Euro in einem Jahr.
- Wert: 80 €
- Annahme: k = 2.000 €; n = 1 Jahr
- Rechnung: zinsen(k, A1, n)

## Freigabe

Zahlen ohne Beleg: –
Sichtprüfung: offen
`;
const SCRIPT = `# Musterzins
# Regel: Der Musterzins in Bayern liegt bei vier Prozent.

Der Musterzins in Bayern liegt bei vier Prozent.
Er stieg um eineinhalb Prozentpunkte.

Nimm zweitausend Euro für ein Jahr.
Das kostet achtzig Euro.
Die Muster AG macht damit fünf Millionen Euro Umsatz.
`;
const lauf = (x: Eingabe = {}): Ergebnis => pruefe({quellen: QUELLEN, script: SCRIPT, heute: HEUTE, ...x});
const tausche = (a: string, b: string, text = QUELLEN) => { assert.equal(text.split(a).length, 2, `Vorlage: „${a}“ nicht genau einmal`); return text.replace(a, () => b); };
const hart = (x: Eingabe, muster: RegExp) => { const e = lauf(x); assert.ok(e.fehler.some((f) => muster.test(f)), `${muster} fehlt in\n${e.fehler.join('\n') || '(keine Fehler)'}`); };
const weich = (x: Eingabe, muster: RegExp) => { const e = lauf(x); assert.deepEqual(e.fehler, []); assert.ok(e.hinweise.some((f) => muster.test(f)), `${muster} fehlt in\n${e.hinweise.join('\n')}`); };

test('Grundfall: saubere Belege ohne Fehler, aber ohne Wahrheitsversprechen', () => {
  assert.deepEqual(lauf().fehler, []);
  assert.match(bericht(lauf()), /Nicht geprüft: ob die Quelle recht hat/);
});

// ─── Die 13 Fälle aus dem Auftrag ───
test('1 funktionierender Link, falsche Zahl: --links meldet es als Hinweis, sonst fällt es nicht auf', async () => {
  const falsch = QUELLEN.replaceAll('4,0', '4,2').replace('- Wert: 80 €', '- Wert: 84 €');
  const h = await linkHinweise(falsch, async () => 'Musterzins 4,0 Prozent, plus 1,5 Prozentpunkte. Umsatz 5 Millionen Euro');
  assert.equal(h.length, 1); assert.match(h[0], /A1: „4,2 %“ steht nicht auf der Seite/);
  // Grenze: Ist Wert, Zitat und Skript gleich falsch, bleibt der normale Lauf grün.
  assert.deepEqual(lauf({quellen: falsch, script: SCRIPT.replaceAll('vier Prozent', 'vier Komma zwei Prozent').replace('achtzig', 'vierundachtzig')}).fehler, []);
  assert.match((await linkHinweise(QUELLEN, async () => null))[0], /von Hand/);
});
test('1b Wert widerspricht dem eigenen Zitat', () => hart({quellen: tausche('- Wert: 4,0 % im Jahr', '- Wert: 4,2 % im Jahr')}, /A1: Wert „4,2 %“ steht nicht im eigenen Zitat/));
test('2 falscher Zeitraum', () => {
  hart({script: SCRIPT.replace('Umsatz.', 'Umsatz im Jahr 2027.')}, /A2 gilt für 2029, der Text sagt 2027/);
  hart({script: SCRIPT.replace('Das kostet achtzig Euro.', 'Das kostet achtzig Euro.\nDer Zins von vier Prozent gilt pro Monat.')}, /gilt pro Jahr, der Text sagt pro Monat/);
});
test('3 falsche Einheit und falsche Größenordnung', () => {
  hart({script: SCRIPT.replace('achtzig Euro', 'achtzig Prozent')}, /falsche Einheit, A4 nennt 80 €/);
  hart({script: SCRIPT.replace('fünf Millionen', 'fünf Milliarden')}, /falsche Größenordnung.*A2/);
});
test('4 Prozent statt Prozentpunkte', () => hart({script: SCRIPT.replace('Prozentpunkte', 'Prozent')}, /falsche Einheit, A3 nennt 1,5 Prozentpunkte/));
test('5 Umsatz als Gewinn ausgegeben', () => hart({script: SCRIPT.replace('fünf Millionen Euro Umsatz', 'fünf Millionen Euro Gewinn')}, /A2 ist Umsatz, der Text sagt Gewinn/));
test('6 falsche Rundung und falsche Rechnung', () => {
  hart({script: SCRIPT.replace('achtzig Euro', 'rund neunzig Euro')}, /passt nicht zu A4|keine Aussage mit dieser Zahl/);
  hart({quellen: tausche('- Wert: 80 €', '- Wert: 90 €')}, /A4: Rechnung ergibt 80, eingetragen ist 90 €/);
  weich({quellen: tausche('- Zitat: „plus 1,5 Prozentpunkte“', '- Zitat: „plus 1,54 Prozentpunkte“', tausche('- Wert: 1,5 Prozentpunkte', '- Wert: 1,54 Prozentpunkte'))}, /gerundet \(A3: 1,54 Prozentpunkte\)/);
});
test('7 falsches Bundesland', () => hart({script: SCRIPT.replaceAll('Bayern', 'Sachsen')}, /A1 gilt für Bayern, der Text sagt Sachsen/));
test('8 fehlende Modellannahme', () => {
  hart({quellen: tausche('- Annahme: k = 2.000 €; n = 1 Jahr\n', '')}, /„k“ ist kein bekannter Wert/);
  hart({quellen: tausche('zinsen(k, A1, n)', '2500 * A1 / 100')}, /Zahl 2500 steht nur in der Formel/);
  hart({script: SCRIPT.replace('Nimm zweitausend Euro für ein Jahr.', 'Zweitausend Euro liegen ein Jahr.')}, /nicht als Beispiel erkennbar/);
});
test('9 Prognose als Tatsache', () => {
  hart({quellen: tausche('- Gilt: Bayern, 2030', '- Gilt: Bayern, 2035')}, /A1: liegt in der Zukunft/);
  hart({quellen: tausche('### A3 · Tatsache', '### A3 · Prognose').replace('- Zitat: „plus', '- Gilt: 2031\n- Zitat: „plus')}, /A3: Prognose klingt im Skript wie eine Tatsache/);
});
test('10 andere Zahl im Bild als im Skript', () => {
  hart({code: '<Zahl s={s} ab={1} bis={2} text="85 €" unter="Zinsen" />'}, /Bild \(große Zahl\).*passt nicht zu A4/);
  hart({code: '<Zaehler s={s} ab={1} bis={2} ziel={85} />'}, /Bild \(Zaehler\).*passt nicht zu A4/);
  hart({texte: {'caption.txt': 'Das kostet 85 €.'}}, /caption\.txt.*passt nicht zu A4/);
});
test('11 doppelte Quellen-Nummer', () => hart({quellen: tausche('### Q2 ·', '### Q1 ·')}, /Q1 gibt es doppelt/));
test('12 fehlende Fundstelle', () => {
  hart({quellen: tausche('- Quelle: Q1, Tabelle 1', '- Quelle: Q1')}, /A1: Fundstelle fehlt/);
  hart({quellen: tausche('- Quelle: Q1, Tabelle 1\n', '')}, /A1 \(Aktuell\): „Quelle“ fehlt/);
});
test('13 unbestätigte Aussage mit falscher Freigabe', () => {
  hart({quellen: tausche('### A3 · Tatsache · geprüft', '### A3 · Unbestätigt · geprüft')}, /A3: unbestätigte Aussage darf nicht „geprüft“ sein/);
  hart({quellen: tausche('### A3 · Tatsache · geprüft', '### A3 · Unbestätigt · offen')}, /A3 ist unbestätigt/);
  hart({quellen: tausche('### A3 · Tatsache · geprüft', '### A3 · Tatsache · offen')}, /A3 ist noch nicht geprüft/);
  hart({quellen: tausche('### A3 · Tatsache · geprüft', '### A3 · Tatsache · freigegeben')}, /Prüfstatus „freigegeben“ unzulässig/);
});

// ─── Weitere Regeln ───
test('Regel ohne Beleg, Zahl ohne Beleg und Ausnahme mit Grund', () => {
  hart({quellen: tausche('- Skript: Regel\n', '')}, /Die Kernaussage des Skripts hat keinen geprüften Beleg/);
  const mehr = `${SCRIPT}\nDarin stecken neunhundert Euro.\n`;
  hart({script: mehr}, /neunhundert Euro: keine Aussage/);
  weich({script: mehr, quellen: tausche('Beleg: –', 'Beleg: 900 € (Requisite im Bild)')}, /ohne Beleg erlaubt: 900 €/);
  hart({script: mehr, quellen: tausche('Beleg: –', 'Beleg: 900 €')}, /braucht Zahl und Grund/);
});
test('Kernaussage frei gesprochen: Beleg bleibt Pflicht, der Satz wird erfragt', () => {
  const frei = SCRIPT.replace('# Regel:', '# Kernaussage:').replace('\nDer Musterzins in Bayern liegt bei vier Prozent.\n', '\nIn Bayern zahlst du gerade vier Prozent Musterzins.\n');
  const kern = tausche('- Skript: Regel', '- Skript: Kernaussage');
  weich({script: frei, quellen: kern}, /Welcher Satz sagt sie/);
  const mitSatz = lauf({script: frei, quellen: tausche('- Skript: Regel', '- Skript: Kernaussage; In Bayern zahlst du')});
  assert.deepEqual(mitSatz.fehler, []);
  assert.ok(!mitSatz.hinweise.some((h) => /Welcher Satz/.test(h)));
  hart({script: frei, quellen: tausche('- Skript: Regel\n', '')}, /keinen geprüften Beleg/);
  hart({script: frei, quellen: tausche('- Skript: Regel', '- Skript: Kernaussage; Satz den es nicht gibt')}, /steht nicht \(mehr\) im Skript/);
});
test('Gesetzentwurf klingt wie geltendes Recht', () => {
  const g = tausche('## Freigabe', '### A5 · Gesetz · geprüft\nDie Musterpflicht kommt.\n- Quelle: Q1, § 3\n- Gilt: Deutschland, Entwurf\n- Skript: Die Musterpflicht\n\n## Freigabe');
  hart({quellen: g, script: `${SCRIPT}\nDie Musterpflicht gilt für alle.\n`}, /A5: nur ein Entwurf/);
  assert.deepEqual(lauf({quellen: g, script: `${SCRIPT}\nDie Musterpflicht soll für alle kommen.\n`}).fehler, []);
});
test('Sichtprüfung gilt nur für den gesehenen Stand', () => {
  const code = '<Zahl s={s} ab={1} bis={2} text="80 €" unter="Zinsen" />', gesehen = tausche('Sichtprüfung: offen', `Sichtprüfung: 15.06.2030 Test ${pruefsumme(SCRIPT, code)}`);
  hart({code}, /Sichtprüfung fehlt/);
  assert.deepEqual(lauf({code, quellen: gesehen}).fehler, []);
  hart({code: `${code} `, quellen: gesehen}, /älteren Stand/);
  weich({code: `${code}<LinienChart yVon={50} />`, quellen: gesehen.replace(/\[.*\]/, pruefsumme(SCRIPT, `${code}<LinienChart yVon={50} />`))}, /beginnt bei 50 statt null/);
});
test('Sichtprüfung verlangt den fertigen Film und die Zeit jeder Quelle', () => {
  const code = '<svg />', zeiten = (z: string) => QUELLEN.replace(/(### A(?:1|2|3) [^\n]*\n)([\s\S]*?)(?=\n\n|$)/g, `$1$2\n- Im Bild: ${z}`), film = {hash: 'a'.repeat(64), dauer: 30};
  const mit = (q: string, f: object = film) => q.replace('Sichtprüfung: offen', `Sichtprüfung: 15.06.2030 Test ${pruefsumme(SCRIPT, code)} ${filmmarke(f, q)}`), l = (quellen: string, f: object = film) => pruefe({quellen, script: SCRIPT, code, film: f, heute: HEUTE}).fehler.join('\n');
  const gut = mit(zeiten('2,0–5,0 s'));
  assert.equal(l(gut), '');
  assert.match(l(mit(QUELLEN)), /A1: „Im Bild“ fehlt/);
  assert.match(l(gut, {...film, hash: 'b'.repeat(64)}), /anderen Film/, 'neu gerendert');
  assert.match(l(gut.replace('Im Bild: 2,0–5,0 s', 'Im Bild: 3,0–6,0 s')), /anderen Film/, 'Zeit nachträglich geändert');
  assert.match(l(mit(zeiten('2,0–2,5 s'))), /mindestens 1,5/);
  assert.match(l(mit(zeiten('28–40 s'))), /endet nach 30/);
  assert.match(l(mit(zeiten('irgendwann'))), /„Im Bild“ als/);
  assert.match(l(gut, {fehler: 'keine MP4 in export/'}), /keine MP4/);
});
test('Quelle weit weg vom gesprochenen Satz fällt auf', () => {
  const script = '# Kopf\nErster Satz.\nZweiter Satz.\n\nDritter Satz.', zeilen = [{s: 0, e: 2}, {s: 2, e: 4}, {s: 20, e: 22}];
  assert.deepEqual(sprechzeit(script, zeilen, 'Dritter Satz.'), [20, 22]);
  assert.equal(sprechzeit(script, zeilen.slice(1), 'Dritter Satz.'), null, 'Skript und Zeiten passen nicht zusammen');
});
test('Hinweise stoppen nicht: alte Quelle, Eigeninteresse', () => {
  weich({quellen: QUELLEN.replaceAll('- Gelesen: 10.06.2030', '- Gelesen: 01.03.2030')}, /A1: vor \d+ Tagen gelesen/);
  weich({quellen: tausche('- Größe: Umsatz\n', '')}, /A2: nur Unternehmen als Quelle/);
});
test('Alte Produktionen bleiben unberührt, neue ohne Belege nicht', () => {
  const alt = '# Quellen\n\n| Aussage | Beleg |\n|---|---|\n| x | https://a.example |';
  assert.deepEqual(lauf({quellen: alt, alt: true}).fehler, []);
  hart({quellen: alt}, /keinen Abschnitt „## Kernaussagen“/);
  assert.equal(istAlt('reels/2026-12-21_bis_2026-12-27/reel-01_x'), true); assert.equal(istAlt('reels/2026-12-28_bis_2027-01-03/reel-01_x'), false); assert.equal(istAlt('youtube/2027-01-05_x'), false);
  for (const w of readdirSync('reels').filter((x) => /^\d{4}-/.test(x))) for (const r of readdirSync(`reels/${w}`)) if (existsSync(`reels/${w}/${r}/quellen.md`)) assert.equal(istAlt(`reels/${w}/${r}`) || /^## Kernaussagen/m.test(readFileSync(`reels/${w}/${r}/quellen.md`, 'utf8')), true, r);
});
test('Leere Vorlage ist nicht freigabereif', () => assert.ok(pruefe({quellen: VORLAGE, script: SCRIPT}).fehler.length > 0));
test('Die fünf Belegdateien in recherche/ sind formal in Ordnung', () => {
  for (const f of readdirSync('recherche').filter((x) => /^T\d+\.md$/.test(x))) assert.deepEqual(pruefe({quellen: readFileSync(`recherche/${f}`, 'utf8'), karte: true}).fehler, [], f);
});

// ─── Zahlen lesen und rechnen ───
test('Deutsche Schreibweisen ergeben dieselbe Zahl', () => {
  for (const t of ['1.500,50 €', '1500,50 Euro', 'eintausendfünfhundert Euro und fünfzig Cent', 'fünfzehnhundert Euro fünfzig']) assert.deepEqual(findeZahlen(t).map((z: {wert: number; einheit: string}) => [z.wert, z.einheit]), [[1500.5, '€']], t);
  const eins = (t: string) => { const [z] = findeZahlen(t); return [z.wert, z.einheit]; };
  assert.deepEqual(eins('zwei Komma fünf vier Prozent'), [2.54, '%']); assert.deepEqual(eins('zweieinhalb Prozent'), [2.5, '%']); assert.deepEqual(eins('1,5 Mrd. €'), [1.5e9, '€']);
  assert.deepEqual(eins('zwei Millionen dreihunderttausend Euro'), [2.3e6, '€']); assert.deepEqual(eins('zweitausendsechsundzwanzig'), [2026, '']); assert.deepEqual(eins('fünfzig Cent'), [0.5, '€']);
  assert.deepEqual(findeZahlen('nach § 504a am 31.12. um 12:30'), []);
});
test('Grenzen der Erkennung sind bekannt', () => {
  assert.deepEqual(findeZahlen('die Hälfte, das Vierfache, doppelt so viel'), []);
  assert.equal(findeZahlen('−80 €')[0].wert, -80); // seit Phase 07a mit Vorzeichen
});
test('Runden: rund, über, knapp', () => {
  const v = (t: string, w: number) => vergleiche(findeZahlen(t)[0], w);
  assert.equal(v('rund elf Prozent', 10.99), 'gleich'); assert.equal(v('elf Prozent', 10.99), 'gerundet'); assert.equal(v('rund zwölf Prozent', 10.99), null);
  assert.equal(v('über 500 €', 511.62), 'gleich'); assert.equal(v('über 500 €', 490), null); assert.equal(v('fast 50 %', 47.3), null); assert.equal(v('fast 50 %', 48), 'gleich');
});
test('Rechnen: Zinseszins, Veränderung, Prozentpunkte, real; falsche Einheiten fallen auf', () => {
  const w = {k: {v: 10000, e: '€'}, p: {v: 2.5, e: '%'}, q: {v: 4, e: '%'}, n: {v: 30, e: 'Jahre'}, u: {v: 5, e: '€', g: 'Umsatz'}, g: {v: 1, e: '€', g: 'Gewinn'}};
  const r = (f: string) => rechne(f, w).v;
  assert.equal(Math.round(r('zinseszins(k, p, n)') * 100) / 100, 20975.68); assert.equal(Math.round(r('zinsen(k, p, n)')), 7500);
  assert.equal(Math.round(r('veraenderung(p, q)')), 60); assert.deepEqual(rechne('punkte(p, q)', w), {v: 1.5, e: 'Prozentpunkte'}); assert.ok(Math.abs(r('real(q, p)') - 1.4634) < 1e-3);
  for (const f of ['k + p', 'u - g', 'veraenderung(u, g)', 'k / 0', 'k +', 'process', 'constructor(k)', '1.000 * p']) assert.throws(() => rechne(f, w), undefined, f);
});
