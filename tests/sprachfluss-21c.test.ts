import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import {homedir} from 'node:os';
import {spawnSync} from 'node:child_process';
import {test} from 'node:test';
import {gruppenblick, wortgruppen} from '../src/shorts/wortgruppen';
import {einsatz, KLANG, unterSprache} from '../src/v2/ton';

const worte = (t: string) => t.split(' ').map((w, i) => ({w, s: i * 0.35, e: i * 0.35 + 0.33}));
test('Wortgruppen: kein Wort geht verloren, keine Gruppe läuft über ein Satzende, nichts hängt', () => {
  const w = worte('Wenn du angestellt bist, geht von deinem Gehalt jeden Monat Geld an die Rentenversicherung. Gespart wird es dort nicht für dich. Warum?'), g = wortgruppen(w);
  assert.deepEqual(g.flatMap((x) => x.worte), w); for (const x of g) x.worte.slice(0, -1).forEach((y) => assert.ok(!/[.!?]$/.test(y.w)));
  assert.equal(gruppenblick(g).haengend, 0); assert.equal(gruppenblick(g).einzeln, 0); g.slice(1).forEach((x, i) => assert.ok(g[i].e <= x.s + 1e-9));
});
test('Wortgruppen: leerer Text, ein Wort und ein überlanges Wort gehen', () => {
  assert.deepEqual(wortgruppen([]), []); assert.equal(wortgruppen(worte('Ja.')).length, 1); assert.equal(wortgruppen(worte('Donaudampfschifffahrtsgesellschaftskapitän fährt.')).flatMap((x) => x.worte).length, 2);
});
test('Geräusche: unter Sprache leiser, in der Lücke unverändert, zu dichte fallen weg', () => {
  const W = [{s: 1, e: 2}, {s: 5, e: 6}], auf = einsatz('tick', 5.5, 0.4), frei = einsatz('tick', 4, 0.4); assert.ok(KLANG.tick);
  const r = unterSprache([auf, frei], W); assert.equal(r.length, 2); assert.equal(r[0].v, 0.4); assert.ok(r[1].v < 0.2);
  assert.equal(unterSprache([einsatz('tick', 4, 0.2), einsatz('tick', 4.1, 0.4)], W)[0].v, 0.4); assert.deepEqual(unterSprache([], []), []);
});
const py = `${homedir()}/finanzneo-tts/.venv/bin/python`;
test('Sprachschnitt: Pausen bleiben verschieden lang, Gedanken werden sinnvoll verbunden', {skip: existsSync(py) ? false : 'Stimm-Umgebung fehlt auf diesem Rechner'}, () => {
  const r = spawnSync(py, ['-B', '-c', `
import sys; sys.path.insert(0, 'scripts/kanal')
import sprachschnitt as S
for art in S.PAUSEN:
    z = [S.zielpause(d / 100, art) for d in range(5, 90)]
    assert all(b >= a for a, b in zip(z, z[1:])) and all(q <= d / 100 + 1e-9 for q, d in zip(z, range(5, 90)))
assert S.zielpause(.5, 'satz') < S.zielpause(.7, 'satz') < S.zielpause(.9, 'satz')
assert S.grenzpause([.5], 'Aber') < S.grenzpause([.5], 'Die') and S.grenzpause([.5], 'Die', 1.0) == 1.0
assert S.tempofaktor(6.2) == 1 and 1 < S.tempofaktor(5) <= 1.06 and .96 <= S.tempofaktor(8) < 1
w = lambda t, p=0: [(x, 0, 0) for x in t.split()[:-1]] + [(t.split()[-1], 0, p)]
lang = ' '.join(['Haus'] * 30)
assert len(S.sprechbloecke([w(lang), w('Aber ' + lang)])) == 1 and len(S.sprechbloecke([w(lang), w('Die ' + lang)])) == 2
assert len(S.sprechbloecke([w(lang, .8), w('Aber ' + lang)])) == 2 and len(S.sprechbloecke([w(lang)] * 2 + [w('Aber ' + lang)] * 3)) >= 3
assert S.abweichungen(['hundert', 'Euro'], ['einhundert', 'Euro']) == [] and S.abweichungen(['deine'], ['eine']) == [('deine', 'eine')]
`], {encoding: 'utf8'}); assert.equal(r.status, 0, r.stderr);
});

test('Feinabstimmung: Raumklang so leise wie der Raum, Atem weicher, Zahlenreihen mit Abstand', {skip: existsSync(py) ? false : 'Stimmen-Umgebung fehlt'}, () => {
  const r = spawnSync(py, ['-B', '-c', `
import sys, json; sys.path.insert(0, 'scripts/kanal')
import numpy as np, sprachschnitt as S
sr = 24000; z = np.random.default_rng(1); n = lambda s, db: z.standard_normal(int(s * sr)) * 10 ** (db / 20)
ton = lambda s: .14 * np.sin(2 * np.pi * 120 * np.arange(int(s * sr)) / sr)
x = np.concatenate([ton(1), n(.1, -76), n(.2, -44), n(.1, -76), ton(1)]); still = [(1.0, 1.4)]
y, prot = S.atem_leiser(x, still); db = lambda v: 20 * np.log10(np.sqrt(np.mean(v ** 2)))
m = slice(int(1.14 * sr), int(1.26 * sr)); w = lambda t: S.zahlenreihe(t.split())
print(json.dumps(dict(raum=20 * np.log10(S.raumpegel(x, still)), atem=db(x[m]) - db(y[m]), atem_da=db(y[m]), stimme=bool(np.array_equal(x[:sr], y[:sr]) and np.array_equal(x[int(1.4 * sr):], y[int(1.4 * sr):])), n=len(prot),
  reihe=sorted(w('Gezogen wurden vierundzwanzig, fünfundzwanzig, sechsundzwanzig und dreißig, einunddreißig, zweiunddreißig. Auf')), zwei=sorted(w('zwei, drei Leute')), eine=sorted(w('ein Auto, eine Uhr und drei Ringe')), tempo=S.angleich([6.0, 6.1, 6.6, 5.0]))))`], {encoding: 'utf8'});
  assert.equal(r.status, 0, r.stderr); const e = JSON.parse(r.stdout);
  assert.ok(e.raum < -65, `Raum ${e.raum}`); assert.ok(e.atem > 2 && e.atem <= 9.1, `Atem ${e.atem}`); assert.ok(e.atem_da > -60, 'Atem darf nicht verschwinden'); assert.ok(e.stimme, 'Stimme bleibt unberührt'); assert.equal(e.n, 1);
  assert.deepEqual(e.reihe, [2, 3, 4, 6, 7]); assert.deepEqual(e.zwei, []); assert.deepEqual(e.eine, []); assert.equal(e.tempo[0], 1); assert.ok(e.tempo.every((k: number) => k >= .97 && k <= 1.03)); assert.ok(e.tempo[2] < 1 && e.tempo[3] > 1);
});
