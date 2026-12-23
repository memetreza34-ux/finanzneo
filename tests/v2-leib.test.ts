import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import './hilfe/schrift-attrappe';
import {Haltung, ausgleich, leib, Leib, schreite, STAND, V2_BAU, armlaenge} from '../src/v2/leib';
import {faellt, reaktion, schwung, stapel, uebergabe} from '../src/v2/spiel';
type P = [number, number];
const d = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]), WO: P = [500, 1000], H = (x: Partial<Haltung> = {}): Haltung => ({...STAND, ...x});
const BAUTEN = [V2_BAU, {...V2_BAU, h: 500, kopf: 0.36, bein: 0.32}, {...V2_BAU, h: 1300, kopf: 0.2, bein: 0.44, bauch: 0.2, schulter: 0.3}];

test('Handfläche trifft das Ziel, egal wie die Hand gedreht ist, und meldet, was fehlt', () => {
  for (const k of BAUTEN) for (const winkel of [undefined, -80, 0, 90, 170]) for (const dreh of [-0.6, 0, 0.6]) { const j = leib(k, WO, H(), dreh, {p: [500 + k.h * 0.12, 1000 - k.h * 0.5], winkel}); assert.ok(j.hand.l.fehlt < 1.5, `h ${k.h} winkel ${winkel} dreh ${dreh}: ${j.hand.l.fehlt.toFixed(2)} px`); }
  assert.ok(leib(V2_BAU, WO, H(), 0, {p: [2000, 500]}).hand.l.fehlt > 500);
});
test('Arme und Beine werden nie länger, auch bei unmöglichen Zielen und weitem Stand', () => {
  for (const k of BAUTEN) for (const hocke of [0, 0.5, 1]) for (const weit of [40, 200, 330]) { const j = leib(k, WO, H({hocke, fL: [-weit * k.h / 900, 0], fR: [weit * k.h / 900, 0], gewicht: 0.9}), 0.5, {p: [3000, -900]}, {p: [500, 990]}); const al = armlaenge(k) / 2;
    for (const a of [j.arm.l, j.arm.r]) { assert.ok(d(a[0], a[1]) < al + 0.1); assert.ok(d(a[1], a[2]) < al + 0.1); }
    const bl = (k.bein * k.h * 0.99 - k.beinD * k.h * 0.5) / 2; for (const b of [j.bein.l, j.bein.r]) assert.ok(d(b[0], b[1]) < bl + 0.1 && d(b[1], b[2]) < bl + 0.1); }
});
test('Beide Füße bleiben am Boden, wenn sich das Gewicht verlagert, und der Schwerpunkt geht mit', () => {
  const x = [-1, -0.5, 0, 0.5, 1].map((gewicht) => leib(V2_BAU, WO, H({gewicht}))), sohle = 1000 - V2_BAU.beinD * V2_BAU.h * 0.5;
  for (const j of x) { assert.ok(Math.abs(j.bein.l[2][1] - sohle) < 1.5); assert.ok(Math.abs(j.bein.r[2][1] - sohle) < 1.5); }
  x.slice(1).forEach((j, i) => assert.ok(j.schwer[0] > x[i].schwer[0]));
});
test('Gegen Zug und Last lehnt sich der Körper auf die andere Seite, mehr Last heißt mehr Neigung', () => {
  const an: P = [760, 600], n = [0, 0.05, 0.1, 0.2].map((zug) => ausgleich(V2_BAU, WO, H(), 0.6, {an, zug})), l = [0.05, 0.12].map((last) => ausgleich(V2_BAU, WO, H(), 0.6, {an, last}));
  assert.ok(Math.abs(n[0].H.neig) < 0.01); n.slice(1).forEach((x, i) => assert.ok(x.H.neig < n[i].H.neig)); assert.ok(ausgleich(V2_BAU, WO, H(), 0.6, {an, zug: -0.1}).H.neig > 1); assert.ok(l[1].H.neig < l[0].H.neig && l[0].H.neig < 0);
  assert.equal(n[1].haelt, true); assert.equal(ausgleich(V2_BAU, WO, H(), 0.6, {an, zug: 2}).haelt, false);
});
test('Beim Gehen rutscht der Standfuß nicht und kein Fuß taucht in den Boden', () => {
  for (const nach of [1, -1] as const) { let vor: Haltung | null = null; for (let weg = 0; weg <= 900; weg += 5) { const x = schreite(weg, 150, STAND, nach); assert.ok(x.fL[1] <= 1e-9 && x.fR[1] <= 1e-9); if (vor) { const fest = (['fL', 'fR'] as const).some((f) => Math.abs(x[f][0] + nach * weg - (vor![f][0] + nach * (weg - 5))) < 1e-6 && x[f][1] === 0); assert.ok(fest || [x.fL[1], x.fR[1]].some((y) => y > -6), `weg ${weg}`); } vor = x; } }
});
test('Reaktion läuft von den Augen zum Arm, alles endet bei 1', () => {
  const erst = (n: 'auge' | 'kopf' | 'rumpf' | 'arm') => { for (let t = 0; t < 2; t += 0.01) if (reaktion(t, 0.5)[n] > 0.5) return t; return 9; };
  assert.ok(erst('auge') < erst('kopf') && erst('kopf') < erst('rumpf') && erst('rumpf') < erst('arm')); const e = reaktion(3, 0.5); assert.deepEqual([e.auge, e.kopf, e.rumpf, e.arm, e.blinzeln], [1, 1, 1, 1, 0]);
});
test('schwung holt aus, schwingt über und springt nie', () => {
  let min = 0, max = 0, v = 0; for (let t = 0; t <= 1.2; t += 1 / 120) { const x = schwung(t, 0.1, 0.8); assert.ok(Math.abs(x - v) < 0.05); v = x; min = Math.min(min, x); max = Math.max(max, x); } assert.ok(min < -0.07 && max > 1.05 && v === 1);
});
test('Übergabe: Es gibt keinen Moment, in dem beide Hände offen sind', () => {
  for (let t = 0; t < 3; t += 1 / 60) { const u = uebergabe(t, {kontakt: 1, los: 1.4}); assert.ok(Math.max(u.nimmt.beug[1], u.gibt.beug[1]) > 0.5, `t ${t}`); if (u.wer === 'nimmt') assert.ok(u.nimmt.beug[1] > 0.5); }
  assert.throws(() => uebergabe(0, {kontakt: 1, los: 1}));
});
test('Fallen: nie unter dem Boden, bleibt liegen, Stapel ohne Lücken', () => {
  for (const prall of [0, 0.2, 0.6]) { for (let t = 0; t < 4; t += 1 / 60) assert.ok(faellt(t, {ab: 0.3, hoehe: 400, prall}).hoch >= -1e-9); assert.equal(faellt(6, {ab: 0.3, hoehe: 400, prall}).liegt, true); }
  const h = [60, 90, 120], s = stapel(h, [0, 0], (i) => 4 - i * 6); s.slice(1).forEach((x, i) => { const v = s[i], r = (v.winkel * Math.PI) / 180; assert.ok(d(x.p, [v.p[0] + Math.sin(r) * h[i], v.p[1] - Math.cos(r) * h[i]]) < 1e-9); });
});
test('Leib zeichnet mit und ohne Arme, auch gespiegelt und mit kurzen Ärmeln, ohne NaN', () => {
  const p = {haut: '#F0BE96', haar: '#7A4122', frisur: 'zopf' as const}, kl = {oben: '#FFB83F', unten: '#2F3E6B'};
  for (const x of [{}, {dreh: -0.7}, {dreh: 0.7, ohneArme: true}, {nur: 'L' as const}, {kl: {...kl, aermel: 'kurz' as const, kragen: '#FFFFFF', saum: 0.6}}, {zL: {p: [500, 300] as P}, H: {hocke: 1, rund: 30, neig: -20}}]) { const s = renderToStaticMarkup(createElement('svg', null, createElement(Leib, {p, kl, wo: WO, ...x}))); assert.ok(s.length > 500 && !/NaN|undefined|Infinity/.test(s), JSON.stringify(x)); }
});
test('Kein Zufall und keine Uhrzeit in Körper und Spiel', () => { for (const f of ['src/v2/leib.tsx', 'src/v2/spiel.ts']) assert.ok(!/Math\.random|Date\.now|new Date/.test(readFileSync(f, 'utf8'))); });
