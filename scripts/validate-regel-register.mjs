#!/usr/bin/env node
// Prüft, dass es je Format genau eine Regelquelle gibt und Abgelöstes als solches erkennbar ist.
// Quelle: config/finanzneo-production-standard.json. Prüft Verweise und Kennzeichnung, keine kreativen Inhalte.
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

export const REGISTER = 'config/finanzneo-production-standard.json';
export const BANNER = {alt: '> **ALTSYSTEM', nachschlagen: '> **NACHSCHLAGEWERK'};
export const EINSTIEGE = ['CLAUDE.md', 'AGENTS.md', 'GEMINI.md', 'START-HIER.md', 'README.md', 'ANLEITUNG.md', 'MASTER-PROMPTS.md', 'reels/README.md', 'youtube/README.md', 'reels/PRODUKTIONSSTANDARD.md', 'youtube/PRODUKTIONSSTANDARD.md'];

export function pruefeRegister(wurzel = '.') {
  const fehler = [];
  const da = (p) => existsSync(join(wurzel, p));
  const lies = (p) => (da(p) ? readFileSync(join(wurzel, p), 'utf8') : '');
  const kopf = (p) => lies(p).split('\n').slice(0, 14).join('\n');
  const reg = JSON.parse(lies(REGISTER));
  const formate = Object.entries(reg.formate);

  if (!da(reg.einstieg)) fehler.push(`Einstieg fehlt: ${reg.einstieg}`);
  for (const [id, f] of formate) {
    if (!['aktiv', 'abgeloest'].includes(f.status)) fehler.push(`${id}: unbekannter Status „${f.status}“`);
    for (const p of [f.quelle, ...f.regeln, ...f.code]) if (!da(p)) fehler.push(`${id}: Verweis ins Leere: ${p}`);
    if (!lies(reg.einstieg).includes(f.quelle)) fehler.push(`${reg.einstieg} nennt die Quelle von „${id}“ nicht: ${f.quelle}`);
    if (f.status === 'abgeloest') {
      if (reg.formate[f.ersetztDurch]?.status !== 'aktiv') fehler.push(`${id}: ersetztDurch zeigt auf kein aktives Format`);
      for (const p of [f.quelle, ...f.regeln]) if (da(p) && !kopf(p).includes(BANNER.alt)) fehler.push(`${p}: gehört zu „${id}“ (abgelöst), trägt aber oben kein ALTSYSTEM-Banner`);
    } else for (const p of [f.quelle, ...f.regeln]) if (kopf(p).includes(BANNER.alt)) fehler.push(`${p}: ist aktiv, trägt aber ein ALTSYSTEM-Banner`);
  }
  for (const p of [...reg.gemeinsam, ...reg.steuerung, ...reg.nachschlagen]) if (!da(p)) fehler.push(`Verweis ins Leere: ${p}`);
  for (const p of reg.nachschlagen) if (da(p) && !kopf(p).includes(BANNER.nachschlagen)) fehler.push(`${p}: Nachschlagewerk ohne Banner`);

  // Jedes Dokument direkt unter docs/ gehört genau einmal ins Register, sonst wächst wieder eine zweite Regelquelle heran.
  const alle = [...formate.flatMap(([, f]) => [f.quelle, ...f.regeln]), ...reg.gemeinsam, ...reg.steuerung, ...reg.nachschlagen];
  for (const n of readdirSync(join(wurzel, 'docs')).filter((x) => x.endsWith('.md'))) {
    const mal = alle.filter((x) => x === `docs/${n}`).length;
    if (mal !== 1) fehler.push(`docs/${n}: ${mal === 0 ? 'nicht im Register. Zuerst prüfen, ob der Inhalt in eine bestehende Quelle gehört' : `${mal}× im Register`}`);
  }

  for (const p of EINSTIEGE) {
    const t = lies(p);
    if (!t) { fehler.push(`Einstiegsdatei fehlt: ${p}`); continue; }
    if (!t.includes(reg.einstieg)) fehler.push(`${p} verweist nicht auf ${reg.einstieg}`);
  }
  const rang = /`?CLAUDE\.md`?[^\n.]{0,40}(höchste|highest)|Bei Widerspr(?:uch|üchen) (?:gilt|gelten) `CLAUDE\.md`/i;
  for (const p of new Set([...EINSTIEGE, ...alle, '.agents/rules/finanzneo-reel-safety.md', '.agents/workflows/build-finanzneo-reel.md', '.agents/skills/finanzneo-reel/SKILL.md'])) {
    const m = rang.exec(lies(p));
    if (m) fehler.push(`${p}: nennt CLAUDE.md als oberste Quelle („${m[0]}“). Die Rangfolge steht nur in ${reg.einstieg}`);
  }
  return {fehler, formate: formate.length, dokumente: alle.length};
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const {fehler, formate, dokumente} = pruefeRegister();
  if (fehler.length) {
    console.error('\nRegel-Register verletzt:\n');
    fehler.forEach((f) => console.error(`- ${f}`));
    process.exit(1);
  }
  console.log(`\n✓ Regel-Register stimmig: ${formate} Formate, ${dokumente} eingeordnete Dokumente, eine Rangfolge.`);
}
