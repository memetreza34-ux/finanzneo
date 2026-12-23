import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {ablesen, anteile, fahrt, flaecheAus, fuellhoehe, fuss, gelenk, P, quader, schraeg, skala, ton, umriss, verwandle, vonOben, wertBei, zentral} from '../src/v2/rechnen';

const nah = (a: number, b: number, d = 0.01) => assert.ok(Math.abs(a - b) <= d, `${a} statt ${b}`);
const DREIECK = 'M0 100L50 0L100 100Z', QUADRAT = 'M0 0H100V100H0Z';

test('Füllstand rechnet mit Fläche, nicht mit Höhe', () => {
  nah(fuellhoehe(QUADRAT, 0.79), 21, 0.6);
  nah(fuellhoehe(DREIECK, 0.5), 100 / Math.SQRT2, 0.8); // unten breit: halbe Fläche liegt unter der halben Höhe
  nah(fuellhoehe(DREIECK, 0.5, 'hoehe'), 50);
  assert.equal(fuellhoehe(DREIECK, 0), 100); assert.equal(fuellhoehe(DREIECK, 1), 0);
  assert.throws(() => fuellhoehe(`${QUADRAT} M200 0H300V100H200Z`, 0.5));
});

test('Teile bleiben maßstäblich und dürfen das Ganze nicht übersteigen', () => {
  const t = anteile([31, 29, 7, 3, 30], 800); nah(t[0].laenge, 248); nah(t[4].bis, 800);
  nah(anteile([64], 500, 100)[0].laenge, 320);
  assert.throws(() => anteile([64, 40], 500, 100)); assert.throws(() => anteile([-1, 2], 10));
});

test('Figur, Messlinie, Kurven und Zahl lesen denselben Monatswert ab (Fehler aus 09D)', () => {
  const Z = JSON.parse(readFileSync('sandbox/design-09d/zinsen.json', 'utf8')) as {kredit: number[]; einlage: number[]};
  const r = (a: number[]) => a.map((v, i): P => [2003 + (i + 0.5) / 12, v]), o = r(Z.kredit), u = r(Z.einlage), sx = skala([2003, 2027], [0, 1920]), sy = skala([0, 6], [900, 100]);
  for (const jahr of [2003, 2009.31, 2020.96, 2022.5, 2026.34, 2030]) {
    const a = ablesen(o, u, jahr, sx, sy), i = o.findIndex((p) => p[0] === a.x);
    assert.ok(i >= 0, 'nur echte Datenpunkte'); assert.equal(a.oben, Z.kredit[i]); assert.equal(a.unten, Z.einlage[i]);
    assert.equal(a.bild.x, sx(a.x)); assert.equal(a.bild.oben, sy(Z.kredit[i])); nah(Number(a.text.replace(',', '.')), Z.kredit[i] - Z.einlage[i], 0.0501);
  }
  assert.equal(ablesen(o, u, 2099, sx, sy).text, '3,7');
  assert.throws(() => ablesen(o, u.slice(1), 2010, sx, sy));
  assert.equal(wertBei([[0, 1], [1, 3]], 0.25), 1.5); assert.equal(wertBei([[0, 1], [1, 3]], 0.25, true), 1);
  assert.match(flaecheAus(o, u, sx, sy), /^M.*Z$/);
});

test('Gelenke: Glieder behalten ihre Länge, auch wenn das Ziel zu weit weg ist', () => {
  for (const ziel of [[60, 80], [500, 0], [1, 1]] as P[]) for (const s of [1, -1] as const) { const {g, e} = gelenk([0, 0], ziel, 70, 60, s); nah(Math.hypot(...g), 70); nah(Math.hypot(e[0] - g[0], e[1] - g[1]), 60); }
  assert.deepEqual(gelenk([0, 0], [60, 80], 70, 60).e.map(Math.round), [60, 80]);
});

test('Gang: Der Standfuß rutscht nicht, und immer steht mindestens ein Fuß', () => {
  let geprueft = 0;
  for (let w = 0; w < 400; w += 3) {
    const a = fuss(w, 90), b = fuss(w, 90, 0.5), n = fuss(w + 1, 90); assert.ok(a.steht || b.steht);
    if (a.steht && n.steht && n.x < a.x) { nah(w + a.x, w + 1 + n.x); geprueft++; }
  }
  assert.ok(geprueft > 40);
});

test('Verwandlung beginnt und endet exakt bei den Originalen', () => {
  const f = verwandle(DREIECK, QUADRAT); assert.equal(f(0), DREIECK); assert.equal(f(1), QUADRAT);
  const xs = umriss(f(0.5), 100).map((p) => p[0]); assert.ok(Math.min(...xs) > -5 && Math.max(...xs) < 105);
});

test('Perspektive: Ferne wird kleiner, sichtbare Seiten hängen vom Standpunkt ab', () => {
  const v = zentral([500, 500], 1000); assert.deepEqual(v(100, 100, 0), [100, 100, 1]); assert.equal(v(100, 100, 1000)[2], 0.5);
  const seiten = (q: ReturnType<typeof quader>) => q.map((x) => x.seite).sort().join();
  assert.equal(seiten(quader(v, [600, 600, 0], [100, 100, 100])), 'links,oben,vorn');
  assert.equal(seiten(quader(v, [200, 200, 0], [600, 600, 300], true)), 'hinten,links,oben,rechts,unten');
  assert.ok(quader(schraeg([0, 0]), [0, 0, 0], [10, 10, 10]).some((x) => x.seite === 'oben'));
  assert.deepEqual(vonOben([5, 5])(1, 99, 2), [6, 3, 1]);
  assert.equal(seiten(quader(vonOben([0, 0]), [0, 0, 0], [10, 10, 10])), 'oben');
});

test('Kamera fährt in jedem Format genau auf die Station, ferne Ebenen langsamer', () => {
  const st = [{t: 0, x: 0, y: 0, z: 1}, {t: 2, x: 400, y: 100, z: 2}];
  assert.equal(fahrt(9, st, [960, 540]), 'translate(960 540) rotate(0) scale(2) translate(-400 -100)');
  assert.equal(fahrt(9, st, [540, 960], {tiefe: 0.5}), 'translate(540 960) rotate(0) scale(1.5) translate(-200 -50)');
});

test('Farbton: heller und dunkler, falsche Eingaben fallen auf', () => {
  assert.equal(ton('#808080', 0), '#808080'); assert.ok(parseInt(ton('#808080', -0.4).slice(1, 3), 16) < 128); assert.throws(() => ton('red', 0.2));
});
