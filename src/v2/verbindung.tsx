import React from 'react';
import {useStil, useUid} from './form';
import {anteile, c01, mix, mixP, P, pfad} from './rechnen';

// V2-WERKZEUGE: Verbindungen. Bänder, Kabel, Flüsse zwischen Punkten, die sich bewegen dürfen. Übersicht: docs/V2-WERKZEUGE.md
// Jede Verbindung ist eine Punktfolge (P[]). Farbe, Dicke und Machart kommen vom Video: <path d={weich(p)} />, <Form d={bandform(p, 40)} />, eigene Glieder mit bei().

// ─── Linie aus Punkten ────────────────────────────────────────────────────────────────────────────────────
/** Weiche Linie durch alle Punkte */
export const weich = (p: P[]) => { const r = (v: number) => Math.round(v * 100) / 100; if (p.length < 3) return pfad(p); return `M${r(p[0][0])} ${r(p[0][1])}` + p.slice(1).map((q, i) => { const a = p[i], v = p[i - 1] ?? a, n = p[i + 2] ?? q; return `C${r(a[0] + (q[0] - v[0]) / 6)} ${r(a[1] + (q[1] - v[1]) / 6)} ${r(q[0] - (n[0] - a[0]) / 6)} ${r(q[1] - (n[1] - a[1]) / 6)} ${r(q[0])} ${r(q[1])}`; }).join(''); };
/** Maßband für eine Punktfolge: bei(k) = Ort und Richtung, teil(a, b) = Stück davon. k von 0 bis 1 nach Länge */
export const strecke = (p: P[]) => {
  if (p.length < 2) throw new Error('strecke(): mindestens zwei Punkte');
  const l = [0]; p.slice(1).forEach((q, i) => l.push(l[i] + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]))); const ganz = l[l.length - 1];
  const bei = (k: number) => { const z = c01(k) * ganz; let i = 1; while (i < p.length - 1 && l[i] < z) i++; const s = l[i] - l[i - 1] || 1, a = p[i - 1], b = p[i]; return {p: mixP(a, b, (z - l[i - 1]) / s), winkel: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI}; };
  return {laenge: ganz, bei, teil: (a: number, b: number): P[] => { const [u, v] = [c01(a), c01(b)]; return v <= u ? [] : [bei(u).p, ...p.filter((_, i) => l[i] > u * ganz + 1e-6 && l[i] < v * ganz - 1e-6), bei(v).p]; }};
};
/** Band mit Breite als geschlossener Umriss, für <Form> oder Masken. breite darf sich über die Länge ändern */
export const bandform = (p: P[], breite: number | ((k: number) => number)) => {
  if (p.length < 2) return ''; const n = p.length - 1, b = (i: number) => (typeof breite === 'number' ? breite : breite(i / n)) / 2;
  const s = (z: 1 | -1) => p.map((q, i): P => { const a = p[Math.max(0, i - 1)], c = p[Math.min(n, i + 1)], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; return [q[0] - ((c[1] - a[1]) / l) * b(i) * z, q[1] + ((c[0] - a[0]) / l) * b(i) * z]; });
  return `${weich(s(1))}L${weich(s(-1).reverse()).slice(1)}Z`;
};
/** Geschwungener Weg von a nach b, der in Richtung ra startet und in Richtung rb ankommt (Grad, 0 = rechts, 90 = unten). zug = wie weit er ausholt */
export const bogen = (a: P, b: P, ra: number, rb = ra, zug = 0.45, n = 40): P[] => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) * zug, r = Math.PI / 180, u: P = [a[0] + Math.cos(ra * r) * d, a[1] + Math.sin(ra * r) * d], v: P = [b[0] - Math.cos(rb * r) * d, b[1] - Math.sin(rb * r) * d]; return Array.from({length: n + 1}, (_, i) => { const k = i / n; return mixP(mixP(mixP(a, u, k), mixP(u, v, k), k), mixP(mixP(u, v, k), mixP(v, b, k), k), k); }); };

// ─── Gewicht und Trägheit ─────────────────────────────────────────────────────────────────────────────────
/** Etwas hängt mit Feder an einer Bahn und kommt nach. bahn(t) = Ort zur Zeit t in Sekunden, hz = Schwingungen je Sekunde, daempf 0 schwingt ewig … 1 schwingt nicht.
 *  Rechnet jedes Bild neu aus der Bahn, dadurch immer gleich, auch beim Rendern in Stücken. fenster = so viele Sekunden zurück (Bewegung davor gilt als abgeklungen) */
export const traege = (bahn: (t: number) => P, t: number, {hz = 1.4, daempf = 0.25, fenster = 4}: {hz?: number; daempf?: number; fenster?: number} = {}): P => {
  const w = hz * Math.PI * 2, n = Math.round(fenster * 120), h = 1 / 120; let x = bahn(t - n * h), v: P = [0, 0];
  for (let i = 1; i <= n; i++) { const z = bahn(t - (n - i) * h), a: P = [w * w * (z[0] - x[0]) - 2 * daempf * w * v[0], w * w * (z[1] - x[1]) - 2 * daempf * w * v[1]]; v = [v[0] + a[0] * h, v[1] + a[1] * h]; x = [x[0] + v[0] * h, x[1] + v[1] * h]; }
  return x;
};
/** Kabel oder Schnur mit fester Länge zwischen zwei Punkten. Hängt durch, solange Luft ist, und ist gerade, wenn der Abstand die Länge erreicht.
 *  zug 0 locker … 1 straff, zuKurz = um so viel ist der Abstand größer als das Kabel: dann reißt es, oder etwas muss nachgeben. schwung = seitlicher Versatz der Mitte (aus traege) */
export const kabel = (a: P, b: P, laenge: number, schwung: P = [0, 0], n = 24): {p: P[]; zug: number; zuKurz: number} => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]), bau = (h: number) => Array.from({length: n + 1}, (_, i): P => { const k = i / n, q = 4 * k * (1 - k); return [mix(a[0], b[0], k) + schwung[0] * q, mix(a[1], b[1], k) + (h + schwung[1]) * q]; });
  if (d >= laenge) return {p: [a, b], zug: 1, zuKurz: d - laenge};
  let lo = 0, hi = laenge; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (strecke(bau(m)).laenge < laenge) lo = m; else hi = m; }
  return {p: bau(lo), zug: d / laenge, zuKurz: 0};
};
/** Band, das einem bewegten Kopf nachläuft wie ein Schal: Jeder Punkt war vorher dort, wo der Kopf war. laenge in px. ruhe = Punkte, die davor schon liegen (vom Kopf weg) */
export const schleppe = (bahn: (t: number) => P, t: number, laenge: number, ruhe: P[] = [], glatt = 5): P[] => {
  const p: P[] = [bahn(t)]; let rest = laenge; const zu = (q: P) => { const l = p[p.length - 1], d = Math.hypot(q[0] - l[0], q[1] - l[1]); if (d < 6) return; if (d >= rest) { p.push(mixP(l, q, rest / d)); rest = 0; } else { p.push(q); rest -= d; } };
  for (let i = 1; rest > 0 && t - i / 60 >= 0; i++) zu(bahn(t - i / 60));
  for (const q of ruhe) if (rest > 0) { const l = p[p.length - 1], m = Math.ceil(Math.hypot(q[0] - l[0], q[1] - l[1]) / 24); for (let j = 1; j <= m && rest > 0; j++) zu(mixP(l, q, j / m)); }
  if (p.length < 2) p.push([p[0][0], p[0][1] + 0.01]);
  const s = strecke(p), N = Math.max(8, Math.round(s.laenge / 22)); let q = Array.from({length: N + 1}, (_, i) => s.bei(i / N).p);
  for (let g = 0; g < glatt; g++) q = q.map((x, i) => (i === 0 || i === N ? x : [(q[i - 1][0] + 2 * x[0] + q[i + 1][0]) / 4, (q[i - 1][1] + 2 * x[1] + q[i + 1][1]) / 4]));
  return q;
};
/** Verbindung reißt an der Stelle (0…1): zwei Enden schnellen zurück und fallen. k 0 heil … 1 ganz auseinander */
export const reisse = (p: P[], stelle: number, k: number, {zurueck = 0.35, fall = 160}: {zurueck?: number; fall?: number} = {}): [P[], P[]] => {
  if (k <= 0) return [strecke(p).teil(0, stelle), strecke(p).teil(stelle, 1)]; const s = strecke(p), q = c01(k), haeng = (t: P[]) => t.map((x, i): P => { const w = i / Math.max(1, t.length - 1); return [x[0], x[1] + fall * q * q * w * w]; });
  const n = 20, st = (a: number, b: number) => Array.from({length: n + 1}, (_, i) => s.bei(mix(a, b, i / n)).p), e = 1 - (1 - q) ** 3;
  return [haeng(st(0, stelle * (1 - zurueck * e))), haeng(st(1, stelle + (1 - stelle) * zurueck * e)).reverse()];
};

// ─── Fluss ────────────────────────────────────────────────────────────────────────────────────────────────
export type Paket = {i: number; k: number};
/** Einzelne Stücke wandern nacheinander. Zählt exakt: wartend + unterwegs + angekommen = anzahl, zu jedem Zeitpunkt. dauer = Sekunden für den Weg */
export const pakete = (t: number, {anzahl, ab = 0, abstand, dauer}: {anzahl: number; ab?: number; abstand: number; dauer: number}) => { const unterwegs: Paket[] = []; let da = 0; for (let i = 0; i < anzahl; i++) { const k = (t - ab - i * abstand) / dauer; if (k >= 1) da++; else if (k >= 0) unterwegs.push({i, k}); } return {unterwegs, angekommen: da, wartend: anzahl - da - unterwegs.length}; };
/** Endloser Takt entlang einer Verbindung, für Strom, Nachricht, laufende Kosten. tempo in Längen je Sekunde, negativ = Gegenrichtung */
export const takt = (t: number, anzahl: number, tempo: number): Paket[] => Array.from({length: anzahl}, (_, i) => ({i, k: ((((i / anzahl + t * tempo) % 1) + 1) % 1)}));
/** Kommt an, prallt an der Stelle ab und bleibt davor liegen. Überschreitet die Stelle nie. rueck = Weite des ersten Rückpralls */
export const abprall = (t: number, {ab = 0, dauer = 0.8, stelle = 1, rueck = 0.25, hz = 1.1}: {ab?: number; dauer?: number; stelle?: number; rueck?: number; hz?: number} = {}) => { const d = t - ab; if (d <= 0) return {k: 0, getroffen: false, wucht: 0}; if (d < dauer) return {k: stelle * (d / dauer) ** 1.6, getroffen: false, wucht: 0}; const z = d - dauer; return {k: stelle - rueck * Math.abs(Math.sin(z * hz * Math.PI)) * Math.exp(-2.2 * z), getroffen: true, /** 1 beim Aufprall, klingt ab */ wucht: Math.exp(-9 * z)}; };
/** Ein Strom teilt sich: Die Breiten verhalten sich exakt wie die Werte und liegen an der Quelle lückenlos nebeneinander. Werte 0 ergeben breite 0.
 *  von = Mitte der Quelle, breite = Breite des ganzen Stroms, ra = Richtung in Grad. ganzes = Bezugsgröße, wenn nicht alles gezeigt wird */
export const teileStrom = (von: P, breite: number, ziele: {p: P; wert: number; richtung?: number}[], ra = 0, {ganzes, zug = 0.45, gerade = 0}: {ganzes?: number; zug?: number; gerade?: number} = {}) => { const r = (ra * Math.PI) / 180; return anteile(ziele.map((z) => z.wert), breite, ganzes).map((t, i) => { const m = (t.von + t.bis) / 2 - breite / 2, a: P = [von[0] - Math.sin(r) * m, von[1] + Math.cos(r) * m], g: P = [a[0] + Math.cos(r) * gerade, a[1] + Math.sin(r) * gerade]; return {p: [...(gerade > 0 ? [a, mixP(a, g, 0.5)] : []), ...bogen(g, ziele[i].p, ra, ziele[i].richtung ?? ra, zug)], breite: t.laenge, anteil: t.anteil}; }); };

// ─── Etwas an der Verbindung ──────────────────────────────────────────────────────────────────────────────
/** Zeichnung an der Stelle k. dreht = folgt der Richtung, sonst aufrecht. kopfueber verhindern: dreht="lesbar" */
export const An: React.FC<{p: P[]; k: number; dreht?: boolean | 'lesbar'; versatz?: number; children: React.ReactNode}> = ({p, k, dreht = false, versatz = 0, children}) => { const {p: q, winkel: w} = strecke(p).bei(k), l = dreht === 'lesbar' && Math.abs(w) > 90 ? w + 180 : w, r = (w * Math.PI) / 180; return <g transform={`translate(${(q[0] - Math.sin(r) * versatz).toFixed(2)} ${(q[1] + Math.cos(r) * versatz).toFixed(2)})${dreht ? ` rotate(${l.toFixed(2)})` : ''}`}>{children}</g>; };
/** Schrift läuft auf der Verbindung mit. ab = Startstelle 0…1 (bewegen lassen = Schrift wandert). Läuft die Linie überwiegend nach links, wird sie umgedreht, damit nichts auf dem Kopf steht */
export const Bandschrift: React.FC<{p: P[]; g: number; f: string; ab?: number; dick?: number; eng?: number; mitte?: boolean; o?: number; children: string}> = ({p, g, f, ab = 0, dick = 800, eng = 0.02, mitte, o = 1, children}) => { const id = useUid(), schrift = useStil().schrift, q = p[p.length - 1][0] < p[0][0] ? [...p].reverse() : p; return p.length < 2 ? null : <g opacity={o}><path id={id} d={weich(q)} fill="none" /><text fontFamily={schrift} fontWeight={dick} fontSize={g} letterSpacing={`${eng}em`} fill={f} dy={g * 0.35} textAnchor={mitte ? 'middle' : 'start'}><textPath href={`#${id}`} startOffset={`${(mitte ? 0.5 + ab : ab) * 100}%`}>{children}</textPath></text></g>; };
