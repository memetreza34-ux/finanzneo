import React from 'react';
import {rund, useStil, useUid} from './form';
import {anteile, Ansicht, c01, Flaeche, P, quader, ton} from './rechnen';

// V2-WERKZEUGE: Räume, Querschnitte, Papier. Orte werden pro Video gezeichnet, hier liegt nur das Handwerk. Übersicht: docs/V2-WERKZEUGE.md
const HELL: Record<Flaeche['seite'], number> = {vorn: 0, oben: 0.22, unten: -0.34, links: -0.12, rechts: -0.26, hinten: -0.06};
/** Körper oder Zimmer in beliebiger Ansicht. farben je Seite frei, innen = Blick hinein, auf = Zeichnung je Seite (bekommt die vier Eckpunkte) */
export const Quader: React.FC<{an: Ansicht; ort: [number, number, number]; mass: [number, number, number]; f: string; farben?: Partial<Record<Flaeche['seite'], string>>; innen?: boolean; kontur?: string | null; w?: number; auf?: (s: Flaeche) => React.ReactNode}> = ({an, ort, mass, f, farben = {}, innen, auf, ...x}) => {
  const st = useStil(), k = x.kontur === undefined ? st.kontur : x.kontur, w = x.w ?? st.w;
  return <g>{quader(an, ort, mass, innen).map((s) => <g key={s.seite}><path d={s.d} fill={farben[s.seite] ?? ton(f, HELL[s.seite])} stroke={k ?? farben[s.seite] ?? ton(f, HELL[s.seite])} strokeWidth={k ? w : 1} strokeLinejoin="round" />{auf?.(s)}</g>)}</g>;
};
/** Punkt auf einer Raumfläche, u und v von 0 bis 1. Für Fenster, Schilder, Bilder an schrägen Wänden */
export const aufFlaeche = ({punkte: [a, b, c, d]}: Flaeche, u: number, v: number): P => [0, 1].map((i) => (1 - v) * ((1 - u) * a[i] + u * b[i]) + v * ((1 - u) * d[i] + u * c[i])) as P;
/** Ganzes im Schnitt: jede Kammer genau so groß wie ihr Anteil. Der Umriss ist frei (Haus, Berg, Flasche, Brot …), das Innenleben zeichnet kinder() */
export const Querschnitt: React.FC<{d: string; werte: number[]; ganzes?: number; von: number; bis: number; quer?: boolean; x: P; kinder: (i: number, k: {x: number; y: number; b: number; h: number; anteil: number}) => React.ReactNode; fuge?: string; fugeW?: number; rand?: string; randW?: number}> = ({d, werte, ganzes, von, bis, quer, x, kinder, fuge, fugeW = 10, rand, randW = 16}) => {
  const id = useUid(), t = anteile(werte, bis - von, ganzes);
  return <g><clipPath id={id}><path d={d} /></clipPath><g clipPath={`url(#${id})`}>{t.map((a, i) => { const k = quer ? {x: von + a.von, y: x[0], b: a.laenge, h: x[1] - x[0], anteil: a.anteil} : {x: x[0], y: von + a.von, b: x[1] - x[0], h: a.laenge, anteil: a.anteil}; return <g key={i}><clipPath id={`${id}${i}`}><rect x={k.x} y={k.y} width={k.b} height={k.h} /></clipPath><g clipPath={`url(#${id}${i})`}>{kinder(i, k)}</g></g>; })}{fuge && t.slice(1).map((a, i) => <path key={i} d={quer ? `M${von + a.von} ${x[0]}V${x[1]}` : `M${x[0]} ${von + a.von}H${x[1]}`} stroke={fuge} strokeWidth={fugeW} />)}</g>{rand && <path d={d} fill="none" stroke={rand} strokeWidth={randW} strokeLinejoin="round" />}</g>;
};
/** Papier, das sich entfaltet. auf 0 gefaltet … 1 offen, lagen = Zahl der Falten + 1. Nullpunkt oben Mitte. Für echte Belege den Baustein Beleg aus kern.tsx benutzen; nachgestellte Papiere im Bild als „nachgestellt“ kennzeichnen */
export const Papier: React.FC<{b: number; h: number; auf?: number; lagen?: number; f?: string; rand?: string | null; schatten?: number; ecke?: number; children?: React.ReactNode}> = ({b, h, auf = 1, lagen = 3, f = '#F6F1E4', rand, schatten = 0.3, ecke = 0, children}) => {
  const id = useUid(), st = useStil(), k = rand === undefined ? st.kontur : rand, l = h / lagen; let y = 0;
  const teile = new Array(lagen).fill(0).map((_, i) => { const o = i === 0 ? 1 : c01(auf * (lagen - 1) - (i - 1)), s = Math.sin((o * Math.PI) / 2), t = {i, y, s, o}; y += l * s; return t; }).filter((t) => t.s > 0.004);
  return <g><path d={rund(-b / 2 + 14, 20, b, y, 4)} fill="#0A0705" opacity={schatten} />{teile.map(({i, y: yy, s, o}) => <g key={i} transform={`translate(0 ${yy}) scale(1 ${s})`}><clipPath id={`${id}${i}`}><rect x={-b / 2} y={0} width={b} height={l} /></clipPath><g clipPath={`url(#${id}${i})`}><rect x={-b / 2} width={b} height={l + 1} fill={f} /><g transform={`translate(0 ${-i * l})`}>{children}</g><rect x={-b / 2} width={b} height={l} fill="#2A1E10" opacity={(1 - o) * 0.4 + (lagen > 1 && i % 2 ? 0.045 : 0)} /></g></g>)}{ecke > 0 && auf >= 1 && <path d={`M${b / 2 - ecke} ${h}L${b / 2 - ecke * 0.86} ${h - ecke * 0.86}L${b / 2} ${h - ecke}Z`} fill={ton(f, -0.12)} />}{k && <path d={rund(-b / 2, 0, b, y, 3)} fill="none" stroke={k} strokeWidth={st.w} strokeLinejoin="round" />}</g>;
};
/** Textmarker, der gezogen wird. k 0…1 */
export const Marker: React.FC<{x: number; y: number; b: number; h?: number; k: number; f?: string}> = ({x, y, b, h = 40, k, f = '#2CF08F'}) => (k <= 0 ? null : <path d={`M${x - 6} ${y + 3}L${x + b * k + 5} ${y - 2}L${x + b * k} ${y + h}L${x} ${y + h - 3}Z`} fill={f} opacity={0.5} style={{mixBlendMode: 'multiply'}} />);
