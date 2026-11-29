import React from 'react';
import {interpolateColors, random} from 'remotion';
import {F} from '../reel-03_girokonto-zinsen/Zeichnungen';

// Neue Motive für „Tanken um 12 Uhr“ (25.11.2026). Selbst gezeichnetes SVG, Nullpunkt = Mitte unten.
// Allgemeine Motive (Münze, Mond …) kommen aus reel-03_girokonto-zinsen/Zeichnungen.tsx.

const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const R = {h: '#FF7480', m: '#D93A4C', d: '#8E1F30'};
const misch = (k: number, a: string, b: string) => interpolateColors(c01(k), [0, 1], [a, b]);

// ─── Zapfsäule mit Gesicht (300 × 480). boese 0–1, t = Zeit, zu = Augen zu ────────────────────────────────
export const Zapfsaeule: React.FC<{t: number; boese?: number; hut?: boolean; zu?: boolean; schwitzt?: boolean; blick?: number}> = ({t, boese = 0, hut, zu, schwitzt, blick = 0}) => {
  const w = Math.sin(t * 3.2) * 8;
  const haut = misch(boese, F.h, R.h), schatten = misch(boese, F.m, R.m), glanz = misch(boese, F.mint, '#FFC2C8');
  const blinzel = zu || (t % 2.7) < 0.13;
  const auge = (x: number) => (
    <g key={x}>
      {blinzel ? <path d={`M${x - 20} -366 q20 16 40 0`} stroke={F.mint} strokeWidth={9} fill="none" strokeLinecap="round" /> : <g><circle cx={x} cy={-368} r={25} fill="white" /><circle cx={x + blick * 10 + boese * 3} cy={-366 + boese * 4} r={13} fill={F.k} /><circle cx={x + blick * 10 + 5} cy={-372} r={4.5} fill="white" /></g>}
      <path d={x < -5 ? `M${x - 26} ${-404 - boese * 6} L${x + 24} ${-404 + boese * 22}` : `M${x + 26} ${-404 - boese * 6} L${x - 24} ${-404 + boese * 22}`} stroke={misch(boese, F.mint, R.h)} strokeWidth={10} strokeLinecap="round" />
    </g>
  );
  const mund = mix(26, -20, boese);
  return (
    <g>
      <path d={`M120 -330 C ${246 + w} -340 ${252 + w} -60 196 -78 C 156 -92 176 -190 182 -232`} fill="none" stroke={F.k} strokeWidth={28} strokeLinecap="round" />
      <path d={`M120 -330 C ${246 + w} -340 ${252 + w} -60 196 -78 C 156 -92 176 -190 182 -232`} fill="none" stroke={F.d3} strokeWidth={16} strokeLinecap="round" />
      <path d={`M128 -334 C ${238 + w} -336 ${246 + w} -150 ${224 + w * 0.4} -96`} fill="none" stroke={F.m} strokeWidth={5} strokeLinecap="round" />
      <rect x={-164} y={-34} width={328} height={34} rx={10} fill={F.d3} {...K} /><rect x={-154} y={-28} width={308} height={8} rx={4} fill={F.m} />
      <path d="M-134 -32 V-440 Q-134 -474 -100 -474 H98 Q132 -474 132 -440 V-32 Z" fill={haut} {...K} />
      <path d="M74 -471 H98 Q129 -471 129 -440 V-35 H84 Q104 -240 74 -471 Z" fill={schatten} />
      <path d="M-116 -300 V-432 Q-116 -456 -92 -456" stroke={glanz} strokeWidth={10} fill="none" strokeLinecap="round" />
      <rect x={-104} y={-438} width={190} height={156} rx={20} fill={F.d1} {...K} />
      {auge(-52)}{auge(34)}
      <path d={boese > 0.5 ? `M-46 -304 Q-9 ${-304 + mund} 28 -304` : `M-44 -322 Q-9 ${-322 + mund} 26 -322`} stroke={misch(boese, F.mint, R.h)} strokeWidth={10} fill="none" strokeLinecap="round" />
      {/* Preisfenster: drei Striche statt Ziffern, die Zahl steht oben in der Zahl-Zone */}
      <rect x={-104} y={-262} width={190} height={62} rx={12} fill={F.d1} {...K} strokeWidth={5} />
      {[0, 1, 2].map((i) => <rect key={i} x={-88 + i * 58} y={-248} width={42} height={34} rx={6} fill={misch(boese, F.amber, '#FF9AA3')} opacity={0.6 + 0.4 * Math.sin(t * 5 + i)} />)}
      <path d="M-9 -182 C22 -142 36 -122 36 -98 A45 45 0 0 1 -54 -98 C-54 -122 -40 -142 -9 -182 Z" fill={F.amber} {...K} strokeWidth={5} /><path d="M-32 -96 a24 24 0 0 0 16 22" stroke={F.amberH} strokeWidth={8} fill="none" strokeLinecap="round" />
      {/* Zapfpistole */}
      <rect x={116} y={-276} width={34} height={60} rx={8} fill={F.d3} {...K} strokeWidth={5} />
      <path d="M146 -300 H196 Q212 -300 212 -284 V-232 H168 V-262 H146 Z" fill={F.amber} {...K} /><path d="M176 -262 h24 v26 h-24 Z" fill="#D99A35" /><path d="M148 -288 L118 -300" stroke={F.k} strokeWidth={18} strokeLinecap="round" /><path d="M148 -288 L120 -299" stroke={F.mint} strokeWidth={8} strokeLinecap="round" />
      {hut && <g transform="translate(-4 -470) rotate(-5)"><path d="M-74 0 V-112 Q0 -132 74 -112 V0 Z" fill="#1B2A24" {...K} /><path d="M30 -118 Q60 -118 71 -110 V-3 H44 Z" fill="#101A16" /><path d="M-74 -34 H74" stroke={F.amber} strokeWidth={22} /><path d="M-128 2 Q0 -22 128 2 Q120 22 0 18 Q-120 22 -128 2 Z" fill="#1B2A24" {...K} /></g>}
      {schwitzt && [0, 1, 2].map((i) => { const p = (t * 0.9 + i / 3) % 1; return <path key={i} d="M0 -16 C10 -4 12 2 12 8 A12 12 0 0 1 -12 8 C-12 2 -10 -4 0 -16 Z" transform={`translate(${[-158, -176, 168][i]} ${-420 + p * 130}) scale(${1 - p * 0.3})`} fill="#9BE3FF" {...K} strokeWidth={4} opacity={p < 0.8 ? 1 : (1 - p) * 5} />; })}
    </g>
  );
};

// ─── Wecker mit Beinen (320 × 400). std = Stunde dezimal, klingel 0–1 ──────────────────────────────────────
export const Wecker: React.FC<{t: number; std: number; klingel?: number; farbe?: number}> = ({t, std, klingel = 0, farbe = 0}) => {
  const z = Math.sin(t * 60) * 5 * klingel, m = (std % 1) * 360, h = ((std % 12) / 12) * 360;
  const hell = misch(farbe, F.h, R.h), dunkel = misch(farbe, F.m, R.m);
  return (
    <g transform={`translate(0 ${-Math.abs(Math.sin(t * 13)) * 26 * klingel}) rotate(${z})`}>
      <path d="M-70 -60 L-96 -8 h-30 M70 -60 L96 -8 h30" stroke={F.k} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {[-1, 1].map((r) => <g key={r} transform={`translate(${r * 88} -312) rotate(${r * 32})`}><path d="M-56 24 A56 56 0 0 1 56 24 Z" fill={F.amber} {...K} /><path d="M10 -30 A56 56 0 0 1 52 20 H26 Z" fill="#D99A35" /><circle cy={-34} r={10} fill={F.amber} {...K} strokeWidth={5} /></g>)}
      <g transform={`rotate(${Math.sin(t * 60) * 16 * klingel} 0 -300)`}><path d="M0 -300 V-346" stroke={F.k} strokeWidth={14} /><rect x={-26} y={-372} width={52} height={30} rx={12} fill={F.mint} {...K} strokeWidth={5} /></g>
      <circle cy={-176} r={148} fill={hell} {...K} /><path d="M58 -312 A148 148 0 0 1 20 -30 A170 170 0 0 0 58 -312 Z" fill={dunkel} />
      <circle cy={-176} r={116} fill={F.hell} {...K} />
      {new Array(12).fill(0).map((_, i) => <path key={i} d="M0 -104 V-90" transform={`translate(0 -176) rotate(${i * 30})`} stroke={i === 0 ? R.m : F.d3} strokeWidth={i % 3 ? 6 : 11} strokeLinecap="round" />)}
      <circle cx={-40} cy={-200} r={14} fill={F.k} /><circle cx={40} cy={-200} r={14} fill={F.k} /><circle cx={-36} cy={-205} r={4.5} fill="white" /><circle cx={44} cy={-205} r={4.5} fill="white" />
      {klingel > 0.3 ? <ellipse cx={0} cy={-128} rx={20} ry={16 + Math.sin(t * 40) * 5} fill={F.k} /> : <path d="M-22 -134 q22 18 44 0" stroke={F.k} strokeWidth={8} fill="none" strokeLinecap="round" />}
      <g transform="translate(0 -176)" strokeLinecap="round"><path d="M0 8 V-52" transform={`rotate(${h})`} stroke={F.d3} strokeWidth={14} /><path d="M0 10 V-82" transform={`rotate(${m})`} stroke={F.d3} strokeWidth={9} /><circle r={11} fill={F.amber} {...K} strokeWidth={4} /></g>
    </g>
  );
};

// ─── Auto, fährt nach rechts (470 × 210) ──────────────────────────────────────────────────────────────────
export const Auto: React.FC<{t: number; fahrt?: number; licht?: number; schreck?: boolean}> = ({t, fahrt = 0, licht = 0, schreck}) => {
  const b = Math.sin(t * 22) * 2.4 * Math.min(1, Math.abs(fahrt));
  const rad = (x: number) => (
    <g key={x} transform={`translate(${x} -48)`}><circle r={48} fill="#14231C" {...K} /><g transform={`rotate(${t * 400 * fahrt})`}><circle r={24} fill={F.mint} {...K} strokeWidth={5} />{[0, 1, 2, 3].map((i) => <path key={i} d="M0 -20 V-8" transform={`rotate(${i * 90})`} stroke={F.d3} strokeWidth={6} />)}</g></g>
  );
  return (
    <g>
      {licht > 0 && <path d="M232 -104 L620 -190 V-10 Z" fill={F.amberH} opacity={licht * 0.28} />}
      <g transform={`translate(0 ${b})`}>
        <path d="M-236 -52 Q-244 -118 -196 -126 L-136 -134 Q-96 -214 -14 -218 H44 Q108 -214 152 -136 L204 -124 Q240 -116 240 -80 V-58 Q240 -44 224 -44 H-224 Q-236 -44 -236 -52 Z" fill={F.hell} {...K} />
        <path d="M-234 -84 Q0 -60 239 -90 V-58 Q239 -47 224 -47 H-224 Q-234 -47 -234 -56 Z" fill="#9FDCC2" />
        <path d="M-112 -136 Q-84 -194 -20 -198 V-136 Z" fill="#BDEBFF" {...K} strokeWidth={5} /><path d="M4 -198 H40 Q92 -194 122 -136 H4 Z" fill="#BDEBFF" {...K} strokeWidth={5} />
        <path d="M18 -186 L58 -144 M40 -190 L84 -144" stroke="white" strokeWidth={7} opacity={0.8} strokeLinecap="round" />
        <path d="M-8 -128 V-60 M-34 -108 h-24" stroke={F.k} strokeWidth={5} strokeLinecap="round" />
        <rect x={-206} y={-118} width={34} height={30} rx={5} fill={F.amber} {...K} strokeWidth={4} />
        <path d="M206 -118 Q238 -112 238 -88 H206 Z" fill={licht > 0 ? F.amberH : F.amber} {...K} strokeWidth={5} /><path d="M-234 -104 h20 v24 h-21 Z" fill={R.m} {...K} strokeWidth={4} />
        {schreck && <g><circle cx={44} cy={-166} r={17} fill="white" {...K} strokeWidth={4} /><circle cx={84} cy={-160} r={17} fill="white" {...K} strokeWidth={4} /><circle cx={50} cy={-166} r={6} fill={F.k} /><circle cx={90} cy={-160} r={6} fill={F.k} /></g>}
      </g>
      {[-134, 136].map(rad)}
    </g>
  );
};

// ─── Preismast (260 × 640). blatt = laufende Nummer, die Klappziffern drehen ───────────────────────────────
export const Preismast: React.FC<{blatt: number; wank?: number}> = ({blatt, wank = 0}) => (
  <g transform={`rotate(${wank})`}>
    <path d="M-92 0 Q-92 -30 -60 -30 H60 Q92 -30 92 0 Z" fill={F.d3} {...K} />
    <rect x={-26} y={-210} width={52} height={184} fill={F.hell} {...K} /><rect x={4} y={-207} width={19} height={178} fill={F.h} />
    <rect x={-150} y={-640} width={300} height={444} rx={26} fill={F.m} {...K} /><path d="M96 -637 H124 Q147 -637 147 -614 V-222 Q147 -199 124 -199 H96 Z" fill={F.d3} />
    <path d="M-126 -536 V-600 Q-126 -618 -108 -618" stroke={F.mint} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M0 -626 C26 -592 36 -576 36 -558 A36 36 0 0 1 -36 -558 C-36 -576 -26 -592 0 -626 Z" fill={F.amber} {...K} strokeWidth={5} /><path d="M-20 -556 a18 18 0 0 0 12 18" stroke={F.amberH} strokeWidth={7} fill="none" strokeLinecap="round" />
    {[0, 1, 2].map((r) => (
      <g key={r} transform={`translate(0 ${-490 + r * 96})`}>
        <rect x={-120} y={0} width={216} height={78} rx={12} fill={F.d1} {...K} strokeWidth={5} />
        {[0, 1, 2].map((i) => { const n = Math.floor(random(`pm${r}-${i}-${Math.floor(blatt + r * 0.33)}`) * 10), f = (blatt + r * 0.33) % 1; return (
          <g key={i} transform={`translate(${-82 + i * 70} 39) scale(1 ${0.35 + 0.65 * Math.min(1, Math.abs(f - 0.5) * 3)})`}>
            <rect x={-28} y={-30} width={56} height={60} rx={8} fill={F.hell} /><rect x={-28} y={0} width={56} height={30} rx={8} fill="#CFEFDF" />
            <text x={0} y={19} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={54} fill={F.d1}>{i === 0 ? (n > 5 ? 1 : 2) : i === 1 ? (Math.floor(random(`pm${r}-0-${Math.floor(blatt + r * 0.33)}`) * 10) > 5 ? 7 + (n % 3) : n % 2) : n}</text><path d="M-28 0 H28" stroke={F.d1} strokeWidth={3} opacity={0.5} />
          </g>); })}
      </g>
    ))}
  </g>
);

// ─── Schaltkasten: ▲ mit Schloss, ▼ frei (520 × 560) ───────────────────────────────────────────────────────
export const Schaltkasten: React.FC<{schloss: number; fall?: number; rauf: number; runter: number; ruettel?: number}> = ({schloss, fall = 0, rauf, runter, ruettel = 0}) => (
  <g>
    <rect x={-190} y={-120} width={60} height={120} fill={F.d3} {...K} /><rect x={130} y={-120} width={60} height={120} fill={F.d3} {...K} />
    <rect x={-260} y={-560} width={520} height={450} rx={34} fill={F.m} {...K} /><path d="M200 -557 H226 Q257 -557 257 -526 V-144 Q257 -113 226 -113 H190 Q226 -330 200 -557 Z" fill={F.d3} />
    <path d="M-236 -420 V-510 Q-236 -536 -210 -536" stroke={F.mint} strokeWidth={10} fill="none" strokeLinecap="round" />
    {[[-118, R.h, R.d, rauf, 'M0 -54 L52 22 H-52 Z'], [118, F.h, F.d3, runter, 'M0 54 L52 -22 H-52 Z']].map(([x, farbe, tief, druck, pfeil], i) => (
      <g key={i} transform={`translate(${x} -336)`}>
        <rect x={-100} y={-128} width={200} height={256} rx={26} fill={F.d1} {...K} />
        <rect x={-84} y={-108 + 18} width={168} height={206} rx={22} fill={tief as string} />
        <g transform={`translate(0 ${(druck as number) * 18})`}><rect x={-84} y={-112} width={168} height={200} rx={22} fill={farbe as string} {...K} strokeWidth={5} /><path d={pfeil as string} transform="translate(0 -14)" fill="white" {...K} strokeWidth={6} /><path d="M-66 -70 Q-66 -94 -42 -94" stroke="white" opacity={0.7} strokeWidth={9} fill="none" strokeLinecap="round" /></g>
      </g>
    ))}
    {schloss < 1 && fall < 1 && (
      <g transform={`translate(-118 ${-300 + schloss * schloss * 520 - fall * 520}) rotate(${ruettel + schloss * 60})`}>
        {schloss < 0.05 && <path d="M-112 -70 L112 70 M112 -70 L-112 70" stroke={F.k} strokeWidth={30} strokeLinecap="round" />}
        {schloss < 0.05 && <path d="M-112 -70 L112 70 M112 -70 L-112 70" stroke="#C6D6CE" strokeWidth={17} strokeLinecap="round" strokeDasharray="22 13" />}
        <path d={`M-38 -12 V-52 A38 38 0 0 1 38 -52 V${schloss > 0 ? -40 : -12}`} stroke={F.k} strokeWidth={32} fill="none" /><path d={`M-38 -12 V-52 A38 38 0 0 1 38 -52 V${schloss > 0 ? -40 : -12}`} stroke="#C6D6CE" strokeWidth={18} fill="none" />
        <rect x={-66} y={-22} width={132} height={112} rx={20} fill={F.amber} {...K} /><path d="M20 -19 H46 Q63 -19 63 -2 V70 Q63 87 46 87 H20 Z" fill="#D99A35" /><circle cy={24} r={15} fill={F.k} /><path d="M0 26 V56" stroke={F.k} strokeWidth={14} strokeLinecap="round" />
      </g>
    )}
  </g>
);

// ─── Hau den Lukas (Turm 640 hoch). puck 0–1, hammer −1 (ausgeholt) … 1 (unten), an = Lampen ───────────────
export const Lukas: React.FC<{puck: number; hammer: number; glocke: number; t: number}> = ({puck, hammer, glocke, t}) => (
  <g>
    <path d="M-360 0 L-340 -46 H-110 L-90 0 Z" fill={F.d3} {...K} /><path d="M-334 -40 H-116" stroke={F.h} strokeWidth={10} strokeLinecap="round" />
    <path d={`M-290 ${-52 + c01(hammer) * 22} L150 -${30 + c01(hammer) * 14}`} stroke={F.k} strokeWidth={30} strokeLinecap="round" /><path d={`M-290 ${-52 + c01(hammer) * 22} L150 -${30 + c01(hammer) * 14}`} stroke={F.br3} strokeWidth={17} strokeLinecap="round" />
    <rect x={40} y={-34} width={300} height={34} rx={8} fill={F.d3} {...K} />
    <path d="M110 -30 L128 -590 H252 L270 -30 Z" fill={F.m} {...K} /><path d="M214 -587 H249 L267 -33 H222 Z" fill={F.d3} />
    <rect x={172} y={-574} width={36} height={536} rx={18} fill={F.d1} {...K} strokeWidth={5} />
    {[0.333, 0.667, 1].map((v, i) => <g key={i}><path d={`M134 ${-60 - v * 470} h30`} stroke={F.hell} strokeWidth={7} strokeLinecap="round" /><circle cx={300} cy={-60 - v * 470} r={25} fill={puck >= v - 0.03 ? [F.amber, '#FF9A4A', '#FF4D5E'][i] : F.d1} {...K} />
      <text x={350} y={-60 - v * 470 + 17} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={48} fill={puck >= v - 0.03 ? 'white' : 'rgba(244,255,249,0.4)'}>{[5, 10, 15][i]}</text></g>)}
    <g transform={`translate(190 ${-60 - puck * 470})`}><rect x={-38} y={-24} width={76} height={48} rx={14} fill={F.amber} {...K} /><path d="M-24 -8 H24" stroke={F.amberH} strokeWidth={8} strokeLinecap="round" /></g>
    <g transform={`translate(190 -592) rotate(${Math.sin(t * 50) * 12 * glocke})`}><path d="M-78 0 Q-70 -84 0 -88 Q70 -84 78 0 Z" fill={F.amber} {...K} /><path d="M22 -84 Q68 -76 75 -3 H40 Z" fill="#D99A35" /><circle cy={-92} r={12} fill={F.amber} {...K} strokeWidth={5} /></g>
    {glocke > 0.05 && [-150, -115, -65, -25].map((w, i) => <path key={i} d={`M${190 + Math.cos(w / 57.3) * 112} ${-640 + Math.sin(w / 57.3) * 70} l${Math.cos(w / 57.3) * 34} ${Math.sin(w / 57.3) * 26}`} stroke={F.amberH} strokeWidth={9} strokeLinecap="round" opacity={glocke} />)}
    <g transform={`translate(-430 -40) rotate(${mix(-66, 8, (hammer + 1) / 2)})`}>
      <path d="M0 0 L190 -24" stroke={F.k} strokeWidth={30} strokeLinecap="round" /><path d="M0 0 L190 -24" stroke={F.br4} strokeWidth={17} strokeLinecap="round" />
      <g transform="translate(206 -26) rotate(-7)"><rect x={-46} y={-76} width={92} height={150} rx={18} fill={R.m} {...K} /><rect x={16} y={-73} width={27} height={144} rx={12} fill={R.d} /><path d="M-30 -56 V40" stroke={R.h} strokeWidth={9} strokeLinecap="round" /></g>
    </g>
  </g>
);

// ─── Kanister, durchsichtig (420 × 560). voll 0–1 ──────────────────────────────────────────────────────────
export const Kanister: React.FC<{voll: number; t: number; rot: number}> = ({voll, t, rot}) => {
  const y = -30 - voll * 390, w = (p: number) => Math.sin(t * 5 + p) * 9 * (voll > 0.02 && voll < 0.99 ? 1 : 0.45);
  return (
    <g>
      <path d="M-96 -452 V-520 Q-96 -546 -70 -546 H70 Q96 -546 96 -520 V-452" fill="none" stroke={F.k} strokeWidth={50} /><path d="M-96 -452 V-520 Q-96 -546 -70 -546 H70 Q96 -546 96 -520 V-452" fill="none" stroke={F.m} strokeWidth={36} />
      <path d="M-204 0 Q-220 0 -220 -24 V-410 Q-220 -450 -180 -450 H110 L220 -350 V-24 Q220 0 204 0 Z" fill={F.d2} {...K} strokeWidth={8} />
      <clipPath id="kanisterInnen"><path d="M-196 -16 Q-204 -16 -204 -28 V-406 Q-204 -434 -176 -434 H104 L204 -344 V-28 Q204 -16 196 -16 Z" /></clipPath>
      <g clipPath="url(#kanisterInnen)">
        <path d={`M-220 0 V${y + w(0)} Q-110 ${y - 14 + w(1)} 0 ${y + w(2)} T220 ${y + w(3)} V0 Z`} fill={misch(rot, F.amber, '#FF8A5C')} /><path d={`M90 0 V${y + 12 + w(2.4)} L220 ${y + 8 + w(3)} V0 Z`} fill={misch(rot, '#D99A35', '#D9573A')} opacity={0.8} />
        {[0, 1, 2, 3, 4].map((i) => { const p = (t * 0.6 + random(`kb${i}`)) % 1; return <circle key={i} cx={-150 + i * 68} cy={-20 - p * (voll * 380)} r={7 + random(`kr${i}`) * 8} fill={F.amberH} opacity={0.75 * (1 - p)} />; })}
      </g>
      <path d="M-150 -380 L150 -70 M150 -330 L-150 -70" stroke={F.k} strokeWidth={22} opacity={0.22} strokeLinecap="round" />
      <path d="M-182 -120 V-396 Q-182 -416 -162 -416" stroke={F.mint} strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.9} />
      <path d="M128 -452 L176 -408 L206 -440 L158 -486 Z" fill={F.amber} {...K} />
    </g>
  );
};

// ─── Eisblock mit Gesicht. rest 1 → 0,22: Höhe entspricht dem Anteil des Aufschlags ────────────────────────
export const Eisblock: React.FC<{rest: number; t: number}> = ({rest, t}) => {
  const H = 480 * rest, B = 190 + (1 - rest) * 34, g = Math.min(1, rest * 1.6);
  return (
    <g>
      <ellipse cx={0} cy={-6} rx={B + 20 + (1 - rest) * 190} ry={22} fill="#5CC8F0" {...K} /><ellipse cx={-60} cy={-12} rx={70 + (1 - rest) * 80} ry={7} fill="#C9F1FF" />
      <path d={`M${-B} -8 Q${-B - 10} ${-H * 0.5} ${-B + 22} ${-H + 14} Q${-B + 30} ${-H} ${-B + 60} ${-H - 4} L${B - 70} ${-H + 8} Q${B - 20} ${-H + 8} ${B - 14} ${-H + 40 * g} Q${B + 12} ${-H * 0.45} ${B} -8 Z`} fill="#8EDCF8" {...K} />
      <path d={`M${B * 0.36} -10 Q${B * 0.5} ${-H * 0.5} ${B * 0.3} ${-H + 8} L${B - 70} ${-H + 12} Q${B - 24} ${-H + 10} ${B - 18} ${-H + 42 * g} Q${B + 6} ${-H * 0.45} ${B - 4} -10 Z`} fill="#4FB4E0" />
      <path d={`M${-B + 34} ${-H * 0.34} V${-H + 40 * g}`} stroke="white" strokeWidth={14} strokeLinecap="round" opacity={0.85} />
      <g transform={`translate(0 ${-Math.max(58, H * 0.52)}) scale(${0.55 + 0.45 * g})`}>
        {rest > 0.45 ? <g><circle cx={-52} cy={-20} r={22} fill="white" {...K} strokeWidth={5} /><circle cx={40} cy={-20} r={22} fill="white" {...K} strokeWidth={5} /><circle cx={-48} cy={-28 + (1 - rest) * 14} r={10} fill={F.k} /><circle cx={44} cy={-28 + (1 - rest) * 14} r={10} fill={F.k} /></g> : <path d="M-74 -20 q22 18 44 0 M18 -20 q22 18 44 0" stroke={F.k} strokeWidth={9} fill="none" strokeLinecap="round" />}
        <ellipse cx={-6} cy={34} rx={18} ry={rest > 0.45 ? 14 + Math.sin(t * 8) * 4 : 7} fill={F.k} />
      </g>
      {[0, 1, 2, 3].map((i) => { const p = (t * 0.8 + i * 0.27) % 1; return rest > 0.3 && <path key={i} d="M0 -18 C11 -4 14 3 14 9 A14 14 0 0 1 -14 9 C-14 3 -11 -4 0 -18 Z" transform={`translate(${[-B - 6, B + 8, -B + 40, B - 50][i]} ${-H * 0.8 + p * H * 0.76})`} fill="#C9F1FF" {...K} strokeWidth={4} opacity={p > 0.9 ? (1 - p) * 10 : 1} />; })}
    </g>
  );
};

// ─── Bußgeldbescheid mit Stempel. stempel 0–1 (fällt), danach bleibt das Siegel ────────────────────────────
export const Bescheid: React.FC<{stempel: number; weg: number}> = ({stempel, weg}) => (
  <g>
    <g transform="rotate(-4 0 -280)">
      <path d="M-200 -6 V-560 H130 L206 -486 V-6 Z" fill="#F7F3E6" {...K} strokeWidth={8} /><path d="M130 -560 V-486 H206 Z" fill="#D8D0B8" {...K} strokeWidth={6} />
      <path d="M-158 -492 H70" stroke={R.m} strokeWidth={26} strokeLinecap="round" /><path d="M-158 -436 H20" stroke="#B9B29C" strokeWidth={14} strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M-158 ${-380 + i * 46} H${[150, 120, 156, 60][i]}`} stroke="#CFC8B2" strokeWidth={14} strokeLinecap="round" />)}
      <text x={-156} y={-74} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={150} fill={F.d3}>§</text>
      {stempel >= 1 && <g transform="translate(78 -130) rotate(-12)"><circle r={92} fill="none" stroke={R.m} strokeWidth={13} /><circle r={70} fill="none" stroke={R.m} strokeWidth={6} /><path d="M30 -38 A42 42 0 1 0 30 38 M-50 -12 H14 M-50 14 H14" stroke={R.m} strokeWidth={15} fill="none" strokeLinecap="round" /></g>}
    </g>
    {stempel > 0 && weg < 1 && <g transform={`translate(${78 + weg * 120} ${mix(-760, -120, stempel * stempel) - weg * 700}) rotate(-12)`}>
      <rect x={-96} y={-46} width={192} height={46} rx={12} fill={R.d} {...K} /><path d="M-52 -46 Q-60 -116 -28 -150 H28 Q60 -116 52 -46 Z" fill={F.br3} {...K} /><circle cy={-186} r={56} fill={F.br3} {...K} /><path d="M14 -236 a56 56 0 0 1 26 92 q10 -50 -26 -92 Z" fill={F.br2} />
    </g>}
  </g>
);

// ─── Tankstellen-Dach (900 × 560) ─────────────────────────────────────────────────────────────────────────
export const Dach: React.FC<{licht: number}> = ({licht}) => (
  <g>
    <path d="M-400 -520 L-330 0 M400 -520 L330 0" stroke="transparent" />
    {licht > 0 && <path d="M-380 -520 H380 L470 0 H-470 Z" fill={F.amberH} opacity={licht * 0.16} />}
    <rect x={-344} y={-540} width={40} height={540} fill={F.hell} {...K} /><rect x={-322} y={-537} width={15} height={534} fill={F.h} />
    <rect x={304} y={-540} width={40} height={540} fill={F.hell} {...K} /><rect x={326} y={-537} width={15} height={534} fill={F.h} />
    <rect x={-452} y={-620} width={904} height={100} rx={18} fill={F.m} {...K} /><rect x={-446} y={-560} width={892} height={36} rx={10} fill={F.d3} /><rect x={-430} y={-606} width={860} height={13} rx={6} fill={F.mint} />
    {[-300, -100, 100, 300].map((x) => <rect key={x} x={x - 54} y={-520} width={108} height={16} rx={6} fill={licht > 0 ? F.amberH : F.d1} {...K} strokeWidth={4} />)}
    <path d="M0 -604 C18 -580 25 -569 25 -557 A25 25 0 0 1 -25 -557 C-25 -569 -18 -580 0 -604 Z" fill={F.amber} {...K} strokeWidth={5} />
  </g>
);

// Sonne und Landschaft für den Hintergrund (leise)
export const Sonne: React.FC<{t: number}> = ({t}) => (
  <g><circle r={150} fill={F.amber} opacity={0.07} /><g transform={`rotate(${t * 8})`}>{new Array(10).fill(0).map((_, i) => <path key={i} d="M0 -98 V-126" transform={`rotate(${i * 36})`} stroke={F.amber} strokeWidth={11} strokeLinecap="round" />)}</g><circle r={76} fill={F.amber} {...K} /><path d="M30 -70 A76 76 0 0 1 30 70 A92 92 0 0 0 30 -70 Z" fill="#D99A35" /><path d="M-48 -14 A50 50 0 0 1 -14 -48" stroke={F.amberH} strokeWidth={10} fill="none" strokeLinecap="round" /></g>
);
export const Huegel: React.FC<{seed: string; farbe: string; hoch: number; breite: number}> = ({seed, farbe, hoch, breite}) => {
  let d = `M0 0 V${-hoch * 0.5}`;
  for (let x = 0, i = 0; x < breite; i++) { const b = 260 + random(`${seed}b${i}`) * 220, h = hoch * (0.45 + 0.55 * random(`${seed}h${i}`)); d += ` Q${x + b / 2} ${-h * 1.5} ${x + b} ${-hoch * 0.4}`; x += b; }
  return <path d={`${d} V0 Z`} fill={farbe} />;
};
export const Windrad: React.FC<{t: number; farbe: string; h: number}> = ({t, farbe, h}) => (
  <g><path d={`M-7 0 L-4 ${-h} H4 L7 0 Z`} fill={farbe} /><g transform={`translate(0 ${-h}) rotate(${t * 40})`}>{[0, 120, 240].map((w) => <path key={w} d={`M0 0 Q14 ${-h * 0.2} 2 ${-h * 0.5} L-4 ${-h * 0.48} Z`} transform={`rotate(${w})`} fill={farbe} />)}<circle r={8} fill={farbe} /></g></g>
);
