// Sichtprüfung am fertigen Film: Welche MP4 wurde angesehen, und wann ist jede Quelle darin zu sehen? Benutzt von fakten.mjs. Regeln: docs/FAKTEN.md
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {existsSync, mkdirSync, readdirSync, readFileSync, statSync} from 'node:fs';
import {basename, join, resolve} from 'node:path';

/** Diese Aussagen brauchen keine Quelle im Bild */
export const OHNE_QUELLE = ['Rechnung', 'Einschätzung', 'Hypothese', 'Unbestätigt'];
export const slugAus = (o) => basename(resolve(o)).replace(/^(?:reel-\d+|\d{4}-\d\d-\d\d)_/, '');
/** „3,2–6,0 s“ → [3.2, 6], sonst null */
export const imBild = (t) => { const m = /^(\d+(?:[.,]\d+)?)\s*[–-]\s*(\d+(?:[.,]\d+)?)\s*s?$/.exec(String(t ?? '').trim()); return m ? [m[1], m[2]].map((x) => Number(x.replace(',', '.'))) : null; };
// Alles, was beim Ansehen verglichen wird: Quellen, Aussagen, Werte, Zeiten und Rechte. Die Freigabezeilen selbst zählen nicht, reine Leerzeichen auch nicht
const gesehenes = (quellen) => quellen.replace(/^(?:Sicht|Hör)prüfung:.*$/gm, '').replace(/[ \t]+/g, ' ').replace(/ ?\n\s*/g, '\n').trim();
/** Gilt für genau diese MP4 und genau diese quellen.md */
export const filmmarke = (film, quellen) => `Film [${createHash('sha256').update(`${film.hash}\n${gesehenes(quellen)}`).digest('hex').slice(0, 12)}]`;
const skriptzeilen = (script) => script.split('\n').map((z) => z.trim()).filter((z) => z && !z.startsWith('#') && !/^\[.*\]$/.test(z)).map((z) => z.replace(/\|+/g, ' ').replace(/\s+/g, ' ').trim());
/** Wann wird ein Satz gesprochen? null, wenn Skript und Zeiten nicht zusammenpassen */
export const sprechzeit = (script, zeilen, satz) => { const z = skriptzeilen(script), i = z.findIndex((x) => x.includes(satz)); return i < 0 || z.length !== zeilen?.length ? null : [zeilen[i].s, zeilen[i].e]; };

/** So heißt ein Film, bis alles geprüft und geklärt ist. Erst short.mjs pruefen gibt ihm den fertigen Namen */
export const SPERRE = 'NOCH-NICHT-FREI_';
export const filmAus = (o) => {
  const e = join(o, 'export'), alle = existsSync(e) ? readdirSync(e).filter((x) => x.endsWith('.mp4') && !x.startsWith('._')) : [], n = alle.includes(`${SPERRE}${slugAus(o)}.mp4`) ? `${SPERRE}${slugAus(o)}.mp4` : alle.includes(`${slugAus(o)}.mp4`) ? `${slugAus(o)}.mp4` : alle.length === 1 ? alle[0] : null;
  if (!n) return {fehler: alle.length ? `mehrere MP4 in export/, keine heißt ${slugAus(o)}.mp4` : 'keine MP4 in export/'};
  const pfad = join(e, n), dauer = Number(spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', pfad], {encoding: 'utf8'}).stdout);
  return dauer > 0 ? {pfad, dauer, hash: createHash('sha256').update(readFileSync(pfad)).digest('hex')} : {fehler: `${n} ist nicht lesbar (ffprobe)`};
};

/** @returns {{fehler: string[], hinweise: string[]}} belege mit saetze (Set gesprochener Sätze) aus fakten.mjs */
export const pruefeZeiten = ({belege, dauer, script = '', zeilen}) => {
  const fehler = [], hinweise = [];
  for (const b of belege.filter((x) => x.status === 'geprüft' && !OHNE_QUELLE.includes(x.typ))) {
    const f = b.felder['Im Bild'], z = imBild(f); if (!z) { fehler.push(f ? `${b.id}: „Im Bild“ als „3,2–6,0 s“ angeben` : `${b.id}: „Im Bild“ fehlt. Wann ist die Quelle im Film zu sehen? „- Im Bild: 3,2–6,0 s“`); continue; }
    if (z[1] - z[0] < 1.5) fehler.push(`${b.id}: Quelle ${(z[1] - z[0]).toFixed(1)} s im Bild, mindestens 1,5`);
    if (z[1] > dauer) fehler.push(`${b.id}: „Im Bild“ bis ${z[1]} s, der Film endet nach ${dauer.toFixed(1)} s`);
    const gesagt = [...(b.saetze ?? [])].map((s) => sprechzeit(script, zeilen, s.text)).filter(Boolean);
    if (gesagt.length && !gesagt.some(([a, e]) => z[0] <= e + 3 && z[1] >= a - 3)) hinweise.push(`${b.id}: gesagt bei ${gesagt.map((x) => x[0].toFixed(1)).join(', ')} s, Quelle aber bei ${f}. Gehört sie erkennbar zur Aussage?`);
  }
  return {fehler, hinweise};
};

const ordnerFuer = (o, film) => join('out', slugAus(o), `sicht-${film.hash.slice(0, 12)}`);
const bilderFuer = (o, film, belege) => belege.flatMap((b) => { const z = imBild(b.felder['Im Bild']); return z ? [{z, pfad: join(ordnerFuer(o, film), `${b.id}_${z[0]}-${z[1]}s.png`)}] : []; });
export const sichtbilderFehlen = (o, film, belege) => [join(ordnerFuer(o, film), 'bogen-01.png'), ...bilderFuer(o, film, belege).map((x) => x.pfad)].filter((x) => !existsSync(x));
/** Bilder aus der MP4: Übersicht und je Aussage Anfang und Ende der angegebenen Zeit */
export const sichtbilder = (o, film, belege) => {
  const ziel = ordnerFuer(o, film), ff = (a) => { const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...a], {encoding: 'utf8'}); if (r.status) throw new Error(`ffmpeg: ${r.stderr.slice(-300)}`); }; mkdirSync(ziel, {recursive: true});
  ff(['-i', film.pfad, '-vf', `fps=${film.dauer > 90 ? 0.5 : 2},scale='if(gt(iw,ih),480,270)':-2,tile=5x4`, join(ziel, 'bogen-%02d.png')]);
  for (const {z, pfad} of bilderFuer(o, film, belege)) ff(['-ss', String(z[0] + 0.4), '-i', film.pfad, '-ss', String(Math.max(z[0], z[1] - 0.3)), '-i', film.pfad, '-filter_complex', "[0:v][1:v]hstack,scale='min(iw,1920)':-2", '-frames:v', '1', pfad]);
  return ziel;
};
/** Quelldateien, die nach dem Rendern geändert wurden: dann zeigt der Film einen alten Stand */
export const juenger = (film, dateien) => dateien.filter((x) => statSync(x).mtimeMs > statSync(film.pfad).mtimeMs);
