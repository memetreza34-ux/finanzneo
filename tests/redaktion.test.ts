import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdirSync, mkdtempSync, readFileSync, writeFileSync, existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
// @ts-expect-error reines JavaScript-Modul ohne Typen
import {fachlesen, istLang, lies, probelesen, pruefe, saetze, schreibe, textfrei, textstand, FRAGEN} from '../scripts/kanal/redaktion.mjs';

const TEXT = `# Thema: Kredit
# Faden: Woher kommt das Geld? Es entsteht neu.

Woher kommt eigentlich das Geld für deinen Kredit? || Von den Sparern jedenfalls nicht.
Die Bank schreibt es dir gut.

Es entsteht in diesem Moment neu.
`;
const fuelle = (md: string, antwort = 'Es entsteht in diesem Moment neu.') => {
  let i = 0, t = md;
  for (const [k, f] of Object.entries(FRAGEN as Record<string, string>)) t = t.replace(`- ${f} → …`, () => `- ${f} → ${k === 'antwort' ? antwort : `Eintrag ${k}`}`);
  return t.replace(/\| … \| … \|/g, () => `| neu ${++i} | weil ${i} |`);
};
const frei = (md: string, text = TEXT) => md.replace('Textfreigabe: offen', `Textfreigabe: Testperson, 2026-12-31 [${textstand(text)}]`);

test('ohne Redaktion, ohne Einträge und ohne Freigabe bleibt es gesperrt', () => {
  assert.match(pruefe(TEXT, '').fehler[0], /noch nicht gegengelesen/);
  const leer = pruefe(TEXT, schreibe(TEXT)).fehler.join('\n');
  assert.match(leer, /Satz ohne Eintrag: 1, 2, 3, 4/);
  assert.match(leer, /Frage offen/);
  assert.deepEqual(pruefe(TEXT, fuelle(schreibe(TEXT))).fehler, ['Textfreigabe offen: Arman den Text zum Lesen schicken und auf sein Ja warten']);
  assert.deepEqual(pruefe(TEXT, frei(fuelle(schreibe(TEXT)))).fehler, []);
});

test('eine Textänderung hebt die Freigabe auf, unveränderte Sätze behalten ihren Eintrag', () => {
  const fertig = frei(fuelle(schreibe(TEXT))), neu = TEXT.replace('Die Bank schreibt es dir gut.', 'Die Bank schreibt es einfach auf dein Konto.');
  assert.match(pruefe(neu, fertig).fehler.join('\n'), /seit der Redaktion geändert/);
  const md = schreibe(neu, {alt: fertig}), r = lies(md);
  assert.equal(r.freigabe, 'offen');
  assert.match(pruefe(neu, md).fehler.join('\n'), /Satz ohne Eintrag: 3$/m);
  // Eine alte Freigabe hilft auch dann nicht, wenn jemand nur den Textstand nachzieht
  assert.match(pruefe(neu, fertig.replace(textstand(TEXT), textstand(neu))).fehler.join('\n'), /Textfreigabe offen/);
});

test('Kopfzeilen, Pausen und Umbrüche ändern den Textstand nicht', () => {
  assert.equal(textstand(TEXT), textstand(TEXT.replace(' || ', '\n').replace('# Thema: Kredit', '# Thema: Kredit / Geld')));
  assert.equal(saetze(TEXT).length, 4);
});

test('die Antwort muss wirklich im Text stehen', () => {
  const md = frei(fuelle(schreibe(TEXT), 'Das Geld kommt von der Zentralbank.'));
  assert.match(pruefe(TEXT, md).fehler.join('\n'), /steht so nicht im Text/);
});

test('abgehakte und als schwach markierte Sätze zählen nicht als gelesen', () => {
  const gleich = frei(fuelle(schreibe(TEXT)).replace(/\| neu \d \| weil \d \|/g, '| erklärt es | passt |'));
  assert.match(pruefe(TEXT, gleich).fehler.join('\n'), /abgehakt, nicht gelesen/);
  const umbau = frei(fuelle(schreibe(TEXT)).replace('| neu 2 |', '| streichen |'));
  assert.match(pruefe(TEXT, umbau).fehler.join('\n'), /gestrichen oder umgebaut.*: 2/);
});

test('Langvideo: ein Eintrag je Abschnitt statt je Satz', () => {
  assert.match(pruefe(TEXT, schreibe(TEXT, {lang: true}), {lang: true}).fehler.join('\n'), /Abschnitt ohne Eintrag: 1, 2$/m);
});

test('Probelesen verrät weder Titel noch Faden', () => {
  const t = probelesen(TEXT);
  assert.doesNotMatch(t, /Faden|# Thema/);
  assert.ok(t.indexOf('TEIL 1') < t.indexOf('Woher kommt eigentlich') && t.indexOf('Es entsteht in diesem Moment') > t.indexOf('TEIL 2'));
});

test('Kommando: prüfen schreibt nichts, Freigabe braucht Namen und fertige Redaktion', () => {
  const o = mkdtempSync(join(tmpdir(), 'redaktion-')), S = join(o, '_stimme/1-script'), R = join(S, 'redaktion.md');
  mkdirSync(S, {recursive: true}); writeFileSync(join(S, 'script.txt'), TEXT);
  const los = (...a: string[]) => spawnSync('node', ['scripts/kanal/redaktion.mjs', o, ...a], {encoding: 'utf8'});
  assert.equal(los('--pruefen').status, 1); assert.equal(existsSync(R), false);
  assert.equal(los().status, 1); assert.equal(existsSync(R), true);
  assert.match(los('--freigabe', 'Testperson').stderr, /Erst die Redaktion abschließen/);
  writeFileSync(R, fuelle(readFileSync(R, 'utf8')));
  assert.match(los('--freigabe').stderr, /Name fehlt/);
  assert.equal(los('--freigabe', 'Testperson').status, 0);
  assert.equal(los('--pruefen').status, 0);
});

const projekt = (name: string, innen = '_stimme/1-script') => {
  const o = join(mkdtempSync(join(tmpdir(), 'tor-')), name); mkdirSync(join(o, innen), {recursive: true}); writeFileSync(join(o, innen, 'script.txt'), TEXT); return o;
};
const py = (code: string) => spawnSync('python3', ['-c', `import sys; sys.path.insert(0, 'scripts/kanal'); import sprechfreigabe as T; from pathlib import Path\n${code}`], {encoding: 'utf8'});

test('das Tor vor der Stimme sperrt bei jedem Ordnernamen, auch im älteren Aufbau', () => {
  for (const [name, innen] of [['reel-01_kredit', '_stimme/1-script'], ['2027-01-04_kredit', '_stimme/1-script'], ['Reel 1 neu', '_stimme/1-script'], ['entwurf', '_stimme/1-script'], ['altes-langvideo', '1-script']]) {
    const r = spawnSync('python3', ['scripts/kanal/sprechfreigabe.py', projekt(name, innen)], {encoding: 'utf8'});
    assert.equal(r.status, 1, name); assert.match(r.stderr, /spricht nicht.*Redaktion und Textfreigabe/, name);
  }
});

test('das Tor öffnet sich nur, wenn alle Prüfungen bestehen', () => {
  const o = projekt('entwurf'), lauf = (rot: string) => py(`class R: pass
def run(b, **k):
    r = R(); r.returncode = int(any(${JSON.stringify(rot)} in x for x in b)); return r
T.subprocess.run = run; print('frei', T.freigabe(${JSON.stringify(o)}))`);
  assert.match(lauf('gibt-es-nicht').stdout, /frei None/);
  for (const [x, wo] of [['skript_pruefen', 'Skript'], ['fakten.mjs', 'Fakten'], ['redaktion.mjs', 'Redaktion']]) { const r = lauf(x); assert.equal(r.status, 1); assert.match(r.stderr, new RegExp(`Offen: ${wo}`)); }
});

test('ein technischer Test landet nie in einer Produktion', () => {
  const ziel = mkdtempSync(join(tmpdir(), 'test-')), o = projekt('reel-01_kredit'), r = py(`T.TEST = Path(${JSON.stringify(ziel)}); print(T.freigabe(${JSON.stringify(o)}, True))`);
  assert.equal(r.status, 0, r.stderr); assert.match(r.stdout, /TECHNISCHER TEST/); assert.equal(existsSync(join(ziel, 'reel-01_kredit')), true);
  assert.match(readFileSync('scripts/kanal/sprechfreigabe.py', 'utf8'), /TEST = REPO \/ 'out\/technischer-test'/);
});

test('alle Stimmwege gehen durch dasselbe Tor, die alten Umgehungen gibt es nicht mehr', () => {
  for (const f of ['scripts/kanal/stimme.py', 'scripts/youtube-stimme.py']) {
    const t = readFileSync(f, 'utf8'); assert.match(t, /freigabe\((?:ordner\.parent|projekt), a(?:rgs)?\.technischer_test\)/, f); assert.ok(t.indexOf('technischer_test)') < t.indexOf('load_model('), f); assert.doesNotMatch(t, /ohne.fakten/, f);
  }
  for (const x of ['--trotzdem', '--ohne-fakten']) { const r = spawnSync('node', ['scripts/kanal/short.mjs', 'stimme', 'erbe', x], {encoding: 'utf8'}); assert.equal(r.status, 1); assert.match(r.stderr, /gibt es nicht mehr/); }
});

test('Short oder Langvideo entscheidet der nächste Ordner, nicht irgendeiner im Pfad', () => {
  assert.equal(istLang('/platte/youtube/repo/reels/woche/reel-01_x'), false);
  assert.equal(istLang('/platte/reels/repo/youtube/2027-01-01_x'), true);
});

test('die Schlussprüfung merkt, wenn der Text nie freigegeben oder danach geändert wurde', () => {
  const o = projekt('reel-01_kredit'), S = join(o, '_stimme/1-script');
  assert.match(textfrei(o), /Redaktion nicht abgeschlossen/);
  writeFileSync(join(S, 'redaktion.md'), frei(fuelle(schreibe(TEXT)))); assert.equal(textfrei(o), '');
  writeFileSync(join(S, 'script.txt'), TEXT.replace('Moment neu.', 'Moment ganz neu.')); assert.match(textfrei(o), /nicht abgeschlossen/);
});

test('Leserfragen: Einstieg, wörtlicher Sinn, Weglassen; beim Langvideo dazu der Bogen', () => {
  const kurz = probelesen(TEXT), lang = probelesen(TEXT, {lang: true}), f = fachlesen(TEXT);
  assert.match(kurz, /scrollst/); assert.match(kurz, /wörtlich/); assert.match(kurz, /könnten fehlen/); assert.doesNotMatch(kurz, /ausgestiegen/); assert.match(lang, /ausgestiegen/);
  assert.match(f, /„und“ oder „oder“/); assert.match(f, /Zählweise/); assert.match(f, /alle Annahmen/);
  assert.ok(Object.keys(FRAGEN).length <= 8, 'nicht mehr Pflichtfelder');
});

test('Phase 21B: fachlich liest jemand anderes, und ohne diesen Eintrag bleibt es gesperrt', () => {
  const t = fachlesen(TEXT);
  assert.doesNotMatch(t, /Faden|# Thema/); assert.match(t, /Es entsteht in diesem Moment neu/); assert.match(t, /Frist auch auf anderem Weg/); assert.match(t, /Veröffentlichungstag/);
  const ohne = frei(fuelle(schreibe(TEXT))).replace('Eintrag fach', '…');
  assert.match(pruefe(TEXT, ohne).fehler.join('\n'), /Frage offen: Fachlich geprüft/);
});
