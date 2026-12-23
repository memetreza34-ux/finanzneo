import React from 'react';
import {useUid} from './form';
import {anteile, c01, mix, P, pfad, zufall} from './rechnen';

// V2-WERKZEUGE: Zustandswechsel. Verblassen, freilegen, befallen, zerlegen. Wirkt auf jede Zeichnung. Übersicht: docs/V2-WERKZEUGE.md
// Form wird Form: verwandle() in rechnen.ts. Neue Szene durch eine Öffnung: Uebergang in form.tsx.
export type Kasten = {x: number; y: number; b: number; h: number};

/** Etwas verliert Farbe oder wird zum leeren Umriss. Was darin gezeichnet ist, bleibt frei.
 *  grau = Farbe geht, Form bleibt · flaeche = wird einfarbig (Schatten, Lücke, Erinnerung) · umriss = nur die Außenlinie bleibt. k 0…1 */
export const Verblassen: React.FC<{k: number; zu?: 'grau' | 'flaeche' | 'umriss'; f?: string; w?: number; /** Restdeckung der Fläche bei umriss */ rest?: number; children: React.ReactNode}> = ({k, zu = 'grau', f = '#FFFFFF', w = 5, rest = 0, children}) => {
  const id = useUid(), q = c01(k); if (q <= 0) return <g>{children}</g>;
  if (zu === 'grau') return <g filter={`url(#${id})`}><filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB"><feColorMatrix type="saturate" values={String(1 - q)} /></filter>{children}</g>;
  const deck = zu === 'flaeche' ? 1 : rest;
  return <g filter={`url(#${id})`}><filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
    <feFlood floodColor={f} result="farbe" /><feComposite in="farbe" in2="SourceAlpha" operator="in" result="voll" /><feComponentTransfer in="voll" result="fl"><feFuncA type="linear" slope={q * deck} /></feComponentTransfer>
    <feComponentTransfer in="SourceGraphic" result="alt"><feFuncA type="linear" slope={1 - q} /></feComponentTransfer>
    {zu === 'umriss' && <><feMorphology in="SourceAlpha" operator="dilate" radius={w} result="dick" /><feComposite in="farbe" in2="dick" operator="in" result="dickF" /><feComposite in="dickF" in2="SourceAlpha" operator="out" result="rand0" /><feComponentTransfer in="rand0" result="rand"><feFuncA type="linear" slope={Math.min(1, q * 1.6)} /></feComponentTransfer></>}
    <feMerge><feMergeNode in="fl" /><feMergeNode in="alt" />{zu === 'umriss' && <feMergeNode in="rand" />}</feMerge></filter>{children}</g>;
};

// ─── Ränder, die wandern: Masken für <Uebergang maske={…}> ────────────────────────────────────────────────
/** Kante zieht über die Fläche: bei 0 nichts, bei 1 alles. winkel = Laufrichtung in Grad (0 nach rechts, 90 nach unten).
 *  rau = Unregelmäßigkeit in px (0 = Lineal), zacken = Anzahl; glatt = weiche Welle (Wasser, Licht) statt Riss (Papier, Putz) */
export const kante = ({x, y, b, h}: Kasten, {winkel = 0, rau = 0, zacken = 14, glatt = false, saat = 'kante'}: {winkel?: number; rau?: number; zacken?: number; glatt?: boolean; saat?: string} = {}) => (k: number) => {
  const r = (winkel * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r), m: P = [x + b / 2, y + h / 2], L = (Math.abs(b * c) + Math.abs(h * s)) / 2, Q = (Math.abs(b * s) + Math.abs(h * c)) / 2 + 4, v = mix(-L - rau, L + rau, c01(k)), pkt = (u: number, q: number): P => [m[0] + u * c - q * s, m[1] + u * s + q * c], n = glatt ? zacken * 8 : zacken;
  const rand = Array.from({length: n + 1}, (_, i) => { const w = glatt ? Math.sin((i / n) * zacken * 1.9 + zufall(saat) * 6 + k * 5) * 0.6 + Math.sin((i / n) * zacken * 0.8 + 2) * 0.4 : zufall(`${saat}${i}`) * 2 - 1; return pkt(v + w * rau, mix(-Q, Q, i / n)); });
  return pfad([pkt(-L - rau - 4, -Q), ...rand, pkt(-L - rau - 4, Q)], true);
};
/** Flecken wachsen, bis alles bedeckt ist (Rost, Schimmel, Tauwetter, Gerücht). n = Zahl der Herde. ab = feste Startpunkte statt Zufall */
export const flecken = ({x, y, b, h}: Kasten, {n = 7, saat = 'fleck', ab, rau = 0.18}: {n?: number; saat?: string; ab?: P[]; rau?: number} = {}) => {
  const herd = ab ?? Array.from({length: n}, (_, i): P => [x + zufall(`${saat}x${i}`) * b, y + zufall(`${saat}y${i}`) * h]); let weit = 0;
  for (let i = 0; i <= 16; i++) for (let j = 0; j <= 16; j++) weit = Math.max(weit, Math.min(...herd.map(([u, v]) => Math.hypot(x + (b * i) / 16 - u, y + (h * j) / 16 - v))));
  const R = (weit + Math.max(b, h) / 32) / (1 - rau); // so groß, dass am Ende wirklich nichts frei bleibt
  return (k: number) => herd.map(([u, v], i) => { const st = i === 0 ? 0 : zufall(`${saat}t${i}`) * 0.35, r = R * c01((c01(k) - st) / (1 - st)); const n1 = 2 + (i % 3), ph = zufall(`${saat}p${i}`) * 6.28; return r < 0.5 ? '' : pfad(Array.from({length: 96}, (_, j): P => { const w = (j / 96) * Math.PI * 2, z = r * (1 + rau * (0.45 * Math.sin(n1 * w + ph) + 0.3 * Math.sin((n1 + 3) * w + ph * 2) + 0.25 * Math.sin((n1 + 8) * w - ph))); return [u + Math.cos(w) * z, v + Math.sin(w) * z]; }), true); }).join('');
};

// ─── Zerlegen ─────────────────────────────────────────────────────────────────────────────────────────────
const flaecheVon = (p: P[]) => Math.abs(p.reduce((s, [u, v], i) => { const [a, c] = p[(i + 1) % p.length]; return s + u * c - a * v; }, 0)) / 2;
const mitteVon = (p: P[]): P => { let f = 0, u = 0, v = 0; p.forEach(([x, y], i) => { const [a, c] = p[(i + 1) % p.length], z = x * c - a * y; f += z; u += (x + a) * z; v += (y + c) * z; }); return Math.abs(f) < 1e-6 ? p[0] : [u / (3 * f), v / (3 * f)]; };
export type Stueck = {p: P[]; mitte: P; flaeche: number};
const stueck = (p: P[]): Stueck => ({p, mitte: mitteVon(p), flaeche: flaecheVon(p)});
/** Rechteck exakt nach Werten zerschneiden (Aktiensplit, Anteile, Raten). quer = Schnitte waagerecht */
export const schnitte = ({x, y, b, h}: Kasten, werte: number[], quer = false): Stueck[] => anteile(werte, quer ? h : b).filter((t) => t.laenge > 0).map((t) => stueck(quer ? [[x, y + t.von], [x + b, y + t.von], [x + b, y + t.bis], [x, y + t.bis]] : [[x + t.von, y], [x + t.bis, y], [x + t.bis, y + h], [x + t.von, y + h]]));
/** Rechteck in n unregelmäßige Scherben, lückenlos. Die Stücke sind verschieden groß: nicht als Anteile verkaufen. Bis etwa 80 */
export const scherben = ({x, y, b, h}: Kasten, n: number, saat = 'scherbe'): Stueck[] => {
  const s = Math.max(1, Math.round(Math.sqrt((n * b) / h))), z = Math.ceil(n / s), keim = Array.from({length: n}, (_, i): P => [x + (((i % s) + 0.15 + zufall(`${saat}x${i}`) * 0.7) / s) * b, y + ((Math.floor(i / s) + 0.15 + zufall(`${saat}y${i}`) * 0.7) / z) * h]);
  return keim.map((a, i) => keim.reduce<P[]>((zelle, q, j) => { if (i === j) return zelle; const n1 = q[0] - a[0], n2 = q[1] - a[1], d = (q[0] ** 2 + q[1] ** 2 - a[0] ** 2 - a[1] ** 2) / 2, w = (p: P) => p[0] * n1 + p[1] * n2 - d; return zelle.flatMap((p, l) => { const o = zelle[(l + 1) % zelle.length], u = w(p), v = w(o), t = u / (u - v), sch: P = [mix(p[0], o[0], t), mix(p[1], o[1], t)]; return u <= 0 ? (v <= 0 ? [p] : [p, sch]) : v <= 0 ? [sch] : []; }); }, [[x, y], [x + b, y], [x + b, y + h], [x, y + h]])).filter((p) => p.length > 2).map(stueck);
};
/** Zeichnung liegt in Stücken und bewegt sich stückweise. lage(i, stück) = Versatz, Drehung, Größe, Deckkraft um die eigene Mitte. Alles auf 0 = heil, ohne sichtbare Fugen */
export const Zerlegt: React.FC<{teile: Stueck[]; lage: (i: number, s: Stueck) => {dx?: number; dy?: number; dreh?: number; gr?: number; o?: number}; rand?: string; randW?: number; drauf?: (i: number, s: Stueck) => React.ReactNode; children: React.ReactNode}> = ({teile, lage, rand, randW = 4, drauf, children}) => {
  const id = useUid(), l = teile.map((s, i) => lage(i, s)); if (!drauf && l.every((v) => !v.dx && !v.dy && !v.dreh && (v.gr ?? 1) === 1 && (v.o ?? 1) === 1)) return <g>{children}</g>;
  return <g>{teile.map((s, i) => { const {dx = 0, dy = 0, dreh = 0, gr = 1, o = 1} = l[i], d = pfad(s.p, true), [u, v] = s.mitte; return o <= 0 || gr <= 0 ? null : <g key={i} opacity={o} transform={`translate(${(u + dx).toFixed(2)} ${(v + dy).toFixed(2)}) rotate(${dreh.toFixed(2)}) scale(${gr.toFixed(4)}) translate(${(-u).toFixed(2)} ${(-v).toFixed(2)})`}><clipPath id={`${id}${i}`}><path d={d} stroke="black" /></clipPath><g clipPath={`url(#${id}${i})`}>{children}</g>{rand && <path d={d} fill="none" stroke={rand} strokeWidth={randW} strokeLinejoin="round" />}{drauf?.(i, s)}</g>; })}</g>;
};
