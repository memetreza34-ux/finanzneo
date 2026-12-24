import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {einsatz, KLANG, luecke, musikVerlauf, reihe, stille, tonblick} from '../src/v2/ton';
const W = [{s: 1, e: 1.4}, {s: 1.45, e: 2}, {s: 3, e: 3.5}];
/** lauteste Stelle einer 16-Bit-Stereodatei in Sekunden */
const spitze = (n: string) => { const b = readFileSync(`public/kanal/klang/${n}.wav`), a = b.indexOf('data') + 8; let m = 0, wo = 0; for (let i = a; i + 3 < b.length; i += 4) { const v = Math.abs(b.readInt16LE(i)); if (v > m) { m = v; wo = (i - a) / 4; } } return wo / 48000; };
test('Gemessene Spitzen stimmen mit den echten Klangdateien überein', () => { for (const [n, k] of Object.entries(KLANG)) assert.ok(Math.abs(spitze(n) - k.spitze) < 0.004, `${n} ${spitze(n)}`); });
test('Einsatz legt die lauteste Stelle auf den Bildmoment, auch bei anderem Tempo', () => {
  for (const rate of [1, 0.5, 2]) { const e = einsatz('whoosh', 3, 0.2, rate); assert.ok(Math.abs(e.ab + KLANG.whoosh.spitze / rate - 3) < 1e-9); }
  assert.equal(einsatz('whoosh', 0.1, 0.2).ab, 0); assert.equal(einsatz('unbekannt', 2, 0.2).ab, 2);
});
test('Reihe: nie zweimal gleich, immer reproduzierbar, in Grenzen', () => {
  const m = [1, 2, 3, 4, 5, 6], a = reihe('tick', m, 0.2); assert.deepEqual(a, reihe('tick', m, 0.2)); assert.equal(new Set(a.map((x) => x.rate)).size, 6);
  for (const x of a) { assert.ok(Math.abs(x.rate! - 1) <= 0.06); assert.ok(Math.abs(20 * Math.log10(x.v / 0.2)) <= 1.5 + 1e-9); } const s = reihe('tick', m, 0.2, {streuung: 0, steigt: 0.1}); assert.ok(s[5].rate! > s[0].rate!);
});
test('Musik: aus ohne Feld, leise unter Sprache, lauter in der Lücke, weiche Ränder', () => {
  assert.equal(musikVerlauf(1.2, W, []), 0); const f = [{von: 0, bis: 4}]; assert.equal(musikVerlauf(0, W, f), 0); assert.ok(Math.abs(musikVerlauf(1.2, W, f) - 0.045) < 1e-9); assert.ok(musikVerlauf(2.5, W, f) > 0.12); assert.equal(musikVerlauf(5, W, f), 0);
  let vor = 0; for (let s = 0; s <= 4.2; s += 1 / 30) { const v = musikVerlauf(s, W, f); assert.ok(Math.abs(v - vor) < 0.03, `Sprung bei ${s}`); vor = v; }
});
test('Stille: vorher und nachher normal, dazwischen null', () => { assert.equal(stille(1, 2, 3), 1); assert.equal(stille(2, 2, 3), 0); assert.equal(stille(2.5, 2, 3), 0); assert.equal(stille(3.2, 2, 3), 1); assert.ok(stille(1.94, 2, 3) > 0.2 && stille(1.94, 2, 3) < 0.8); });
test('Lücke: nur wo der Klang wirklich zwischen die Wörter passt', () => {
  assert.equal(luecke(2.2, W, 0.3), 2.2); assert.equal(luecke(1.9, W, 0.3), 2); assert.ok(Math.abs(luecke(3.05, W, 0.3)! - 2.7) < 1e-9); assert.equal(luecke(1.42, W, 0.2), null); assert.equal(luecke(3.9, W, 5), 3.9); assert.equal(luecke(0.5, [], 1), 0.5);
  // Vor dem Filmanfang ist kein Platz (Review Phase 15)
  assert.equal(luecke(0, [{s: 0.1, e: 0.5}], 0.3), null); assert.equal(luecke(0.1, [{s: 0.1, e: 0.5}], 0.1), 0); assert.equal(luecke(-0.2, [], 0.3), 0);
});
test('Überblick zählt richtig und kommt mit leerer Liste zurecht', () => {
  const b = tonblick([einsatz('minus', 1.2, 0.2), einsatz('whoosh', 2.5, 0.2), einsatz('whoosh', 3.2, 0.2)], W, 6); assert.equal(b.jeMinute, 30); assert.equal(b.haeufigster!.n, 'whoosh'); assert.equal(b.aufSprache, 2); assert.deepEqual(b.handyLeise, ['minus']);
  assert.deepEqual(tonblick([], W, 0), {jeMinute: 0, haeufigster: null, aufSprache: 0, handyLeise: []});
});
