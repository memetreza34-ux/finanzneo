import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {test} from 'node:test';
// @ts-expect-error reines JS-Modul ohne Typen
import {pruefeRegister, REGISTER, EINSTIEGE} from '../scripts/validate-regel-register.mjs';

const reg = JSON.parse(readFileSync(REGISTER, 'utf8'));
const kopie = (f: (wurzel: string) => void) => {
  const w = mkdtempSync(join(tmpdir(), 'register-'));
  try {
    cpSync('docs', join(w, 'docs'), {recursive: true, filter: (q) => !/\.(png|svg|jpg|mp4)$/.test(q)});
    const formate = Object.values(reg.formate) as {quelle: string; regeln: string[]; code: string[]}[];
    for (const p of new Set([REGISTER, reg.einstieg, ...EINSTIEGE, ...formate.flatMap((x) => [x.quelle, ...x.regeln, ...x.code])])) if (existsSync(p)) { mkdirSync(dirname(join(w, p)), {recursive: true}); cpSync(p, join(w, p)); }
    f(w);
  } finally { rmSync(w, {recursive: true, force: true}); }
};

test('Register ist stimmig', () => assert.deepEqual(pruefeRegister('.').fehler, []));

test('Register bemerkt neue Regeldatei, fehlendes Banner und zweite Rangfolge', () => kopie((w) => {
  assert.deepEqual(pruefeRegister(w).fehler, []);
  writeFileSync(join(w, 'docs/NEUER-STIL.md'), '# Noch ein Stil\n');
  writeFileSync(join(w, 'docs/YOUTUBE-MOTION-V3.md'), '# ohne Banner\n');
  writeFileSync(join(w, 'README.md'), 'PRODUKTION.md\n`CLAUDE.md` ist die höchste Regelquelle.\n');
  const f = pruefeRegister(w).fehler.join('\n');
  assert.match(f, /NEUER-STIL\.md: nicht im Register/);
  assert.match(f, /YOUTUBE-MOTION-V3\.md: gehört zu „alt-langvideo“/);
  assert.match(f, /README\.md: nennt CLAUDE\.md als oberste Quelle/);
}));

test('Alte Gerüste starten nur mit bewusstem Schalter', () => {
  for (const [art, ziel] of [['reel', 'reels/2099-test'], ['youtube', 'youtube/2099-test']]) {
    const r = spawnSync(process.execPath, ['scripts/altsystem.mjs', art, '--target', ziel, '--title', 'Test'], {encoding: 'utf8'});
    assert.equal(r.status, 1);
    assert.match(r.stderr, /abgelösten System/);
    assert.equal(existsSync(ziel), false);
  }
  const p = JSON.parse(readFileSync('package.json', 'utf8')).scripts;
  assert.match(p['reel:create'], /altsystem\.mjs reel/);
  assert.match(p['youtube:create'], /altsystem\.mjs youtube/);
});
