import React from 'react';
import BREITEN from './inter-breiten.json';
import {useStil, useUid} from './form';
import {c01, mix, type P} from './rechnen';

// V2-WERKZEUGE: Dokumente als Teil der Szene. Gesetz, Vertrag, Geschäftsbericht, Meldung. Übersicht: docs/V2-WERKZEUGE.md
// Zwei Wege: echter Ausschnitt als Bild (Bildausschnitt) oder Wortlaut als Text (setze). Beide liefern Rechtecke, mit denen die Szene weiterarbeitet:
// markieren, heranholen, herausheben oder in ein Bild verwandeln. Papier, Tisch, Leinwand und Farben bestimmt allein die Szene.
export type Kasten = {x: number; y: number; b: number; h: number};
type Dick = 400 | 600 | 700 | 800;
/** Textbreite für Inter in px, ohne Browser und in jedem Bild gleich. Unbekannte Zeichen zählen wie ein „n“ */
export const textbreite = (s: string, g: number, dick: Dick = 400) => { const t = (BREITEN as Record<string, Record<string, number>>)[dick]; let b = 0; for (const z of s) b += t[z] ?? t.n; return (b * g) / 1000; };

// ─── Wortlaut ─────────────────────────────────────────────────────────────────────────────────────────────
const glatt = (s: string) => s.replace(/\s+/g, ' ').trim();
/** Kürzen, ohne den Sinn zu fälschen: Jede Stelle muss wörtlich und in dieser Reihenfolge im Original stehen. Auslassungen werden als […] sichtbar.
 *  Geprüft wird nur gegen den übergebenen Text. Ob der selbst stimmt, aktuell ist und die Kürzung den Zusammenhang wahrt, prüft ein Mensch am Original */
export const auszug = (original: string, stellen: string[]) => { const o = glatt(original); let ab = 0, aus = ''; stellen.forEach((roh, i) => { const s = glatt(roh), j = o.indexOf(s, ab); if (!s || j < 0) throw new Error(`auszug(): „${s}“ steht so nicht (oder nicht in dieser Reihenfolge) im Original`); const dazwischen = o.slice(ab, j).trim() !== ''; aus += `${i ? ' ' : ''}${dazwischen ? '[…] ' : ''}${s}`; ab = j + s.length; }); return o.slice(ab).trim() ? `${aus} […]` : aus; };
export type Satzspiegel = {zeilen: {text: string; x: number; y: number; b: number; ab: number}[]; g: number; dick: Dick; hoehe: number; text: string; /** Rechtecke der Fundstelle, eines je Zeile. Wirft, wenn der Wortlaut fehlt oder mehrfach vorkommt (dann treffer angeben) */ finde: (wort: string, treffer?: number) => Kasten[]};
/** Text in Zeilen setzen. y der ersten Grundlinie = y + g. Bricht nur zwischen Wörtern um */
export const setze = (roh: string, {x = 0, y = 0, breite, g, dick = 400, zeile = 1.45}: {x?: number; y?: number; breite: number; g: number; dick?: Dick; zeile?: number}): Satzspiegel => {
  const text = glatt(roh), zeilen: Satzspiegel['zeilen'] = []; let ab = 0, z = '';
  const fertig = () => { zeilen.push({text: z, x, y: y + g + zeilen.length * g * zeile, b: textbreite(z, g, dick), ab}); ab += z.length + 1; };
  for (const w of text.split(' ')) { if (textbreite(w, g, dick) > breite) throw new Error(`setze(): „${w}“ passt nicht in ${breite} px`); const n = z ? `${z} ${w}` : w; if (z && textbreite(n, g, dick) > breite) { fertig(); z = w; } else z = n; } if (z) fertig();
  return {zeilen, g, dick, text, hoehe: g + (zeilen.length - 1) * g * zeile + g * 0.3, finde: (wort, treffer) => {
    const w = glatt(wort), orte: number[] = []; for (let i = text.indexOf(w); w && i >= 0; i = text.indexOf(w, i + 1)) orte.push(i);
    if (!orte.length) throw new Error(`finde(): „${w}“ steht nicht im Text`); if (orte.length > 1 && treffer === undefined) throw new Error(`finde(): „${w}“ kommt ${orte.length}-mal vor, treffer angeben`);
    const a = orte[treffer ?? 0]; if (a === undefined) throw new Error('finde(): so viele Treffer gibt es nicht'); const e = a + w.length;
    return zeilen.flatMap((l) => { const s = Math.max(a, l.ab) - l.ab, t = Math.min(e, l.ab + l.text.length) - l.ab; if (t <= s) return []; return [{x: l.x + textbreite(l.text.slice(0, s), g, dick), y: l.y - g * 0.86, b: textbreite(l.text.slice(s, t), g, dick), h: g * 1.12}]; });
  }};
};
/** Zeichnet den gesetzten Text. textLength hält ihn genau auf der gerechneten Breite, damit Markierungen sitzen */
export const Wortlaut: React.FC<{satz: Satzspiegel; f?: string; o?: number}> = ({satz, f = '#1B2430', o = 1}) => { const schrift = useStil().schrift; return <g fontFamily={schrift} fontWeight={satz.dick} fontSize={satz.g} fill={f} opacity={o}>{satz.zeilen.map((z, i) => <text key={i} x={z.x} y={z.y} textLength={z.b.toFixed(2)} lengthAdjust="spacing">{z.text}</text>)}</g>; };
/** Fortschritt k (0…1) auf mehrere Zeilen verteilen, gleich schnell je Pixel: für Markierungen, die mitlesen */
export const mitlesen = (k: number, stellen: Kasten[]) => { const s = stellen.reduce((a, r) => a + r.b, 0); let v = c01(k) * s; return stellen.map((r) => { const t = c01(v / r.b); v -= r.b; return Math.max(0, t); }); };
export const huelle = (r: Kasten[], rand = 0): Kasten => { if (!r.length) throw new Error('huelle(): keine Rechtecke'); const x = Math.min(...r.map((k) => k.x)) - rand, y = Math.min(...r.map((k) => k.y)) - rand; return {x, y, b: Math.max(...r.map((k) => k.x + k.b)) + rand - x, h: Math.max(...r.map((k) => k.y + k.h)) + rand - y}; };

// ─── Heranholen ───────────────────────────────────────────────────────────────────────────────────────────
export type Lage = {s: number; x: number; y: number};
/** Ausschnitt so groß wie möglich und mittig ins Ziel legen, ohne Verzerrung */
export const einpassen = (was: Kasten, ziel: Kasten): Lage => { if (!(was.b > 0 && was.h > 0)) throw new Error('einpassen(): Ausschnitt ohne Größe'); const s = Math.min(ziel.b / was.b, ziel.h / was.h); return {s, x: ziel.x + ziel.b / 2 - (was.x + was.b / 2) * s, y: ziel.y + ziel.h / 2 - (was.y + was.h / 2) * s}; };
/** Vom Ganzen zur Stelle: gleichmäßig vergrößern, der feste Punkt bleibt stehen, nichts schlingert */
export const zwischenlage = (a: Lage, b: Lage, k: number): Lage => { const s = a.s * (b.s / a.s) ** k, q = Math.abs(b.s - a.s) < 1e-6 ? k : (s - a.s) / (b.s - a.s); return {s, x: mix(a.x, b.x, q), y: mix(a.y, b.y, q)}; };
export const lagePunkt = (l: Lage, [x, y]: P): P => [l.x + x * l.s, l.y + y * l.s];
export const lageKasten = (l: Lage, r: Kasten): Kasten => ({x: l.x + r.x * l.s, y: l.y + r.y * l.s, b: r.b * l.s, h: r.h * l.s});
export const lageText = (l: Lage) => `translate(${l.x.toFixed(2)} ${l.y.toFixed(2)}) scale(${l.s.toFixed(5)})`;
/** Ist Schrift dieser Größe am Ende auf dem Handy lesbar? Hochformat ab 34 px, quer ab 26 px (Bildmaße 1080 × 1920 und 1920 × 1080) */
export const lesbar = (g: number, l: Lage, quer = false) => g * l.s >= (quer ? 26 : 34);

/** Echter Ausschnitt eines Belegbilds: nur dieses Rechteck, an seiner Stelle im Original. bild = Pixelmaß der Datei. Zum Herausheben ein zweites Mal mit eigener Lage zeichnen */
export const Bildausschnitt: React.FC<{src: string; bild: P; von?: Kasten; o?: number; misch?: 'multiply' | 'screen'}> = ({src, bild, von, o = 1, misch}) => { const id = useUid(), r = von ?? {x: 0, y: 0, b: bild[0], h: bild[1]}; if (r.x < 0 || r.y < 0 || r.x + r.b > bild[0] + 0.5 || r.y + r.h > bild[1] + 0.5) throw new Error('Bildausschnitt: liegt außerhalb des Bildes'); return <g opacity={o} style={misch && {mixBlendMode: misch}}><clipPath id={id}><rect x={r.x} y={r.y} width={r.b} height={r.h} /></clipPath><image href={src} width={bild[0]} height={bild[1]} clipPath={`url(#${id})`} /></g>; };
