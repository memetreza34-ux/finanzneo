import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';

const REGELN = readFileSync('docs/FINANZNEO-SKRIPT-UND-STIMME.md', 'utf8');
const pruefe = (skript: string) => {
  const d = mkdtempSync(join(tmpdir(), 'skript-'));
  try { const p = join(d, 's.txt'); writeFileSync(p, skript); const r = spawnSync('python3', ['scripts/kanal/skript_pruefen.py', p], {encoding: 'utf8'}); return {code: r.status, aus: r.stdout + r.stderr}; } finally { rmSync(d, {recursive: true, force: true}); }
};
const KOPF = '# Thema: Widerrufsrecht\n# Regel: Online gekaufte Ware kannst du vierzehn Tage lang widerrufen, ab dem Tag der Ankunft.\n# Faden: Reicht es, ein Online-Geschenk zurückzuschicken? Nein, du musst dem Shop den Widerruf ausdrücklich erklären.\n';
const REST = `Beim Widerrufsrecht gilt eine klare Regel: Online gekaufte Ware kannst du vierzehn Tage lang widerrufen, ab dem Tag der Ankunft.
Lena hat ihrem Bruder einen Pulli bestellt, und am zehnten Dezember klingelt der Paketbote.

Der Pulli ist zu klein, also klebt sie das Paket wieder zu und bringt es zur Post.
Aber ein Paket ohne Erklärung zählt nach dem Gesetz nicht.

Deshalb muss jeder Onlineshop einen Knopf haben, auf dem Vertrag widerrufen steht.
Ein Klick, und Lena hat ihren Widerruf schwarz auf weiß.

Danach muss der Shop ihr das Geld zurückzahlen, sobald der Pulli wieder bei ihm ist.
Das Widerrufsrecht hilft also nur, wenn man es auch ausspricht.`;

// Die Hook-Tabelle im Regelwerk empfiehlt genau diese Sätze. Der Prüfer darf seine eigenen Vorbilder nicht sperren.
const hooks = REGELN.slice(REGELN.indexOf('**Hooks der Woche, alt und neu:**')).split('\n').filter((z) => /^\| [A-ZÄÖÜ][^|]+\|[^|]+\|[^|]+\|$/.test(z) && !z.startsWith('| Short')).map((z) => z.split('|')[3].trim()).slice(0, 7);

test('alle im Regelwerk empfohlenen Hooks sind ohne MUSS-Fehler möglich', () => {
  assert.equal(hooks.length, 7);
  for (const h of hooks) { const r = pruefe(`${KOPF}\n${h}\n\n${REST}\n`); assert.equal(r.code, 0, `${h}\n${r.aus}`); }
});

test('klare Fehler stoppen weiterhin', () => {
  const gut = `${KOPF}\n${hooks[5]}\n\n${REST}\n`;
  assert.equal(pruefe(gut).code, 0);
  assert.equal(pruefe(gut.replace(/# Regel:.*\n/, '')).code, 1, 'Kernaussage fehlt');
  assert.equal(pruefe(gut.replace(/# Faden:.*\n/, '')).code, 1, 'Faden fehlt');
  assert.equal(pruefe(gut.replace(/# Thema:.*\n/, '')).code, 1, 'Thema fehlt');
  assert.equal(pruefe(`${gut}\nWusstest du das schon?`).code, 1, 'Floskel');
  assert.equal(pruefe(`${KOPF}\n${hooks[5]}\n`).code, 1, 'zu kurz');
  assert.equal(pruefe(`${gut}\n${'und noch ein Wort '.repeat(8)}.`).code, 1, 'Satz zu lang');
});

test('Kernaussage muss im Kopf stehen, aber nicht wortgleich gesprochen werden', () => {
  const frei = `${KOPF.replace('# Regel:', '# Kernaussage:')}\n${hooks[5]}\n\n${REST.replace('gilt eine klare Regel: Online gekaufte Ware kannst du vierzehn Tage lang widerrufen, ab dem Tag der Ankunft.', 'hast du ab der Lieferung zwei Wochen, um es dir anders zu überlegen.')}\n`;
  const r = pruefe(frei);
  assert.equal(r.code, 0, r.aus);
  assert.match(r.aus, /⚠ Kommt die Kernaussage an.*nicht gesagt/, 'fehlende Wörter bleiben als Hinweis sichtbar');
});

test('Dramaturgie wird nicht vorgeschrieben: keine Frage, kein Spiegelschluss, kein Wendewort nötig', () => {
  const r = pruefe(`${KOPF}\n${hooks[5]}\n\n${REST}\n`);
  assert.doesNotMatch(r.aus, /mindestens eine Frage|Schluss greift|mindestens 3 Wendungen|Zahl oder eine Frage/);
});

test('Fachwort ist ein Hinweis, keine Sperre', () => {
  const r = pruefe(`${KOPF}\n${hooks[5]}\n\n${REST}\nDie Rendite, also was übrig bleibt, ändert sich dadurch nicht.\n`);
  assert.equal(r.code, 0, r.aus);
  assert.match(r.aus, /⚠ Fachwort sofort.*rendite/);
});

test('Wochenvergleich zeigt ähnliche Einstiege, ohne sie abzulehnen', () => {
  const d = mkdtempSync(join(tmpdir(), 'woche-'));
  try {
    const texte = ['Du stehst am Automaten. Er will Geld.', 'Du öffnest einen Brief. Er ist alt.', 'Du gibst eine Flasche ab. Sie bringt acht Cent.', 'Dein Paket fehlt. Der Bote sagt nein.'];
    const pfade = texte.map((t, i) => { const p = join(d, `${i}.txt`); writeFileSync(p, `# Kernaussage: Beispiel ${i}\n\n${t}\nDanach geht es ganz anders weiter ${i}.\n`); return p; });
    const r = spawnSync('python3', ['scripts/kanal/skript_woche.py', ...pfade], {encoding: 'utf8'});
    assert.match(r.stdout, /EINSTIEGE \(nur Hinweise/);
    assert.match(r.stdout, /gleicher Blick: 4 von 4/);
    assert.equal(r.status, 0, r.stdout + r.stderr);
  } finally { rmSync(d, {recursive: true, force: true}); }
});
