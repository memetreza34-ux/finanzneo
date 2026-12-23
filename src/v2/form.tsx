import React, {createContext, useContext, useId} from 'react';
import {FONT} from '../brand/fonts';
import {fuellhoehe, kasten, P, ton} from './rechnen';

// V2-WERKZEUGE: Flächen, Licht, Schatten, Füllstand, Übergang. Übersicht: docs/V2-WERKZEUGE.md
// Das Aussehen kommt vom Video: <Stil> stellt Licht und Kontur für alles darin ein, jede Form darf davon abweichen.
export type StilWerte = {/** Farbe der Kontur, null = keine */ kontur: string | null; /** Konturstärke */ w: number; /** Richtung, aus der das Licht kommt, als Versatz in px */ licht: P; /** Stärke der Schattenseite 0…1 */ tiefe: number; schrift: string};
/** Ausgangswerte: die vertraute V2-Zeichnung. Kein Standard, nur ein Anfang */
export const V2: StilWerte = {kontur: '#03110B', w: 7, licht: [-12, -10], tiefe: 0.3, schrift: FONT.body};
const Ctx = createContext<StilWerte>(V2);
export const useStil = () => useContext(Ctx);
export const Stil: React.FC<Partial<StilWerte> & {children: React.ReactNode}> = ({children, ...x}) => <Ctx.Provider value={{...useStil(), ...x}}>{children}</Ctx.Provider>;
export const useUid = () => `v${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

type Strich = {kontur?: string | null; w?: number};
/** Geschlossene Fläche mit Licht- und Schattenseite. f = Farbe oder url(#verlauf), s = Schattenton (sonst berechnet), children = Zeichnung auf der Fläche (wird beschnitten) */
export const Form: React.FC<Strich & {d: string; f: string; s?: string; licht?: P; glanz?: string; children?: React.ReactNode}> = ({d, f, s, licht, glanz, children, ...x}) => {
  const st = useStil(), id = useUid(), k = x.kontur === undefined ? st.kontur : x.kontur, w = x.w ?? st.w, [lx, ly] = licht ?? st.licht, schatten = s ?? (f.startsWith('#') ? ton(f, -st.tiefe) : f), flach = schatten === f || (!lx && !ly);
  return (
    <g>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill={flach ? f : schatten} />
      <g clipPath={`url(#${id})`}>{!flach && <path d={d} fill={f} transform={`translate(${lx} ${ly})`} />}{children}</g>
      {glanz && <path d={glanz} stroke="white" strokeWidth={Math.max(4, w * 1.1)} fill="none" strokeLinecap="round" opacity={0.5} />}
      {k && <path d={d} fill="none" stroke={k} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />}
    </g>
  );
};
/** Mehrere Rundstriche als ein Körper mit gemeinsamer Außenkontur (Finger, Arme, Schläuche, Äste). teile = [Pfad, Dicke, Farbe?] */
export const Strang: React.FC<Strich & {teile: [string, number, string?][]; f: string; ende?: 'round' | 'butt'}> = ({teile, f, ende = 'round', ...x}) => {
  const st = useStil(), k = x.kontur === undefined ? st.kontur : x.kontur, w = x.w ?? st.w;
  return <g fill="none" strokeLinecap={ende} strokeLinejoin="round">{k && teile.map(([d, b], i) => <path key={i} d={d} stroke={k} strokeWidth={b + w * 2} />)}{teile.map(([d, b, c], i) => <path key={`f${i}`} d={d} stroke={c ?? f} strokeWidth={b} />)}</g>;
};
export const rund = (x: number, y: number, b: number, h: number, r: number | [number, number, number, number] = 14) => { const [a, c, e, g] = Array.isArray(r) ? r : [r, r, r, r]; return `M${x + a} ${y}H${x + b - c}Q${x + b} ${y} ${x + b} ${y + c}V${y + h - e}Q${x + b} ${y + h} ${x + b - e} ${y + h}H${x + g}Q${x} ${y + h} ${x} ${y + h - g}V${y + a}Q${x} ${y} ${x + a} ${y}Z`; };
export const Text: React.FC<{x: number; y: number; g: number; f?: string; a?: 'start' | 'middle' | 'end'; dick?: number; eng?: number; o?: number; children: React.ReactNode}> = ({x, y, g, f = 'white', a = 'middle', dick = 900, eng = -0.03, o = 1, children}) => <text x={x} y={y} textAnchor={a} fontFamily={useStil().schrift} fontWeight={dick} fontSize={g} letterSpacing={`${eng}em`} fill={f} opacity={o}>{children}</text>;

/** Farbverlauf. stufen = [Stelle, Farbe, Deckkraft?], benutzen mit f={`url(#${id})`} */
export const Verlauf: React.FC<{id: string; stufen: [number, string, number?][]; winkel?: number; rund?: [number, number, number]}> = ({id, stufen, winkel = 90, rund: r}) => {
  const s = stufen.map(([o, c, a = 1], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a} />), w = (winkel * Math.PI) / 180, c = Math.cos(w) / 2, q = Math.sin(w) / 2;
  return <defs>{r ? <radialGradient id={id} cx={r[0]} cy={r[1]} r={r[2]}>{s}</radialGradient> : <linearGradient id={id} x1={0.5 - c} y1={0.5 - q} x2={0.5 + c} y2={0.5 + q}>{s}</linearGradient>}</defs>;
};
/** Schlagschatten eines beliebigen Motivs auf dem Boden (Nullpunkt = Standpunkt). neig = Richtung, lang = Länge (kleiner = Mittag, größer = Abend), weich in px */
export const Schlagschatten: React.FC<{neig?: number; lang?: number; weich?: number; farbe?: string; o?: number; children: React.ReactNode}> = ({neig = 40, lang = 0.4, weich = 0, farbe = '#03110B', o = 0.35, children}) => {
  const id = useUid();
  return <g opacity={o}><filter id={id} x="-60%" y="-60%" width="220%" height="220%"><feFlood floodColor={farbe} /><feComposite in2="SourceAlpha" operator="in" />{weich > 0 && <feGaussianBlur stdDeviation={weich} />}</filter><g transform={`matrix(1 0 ${-Math.tan((neig * Math.PI) / 180) * lang} ${-lang} 0 0)`}><g filter={`url(#${id})`}>{children}</g></g></g>;
};
/** Lichtkegel von einem Punkt auf eine Strecke (Lampe, Fenster, Scheinwerfer) */
export const Lichtkegel: React.FC<{von: P; a: P; b: P; farbe?: string; o?: number; breite?: number}> = ({von, a, b, farbe = '#FFE3AE', o = 0.4, breite = 20}) => { const id = useUid(), lx = b[0] - a[0], ly = b[1] - a[1], l = Math.hypot(lx, ly) || 1, u = [(lx / l) * breite, (ly / l) * breite]; return <g><defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1={von[0]} y1={von[1]} x2={(a[0] + b[0]) / 2} y2={(a[1] + b[1]) / 2}><stop offset="0" stopColor={farbe} stopOpacity={o} /><stop offset="1" stopColor={farbe} stopOpacity={o * 0.12} /></linearGradient></defs><path d={`M${von[0] - u[0]} ${von[1] - u[1]}L${a[0]} ${a[1]}L${b[0]} ${b[1]}L${von[0] + u[0]} ${von[1] + u[1]}Z`} fill={`url(#${id})`} /></g>; };
/** Leuchtende Linie, frei als Teil der Handlung. ab…bis = sichtbarer Teil 0…1 */
export const Leuchtlinie: React.FC<{d: string; f?: string; w?: number; o?: number; ab?: number; bis?: number}> = ({d, f = '#2CF08F', w = 9, o = 1, ab = 0, bis = 1}) => { const t = ab > 0 || bis < 1 ? {pathLength: 1, strokeDasharray: `${Math.max(0, bis - ab)} 2`, strokeDashoffset: -ab} : {}; return bis <= ab ? null : <g fill="none" stroke={f} strokeLinecap="round" strokeLinejoin="round" opacity={o}><path d={d} strokeWidth={w * 4.4} opacity={0.13} {...t} /><path d={d} strokeWidth={w * 2.4} opacity={0.22} {...t} /><path d={d} strokeWidth={w} {...t} /></g>; };

/** Füllstand in einer beliebigen Form. k = gefüllter Anteil der Fläche (maßstäblich), art „hoehe“ nur bei geraden Gefäßen. welle in px. children = Inhalt statt Farbe (Münzen, Körner …) */
export const Fuellung: React.FC<{d: string; k: number; f?: string; art?: 'flaeche' | 'hoehe'; welle?: number; phase?: number; o?: number; children?: React.ReactNode}> = ({d, k, f = '#2CF08F', art = 'flaeche', welle = 0, phase = 0, o = 1, children}) => {
  const id = useUid(), b = React.useMemo(() => kasten(d), [d]), y = React.useMemo(() => fuellhoehe(d, k, art), [d, k, art]), B = b.x2 - b.x1, h = k > 0.002 && k < 0.998 ? welle : 0;
  const rand = new Array(25).fill(0).map((_, i) => `${b.x1 + (B * i) / 24} ${y + Math.sin(phase * 6.283 + (i / 24) * 9.42) * h}`).join('L');
  return k <= 0 ? null : <g opacity={o}><clipPath id={id}><path d={d} /></clipPath><clipPath id={`${id}h`}><path d={`M${rand}L${b.x2} ${b.y2 + 2}L${b.x1} ${b.y2 + 2}Z`} /></clipPath><g clipPath={`url(#${id})`}><g clipPath={`url(#${id}h)`}>{children ?? <rect x={b.x1 - 2} y={b.y1 - h - 2} width={B + 4} height={b.y2 - b.y1 + h * 2 + 4} fill={f} />}</g></g></g>;
};
/** Übergang durch eine beliebige Öffnung: maske(k) liefert den Umriss, in dem schon die neue Szene zu sehen ist (Schlüsselloch, Münze, Riss, Türspalt …). k 0…1 */
export const Uebergang: React.FC<{k: number; maske: (k: number) => string; alt: React.ReactNode; neu: React.ReactNode; rand?: string; randW?: number; /** Rand nur außen zeigen: nötig, wenn die Öffnung aus mehreren Flecken besteht, die ineinanderlaufen */ randAussen?: boolean}> = ({k, maske, alt, neu, rand, randW = 10, randAussen}) => { const id = useUid(); if (k <= 0) return <>{alt}</>; if (k >= 1) return <>{neu}</>; const d = maske(k); return <g>{alt}<clipPath id={id}><path d={d} /></clipPath>{rand && randAussen && <path d={d} fill="none" stroke={rand} strokeWidth={randW * 2} strokeLinejoin="round" />}<g clipPath={`url(#${id})`}>{neu}</g>{rand && !randAussen && <path d={d} fill="none" stroke={rand} strokeWidth={randW} />}</g>; };
