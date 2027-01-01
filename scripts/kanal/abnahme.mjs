#!/usr/bin/env node
// Schlussprüfung am fertigen Film, für Shorts und Langvideos. Regeln und Grenzen: docs/QUALITAETSKONTROLLE.md
//   node scripts/kanal/abnahme.mjs <ordner oder video.mp4> [--stumm] [--ohne-text] [--json datei]
//   node scripts/kanal/abnahme.mjs <ordner> --gehoert "Name"   trägt ein, dass ein Mensch die auffälligen Abschnitte angehört hat
// ✗ nachweisbarer Fehler · – nicht geprüft · ○ Rechte offen, brauchen einen Nachweis · ⚠ auffällig, kann Absicht sein · 👁 beurteilt nur ein Mensch
// Rückgabe: 0 bestanden · 1 Fehler · 2 unvollständig geprüft · 3 Rechte oder Textfreigabe offen. Fakten und Bildrechte prüft zusätzlich: short.mjs pruefen
import {createHash} from 'node:crypto';
import {existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync} from 'node:fs';
import {basename, dirname, join, relative, resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {messeFilm, pruefeWortzeiten, tonLesen} from './filmtechnik.mjs';
import {istAlt} from './fakten.mjs';
import {textfrei} from './redaktion.mjs';
import {filmAus, imBild, juenger, slugAus} from './film.mjs';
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

/** Nur „bestanden“ ist ein Erfolg. Was nicht geprüft wurde oder ungeklärt ist, zählt nie als bestanden */
export const RUECKGABE = {bestanden: 0, fehler: 1, unvollstaendig: 2, rechte: 3};
export const urteil = (r) => (r.fehler || !r.befunde || r.befunde.some((b) => b.art === 'fehler') ? 'fehler' : r.ungeprueft.length ? 'unvollstaendig' : r.offen.length ? 'rechte' : 'bestanden');
const SPRECHWORT = (z) => z && !z.startsWith('#') && !/^\[.*\]$/.test(z) && z.split(/\s+/).some((w) => !/^\|+$/.test(w));
/** Anfang und Ende jedes Skriptabschnitts im Ton, gezählt wie in stimme.py (Leerzeile trennt) */
export const abschnittszeiten = (script, worte) => { let n = 0; return script.trim().split(/\n\s*\n/).flatMap((b) => { const von = n; n += b.split('\n').map((z) => z.trim()).filter(SPRECHWORT).length; const w = worte.filter((x) => x.zeile >= von && x.zeile < n); return n > von ? [w.length ? [w[0].s, w.at(-1).e] : null] : []; }); };
/** Gilt für genau diese Aufnahme und genau diesen Sprechtext */
export const hoermarke = (aufnahme, script) => `Aufnahme [${createHash('sha256').update(aufnahme).update(buchstaben(script.replace(/^#.*$/gm, ''))).digest('hex').slice(0, 12)}]`;
export const gehoert = (quellen, marke) => /^Hörprüfung:[ \t]*(\S.*)$/m.exec(quellen)?.[1].split(/(?=Aufnahme \[)/).at(-1)?.trim() === marke;
const buchstaben = (t) => t.toLowerCase().replace(/[^a-zäöüß0-9]/g, '');
/** Gehören Skript, Wortzeiten und Aufnahme zusammen? takes.json schreibt nur stimme.py, sie belegt die Kanalstimme */
export const pruefeSprachstand = ({script, worte = [], takes, bestaetigt = false}) => {
  const F = (text) => ({art: 'fehler', bereich: 'Synchronisation', text}), befunde = [], ungeprueft = [], gesprochen = script.split('\n').map((z) => z.trim()).filter((z) => z && !z.startsWith('#') && !/^\[.*\]$/.test(z)).join('');
  if (!buchstaben(gesprochen)) ungeprueft.push('Abgleich mit dem Skript: script.txt fehlt oder ist leer'); if (!worte.length) ungeprueft.push('Abgleich mit den Wortzeiten: timing.json fehlt oder ist leer');
  if (buchstaben(gesprochen) && worte.length && buchstaben(gesprochen) !== buchstaben(worte.map((w) => w.w).join(''))) befunde.push(F('Skript wurde nach der Sprachaufnahme geändert: script.txt und timing.json haben verschiedene Wörter'));
  if (!takes?.length) ungeprueft.push('Herkunft der Stimme: _stimme/takes.json fehlt, die Kanalstimme ist nicht belegt'); else {
    // Ausgeschriebene Zahlen drücken den Wert auch bei richtiger Stimme, ein freigegebenes Langvideo liegt bei 0,87. Ob es stimmt, hört nur ein Mensch
    const t = Math.min(...takes.map((x) => x.text ?? 0)), wo = takes.filter((x) => (x.text ?? 0) < 0.92).map((x) => x.abschnitt + 1).join(', '); if (t < 0.8) befunde.push(F(`Stimme spricht nicht den Skripttext (Abschnitt ${wo}, Übereinstimmung ${t})`)); else if (t < 0.92 && !bestaetigt) {
      const zeiten = abschnittszeiten(script, worte), /* ab 21C kann ein Sprechabschnitt mehrere Gedanken umfassen, dann stehen die Zeiten in takes.json */ ort = (x) => (x.von === undefined ? zeiten[x.abschnitt] : [x.von, x.bis]), z = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
      ungeprueft.push(`Hörprüfung: ${takes.filter((x) => (x.text ?? 0) < 0.92).map((x) => `Abschnitt ${x.abschnitt + 1}${ort(x) ? ` bei ${z(ort(x)[0])}–${z(ort(x)[1])}` : ''} (${x.text})`).join(', ')}. Ein Mensch hört nach, ob die Stimme genau das Skript spricht, dann: abnahme.mjs <ordner> --gehoert "Name"`);
    }
  }
  return {befunde, ungeprueft};
};

const aufnahmeVon = (o, orte) => [...orte.map((x) => join(x, 'voiceover.wav')), join(o, '_stimme/voiceover.wav')].find(existsSync);
export const nimmAb = async (ziel, {stumm = false, ohneText = false} = {}) => {
  const einzeln = /\.(mp4|mov|webm)$/i.test(ziel), o = einzeln ? null : resolve(ziel), film = einzeln ? {pfad: resolve(ziel)} : filmAus(o); if (film.fehler) return {fehler: film.fehler, status: 'fehler'};
  const l = (p) => (o && existsSync(join(o, p)) ? readFileSync(join(o, p), 'utf8') : ''), slug = o ? slugAus(o) : basename(ziel).replace(/\.\w+$/, ''), offen = [], ungeprueft = [];
  let wurzel = o ?? REPO; while (!existsSync(join(wurzel, 'package.json')) && dirname(wurzel) !== wurzel) wurzel = dirname(wurzel);
  const oeffentlich = ['reels', 'youtube'].map((x) => join(wurzel, 'public', x, slug)).filter(existsSync), stimme = o && aufnahmeVon(o, oeffentlich);
  const m = await messeFilm(film.pfad, {stimme, stumm, quer: o && /[\\/](?:reels|youtube)[\\/]/.test(o) ? /[\\/]youtube[\\/]/.test(o) : undefined}), befunde = [...m.befunde], quellen = l('quellen.md'), script = l('_stimme/1-script/script.txt'), titel = l('export/titel.txt'), caption = l('export/caption.txt'), worte = l('timing.json') ? JSON.parse(l('timing.json')).worte ?? [] : [];
  if (!o) ungeprueft.push('Einzelne Datei: nur Bild und Ton gemessen. Skript, Stimme, Quellen, Cover und Rechte brauchen den Ordner');
  if (stumm) ungeprueft.push('Ton und Stimme (--stumm)'); else if (o && !stimme) ungeprueft.push('Abgleich mit der Sprachaufnahme: keine voiceover.wav gefunden');
  if (o && !stumm) {
    const s = pruefeSprachstand({script, worte, takes: l('_stimme/takes.json') ? JSON.parse(l('_stimme/takes.json')) : null, bestaetigt: Boolean(stimme) && gehoert(quellen, hoermarke(readFileSync(stimme), script))}); befunde.push(...s.befunde); ungeprueft.push(...s.ungeprueft); if (stimme && worte.length) befunde.push(...pruefeWortzeiten(tonLesen(stimme, 16000), worte, 16000).befunde);
    const roh = join(o, '_stimme/voiceover.wav'); if (stimme && stimme !== roh && existsSync(roh) && !readFileSync(stimme).equals(readFileSync(roh))) befunde.push({art: 'warnung', bereich: 'Synchronisation', text: 'In public/ und in _stimme/ liegen zwei verschiedene Aufnahmen. Geprüft wurde die aus public/'});
  }
  if (o) for (const [t, n] of [[quellen, 'quellen.md'], [titel, 'export/titel.txt'], [caption, 'export/caption.txt']]) if (!t.trim()) ungeprueft.push(`${n} fehlt oder ist leer`);
  const cover = o && ['cover.png', 'thumbnail.png'].map((x) => join(o, 'export', x)).find(existsSync); if (o && !cover) befunde.push({art: 'fehler', bereich: 'Titel und Cover', text: 'Cover fehlt in export/'});
  const programm = ohneText ? null : leser(TMP), F = (bereich, text) => ({art: 'fehler', bereich, text}), W = (bereich, text) => ({art: 'warnung', bereich, text});
  if (programm && m.dauer) {
    const arbeit = join(TMP, 'abnahme', slug), code = o ? sichtstand(o, ['Short.tsx', 'Video.tsx', 'Zeichnungen.tsx']).dateien.filter((d) => d.eigen && /\.[jt]sx?$/.test(d.name)).map((d) => readFileSync(d.pfad, 'utf8')).join('\n') : '';
    const bilder = await filmtexte(programm, film.pfad, {ziel: arbeit, schritt: m.dauer > 200 ? 2 : 1}), schritt = m.dauer > 200 ? 2 : 1, soll = Math.floor(m.dauer / schritt);
    if (bilder.length < soll) ungeprueft.push(`Schrift im Bild: nur ${bilder.length} von ${soll} Bildern gelesen, Texterkennung ausgefallen`); else if (!bilder.some((b) => b.zeilen.length)) ungeprueft.push('Schrift im Bild: im ganzen Film kein Wort erkannt. Texterkennung defekt oder wirklich keine Schrift?');
    // Untertitel nur prüfen, wenn der Bildcode welche zeigt. Langvideos haben keine eingebrannten
    const t = pruefeTexte({bilder, schritt, worte, quer: m.quer, belegt: [script.replace(/^#.*$/gm, ''), quellen, titel, caption].join('\n'), untertitel: !m.quer && /Untertitel|<Sprechtext\b|<UT\b/.test(code)}); befunde.push(...(o ? t : t.filter((x) => x.bereich !== 'Zahlen')));
    let coverText = ''; if (cover) { const {spawnSync} = await import('node:child_process'), r = spawnSync(programm, [cover], {encoding: 'utf8'}); try { coverText = JSON.parse(r.stdout).zeilen.map((z) => z.t).join('\n'); } catch { ungeprueft.push('Schrift auf dem Cover: Texterkennung ausgefallen'); } }
    if (script) befunde.push(...pruefeVersprechen({titel, cover: coverText, gesprochen: `${script.replace(/^#.*$/gm, '')}\n${bilder.flatMap((b) => b.zeilen.map((z) => z.t)).join('\n')}`}));
    const w = o ? rechtschreibung(programm, [script, titel, caption].join('\n')) : []; if (w && coverText) w.push(...coverwoerter(programm, coverText).filter((x) => !w.includes(x))); if (w === null) ungeprueft.push('Rechtschreibung: deutsches Wörterbuch fehlt'); else if (w.length) befunde.push(W('Rechtschreibung', `unbekannte Wörter, bitte nachsehen: ${w.join(', ')}`));
  } else ungeprueft.push(`Schrift im Bild, Zahlen im Bild und Rechtschreibung: ${ohneText ? 'mit --ohne-text abgeschaltet' : m.dauer ? 'Texterkennung fehlt (nur auf dem Mac, braucht swiftc)' : 'Film nicht messbar'}`);
  if (o) {
    const code = sichtstand(o, ['Short.tsx', 'Video.tsx', 'Zeichnungen.tsx']).dateien.filter((d) => /\.[jt]sx?$/.test(d.name)).map((d) => readFileSync(d.pfad, 'utf8')).join('\n'), imOrdner = oeffentlich.flatMap((p) => readdirSync(p, {recursive: true}).map(String).filter((x) => /\.(wav|mp3|m4a|aac|ogg|flac|opus)$/i.test(x) && !basename(x).startsWith('._')).map((x) => relative(join(wurzel, 'public'), join(p, x))));
    const r = pruefeTonrechte({dateien: [...new Set([...tonImCode(code).filter((x) => x.includes('/')), ...imOrdner])], quellen, caption, wurzel: join(wurzel, 'public'), verzeichnis: JSON.parse(readFileSync(join(REPO, 'config/kanal-tonrechte.json'), 'utf8')), stimme: !stumm});
    befunde.push(...r.fehler.map((x) => F('Rechte', x)), ...r.hinweise.map((x) => W('Rechte', x))); offen.push(...r.offen);
    // Zweites Netz hinter der Sperre vor der Stimme: Eine Aufnahme kann auch von Hand in public/ landen
    if (!stumm && !istAlt(o)) { const t = textfrei(o); if (t) offen.push(t); }
  }
  if (o) { const alt = juenger(film, sichtstand(o, ['Short.tsx', 'Video.tsx']).dateien.filter((d) => d.eigen).map((d) => d.pfad)); if (alt.length) befunde.push(F('Export', `Film ist älter als ${alt.map((x) => basename(x)).join(', ')}. Neu rendern`)); }
  const r = {film: film.pfad, slug, messung: m, offen, ungeprueft, ...mitAbsicht(befunde, absichten(quellen))}; return {...r, status: urteil(r)};
};

const zeit = (b) => (b.von === undefined ? '' : ` · ${b.von.toFixed(1).replace('.', ',')}${b.bis - b.von > 0.05 ? `–${b.bis.toFixed(1).replace('.', ',')}` : ''} s`);
export const abnahmeBericht = (r) => {
  if (r.fehler) return `✗ ${r.fehler}`; const f = r.befunde.filter((b) => b.art === 'fehler'), w = r.befunde.filter((b) => b.art === 'warnung'), m = r.messung, z = [`── Schlussprüfung ${basename(r.film)} (${(m.dauer ?? 0).toFixed(1)} s) ──`];
  if (m.lufs) z.push(`Ton ${m.lufs} LUFS, Spitze ${m.spitze} dB${Number.isFinite(m.abgleich?.abstand) ? `, Stimme ${m.abgleich.abstand.toFixed(0)} dB über Musik, Versatz ${Math.round(m.abgleich.versatz * 1000)} ms` : ''}`);
  const block = (kopf, liste, zeichen) => { if (liste.length) z.push('', kopf, ...liste.map((b) => `${zeichen} ${typeof b === 'string' ? b : `${b.bereich}: ${b.text}${zeit(b)}`}`)); };
  block('Fehler, müssen weg:', f, '✗'); block('Auffällig, kann Absicht sein:', w, '⚠'); block('Als Absicht eingetragen:', r.bewusst.map((b) => `${b.text}${zeit(b)}: ${b.grund}`), '·'); block('Vor der Veröffentlichung noch nötig (Rechte, Textfreigabe):', r.offen, '○'); block('Nicht geprüft, deshalb keine Abnahme:', r.ungeprueft, '–');
  z.push('', 'Das beurteilt nur ein Mensch:', ...ANSEHEN.map((x) => `👁 ${x}`), '', {
    fehler: `✗ NICHT FERTIG: ${f.length} Fehler`, unvollstaendig: `– NICHT ABGENOMMEN: ${r.ungeprueft.length}× nicht geprüft. Kein gefundener Fehler heißt hier nicht fehlerfrei`,
    rechte: `○ NICHT FREI: technisch kein Fehler gefunden, aber ${r.offen.length}× Rechte oder Textfreigabe offen`, bestanden: '✓ Film ohne nachweisbaren Fehler. Das heißt nicht, dass das Video gut oder richtig ist',
  }[r.status]); return z.join('\n');
};

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const a = process.argv.slice(2), i = a.indexOf('--json'), datei = i >= 0 ? a.splice(i, 2)[1] : null, ziel = a.find((x) => !x.startsWith('--')); if (!ziel || !existsSync(ziel) || (statSync(ziel).isFile() && !/\.(mp4|mov|webm)$/i.test(ziel))) { console.log('Aufruf: node scripts/kanal/abnahme.mjs <ordner oder video.mp4> [--stumm] [--ohne-text] [--json datei] [--gehoert "Name"]'); process.exit(1); }
  if (a.includes('--gehoert')) {
    const name = a[a.indexOf('--gehoert') + 1], o = resolve(ziel), q = join(o, 'quellen.md'), s = join(o, '_stimme/1-script/script.txt'), t = join(o, '_stimme/takes.json'), wav = aufnahmeVon(o, ['reels', 'youtube'].map((x) => join(REPO, 'public', x, slugAus(o))));
    if (!name || name.startsWith('--') || !wav || ![q, s, t].every(existsSync)) { console.log('✗ Name, voiceover.wav, script.txt, takes.json oder quellen.md fehlt'); process.exit(1); }
    if (JSON.parse(readFileSync(t, 'utf8')).some((x) => (x.text ?? 0) < 0.8)) { console.log('✗ Unter 0,80 hilft kein Nachhören: Abschnitt neu sprechen'); process.exit(1); }
    const alt = readFileSync(q, 'utf8'), zeile = `Hörprüfung: ${new Date().toLocaleDateString('de-DE', {day: '2-digit', month: '2-digit', year: 'numeric'})} ${name} ${hoermarke(readFileSync(wav), readFileSync(s, 'utf8'))}`;
    writeFileSync(q, /^Hörprüfung:.*$/m.test(alt) ? alt.replace(/^Hörprüfung:.*$/m, () => zeile) : `${alt.trimEnd()}\n${zeile}\n`); console.log(`✓ ${zeile}\n  Gilt nur für diese Aufnahme und diesen Text.`); process.exit(0);
  }
  mkdirSync(TMP, {recursive: true}); nimmAb(ziel, {stumm: a.includes('--stumm'), ohneText: a.includes('--ohne-text')}).then((r) => { if (datei) writeFileSync(datei, JSON.stringify(r, null, 1)); console.log(abnahmeBericht(r)); process.exit(RUECKGABE[r.status]); });
}
