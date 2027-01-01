import './hilfe/schrift-attrappe';
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createElement as e} from 'react';
import {renderToStaticMarkup as m} from 'react-dom/server';
import {Kopf, LEISE, blickAuf, gedaempft, type Person} from '../src/v2/gesicht';
import {ERWACHSEN, HALTUNGEN, Leib, STAND, STATUR, leib, lebt} from '../src/v2/leib';

const P: Person = {haut: '#B87A4B', haar: '#2A1A12', frisur: 'scheitel', alter: 0.5};
const svg = (...k: React.ReactNode[]) => m(e('svg', null, ...k));
const KL = {oben: '#335577', unten: '#223344'};

test('erwachsene Zeichnung: jede Statur, Haltung und Miene ergibt gültige Bilder', () => {
  for (const [s, k] of Object.entries(STATUR)) for (const H of Object.values(HALTUNGEN)) for (const dreh of [-0.6, 0, 0.6]) {
    const b = svg(e(Leib, {k, wo: [500, 1000], p: {...P, fein: true}, kl: {...KL, jacke: '#445566', krawatte: '#AA3333'}, H, dreh})); assert.doesNotMatch(b, /NaN|Infinity|undefined/, s);
    const j = leib(k, [500, 1000], {...STAND, ...H}, dreh); assert.ok(j.oben > 1000 - k.h * 1.06 && j.oben < 1000 - k.h * 0.75, `${s}: Größe stimmt nicht`);
  }
  for (const frisur of ['scheitel', 'wellen', 'rasiert', 'kurz', 'bob', 'dutt'] as const) for (const x of Object.values(LEISE)) assert.doesNotMatch(svg(e(Kopf, {p: {...P, frisur, fein: true}, m: x})), /NaN|undefined/);
});
test('fein ist ein Schalter: ohne ihn kommt nichts von der neuen Zeichnung ins Bild', () => {
  const a = svg(e(Leib, {wo: [500, 1000], p: P, kl: KL})), b = svg(e(Leib, {wo: [500, 1000], p: {...P, fein: false}, kl: KL})), c = svg(e(Leib, {wo: [500, 1000], p: {...P, fein: true}, kl: KL})); assert.equal(a, b); assert.notEqual(a, c); assert.ok(c.length > a.length);
});
test('hängende Arme: erwachsene Ellbogen stehen nicht ab', () => {
  for (const [s, k] of Object.entries(STATUR)) { const j = leib(k, [500, 1000], STAND); for (const q of [j.arm.l, j.arm.r]) { const [a, g, z] = q, l = Math.hypot(z[0] - a[0], z[1] - a[1]), d = Math.abs((z[0] - a[0]) * (a[1] - g[1]) - (a[0] - g[0]) * (z[1] - a[1])) / l; assert.ok(d < k.h * 0.045, `${s}: Ellbogen ${d.toFixed(0)} px neben der Linie`); } }
  assert.ok(ERWACHSEN.kopf < 0.25);
});
test('lebt: gleiche Zeit gleiches Bild, kein Sprung, zwei Menschen blinzeln verschieden', () => {
  const o = (t: number, n = 'Anna') => lebt(STAND, LEISE.aufmerksam, t, n); assert.deepEqual(o(3.2), o(3.2));
  for (let t = 0; t < 20; t += 1 / 30) { const a = o(t).H, b = o(t + 1 / 30).H; for (const x of ['neig', 'kopf', 'gewicht', 'rund'] as const) assert.ok(Math.abs(a[x] - b[x]) < 0.6, `${x} springt bei ${t.toFixed(2)} s`); }
  const zu = (n: string) => Array.from({length: 600}, (_, i) => JSON.stringify(o(i / 30, n).m)).join(); assert.notEqual(zu('Anna'), zu('Ben'));
});
test('Blick geht zum Ziel, gedämpfte Miene liegt zwischen Ruhe und voll', () => {
  const r = blickAuf([0, 0], [500, 100], 200), l = blickAuf([0, 0], [-500, 100], 200); assert.ok(r.blick[0] > 0 && l.blick[0] < 0 && r.blick[1] > 0);
  assert.deepEqual(gedaempft(LEISE.zweifelt, 0), gedaempft(LEISE.freundlich, 0));
});
