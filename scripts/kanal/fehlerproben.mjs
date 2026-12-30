#!/usr/bin/env node
// Baut absichtlich Fehler in einen Ausschnitt eines fertigen Shorts ein und zählt, was die Prüfungen finden.
//   node scripts/kanal/fehlerproben.mjs <short-ordner> [--ab 0] [--nur name]     Das Original wird nur gelesen. Kopien liegen im Zwischenspeicher.
import {execFile, spawnSync} from 'node:child_process';
import {existsSync, mkdirSync, readFileSync, rmSync, truncateSync, statSync, writeFileSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {promisify} from 'node:util';
import {filmAus} from './film.mjs';
import {messeFilm} from './filmtechnik.mjs';
import {filmtexte, leser, pruefeTexte} from './sehtext.mjs';

const los = promisify(execFile), REPO = resolve(dirname(fileURLToPath(import.meta.url)), '../..'), TMP = ['../tmp', '../../tmp'].map((x) => resolve(REPO, x)).find(existsSync) ?? join(REPO, 'out/tmp'), a = process.argv.slice(2), o = a[0], wert = (n, s) => { const i = a.indexOf(`--${n}`); return i < 0 ? s : a[i + 1]; };
if (!o || !existsSync(o)) { console.log('Aufruf: node scripts/kanal/fehlerproben.mjs <short-ordner> [--ab 0] [--nur name]'); process.exit(1); }
const film = filmAus(o), ab = Number(wert('ab', 0)), D = 12, Z = join(TMP, 'fehlerproben'); if (film.fehler) { console.error(film.fehler); process.exit(1); } rmSync(Z, {recursive: true, force: true}); mkdirSync(Z, {recursive: true});
const ff = (args) => los('ffmpeg', ['-v', 'error', '-y', ...args], {maxBuffer: 1e8}), X264 = ['-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '16', '-pix_fmt', 'yuv420p'], AAC = ['-c:a', 'aac', '-b:a', '192k', '-ar', '48000'];
const basis = join(Z, 'basis.mp4'), stimme = join(Z, 'stimme.wav'), wav = [join(o, '../../../public/reels', o.replace(/\/$/, '').split('/').pop().replace(/^reel-\d+_/, ''), 'voiceover.wav'), join(o, '_stimme/voiceover.wav')].find(existsSync);
await Promise.all([ff(['-ss', String(ab), '-t', String(D), '-i', film.pfad, ...X264, ...AAC, basis]), ff(['-ss', String(ab), '-t', String(D), '-i', wav, stimme])]);
const text = (t, x, y, g) => `drawtext=expansion=none:text='${t}':fontfile=/System/Library/Fonts/Supplemental/Arial Bold.ttf:x=${x}:y=${y}:fontsize=${g}:fontcolor=white:borderw=6:bordercolor=black`;
const v = (f, extra = []) => ['-i', basis, '-vf', f, ...X264, '-c:a', 'copy', ...extra], t = (f) => ['-i', basis, '-af', f, '-c:v', 'copy', ...AAC];
/** [Name, ffmpeg, erwarteter Bereich] */
const FAELLE = [
  ['nichts verändert', null, null],
  ['Schwarz, 1 Bild', v("drawbox=t=fill:c=black:enable='eq(n,150)'"), 'Bild'],
  ['Schwarz, 0,5 s', v("drawbox=t=fill:c=black:enable='between(n,150,164)'"), 'Bild'],
  ['weiße Leerfläche, 0,5 s', v("drawbox=t=fill:c=white:enable='between(n,150,164)'"), 'Bild'],
  ['fremdes Bild, 2 Bilder', ['-i', basis, '-f', 'lavfi', '-i', `testsrc2=s=1080x1920:r=30:d=${D}`, '-filter_complex', "[0:v][1:v]overlay=enable='between(n,200,201)'", ...X264, '-c:a', 'copy'], 'Schnitt'],
  ['Gegenstand weg, 1 Bild', v("drawbox=x=200:y=900:w=600:h=380:t=fill:c=white:enable='eq(n,WO)'"), 'Schnitt'],
  ['Bild friert 3 s ein', v('loop=loop=90:size=1:start=120,setpts=N/30/TB,trim=duration=' + D), 'Bewegung'],
  ['halbe Bildrate, verdoppelt', v('fps=15,fps=30'), 'Bewegung'],
  ['25 Bilder/s', v('fps=25'), 'Export'], ['falsche Größe', v('scale=720:1280'), 'Export'],
  ['Farbformat 4:4:4', ['-i', basis, '-c:v', 'libx264', '-preset', 'ultrafast', '-pix_fmt', 'yuv444p', '-c:a', 'copy'], 'Export'],
  ['Datei abgeschnitten', 'kürzen', 'Export'], ['Ton endet 3 s früher', ['-i', basis, '-c:v', 'copy', '-af', `atrim=0:${D - 3}`, ...AAC], 'Export'],
  ['kein Ton', ['-i', basis, '-c:v', 'copy', '-an'], 'Ton'], ['Ton stumm', t('volume=0'), 'Ton'], ['12 dB zu leise', t('volume=-12dB'), 'Ton'], ['übersteuert', t('volume=14dB,alimiter=limit=1:level=0,aformat=s16,volume=1'), 'Ton'],
  ['nur links', t('pan=stereo|c0=1.41*c0|c1=0*c0'), 'Ton'], ['Seiten gegenphasig', t('pan=stereo|c0=c0|c1=-1*c0'), 'Ton'], ['Aussetzer 0,2 s', t("volume=0:enable='between(t,3,3.2)'"), 'Ton'],
  ['Ton 300 ms später', t('adelay=300:all=1,atrim=0:' + D), 'Synchronisation'], ['Ton driftet 3 %', t('atempo=0.97,atrim=0:' + D), 'Synchronisation'],
  ['anderer Satz eingesetzt', t(`areverse`), 'Synchronisation'],
  ['Musik so laut wie Stimme', ['-i', basis, '-f', 'lavfi', '-i', `sine=220:d=${D}`, '-f', 'lavfi', '-i', `anoisesrc=c=pink:a=0.35:d=${D}`, '-filter_complex', '[0:a][1:a][2:a]amix=3:normalize=0,loudnorm=I=-16:TP=-1.5[a]', '-map', '0:v', '-map', '[a]', '-c:v', 'copy', ...AAC], 'Verständlichkeit'],
  ['falsche Zahl im Bild', v(text('87 %', 320, 640, 150) + ":enable='between(t,3,7)'"), 'Zahlen'],
  ['Text am Rand abgeschnitten', v(text('Kontostand', -60, 640, 150) + ":enable='between(t,3,7)'"), 'Bildausschnitt'],
  ['winzige Schrift', v(text('Stand Oktober 2026 laut Tabelle', 300, 640, 15) + ":enable='between(t,3,7)'"), 'Lesbarkeit'],
  ['Untertitel fehlen', v('drawbox=x=0:y=1330:w=1080:h=200:t=fill:c=0x02100a'), 'Untertitel'],
];
/** So hat short.mjs pruefen bis Phase 19 die Datei geprüft */
const bisher = (p) => {
  const r = (c, x) => spawnSync(c, x, {encoding: 'utf8', maxBuffer: 1e8}), s = JSON.parse(r('ffprobe', ['-v', 'error', '-show_streams', '-of', 'json', p]).stdout || '{}').streams?.find((x) => x.codec_type === 'video'); if (!s) return true;
  const e = r('ffmpeg', ['-nostats', '-i', p, '-af', 'ebur128=peak=true', '-vf', 'blackdetect=d=0.15:pix_th=0.05', '-f', 'null', '-']).stderr, z = e.slice(e.lastIndexOf('Summary')), I = Number(/I:\s+(-?[\d.]+) LUFS/.exec(z)?.[1]), T = Number(/Peak:\s+(-?[\d.]+) dBFS/.exec(z)?.[1]);
  return !(s.width === 1080 && s.height === 1920 && s.r_frame_rate === '30/1') || !(Math.abs(I + 16) <= BASIS_TOLERANZ && T <= -1) || /black_start/.test(e);
};
let BASIS_TOLERANZ = 0.7;
const l = (p) => (existsSync(join(o, p)) ? readFileSync(join(o, p), 'utf8') : ''), worte = (JSON.parse(l('timing.json') || '{}').worte ?? []).map((w) => ({...w, s: w.s - ab, e: w.e - ab})), belegt = [l('_stimme/1-script/script.txt').replace(/^#.*$/gm, ''), l('quellen.md'), l('export/titel.txt'), l('export/caption.txt')].join('\n'), programm = leser(TMP);
const schluessel = (b) => `${b.bereich}|${b.text.replace(/[\d,]+/g, '#').slice(0, 60)}`, LESEN = new Set(['Zahlen', 'Bildausschnitt', 'Lesbarkeit', 'Untertitel']);
const messe = async (p, name, mitText) => { const m = await messeFilm(p, {stimme}), b = [...m.befunde]; if (mitText && programm) b.push(...pruefeTexte({bilder: await filmtexte(programm, p, {ziel: join(Z, `t-${name.replace(/\W/g, '')}`)}), belegt, worte, untertitel: true})); return {m, b}; };
const grund = await messe(basis, 'basis', true), normal = new Map(grund.b.map((b) => [schluessel(b) + b.text, b])); if (Math.abs(grund.m.lufs + 16) > 0.7) BASIS_TOLERANZ = Math.abs(grund.m.lufs + 16) + 0.3;
// Eine ruhige Stelle suchen: dort darf ein Gegenstand für ein Bild fehlen
const steht = Math.round(Number(wert('ruhig', 5)) * 30);
const nur = wert('nur'), faelle = FAELLE.filter((f) => !nur || f[0].includes(nur)), aus = []; let i = 0;
await Promise.all(Array.from({length: 3}, async () => { while (i < faelle.length) {
  const nr = i++, [name, wie, soll] = faelle[nr], p = join(Z, `f${nr}.mp4`); if (!wie) writeFileSync(p, readFileSync(basis)); else if (wie === 'kürzen') { await ff(['-i', basis, '-c', 'copy', '-movflags', '+faststart', p]); truncateSync(p, Math.round(statSync(p).size * 0.6)); } else await ff([...wie.map((x) => x.replace('WO', String(steht))), p]);
  const {b} = await messe(p, `f${nr}`, !wie || LESEN.has(soll)), neu = b.filter((x) => !normal.has(schluessel(x) + x.text)), treffer = neu.filter((x) => x.bereich === soll); aus[nr] = {name, soll, bisher: bisher(p), neu: soll ? treffer.length > 0 : neu.length > 0, art: treffer.some((x) => x.art === 'fehler') ? 'Fehler' : treffer.length ? 'Hinweis' : '', text: (treffer[0] ?? neu[0])?.text ?? ''};
} }));
console.log('| Eingebauter Fehler | bisher | jetzt | Meldung |\n|---|---|---|---|'); for (const z of aus) console.log(`| ${z.name} | ${z.soll ? (z.bisher ? 'erkannt' : '–') : z.bisher ? 'Fehlalarm' : 'sauber'} | ${z.soll ? (z.neu ? z.art : '–') : z.neu ? 'Fehlalarm' : 'sauber'} | ${z.text} |`);
const f = aus.filter((z) => z.soll); console.log(`\nbisher ${f.filter((z) => z.bisher).length} von ${f.length}, jetzt ${f.filter((z) => z.neu).length} von ${f.length}`); process.exitCode = f.every((z) => z.neu) && aus.filter((z) => !z.soll).every((z) => !z.neu) ? 0 : 1;
