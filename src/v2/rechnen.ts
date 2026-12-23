import {getBoundingBox, getLength, getPointAtLength, getSubpaths} from '@remotion/paths';

// V2-WERKZEUGE, rechnender Teil: Maße, Daten, Gelenke, Perspektive, Verwandlung. Kein Aussehen, keine Vorgabe.
// Reine Funktionen ohne React, geprüft in tests/v2-werkzeuge.test.ts. Übersicht: docs/V2-WERKZEUGE.md
export type P = [number, number];
export const c01 = (x: number) => Math.min(1, Math.max(0, x));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const mixP = (a: P, b: P, k: number): P => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
const rund = (x: number) => Math.round(x * 100) / 100;
export const pfad = (p: P[], zu = false) => `M${p.map(([x, y]) => `${rund(x)} ${rund(y)}`).join('L')}${zu ? 'Z' : ''}`;

/** Fester „Zufall“ 0…1: gleiche Kennung, gleicher Wert, in jedem Bild und auf jedem Rechner */
export const zufall = (saat: string) => { let h = 2166136261; for (let i = 0; i < saat.length; i++) { h ^= saat.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
/** Ganze Einheiten (Cent, Personen, Häuser) nach Gewichten verteilen. Die Summe stimmt immer, Reste gehen an die größten Nachkommastellen */
export const verteile = (ganz: number, gewichte: number[]): number[] => {
  const s = gewichte.reduce((a, b) => a + b, 0); if (!Number.isInteger(ganz) || ganz < 0 || gewichte.some((g) => !(g >= 0)) || (ganz > 0 && !(s > 0))) throw new Error('verteile(): ganze Zahl ab 0 und Gewichte ab 0, mindestens eines größer 0');
  if (ganz === 0) return gewichte.map(() => 0); const roh = gewichte.map((g) => (ganz * g) / s), aus = roh.map((r) => Math.floor(r + 1e-9)); let rest = ganz - aus.reduce((a, b) => a + b, 0);
  for (const i of roh.map((r, j) => j).sort((x, y) => roh[y] - aus[y] - (roh[x] - aus[x]) || x - y)) { if (rest <= 0) break; if (gewichte[i] > 0) { aus[i]++; rest--; } } return aus;
};
/** Seitenlänge, damit Länge (1), Fläche (2) oder Volumen (3) genau zum Wert passt. Doppelter Wert als Fläche heißt 1,41-fache Seite, nicht doppelte */
export const seiteFuer = (wert: number, bezug: number, seite: number, dim: 1 | 2 | 3 = 2) => { if (wert < 0 || !(bezug > 0)) throw new Error('seiteFuer(): Wert ab 0, Bezug größer 0'); return seite * (wert / bezug) ** (1 / dim); };

// ─── Farbe ────────────────────────────────────────────────────────────────────────────────────────────────
/** Farbe heller (k > 0) oder dunkler (k < 0), k von −1 bis 1. Nimmt #RRGGBB */
export const ton = (hex: string, k: number) => {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error(`ton() braucht #RRGGBB, nicht „${hex}“`);
  const z = k < 0 ? [6, 12, 26] : [255, 250, 238], n = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `#${n.map((v, i) => Math.round(mix(v, z[i], Math.abs(k))).toString(16).padStart(2, '0')).join('')}`;
};

// ─── Daten als Form ───────────────────────────────────────────────────────────────────────────────────────
/** Wert → Bildmaß. Dieselbe Skala für Form, Achse und Beschriftung benutzen, dann passen sie zusammen */
export const skala = (von: P, nach: P) => (v: number) => nach[0] + ((v - von[0]) / (von[1] - von[0])) * (nach[1] - nach[0]);
/** Wert einer Reihe [x, y][] an der Stelle x. stufe = nur echte Datenpunkte, kein Zwischenwert */
export const wertBei = (reihe: P[], x: number, stufe = false) => {
  if (x <= reihe[0][0]) return reihe[0][1];
  const i = reihe.findIndex((p) => p[0] >= x); if (i < 0) return reihe[reihe.length - 1][1];
  const [a, b] = [reihe[i - 1], reihe[i]], k = (x - a[0]) / (b[0] - a[0]);
  return stufe ? (k < 0.5 ? a[1] : b[1]) : mix(a[1], b[1], k);
};
export type Ablesung = {x: number; oben: number; unten: number; abstand: number; bild: {x: number; oben: number; unten: number}; text: string};
/** EINE Ablesestelle für Figur, Messlinie, Kurve und Zahl. Rastet auf dem nächsten echten Datenpunkt ein,
 *  damit nie eine Figur im Mai steht, während die Zahl schon den Oktober nennt. */
export const ablesen = (oben: P[], unten: P[], x: number, sx: (v: number) => number, sy: (v: number) => number, stellen = 1): Ablesung => {
  if (oben.length !== unten.length || oben.some((p, i) => p[0] !== unten[i][0])) throw new Error('ablesen(): beide Reihen brauchen dieselben Zeitpunkte');
  const i = oben.reduce((b, p, j) => (Math.abs(p[0] - x) < Math.abs(oben[b][0] - x) ? j : b), 0), [xx, o] = oben[i], u = unten[i][1];
  return {x: xx, oben: o, unten: u, abstand: o - u, bild: {x: sx(xx), oben: sy(o), unten: sy(u)}, text: (o - u).toLocaleString('de-DE', {minimumFractionDigits: stellen, maximumFractionDigits: stellen})};
};
export const linieAus = (reihe: P[], sx: (v: number) => number, sy: (v: number) => number) => pfad(reihe.map(([x, y]) => [sx(x), sy(y)]));
/** Geschlossene Fläche zwischen zwei Reihen: Raum, Fluss, Schlucht, Gebirge … */
export const flaecheAus = (oben: P[], unten: P[], sx: (v: number) => number, sy: (v: number) => number) => pfad([...oben.map(([x, y]): P => [sx(x), sy(y)]), ...[...unten].reverse().map(([x, y]): P => [sx(x), sy(y)])], true);
/** Teile eines Ganzen maßstäblich auf eine Länge verteilen (Etagen, Schichten, Scheiben). ganzes = Bezugsgröße, sonst die Summe */
export const anteile = (werte: number[], laenge: number, ganzes = werte.reduce((a, b) => a + b, 0)) => {
  if (werte.some((w) => w < 0) || werte.reduce((a, b) => a + b, 0) > ganzes * 1.0001) throw new Error('anteile(): negative Werte oder mehr als das Ganze');
  let von = 0; return werte.map((w) => { const l = (w / ganzes) * laenge, t = {von, laenge: l, bis: von + l, anteil: w / ganzes}; von += l; return t; });
};

// ─── Füllstand und Verwandlung ────────────────────────────────────────────────────────────────────────────
export const kasten = (d: string) => getBoundingBox(d);
/** Umriss in n gleich weit entfernte Punkte zerlegen */
export const umriss = (d: string, n = 160): P[] => { const l = getLength(d); return new Array(n).fill(0).map((_, i) => { const p = getPointAtLength(d, (l * i) / n); if (!p) throw new Error('umriss(): Pfad ohne Länge'); return [p.x, p.y]; }); };
/** Höhe (y), bis zu der eine beliebige Form gefüllt ist, wenn k ihrer FLÄCHE voll ist. Bei Trichter, Flasche oder Dreieck ist das nicht k mal Höhe.
 *  Gilt für eine einzelne geschlossene Form. */
export const fuellhoehe = (d: string, k: number, art: 'flaeche' | 'hoehe' = 'flaeche') => {
  if (getSubpaths(d).length > 1) throw new Error('fuellhoehe(): nur für eine einzelne geschlossene Form');
  const b = getBoundingBox(d); if (art === 'hoehe' || k <= 0 || k >= 1) return mix(b.y2, b.y1, c01(k));
  const p = umriss(d, 400), Z = 400, dy = (b.y2 - b.y1) / Z, breit: number[] = [];
  for (let z = 0; z < Z; z++) { const y = b.y2 - (z + 0.5) * dy, xs: number[] = []; p.forEach((a, i) => { const q = p[(i + 1) % p.length]; if ((a[1] <= y) !== (q[1] <= y)) xs.push(a[0] + ((y - a[1]) / (q[1] - a[1])) * (q[0] - a[0])); }); xs.sort((a, c) => a - c); let w = 0; for (let i = 0; i + 1 < xs.length; i += 2) w += xs[i + 1] - xs[i]; breit.push(w); }
  const ganz = breit.reduce((a, c) => a + c, 0); let s = 0;
  for (let z = 0; z < Z; z++) { if (s + breit[z] >= k * ganz) return b.y2 - (z + (k * ganz - s) / breit[z]) * dy; s += breit[z]; }
  return b.y1;
};
/** Form a wird Form b, beliebige geschlossene Umrisse. Einmal anlegen, dann je Bild aufrufen: const f = verwandle(a, b); <path d={f(k)} /> */
export const verwandle = (a: string, b: string, n = 180) => {
  const A = umriss(a, n), flaeche = (p: P[]) => p.reduce((s, [x, y], i) => { const [u, v] = p[(i + 1) % n]; return s + x * v - u * y; }, 0);
  let B = umriss(b, n); if (Math.sign(flaeche(A)) !== Math.sign(flaeche(B))) B = B.reverse();
  const m = (p: P[]): P => [p.reduce((s, q) => s + q[0], 0) / n, p.reduce((s, q) => s + q[1], 0) / n], ma = m(A), mb = m(B);
  let best = 0, min = Infinity; // Startpunkt so drehen, dass sich die Umrisse nicht verdrehen
  for (let r = 0; r < n; r++) { let s = 0; for (let i = 0; i < n; i += 4) { const q = B[(i + r) % n]; s += (A[i][0] - ma[0] - q[0] + mb[0]) ** 2 + (A[i][1] - ma[1] - q[1] + mb[1]) ** 2; } if (s < min) { min = s; best = r; } }
  return (k: number) => (k <= 0 ? a : k >= 1 ? b : pfad(A.map((p, i) => mixP(p, B[(i + best) % n], k)), true));
};

// ─── Gelenke und Gang ─────────────────────────────────────────────────────────────────────────────────────
/** Zwei Glieder zwischen a und Ziel. Gibt Gelenk und erreichtes Ende zurück. Zu weit entfernte Ziele werden nicht erreicht, das Glied wird nie länger */
export const gelenk = (a: P, ziel: P, l1: number, l2: number, seite: 1 | -1 = 1): {g: P; e: P} => {
  const roh = Math.hypot(ziel[0] - a[0], ziel[1] - a[1]), d = Math.min(l1 + l2 - 0.01, Math.max(Math.abs(l1 - l2) + 0.01, roh)), w = Math.atan2(ziel[1] - a[1], ziel[0] - a[0]);
  const al = Math.acos(Math.min(1, Math.max(-1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))) * seite;
  return {g: [a[0] + Math.cos(w - al) * l1, a[1] + Math.sin(w - al) * l1], e: [a[0] + Math.cos(w) * d, a[1] + Math.sin(w) * d]};
};
/** Fuß beim Gehen, relativ zur Hüfte. weg = zurückgelegte Strecke, schritt = Schrittlänge. Der Standfuß bleibt am Boden stehen und rutscht nicht */
export const fuss = (weg: number, schritt: number, versatz = 0, heben = 0.22): {x: number; y: number; steht: boolean} => {
  const q = ((((weg / (2 * schritt) + versatz) % 1) + 1) % 1), s = schritt / 2;
  if (q < 0.5) return {x: s - q * 2 * schritt, y: 0, steht: true};
  const k = (q - 0.5) * 2, e = k * k * (3 - 2 * k); return {x: mix(-s, s, e), y: -Math.sin(k * Math.PI) * schritt * heben, steht: false};
};

// ─── Perspektive und Kamera ───────────────────────────────────────────────────────────────────────────────
/** Raumpunkt → [x, y, Größe]. Jede Funktion dieser Form ist eine gültige Ansicht, eigene Ansichten sind willkommen */
export type Ansicht = (x: number, y: number, z: number) => [number, number, number];
/** Zentralperspektive. flucht = Fluchtpunkt im Bild, brenn = Abstand (klein = dramatisch, groß = flach) */
export const zentral = (flucht: P, brenn = 1200): Ansicht => (x, y, z) => { const k = brenn / (brenn + z); return [flucht[0] + (x - flucht[0]) * k, flucht[1] + (y - flucht[1]) * k, k]; };
/** Schrägansicht ohne Verkürzung (Modell, Lageplan). winkel in Grad, hoch = Blick von oben 0…1 */
export const schraeg = (mitte: P, winkel = 45, hoch = 0.5, gr = 1): Ansicht => { const w = (winkel * Math.PI) / 180, c = Math.cos(w), s = Math.sin(w); return (x, y, z) => [mitte[0] + (x * c - z * s) * gr, mitte[1] + (y * Math.sqrt(1 - hoch * hoch) - (x * s + z * c) * hoch) * gr, gr]; };
/** Blick senkrecht von oben: z (nach hinten) zeigt im Bild nach oben */
export const vonOben = (mitte: P, gr = 1): Ansicht => (x, _y, z) => [mitte[0] + x * gr, mitte[1] - z * gr, gr];
export type Flaeche = {seite: 'vorn' | 'oben' | 'unten' | 'links' | 'rechts' | 'hinten'; d: string; punkte: P[]};
/** Quader aus einer beliebigen Ansicht. x, y, z = Ecke vorn oben links. Gibt nur sichtbare Seiten; innen = Blick in den Raum hinein (Zimmer, Schacht, Querschnitt) */
export const quader = (an: Ansicht, [x, y, z]: [number, number, number], [b, h, t]: [number, number, number], innen = false): Flaeche[] => {
  const e = (i: number, j: number, k: number): P => { const q = an(x + i * b, y + j * h, z + k * t); return [q[0], q[1]]; };
  const S: [Flaeche['seite'], P[]][] = [['hinten', [e(1, 0, 1), e(0, 0, 1), e(0, 1, 1), e(1, 1, 1)]], ['unten', [e(0, 1, 0), e(1, 1, 0), e(1, 1, 1), e(0, 1, 1)]], ['oben', [e(0, 0, 1), e(1, 0, 1), e(1, 0, 0), e(0, 0, 0)]], ['links', [e(0, 0, 1), e(0, 0, 0), e(0, 1, 0), e(0, 1, 1)]], ['rechts', [e(1, 0, 0), e(1, 0, 1), e(1, 1, 1), e(1, 1, 0)]], ['vorn', [e(0, 0, 0), e(1, 0, 0), e(1, 1, 0), e(0, 1, 0)]]];
  const fl = (p: P[]) => p.reduce((s, [u, v], i) => { const [q, r] = p[(i + 1) % 4]; return s + u * r - q * v; }, 0);
  return S.filter(([, p]) => (innen ? fl(p) < -0.5 : fl(p) > 0.5)).map(([seite, punkte]) => ({seite, punkte, d: pfad(punkte, true)}));
};
export type Fahrt = {t: number; x: number; y: number; z: number; dreh?: number};
const weich = (k: number) => k * k * (3 - 2 * k);
/** Kamerafahrt für jedes Format: Stationen anfahren, zoomen, drehen. mitte = Bildpunkt, an dem die Station liegt. tiefe < 1 = ferne Ebene bewegt sich langsamer */
export const fahrt = (t: number, st: Fahrt[], mitte: P, {tiefe = 1, kurve = weich}: {tiefe?: number; kurve?: (k: number) => number} = {}) => {
  let i = 0; while (i < st.length - 2 && t >= st[i + 1].t) i++;
  const a = st[i], b = st[i + 1] ?? a, k = b === a ? 0 : kurve(c01((t - a.t) / (b.t - a.t))), n = st[0], tief = (v: number, w: number) => mix(w, v, tiefe);
  const x = tief(mix(a.x, b.x, k), n.x), y = tief(mix(a.y, b.y, k), n.y), z = tief(mix(a.z, b.z, k), n.z), d = mix(a.dreh ?? 0, b.dreh ?? 0, k);
  return `translate(${rund(mitte[0])} ${rund(mitte[1])}) rotate(${rund(d)}) scale(${Math.round(z * 1e4) / 1e4}) translate(${rund(-x)} ${rund(-y)})`;
};
