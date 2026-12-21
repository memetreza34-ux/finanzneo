import React from 'react';
import {AbsoluteFill, interpolateColors, random} from 'remotion';
import {FONT} from '../brand/fonts';
import {BODEN, FARBE, lauf} from './kern';
import {Huegel, Stadt, Windrad} from './motive';

// WELTEN (seit 21.12.2026): Ort × Tageszeit × Wetter statt immer „Stadt bei Nacht“. Ersetzt <Grund> in neuen Shorts.
// 10 Orte × 4 Zeiten × 3 Wetter. Regel: in einer Woche kein Ort doppelt, höchstens 2× dieselbe Zeit (Prüfung: scripts/kanal/welt_woche.py).
// Übersicht als Bild: docs/shorts/welten.png. Oben bleibt der Himmel dunkel genug für weiße Schrift, unten der Boden für Untertitel.
export type Ort = 'stadt' | 'huegel' | 'strand' | 'park' | 'bahnhof' | 'berge' | 'kueche' | 'buero' | 'wohnzimmer' | 'supermarkt';
export type Zeit = 'morgen' | 'tag' | 'abend' | 'nacht';
export type Wetter = 'klar' | 'regen' | 'schnee';
export const ORTE: Ort[] = ['stadt', 'huegel', 'strand', 'park', 'bahnhof', 'berge', 'kueche', 'buero', 'wohnzimmer', 'supermarkt'];
export const ZEITEN: Zeit[] = ['morgen', 'tag', 'abend', 'nacht'];
export const INNEN: Ort[] = ['kueche', 'buero', 'wohnzimmer', 'supermarkt'];

type Licht = {h: [string, string, string]; fern: string; mitte: string; nah: string; boden: [string, string]; lampe: string; an: number; sonne: {x: number; y: number; r: number; farbe: string} | null; mond: boolean; sterne: number; wasser: string; schnee: number};
export const LICHT: Record<Zeit, Licht> = {
  morgen: {h: ['#1A1736', '#4B2F60', '#E8907A'], fern: '#5A3E6E', mitte: '#3E2B57', nah: '#291D40', boden: ['#1A1430', '#0C0918'], lampe: '#FFD9A0', an: 0.3, sonne: {x: 300, y: BODEN - 210, r: 90, farbe: '#FFC9A0'}, mond: false, sterne: 0.15, wasser: '#6B4C7A', schnee: 0.75},
  tag: {h: ['#0A3149', '#17607F', '#78BFD2'], fern: '#3F8197', mitte: '#2A6074', nah: '#1A4555', boden: ['#123540', '#07181E'], lampe: '#FFF3C4', an: 0, sonne: {x: 820, y: 700, r: 70, farbe: '#FFF1B8'}, mond: false, sterne: 0, wasser: '#2C7E96', schnee: 0.95},
  abend: {h: ['#160E31', '#5C2450', '#F2893C'], fern: '#6A2D4D', mitte: '#47203F', nah: '#2D1532', boden: ['#1E1026', '#0B0611'], lampe: '#FFB45A', an: 0.7, sonne: {x: 760, y: BODEN - 170, r: 130, farbe: '#FFB066'}, mond: false, sterne: 0.1, wasser: '#7A3550', schnee: 0.6},
  nacht: {h: ['#040C08', '#05100B', '#0A2A1C'], fern: '#0B2519', mitte: '#0D2C1F', nah: '#0E3122', boden: ['#04100A', '#030A07'], lampe: '#FFD36A', an: 1, sonne: null, mond: true, sterne: 0.6, wasser: '#0B3324', schnee: 0.35},
};
const ton = (f: string, k: number) => interpolateColors(k, [-1, 0, 1], ['#000000', f, '#FFFFFF']);
const WAND: Record<string, string> = {kueche: '#24474F', buero: '#28324A', wohnzimmer: '#43303C', supermarkt: '#1F4039'};

// ─── Bausteine der Orte ────────────────────────────────────────────────────────────────────────────────
const Kachel: React.FC<{breite: number; schritt: number; seed: string; children: (i: number, r: (k: string) => number) => React.ReactNode}> = ({breite, schritt, seed, children}) => (
  <>{new Array(Math.ceil(breite / schritt)).fill(0).map((_, i) => <g key={i} transform={`translate(${i * schritt} 0)`}>{children(i, (k) => random(`${seed}${k}${i}`))}</g>)}</>
);
const Baum: React.FC<{h: number; farbe: string; art?: number}> = ({h, farbe, art = 0}) => art % 2
  ? <g><rect x={-9} y={-h * 0.4} width={18} height={h * 0.4} fill={farbe} /><path d={`M0 ${-h} L${h * 0.28} ${-h * 0.5} L${h * 0.12} ${-h * 0.52} L${h * 0.34} ${-h * 0.25} L${-h * 0.34} ${-h * 0.25} L${-h * 0.12} ${-h * 0.52} L${-h * 0.28} ${-h * 0.5}Z`} fill={farbe} /></g>
  : <g><rect x={-10} y={-h * 0.45} width={20} height={h * 0.45} fill={farbe} /><circle cy={-h * 0.68} r={h * 0.3} fill={farbe} /><circle cx={-h * 0.18} cy={-h * 0.55} r={h * 0.2} fill={farbe} /><circle cx={h * 0.2} cy={-h * 0.56} r={h * 0.22} fill={farbe} /></g>;
const Laterne: React.FC<{farbe: string; licht: string; an: number}> = ({farbe, licht, an}) => (
  <g><rect x={-5} y={-330} width={10} height={330} fill={farbe} /><path d="M-26 -330 h52 l-10 -36 h-32z" fill={farbe} /><circle cy={-318} r={16} fill={licht} opacity={0.25 + 0.75 * an} />{an > 0 && <circle cy={-300} r={120} fill={licht} opacity={0.12 * an} />}</g>
);
const Fensterblick: React.FC<{x: number; y: number; w: number; h: number; L: Licht; id: string; s: number; rahmen: string}> = ({x, y, w, h, L, id, rahmen}) => (
  <g>
    <defs><linearGradient id={`fb${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={L.h[1]} /><stop offset="1" stopColor={L.h[2]} /></linearGradient><clipPath id={`fc${id}`}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#fb${id})`} />
    <g clipPath={`url(#fc${id})`}>
      {L.sonne && <circle cx={x + w * 0.7} cy={y + h * 0.35} r={Math.min(w, h) * 0.13} fill={L.sonne.farbe} opacity={0.9} />}
      {L.mond && <circle cx={x + w * 0.72} cy={y + h * 0.3} r={Math.min(w, h) * 0.09} fill="#E9FFF4" opacity={0.85} />}
      <g transform={`translate(${x - 40} ${y + h + 4}) scale(0.32)`}><Stadt seed={`f${id}`} breite={(w + 80) / 0.32} farbe={L.fern} hoch={420} licht={L.an * 0.6} /></g>
    </g>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={rahmen} strokeWidth={16} />
    <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h * 0.45} H${x + w}`} stroke={rahmen} strokeWidth={10} />
    <rect x={x - 20} y={y + h} width={w + 40} height={16} fill={rahmen} />
  </g>
);
const Lampe: React.FC<{x: number; y: number; farbe: string; licht: string; an: number}> = ({x, y, farbe, licht, an}) => (
  <g transform={`translate(${x} 0)`}><path d={`M0 0 V${y - 50}`} stroke={farbe} strokeWidth={5} /><path d={`M-55 ${y} Q0 ${y - 80} 55 ${y}Z`} fill={farbe} /><ellipse cy={y + 2} rx={40} ry={10} fill={licht} opacity={0.5 + 0.5 * an} /><path d={`M-50 ${y} L-230 ${y + 520} H230 L50 ${y}Z`} fill={licht} opacity={0.05 + 0.07 * an} /></g>
);

// ─── Die Orte ──────────────────────────────────────────────────────────────────────────────────────────
const Draussen: React.FC<{ort: Ort; s: number; k: number; L: Licht}> = ({ort, s, k, L}) => {
  const lage = (f: number, x0 = -300) => `translate(${x0 - k * f} ${BODEN})`;
  if (ort === 'stadt') return <><g transform={lage(0.1)}><Stadt seed="fern" breite={4400} farbe={L.fern} hoch={430} licht={L.an * 0.35} /></g><g transform={lage(0.22, -200)}><Stadt seed="nah" breite={6400} farbe={L.nah} hoch={250} licht={L.an * 0.8} /></g></>;
  if (ort === 'huegel') return <><g transform={lage(0.07)}><Huegel seed="h1" farbe={L.fern} hoch={420} breite={4200} /></g><g transform={lage(0.12, 0)}>{new Array(9).fill(0).map((_, i) => <g key={i} transform={`translate(${120 + i * 330 + random(`wr${i}`) * 120} ${-90 - random(`wy${i}`) * 60})`}><Windrad t={s + i * 1.3} farbe={L.mitte} h={210 + random(`wh${i}`) * 120} /></g>)}</g><g transform={lage(0.2, -200)}><Huegel seed="h2" farbe={L.nah} hoch={210} breite={5200} /></g></>;
  if (ort === 'strand') {
    const wy = BODEN - 240;
    return <>
      <g transform={lage(0.04, -200)}><Huegel seed="insel" farbe={L.fern} hoch={150} breite={900} /></g>
      <rect x={0} y={wy} width={1080} height={240} fill={L.wasser} />
      {L.sonne && new Array(9).fill(0).map((_, i) => <rect key={i} x={L.sonne!.x - 60 + Math.sin(s * 2 + i) * 20 + (i % 3) * 20} y={wy + 12 + i * 24} width={120 - i * 9} height={7} rx={3} fill={L.sonne!.farbe} opacity={0.5} />)}
      {L.mond && new Array(7).fill(0).map((_, i) => <rect key={i} x={760 + Math.sin(s * 2 + i) * 14} y={wy + 14 + i * 28} width={70 - i * 8} height={6} rx={3} fill="#E9FFF4" opacity={0.3} />)}
      {new Array(14).fill(0).map((_, i) => <path key={i} d={`M${((i * 173 + s * 40) % 1260) - 90} ${wy + 30 + (i % 5) * 42} q24 -10 48 0 q24 10 48 0`} stroke={ton(L.wasser, 0.3)} strokeWidth={5} fill="none" opacity={0.6} />)}
      <g transform={`translate(${380 - k * 0.05 + Math.sin(s * 0.6) * 10} ${wy - 4})`}><path d="M-60 0 h120 l-20 22 h-80z M0 -4 V-120 L62 -10Z" fill={L.mitte} /></g>
      <g transform={lage(0.25, 0)}><Kachel breite={5000} schritt={760} seed="palme">{(i, r) => <g transform={`translate(${120 + r('x') * 240} 0)`}>
        <path d={`M0 0 Q${30 + r('b') * 30} -200 ${10 + r('b') * 50} -400`} stroke={L.nah} strokeWidth={22} fill="none" strokeLinecap="round" />
        {[-150, -100, -40, 30, 90, 150].map((a, j) => <path key={j} transform={`translate(${10 + r('b') * 50} -400) rotate(${a + Math.sin(s * 1.5 + j) * 4})`} d="M0 0 Q90 -50 170 10 Q90 -20 0 0Z" fill={L.nah} />)}
        {i % 2 === 1 && <g transform="translate(400 0)"><path d="M0 0 V-230" stroke={L.nah} strokeWidth={8} /><path d="M-130 -200 Q0 -290 130 -200Z" fill={ton(L.nah, 0.15)} /><path d="M-130 -200 Q-65 -260 -30 -252 L-40 -200Z M30 -252 Q65 -260 130 -200 L40 -200Z" fill={ton(L.nah, 0.3)} /></g>}
      </g>}</Kachel></g>
    </>;
  }
  if (ort === 'park') return <>
    <g transform={lage(0.08)}><Kachel breite={4600} schritt={150} seed="pf">{(i, r) => <g transform={`translate(${r('x') * 60} ${-40 - r('y') * 30})`}><Baum h={260 + r('h') * 160} farbe={L.fern} art={i % 3 === 0 ? 1 : 0} /></g>}</Kachel></g>
    <g transform={lage(0.16, -100)}><Kachel breite={5200} schritt={420} seed="pm">{(i, r) => <g transform={`translate(${r('x') * 120} 0)`}><Baum h={420 + r('h') * 200} farbe={L.mitte} art={i % 4 === 2 ? 1 : 0} />{i % 2 === 0 && <g transform="translate(210 0)"><Laterne farbe={ton(L.mitte, -0.2)} licht={L.lampe} an={L.an} /></g>}</g>}</Kachel></g>
    <g transform={lage(0.26, 0)}><Kachel breite={6000} schritt={900} seed="pn">{(i, r) => <g transform={`translate(${150 + r('x') * 200} 0)`}><path d="M-120 -80 h240 v14 h-240z M-120 -120 h240 v12 h-240z M-110 -66 v66 M110 -66 v66" stroke={L.nah} strokeWidth={12} fill={L.nah} />{[0, 1, 2].map((j) => <circle key={j} cx={300 + j * 60} cy={-40 - (j % 2) * 20} r={60 - j * 6} fill={L.nah} />)}</g>}</Kachel></g>
  </>;
  if (ort === 'bahnhof') {
    const zx = -k * 0.12 + 80 - Math.max(0, s - 0) * 0;
    return <>
      <g transform={lage(0.06)}><Stadt seed="bf" breite={4000} farbe={L.fern} hoch={300} licht={L.an * 0.3} /></g>
      <g transform={`translate(${zx} ${BODEN - 80})`}>
        <rect x={-200} y={-230} width={2600} height={200} rx={40} fill={L.mitte} />
        <rect x={-200} y={-80} width={2600} height={18} fill={ton(L.mitte, -0.25)} />
        {new Array(22).fill(0).map((_, i) => <rect key={i} x={-150 + i * 118} y={-200} width={82} height={70} rx={10} fill={L.an > 0.25 ? L.lampe : ton(L.h[2], 0.1)} opacity={L.an > 0.25 ? 0.75 : 0.55} />)}
        {new Array(11).fill(0).map((_, i) => <g key={i}><circle cx={-120 + i * 240} cy={-22} r={22} fill={ton(L.mitte, -0.3)} /><circle cx={-60 + i * 240} cy={-22} r={22} fill={ton(L.mitte, -0.3)} /></g>)}
      </g>
      <g transform={lage(0.24, 0)}>
        <rect x={-200} y={-720} width={6000} height={46} fill={L.nah} />
        <path d="M-200 -690 H5800" stroke={ton(L.nah, -0.3)} strokeWidth={8} />
        <Kachel breite={5800} schritt={560} seed="bp">{(i) => <g><rect x={-14} y={-680} width={28} height={680} fill={L.nah} />{i % 2 === 0 && <g transform="translate(280 -600)"><path d="M0 -80 V-30" stroke={L.nah} strokeWidth={6} /><circle r={46} fill={ton(L.nah, 0.75)} stroke={L.nah} strokeWidth={8} /><path d={`M0 0 L${Math.sin(s * 0.5 + i) * 30} ${-Math.cos(s * 0.5 + i) * 30} M0 0 L${Math.sin(s * 6) * 36} ${-Math.cos(s * 6) * 36}`} stroke={L.nah} strokeWidth={5} strokeLinecap="round" /></g>}{i % 2 === 1 && <g transform="translate(280 -610)"><rect x={-110} y={-36} width={220} height={66} rx={10} fill="#1C4FA0" /><text y={12} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill="white">Gleis {i + 2}</text></g>}</g>}</Kachel>
      </g>
    </>;
  }
  // berge
  return <>
    <g transform={lage(0.05, -400)}><Kachel breite={4200} schritt={620} seed="bg">{(i, r) => { const h = 560 + r('h') * 260, b = 420 + r('b') * 160; return <g><path d={`M${-b} 0 L0 ${-h} L${b} 0Z`} fill={L.fern} /><path d={`M${-b * 0.26} ${-h * 0.74} L0 ${-h} L${b * 0.26} ${-h * 0.74} L${b * 0.1} ${-h * 0.68} L${-b * 0.04} ${-h * 0.76} L${-b * 0.14} ${-h * 0.68}Z`} fill="#F4FFF9" opacity={L.schnee} /></g>; }}</Kachel></g>
    <g transform={lage(0.12, -200)}><Kachel breite={5000} schritt={520} seed="bm">{(i, r) => { const h = 300 + r('h') * 160; return <path d={`M-380 0 L${-60 + r('x') * 60} ${-h} L${60 + r('x') * 60} ${-h * 0.9} L380 0Z`} fill={L.mitte} />; }}</Kachel></g>
    <g transform={lage(0.24, 0)}><Kachel breite={6000} schritt={130} seed="bn">{(i, r) => i % 9 === 4 ? <g transform="translate(0 0)"><path d="M-100 0 V-130 L0 -210 L100 -130 V0Z" fill={L.nah} /><rect x={-30} y={-110} width={60} height={50} fill={L.lampe} opacity={0.2 + 0.7 * L.an} /></g> : <g transform={`translate(${r('x') * 50} 0)`}><Baum h={150 + r('h') * 130} farbe={L.nah} art={1} /></g>}</Kachel></g>
  </>;
};

const Drinnen: React.FC<{ort: Ort; s: number; k: number; L: Licht; zeit: Zeit}> = ({ort, s, k, L, zeit}) => {
  const wand = ton(WAND[ort], zeit === 'nacht' ? -0.35 : zeit === 'abend' ? -0.15 : zeit === 'morgen' ? -0.05 : 0.05);
  const d = ton(wand, -0.3), h = ton(wand, 0.12), hh = ton(wand, 0.28), x0 = -k * 0.12;
  const id = `${ort}${zeit}`;
  return <>
    <rect x={0} y={0} width={1080} height={BODEN} fill={wand} />
    {ort === 'kueche' && <g transform={`translate(${x0} 0)`}><Kachel breite={4000} schritt={1300} seed="kc">{(i) => <g>
      <Fensterblick x={120} y={560} w={420} h={400} L={L} id={`${id}${i}`} s={s} rahmen={hh} />
      <path d={`M-60 1000 H1240 M-60 1060 H1240 ${new Array(12).fill(0).map((_, c) => `M${-60 + c * 110} 1000 V1060`).join(' ')}`} stroke={h} strokeWidth={4} />
      <rect x={620} y={560} width={560} height={230} rx={10} fill={d} />{[0, 1, 2].map((c) => <g key={c}><rect x={630 + c * 184} y={570} width={170} height={210} rx={8} fill={h} opacity={0.5} /><rect x={705 + c * 184} y={740} width={24} height={8} rx={4} fill={hh} /></g>)}
      <rect x={-60} y={1060} width={1300} height={26} fill={hh} />
      <rect x={-60} y={1086} width={1300} height={BODEN - 1086} fill={d} />{new Array(6).fill(0).map((_, c) => <g key={c}><rect x={-40 + c * 215} y={1106} width={195} height={BODEN - 1126} rx={8} fill={h} opacity={0.35} /><rect x={50 + c * 215} y={1130} width={30} height={8} rx={4} fill={hh} /></g>)}
      <g transform="translate(260 1060)"><path d="M-50 0 Q-60 -90 0 -95 Q60 -90 50 0Z" fill={hh} /><path d="M50 -60 Q90 -60 80 -20" stroke={hh} strokeWidth={10} fill="none" /></g>
      <g transform="translate(900 1060)"><rect x={-30} y={-60} width={60} height={60} rx={8} fill={ton(wand, 0.2)} />{[-30, 0, 30].map((a) => <path key={a} d={`M0 -60 Q${a} -120 ${a * 1.6} -150`} stroke={ton('#3F8A5A', zeit === 'nacht' ? -0.4 : -0.1)} strokeWidth={10} fill="none" strokeLinecap="round" />)}</g>
    </g>}</Kachel><Kachel breite={4000} schritt={650} seed="kl">{() => <Lampe x={330} y={430} farbe={d} licht={L.lampe} an={Math.max(0.3, L.an)} />}</Kachel></g>}
    {ort === 'buero' && <g transform={`translate(${x0} 0)`}><Kachel breite={4000} schritt={1200} seed="bu">{(i) => <g>
      <Fensterblick x={60} y={520} w={300} h={560} L={L} id={`${id}a${i}`} s={s} rahmen={hh} />
      <Fensterblick x={380} y={520} w={300} h={560} L={L} id={`${id}b${i}`} s={s} rahmen={hh} />
      <g transform="translate(760 520)">{[0, 1, 2].map((r) => <g key={r} transform={`translate(0 ${r * 190})`}><rect x={0} y={170} width={380} height={16} fill={hh} />{new Array(8).fill(0).map((_, c) => <rect key={c} x={14 + c * 44} y={170 - 120 - (c * 7 % 3) * 10} width={36} height={120 + (c * 7 % 3) * 10} rx={4} fill={['#3F6FB8', '#C9553F', '#3FA06E', '#D8A93A', '#7A5BB0'][(c + r * 3) % 5]} opacity={0.55} />)}</g>)}</g>
      <g transform="translate(1040 640)"><circle r={60} fill={hh} /><circle r={50} fill={ton(wand, 0.6)} /><path d={`M0 0 L${Math.sin(s * 0.3) * 30} ${-Math.cos(s * 0.3) * 30} M0 0 L${Math.sin(s * 4) * 40} ${-Math.cos(s * 4) * 40}`} stroke={d} strokeWidth={6} strokeLinecap="round" /></g>
      <rect x={-60} y={1150} width={1300} height={BODEN - 1150} fill={d} /><rect x={-60} y={1140} width={1300} height={18} fill={hh} />
      <g transform="translate(700 1140)"><path d="M-40 0 L-30 -70 H30 L40 0Z" fill={ton(wand, 0.2)} />{[-50, -20, 10, 40].map((a, j) => <ellipse key={j} cx={a * 0.8} cy={-110 - (j % 2) * 30} rx={22} ry={50} transform={`rotate(${a} ${a * 0.8} ${-110 - (j % 2) * 30})`} fill={ton('#3F8A5A', zeit === 'nacht' ? -0.4 : -0.1)} />)}</g>
    </g>}</Kachel></g>}
    {ort === 'wohnzimmer' && <g transform={`translate(${x0} 0)`}>
      <Kachel breite={4000} schritt={60} seed="ws">{(i) => <rect x={0} y={0} width={30} height={BODEN} fill={i % 2 ? h : wand} opacity={0.18} />}</Kachel>
      <Kachel breite={4000} schritt={1300} seed="wz">{(i) => <g>
        <Fensterblick x={90} y={540} w={360} h={440} L={L} id={`${id}${i}`} s={s} rahmen={hh} />
        <path d={`M60 520 Q100 760 70 1010 L20 1010 L20 520Z M480 520 Q440 760 470 1010 L520 1010 L520 520Z`} fill={ton(WAND.wohnzimmer, 0.2)} opacity={0.9} /><rect x={10} y={505} width={520} height={18} rx={9} fill={d} />
        <g transform="translate(640 600)"><rect width={200} height={150} fill={hh} /><rect x={14} y={14} width={172} height={122} fill={ton('#6FA8D8', -0.3)} /><circle cx={130} cy={50} r={22} fill={ton('#F2C14E', -0.1)} /><path d="M14 136 L80 70 L130 120 L160 95 L186 120 V136Z" fill={ton('#3F8A5A', -0.2)} /></g>
        <g transform="translate(880 640)"><rect width={150} height={190} fill={hh} /><rect x={14} y={14} width={122} height={162} fill={ton('#C9553F', -0.25)} /><circle cx={75} cy={95} r={38} fill={ton('#F2C14E', -0.2)} /></g>
        <g transform={`translate(560 ${BODEN})`}><rect x={0} y={-300} width={600} height={200} rx={50} fill={d} /><rect x={-20} y={-180} width={640} height={130} rx={40} fill={ton(d, 0.08)} /><rect x={30} y={-50} width={20} height={50} fill={d} /><rect x={550} y={-50} width={20} height={50} fill={d} /><rect x={60} y={-260} width={160} height={90} rx={30} fill={ton('#C9553F', zeit === 'nacht' ? -0.6 : -0.35)} /></g>
        <g transform={`translate(1200 ${BODEN})`}><rect x={-6} y={-560} width={12} height={560} fill={d} /><path d="M-70 -560 L-50 -660 H50 L70 -560Z" fill={ton(L.lampe, -0.15)} opacity={0.6 + 0.4 * L.an} /><path d="M-70 -560 L-260 0 H260 L70 -560Z" fill={L.lampe} opacity={0.04 + 0.08 * L.an} /></g>
      </g>}</Kachel>
    </g>}
    {ort === 'supermarkt' && <g transform={`translate(${x0} 0)`}>
      <Kachel breite={4200} schritt={360} seed="sl">{() => <g><rect x={40} y={430} width={260} height={16} rx={8} fill={ton(L.lampe, 0.3)} opacity={0.85} /><rect x={20} y={440} width={300} height={140} fill={ton(L.lampe, 0.5)} opacity={0.06} /></g>}</Kachel>
      <Kachel breite={4200} schritt={1100} seed="ss">{(i, r) => <g transform={`translate(${200 + r('x') * 300} 520)`}><path d="M0 -60 V0 M200 -60 V0" stroke={d} strokeWidth={4} /><rect x={-40} y={0} width={280} height={70} rx={12} fill={['#C9553F', '#3F8A5A', '#D8A93A'][i % 3]} /><text x={100} y={48} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={38} fill="white">{['ANGEBOT', 'OBST', 'BROT'][i % 3]}</text></g>}</Kachel>
      <Kachel breite={4200} schritt={520} seed="sr">{(i, r) => <g transform="translate(0 660)">
        <rect x={0} y={0} width={500} height={BODEN - 660} fill={d} />
        {[0, 1, 2, 3].map((z) => <g key={z} transform={`translate(0 ${z * 165})`}><rect x={0} y={140} width={500} height={18} fill={hh} />{new Array(9).fill(0).map((_, c) => { const hb = 70 + random(`p${i}${z}${c}`) * 60; return <rect key={c} x={10 + c * 54} y={140 - hb} width={46} height={hb} rx={6} fill={interpolateColors(random(`f${i}${z}${c}`), [0, 0.2, 0.4, 0.6, 0.8, 1], ['#E05B4B', '#F2C14E', '#4FB07A', '#4C8FD6', '#B36FD0', '#F08A3C'])} opacity={zeit === 'nacht' ? 0.55 : 0.75} />; })}</g>)}
        <rect x={500} y={0} width={20} height={BODEN - 660} fill={ton(d, -0.3)} />
      </g>}</Kachel>
    </g>}
    <defs><linearGradient id={`decke${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0.75} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient></defs>
    <rect x={0} y={0} width={1080} height={620} fill={`url(#decke${id})`} />
  </>;
};

const BODENFARBE: Partial<Record<Ort, string>> = {strand: '#4A3A26', park: '#173A22', berge: '#1C2E2A', kueche: '#3A2A20', buero: '#1E2430', wohnzimmer: '#3B2A1E', supermarkt: '#2B3436'};

/** Hintergrund-Welt. abschnitte = Szenenstarts (schieben die Welt weiter), rot 0–1 färbt sie (Haken, Verlust), eigen = eigenes Motiv (Nullpunkt Boden links). */
export const Welt: React.FC<{s: number; ort: Ort; zeit?: Zeit; wetter?: Wetter; abschnitte?: number[]; rot?: number; eigen?: React.ReactNode}> = ({s, ort, zeit = 'tag', wetter = 'klar', abschnitte = [], rot = 0, eigen}) => {
  const L = LICHT[zeit], innen = INNEN.includes(ort);
  const k = abschnitte.reduce((a, b) => a + lauf(s, b, b + 0.5, 0, 420), 0) + s * 14;
  const bf = BODENFARBE[ort] ? interpolateColors(0.55, [0, 1], [BODENFARBE[ort]!, L.boden[0]]) : L.boden[0];
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${L.h[0]} 0%, ${L.h[1]} 40%, ${L.h[2]} 69.8%, ${bf} 69.9%, ${L.boden[1]} 100%)`, overflow: 'hidden'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {!innen && <>
          {L.sterne > 0 && new Array(30).fill(0).map((_, i) => <circle key={i} cx={random(`sx${i}`) * 1080} cy={80 + random(`sy${i}`) * 900} r={1.5 + random(`sr${i}`) * 2.4} fill={FARBE.weiss} opacity={L.sterne * (0.5 + 0.5 * Math.sin(s * 2 + i * 1.7))} />)}
          <clipPath id="himmelclip"><rect x={0} y={0} width={1080} height={BODEN} /></clipPath>
          {L.sonne && <g clipPath="url(#himmelclip)"><g transform={`translate(${L.sonne.x - k * 0.02} ${L.sonne.y})`}><circle r={L.sonne.r * 2.4} fill={L.sonne.farbe} opacity={0.12} /><circle r={L.sonne.r * 1.5} fill={L.sonne.farbe} opacity={0.2} /><circle r={L.sonne.r} fill={L.sonne.farbe} /></g></g>}
          {L.mond && <g transform={`translate(${830 - k * 0.02} 760)`}><circle r={150} fill="#E9FFF4" opacity={0.05} /><circle r={62} fill="#E9FFF4" opacity={0.9} /><circle cx={24} cy={-14} r={56} fill={L.h[1]} /></g>}
          {zeit !== 'nacht' && new Array(4).fill(0).map((_, i) => { const x = ((random(`wx${i}`) * 1600 - k * 0.04 - s * 8) % 1600 + 1600) % 1600 - 260; return <g key={i} transform={`translate(${x} ${640 + random(`wy${i}`) * 260})`} opacity={zeit === 'tag' ? 0.5 : 0.3}><ellipse rx={110} ry={30} fill={ton(L.h[2], 0.4)} /><ellipse cx={-40} cy={-22} rx={60} ry={34} fill={ton(L.h[2], 0.4)} /><ellipse cx={34} cy={-18} rx={50} ry={28} fill={ton(L.h[2], 0.4)} /></g>; })}
          <Draussen ort={ort} s={s} k={k} L={L} />
        </>}
        {innen && <Drinnen ort={ort} s={s} k={k} L={L} zeit={zeit} />}
        {innen && <path d={new Array(14).fill(0).map((_, i) => `M${((i * 110 - k * 0.3) % 1540 + 1540) % 1540 - 230} ${BODEN} L${((i * 110 - k * 0.3) % 1540 + 1540) % 1540 - 230 - 180} 1920`).join(' ')} stroke="#000" strokeOpacity={0.18} strokeWidth={4} />}
        {eigen && <g transform={`translate(${-k * 0.15} ${BODEN})`}>{eigen}</g>}
        {!innen && wetter === 'regen' && new Array(70).fill(0).map((_, i) => { const y = ((random(`ry${i}`) * 1500 + s * 1400) % 1500) - 100, x = random(`rx${i}`) * 1200 - 60 - y * 0.12; return <path key={i} d={`M${x} ${y} l-10 46`} stroke="#CFE8F2" strokeWidth={3} opacity={0.35} />; })}
        {!innen && wetter === 'schnee' && new Array(60).fill(0).map((_, i) => { const y = ((random(`fy${i}`) * 1450 + s * (70 + random(`fv${i}`) * 60)) % 1450) - 50, x = random(`fx${i}`) * 1080 + Math.sin(s + i) * 24; return <circle key={i} cx={x} cy={y} r={3 + random(`fr${i}`) * 5} fill="#F4FFF9" opacity={0.7} />; })}
      </svg>
      {!innen && wetter === 'regen' && <AbsoluteFill style={{background: 'rgba(20,30,40,0.25)'}} />}
      {rot > 0 && <AbsoluteFill style={{opacity: rot, background: 'linear-gradient(180deg, transparent 40%, rgba(120,14,30,0.5) 69.8%, rgba(20,2,6,0.7) 69.9%, transparent 100%)'}} />}
    </AbsoluteFill>
  );
};
