import React from 'react';
import {c, lauf, mix, rein, weg} from '../../src/shorts/kern';
import {GRIFFE} from '../../src/v2/figur';
import {Form, rund, Stil, Text, useUid, Verlauf} from '../../src/v2/form';
import {FORMEN, LEISE, Miene, Person} from '../../src/v2/gesicht';
import {ERWACHSEN, lebt, Leib, STATUR} from '../../src/v2/leib';
import {P, zufall} from '../../src/v2/rechnen';
import {Blick, sicht} from '../../src/v2/kamera';

// WELT „Haus“: Requisiten und Leute des SAP-Langvideos. Bargeld nur, wenn wirklich jemand zahlt. Börsenwert ist Licht.
export const K = '#03110B', GELB = '#FFD23F', ROT = '#FF5A52', PAPIER = '#FFF8E6', TINTE = '#1A1204';
export const z = (n: string) => zufall(n);
export const n = (k: number) => Array.from({length: k}, (_, i) => i);
export const Blatt: React.FC<{g?: string; children: React.ReactNode}> = ({g, children}) => <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', inset: 0, background: g}}>{children}</svg>;
export const Kamera: React.FC<{b: Blick; children: React.ReactNode}> = ({b, children}) => <g transform={sicht(b, [960, 540])}>{children}</g>;
/** kommt mit kleinem Überschwingen */
export const plopp = (s: number, t0: number, d = 0.42) => { const k = c((s - t0) / d); return k <= 0 ? 0 : 1 - Math.exp(-6.5 * k) * Math.cos(k * 9) * (1 - k); };
export const da = (s: number, ab: number, bis = 1e9) => rein(s, ab, 0.3) * (1 - weg(s, bis - 0.2, 0.2));

// ─── Leute ───────────────────────────────────────────────────────────────────────────────────────────────
export const RENATE: Person = {...FORMEN.oval, fein: true, haut: '#E2AE86', haar: '#E6E2DC', frisur: 'dutt', iris: '#5A7A2C', alter: 0.8, brille: 'rund', brilleF: '#B5452F', lippe: '#B9575A'};
export const MANN: Person = {...FORMEN.kantig, fein: true, haut: '#D9A27A', haar: '#3B2A20', frisur: 'scheitel', iris: '#4B5B3A', alter: 0.5, bart: 'stoppeln'};
export const SELIN: Person = {...FORMEN.herz, fein: true, haut: '#C98D62', haar: '#1E1512', frisur: 'bob', iris: '#4A2F1C', alter: 0.3, lippe: '#A8434A'};
export const MIRA: Person = {...FORMEN.oval, fein: true, haut: '#D9A27A', haar: '#4A2A1A', frisur: 'wellen', iris: '#6B4A2A', alter: 0.35, lippe: '#B5525A'};
export const JON: Person = {...FORMEN.rund, fein: true, haut: '#8A5636', haar: '#17100D', frisur: 'rasiert', iris: '#3A2415', alter: 0.45, bart: 'voll'};
export const OTTO: Person = {...FORMEN.lang, fein: true, haut: '#EBC0A0', haar: '#CFCAC2', frisur: 'kranz', iris: '#4A6B8A', alter: 0.9, bart: 'schnurr'};
export const LARS: Person = {...FORMEN.birne, fein: true, haut: '#F0C6A2', haar: '#B5642C', frisur: 'seite', iris: '#3A7CA5', alter: 0.3, sprossen: true};
export const AYO: Person = {...FORMEN.schmal, fein: true, haut: '#6E4228', haar: '#15100E', frisur: 'locken', iris: '#2E1C10', alter: 0.3, lippe: '#8E3B3B'};
export const GERDA: Person = {...FORMEN.rund, fein: true, haut: '#E8B896', haar: '#9A5A34', frisur: 'zopf', iris: '#4B6B3A', alter: 0.55, lippe: '#B5525A'};
export const KIM: Person = {...FORMEN.oval, fein: true, haut: '#EBC39A', haar: '#14100F', frisur: 'glatt', iris: '#2B1A10', alter: 0.25, lippe: '#B5525A'};
/** Jemand bis zur Hüfte hinter einer Brüstung. y = Oberkante Kopf */
export const Bueste: React.FC<{s: number; p: Person; x: number; y: number; h?: number; f: string; m?: Partial<Miene>; dreh?: number; name: string; rest?: Partial<React.ComponentProps<typeof Leib>>}> = ({s, p, x, y, h = 850, f, m = LEISE.aufmerksam, dreh = 0, name, rest}) => { const q = lebt({}, m, s, name); return <Leib p={p} k={{...ERWACHSEN, h}} wo={[x, y + h]} kl={{oben: f, unten: '#2B3A55'}} H={q.H} m={q.m} dreh={dreh} schatten={false} {...rest} />; };

// ─── Geld, Schilder, Dinge ───────────────────────────────────────────────────────────────────────────────
/** Gezeichneter Hunderter, Mitte = Nullpunkt */
export const Hunderter: React.FC<{g?: number; bieg?: number}> = ({g = 1, bieg = 0}) => { const d = `M-130 -66Q0 ${-66 - bieg} 130 -66V66Q0 ${66 - bieg} -130 66Z`; return <g transform={`scale(${g})`}><Form d={d} f="#8FCF9B" s="#5FA873" w={8}><path d={`M-112 -48Q0 ${-48 - bieg} 112 -48V48Q0 ${48 - bieg} -112 48Z`} fill="none" stroke="#3F8A58" strokeWidth={4} /><circle cx={62} cy={-bieg * 0.4} r={30} fill="#BFE6C2" /><path d="M44 14H80M48 -12H76L62 -22ZM52 -10V12M62 -10V12M72 -10V12" fill="none" stroke="#3F8A58" strokeWidth={4} /></Form><Text x={-38} y={24 - bieg * 0.45} g={66} f="#174D2C">100</Text></g>; };
/** Banderole mit Scheinen, Mitte = Nullpunkt */
export const Buendel: React.FC<{g?: number; f?: string}> = ({g = 1, f = '#D8432F'}) => <g transform={`scale(${g})`}>{[10, 5, 0].map((y) => <Form key={y} d={rund(-74, -36 + y, 148, 62, 6)} f="#8FCF9B" s="#5FA873" w={6} />)}<path d={rund(-58, -24, 116, 38, 4)} fill="none" stroke="#3F8A58" strokeWidth={3} /><path d="M-18 -36H18V26H-18Z" fill={f} stroke={K} strokeWidth={5} /><Text x={0} y={7} g={30} f="white">€</Text></g>;
export const Schluessel: React.FC<{g?: number}> = ({g = 1}) => <g transform={`scale(${g})`}><Form d="M-44 -26A30 30 0 1 1 -44 26A30 30 0 0 1 -44 -26ZM-46 -11A11 11 0 1 0 -46 11A11 11 0 0 0 -46 -11Z" f="#F2B93B" s="#B97F1D" w={6} /><Form d="M-20 -8H66V24H50V8H38V20H24V8H-20Z" f="#F2B93B" s="#B97F1D" w={6} /></g>;
export const Karton: React.FC<{x: number; y: number; g?: number; text?: string}> = ({x, y, g = 1, text}) => <g transform={`translate(${x} ${y}) scale(${g})`}><Form d={rund(-100, -140, 200, 140, 8)} f="#D69A55" s="#A96F35" w={8} /><path d="M-20 -140V-84H20V-140" fill="#F3D6A4" opacity={0.8} />{text && <Text x={0} y={-34} g={34} f="#6B3F14" eng={-0.01}>{text}</Text>}</g>;
/** Preisschild an zwei Ketten. k klappt um: bei 0 alt, bei 1 neu */
export const Schild: React.FC<{x: number; y: number; alt?: string; neu: string; k?: number; an?: number; f?: string; g?: number; rot?: boolean}> = ({x, y, alt, neu, k = 1, an = 1, f = PAPIER, g = 1, rot}) => {
  const q = alt === undefined ? 1 : k, sy = q <= 0 || q >= 1 ? 1 : Math.abs(Math.cos(q * Math.PI)), zeigt = alt !== undefined && q < 0.5 ? alt : neu, neuR = rot && q >= 0.5;
  return an <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${g * Math.max(0.01, an)})`}><path d="M-64 -44V-22M64 -44V-22" stroke={K} strokeWidth={5} /><g transform={`scale(1 ${Math.max(0.05, sy)})`}><Form d={rund(-98, -26, 196, 56, 8)} f={neuR ? '#FFD9D2' : f} s={neuR ? '#EBA99E' : '#E2D2A6'} w={6} /><Text x={0} y={15} g={37} f={neuR ? '#A3201B' : TINTE}>{zeigt}</Text></g></g>;
};
/** Große Angabe im Bild: dunkle Fläche, damit sie überall lesbar ist */
export const Marke: React.FC<{x: number; y: number; text: string; g?: number; f?: string; k: number; grund?: string; a?: 'start' | 'middle'}> = ({x, y, text, g = 54, f = 'white', k, grund = '#0A1712', a = 'middle'}) => { if (k <= 0) return null; const b = text.length * g * 0.56 + g * 0.9, l = a === 'middle' ? -b / 2 : 0; return <g transform={`translate(${x} ${y}) scale(${k})`}><path d={rund(l, -g * 0.82, b, g * 1.62, g * 0.34)} fill={grund} stroke={K} strokeWidth={6} /><Text x={l + b / 2} y={g * 0.35} g={g} f={f}>{text}</Text></g>; };
export const Quelle: React.FC<{s: number; ab: number; bis: number; text: string}> = ({s, ab, bis, text}) => { const o = da(s, ab, bis); return o <= 0 ? null : <div style={{position: 'absolute', left: 44, bottom: 34, padding: '9px 18px', borderRadius: 10, background: 'rgba(3,17,11,.78)', color: 'rgba(255,255,255,.95)', font: "600 27px 'Inter', sans-serif", opacity: o}}>{text}</div>; };
export const Lampe: React.FC<{x: number; y: number; l?: number; f?: string}> = ({x, y, l = 70, f = '#E0493E'}) => <g><path d={`M${x} ${y}V${y + l}`} stroke={K} strokeWidth={6} /><Form d={`M${x - 52} ${y + l + 46}Q${x - 46} ${y + l} ${x} ${y + l}T${x + 52} ${y + l + 46}Z`} f={f} w={6} /></g>;
export const Pflanze: React.FC<{x: number; y: number; g?: number; s?: number}> = ({x, y, g = 1, s = 0}) => <g transform={`translate(${x} ${y}) scale(${g})`}>{[-46, -18, 12, 40].map((a, i) => <g key={a} transform={`rotate(${a + Math.sin(s * 1.1 + i) * 2})`}><Form d="M0 -50Q-26 -110 0 -170Q26 -110 0 -50Z" f={i % 2 ? '#4FA06B' : '#3E8A5A'} w={6} /></g>)}<Form d="M-44 -64H44L32 0H-32Z" f="#D9743E" w={7} /></g>;
/** Dampf über einem Topf */
export const Dampf: React.FC<{s: number; x: number; y: number; g?: number; o?: number}> = ({s, x, y, g = 1, o = 0.7}) => <g fill="none" stroke="white" strokeWidth={12 * g} strokeLinecap="round">{[0, 1, 2].map((i) => { const k = (s * 0.45 + i / 3) % 1, X = x + (i - 1) * 34 * g, Y = y - k * 130 * g, w = Math.sin(s * 2 + i * 2) * 12 * g; return <path key={i} d={`M${X} ${Y}q${w + 14 * g} ${-22 * g} 0 ${-44 * g}t0 ${-44 * g}`} opacity={o * Math.sin(Math.PI * k)} />; })}</g>;
export const Topf: React.FC<{x: number; y: number; g?: number; s: number}> = ({x, y, g = 1, s}) => <g transform={`translate(${x} ${y}) scale(${g})`}><Dampf s={s} x={0} y={-92} /><g stroke="#F6D679" strokeWidth={9} fill="none" strokeLinecap="round"><path d="M-50 -70Q-40 -112 -14 -84T26 -88T54 -70" /></g><Form d="M-66 -72H66V-12Q66 0 54 0H-54Q-66 0 -66 -12Z" f="#5E7F9B" w={7} /><path d="M-66 -54H-88M66 -54H88" stroke={K} strokeWidth={12} strokeLinecap="round" /></g>;

// ─── Turm in Untersicht: 73 Stockwerke mal 16 Fenster, genau gezählt ────────────────────────────────────
export const STOCK = 73, JE = 16;
const tief = (v: number) => 1 + 1.55 * v;
/** Punkt auf der Vorderseite. u 0…1 nach rechts, v 0…1 nach oben */
export const turmP = (u: number, v: number): P => [1180 + (u - 0.5) * 1060 / tief(v), 1260 - 990 * ((v * 2.55) / tief(v))];
const eck = (a: P[]) => `M${a.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L')}Z`;
const FENSTER = n(STOCK * JE).map((i) => { const u = i % JE, v = Math.floor(i / JE), a = (u + 0.16) / JE, b = (u + 0.84) / JE, o = (v + 0.2) / STOCK, h = (v + 0.8) / STOCK; return {v: v / STOCK, d: eck([turmP(a, o), turmP(b, o), turmP(b, h), turmP(a, h)]), an: z(`tf${i}`) < 0.56}; });
/** licht(v) = 1 warm … 0 kalt auf Höhe v */
export const Turm: React.FC<{licht: (v: number) => number}> = ({licht}) => { const warm = FENSTER.filter((f) => f.an && licht(f.v) > 0.5).map((f) => f.d).join(''), kalt = FENSTER.filter((f) => !(f.an && licht(f.v) > 0.5)).map((f) => f.d).join(''); const r = turmP(1, 0), ro = turmP(1, 1); return <g>
  <path d={eck([r, [r[0] + 250, 1300], [ro[0] + 74, ro[1] + 26], ro])} fill="#0E2A3B" stroke={K} strokeWidth={8} strokeLinejoin="round" />
  {n(24).map((i) => { const a = turmP(1, i / 24), f = mix(1, 0.3, i / 24); return <path key={i} d={`M${a[0]} ${a[1]}l${236 * f} ${30 * f}`} stroke="#1C475E" strokeWidth={5 * f} />; })}
  <path d={eck([turmP(0, 0), r, ro, turmP(0, 1)])} fill="#1B4A63" stroke={K} strokeWidth={9} strokeLinejoin="round" /><path d={kalt} fill="#2F6C88" /><path d={warm} fill="#FFD668" /></g>; };
/** Kleines SVG-Hilfsmittel: Kind nur innerhalb eines Pfads */
export const Innen: React.FC<{d: string; children: React.ReactNode}> = ({d, children}) => { const id = useUid(); return <><clipPath id={id}><path d={d} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></>; };
export {GRIFFE, lauf, LEISE, STATUR, Stil, Verlauf};
