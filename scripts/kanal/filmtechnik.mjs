// Misst die fertige MP4 (Shorts und Langvideos): Datei, Bildfehler, Ton, Abgleich mit der Sprachaufnahme. Benutzt von abnahme.mjs.
// Drei Arten: „fehler“ = nachweisbar kaputt, „warnung“ = auffällig, kann Absicht sein. Geschmack wird hier nie bewertet. Regeln: docs/QUALITAETSKONTROLLE.md
import {spawn, spawnSync} from 'node:child_process';

const F = (bereich, text, von, bis = von) => ({art: 'fehler', bereich, text, von, bis}), W = (bereich, text, von, bis = von) => ({art: 'warnung', bereich, text, von, bis});
const db = (x) => 20 * Math.log10(Math.max(x, 1e-7)), median = (a) => (a.length ? [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)] : NaN), r1 = (x) => (Math.round(x * 10) / 10).toString().replace('.', ',');

// ── Datei ──
const bruch = (t) => { const [a, b = 1] = String(t ?? '0').split('/').map(Number); return b ? a / b : 0; };
/** @param {object} p Ausgabe von ffprobe -show_streams -show_format */
export const pruefeDatei = (p, {quer = false, dekodierfehler = ''} = {}) => {
  const aus = [], v = p?.streams?.find((s) => s.codec_type === 'video'), a = p?.streams?.find((s) => s.codec_type === 'audio'); if (!v) return [F('Export', 'keine Bildspur, Datei nicht lesbar')];
  const [b, h] = quer ? [1920, 1080] : [1080, 1920];
  if (v.width !== b || v.height !== h) aus.push(F('Export', `${v.width}×${v.height} statt ${b}×${h}`));
  if (Math.abs(bruch(v.avg_frame_rate) - 30) > 0.05) aus.push(F('Export', `${r1(bruch(v.avg_frame_rate))} Bilder/s im Schnitt statt 30`));
  if (v.codec_name !== 'h264') aus.push(F('Export', `Bild als ${v.codec_name}, erwartet h264`));
  if (!/^yuvj?420p$/.test(v.pix_fmt ?? '')) aus.push(F('Export', `Farbformat ${v.pix_fmt}: spielen viele Handys nicht ab, erwartet yuv420p`));
  if (dekodierfehler.trim()) aus.push(F('Export', `Datei ist beschädigt (${dekodierfehler.trim().split('\n')[0].replace(/^\[[^\]]*\]\s*/, '').slice(0, 90)})`));
  if (!a) aus.push(F('Ton', 'keine Tonspur'));
  else {
    if (a.channels !== 2 || Number(a.sample_rate) < 44100) aus.push(W('Ton', `${a.channels} Kanal/Kanäle mit ${a.sample_rate} Hz, üblich ist Stereo mit 48000`));
    const d = Number(v.duration) - Number(a.duration); if (Math.abs(d) > 0.25) aus.push(F('Export', `Bild und Ton sind verschieden lang (${r1(Number(v.duration))} s und ${r1(Number(a.duration))} s)`));
    const s = Number(a.start_time) - Number(v.start_time); if (Math.abs(s) > 0.06) aus.push(F('Export', `Ton startet ${r1(s)} s versetzt zum Bild`));
  }
  return aus;
};

// ── Bild ──
/** Wertet Graustufen-Bilder nacheinander aus, ohne alle zu behalten. feld = Kästchengröße in Pixeln */
export const bildmesser = ({b, h, fps = 30, feld = 10}) => {
  const n = b * h, sp = Math.floor(b / feld), ze = Math.floor(h / feld), alt = [], schwarz = [], leer = [], sprung = [], flackern = [], ruhe = []; let i = 0, ruheAb = 0, wechsel = [];
  const kaestchen = (x) => { const k = new Float32Array(sp * ze); for (let y = 0; y < ze * feld; y++) for (let c = 0; c < sp * feld; c++) k[Math.floor(y / feld) * sp + Math.floor(c / feld)] += x[y * b + c]; return k.map((w) => w / (feld * feld)); };
  const abst = (p, q) => { let s = 0; for (let j = 0; j < n; j++) s += Math.abs(p[j] - q[j]); return s / n; };
  const lauf = (liste, t) => { const l = liste.at(-1); if (l && t - l[1] < 1.5 / fps) l[1] = t; else liste.push([t, t]); };
  return {
    bild(x) {
      const t = i / fps; let s = 0, q = 0, m = 0; for (let j = 0; j < n; j++) { s += x[j]; q += x[j] * x[j]; if (x[j] > m) m = x[j]; } const mitte = s / n, streu = Math.sqrt(Math.max(0, q / n - mitte * mitte));
      if (mitte < 20 && m < 40) lauf(schwarz, t); else if (streu < 1.2) lauf(leer, t);
      const k = kaestchen(x), vor = alt.at(-1), d = vor ? abst(x, vor.x) : 0;
      if (vor) { if (d < 0.02) { if (i - ruheAb > fps && ruhe.at(-1)?.[0] === ruheAb / fps) ruhe.at(-1)[1] = t; else if (i - ruheAb > fps) ruhe.push([ruheAb / fps, t]); } else ruheAb = i; wechsel.push(d); }
      // Fremdbild: 1 bis 3 Bilder weichen stark ab, danach geht es weiter wie davor
      for (let g = 1; g <= 3; g++) { const a = alt.at(-1 - g); if (!a) break; const mitten = alt.slice(-g), ab = Math.min(...mitten.map((y) => Math.min(abst(a.x, y.x), abst(x, y.x)))); if (ab > 14 && abst(a.x, x) < ab / 5) { const von = (i - g) / fps; if (!sprung.length || von - sprung.at(-1)[1] > 0.2) sprung.push([von, t]); break; } 
        // dasselbe für einen Teil des Bildes: ein Gegenstand ist kurz weg oder kurz da
        let kaputt = 0; for (let j = 0; j < k.length; j++) if (Math.abs(a.k[j] - k[j]) < 2 && mitten.every((y) => Math.abs(y.k[j] - k[j]) > 35)) kaputt++;
        if (kaputt >= 3) { const von = (i - g) / fps; if (!flackern.length || von - flackern.at(-1)[1] > 0.2) flackern.push([von, t, i, g]); break; } }
      alt.push({x: Uint8Array.from(x), k}); if (alt.length > 4) alt.shift(); i++;
    },
    ende() {
      // Ruckeln: in Bewegung steht jedes zweite oder dritte Bild still (doppelte Bilder nach falscher Bildrate)
      const doppelt = []; for (let j = 0; j + 30 <= wechsel.length; j += 15) { const f = wechsel.slice(j, j + 30), tot = f.filter((y, z) => y < 0.02 && (f[z - 1] ?? 0) > 0.3 && (f[z + 1] ?? 0) > 0.3).length; if (tot >= 8) lauf2(doppelt, j / fps, (j + 30) / fps); }
      // Davor und danach muss das Bild fast stehen, sonst fährt nur etwas vorbei. wechsel[z] = Unterschied von Bild z zu z + 1
      const echt = flackern.filter(([, , z, g]) => { const rein = Math.min(wechsel[z - g - 1], wechsel[z - 1]); return Math.max(wechsel[z - g - 2] ?? 0, wechsel[z - g - 3] ?? 0, wechsel[z] ?? 0, wechsel[z + 1] ?? 0) < rein * 0.25; }).map(([a, b]) => [a, b]);
      return {bilder: i, dauer: i / fps, schwarz, leer, sprung, flackern: echt, ruhe, doppelt};
    },
  };
};
const lauf2 = (l, a, b) => { if (l.length && a <= l.at(-1)[1]) l.at(-1)[1] = b; else l.push([a, b]); };
export const pruefeBild = (m) => [
  ...m.schwarz.map(([a, b]) => F('Bild', `schwarzes Bild (${Math.round((b - a) * 30) + 1} ${b - a < 0.01 ? 'Bild' : 'Bilder'})`, a, b)),
  ...m.leer.filter(([a, b]) => b - a > 0.15).map(([a, b]) => W('Bild', 'leere einfarbige Fläche', a, b)),
  ...m.sprung.map(([a, b]) => F('Schnitt', 'fremdes Bild blitzt auf, danach geht es weiter wie davor', a, b)),
  ...m.flackern.map(([a, b]) => W('Schnitt', 'ein Teil des Bildes ist kurz weg oder kurz da', a, b)),
  ...m.doppelt.map(([a, b]) => W('Bewegung', 'ruckelt: doppelte Bilder mitten in der Bewegung', a, b)),
  ...m.ruhe.filter(([a, b]) => b - a >= 2 && b < m.dauer - 0.1).map(([a, b]) => W('Bewegung', `Bild steht ${r1(b - a)} s völlig still`, a, b)),
];

// ── Ton ──
/** Lautstärke je 10 ms */
export const huelle = (x, rate) => { const n = Math.round(rate / 100), aus = new Float32Array(Math.floor(x.length / n)); for (let i = 0; i < aus.length; i++) { let s = 0; for (let j = i * n; j < (i + 1) * n; j++) s += x[j] * x[j]; aus[i] = Math.sqrt(s / n); } return aus; };
/** l, r: Abtastwerte −1 bis 1 */
export const pruefeTon = ({l, r, rate, lufs, spitze}) => {
  const aus = [], el = huelle(l, rate), er = huelle(r, rate), e = el.map((x, i) => Math.max(x, er[i])), dauer = l.length / rate;
  if (!Number.isFinite(lufs) || !Number.isFinite(spitze)) aus.push(F('Ton', 'Lautheit nicht messbar'));
  if (Number.isFinite(lufs) && Math.abs(lufs + 16) > 0.7) aus.push(Math.abs(lufs + 16) > 3 ? F('Ton', `Lautheit ${r1(lufs)} LUFS, Ziel −16`) : W('Ton', `Lautheit ${r1(lufs)} LUFS, Ziel −16`));
  if (Number.isFinite(spitze) && spitze > -0.5) aus.push(spitze >= 0.3 ? F('Ton', `übersteuert: Spitze ${r1(spitze)} dB, erlaubt −1`) : W('Ton', `Spitze ${r1(spitze)} dB, Ziel höchstens −1`));
  let platt = 0, wo; for (const k of [l, r]) for (let i = 2; i < k.length; i++) if (Math.abs(k[i]) > 0.7 && k[i] === k[i - 1] && k[i] === k[i - 2]) { platt++; wo ??= i / rate; } if (platt > 20) aus.push(F('Ton', 'Wellen sind oben abgeschnitten, das klingt verzerrt', wo));
  const pl = Math.sqrt(el.reduce((s, x) => s + x * x, 0) / el.length), pr = Math.sqrt(er.reduce((s, x) => s + x * x, 0) / er.length);
  if (pl + pr < 1e-4) return [...aus, F('Ton', 'Tonspur ist stumm')];
  if (Math.abs(db(pl) - db(pr)) > 20) aus.push(F('Ton', `Ton kommt nur ${pl > pr ? 'links' : 'rechts'}`)); else if (Math.abs(db(pl) - db(pr)) > 4) aus.push(W('Ton', `eine Seite ist ${r1(Math.abs(db(pl) - db(pr)))} dB lauter`));
  let s = 0, m = 0; for (let i = 0; i < l.length; i++) { s += (l[i] + r[i]) ** 2; m += l[i] ** 2 + r[i] ** 2; } if (s / m < 0.25) aus.push(F('Ton', 'Links und rechts löschen sich aus: am Handy mit einem Lautsprecher fast stumm'));
  // Aussetzer: Der Ton reißt binnen 20 ms ab, ist fast null und kommt ebenso plötzlich wieder. Eine gestaltete Pause klingt aus
  for (let i = 2; i < e.length - 2; i++) if (e[i] < 5e-4 && Math.max(e[i - 1], e[i - 2]) > 0.006) { let j = i; while (j < e.length && e[j] < 5e-4) j++; if (j - i >= 3 && j < e.length - 2 && Math.max(e[j], e[j + 1]) > 0.004) aus.push(W('Ton', `Ton setzt ${r1((j - i) / 100)} s ganz aus`, i / 100, j / 100)); i = j; }
  for (let i = 0; i < e.length; i++) if (e[i] < 0.004) { let j = i; while (j < e.length && e[j] < 0.004) j++; if (j - i >= 120 && e[i] > 1e-5 && i > 0 && j < e.length) aus.push(W('Ton', `${r1((j - i) / 100)} s fast still`, i / 100, j / 100)); i = j; }
  if (Math.max(...e.slice(-4, -1)) > 0.05) aus.push(W('Ton', 'Ton bricht am Ende hart ab', dauer));
  return aus;
};

/**
 * Gehört die Aufnahme zu timing.json? In den Wörtern muss es klingen, dazwischen still sein.
 * Gemessen am 30.12.2026 an 19 Produktionen: richtige Aufnahme 1,52 bis 1,69, fremde Aufnahme höchstens 1,10.
 */
export const pruefeWortzeiten = (stimme, worte, rate) => {
  const h = huelle(stimme, rate), n = Math.max(h.length, Math.ceil(worte.at(-1).e * 100)), da = new Uint8Array(n), schwelle = [...h].sort((a, b) => a - b)[Math.floor(h.length * 0.7)] * 0.1; let wort = 0, laut = 0, pause = 0, still = 0;
  for (const w of worte) for (let i = Math.round(w.s * 100); i < w.e * 100 && i < n; i++) da[i] = 1;
  for (let i = 0; i < n; i++) { const l = (h[i] ?? 0) > schwelle; if (da[i]) { wort++; if (l) laut++; } else { pause++; if (!l) still++; } }
  const wert = laut / wort + (pause ? still / pause : 1); return {wert, befunde: wert >= 1.3 ? [] : [F('Synchronisation', 'Sprachaufnahme passt nicht zu den Wortzeiten in timing.json: falsche oder ausgetauschte Datei')]};
};

/** Findet die Sprachaufnahme im fertigen Ton wieder. film und stimme mono, gleiche Rate */
export const vergleicheStimme = (film, stimme, rate, ziel = 0) => {
  const a = huelle(film, rate), b = huelle(stimme, rate), fenster = 500, weit = 150, teile = [];
  for (let i = 0; i + 150 <= b.length; i += fenster) {
    const n = Math.min(fenster, b.length - i), q = b.subarray(i, i + n), mq = q.reduce((s, x) => s + x, 0) / n, sq = Math.sqrt(q.reduce((s, x) => s + (x - mq) ** 2, 0)); if (mq < 0.003) continue; let best = {r: -1, v: 0};
    for (let v = -weit; v <= weit; v++) { if (i + v < 0) continue; let s = 0, ma = 0, z = 0; const len = Math.min(n, a.length - i - v); if (len < n * 0.7) continue; for (let j = 0; j < len; j++) ma += a[i + v + j]; ma /= len; for (let j = 0; j < len; j++) { const d = a[i + v + j] - ma; s += d * (q[j] - mq); z += d * d; } const r = s / (Math.sqrt(z) * sq + 1e-9); if (r > best.r) best = {r, v}; }
    teile.push({t: i / 100, r: best.r, v: best.v / 100});
  }
  const gut = teile.filter((t) => t.r > 0.75), versatz = median(gut.map((t) => t.v)), aus = [];
  if (!gut.length || gut.length < teile.length * 0.5) return {versatz: NaN, teile, befunde: [F('Synchronisation', 'Im Film ist nicht die Sprachaufnahme aus dem Ordner zu hören')]};
  const rest = b.findLastIndex((x) => x > 0.01) / 100 + versatz - film.length / rate; if (rest > 0.05) aus.push(F('Synchronisation', `Film endet ${r1(rest)} s vor dem letzten Wort`));
  if (Math.abs(versatz - ziel) > 0.08) aus.push(F('Synchronisation', `Stimme liegt ${Math.round(Math.abs(versatz - ziel) * 1000)} ms zu ${versatz > ziel ? 'spät' : 'früh'} gegenüber Untertiteln und Bild`));
  for (const t of teile) if (t.r > 0.75 && Math.abs(t.v - versatz) > 0.08) aus.push(F('Synchronisation', `Stimme verschiebt sich hier um ${Math.round((t.v - versatz) * 1000)} ms`, t.t, t.t + 5)); else if (t.r < 0.6 && t.t + versatz < film.length / rate - 1) aus.push(W('Synchronisation', 'Stimme ist hier kaum wiederzuerkennen: verdeckt, abgeschnitten oder ersetzt?', t.t, t.t + 5));
  // Abstand der Stimme zu Musik und Geräuschen: Aufnahme passgenau abziehen, was übrig bleibt, ist der Rest
  const grob = Math.round(versatz * rate), mitte = Math.floor(stimme.length / 2), n = Math.min(rate * 6, stimme.length - mitte - 1), feinAb = Math.round(rate * 0.02); let best = {s: -1, v: grob};
  for (let v = grob - feinAb; v <= grob + feinAb; v++) { let s = 0; for (let j = mitte; j < mitte + n; j += 2) s += (film[j + v] ?? 0) * stimme[j]; if (Math.abs(s) > best.s) best = {s: Math.abs(s), v}; }
  let xy = 0, xx = 0; for (let j = 0; j < stimme.length; j++) { xy += (film[j + best.v] ?? 0) * stimme[j]; xx += stimme[j] ** 2; } const g = xy / xx, abstand = [], schritt = Math.round(rate / 2);
  for (let i = 0; i + schritt < stimme.length; i += schritt) { let p = 0, q = 0; for (let j = i; j < i + schritt; j++) { p += (g * stimme[j]) ** 2; q += ((film[j + best.v] ?? 0) - g * stimme[j]) ** 2; } if (p / schritt > 2e-4) abstand.push({t: i / rate, d: 10 * Math.log10(p / (q + 1e-9))}); }
  const mittel = median(abstand.map((x) => x.d)); let ab = -1; abstand.forEach((x, i) => { const leise = x.d < 5, vor = i && abstand[i - 1].d < 5; if (leise && !vor) ab = i; if (ab >= 0 && (!leise || i === abstand.length - 1)) { if (i - ab >= 3) aus.push(W('Verständlichkeit', 'Musik oder Geräusch ist fast so laut wie die Stimme', abstand[ab].t, x.t)); ab = -1; } });
  if (mittel < 9) aus.push(W('Verständlichkeit', `Stimme liegt im Mittel nur ${r1(mittel)} dB über Musik und Geräuschen`));
  return {versatz, abstand: mittel, teile, befunde: aus};
};

// ── Lesen mit ffmpeg ──
const roh = (args) => { const r = spawnSync('ffmpeg', ['-v', 'error', ...args], {maxBuffer: 2 ** 31 - 1}); return r.stdout ?? Buffer.alloc(0); };
export const tonLesen = (datei, rate, kanaele = 1) => { const b = roh(['-i', datei, '-vn', '-ac', String(kanaele), '-ar', String(rate), '-f', 'f32le', '-']); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + Math.floor(b.length / 4) * 4)); };
export const probe = (datei) => { try { return JSON.parse(spawnSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', datei], {encoding: 'utf8'}).stdout); } catch { return {}; } };
export const bilderMessen = (datei, quer) => new Promise((gut) => {
  const [b, h] = quer ? [160, 90] : [90, 160], m = bildmesser({b, h}), p = spawn('ffmpeg', ['-v', 'error', '-i', datei, '-an', '-vf', `scale=${b}:${h}:flags=area,format=gray`, '-fps_mode', 'passthrough', '-f', 'rawvideo', '-']); let rest = Buffer.alloc(0), fehler = '';
  p.stdout.on('data', (d) => { rest = rest.length ? Buffer.concat([rest, d]) : d; let i = 0; for (; i + b * h <= rest.length; i += b * h) m.bild(rest.subarray(i, i + b * h)); rest = rest.subarray(i); });
  p.stderr.on('data', (d) => { fehler += d; }); p.on('close', () => gut({...m.ende(), fehler}));
});
export const lautheit = (datei) => new Promise((gut) => { const p = spawn('ffmpeg', ['-nostats', '-hide_banner', '-i', datei, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-']); let t = ''; p.stderr.on('data', (d) => { t += d; }); p.on('close', () => { const z = t.slice(t.lastIndexOf('Summary')); gut({lufs: Number(/I:\s+(-?[\d.]+) LUFS/.exec(z)?.[1]), spitze: Number(/Peak:\s+(-?[\d.]+) dBFS/.exec(z)?.[1])}); }); });

/** Alles Messbare an einer Datei. stimme: Pfad der Sprachaufnahme, wenn es eine gibt */
export const messeFilm = async (datei, {quer, stimme, stumm = false} = {}) => {
  const p = probe(datei), v = p.streams?.find((s) => s.codec_type === 'video'); quer ??= v ? v.width > v.height : false; if (!v) return {probe: p, quer, befunde: pruefeDatei(p)};
  const [bild, laut] = await Promise.all([bilderMessen(datei, quer), lautheit(datei)]), befunde = [...pruefeDatei(p, {quer, dekodierfehler: bild.fehler}), ...pruefeBild(bild)]; let abgleich;
  if (Number(v.nb_frames) && Math.abs(bild.bilder - Number(v.nb_frames)) > 1) befunde.push(F('Export', `nur ${bild.bilder} von ${v.nb_frames} Bildern lesbar`));
  if (p.streams.some((s) => s.codec_type === 'audio')) {
    const st = tonLesen(datei, 48000, 2), n = st.length >> 1, l = new Float32Array(n), r = new Float32Array(n); for (let i = 0; i < n; i++) { l[i] = st[2 * i]; r[i] = st[2 * i + 1]; } befunde.push(...pruefeTon({l, r, rate: 48000, ...laut}));
    if (stimme) { abgleich = vergleicheStimme(tonLesen(datei, 16000), tonLesen(stimme, 16000), 16000); befunde.push(...abgleich.befunde); }
  }
  return {probe: p, quer, dauer: bild.dauer, ...laut, bild, abgleich, befunde: stumm ? befunde.filter((x) => x.bereich !== 'Ton') : befunde};
};
