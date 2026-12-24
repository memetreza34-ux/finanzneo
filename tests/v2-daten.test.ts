import './hilfe/schrift-attrappe';
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createElement as e} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {achse, bruecke, datum, runde, rundungsprobe, satzwechsel, schreibe, tag, veraenderung, verlauf, zeitachse, zeitreihe} from '../src/v2/daten';
import {auszug, Bildausschnitt, einpassen, huelle, lageKasten, lagePunkt, lesbar, mitlesen, setze, textbreite, Wortlaut, zwischenlage} from '../src/v2/dokument';

const nah = (a: number, b: number, d = 1e-6) => assert.ok(Math.abs(a - b) <= d, `${a} ≠ ${b}`);

test('runden: kaufmännisch, ohne −0, sehr kleine und große Zahlen', () => {
  assert.equal(runde(1.005, 2), 1.01); assert.equal(runde(-2.5), -3); assert.ok(Object.is(runde(-0.04, 1), 0)); assert.equal(runde(1e-9, 2), 0); assert.equal(runde(4432.25, 1), 4432.3); assert.equal(runde(1e21), 1e21); assert.throws(() => runde(NaN));
});
test('schreiben: deutsches Format, echtes Minus, sagt ob gerundet', () => {
  assert.equal(schreibe(-46.027, '%', {stellen: 1}).text, '−46,0\u00A0%'); assert.equal(schreibe(4432.2, 'Mio. €', {stellen: 1}).text, '4.432,2\u00A0Mio. €');
  assert.equal(schreibe(4.04, '%', {stellen: 2}).gerundet, false); assert.equal(schreibe(4.04, '%').gerundet, true); assert.equal(schreibe(-0.01, '', {plus: true}).text, '0');
});
test('Rundungsprobe meldet, wenn gerundete Teile nicht aufgehen', () => {
  assert.deepEqual(rundungsprobe([33.4, 33.4, 33.2]), {einzeln: [33, 33, 33], summe: 100, differenz: -1}); assert.equal(rundungsprobe([50, 50]).differenz, 0);
});
test('Prozent und Prozentpunkte werden nicht verwechselt', () => {
  const s = satzwechsel(3.3, 2.6); nah(s.punkte, -0.7); nah(s.prozent!, -21.2121, 1e-3); assert.equal(s.text, '−0,7\u00A0Prozentpunkte'); assert.equal(satzwechsel(2, 3, 0).text, '+1\u00A0Prozentpunkt'); assert.equal(satzwechsel(0, 2).prozent, null); assert.equal(satzwechsel(-0.5, 2).prozent, null);
  const v = veraenderung(200, 100); assert.deepEqual([v.prozent, v.noetig, v.faktor], [-50, 100, 0.5]); assert.equal(veraenderung(100, 0).noetig, null); assert.equal(veraenderung(100, 0).prozent, -100); assert.equal(veraenderung(100, 100).noetig, 0); assert.equal(veraenderung(100, 130).noetig, 0); assert.throws(() => veraenderung(0, 5)); assert.throws(() => veraenderung(-3, 5));
});
test('Brücke kommt beim echten Ergebnis an oder wirft', () => {
  const b = bruecke(4432.2, [-2995.3, -968.8], 468.1); assert.equal(b.length, 2); nah(b[0].bis, 1436.9, 1e-6); assert.throws(() => bruecke(100, [-30], 60));
});
test('Achse: beginnt bei null, Ausschnitt nur ausdrücklich, Balken im Ausschnitt verboten', () => {
  const a = achse([208, 239.24, 125.5], [1000, 0]); assert.equal(a.von, 0); assert.equal(a.p(0), 1000); assert.equal(a.ausschnitt, false); nah(a.laenge(200) / a.laenge(100), 2);
  for (const m of a.marken) nah(m.p, a.p(m.wert)); const d = a.marken.slice(1).map((m, i) => m.wert - a.marken[i].wert); d.forEach((x) => nah(x, d[0]));
  const b = achse([97.7, 126.6], [600, 0], {ausschnitt: true}); assert.ok(b.von > 0 && b.ausschnitt); assert.throws(() => b.laenge(100), /ab null/); assert.throws(() => achse([5, 9], [0, 1], {von: 4}), /ausschnitt/);
  const n = achse([-21, 399.9], [500, 0]); assert.ok(n.von < 0 && n.marken.some((m) => m.wert === 0)); nah(n.laenge(-21) / n.laenge(21), 1); assert.throws(() => achse([NaN], [0, 1])); assert.throws(() => achse([12], [0, 1], {bis: 10}), /außerhalb/); assert.equal(achse([0], [0, 100]).p(0), 0);
});
test('Zeit: echte Abstände, Schaltjahr länger, ungültige Tage werfen', () => {
  assert.equal(tag('2024-03-01') - tag('2024-02-28'), 2); assert.equal(datum(tag('2026-12-31')), '31. Dezember 2026'); assert.equal(datum(tag('2026-02-03'), 'kurz'), '03.02.2026'); assert.throws(() => tag('2026-02-30')); assert.throws(() => tag('6.10.2026'));
  const z = zeitachse('2023-01-01', '2027-01-01', [0, 1461]), g = z.grenzen('jahr'); assert.deepEqual(g.map((x) => x.name), ['2023', '2024', '2025', '2026', '2027']); assert.deepEqual(g.slice(1).map((x, i) => Math.round(x.x - g[i].x)), [365, 366, 365, 365]); nah(z.tagBei(z.x('2025-06-15')), tag('2025-06-15')); assert.throws(() => zeitachse('2026', '2026', [0, 1]));
  assert.deepEqual(zeitachse('2026-06-08', '2026-12-07', [0, 1]).grenzen('monat').map((x) => x.name.split(' ')[0]), ['Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']);
});
test('Lücken bleiben Lücken: nicht null, nicht verbunden, nicht erfunden', () => {
  const r = zeitreihe([['2020-06-17', 104], ['2020-06-18', 39.9], ['2020-06-19', null], ['2020-06-25', 3.53], ['2020-06-26', 1.28]]); assert.equal(r.stuecke.length, 2); assert.equal(r.tief.wert, 1.28);
  const v = verlauf(r, tag('2020-06-22'), (t) => t, (w) => w); assert.equal(v.linien.length, 1); assert.equal(v.stand!.wert, 39.9); assert.equal(v.inLuecke, true); assert.equal(v.linien[0].length, 2);
  assert.equal(zeitreihe([['2026-01', 1], ['2026-02', 2], ['2026-06', 3]], {luecke: 32}).stuecke.length, 2); assert.throws(() => zeitreihe([['2026-02', 1], ['2026-01', 2]])); assert.throws(() => zeitreihe([['2026-01', 1], ['2026-01', 2]])); assert.throws(() => zeitreihe([['2026-01', NaN]])); assert.throws(() => zeitreihe([['2026-01', null]]));
});
test('Verlauf: die genannte Zahl ist in jedem Zwischenbild ein echter Messwert, die Spitze liegt auf der Strecke', () => {
  const r = zeitreihe([['2026-10-05', 238.9], ['2026-10-06', 239.24], ['2026-10-09', 229.28], ['2026-10-12', 226.32]]), echt = new Set(r.werte);
  for (let t = tag('2026-10-05'); t <= tag('2026-10-13'); t += 0.05) { const v = verlauf(r, t, (x) => x * 10, (w) => 1000 - w); assert.ok(echt.has(v.stand!.wert)); assert.ok(v.stand!.tag <= t + 1e-9); nah(v.spitze![0], Math.min(t, tag('2026-10-12')) * 10, 1e-6); }
  assert.equal(verlauf(r, tag('2026-10-01'), (x) => x, (x) => x).stand, null); assert.equal(r.index('2026-10-05').alle[0].wert, 100); assert.throws(() => r.index('2026-10-07'));
});
test('Verlauf mit raste: Linie, Marker, Datum und Zahl sind derselbe Messpunkt', () => {
  const r = zeitreihe([['2026-10-05', 238.9], ['2026-10-06', 239.24], ['2026-10-09', 229.28]]), sx = (x: number) => x * 10, sy = (w: number) => 1000 - w;
  for (let t = tag('2026-10-05'); t <= tag('2026-10-10'); t += 0.1) { const v = verlauf(r, t, sx, sy, {raste: true}); assert.deepEqual(v.spitze, v.messpunkt); assert.deepEqual(v.messpunkt, [sx(v.stand!.tag), sy(v.stand!.wert)]); }
  const w = verlauf(r, tag('2026-10-07'), sx, sy); assert.notDeepEqual(w.spitze, w.messpunkt); assert.equal(w.stand!.wert, 239.24);
});
test('Index auf 100 behält Datenlücken', () => {
  const i = zeitreihe([['2026-01', 50], ['2026-02', null], ['2026-03', 75]]).index('2026-01'); assert.deepEqual(i.stuecke.map((s) => s.map((m) => Math.round(m.wert))), [[100], [150]]); assert.equal(verlauf(i, tag('2026-02'), (x) => x, (w) => w).inLuecke, true);
});

const AO = '(2) Die Festsetzungsfrist beträgt: 1. ein Jahr für Verbrauchsteuern und Verbrauchsteuervergütungen, 2. vier Jahre für Steuern und Steuervergütungen, die keine Steuern oder Steuervergütungen im Sinne der Nummer 1 sind.';
test('Auszug: nur Wörtliches, in Reihenfolge, Auslassung sichtbar', () => {
  assert.equal(auszug(AO, ['Die Festsetzungsfrist beträgt:', '2. vier Jahre für Steuern']), '[…] Die Festsetzungsfrist beträgt: […] 2. vier Jahre für Steuern […]'); assert.equal(auszug('a b c', ['a b', 'c']), 'a b c');
  assert.throws(() => auszug(AO, ['fünf Jahre für Steuern'])); assert.throws(() => auszug(AO, ['2. vier Jahre', 'ein Jahr']));
});
test('Satz: Zeilen passen, kein Wort geht verloren, Fundstelle über den Umbruch', () => {
  const s = setze(AO, {x: 50, y: 20, breite: 600, g: 30}); assert.equal(s.zeilen.map((z) => z.text).join(' '), AO); for (const z of s.zeilen) { assert.ok(z.b <= 600); assert.equal(AO.slice(z.ab, z.ab + z.text.length), z.text); }
  for (const wort of ['vier Jahre', 'Steuern und Steuervergütungen, die keine Steuern', AO]) { const r = s.finde(wort); nah(r.reduce((a, k) => a + k.b, 0) + (r.length - 1) * textbreite(' ', 30), textbreite(wort, 30), 0.01); for (const k of r) assert.ok(k.x >= 50 && k.x + k.b <= 650.01); }
  assert.throws(() => s.finde('zehn Jahre')); assert.throws(() => s.finde('Steuern'), /mal vor/); assert.equal(s.finde('Steuern', 0).length, 1); assert.throws(() => setze('Verbrauchsteuervergütungen', {breite: 40, g: 30}));
  assert.match(renderToStaticMarkup(e('svg', null, e(Wortlaut, {satz: s}))), /textLength/);
});
test('Mitlesen: gleich schnell, nie rückwärts, am Ende voll', () => {
  const r = [{x: 0, y: 0, b: 300, h: 1}, {x: 0, y: 9, b: 100, h: 1}]; assert.deepEqual(mitlesen(0.75, r), [1, 0]); assert.deepEqual(mitlesen(1, r), [1, 1]); assert.deepEqual(mitlesen(0, r), [0, 0]);
});
test('Heranholen: Ziel exakt, kein Schlingern, unverzerrt', () => {
  const seite = {x: 0, y: 0, b: 1680, h: 800}, stelle = {x: 60, y: 270, b: 1190, h: 50}, a = einpassen(seite, {x: 60, y: 300, b: 960, h: 900}), b = einpassen(stelle, {x: 60, y: 500, b: 960, h: 400}); const r = lageKasten(b, stelle); nah(r.x, 60); nah(r.b, 960); nah(r.y + r.h / 2, 700);
  nah(zwischenlage(a, b, 0).s, a.s); nah(zwischenlage(a, b, 1).x, b.x); const f: [number, number] = [(b.x - a.x) / (a.s - b.s), (b.y - a.y) / (a.s - b.s)], ort = lagePunkt(a, f); for (let k = 0; k <= 1; k += 0.1) { const p = lagePunkt(zwischenlage(a, b, k), f); nah(p[0], ort[0], 1e-6); nah(p[1], ort[1], 1e-6); }
  assert.equal(lesbar(40, a), false); assert.equal(lesbar(50, b), true); assert.deepEqual(huelle([{x: 1, y: 2, b: 3, h: 4}, {x: 0, y: 5, b: 1, h: 5}]), {x: 0, y: 2, b: 4, h: 8}); assert.throws(() => huelle([])); assert.throws(() => einpassen({x: 0, y: 0, b: 0, h: 1}, seite));
  assert.throws(() => renderToStaticMarkup(e(Bildausschnitt, {src: 'x', bild: [100, 100], von: {x: 50, y: 0, b: 60, h: 10}})), /außerhalb/);
});
