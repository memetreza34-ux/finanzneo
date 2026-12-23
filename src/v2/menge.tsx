import React from 'react';
import {c01, mix, P, umriss, verteile, zufall} from './rechnen';

// V2-WERKZEUGE: Mengen. Viele Dinge ordnen, teilen, aussortieren, zusammenführen. Jedes Ding behält seine Nummer. Übersicht: docs/V2-WERKZEUGE.md
// Hier steht nur, WO ein Ding ist und wie groß und sichtbar. Wie es aussieht, zeichnet das Video.

/** Zustand einer Menge: Eintrag i gehört immer demselben Ding. gr = Größe, o = Deckkraft, dreh in Grad */
export type Ding = {p: P; gr: number; o: number; dreh: number};
export type Zustand = Ding[];
/** Aus Plätzen wird ein Zustand. je = Abweichungen einzelner Dinge */
export const stelle = (plaetze: P[], je?: (i: number) => Partial<Ding>): Zustand => plaetze.map((p, i) => ({p, gr: 1, o: 1, dreh: 0, ...je?.(i)}));

// ─── Plätze ───────────────────────────────────────────────────────────────────────────────────────────────
/** Geordnet in Reihen um die Mitte. unordnung 0…1 rückt jedes Ding leicht vom Platz, ohne dass sich Nachbarn mit Durchmesser < 0,6 × abstand berühren */
export const raster = (n: number, spalten: number, abstand: number | P, mitte: P = [0, 0], unordnung = 0, saat = 'raster'): P[] => {
  if (spalten < 1) throw new Error('raster(): mindestens eine Spalte');
  const [ax, ay] = typeof abstand === 'number' ? [abstand, abstand] : abstand, reihen = Math.ceil(n / spalten);
  return Array.from({length: n}, (_, i): P => [mitte[0] + ((i % spalten) - (Math.min(n, spalten) - 1) / 2) * ax + (zufall(`${saat}x${i}`) - 0.5) * 0.4 * ax * unordnung, mitte[1] + (Math.floor(i / spalten) - (reihen - 1) / 2) * ay + (zufall(`${saat}y${i}`) - 0.5) * 0.4 * ay * unordnung]);
};
/** Runder Haufen, wächst von der Mitte nach außen. Nachbarn haben etwa den Abstand „abstand“ */
export const haufen = (n: number, abstand: number, mitte: P = [0, 0], stauch = 1): P[] => Array.from({length: n}, (_, i): P => { const r = abstand * 0.62 * Math.sqrt(i + 0.5), w = i * 2.399963; return [mitte[0] + Math.cos(w) * r, mitte[1] + Math.sin(w) * r * stauch]; });
/** Ringe um eine Mitte (Stadion, Tisch, Kreislauf). Plätze gleichmäßig nach Umfang verteilt; radien = innen, außen; ellipse = Höhe durch Breite */
export const ringe = (n: number, anzahl: number, [innen, aussen]: P, mitte: P = [0, 0], ellipse = 1): P[] => {
  const r = Array.from({length: anzahl}, (_, i) => (anzahl === 1 ? innen : mix(innen, aussen, i / (anzahl - 1)))), je = verteile(n, r);
  return r.flatMap((R, z) => Array.from({length: je[z]}, (_, i): P => { const w = ((i + (z % 2) / 2) / je[z]) * Math.PI * 2 - Math.PI / 2; return [mitte[0] + Math.cos(w) * R, mitte[1] + Math.sin(w) * R * ellipse]; }));
};
/** n Plätze gleichmäßig in einer beliebigen Form (Karte, Buchstabe, Flasche …). Teuer: einmal vor der Szene oder in useMemo berechnen */
export const inForm = (d: string, n: number): P[] => {
  if (n <= 0) return [];
  const u = umriss(d, 240), xs = u.map((p) => p[0]), ys = u.map((p) => p[1]), [x1, x2, y1, y2] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const drin = ([x, y]: P) => { let z = false; u.forEach((a, i) => { const b = u[(i + 1) % u.length]; if ((a[1] > y) !== (b[1] > y) && x < a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0])) z = !z; }); return z; };
  const gitter = (a: number) => { const p: P[] = [], h = a * 0.866; let r = 0; for (let y = y1 + h / 2; y < y2; y += h, r++) for (let x = x1 + (r % 2 ? a : a / 2); x < x2; x += a) if (drin([x, y])) p.push([x, y]); return p; };
  let lo = 0, hi = Math.max(x2 - x1, y2 - y1); // größter Abstand, bei dem noch alle hineinpassen
  for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if ((x2 - x1) * (y2 - y1) / (m * m) < n * 60 && gitter(m).length >= n) lo = m; else if ((x2 - x1) * (y2 - y1) / (m * m) >= n * 60) lo = m; else hi = m; }
  const g = gitter(lo), rand = (p: P) => Math.min(...u.map((q) => Math.hypot(q[0] - p[0], q[1] - p[1])));
  // Überzählige Plätze fallen am Rand weg, nie mitten in der Form
  const bleibt = new Set(g.map((p, i): P => [i, rand(p)]).sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, n).map((x) => x[0])); return g.filter((_, i) => bleibt.has(i));
};
/** Gruppen: gruppe[i] = Gruppe des Dings i, platz(g, anzahl) liefert die Plätze der Gruppe. Leere Gruppen sind erlaubt.
 *  von = bisherige Plätze: Dann bekommt jedes Ding einen Platz auf seiner Seite, die Wege kreuzen sich kaum */
export const gruppiere = (gruppe: number[], platz: (g: number, anzahl: number) => P[], von?: P[]): P[] => {
  const aus: P[] = new Array(gruppe.length);
  for (const g of [...new Set(gruppe)].sort((a, b) => a - b)) {
    const wer = gruppe.map((x, i) => (x === g ? i : -1)).filter((i) => i >= 0), ziel = platz(g, wer.length);
    if (ziel.length < wer.length) throw new Error(`gruppiere(): Gruppe ${g} hat ${wer.length} Dinge, aber nur ${ziel.length} Plätze`);
    if (!von) { wer.forEach((i, j) => { aus[i] = ziel[j]; }); continue; }
    const fegen = <T,>(a: T[], o: (t: T) => P) => { const s = [...a].sort((p, q) => o(p)[0] - o(q)[0]), z = Math.max(1, Math.ceil(Math.sqrt(s.length))); return Array.from({length: Math.ceil(s.length / z)}, (_, i) => s.slice(i * z, i * z + z).sort((p, q) => o(p)[1] - o(q)[1])).flat(); };
    const w = fegen(wer, (i) => von[i]), p = fegen(ziel.slice(0, wer.length), (x) => x); w.forEach((i, j) => { aus[i] = p[j]; });
  }
  return aus;
};
/** Wie viele von n Dingen auf jeden Anteil entfallen, Summe immer genau n. verloren = Anteile über null, für die kein ganzes Ding übrig bleibt: dann mehr Dinge nehmen oder es sagen */
export const zaehle = (werte: number[], n: number) => { const s = werte.reduce((a, b) => a + b, 0), anzahl = verteile(n, werte); return {anzahl, gruppe: anzahl.flatMap((a, g) => new Array<number>(a).fill(g)), abweichung: Math.max(...anzahl.map((a, i) => Math.abs(a / n - werte[i] / s))), verloren: werte.map((w, i) => (w > 0 && anzahl[i] === 0 ? i : -1)).filter((i) => i >= 0)}; };

// ─── Bewegung ─────────────────────────────────────────────────────────────────────────────────────────────
const sanft = (k: number) => k * k * (3 - 2 * k);
/** Zustand a wird Zustand b. staffel 0…0,95 = wie weit die Dinge nacheinander starten, folge(i) 0…1 = wer zuerst, bogen = seitlicher Ausschlag als Anteil des Wegs */
export const bewege = (a: Zustand, b: Zustand, k: number, {staffel = 0.4, folge, bogen = 0, kurve = sanft}: {staffel?: number; folge?: (i: number) => number; bogen?: number; kurve?: (k: number) => number} = {}): Zustand => {
  if (a.length !== b.length) throw new Error(`bewege(): ${a.length} Dinge werden nicht zu ${b.length}. Verschwinden heißt o = 0, nicht löschen`);
  if (k <= 0) return a; if (k >= 1) return b;
  const st = Math.min(0.95, Math.max(0, staffel));
  return a.map((x, i) => { const y = b[i], q = kurve(c01((k - c01(folge ? folge(i) : zufall(`b${i}`)) * st) / (1 - st))), dx = y.p[0] - x.p[0], dy = y.p[1] - x.p[1], s = Math.sin(q * Math.PI) * bogen; return {p: [x.p[0] + dx * q - dy * s, x.p[1] + dy * q + dx * s], gr: mix(x.gr, y.gr, q), o: mix(x.o, y.o, q), dreh: mix(x.dreh, y.dreh, q)}; });
};
/** Einzelne hervorheben: gewählte größer, der Rest tritt zurück */
export const hervor = (z: Zustand, wer: (i: number) => boolean, k: number, {gr = 1.6, rest = 0.25}: {gr?: number; rest?: number} = {}): Zustand => (k <= 0 ? z : z.map((x, i) => (wer(i) ? {...x, gr: x.gr * mix(1, gr, k)} : {...x, o: x.o * mix(1, rest, k)})));
/** Zeichnet jedes Ding. vorn = diese Dinge zuletzt, also obenauf. Geprüft mit 1000 Dingen, für mehrere tausend punkte() nehmen */
export const Menge: React.FC<{z: Zustand; vorn?: (i: number) => boolean; teil: (i: number, d: Ding) => React.ReactNode}> = ({z, vorn, teil}) => {
  const ein = (d: Ding, i: number) => (d.o <= 0.004 || d.gr <= 0.004 ? null : <g key={i} transform={`translate(${d.p[0].toFixed(2)} ${d.p[1].toFixed(2)})${d.dreh ? ` rotate(${d.dreh.toFixed(2)})` : ''}${d.gr === 1 ? '' : ` scale(${d.gr.toFixed(4)})`}`} opacity={d.o < 1 ? d.o : undefined}>{teil(i, d)}</g>);
  return <g>{z.map((d, i) => (vorn?.(i) ? null : ein(d, i)))}{vorn && z.map((d, i) => (vorn(i) ? ein(d, i) : null))}</g>;
};
/** Sehr große Mengen als EIN Pfad runder Punkte: <path d={punkte(z)} stroke=… strokeWidth=… strokeLinecap="round" />. Je Farbe ein Aufruf mit wer */
export const punkte = (z: Zustand, wer: (i: number) => boolean = () => true) => z.map((d, i) => (wer(i) && d.o > 0.004 ? `M${d.p[0].toFixed(1)} ${d.p[1].toFixed(1)}h.01` : '')).join('');

// ─── Zufallsmodell ────────────────────────────────────────────────────────────────────────────────────────
/** Wer bleibt übrig, wenn jede Runde jeder mit Wahrscheinlichkeit p weiterkommt? EIN gewürfelter Durchlauf und getrennt davon der Erwartungswert.
 *  Im Bild nie verwechseln: „übrig“ ist dieser eine Durchlauf, „erwartet“ der Durchschnitt sehr vieler. Eine andere saat gibt ein anderes, gleich gültiges Ergebnis */
export const auslese = (n: number, runden: number, p = 0.5, saat = 'auslese') => {
  const raus = Array.from({length: n}, (_, i) => { for (let r = 1; r <= runden; r++) if (zufall(`${saat}-${i}-${r}`) >= p) return r; return Infinity; });
  return {/** Runde, in der Ding i ausscheidet */ raus, uebrig: Array.from({length: runden + 1}, (_, r) => raus.filter((x) => x > r).length), erwartet: Array.from({length: runden + 1}, (_, r) => n * p ** r)};
};
