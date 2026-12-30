import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import ts from 'typescript';
// @ts-expect-error reines JS-Modul ohne Typen
import {geruest, pruefeWelt, ORTE, ZEITEN} from '../scripts/kanal/geruest.mjs';

const abschnitte = [[{nr: 0, text: 'Dein Paket liegt beim Nachbarn.'}], [{nr: 1, text: 'Dann haftet der Shop. */ x'}, {nr: 2, text: 'Und zwar voll.'}]];
const baue = (ort: string, zeit?: string): string => geruest({slug: 'test-short', abschnitte, shorts: '../../../src/shorts', ort, zeit});

test('Gerüst bringt keinen Einheitslook mit', () => {
  for (const code of [baue('kueche', 'abend'), baue('eigen')]) {
    const jsx = code.slice(code.indexOf('export const Short'));
    assert.doesNotMatch(jsx, /Muenze|art="stadt"|<Zahl\b|<Klang\b|<Auf\b/);
    assert.match(jsx, /PLATZHALTER Sichtbare Veränderung/);
    assert.equal((jsx.match(/<Szene\b/g) ?? []).length, 2);
  }
  assert.match(baue('kueche', 'abend'), /<Welt s=\{s\} ort="kueche" zeit="abend"/);
  assert.doesNotMatch(baue('eigen'), /<Welt\b/);
});

test('Gerüst ist gültiges TSX', () => {
  for (const code of [baue('park', 'tag'), baue('eigen')]) {
    const r = ts.transpileModule(code, {reportDiagnostics: true, fileName: 'Short.tsx', compilerOptions: {jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022}});
    assert.deepEqual((r.diagnostics ?? []).map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')), []);
  }
});

test('Ort und Tageszeit müssen bewusst gewählt werden', () => {
  assert.match(pruefeWelt(undefined, undefined), /--ort/);
  assert.match(pruefeWelt('kueche', undefined), /--zeit/);
  assert.equal(pruefeWelt('eigen', undefined), null);
  assert.throws(() => baue('mond', 'tag'));
});

test('Orte und Zeiten im Gerüst stimmen mit der Welt-Komponente überein', () => {
  // Als Text gelesen, weil welt.tsx Browser-Schriften lädt.
  const welt = readFileSync('src/shorts/welt.tsx', 'utf8');
  const liste = (name: string) => [...(new RegExp(`export const ${name}[^=]*= \\[([^\\]]+)\\]`).exec(welt)?.[1] ?? '').matchAll(/'(\w+)'/g)].map((m) => m[1]);
  assert.deepEqual(ORTE, liste('ORTE'));
  assert.deepEqual(ZEITEN, liste('ZEITEN'));
});

test('Erste Szene steht ab Bild 0, spätere starten auf ihrem Satz', () => {
  // Szene blendet erst ab + 0,05 s ein. Mit ab = 0 wäre das erste Bild jedes Shorts leer.
  const code = baue('park', 'tag');
  assert.match(code, /s0: -1,/);
  assert.match(code, /s1: t\(1\) - 0\.2,/);
});

test('Freies Gerüst gibt nichts am Aussehen vor und ist gültiges TSX', () => {
  const code = baue('frei'), jsx = code.slice(code.indexOf('export const Short'));
  assert.equal(pruefeWelt('frei', undefined), null);
  assert.doesNotMatch(code, /<(?:Welt|Grund|Linie|Titel|Zeichen|Szene|Beleg|Zahl|LinienChart|Klang|Mensch|Figur)\b|FARBE|BODEN|FIGUREN|figuren'|welt'/);
  for (const n of ['Quelle', 'Untertitel', 'Tonspur']) assert.match(jsx, new RegExp(`<${n}\\b`));
  assert.match(jsx, /beleg="PLATZHALTER"/);
  const r = ts.transpileModule(code, {reportDiagnostics: true, fileName: 'Short.tsx', compilerOptions: {jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022}});
  assert.deepEqual((r.diagnostics ?? []).map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')), []);
});

test('Unfertiges Gerüst fällt in der Prüfung durch, beide Arten', async () => {
  // @ts-expect-error reines JS-Modul ohne Typen
  const {pruefeSzene} = await import('../scripts/kanal/szenen.mjs');
  for (const code of [baue('frei'), baue('kueche', 'abend')]) assert.match(pruefeSzene({code, quellen: ''}).fehler.join('\n'), /PLATZHALTER/);
});

test('Cover im Gerüst: Text liegt im Instagram-Ausschnitt, keine vorgegebene Linie', () => {
  const cover = baue('eigen').split('export const Cover')[1];
  assert.ok(Number(/top: (\d+)/.exec(cover)?.[1]) > 240);
  assert.doesNotMatch(cover, /<path/);
});
