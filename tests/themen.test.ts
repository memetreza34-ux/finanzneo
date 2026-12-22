import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
// @ts-expect-error reines JS-Modul ohne Typen
import {aehnliche, belegDatei, formfehler, imRegister, lesen} from '../scripts/kanal/themen.mjs';

const zeile = (id: string, status: string, format = 'Short') => `| ${id} | Titel ${id} | Frage? | Sicht | Bild | ${format} | mittel | Gesetz | ${status} |`;
const datei = (ideen: string[], karten = '') => `# Register

## Register

| Nr. | Datum | Format | Titel | Kategorie | Typ | Status | Ordner |
|---|---|---|---|---|---|---|---|
| 1 | 2026-01-01 | Reel | Geld abheben: Warum kostet das? | Banken | Neu | fertig | reels/w/reel-09_geld-abheben |

### Einordnung nach Themenwelten

| Welt | Nummern |
|---|---|
| 3 Bank | 1 |

## Ideenvorrat

### 3 Bank

| ID | Arbeitstitel | Frage | Perspektive | Bild | Format | Aufwand | Quellen | Status |
|---|---|---|---|---|---|---|---|---|
${ideen.join('\n')}

## Vorrecherche: Favoriten

${karten}
`;

test('Das echte Themen-Register ist formal in Ordnung und vollständig einsortiert', () => {
  const text = readFileSync('THEMEN-REGISTER.md', 'utf8'), d = lesen(text);
  assert.deepEqual(formfehler(text, belegDatei), []);
  assert.equal(d.welten.length, 6);
  const nummern = d.welten.flatMap((w: {nummern: number[]}) => w.nummern);
  assert.equal(new Set(nummern).size, nummern.length, 'eine Nummer steht in zwei Themenwelten');
  for (const n of nummern) assert.ok(d.register.some((r: {nr: number}) => r.nr === n), `Nr. ${n} fehlt im Register`);
});

test('Nur die Registertabelle zählt als Registerzeile, nicht Vorrat oder Karte', () => {
  const text = datei([zeile('T01', 'Idee')], '### T01 pfand-flasche\nreels/w/reel-01_pfand-flasche');
  assert.equal(imRegister(text, 'geld-abheben'), true);
  assert.equal(imRegister(text, 'pfand-flasche'), false);
  assert.equal(imRegister(text, 'abheben'), false);
});

test('Formfehler werden gefunden', () => {
  const hat = (text: string, muster: RegExp) => assert.ok(formfehler(text).some((f: string) => muster.test(f)), `${muster} fehlt in ${JSON.stringify(formfehler(text))}`);
  assert.deepEqual(formfehler(datei([zeile('T01', 'Idee')])), []);
  hat(datei([zeile('T01', 'Idee'), zeile('T01', 'Idee')]), /T01 ist doppelt/);
  hat(datei([zeile('T01', 'super')]), /Status/);
  hat(datei([zeile('T01', 'Idee', 'Podcast')]), /Format/);
  hat(datei([zeile('T01', 'in Produktion (Nr. 9)')]), /Nr\. 9 fehlt/);
  hat(datei([zeile('T01', 'vorrecherchiert')], '### T01 Karte\nhttps://a.de/x und noch einmal https://a.de/x'), /zwei Links/);
  hat(datei([zeile('T01', 'Idee')], '### T07 Karte'), /T07 hat keine Zeile/);
  assert.deepEqual(formfehler(datei([zeile('T01', 'vorrecherchiert')], '### T01 Karte\n[a](https://a.de/x) [b](https://b.de/y)')), []);
});

test('Ähnliche Titel: getrennt oder zusammengeschrieben, Füllwörter zählen nicht', () => {
  const text = datei([zeile('T01', 'Idee')]);
  assert.equal(aehnliche('Geldabheben am Automaten', text)[0]?.wo, 'Register Nr. 1');
  assert.deepEqual(aehnliche('Warum kostet das Geld?', text), []);
});
