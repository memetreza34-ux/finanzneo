import assert from 'node:assert/strict';
import test from 'node:test';
// @ts-expect-error -- plain ESM module without types
import {pruefeDramaturgieV4, pruefeYouTubeQualitaet, schaetzeHaltezeiten, sprechTempo} from '../scripts/lib/youtube-quality.mjs';
// @ts-expect-error -- plain ESM module without types
import {pruefeFoliePlan, folieCues, folieText} from '../scripts/lib/youtube-folie.mjs';

const V4 = 'finanzneo-youtube-quality-v4';
const woerter = (n: number) => Array.from({length: n}, () => 'wort').join(' ');

const skript = [
  'Lena hat zwanzigtausend Euro', woerter(20),
  'Kapitel eins die Zinsen', woerter(10), 'Lena bekommt fünfhundert Euro Zinsen', woerter(20), 'Merke dir zuerst das hier', woerter(4),
  'Kapitel zwei die Steuer', woerter(10), 'Davon gehen hundertdreißig Euro weg', woerter(6), 'Das ist mehr als eine Monatsmiete', woerter(14), 'Merke dir auch das hier', woerter(4),
  'Was das für dich heißt', woerter(6), 'Wenn du Student bist', woerter(8), 'Wenn du schon Rentner bist', woerter(8), 'Am Ende behält Lena alles', woerter(6),
].join(' ');

type V = Record<string, unknown>;
const karte = (id: string, chapter: string, startCue: string, nummer: number, text: string): V => ({id, type: 'folie', chapter, startCue, folie: {kapitel: {nummer, text, cue: startCue}}});
const bild = (id: string, chapter: string, startCue: string, ref: string | null = null): V => ({
  id, type: 'image', chapter, startCue, imageSequence: {mode: ref ? 'continuation' : 'independent', referenceVisualId: ref},
});
const visuals: V[] = [
  bild('visual-01', 'Hook', 'Lena hat zwanzigtausend'),
  karte('visual-02', 'K1', 'Kapitel eins die Zinsen', 1, 'Die Zinsen'),
  bild('visual-03', 'K1', 'Lena bekommt fünfhundert', 'visual-01'),
  karte('visual-04', 'K2', 'Kapitel zwei die Steuer', 2, 'Die Steuer'),
  bild('visual-05', 'K2', 'Davon gehen hundertdreißig', 'visual-03'),
  karte('visual-06', 'Für dich', 'Was das für dich', 3, 'Was das für dich heißt'),
];
const dramaturgie = {
  kurzWeil: 'Test',
  kapitelFazit: {K1: 'Merke dir zuerst', K2: 'Merke dir auch'},
  rechenbeispiel: {was: 'Lenas Zinsen', schritte: ['fünfhundert Euro Zinsen', 'hundertdreißig Euro weg', 'behält Lena alles'], ueberraschung: 'mehr als eine Monatsmiete'},
  leitbild: 1,
  fuerDich: {kapitel: 'Für dich', faelle: ['Wenn du Student', 'Wenn du schon Rentner']},
};

const pruefe = (patch: {visuals?: V[]; dramaturgie?: Record<string, unknown>; text?: string} = {}) => {
  const vs = patch.visuals ?? visuals;
  const text = patch.text ?? skript;
  const {woerter: w, ergebnis} = schaetzeHaltezeiten(text, vs, 160);
  return pruefeDramaturgieV4({index: {qualityRules: V4, visuals: vs, dramaturgie: patch.dramaturgie ?? dramaturgie}, scriptText: text, ergebnis, woerter: w}) as string[];
};
const hat = (fehler: string[], anfang: string) => fehler.some((f) => f.includes(anfang));

test('V4: vollständige Dramaturgie besteht', () => {
  assert.deepEqual(pruefe(), []);
});

test('V4: Länge unter 1.600 Wörtern nur mit Begründung', () => {
  const {kurzWeil: _, ...ohne} = dramaturgie;
  assert.ok(hat(pruefe({dramaturgie: ohne}), 'Mehr Substanz einplanen'));
});

test('V4: keine Abo-Bitte und kein gesprochener Hinweis vor dem Ende des ersten Inhaltskapitels', () => {
  const abo = skript.replace('Lena hat zwanzigtausend Euro', 'Lena hat zwanzigtausend Euro abonnier den Kanal');
  assert.ok(hat(pruefe({text: abo}), 'Abo-Bitte („abonnier“)'));
  const hinweis = skript.replace('Merke dir zuerst das hier', 'Merke dir zuerst das hier das ist keine Anlageberatung');
  assert.ok(hat(pruefe({text: hinweis}), 'Gesprochener Hinweis'));
  // Am Ende sind beide erlaubt; „Abo“ als Thema (Abo-Falle) ist keine Bitte.
  assert.deepEqual(pruefe({text: `${skript} das ist keine Anlageberatung abonnier FinanzNeo`}), []);
  assert.deepEqual(pruefe({text: skript.replace('Lena hat zwanzigtausend Euro', 'Lena hat zwanzigtausend Euro und ein Abo')}), []);
});

test('V4: jedes Kapitel nach dem Hook beginnt mit einer Kapitelkarte', () => {
  const ohneKarte = visuals.map((v) => (v.id === 'visual-04' ? {...v, folie: {begriff: {text: 'Steuer', cue: 'Steuer'}, icon: 'muenze'}} : v));
  assert.ok(hat(pruefe({visuals: ohneKarte}), 'Kapitel „K2“ beginnt ohne Kapitelkarte'));
});

test('V4: Zwischenfazit in der zweiten Hälfte jedes Kapitels außer Hook und letztem', () => {
  assert.ok(hat(pruefe({dramaturgie: {...dramaturgie, kapitelFazit: {K1: 'Merke dir zuerst'}}}), 'Kapitel „K2“: Zwischenfazit fehlt'));
  assert.ok(hat(pruefe({dramaturgie: {...dramaturgie, kapitelFazit: {K1: 'Lena bekommt fünfhundert', K2: 'Merke dir auch'}}}), 'steht in der ersten Hälfte'));
  assert.ok(hat(pruefe({dramaturgie: {...dramaturgie, kapitelFazit: {K1: 'Merke dir auch', K2: 'Merke dir auch'}}}), 'Kapitel „K1“: Zwischenfazit „Merke dir auch“ steht nicht in diesem Kapitel'));
});

test('V4: Rechenbeispiel läuft durch mindestens 2 Inhaltskapitel und hat eine Überraschung', () => {
  const r = dramaturgie.rechenbeispiel;
  assert.ok(hat(pruefe({dramaturgie: {...dramaturgie, rechenbeispiel: {...r, schritte: ['fünfhundert Euro Zinsen', 'Merke dir zuerst', 'Lena bekommt fünfhundert']}}}), 'nicht (in Reihenfolge)'));
  assert.ok(hat(pruefe({dramaturgie: {...dramaturgie, rechenbeispiel: {...r, schritte: ['Lena bekommt', 'fünfhundert Euro', 'Merke dir zuerst']}}}), 'nur durch 1 Inhaltskapitel'));
  assert.ok(hat(pruefe({dramaturgie: {...dramaturgie, rechenbeispiel: {...r, ueberraschung: ''}}}), 'ueberraschung fehlt'));
  assert.ok(hat(pruefe({dramaturgie: {...dramaturgie, rechenbeispiel: null}}), 'rechenbeispielWeil'));
  assert.deepEqual(pruefe({dramaturgie: {...dramaturgie, rechenbeispiel: null, rechenbeispielWeil: 'Betrugsmasche ohne Rechnung'}}), []);
});

test('V4: Leitbild kommt als Fortsetzung in mindestens 3 Kapiteln wieder', () => {
  const kurz = visuals.map((v) => (v.id === 'visual-05' ? {...v, imageSequence: {mode: 'independent', referenceVisualId: null}} : v));
  assert.ok(hat(pruefe({visuals: kurz}), 'Leitbild visual-01 kommt nur in 2 Kapitel(n) vor'));
  assert.ok(hat(pruefe({dramaturgie: {...dramaturgie, leitbild: 2}}), 'ist kein Bild-Visual'));
  assert.deepEqual(pruefe({dramaturgie: {...dramaturgie, leitbild: null, leitbildWeil: 'Thema ohne Alltagsszene'}}), []);
});

test('V4: „Was das für dich heißt“ ist das letzte Kapitel mit mindestens 2 Fällen', () => {
  assert.ok(hat(pruefe({dramaturgie: {...dramaturgie, fuerDich: {kapitel: 'K2', faelle: dramaturgie.fuerDich.faelle}}}), 'muss das letzte Kapitel sein'));
  assert.ok(hat(pruefe({dramaturgie: {...dramaturgie, fuerDich: {kapitel: 'Für dich', faelle: ['Wenn du Student']}}}), 'mindestens 2 Fälle'));
  assert.ok(hat(pruefe({dramaturgie: {...dramaturgie, fuerDich: {kapitel: 'Für dich', faelle: ['Wenn du Student', 'Merke dir auch']}}}), 'Fall „Merke dir auch“ steht nicht im letzten Kapitel'));
});

test('V4: schätzt mit 160 Wörtern/Min, ältere Regeln mit 142, und schließt V3 ein', () => {
  assert.equal(sprechTempo(V4), 160);
  assert.equal(sprechTempo('finanzneo-youtube-quality-v3'), 142);
  const index = {qualityRules: V4, thumbnail: {}, imageWorld: {}, story: {protagonist: 'Lena', reason: 'x'}, visuals, dramaturgie};
  const fehler = pruefeYouTubeQualitaet({index, scriptText: skript, prompts: '', bildprompt: () => ''}).fehler as string[];
  assert.ok(hat(fehler, 'Beleg-Szene(n)'), 'V3-Belegpflicht gilt auch in V4');
  assert.equal(hat(fehler, 'Zwischenfazit'), false);
  // V3-Projekte bekommen keine Dramaturgie-Fehler.
  const v3 = pruefeYouTubeQualitaet({index: {...index, qualityRules: 'finanzneo-youtube-quality-v3', dramaturgie: undefined}, scriptText: skript, prompts: '', bildprompt: () => ''}).fehler as string[];
  assert.equal(hat(v3, 'Kapitelkarte') || hat(v3, 'dramaturgie.'), false);
});

test('Kapitelkarte: Folienform kapitel {nummer, text, cue}', () => {
  const ok = {id: 'visual-02', folie: {kapitel: {nummer: 1, text: 'Die Zinsen', cue: 'Kapitel eins'}}};
  assert.deepEqual(pruefeFoliePlan(ok), []);
  assert.deepEqual(folieCues(ok.folie), ['Kapitel eins']);
  assert.equal(folieText(ok.folie), 'Die Zinsen');
  assert.ok(pruefeFoliePlan({id: 'x', folie: {kapitel: {nummer: 0, text: 'Die Zinsen', cue: 'a'}}}).some((f: string) => f.includes('nummer')));
  assert.ok(pruefeFoliePlan({id: 'x', folie: {kapitel: {nummer: 1, text: 'Ein viel zu langer Kapiteltitel, der nicht mehr passt', cue: 'a'}}}).some((f: string) => f.includes('Zeichen')));
});
