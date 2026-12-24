import type {Kasten} from './dokument';
import {c01, mix, P} from './rechnen';

// V2-WERKZEUGE: Kamera und Schnitt. Übersicht: docs/V2-WERKZEUGE.md
// Rechnet nur, wo die Kamera steht und was sie zeigt. Ob es überhaupt eine Fahrt braucht, entscheidet das Video: Eine stehende Kamera ist der Normalfall, kein Mangel.
/** x/y = Weltpunkt, der auf der Bildmitte liegt. z = Vergrößerung. dreh in Grad */
export type Blick = {x: number; y: number; z: number; dreh?: number};
/** t = Ankunft. halt = so lange stehen bleiben (s). durch = ohne Anhalten hindurchfahren */
export type Station = Blick & {t: number; halt?: number; durch?: boolean};
const sanft = (k: number) => k * k * k * (k * (k * 6 - 15) + 10);
/** Zwischen zwei Blicken. Die Vergrößerung wächst gleichmäßig fürs Auge, und ein Punkt im Bild bleibt dabei ruhig stehen: kein Wegrutschen des Ziels wie beim getrennten Zoomen und Schwenken */
export const blickZwischen = (a: Blick, b: Blick, k: number): Blick => {
  if (!(a.z > 0 && b.z > 0)) throw new Error('blickZwischen(): z muss größer 0 sein');
  const z = a.z * (b.z / a.z) ** k, q = Math.abs(Math.log(b.z / a.z)) < 1e-4 ? k : (1 / a.z - 1 / z) / (1 / a.z - 1 / b.z);
  return {x: mix(a.x, b.x, q), y: mix(a.y, b.y, q), z, dreh: mix(a.dreh ?? 0, b.dreh ?? 0, k)};
};
/** Kamerafahrt durch Stationen. Anders als fahrt(): kann stehen bleiben (halt), durchfahren (durch) und zoomt ohne Rutschen. fahrt() bleibt für bestehende Szenen */
export const blickfahrt = (t: number, st: Station[], kurve: (k: number) => number = sanft): Blick => {
  if (!st.length) throw new Error('blickfahrt(): keine Station');
  st.forEach((s, i) => { if (i && s.t <= st[i - 1].t + (st[i - 1].halt ?? 0)) throw new Error(`blickfahrt(): Station ${i + 1} beginnt, bevor Station ${i} zu Ende ist`); });
  let i = 0; while (i < st.length - 1 && t >= st[i + 1].t) i++;
  const a = st[i], b = st[i + 1], ab = a.t + (a.halt ?? 0); if (!b || t <= ab) return {x: a.x, y: a.y, z: a.z, dreh: a.dreh ?? 0};
  const k = c01((t - ab) / (b.t - ab)); if (!a.durch && !b.durch) return blickZwischen(a, b, kurve(k));
  // Durchfahrt: Hermite mit der Geschwindigkeit, die Vor- und Nachstation vorgeben. Begrenzt, damit nichts über das Ziel schießt
  const v = (f: (s: Station) => number, j: number) => { const p = st[j - 1], m = st[j], n = st[j + 1]; if (!m.durch || !p || !n) return 0; const l = (f(m) - f(p)) / (m.t - p.t - (p.halt ?? 0)), r = (f(n) - f(m)) / (n.t - m.t); return l * r <= 0 ? 0 : Math.sign(l) * Math.min(3 * Math.min(Math.abs(l), Math.abs(r)), Math.abs(l + r) / 2); };
  const d = b.t - ab, h = (f: (s: Station) => number) => { const k2 = k * k, k3 = k2 * k; return (2 * k3 - 3 * k2 + 1) * f(a) + (k3 - 2 * k2 + k) * d * v(f, i) + (3 * k2 - 2 * k3) * f(b) + (k3 - k2) * d * v(f, i + 1); };
  return {x: h((s) => s.x), y: h((s) => s.y), z: Math.exp(h((s) => Math.log(s.z))), dreh: h((s) => s.dreh ?? 0)};
};
/** transform für alles, was in der Welt liegt */
export const sicht = (b: Blick, mitte: P) => `translate(${mitte[0]} ${mitte[1]}) rotate(${(b.dreh ?? 0).toFixed(3)}) scale(${b.z.toFixed(5)}) translate(${(-b.x).toFixed(3)} ${(-b.y).toFixed(3)})`;
/** Weltpunkt → Bildpunkt, z. B. für Schrift, die nicht mitwachsen soll */
export const aufBild = (b: Blick, mitte: P, [x, y]: P): P => { const w = ((b.dreh ?? 0) * Math.PI) / 180, dx = (x - b.x) * b.z, dy = (y - b.y) * b.z; return [mitte[0] + dx * Math.cos(w) - dy * Math.sin(w), mitte[1] + dx * Math.sin(w) + dy * Math.cos(w)]; };
/** Welcher Teil der Welt ist zu sehen? Damit prüfen, ob die Zeichnung bis an den Rand reicht */
export const sichtfeld = (b: Blick, mitte: P, [B, H]: P): Kasten => { const w = (-(b.dreh ?? 0) * Math.PI) / 180, e = [[0, 0], [B, 0], [B, H], [0, H]].map(([x, y]): P => { const dx = x - mitte[0], dy = y - mitte[1]; return [b.x + (dx * Math.cos(w) - dy * Math.sin(w)) / b.z, b.y + (dx * Math.sin(w) + dy * Math.cos(w)) / b.z]; }), X = e.map((p) => p[0]), Y = e.map((p) => p[1]); return {x: Math.min(...X), y: Math.min(...Y), b: Math.max(...X) - Math.min(...X), h: Math.max(...Y) - Math.min(...Y)}; };
export const innen = (a: Kasten, b: Kasten, luft = 0) => a.x >= b.x + luft && a.y >= b.y + luft && a.x + a.b <= b.x + b.b - luft && a.y + a.h <= b.y + b.h - luft;
/** Blick, der einen Ausschnitt der Welt in ein Feld des Bildes setzt */
export const blickAuf = (was: Kasten, feld: Kasten, mitte: P): Blick => { if (!(was.b > 0 && was.h > 0)) throw new Error('blickAuf(): Ausschnitt ohne Größe'); const z = Math.min(feld.b / was.b, feld.h / was.h); return {z, x: was.x + was.b / 2 - (feld.x + feld.b / 2 - mitte[0]) / z, y: was.y + was.h / 2 - (feld.y + feld.h / 2 - mitte[1]) / z}; };

/** Ebene in echter Tiefe. ab = Abstand hinter (+) oder vor (−) der Hauptebene, in Kameraabständen bei z = 1. Gezeichnet wird jede Ebene so, wie sie bei z = 1 aussehen soll.
 *  z wirkt als Heranfahren: Nahes wächst schneller als Fernes und liegt irgendwann hinter der Kamera (dann null, nicht zeichnen). So fährt man durch Türen */
export const ebene = (b: Blick, ab: number, mitte: P, start: P = mitte): {t: string; s: number} | null => {
  const d = 1 + ab, weg = 1 / b.z + ab; if (d <= 0) throw new Error('ebene(): liegt schon bei z = 1 hinter der Kamera'); if (weg <= 0.02) return null;
  const s = d / weg, x = mitte[0] - (b.x - start[0]) / weg - start[0] * s, y = mitte[1] - (b.y - start[1]) / weg - start[1] * s;
  return {s, t: `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(5)})`};
};
/** Vergrößerung, bei der die Kamera genau in der Ebene ab steht: ab hier ist sie durch */
export const durchfahrt = (ab: number) => { if (ab >= 0) throw new Error('durchfahrt(): nur Ebenen vor der Hauptebene'); return -1 / ab; };

/** Kamera folgt einem Weg: ruhiger als das Ding selbst (weich = Zeitfenster in s) und mit Vorausblick (vor = s). Zittern und Ecken im Weg kommen nicht ins Bild */
export const folge = (weg: (t: number) => P, t: number, {weich = 0.6, vor = 0.1, n = 24}: {weich?: number; vor?: number; n?: number} = {}): P => {
  let x = 0, y = 0, g = 0; for (let i = 0; i <= n; i++) { const q = (i / n) * 2 - 1, w = (1 - q * q) ** 2, p = weg(t + vor + (q * weich) / 2); x += p[0] * w; y += p[1] * w; g += w; } return [x / g, y / g];
};

/** Harte Schnitte: ab = Anfang jeder Einstellung. nr, eigene Zeit t und Anteil k */
export const einstellung = (t: number, ab: number[], ende: number) => { ab.forEach((a, i) => { if (a >= (ab[i + 1] ?? ende)) throw new Error('einstellung(): Schnitte nicht in der Reihenfolge'); }); let nr = 0; while (nr < ab.length - 1 && t >= ab[nr + 1]) nr++; const e = ab[nr + 1] ?? ende; return {nr, t: Math.max(0, t - ab[nr]), dauer: e - ab[nr], k: c01((t - ab[nr]) / (e - ab[nr]))}; };
/** Match Cut: Blick der neuen Szene, bei dem ihr Ding genau dort und so groß steht wie das alte Ding im letzten Bild. alt = Kasten im Bild, neu = Kasten in der neuen Welt. fehler = Abweichung der Seitenverhältnisse, über 0,1 springt die Form sichtbar */
export const anschluss = (alt: Kasten, neu: Kasten, mitte: P): Blick & {fehler: number} => ({...blickAuf(neu, alt, mitte), dreh: 0, fehler: Math.abs(Math.log(alt.b / alt.h / (neu.b / neu.h)))});

/** Bleibt ein Text während der Fahrt lesbar? feld = Bereich ohne Bedienfelder. Zählt die Zeit am Stück, in der er ganz im Feld, groß genug und langsam genug ist. Hilfswert, ersetzt nicht den Blick auf das Bild: Ob kopfstehender oder verdeckter Text lesbar ist, weiß er nicht */
export const leseruhe = (blick: (t: number) => Blick, mitte: P, text: Kasten, feld: Kasten, {von, bis, hoehe, min = 34, tempo = 60, fps = 30}: {von: number; bis: number; /** Schriftgröße in der Welt */ hoehe: number; min?: number; /** px je Sekunde */ tempo?: number; fps?: number}) => {
  // Alle vier Ecken einzeln: Bei gedrehter Kamera liegt der Text sonst scheinbar im Feld, obwohl eine Ecke hinausragt
  const ecken = (t: number) => { const b = blick(t); return ([[0, 0], [1, 0], [1, 1], [0, 1]] as P[]).map(([u, v]) => aufBild(b, mitte, [text.x + u * text.b, text.y + v * text.h])); };
  const drin = (e: P[]) => e.every(([x, y]) => x >= feld.x - 1e-6 && y >= feld.y - 1e-6 && x <= feld.x + feld.b + 1e-6 && y <= feld.y + feld.h + 1e-6);
  let am = 0, best = 0, schnell = 0;
  for (let i = Math.round(von * fps); i < Math.round(bis * fps); i++) { const t = i / fps, a = ecken(t), b = ecken(t + 1 / fps), v = Math.max(...a.map((p, j) => Math.hypot(b[j][0] - p[0], b[j][1] - p[1]))) * fps, da = drin(a); if (da) schnell = Math.max(schnell, v); if (da && v <= tempo && blick(t).z * hoehe >= min) { am++; best = Math.max(best, am); } else am = 0; }
  return {sekunden: best / fps, schnellste: schnell};
};
