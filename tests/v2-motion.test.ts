import './hilfe/schrift-attrappe';
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createElement as h, ReactNode} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {auslese, bewege, gruppiere, haufen, hervor, inForm, Menge, punkte, raster, ringe, stelle, zaehle} from '../src/v2/menge';
import {P, seiteFuer, verteile, zufall} from '../src/v2/rechnen';
import {buche, Buchung, cent, euro, posten, Ziffern} from '../src/v2/rechnung';
import {abprall, bandform, Bandschrift, bogen, kabel, pakete, reisse, schleppe, strecke, takt, teileStrom, traege, weich} from '../src/v2/verbindung';
import {flecken, kante, scherben, schnitte, Verblassen, Zerlegt} from '../src/v2/wandel';

const nah = (a: number, b: number, d = 0.01) => assert.ok(Math.abs(a - b) <= d, `${a} statt ${b}`);
const summe = (a: number[]) => a.reduce((x, y) => x + y, 0);
const svg = (kind: ReactNode) => renderToStaticMarkup(h('svg', null, kind));
const heil = (d: string) => assert.doesNotMatch(d, /NaN|Infinity|undefined/);
const minAbstand = (p: P[]) => { let m = Infinity; p.forEach((a, i) => p.slice(i + 1).forEach((b) => { m = Math.min(m, Math.hypot(a[0] - b[0], a[1] - b[1])); })); return m; };

test('Verteilen: Summe stimmt immer, null bleibt null', () => {
  assert.deepEqual(verteile(100, [1, 1, 1]), [34, 33, 33]);
  assert.deepEqual(verteile(0, [1, 2]), [0, 0]); assert.deepEqual(verteile(5, [0, 1, 0]), [0, 5, 0]);
  for (let i = 0; i < 200; i++) { const g = Array.from({length: 1 + (i % 9)}, (_, j) => Math.floor(zufall(`g${i}-${j}`) * 50) + (j ? 0 : 1)), n = Math.floor(zufall(`n${i}`) * 5000), v = verteile(n, g); assert.equal(summe(v), n); v.forEach((x, j) => assert.ok(Math.abs(x - (n * g[j]) / summe(g)) < 1)); }
  assert.throws(() => verteile(10, [-1, 2])); assert.throws(() => verteile(10, [0, 0])); assert.throws(() => verteile(1.5, [1])); assert.throws(() => verteile(-1, [1])); assert.throws(() => verteile(3, [NaN]));
});

test('Zufall ist fest und gleichmäßig', () => {
  assert.equal(zufall('a'), zufall('a')); assert.notEqual(zufall('a'), zufall('b'));
  const w = Array.from({length: 4000}, (_, i) => zufall(`x${i}`)); nah(summe(w) / 4000, 0.5, 0.02); assert.ok(w.every((x) => x >= 0 && x < 1));
  const f = [0, 0, 0, 0]; w.forEach((x) => { f[Math.floor(x * 4)]++; }); f.forEach((x) => nah(x / 4000, 0.25, 0.03));
});

test('Maßstab: Fläche und Volumen wachsen nicht mit der Seite', () => {
  nah(seiteFuer(4, 1, 100), 200); nah(seiteFuer(8, 1, 100, 3), 200); nah(seiteFuer(2, 1, 100, 1), 200); assert.equal(seiteFuer(0, 1, 100), 0); assert.throws(() => seiteFuer(1, 0, 100)); assert.throws(() => seiteFuer(-1, 1, 100));
});

test('Plätze: richtige Anzahl, keine Überlappung, auch bei 0, 1 und vielen', () => {
  const kreis = 'M0 100A100 100 0 1 1 200 100A100 100 0 1 1 0 100Z';
  for (const n of [0, 1, 7, 100, 1000]) {
    for (const p of [raster(n, 10, 30), haufen(n, 30), ringe(n, 4, [100, 400]), inForm(kreis, n)]) { assert.equal(p.length, n); p.forEach((q) => assert.ok(q.every(Number.isFinite))); }
    if (n > 1) { assert.ok(minAbstand(haufen(n, 30)) > 24); assert.ok(minAbstand(raster(n, 10, 30, [0, 0], 1)) > 0.6 * 30 - 0.01); assert.ok(minAbstand(inForm(kreis, n)) > 0); }
    inForm(kreis, n).forEach(([x, y]) => assert.ok(Math.hypot(x - 100, y - 100) <= 101));
  }
  assert.deepEqual(raster(1, 5, 10, [3, 4]), [[3, 4]]); assert.throws(() => raster(3, 0, 10));
});

test('Gruppen: jedes Ding bekommt genau einen Platz seiner Gruppe', () => {
  const g = Array.from({length: 60}, (_, i) => i % 3), start = raster(60, 10, 20), platz = (k: number, n: number) => raster(n, 5, 20, [k * 400, 0]), z = gruppiere(g, platz, start);
  assert.equal(new Set(z.map(String)).size, 60);
  z.forEach((p, i) => assert.ok(Math.abs(p[0] - g[i] * 400) <= 50, `Ding ${i} steht bei der falschen Gruppe`));
  assert.deepEqual(gruppiere([], platz), []); assert.throws(() => gruppiere([0, 0], () => [[0, 0]]));
});

test('Zählen nennt, was in der gewählten Anzahl nicht darstellbar ist', () => {
  const z = zaehle([50, 49.7, 0.3], 100); assert.equal(summe(z.anzahl), 100); assert.deepEqual(z.verloren, [2]); assert.ok(z.abweichung <= 0.01);
  assert.deepEqual(zaehle([50, 49.7, 0.3], 1000).verloren, []); assert.deepEqual(zaehle([0, 1], 4).gruppe, [1, 1, 1, 1]);
});

test('Bewegen: Anfang und Ende exakt, Identität bleibt, gleiche Zeit gleiches Bild', () => {
  const a = stelle(raster(80, 10, 20)), b = stelle(haufen(80, 20, [500, 500]), (i) => (i % 2 ? {o: 0} : {}));
  assert.equal(bewege(a, b, 0), a); assert.equal(bewege(a, b, 1), b); assert.deepEqual(bewege(a, b, 0.37), bewege(a, b, 0.37));
  const m = bewege(a, b, 0.5); assert.equal(m.length, 80); m.forEach((d) => assert.ok(d.o >= 0 && d.o <= 1 && d.p.every(Number.isFinite)));
  let letzt = a; for (let k = 0.02; k <= 1; k += 0.02) { const n = bewege(a, b, k); n.forEach((d, i) => assert.ok(Math.hypot(d.p[0] - letzt[i].p[0], d.p[1] - letzt[i].p[1]) < 60, 'kein Sprung')); letzt = n; }
  assert.throws(() => bewege(a, b.slice(1), 0.5)); assert.deepEqual(bewege([], [], 0.5), []);
  const v = hervor(a, (i) => i === 3, 1); assert.equal(v[3].gr, 1.6); assert.equal(v[4].o, 0.25); assert.equal(hervor(a, () => true, 0), a);
  const s = svg(h(Menge, {z: b, vorn: (i) => i === 2, teil: (i) => h('circle', {id: `d${i}`})})); assert.equal((s.match(/<circle/g) ?? []).length, 40); assert.ok(s.lastIndexOf('<circle id="d2"') > s.lastIndexOf('<circle id="d78"'));
  assert.equal((punkte(b).match(/M/g) ?? []).length, 40);
});

test('Zufallsmodell: ein Durchlauf ist nicht der Erwartungswert, im Mittel stimmt beides überein', () => {
  const a = auslese(1000, 10); assert.equal(a.uebrig[0], 1000); nah(a.erwartet[10], 0.9766, 0.001); assert.ok(a.uebrig.every((x, i) => i === 0 || x <= a.uebrig[i - 1]));
  const m = Array.from({length: 400}, (_, i) => auslese(1000, 5, 0.5, `s${i}`).uebrig[5]); nah(summe(m) / 400, 31.25, 1); assert.ok(new Set(m).size > 10, 'einzelne Durchläufe streuen');
  assert.deepEqual(auslese(5, 3, 1).uebrig, [5, 5, 5, 5]); assert.deepEqual(auslese(5, 2, 0).uebrig, [5, 0, 0]); assert.deepEqual(auslese(0, 2).uebrig, [0, 0, 0]);
});

test('Strecke, Band und Bogen: Enden sitzen, auch bei Nulllänge', () => {
  const p = bogen([0, 0], [300, 200], 0, 90), s = strecke(p); assert.deepEqual(p[0], [0, 0]); nah(p[40][0], 300); nah(s.bei(1).p[1], 200); nah(s.bei(0).winkel, 0, 4); nah(s.bei(1).winkel, 90, 4);
  nah(strecke(s.teil(0.25, 0.75)).laenge, s.laenge / 2, 0.5); assert.deepEqual(s.teil(0.6, 0.4), []);
  for (const q of [p, [[5, 5], [5, 5]] as P[]]) { heil(weich(q)); heil(bandform(q, 20)); heil(JSON.stringify(strecke(q).bei(0.5))); }
  assert.throws(() => strecke([[0, 0]]));
});

test('Kabel behält seine Länge, wird straff und meldet, wenn es zu kurz ist', () => {
  for (const x of [0, 50, 200, 390]) { const k = kabel([0, 0], [x, 30], 400); nah(strecke(k.p).laenge, 400, 1.5); assert.equal(k.zuKurz, 0); assert.ok(k.zug < 1); }
  const k = kabel([0, 0], [500, 0], 400); assert.equal(k.zug, 1); assert.equal(k.zuKurz, 100);
});

test('Trägheit: schwingt nach, kommt zur Ruhe, ist unabhängig von der Bildfolge', () => {
  const bahn = (t: number): P => [t < 1 ? 0 : 200, 0]; assert.equal(traege(bahn, 0.9)[0], 0);
  const x = Array.from({length: 60}, (_, i) => traege(bahn, 1 + i / 30)[0]); assert.ok(Math.max(...x) > 210, 'schwingt über'); nah(traege(bahn, 5)[0], 200, 1);
  assert.ok(Math.max(...Array.from({length: 60}, (_, i) => traege(bahn, 1 + i / 30, {daempf: 1})[0])) < 201); assert.deepEqual(traege(bahn, 1.4), traege(bahn, 1.4));
});

test('Schleppe folgt dem Kopf, behält die Länge und hat keine Lücken', () => {
  const bahn = (t: number): P => [t * 300, Math.sin(t * 4) * 80]; for (const t of [0, 0.5, 2, 3]) { const p = schleppe(bahn, t, 400, [[-600, 0]]); assert.deepEqual(p[0], bahn(t)); nah(strecke(p).laenge, 400, 45); p.slice(1).forEach((q, i) => assert.ok(Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) < 40)); }
  heil(weich(schleppe(() => [5, 5], 1, 100)));
});

test('Pakete und Abprall: nichts geht verloren, nichts dringt durch', () => {
  for (let t = -1; t < 8; t += 0.13) { const p = pakete(t, {anzahl: 12, abstand: 0.3, dauer: 1.1}); assert.equal(p.wartend + p.unterwegs.length + p.angekommen, 12); }
  assert.equal(pakete(99, {anzahl: 12, abstand: 0.3, dauer: 1}).angekommen, 12); assert.equal(pakete(1, {anzahl: 0, abstand: 1, dauer: 1}).unterwegs.length, 0);
  for (let t = 0; t < 6; t += 1 / 30) { const a = abprall(t, {stelle: 0.7}); assert.ok(a.k <= 0.7 && a.k >= 0); assert.ok(a.wucht >= 0 && a.wucht <= 1); } nah(abprall(8, {stelle: 0.7}).k, 0.7);
  takt(-3.3, 5, 0.4).concat(takt(2, 5, -0.4)).forEach((q) => assert.ok(q.k >= 0 && q.k < 1));
});

test('Strom teilt sich: Breiten entsprechen den Werten und liegen lückenlos an der Quelle', () => {
  const s = teileStrom([0, 0], 100, [{p: [500, -200], wert: 60}, {p: [500, 0], wert: 0}, {p: [500, 200], wert: 40}]); assert.deepEqual(s.map((x) => x.breite), [60, 0, 40]); nah(s[0].p[0][1], -20); nah(s[2].p[0][1], 30); nah(s[0].p[0][1] + 30, s[2].p[0][1] - 20);
  assert.throws(() => teileStrom([0, 0], 100, [{p: [1, 1], wert: -5}]));
});

test('Reißen: vorher ganz, danach zwei Enden mit wachsender Lücke', () => {
  const p = bogen([0, 0], [600, 0], 0), luecke = (k: number) => { const [a, b] = reisse(p, 0.5, k); return Math.hypot(a[a.length - 1][0] - b[0][0], a[a.length - 1][1] - b[0][1]); };
  nah(luecke(0), 0, 0.5); nah(luecke(0.0001), 0, 1); assert.ok(luecke(0.5) > 60 && luecke(1) > luecke(0.5)); const [a, b] = reisse(p, 0.5, 1); nah(a[0][0], 0); nah(b[b.length - 1][0], 600);
  assert.ok(svg(h(Bandschrift, {p: [[500, 0], [250, 30], [0, 0]], g: 20, f: '#fff', children: 'Text'})).includes('d="M0 0'), 'nie kopfüber');
});

test('Buchen: kein Cent geht verloren, zu keinem Zeitpunkt', () => {
  const a = {lohn: cent(2847.36), miete: 0, rest: 0}, b: Buchung[] = [{t: 0, dauer: 1.5, von: 'lohn', nach: 'miete', betrag: cent(911.11)}, {t: 1, dauer: 2, von: 'lohn', nach: 'rest', betrag: cent(100.01), stueck: 7}, {t: 2, dauer: 0, von: 'rest', nach: 'miete', betrag: 0}];
  for (const weg of [0, 0.5, 1]) for (let t = -0.5; t < 5; t += 1 / 30) { const s = buche(a, b, t, {weg}); assert.equal(summe(Object.values(s.konten)) + s.unterwegs, cent(2847.36)); Object.values(s.konten).forEach((v) => assert.ok(Number.isInteger(v) && v >= 0)); assert.ok(s.unterwegs >= 0); }
  assert.deepEqual(buche(a, b, 9).konten, {lohn: cent(1836.24), miete: cent(911.11), rest: cent(100.01)}); assert.equal(buche(a, b, -1).unterwegs, 0);
  for (const weg of [0.3, 0.5, 1]) for (let t = 0.01; t < 2; t += 0.037) { const s = buche({x: 1000, y: 0}, [{t: 0, dauer: 2, von: 'x', nach: 'y', betrag: 1000, stueck: 10}], t, {weg}); assert.equal(s.laufend[0].wo.length * 100, s.unterwegs, 'gezeichnete Stücke = Geld unterwegs'); }
  const zuviel = [{t: 0, dauer: 1, von: 'miete', nach: 'rest', betrag: 5}]; assert.throws(() => buche(a, zuviel, 1), /fällt/); assert.equal(buche(a, zuviel, 1, {minus: ['miete']}).konten.miete, -5);
  assert.throws(() => buche(a, [{...zuviel[0], betrag: 1.5}], 1)); assert.throws(() => buche(a, [{...zuviel[0], betrag: -5}], 1)); assert.throws(() => buche(a, [{...zuviel[0], nach: 'x'}], 1), /„x“/);
});

test('Posten: Summe gehört immer zu den Zeilen, die fertig dastehen', () => {
  const l = [{text: 'a', ct: 1000, ab: 0}, {text: 'b', ct: -300, ab: 1, bis: 3}, {text: 'c', ct: 50, ab: 2}];
  for (let t = -0.2; t < 5; t += 0.05) { const p = posten(l, t); assert.equal(p.summe, summe(p.zeilen.filter((z) => z.gebucht).map((z) => z.ct))); }
  assert.equal(posten(l, 2.9).summe, 750); assert.equal(posten(l, 3).summe, 1050); assert.equal(posten(l, 3).vorher, 750); nah(posten(l, 3.2).seit, 0.2); assert.equal(posten(l, 5).zeilen.length, 2); assert.equal(posten([], 1).summe, 0); assert.equal(posten(l, -1).seit, Infinity);
});

test('Geldschreibweise und Zählwerk zeigen am Anfang und Ende den exakten Wert', () => {
  assert.equal(euro(cent(1234.5)), '1.234,50\u00A0€'); assert.equal(euro(-5000), '−50\u00A0€'); assert.equal(euro(0), '0\u00A0€'); assert.equal(euro(700, {plus: true, zeichen: false}), '+7'); assert.equal(cent(0.29), 29); assert.equal(cent(1.1 + 2.2), 330);
  const lies = (k: number) => (svg(h(Ziffern, {x: 0, y: 0, g: 50, alt: '98 €', neu: '1.204 €', k})).match(/<text[^>]*>([^<]*)/g) ?? []).map((x) => x.replace(/<[^>]*>/, '')).join('');
  assert.equal(lies(0), '98 €'); assert.equal(lies(1), '1.204 €'); assert.ok(lies(0.5).length > 7);
});

test('Wandernde Kante und Flecken: am Anfang nichts, am Ende alles bedeckt', () => {
  const K = {x: 10, y: 20, b: 300, h: 500}, drin = (d: string, [x, y]: P) => d.split('Z').filter(Boolean).some((t) => { const p = t.slice(1).split('L').map((q) => q.split(' ').map(Number)); let z = false; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; if ((a[1] > y) !== (b[1] > y) && x < a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0])) z = !z; }); return z; });
  const ort = Array.from({length: 100}, (_, i): P => [10 + ((i % 10) + 0.5) * 30, 20 + (Math.floor(i / 10) + 0.5) * 50]), anteil = (d: string) => ort.filter((p) => drin(d, p)).length;
  for (const f of [kante(K), kante(K, {winkel: 90, rau: 30}), kante(K, {winkel: 215, rau: 20, glatt: true}), flecken(K), flecken(K, {n: 1}), flecken(K, {ab: [[10, 20]]})]) { heil(f(0.5)); assert.equal(anteil(f(0)), 0); assert.equal(anteil(f(1)), 100); let l = 0; for (let k = 0; k <= 1; k += 0.1) { const n = anteil(f(k)); assert.ok(n >= l - 6); l = n; } }
  nah(anteil(kante(K)(0.5)), 50, 10);
});

test('Zerlegen: Stücke ergeben zusammen genau das Ganze', () => {
  const K = {x: 0, y: 0, b: 400, h: 300}; for (const n of [1, 2, 7, 40, 80]) { const s = scherben(K, n); assert.equal(s.length, n); nah(summe(s.map((q) => q.flaeche)), 120000, 1); }
  const t = schnitte(K, [50, 30, 0, 20]); assert.deepEqual(t.map((q) => Math.round(q.flaeche)), [60000, 36000, 24000]); nah(schnitte(K, [1, 1], true)[1].mitte[1], 225);
  const zeig = (dx: number) => svg(h(Zerlegt, {teile: t, lage: () => ({dx}), children: h('rect')})); assert.equal((zeig(0).match(/<rect/g) ?? []).length, 1); assert.equal((zeig(5).match(/<rect/g) ?? []).length, 3);
  assert.doesNotMatch(svg(h(Verblassen, {k: 0, children: h('rect')})), /filter/);
  for (const zu of ['grau', 'flaeche', 'umriss'] as const) assert.match(svg(h(Verblassen, {k: 0.5, zu, children: h('rect')})), /filter/);
});
