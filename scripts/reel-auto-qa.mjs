#!/usr/bin/env node
// Auto-QA für fertige Shorts (Regeln: reels/PRODUKTIONSSTANDARD.md → „Shorts-Bildstil“).
// Misst ein gerendertes MP4 automatisch und legt Kontaktbögen für die Sichtprüfung an.
//
//   npm run reel:auto-qa -- <video.mp4> [--out <ordner>]
//
// Ergebnis: <out>/bericht.md, <out>/befund.json, <out>/bogen-XX.png
// Exit-Code 1, wenn eine harte Regel (FEHLER) verletzt ist.

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const video = args.find((a) => !a.startsWith('--'));
if (!video || !fs.existsSync(video)) {
  console.error('Aufruf: npm run reel:auto-qa -- <video.mp4> [--out <ordner>]');
  process.exit(2);
}
const name = path.basename(video, path.extname(video));
const outIdx = args.indexOf('--out');
const out = path.resolve(outIdx >= 0 ? args[outIdx + 1] : path.join('out', 'auto-qa', name));
fs.mkdirSync(out, { recursive: true });

// Messgrenzen aus CLAUDE.md und reels/PRODUKTIONSSTANDARD.md
const R = {
  breite: 1080, hoehe: 1920, fps: 30,
  dauerMin: 40, dauerMax: 70,
  zone: { y0: 250, y1: 1260 },          // Arsenal-Infografik-Zone
  held: { x0: 80, x1: 1000, y0: 480, y1: 1290 }, // Bildmitte (ohne Kopf und Untertitel-Zone)
  heldLeer: 0.004,                      // fast nichts in der Bildmitte
  heldHoeheMin: 0.3,
  rand: { x0: 72, x1: 1008 },           // horizontale Safe-Zone
  stillWarn: 3.0, stillFehler: 4.0,     // Sekunden ohne sichtbare Änderung
  leerWarn: 0.04,                       // Anteil Inhalt in der Zone
  heroBreiteMin: 0.6,                   // Hauptobjekt 60–90 % der Breite
  fremdFarbeWarn: 0.05,                 // Anteil Farben außer Grün/Rot/Gold
  lufs: -16, lufsToleranz: 1.5, truePeakMax: -1,
};

const run = (cmd, a, opts = {}) => {
  const r = spawnSync(cmd, a, { maxBuffer: 1 << 30, ...opts });
  if (r.error) throw r.error;
  return r;
};

// ---------- 1. Technik ----------
const probe = JSON.parse(run('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', video]).stdout);
const vStream = probe.streams.find((s) => s.codec_type === 'video');
const aStream = probe.streams.find((s) => s.codec_type === 'audio');
const dauer = Number(probe.format.duration);
const [fn, fd] = vStream.r_frame_rate.split('/').map(Number);
const fps = fn / fd;

const befunde = [];
const add = (stufe, bereich, text) => befunde.push({ stufe, bereich, text });

if (vStream.width !== R.breite || vStream.height !== R.hoehe) add('FEHLER', 'Technik', `Auflösung ${vStream.width}×${vStream.height} statt 1080×1920`);
if (Math.abs(fps - R.fps) > 0.01) add('FEHLER', 'Technik', `${fps.toFixed(2)} fps statt 30`);
if (dauer < R.dauerMin || dauer > R.dauerMax) add('WARNUNG', 'Technik', `Länge ${dauer.toFixed(1)} s (Ziel 40–70 s)`);

let ton = null;
if (!aStream) {
  add('FEHLER', 'Ton', 'Keine Tonspur: Voiceover fehlt');
} else {
  const ln = run('ffmpeg', ['-hide_banner', '-nostats', '-i', video, '-af', 'loudnorm=print_format=json', '-f', 'null', '-']);
  const m = ln.stderr.toString().match(/\{[\s\S]*?"input_i"[\s\S]*?\}/);
  if (m) {
    const j = JSON.parse(m[0]);
    ton = { lufs: Number(j.input_i), truePeak: Number(j.input_tp) };
    if (Math.abs(ton.lufs - R.lufs) > R.lufsToleranz) add('WARNUNG', 'Ton', `Lautheit ${ton.lufs} LUFS (Ziel −16)`);
    if (ton.truePeak > R.truePeakMax) add('WARNUNG', 'Ton', `True Peak ${ton.truePeak} dBTP (max. −1)`);
  }
}

// ---------- 2. Bildanalyse (4 Bilder/s, Viertelgröße) ----------
const S = 4, W = R.breite / S, H = R.hoehe / S, PROBE_FPS = 4;
const raw = run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', video,
  '-vf', `fps=${PROBE_FPS},scale=${W}:${H}:flags=area`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']).stdout;
const FRAME = W * H * 3;
const n = Math.floor(raw.length / FRAME);
const zy0 = Math.round(R.zone.y0 / S), zy1 = Math.round(R.zone.y1 / S);
const rx0 = Math.round(R.rand.x0 / S), rx1 = Math.round(R.rand.x1 / S);

function hue(r, g, b) {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (d === 0) return { h: 0, s: 0, v: mx / 255 };
  let h;
  if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
  h *= 60; if (h < 0) h += 360;
  return { h, s: d / mx, v: mx / 255 };
}

const frames = [];
let prevGray = null, fremd = 0, bunt = 0;
for (let i = 0; i < n; i++) {
  const o = i * FRAME;
  const gray = new Uint8Array(W * (zy1 - zy0));
  const colHits = new Uint32Array(W);
  let inhalt = 0, randInhalt = 0, summe = 0;
  for (let y = zy0; y < zy1; y++) {
    for (let x = 0; x < W; x++) {
      const p = o + (y * W + x) * 3;
      const r = raw[p], g = raw[p + 1], b = raw[p + 2];
      const l = (r * 299 + g * 587 + b * 114) / 1000;
      gray[(y - zy0) * W + x] = l;
      summe += l;
      if (Math.max(r, g, b) > 60) {            // über Raster/Schimmer des Hintergrunds
        inhalt++; colHits[x]++;
        if (x < rx0 || x >= rx1) randInhalt++;
        const c = hue(r, g, b);
        if (c.s > 0.45 && c.v > 0.35) {
          bunt++;
          const gruen = c.h >= 90 && c.h <= 175, rot = c.h <= 20 || c.h >= 340, gold = c.h >= 30 && c.h <= 62;
          if (!gruen && !rot && !gold) fremd++;
        }
      }
    }
  }
  const zonePx = W * (zy1 - zy0);
  // Hauptmotiv: Bounding-Box des Inhalts in der Bildmitte
  const hx0 = R.held.x0 / S, hx1 = R.held.x1 / S, hy0 = R.held.y0 / S, hy1 = R.held.y1 / S;
  const hc = new Uint16Array(W), hr = new Uint16Array(H);
  let held = 0;
  for (let y = hy0; y < hy1; y++) for (let x = hx0; x < hx1; x++) {
    const p = o + (y * W + x) * 3;
    if (Math.max(raw[p], raw[p + 1], raw[p + 2]) > 60) { held++; hc[x]++; hr[y]++; }
  }
  const box = (arr, a, b) => { let l = -1, r = -1; for (let i = a; i < b; i++) if (arr[i] >= 2) { if (l < 0) l = i; r = i; } return l < 0 ? 0 : (r - l + 1) / (b - a); };
  let aenderung = 0;
  if (prevGray) {
    let diff = 0;
    for (let k = 0; k < gray.length; k++) if (Math.abs(gray[k] - prevGray[k]) > 25) diff++;
    aenderung = diff / gray.length;
  }
  prevGray = gray;
  frames.push({
    t: i / PROBE_FPS,
    inhalt: inhalt / zonePx,
    held: held / ((hx1 - hx0) * (hy1 - hy0)),
    breite: box(hc, hx0, hx1),
    hoehe: box(hr, hy0, hy1),
    rand: randInhalt / zonePx,
    hell: summe / zonePx,
    aenderung,
  });
}

// Stillstand: längste Strecke ohne sichtbare Änderung
const AENDERUNG_MIN = 0.004;
const still = [];
let start = 0;
for (let i = 1; i <= frames.length; i++) {
  const bewegt = i < frames.length && frames[i].aenderung > AENDERUNG_MIN;
  if (bewegt || i === frames.length) {
    const len = (i - start) / PROBE_FPS;
    if (len >= R.stillWarn) still.push({ von: frames[start].t, bis: frames[start].t + len, dauer: len });
    start = i;
  }
}
for (const s of still) {
  add(s.dauer > R.stillFehler ? 'FEHLER' : 'WARNUNG', 'Tempo',
    `${fmt(s.von)}–${fmt(s.bis)}: ${s.dauer.toFixed(1)} s ohne sichtbare Änderung (max. 4,0 s, Ziel ~1 neue Info/s)`);
}

// Leere und kleine Hauptobjekte (pro Sekunde zusammengefasst)
const sek = Math.ceil(dauer);
const leer = [], ohneHeld = [], klein = [], rand = [];
for (let s = 0; s < sek; s++) {
  const f = frames.filter((x) => x.t >= s && x.t < s + 1);
  if (!f.length) continue;
  const avg = (k) => f.reduce((a, x) => a + x[k], 0) / f.length;
  if (avg('inhalt') < 0.005) leer.push(s);
  else if (avg('held') < R.heldLeer) ohneHeld.push(s);
  else if (avg('breite') < R.heroBreiteMin || avg('hoehe') < R.heldHoeheMin) klein.push(s);
  if (avg('rand') > 0.01) rand.push(s);
}
if (leer.length) add('FEHLER', 'Inhalt', `Infografik-Zone leer bei ${bereiche(leer)}`);
if (ohneHeld.length) add('WARNUNG', 'Inhalt', `Bildmitte fast leer bei ${bereiche(ohneHeld)}`);
if (klein.length) add('WARNUNG', 'Inhalt', `Hauptmotiv klein (< 60 % Breite oder < 30 % Höhe der Bildmitte) bei ${bereiche(klein)}`);
if (rand.length) add('WARNUNG', 'Layout', `Inhalt außerhalb X72–1008 bei ${bereiche(rand)}`);

const fremdAnteil = bunt ? fremd / bunt : 0;
if (fremdAnteil > R.fremdFarbeWarn) add('WARNUNG', 'Farbe', `${(fremdAnteil * 100).toFixed(0)} % der kräftigen Farben sind nicht Grün/Rot/Gold (Gefahr „bunt / KI-Slop“)`);

// Schluss: wird am Ende abgedunkelt?
const mitte = frames.filter((x) => x.t > dauer * 0.2 && x.t < dauer * 0.8);
const ende = frames.filter((x) => x.t > dauer - 6);
const hellMitte = median(mitte.map((x) => x.hell)), hellEnde = Math.min(...ende.map((x) => x.hell));
const schlussDunkel = hellEnde < hellMitte * 0.8;
if (!schlussDunkel) add('HINWEIS', 'Dramaturgie', 'In den letzten 6 s keine erkennbare Abdunkelung (Schluss = abdunkeln + Riesenzahl?)');

// ---------- 3. Kontaktbögen (2 Bilder/s, 6×4 = 12 s je Bogen) ----------
const font = ['/System/Library/Fonts/Supplemental/Arial Bold.ttf', '/System/Library/Fonts/Helvetica.ttc'].find((f) => fs.existsSync(f));
for (const f of fs.readdirSync(out)) if (/^bogen-\d+\.png$/.test(f)) fs.unlinkSync(path.join(out, f));
const label = font ? `,drawtext=fontfile='${font}':text='%{pts\\:hms}':x=8:y=8:fontsize=28:fontcolor=yellow:box=1:boxcolor=black@0.7` : '';
run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', video,
  '-vf', `fps=2,scale=270:480${label},tile=6x4:padding=4:color=0x333333`,
  '-fps_mode', 'vfr', path.join(out, 'bogen-%02d.png')]);
const boegen = fs.readdirSync(out).filter((f) => /^bogen-\d+\.png$/.test(f)).sort();

// ---------- 4. Bericht ----------
const fehler = befunde.filter((b) => b.stufe === 'FEHLER').length;
const warn = befunde.filter((b) => b.stufe === 'WARNUNG').length;
const punkte = Math.max(0, 100 - fehler * 25 - warn * 8);
const status = fehler ? 'DURCHGEFALLEN' : warn ? 'BESTANDEN MIT WARNUNGEN' : 'BESTANDEN';

const kennz = {
  dauer: +dauer.toFixed(2), fps, aufloesung: `${vStream.width}x${vStream.height}`, ton,
  inhaltMittel: +avgAll('inhalt').toFixed(3), breiteMittel: +avgAll('breite').toFixed(2), hoeheMittel: +avgAll('hoehe').toFixed(2),
  aenderungenProSekunde: +(frames.filter((f) => f.aenderung > AENDERUNG_MIN).length / dauer).toFixed(2),
  laengsterStillstand: +Math.max(0, ...still.map((s) => s.dauer), 0).toFixed(2),
  fremdFarbeAnteil: +fremdAnteil.toFixed(3), schlussDunkel,
};
fs.writeFileSync(path.join(out, 'befund.json'), JSON.stringify({ video: path.resolve(video), status, punkte, befunde, kennzahlen: kennz, kurve: frames }, null, 1));

const md = `# Auto-QA: ${name}

**Status: ${status}** · Punkte: ${punkte}/100 · ${fehler} Fehler, ${warn} Warnungen
Video: \`${path.resolve(video)}\`

## Automatische Messung

| Kennzahl | Wert | Regel |
|---|---|---|
| Länge | ${kennz.dauer} s | 40–70 s |
| Auflösung / fps | ${kennz.aufloesung} / ${fps} | 1080×1920 / 30 |
| Ton | ${ton ? `${ton.lufs} LUFS, ${ton.truePeak} dBTP` : '**fehlt**'} | −16 LUFS, ≤ −1 dBTP |
| Sichtbare Änderungen | ${kennz.aenderungenProSekunde} pro s | ~1 neue Info/s |
| Längster Stillstand | ${kennz.laengsterStillstand} s | max. 4,0 s |
| Inhalt in der Infografik-Zone | ${(kennz.inhaltMittel * 100).toFixed(1)} % im Mittel | nicht leer |
| Hauptmotiv in der Bildmitte | ${(kennz.breiteMittel * 100).toFixed(0)} % breit, ${(kennz.hoeheMittel * 100).toFixed(0)} % hoch im Mittel | ≥ 60 % breit |
| Fremdfarben | ${(kennz.fremdFarbeAnteil * 100).toFixed(1)} % | nur Grün/Rot/Gold |
| Schluss abgedunkelt | ${schlussDunkel ? 'ja' : 'nein'} | ja |

## Befunde

${befunde.length ? befunde.map((b) => `- **${b.stufe}** (${b.bereich}): ${b.text}`).join('\n') : '- keine'}

## Kontaktbögen (2 Bilder/s, Zeit oben links)

${boegen.map((b) => `- \`${b}\``).join('\n')}

## Sichtprüfung (Claude füllt aus, nachdem die Bögen angesehen wurden)

Regeln: \`reels/PRODUKTIONSSTANDARD.md\` → „Shorts-Bildstil“. Jede Zeile: ✅ / ⚠️ / ❌ + Zeitstempel + kurzer Grund.

- [ ] Hook: Aussage in den ersten 2 s klar, Bild passt sofort
- [ ] Jedes Bild passt zum gesprochenen Satz (Inhalt, nicht nur Thema)
- [ ] Animation erzählt den Satz, keine reine Deko-Bewegung
- [ ] Seriös: keine 3D-Emoji-Icons, Maskottchen, Gold-/Konturschrift, schrägen Stempel
- [ ] Konkrete, belegte Details (Datum, Kurs, Name, Rolle) – jede Zahl stimmt mit \`quellen.md\`
- [ ] Kurs-Charts wie eine Börsen-App (Ticker, Kurs, %, Achsen, Daten)
- [ ] Belege: ganze Passage lesbar, kein Teil-Zoom, Quelle sichtbar
- [ ] Untertitel schlicht, auf ca. 66 % der Höhe, nichts verdeckt; im Bild höchstens Schlüsselzahl oder Bauchbinde
- [ ] Nichts abgeschnitten, überlappt oder zu klein
- [ ] Gesamteindruck: seriös und echt, nicht wie „KI-Slop“

## Fazit der Sichtprüfung

_(offen)_
`;
fs.writeFileSync(path.join(out, 'bericht.md'), md);

console.log(`${status} · ${punkte}/100 · ${fehler} Fehler, ${warn} Warnungen`);
for (const b of befunde) console.log(`  ${b.stufe.padEnd(8)} ${b.bereich}: ${b.text}`);
console.log(`Bericht: ${path.join(out, 'bericht.md')}`);
process.exit(fehler ? 1 : 0);

// ---------- Hilfen ----------
function fmt(s) { const m = Math.floor(s / 60); return `${m}:${(s - m * 60).toFixed(1).padStart(4, '0')}`; }
function median(a) { const b = [...a].sort((x, y) => x - y); return b.length ? b[Math.floor(b.length / 2)] : 0; }
function avgAll(k) { return frames.reduce((a, x) => a + x[k], 0) / (frames.length || 1); }
function bereiche(list) {
  const r = [];
  for (let i = 0; i < list.length; i++) {
    let j = i;
    while (j + 1 < list.length && list[j + 1] === list[j] + 1) j++;
    r.push(i === j ? `${list[i]} s` : `${list[i]}–${list[j] + 1} s`);
    i = j;
  }
  return r.join(', ');
}
