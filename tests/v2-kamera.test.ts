import './hilfe/schrift-attrappe';
import assert from 'node:assert/strict';
import test from 'node:test';
import {anschluss, aufBild, Blick, blickAuf, blickfahrt, blickZwischen, durchfahrt, ebene, einstellung, folge, innen, leseruhe, sichtfeld} from '../src/v2/kamera';
import type {P} from '../src/v2/rechnen';

const M: P = [540, 960], nah = (a: number, b: number, e = 1e-6) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b}`);
test('Zoom hält einen Bildpunkt fest und wächst gleichmäßig', () => {
  const a: Blick = {x: 0, y: 0, z: 1}, b: Blick = {x: 300, y: 120, z: 4}, F: P = [400, 160]; // Fixpunkt: (F − a)·1 = (F − b)·4
  for (let k = 0; k <= 1; k += 0.1) { const p = aufBild(blickZwischen(a, b, k), M, F); nah(p[0], M[0] + 400, 1e-6); nah(p[1], M[1] + 160, 1e-6); }
  nah(blickZwischen(a, b, 0.5).z, 2); nah(blickZwischen(a, {x: 100, y: 0, z: 1}, 0.25).x, 25); assert.throws(() => blickZwischen(a, {...b, z: 0}, 0.5));
});
test('Fahrt: hält, fährt durch, schießt nicht über das Ziel', () => {
  const st = [{t: 0, halt: 1, x: 0, y: 0, z: 1}, {t: 2, x: 100, y: 0, z: 2, durch: true}, {t: 3, x: 300, y: 0, z: 2, halt: 1}, {t: 5, x: 300, y: 50, z: 1}], v = (t: number) => (blickfahrt(t + 0.01, st).x - blickfahrt(t - 0.01, st).x) / 0.02;
  assert.equal(blickfahrt(0.9, st).x, 0); nah(blickfahrt(2, st).x, 100); assert.ok(v(2) > 50); nah(blickfahrt(3.7, st).x, 300); nah(blickfahrt(9, st).y, 50);
  let alt = -1; for (let t = 0; t <= 5; t += 0.02) { const x = blickfahrt(t, st).x; assert.ok(x >= alt - 1e-9 && x <= 300 + 1e-9); alt = x; }
  assert.throws(() => blickfahrt(0, [{t: 0, halt: 3, x: 0, y: 0, z: 1}, {t: 2, x: 0, y: 0, z: 1}]));
});
test('Sichtfeld und blickAuf gehören zusammen', () => {
  const s = sichtfeld({x: 100, y: 200, z: 2}, M, [1080, 1920]); assert.deepEqual([s.x, s.y, s.b, s.h].map(Math.round), [-170, -280, 540, 960]);
  const was = {x: 10, y: 20, b: 200, h: 50}, b = blickAuf(was, {x: 100, y: 300, b: 800, h: 900}, M), p = aufBild(b, M, [10, 20]); nah(p[0], 100); nah(b.z, 4); assert.equal(innen(was, sichtfeld(b, M, [1080, 1920])), true);
  const d = sichtfeld({x: 0, y: 0, z: 1, dreh: 90}, [500, 500], [1000, 1000]); nah(d.b, 1000, 1e-6);
});
test('Ebenen: Hauptebene wie sicht, Nahes schneller, Durchfahrt endet hinter der Kamera', () => {
  const lies = (b: Blick, ab: number, p: P): P => { const e = ebene(b, ab, M)!, [x, y] = /translate\(([-\d.]+) ([-\d.]+)\)/.exec(e.t)!.slice(1).map(Number); return [x + p[0] * e.s, y + p[1] * e.s]; };
  const b: Blick = {x: 640, y: 960, z: 1.6}, h = lies(b, 0, [700, 1000]), s = aufBild(b, M, [700, 1000]); nah(h[0], s[0], 0.05); nah(h[1], s[1], 0.05);
  for (const ab of [-0.5, 0, 2]) { const p = lies({x: 540, y: 960, z: 1}, ab, [123, 456]); nah(p[0], 123, 0.02); nah(p[1], 456, 0.02); }
  const v = [-0.5, 0, 3].map((ab) => Math.abs(lies({x: 560, y: 960, z: 1}, ab, [540, 960])[0] - 540)); assert.ok(v[0] > v[1] && v[1] > v[2]);
  assert.equal(durchfahrt(-0.5), 2); assert.equal(ebene({...b, z: 2}, -0.5, M), null); assert.ok(ebene({...b, z: 1.9}, -0.5, M)!.s > 15); assert.throws(() => durchfahrt(1)); assert.throws(() => ebene(b, -1, M));
});
test('Folgen: ruhiger als das Ding, auf gerader Strecke genau davor', () => {
  const p = folge((t) => [100 * t, 0], 2, {vor: 0.5}); nah(p[0], 250); const z = (t: number): P => [Math.sin(t * 40) * 50, 0]; let m = 0; for (let t = 0; t < 2; t += 0.05) m = Math.max(m, Math.abs(folge(z, t)[0])); assert.ok(m < 10);
});
test('Harte Schnitte und Match Cut', () => {
  assert.deepEqual([0, 1.99, 2, 4.5].map((t) => einstellung(t, [0, 2, 4], 6).nr), [0, 0, 1, 2]); nah(einstellung(3, [0, 2, 4], 6).k, 0.5); assert.throws(() => einstellung(0, [0, 3, 2], 6));
  const alt = {x: 700, y: 400, b: 60, h: 60}, neu = {x: 1000, y: 900, b: 300, h: 300}, b = anschluss(alt, neu, M); nah(b.fehler, 0);
  const p = aufBild(b, M, [1000, 900]), q = aufBild(b, M, [1300, 1200]); nah(p[0], 700); nah(q[1], 460); assert.ok(anschluss(alt, {...neu, h: 200}, M).fehler > 0.1);
});
test('Leseruhe zählt nur ruhige, große, ganz sichtbare Schrift', () => {
  const st = [{t: 0, x: 540, y: 960, z: 1}, {t: 1, halt: 2, x: 540, y: 960, z: 2}, {t: 4, x: 540, y: 960, z: 1}], text = {x: 440, y: 900, b: 200, h: 30}, feld = {x: 0, y: 0, b: 1080, h: 1920}, b = (t: number) => blickfahrt(t, st);
  const r = leseruhe(b, M, text, feld, {von: 0, bis: 4, hoehe: 24}); assert.ok(r.sekunden > 2 && r.sekunden < 2.9, String(r.sekunden)); assert.equal(leseruhe(b, M, text, feld, {von: 0, bis: 4, hoehe: 10}).sekunden, 0);
});
test('Leseruhe rechnet mit allen vier Ecken, auch gedreht', () => {
  const text = {x: 40, y: 40, b: 20, h: 10}, fest = (dreh: number) => () => ({x: 0, y: 0, z: 1, dreh}), o = {von: 0, bis: 1, hoehe: 40}, feld = {x: 0, y: 0, b: 100, h: 100};
  assert.equal(leseruhe(fest(180), [50, 50], text, feld, o).sekunden, 0); // echte Ecke bei x = −10, früher als sichtbar gezählt
  assert.equal(leseruhe(fest(180), [50, 50], text, {x: -20, y: -20, b: 140, h: 140}, o).sekunden, 1); assert.equal(leseruhe(fest(90), [50, 50], text, feld, o).sekunden, 0);
  const lang = {x: 0, y: 0, b: 400, h: 30}, dreht = (t: number) => ({x: 0, y: 0, z: 1, dreh: t * 20}), weit = {x: -900, y: -900, b: 1800, h: 1800}; // linke obere Ecke steht still, das Textende schwingt mit etwa 140 px/s
  const r = leseruhe(dreht, [0, 0], lang, weit, o); assert.equal(r.sekunden, 0); assert.ok(Math.abs(r.schnellste - (Math.hypot(400, 30) * 20 * Math.PI) / 180) < 1, String(r.schnellste));
});
