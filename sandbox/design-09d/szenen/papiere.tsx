import React from 'react';
import {Bild, rr, Txt} from '../../design-09c2/v2';
import {fuss, T} from '../lang';

// L1: Schreibtisch von oben. Dieselben zwei Hände liegen auf beiden Papieren: ein Bankmensch, zwei Zinssätze.
const Finger: React.FC<{d: string; w: number; n: [number, number, number]; f: string}> = ({d, w, n: [x, y, g], f}) => <g strokeLinecap="round" fill="none"><path d={d} stroke={T.k} strokeWidth={w + 9} /><path d={d} stroke={f} strokeWidth={w} /><g transform={`translate(${x} ${y}) rotate(${g})`}><path d={rr(-9, -w * 0.3, 22, w * 0.6, w * 0.26)} fill="#F8D9C6" stroke="#B57C5C" strokeWidth={2.5} /></g></g>;
const FL: [string, number, [number, number, number]][] = [
  ['M34 -44 Q110 -66 168 -62', 31, [170, -62, 0]], ['M44 -14 Q130 -20 196 -12', 33, [198, -12, 6]], ['M42 18 Q124 24 182 36', 32, [184, 37, 10]], ['M30 46 Q98 64 142 82', 28, [144, 83, 20]],
];
/** Flache Hand von oben, zeigt nach +x, Unterarm nach −x */
const HandFlach: React.FC<{haut: string; hautS: string; daumen?: 1 | -1}> = ({haut, hautS, daumen = -1}) => (
  <g transform={`scale(1 ${-daumen})`}>
    <Finger d="M-6 -44 Q26 -104 82 -118" w={34} n={[84, -118, -10]} f={haut} />
    {FL.map(([d, w, n], i) => <Finger key={i} d={d} w={w} n={n} f={haut} />)}
    <path d="M-70 -46 Q-30 -66 30 -60 Q66 -30 60 10 Q56 56 26 62 Q-30 64 -70 46Z" fill={haut} stroke={T.k} strokeWidth={5} />
    <path d="M20 -44 L58 -51 M34 -18 L78 -17 M34 14 L76 21 M22 40 L56 53 M-4 -44 L6 -62" stroke={haut} strokeWidth={28} strokeLinecap="round" />
    <path d="M52 -48 q8 5 4 13 M60 -15 q8 6 3 14 M56 16 q8 6 2 14 M40 44 q8 5 1 12" stroke={hautS} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M-66 44 Q-20 56 24 54 Q-20 38 -66 30Z" fill={hautS} opacity={0.6} />
  </g>
);
const Aermel: React.FC<{f: string; s: string; m?: string; lang?: number}> = ({f, s, m = '#F6F4EC', lang = 760}) => (
  <g><path d={`M-150 -62 L-62 -56 V56 L-150 62Z`} fill={m} stroke={T.k} strokeWidth={5} /><path d={`M-118 -72 L${-lang} -132 V132 L-118 72 Q-108 0 -118 -72Z`} fill={s} stroke={T.k} strokeWidth={6} /><path d={`M-124 -66 L${-lang} -124 V52 L-124 30 Q-116 -20 -124 -66Z`} fill={f} /><path d={`M-190 -70 Q-172 -20 -200 34 M-300 -84 Q-272 -10 -316 50 M-430 -94 Q-400 -20 -440 60`} stroke={s} strokeWidth={8} fill="none" strokeLinecap="round" />{[0, 1, 2].map((i) => <circle key={i} cx={-146 - i * 26} cy={52 + i * 2} r={7} fill={T.licht} stroke={T.k} strokeWidth={3} />)}</g>
);
const Blatt: React.FC<{w: number; h: number; children: React.ReactNode}> = ({w, h, children}) => <g><path d={rr(-w / 2 + 16, -h / 2 + 24, w, h, 4)} fill="#0A0705" opacity={0.38} /><path d={rr(-w / 2, -h / 2, w, h, 4)} fill={T.papier} /><path d={`M${-w / 2} ${h / 2} H${w / 2} V${-h / 2 + 60} L${-w / 2 + 80} ${h / 2}Z`} fill="#E6DDC8" opacity={0.42} />{children}</g>;
const grau = (x: number, y: number, bs: number[], z = 30) => bs.map((b, i) => <rect key={i} x={x} y={y + i * z} width={b} height={9} rx={4} fill="#B9B3A2" />);
export const Papiere: React.FC = () => (
  <Bild b={1920} h={1080} grund="#241812">
    <defs>
      <radialGradient id="l1-l" cx="0.5" cy="0.4" r="0.72"><stop offset="0" stopColor="#FFDFA0" stopOpacity={0.5} /><stop offset="0.5" stopColor="#C98444" stopOpacity={0.16} /><stop offset="1" stopColor="#0A0D14" stopOpacity={0.72} /></radialGradient>
      <linearGradient id="l1-h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5A3A28" /><stop offset="1" stopColor="#6B4630" /></linearGradient>
      <linearGradient id="l1-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0C0A09" stopOpacity={0} /><stop offset="0.62" stopColor="#0C0A09" stopOpacity={0.9} /><stop offset="1" stopColor="#0C0A09" stopOpacity={0.96} /></linearGradient>
      <filter id="l1-u" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16" /></filter>
    </defs>
    <rect width={1920} height={1080} fill="url(#l1-h)" />
    {[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M0 ${120 + i * 226} H1920`} stroke="#38231A" strokeWidth={6} /><path d={`M${120 + i * 210} ${40 + i * 222} q260 26 620 0 M${700 - i * 90} ${84 + i * 224} q300 -22 760 6`} stroke="#4A2E20" strokeWidth={4} fill="none" /></g>)}
    {/* Kontoauszug */}
    <g transform="translate(500 650) rotate(-4)"><Blatt w={640} h={820}>
      <rect x={-262} y={-352} width={38} height={38} rx={8} fill="#1F6E57" /><Txt x={-206} y={-322} g={32} a="start" f={T.tinte} w={800} ls="-0.01em">Kontoauszug</Txt>
      {grau(-262, -274, [300, 220])}<path d="M-262 -196 H262" stroke={T.tinte} strokeWidth={3} />
      <Txt x={-262} y={-138} g={32} a="start" f={T.tinte} w={700} ls="-0.01em">Du bekommst</Txt><Txt x={-270} y={12} g={158} a="start" f={T.tinte} w={900} ls="-0.06em">0,54 %</Txt>
      <Txt x={-262} y={78} g={28} a="start" f="#5F6B64" w={600} ls="0">für Geld, das täglich verfügbar ist</Txt>
      {[0, 1, 2, 3].map((i) => <g key={i}>{grau(-262, 132 + i * 54, [[230, 190, 260, 210][i]])}{grau(150, 132 + i * 54, [112])}<path d={`M-262 ${160 + i * 54} H262`} stroke="#D3CBB6" strokeWidth={2} /></g>)}
    </Blatt></g>
    {/* Kreditvertrag */}
    <g transform="translate(1424 640) rotate(3.5)"><Blatt w={660} h={840}>
      <rect x={-196} y={-362} width={38} height={38} rx={8} fill="#1F6E57" /><Txt x={-140} y={-332} g={32} a="start" f={T.tinte} w={800} ls="-0.01em">Kreditvertrag</Txt>
      {grau(-196, -284, [300, 220])}<path d="M-196 -206 H284" stroke={T.tinte} strokeWidth={3} />
      <Txt x={-196} y={-148} g={32} a="start" f={T.tinte} w={700} ls="-0.01em">Du zahlst</Txt><Txt x={-204} y={2} g={146} a="start" f={T.tinte} w={900} ls="-0.06em">4,26 %</Txt>
      <Txt x={-196} y={66} g={28} a="start" f="#5F6B64" w={600} ls="0">für einen neuen Hauskredit</Txt>
      {grau(-196, 112, [470, 430, 450, 260])}
      <path d="M-196 292 H120" stroke={T.tinte} strokeWidth={3} /><Txt x={-196} y={322} g={20} a="start" f="#5F6B64" w={600} ls="0">Unterschrift</Txt><path d="M-176 278 q30 -60 44 -20 q6 30 24 -10 q14 -26 22 6 q10 22 34 -8 q18 -14 30 6 q20 14 60 -10" stroke="#23408A" strokeWidth={6} fill="none" strokeLinecap="round" />
    </Blatt></g>
    {/* Füller */}
    <g transform="translate(1420 862) rotate(-30)"><path d="M10 22 H300" stroke="#0A0705" strokeWidth={24} opacity={0.35} strokeLinecap="round" /><path d="M0 0 L46 -15 V15Z" fill="#D9B45B" stroke={T.k} strokeWidth={5} strokeLinejoin="round" /><path d={rr(44, -18, 250, 36, 16)} fill="#1D3A36" stroke={T.k} strokeWidth={5} /><path d="M66 -8 H270" stroke="#5F8F84" strokeWidth={6} strokeLinecap="round" /><rect x={150} y={-19} width={14} height={38} fill="#D9B45B" stroke={T.k} strokeWidth={4} /></g>
    <rect width={1920} height={1080} fill="url(#l1-l)" style={{mixBlendMode: 'multiply'}} opacity={0.9} />
    {/* Zwei Arme derselben Person, von oben Mitte */}
    {([[806, 262, 97, 1], [1122, 262, 83, -1]] as const).map(([x, y, g, d], i) => <g key={i}><g transform={`translate(${x + 16} ${y + 30}) rotate(${g})`} filter="url(#l1-u)" opacity={0.42}><path d="M-760 -120 L-100 -64 L60 -56 L190 -10 L60 60 L-100 64 L-760 120Z" /></g><g transform={`translate(${x} ${y}) rotate(${g})`}><HandFlach haut="#C98E62" hautS="#9A6240" daumen={d} /><Aermel f="#35507A" s="#22365A" /></g></g>)}
    <rect width={1920} height={1080} fill="url(#l1-l)" opacity={0.42} />
    <rect y={880} width={1920} height={200} fill="url(#l1-f)" />
    {fuss('Durchschnittssätze Oktober 2026, vorläufig · Bundesbank, MFI-Zinsstatistik (SUD101, SUD131Z) · Papiere nachgestellt')}
  </Bild>
);
