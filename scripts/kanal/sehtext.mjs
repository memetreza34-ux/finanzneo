// Was steht wirklich im fertigen Film? Liest Bilder aus der MP4 und vergleicht Zahlen, Wörter, Ränder und Größe. Benutzt von abnahme.mjs.
// Texterkennung verliest sich. Deshalb gibt es hier nur Warnungen, nie Fehler. Regeln: docs/QUALITAETSKONTROLLE.md
import {spawn, spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {existsSync, mkdirSync, readdirSync, readFileSync, rmSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {findeZahlen} from './zahlen.mjs';

const W = (bereich, text, von, bis = von) => ({art: 'warnung', bereich, text, von, bis});
const QUELLE = join(dirname(fileURLToPath(import.meta.url)), 'schrift.swift');
/** Übersetzt das Leseprogramm einmal je Fassung. null: hier nicht möglich (kein macOS oder kein swiftc) */
export const leser = (tmp) => {
  if (process.platform !== 'darwin') return null; const p = join(tmp, `schrift-${createHash('sha256').update(readFileSync(QUELLE)).digest('hex').slice(0, 10)}`); if (existsSync(p)) return p;
  return spawnSync('swiftc', ['-O', '-module-cache-path', join(tmp, 'swift-cache'), QUELLE, '-o', p], {encoding: 'utf8', env: {...process.env, TMPDIR: tmp}}).status === 0 ? p : null;
};
export const unbekannt = (programm, text) => { try { return JSON.parse(spawnSync(programm, ['--text'], {input: text, encoding: 'utf8'}).stdout); } catch { return null; } };
const lies = (programm, dateien) => new Promise((gut) => { const p = spawn(programm, dateien); let t = ''; p.stdout.on('data', (d) => { t += d; }); p.on('error', () => gut([])); p.on('close', () => { try { gut(t.trim().split('\n').filter(Boolean).map((z) => JSON.parse(z))); } catch { gut([]); } }); }); // Fehlende Bilder zählt abnahme.mjs nach
/** @returns {Promise<{t: number, zeilen: {t: string, x: number, y: number, b: number, h: number, c: number}[]}[]>} */
export const filmtexte = async (programm, film, {schritt = 1, ziel}) => {
  rmSync(ziel, {recursive: true, force: true}); mkdirSync(ziel, {recursive: true}); spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', film, '-an', '-vf', `select='isnan(prev_selected_t)+gte(t-prev_selected_t\\,${schritt - 0.01})'`, '-fps_mode', 'passthrough', '-q:v', '3', join(ziel, '%04d.jpg')]);
  const alle = readdirSync(ziel).filter((x) => x.endsWith('.jpg')).sort().map((x) => join(ziel, x)), teile = [0, 1, 2].map((k) => alle.filter((_, i) => i % 3 === k)).filter((x) => x.length);
  return (await Promise.all(teile.map((x) => lies(programm, x)))).flat().map((b) => ({t: (Number(/(\d+)\.jpg$/.exec(b.bild)[1]) - 1) * schritt, bild: b.bild, zeilen: b.zeilen})).sort((a, b) => a.t - b.t);
};

/** Englische Schreibweise („5,199.32“) und Lücken („10 000 EUR“) deutsch lesen, sonst entstehen falsche Zahlen */
export const deutsch = (t) => t.replace(/\b\d{1,3}(?:,\d{3})+(?:\.\d+)?\b/g, (m) => (m.includes('.') || (m.match(/,/g) ?? []).length > 1 ? m.replaceAll(',', '§').replace('.', ',').replaceAll('§', '.') : m)).replace(/(?<![\d.,])(\d+)\.(\d{1,2})(?![\d.])/g, '$1,$2').replace(/\b(\d{1,3})[ \u00a0\u202f](?=\d{3}\b)/g, '$1.');
const JAHR = (n) => !n.einheit && n.wert % 1 === 0 && n.wert >= 1900 && n.wert <= 2100;
const wort = (x) => x.toLowerCase().replace(/[^a-zäöüß0-9]/g, '');
const gleich = (a, b) => Math.abs(a.wert - b.wert) < 1e-6 * Math.max(1, Math.abs(b.wert)) || Math.abs(a.wert + b.wert) < 1e-6 * Math.max(1, Math.abs(b.wert));
/** Fasst aufeinanderfolgende Fundstellen zusammen. merkmal → [{von, bis, …}] */
const strecken = (funde, schritt) => { const aus = new Map(); for (const f of funde) { const l = aus.get(f.schluessel) ?? [], z = l.at(-1); if (z && f.t - z.bis <= schritt * 1.5) { if (f.t > z.bis) z.mal++; z.bis = f.t; } else l.push({...f, von: f.t, bis: f.t, mal: 1}); aus.set(f.schluessel, l); } return [...aus.values()].flat(); };

/**
 * @param {object} e bilder aus filmtexte, belegt = Skript, Quellen, Titel, Beschreibung und Bildcode als Text, worte = timing.json
 */
export const pruefeTexte = ({bilder, schritt = 1, belegt = '', worte = [], quer = false, untertitel = false}) => {
  const aus = [], bekannt = findeZahlen(deutsch(belegt)), zahlen = [], rand = [], klein = [], hoehe = quer ? 1080 : 1920;
  for (const {t, zeilen} of bilder) for (const z of zeilen) {
    for (const n of findeZahlen(deutsch(z.t))) { if (!n.einheit && (Math.abs(n.wert) < 32 || n.artikel)) continue; if (/^[A-Za-zÄÖÜäöüß]/.test(n.roh)) continue; if (!bekannt.some((b) => gleich(b, n) && (!b.einheit || !n.einheit || b.einheit === n.einheit))) zahlen.push({schluessel: `${n.wert} ${n.einheit}`, t, roh: n.roh.trim(), zeile: z.t, jahr: JAHR(n), sicher: z.c >= 0.5}); }
    if (wort(z.t).length < 4) continue; const merk = wort(z.t).slice(0, 12);
    if (z.c >= 0.5 && (z.x < 0.004 || z.x + z.b > 0.996)) rand.push({schluessel: merk, t, zeile: z.t});
    if (z.c >= 0.5 && z.h * hoehe < (quer ? 20 : 22)) klein.push({schluessel: merk, t, zeile: z.t, px: Math.round(z.h * hoehe)});
  }
  // Zähler laufen durch: Nur Zahlen, die stehen bleiben, liest der Zuschauer
  const ohne = new Map(); for (const z of strecken(zahlen, schritt)) if (z.mal >= (z.sicher ? 2 : 3)) ohne.set(z.schluessel, [...(ohne.get(z.schluessel) ?? []), z]);
  const liste = [...ohne.values()], zeigt = (l) => l.map((z) => `„${z[0].roh}“ (${Math.round(z[0].von)} s)`).join(', '), jahre = liste.filter((z) => z[0].jahr), rest = liste.filter((z) => !z[0].jahr);
  if (rest.length) aus.push({...W('Zahlen', `im Bild, aber weder im Skript noch in quellen.md: ${zeigt(rest)}`), werte: rest.map((z) => z[0].roh)});
  if (jahre.length) aus.push(W('Zahlen', `Jahreszahlen nur im Bild: ${zeigt(jahre)}`));
  for (const z of strecken(rand, schritt)) if (z.mal >= 2) aus.push(W('Bildausschnitt', `Text berührt den Bildrand, abgeschnitten? „${z.zeile}“`, z.von, z.bis));
  const k = strecken(klein, schritt).filter((z) => z.mal >= 2); if (k.length) aus.push(W('Lesbarkeit', `${k.length}× sehr kleine Schrift, am Handy kaum lesbar, z. B. „${k[0].zeile}“`, k[0].von, k[0].bis));
  if (untertitel && worte.length) {
    // Nur Bilder, in denen gesprochen wird, zählen. Drei hintereinander ohne ein gesprochenes Wort im Bild sind auffällig
    // Gezählt wird dort, wo der Film seine Untertitel meistens zeigt. Sonst würde ein gleiches Wort in einem Beleg die Lücke verdecken
    const sprechend = bilder.flatMap(({t, zeilen}) => { const da = worte.filter((w) => w.s <= t && w.e >= t - 0.05).map((w) => wort(w.w)).filter((w) => w.length > 2); return da.length ? [{t, hoehen: zeilen.filter((z) => z.t.trim().split(/\s+/).length <= 5 && da.some((w) => wort(z.t).includes(w.slice(0, Math.max(3, w.length - 2))))).map((z) => z.y)}] : []; });
    const alle = sprechend.flatMap((x) => x.hoehen), band = alle.map((y) => [y, alle.filter((x) => Math.abs(x - y) < 0.05).length]).sort((x, y) => y[1] - x[1])[0]?.[0];
    let lauf = []; const melden = () => { if (lauf.length >= 3) aus.push(W('Untertitel', 'gesprochene Wörter stehen nicht im Bild: Untertitel fehlt oder läuft versetzt', lauf[0], lauf.at(-1))); lauf = []; };
    for (const {t, hoehen} of sprechend) if (hoehen.some((y) => Math.abs(y - band) < 0.05)) melden(); else lauf.push(t);
    melden();
  }
  return aus;
};

/** Steht die auffälligste Zahl von Cover und Titel auch im Video? */
export const pruefeVersprechen = ({titel = '', cover = '', gesprochen = ''}) => {
  const da = findeZahlen(gesprochen), aus = [];
  for (const [n, t] of [['Titel', titel], ['Cover', cover]]) for (const z of findeZahlen(t)) if ((z.einheit || Math.abs(z.wert) >= 32) && !da.some((d) => gleich(d, z))) aus.push(W('Titel und Cover', `„${z.roh.trim()}“ im ${n} kommt im gesprochenen Text nicht vor`));
  return aus;
};

const EIGENE = new Set(['finanzneo', 'dispo', 'dispos', 'dispozins', 'dispozinsen', 'factsheet', 'destatis', 'bpb', 'bafin', 'etf', 'etfs', 'msci']);
/** Unbekannte Wörter ohne Links, Hashtags, Zahlwörter und Kanalwörter. Nur Hinweise: Namen und Fachwörter kennt das Wörterbuch nicht */
export const rechtschreibung = (programm, text) => {
  const rein = text.split('\n').filter((z) => !/^\s*#/.test(z)).join('\n').replace(/https?:\S+|#\S+|\|+/g, ' '), u = unbekannt(programm, rein); if (!u) return null;
  return [...new Set(u)].filter((w) => !EIGENE.has(w.toLowerCase()) && !w.split('-').every((x) => EIGENE.has(x.toLowerCase())) && !findeZahlen(w).length && !/^(?:zwanzig|zweitausend)/i.test(w));
};
/** Auf dem Cover verliert die Texterkennung manchmal Umlautpunkte: „Anderungen“ gilt als richtig, wenn es „Änderungen“ gibt */
export const coverwoerter = (programm, text) => (rechtschreibung(programm, text) ?? []).filter((w) => ![['A', 'Ä'], ['O', 'Ö'], ['U', 'Ü'], ['a', 'ä'], ['o', 'ö'], ['u', 'ü']].some(([a, b]) => w.includes(a) && unbekannt(programm, w.replace(a, b))?.length === 0));
