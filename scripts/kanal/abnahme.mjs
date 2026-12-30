#!/usr/bin/env node
// Schlussprüfung am fertigen Film, für Shorts und Langvideos. Regeln und Grenzen: docs/QUALITAETSKONTROLLE.md
//   node scripts/kanal/abnahme.mjs <ordner oder video.mp4> [--stumm] [--ohne-text] [--json datei]
// ✗ nachweisbarer Fehler (Rückgabe 1) · ⚠ auffällig, kann Absicht sein · ○ offen, entscheidet Arman · 👁 beurteilt nur ein Mensch
import {existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync} from 'node:fs';
import {basename, dirname, join, relative, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {messeFilm} from './filmtechnik.mjs';
import {filmAus, imBild, slugAus} from './film.mjs';
import {filmtexte, leser, pruefeTexte, pruefeVersprechen, rechtschreibung, coverwoerter} from './sehtext.mjs';
import {sichtstand} from './sichtstand.mjs';
import {pruefeTonrechte, tonImCode} from './tonrechte.mjs';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '../..'), TMP = ['../tmp', '../../tmp'].map((x) => resolve(REPO, x)).find(existsSync) ?? join(REPO, 'out/tmp');
export const ANSEHEN = ['Versteht man die Aussage auch ohne Ton?', 'Zeigt jedes Bild das, was gerade gesagt wird?', 'Passen Kamera, Tempo und Ruhe zur Geschichte?', 'Klingt es angenehm, sitzen Geräusche und Pausen? Einmal am Handy-Lautsprecher hören', 'Lösen Titel und Cover ein, was sie versprechen?', 'Gefällt es dir, und würdest du weiterschauen?'];
/** Bewusste Ausnahmen aus quellen.md, Abschnitt „Absicht“: „- 12,0–12,8 s: Schwarzblende vor der Pointe“ */
export const absichten = (quellen) => (/^## Absicht\s*\n([\s\S]*?)(?=^## |$(?![\s\S]))/m.exec(quellen)?.[1] ?? '').split('\n').flatMap((z) => { const m = /^- ([\d,.]+\s*[–-]\s*[\d,.]+)\s*s:\s*(\S.*)$/.exec(z.trim()), t = m && imBild(m[1]); return t ? [{von: t[0], bis: t[1], grund: m[2]}] : []; });
const GESTALTUNG = new Set(['Bild', 'Schnitt', 'Bewegung', 'Ton', 'Verständlichkeit', 'Bildausschnitt', 'Untertitel']);
/** Nimmt Befunde heraus, die vollständig in einer bewussten Ausnahme liegen. Export, Rechte und Synchronisation lassen sich nicht wegerklären */
export const mitAbsicht = (befunde, liste) => { const bewusst = []; return {befunde: befunde.filter((b) => { const a = b.von !== undefined && GESTALTUNG.has(b.bereich) && liste.find((x) => b.von >= x.von - 0.1 && b.bis <= x.bis + 0.1); if (a) bewusst.push({...b, grund: a.grund}); return !a; }), bewusst}; };

export const nimmAb = async (ziel, {stumm = false, ohneText = false} = {}) => {
  const einzeln = /\.(mp4|mov|webm)$/i.test(ziel), o = einzeln ? null : resolve(ziel), film = einzeln ? {pfad: resolve(ziel)} : filmAus(o); if (film.fehler) return {fehler: film.fehler};
  const l = (p) => (o && existsSync(join(o, p)) ? readFileSync(join(o, p), 'utf8') : ''), slug = o ? slugAus(o) : basename(ziel).replace(/\.\w+$/, ''), offen = [], ungeprueft = [];
  let wurzel = o ?? REPO; while (!existsSync(join(wurzel, 'package.json')) && dirname(wurzel) !== wurzel) wurzel = dirname(wurzel);
  const oeffentlich = ['reels', 'youtube'].map((x) => join(wurzel, 'public', x, slug)).filter(existsSync), stimme = o && [...oeffentlich.map((x) => join(x, 'voiceover.wav')), join(o, '_stimme/voiceover.wav')].find(existsSync);
  const m = await messeFilm(film.pfad, {stimme, stumm}), befunde = [...m.befunde], quellen = l('quellen.md'), script = l('_stimme/1-script/script.txt'), titel = l('export/titel.txt'), caption = l('export/caption.txt'), worte = l('timing.json') ? JSON.parse(l('timing.json')).worte ?? [] : [];
  if (o && !stimme && !stumm) ungeprueft.push('Abgleich mit der Sprachaufnahme: keine voiceover.wav gefunden');
  const programm = ohneText ? null : leser(TMP), F = (bereich, text) => ({art: 'fehler', bereich, text}), W = (bereich, text) => ({art: 'warnung', bereich, text});
  if (programm && m.dauer) {
    const arbeit = join(TMP, 'abnahme', slug), code = o ? sichtstand(o, ['Short.tsx', 'Video.tsx', 'Zeichnungen.tsx']).dateien.filter((d) => d.eigen && /\.[jt]sx?$/.test(d.name)).map((d) => readFileSync(d.pfad, 'utf8')).join('\n') : '';
    const bilder = await filmtexte(programm, film.pfad, {ziel: arbeit, schritt: m.dauer > 200 ? 2 : 1}), schritt = m.dauer > 200 ? 2 : 1;
    // Untertitel nur prüfen, wenn der Bildcode welche zeigt. Langvideos haben keine eingebrannten
    const t = pruefeTexte({bilder, schritt, worte, quer: m.quer, belegt: [script.replace(/^#.*$/gm, ''), quellen, titel, caption].join('\n'), untertitel: !m.quer && /Untertitel|<UT\b/.test(code)}); befunde.push(...(o ? t : t.filter((x) => x.bereich !== 'Zahlen')));
    const cover = o && ['cover.png', 'thumbnail.png'].map((x) => join(o, 'export', x)).find(existsSync); if (o && !cover) befunde.push(F('Titel und Cover', 'Cover fehlt in export/'));
    let coverText = ''; if (cover) { const {spawnSync} = await import('node:child_process'); coverText = JSON.parse(spawnSync(programm, [cover], {encoding: 'utf8'}).stdout || '{"zeilen":[]}').zeilen.map((z) => z.t).join('\n'); }
    if (script) befunde.push(...pruefeVersprechen({titel, cover: coverText, gesprochen: `${script.replace(/^#.*$/gm, '')}\n${bilder.flatMap((b) => b.zeilen.map((z) => z.t)).join('\n')}`}));
    const w = o ? rechtschreibung(programm, [script, titel, caption].join('\n')) : []; if (w && coverText) w.push(...coverwoerter(programm, coverText).filter((x) => !w.includes(x))); if (w === null) ungeprueft.push('Rechtschreibung: deutsches Wörterbuch fehlt'); else if (w.length) befunde.push(W('Rechtschreibung', `unbekannte Wörter, bitte nachsehen: ${w.join(', ')}`));
  } else ungeprueft.push('Schrift im Bild, Zahlen im Bild und Rechtschreibung (geht nur auf dem Mac)');
  if (o) {
    const code = sichtstand(o, ['Short.tsx', 'Video.tsx', 'Zeichnungen.tsx']).dateien.filter((d) => /\.[jt]sx?$/.test(d.name)).map((d) => readFileSync(d.pfad, 'utf8')).join('\n'), imOrdner = oeffentlich.flatMap((p) => readdirSync(p, {recursive: true}).map(String).filter((x) => /\.(wav|mp3|m4a|aac|ogg|flac|opus)$/i.test(x) && !basename(x).startsWith('._')).map((x) => relative(join(wurzel, 'public'), join(p, x))));
    const r = pruefeTonrechte({dateien: [...new Set([...tonImCode(code).filter((x) => x.includes('/')), ...imOrdner])], quellen, caption, wurzel: join(wurzel, 'public'), verzeichnis: JSON.parse(readFileSync(join(REPO, 'config/kanal-tonrechte.json'), 'utf8')), stimme: !stumm});
    befunde.push(...r.fehler.map((x) => F('Rechte', x)), ...r.hinweise.map((x) => W('Rechte', x))); offen.push(...r.offen);
  }
  return {film: film.pfad, slug, messung: m, offen, ungeprueft, ...mitAbsicht(befunde, absichten(quellen))};
};

const zeit = (b) => (b.von === undefined ? '' : ` · ${b.von.toFixed(1).replace('.', ',')}${b.bis - b.von > 0.05 ? `–${b.bis.toFixed(1).replace('.', ',')}` : ''} s`);
export const abnahmeBericht = (r) => {
  if (r.fehler) return `✗ ${r.fehler}`; const f = r.befunde.filter((b) => b.art === 'fehler'), w = r.befunde.filter((b) => b.art === 'warnung'), m = r.messung, z = [`── Schlussprüfung ${basename(r.film)} (${(m.dauer ?? 0).toFixed(1)} s) ──`];
  if (m.lufs) z.push(`Ton ${m.lufs} LUFS, Spitze ${m.spitze} dB${Number.isFinite(m.abgleich?.abstand) ? `, Stimme ${m.abgleich.abstand.toFixed(0)} dB über Musik, Versatz ${Math.round(m.abgleich.versatz * 1000)} ms` : ''}`);
  const block = (kopf, liste, zeichen) => { if (liste.length) z.push('', kopf, ...liste.map((b) => `${zeichen} ${typeof b === 'string' ? b : `${b.bereich}: ${b.text}${zeit(b)}`}`)); };
  block('Fehler, müssen weg:', f, '✗'); block('Auffällig, kann Absicht sein:', w, '⚠'); block('Als Absicht eingetragen:', r.bewusst.map((b) => `${b.text}${zeit(b)}: ${b.grund}`), '·'); block('Offen, entscheidet Arman vor der Veröffentlichung:', r.offen, '○'); block('Hier nicht geprüft:', r.ungeprueft, '–');
  z.push('', 'Das beurteilt nur ein Mensch:', ...ANSEHEN.map((x) => `👁 ${x}`), '', f.length ? `✗ ${f.length} Fehler` : '✓ Kein technischer Fehler gefunden. Das heißt nicht, dass das Video gut oder richtig ist.'); return z.join('\n');
};

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const a = process.argv.slice(2), i = a.indexOf('--json'), datei = i >= 0 ? a.splice(i, 2)[1] : null, ziel = a.find((x) => !x.startsWith('--')); if (!ziel || !existsSync(ziel) || (statSync(ziel).isFile() && !/\.(mp4|mov|webm)$/i.test(ziel))) { console.log('Aufruf: node scripts/kanal/abnahme.mjs <ordner oder video.mp4> [--stumm] [--ohne-text] [--json datei]'); process.exit(1); }
  mkdirSync(TMP, {recursive: true}); nimmAb(ziel, {stumm: a.includes('--stumm'), ohneText: a.includes('--ohne-text')}).then((r) => { if (datei) writeFileSync(datei, JSON.stringify(r, null, 1)); console.log(abnahmeBericht(r)); process.exit(r.fehler || r.befunde.some((b) => b.art === 'fehler') ? 1 : 0); });
}
