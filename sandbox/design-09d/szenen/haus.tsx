import React from 'react';
import {Bild, Neon, Txt} from '../../design-09c2/v2';
import {fuss, T} from '../lang';

// L3: Bank im Schnitt, jede Etage so hoch wie ihr Anteil an 100 € Ertrag (Bundesbank, 2025, alle Bankengruppen).
const TEILE = [['bleibt', 30.3], ['sonst', 3.4], ['risiko', 6.9], ['sach', 28.7], ['personal', 30.7]] as const, X = 700, W = 640, Y0 = 118, M = 8.1;
const VX = X + W / 2, VY = 610, TIEFE = 0.86;
const Y = TEILE.reduce<number[]>((a, [, p]) => [...a, a[a.length - 1] + p * M], [Y0]);
type A = {x: number; y: number; h?: number; f: string; haar: string; haut: string; sitz?: boolean; dir?: 1 | -1; rock?: boolean};
/** Kleine erwachsene Figur ohne Gesicht, h = Höhe */
const Mensch: React.FC<A> = ({x, y, h = 138, f, haar, haut, sitz, dir = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${(dir * h) / 100} ${h / 100})`} strokeLinejoin="round" strokeLinecap="round">
    {!sitz && <g fill="none"><path d="M-5 -48 L-7 -2 M5 -48 L8 -2" stroke={T.k} strokeWidth={11} /><path d="M-5 -48 L-7 -4 M5 -48 L8 -4" stroke="#24343B" strokeWidth={8} /><path d="M-8 -1 h7 M7 -1 h7" stroke={T.k} strokeWidth={5} /></g>}
    <path d="M-12 -44 Q-14 -70 -10 -80 Q0 -86 10 -80 Q14 -70 12 -44Z" fill={f} stroke={T.k} strokeWidth={2.6} />
    <path d={sitz ? 'M8 -76 L16 -60 L28 -58' : 'M9 -76 L15 -60 L13 -46'} fill="none" stroke={T.k} strokeWidth={8} /><path d={sitz ? 'M8 -76 L16 -60 L28 -58' : 'M9 -76 L15 -60 L13 -46'} fill="none" stroke={f} strokeWidth={5} />
    <path d="M-3 -80 v-6 h6 v6Z" fill={haut} stroke={T.k} strokeWidth={2} /><ellipse cx={1} cy={-92} rx={7} ry={8.4} fill={haut} stroke={T.k} strokeWidth={2.4} /><path d="M-7 -91 Q-9 -103 2 -102 Q10 -101 8 -95 Q2 -95 0 -97 Q-1 -90 -7 -91Z" fill={haar} stroke={T.k} strokeWidth={1.6} />
  </g>
);
const Tisch: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 130}) => <g><path d={`M${x} ${y - 58} h${w}`} stroke={T.k} strokeWidth={11} strokeLinecap="round" /><path d={`M${x} ${y - 58} h${w}`} stroke="#B9794A" strokeWidth={6} strokeLinecap="round" /><rect x={x + 6} y={y - 54} width={w - 12} height={54} fill="#8A5634" stroke={T.k} strokeWidth={5} /><path d={`M${x + 18} ${y - 40} h${w - 36}`} stroke="#A56A42" strokeWidth={5} /><path d={`M${x + w - 62} ${y - 64} l12 -34 h40 l-10 34Z`} fill="#24343B" stroke={T.k} strokeWidth={4} strokeLinejoin="round" /></g>;
const Lampe: React.FC<{x: number; y: number; h: number}> = ({x, y, h}) => <g><path d={`M${x} ${y} v26`} stroke={T.k} strokeWidth={4} /><path d={`M${x - 20} ${y + 40} q20 -26 40 0Z`} fill={T.licht} stroke={T.k} strokeWidth={4} /><path d={`M${x - 18} ${y + 42} L${x - 96} ${y + h} H${x + 96} L${x + 18} ${y + 42}Z`} fill={T.licht} opacity={0.2} /></g>;
const Schild: React.FC<{i: number; zahl: string; a: string; b?: string; hell?: boolean}> = ({i, zahl, a, b, hell}) => { const m = (Y[i] + Y[i + 1]) / 2, gr = i !== 1 && i !== 2; return <g><path d={`M${X + W + 18} ${Y[i] + 5} V${Y[i + 1] - 5}`} stroke={hell ? T.neon : T.leise} strokeWidth={6} /><Txt x={X + W + 52} y={m + (gr ? (b ? 14 : 30) : 14)} g={gr ? 92 : 42} a="start" f={hell ? T.neon : T.hell} ls="-0.05em">{zahl}</Txt>{gr ? <><Txt x={X + W + 56} y={m + 64} g={30} a="start" w={700} ls="0" f={T.hell} o={0.86}>{a}</Txt></> : <Txt x={X + W + 142} y={m + 11} g={30} a="start" w={700} ls="0" f={T.hell} o={0.86}>{a}</Txt>}</g>; };
export const Haus: React.FC = () => {
  const B = Y[5], raum = (i: number, f: string) => { const [a, b] = [Y[i], Y[i + 1]], q = (x: number, y: number) => `${VX + TIEFE * (x - VX)} ${VY + TIEFE * (y - VY)}`, L = X, R = X + W; return <g clipPath={`url(#l3-c${i})`}><rect x={L} y={a} width={W} height={b - a} fill={f} /><path d={`M${L} ${a}L${q(L, a)}L${q(L, b)}L${L} ${b}Z`} fill={T.k} opacity={0.42} /><path d={`M${R} ${a}L${q(R, a)}L${q(R, b)}L${R} ${b}Z`} fill={T.k} opacity={0.26} /><path d={`M${L} ${a}L${q(L, a)}L${q(R, a)}L${R} ${a}Z`} fill={T.k} opacity={0.34} /><path d={`M${L} ${b}L${q(L, b)}L${q(R, b)}L${R} ${b}Z`} fill={T.k} opacity={0.2} /><path d={`M${q(L, a)}L${q(R, a)}L${q(R, b)}L${q(L, b)}Z`} fill="none" stroke={T.k} strokeWidth={3} opacity={0.5} /></g>; }, hinten = `translate(${VX * (1 - TIEFE)} ${VY * (1 - TIEFE)}) scale(${TIEFE})`;
  return (
    <Bild b={1920} h={1080} grund={T.tief}>
      <defs>
        <linearGradient id="l3-h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B2230" /><stop offset="0.62" stopColor="#1F4C55" /><stop offset="1" stopColor="#C98A5A" /></linearGradient>
        <linearGradient id="l3-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0F4A39" /><stop offset="1" stopColor="#1C8A60" /></linearGradient>
        <linearGradient id="l3-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8C68C" /><stop offset="1" stopColor="#F4DFB4" /></linearGradient>
        <linearGradient id="l3-k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#31596A" /><stop offset="1" stopColor="#4F8291" /></linearGradient>
        <pattern id="l3-s" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V18" stroke="#1E4F47" strokeWidth={4} /></pattern>
        {[0, 1, 2, 3, 4].map((i) => <clipPath key={i} id={`l3-c${i}`}><rect x={X} y={Y[i]} width={W} height={Y[i + 1] - Y[i]} /></clipPath>)}
        <linearGradient id="l3-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B2230" /><stop offset="1" stopColor="#2E6E68" /></linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#l3-h)" />
      {/* Stadt dahinter */}
      <g fill="#12323B">{[[0, 640, 150], [130, 560, 110], [230, 700, 170], [390, 610, 120], [500, 690, 210], [1330, 660, 150], [1470, 590, 120], [1580, 700, 170], [1740, 620, 180]].map(([x, y, w], i) => <rect key={i} x={x} y={y} width={w} height={400} />)}</g>
      <g fill={T.licht} opacity={0.5}>{[[160, 600], [160, 660], [200, 630], [420, 660], [452, 720], [1500, 640], [1540, 700], [1780, 670], [1830, 730], [60, 700], [280, 760]].map(([x, y], i) => <rect key={i} x={x} y={y} width={14} height={20} />)}</g>
      {/* Boden im Schnitt */}
      <rect y={B} width={1920} height={1080 - B} fill={T.tief} /><rect y={B} width={1920} height={1080 - B} fill="url(#l3-s)" opacity={0.6} />
      {/* Räume */}
      {raum(0, 'url(#l3-b)')}{raum(1, '#3B3A35')}{raum(2, '#4A2226')}{raum(3, 'url(#l3-k)')}{raum(4, 'url(#l3-w)')}
      {/* bleibt: leerer, heller Raum mit Fensterfront */}
      <g><g transform={hinten} clipPath="url(#l3-c0)">{[0, 1, 2, 3].map((i) => <g key={i}><rect x={X + 30 + i * 148} y={Y[0] + 26} width={136} height={178} fill="url(#l3-g)" stroke={T.k} strokeWidth={5} /><path d={`M${X + 33 + i * 148} ${Y[0] + 200} v${[-60, -34, -76, -44][i]} h44 v${[24, -30, 30, 12][i]} h40 v${[-18, 26, 10, -30][i]} h46 V${Y[0] + 200}Z`} fill="#0B1D22" /><path d={`M${X + 98 + i * 148} ${Y[0] + 26} v178`} stroke={T.k} strokeWidth={4} /></g>)}<circle cx={X + 520} cy={Y[0] + 74} r={17} fill={T.licht} /></g><Mensch x={X + 430} y={Y[1] - 6} h={150} f="#EDEFE6" haar="#2B211D" haut="#E9B48C" dir={-1} /><Mensch x={X + 510} y={Y[1] - 6} h={142} f="#24504A" haar="#8A8F8C" haut="#C98E62" dir={-1} /></g>
      {/* Risiko: niedrig, dunkel, geplatzte Verträge */}
      <g>{[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i} transform={`translate(${X + 54 + i * 88} ${Y[3] - 9}) rotate(${[-8, 12, -3, 20, -14, 6, -5][i]})`}><path d="M-22 0 V-32 H-4 L2 -22 L-5 -14 L3 -6 L-2 0Z M8 0 L12 -7 L5 -14 L12 -23 L7 -32 H24 V0Z" fill="#E9DFC9" stroke={T.k} strokeWidth={3} strokeLinejoin="round" /></g>)}</g>
      {/* Rohre im Zwischengeschoss */}
      <path d={`M${X} ${Y[1] + 14} H${X + W}`} stroke="#77736A" strokeWidth={8} strokeDasharray="70 10" />
      {/* Technik und Filialen */}
      <g><g transform={hinten}>{[0, 1, 2, 3].map((i) => <g key={i}><rect x={X + 30 + i * 74} y={Y[4] - 176} width={62} height={170} rx={4} fill="#1A2E34" stroke={T.k} strokeWidth={5} />{[0, 1, 2, 3, 4, 5].map((q) => <g key={q}><path d={`M${X + 40 + i * 74} ${Y[4] - 156 + q * 25} h28`} stroke="#4F8291" strokeWidth={6} /><circle cx={X + 80 + i * 74} cy={Y[4] - 156 + q * 25} r={4} fill={(i + q) % 4 ? T.neon : '#FFC25A'} /></g>)}</g>)}</g>
        <rect x={X + 352} y={Y[3]} width={12} height={Y[4] - Y[3]} fill={T.k} /><rect x={X + 400} y={Y[4] - 150} width={92} height={144} rx={6} fill="#C8D3CF" stroke={T.k} strokeWidth={5} /><rect x={X + 414} y={Y[4] - 134} width={64} height={42} fill="#0F4A39" stroke={T.k} strokeWidth={4} /><rect x={X + 418} y={Y[4] - 68} width={56} height={9} fill={T.k} /><Mensch x={X + 556} y={Y[4] - 5} h={146} f="#C2603F" haar="#5A3A22" haut="#F0C9A8" dir={-1} /></g>
      {/* Personal */}<g transform={hinten}>{[0, 1, 2].map((i) => <g key={i}><rect x={X + 60 + i * 190} y={Y[4] + 52} width={130} height={96} fill="#7FA9A0" stroke={T.k} strokeWidth={5} /><path d={`M${X + 60 + i * 190} ${Y[4] + 148} l60 -96 M${X + 110 + i * 190} ${Y[4] + 148} l60 -96`} stroke="#A9C9BF" strokeWidth={7} /></g>)}</g>
      <Lampe x={X + 160} y={Y[4]} h={236} /><Lampe x={X + 470} y={Y[4]} h={236} />
      <Mensch x={X + 112} y={B + 6} h={172} f="#35507A" haar="#231814" haut="#C98E62" sitz /><Tisch x={X + 66} y={B - 10} w={228} /><Mensch x={X + 262} y={B + 6} h={168} f="#7A8F5A" haar="#B8572E" haut="#F0C9A8" sitz dir={-1} />
      <Mensch x={X + 420} y={B + 6} h={172} f="#8C4A5A" haar="#2B211D" haut="#8F5C3C" sitz /><Tisch x={X + 372} y={B - 10} w={160} /><Mensch x={X + 588} y={B - 10} h={168} f="#24504A" haar="#1C1310" haut="#E9B48C" dir={-1} />
      {/* Decken und Wände, geschnitten */}
      <g stroke={T.k} strokeLinejoin="round">{Y.map((y, i) => <path key={i} d={`M${X - 12} ${y} H${X + W + 12}`} strokeWidth={i === 0 || i === 5 ? 20 : 10} />)}<path d={`M${X} ${Y0} V${B} M${X + W} ${Y0} V${B}`} strokeWidth={20} /></g>
      <Neon d={`M${X} ${Y[1]} V${Y0} H${X + W} V${Y[1]} Z`} w={7} />
      {/* Beschriftung */}
      <Schild i={0} zahl="30 €" a="bleiben, vor Steuern" hell /><Schild i={1} zahl="3 €" a="Sonstiges" /><Schild i={2} zahl="7 €" a="Ausfälle, Abwertungen" /><Schild i={3} zahl="29 €" a="Technik, Filialen, Verwaltung" /><Schild i={4} zahl="31 €" a="Menschen, die dort arbeiten" />
      <Txt x={84} y={214} g={70} a="start" f={T.hell} ls="-0.05em">Von 100 € Ertrag</Txt><Txt x={84} y={296} g={70} a="start" f={T.hell} ls="-0.05em">bleiben 30.</Txt>
      <g><rect x={88} y={388} width={0.637 * 480} height={26} fill={T.licht} /><rect x={88 + 0.637 * 480 + 5} y={388} width={0.363 * 480 - 5} height={26} fill={T.leise} opacity={0.55} /><Txt x={88} y={462} g={40} a="start" f={T.licht} ls="-0.03em">64 € aus Zinsen</Txt><Txt x={88} y={506} g={28} a="start" f={T.leise} w={700} ls="0">36 € aus Gebühren, Handel, Rest</Txt></g>
      {fuss('Bundesbank, Ertragslage der Kreditinstitute 2025, alle Bankengruppen, vorläufig, gerundet · Etagen maßstäblich')}
    </Bild>
  );
};
