import React from 'react';
import {random} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {F} from '../reel-03_girokonto-zinsen/Zeichnungen';
import {R} from '../reel-04_tanken-12-uhr/Zeichnungen';

// Neue Motive für „Pfand: 25 Cent oder 8 Cent?“ (29.11.2026).
// Selbst gezeichnetes SVG, Nullpunkt = Mitte unten, Kontur F.k mit 6 px, zwei Schattentöne, ein Glanzstrich.

const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export const PL = {h: '#CFF6FF', m: '#8FD3E6', d: '#4E9CB4'}; // klares Plastik, leicht bläulich
export const GL = {h: '#B86A2C', m: '#8A4A1C', d: '#5C2F10', hell: '#E3A56A'}; // braunes Bierglas

// ─── Augen: laune −1 traurig … 1 froh, blick −1…1 ─────────────────────────────────────────────────────────
const Augen: React.FC<{t: number; y: number; laune: number; blick?: number; abstand?: number; gr?: number}> = ({t, y, laune, blick = 0, abstand = 26, gr = 1}) => {
  const zu = (t + y * 0.01) % 3.4 < 0.12;
  return (
    <g transform={`translate(0 ${y}) scale(${gr})`}>
      {[-1, 1].map((r) => (
        <g key={r} transform={`translate(${r * abstand} 0)`}>
          {zu ? <path d="M-14 2 q14 10 28 0" stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" /> : <g><circle r={17} fill="white" stroke={F.k} strokeWidth={5} /><circle cx={blick * 6} cy={2 - laune * 2} r={8} fill={F.k} /><circle cx={blick * 6 + 3} cy={-2} r={3} fill="white" /></g>}
          {laune < -0.1 && <path d={`M${-14 * r} ${-24 + laune * 5} L${14 * r} -29`} stroke={F.k} strokeWidth={6} strokeLinecap="round" />}
        </g>
      ))}
      <path d={`M-20 ${36 - laune * 5} Q0 ${36 + laune * 18} 20 ${36 - laune * 5}`} stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" />
    </g>
  );
};

// ─── Plastikflasche mit Gesicht (150 × 400). schloss 0–1 = Kautions-Schloss mit 25-ct-Münze, wackel = Zittern ────────
export const Plastikflasche: React.FC<{t: number; laune?: number; blick?: number; schloss?: number; wackel?: number}> = ({t, laune = 0.6, blick = 0, schloss = 0, wackel = 0}) => (
  <g transform={`rotate(${Math.sin(t * 30) * 4 * wackel})`}>
    <path d="M-72 -8 V-236 Q-72 -276 -42 -296 L-30 -326 V-352 H30 V-326 L42 -296 Q72 -276 72 -236 V-8 Q72 0 64 0 H-64 Q-72 0 -72 -8 Z" fill={PL.h} fillOpacity={0.92} {...K} />
    <path d="M44 -286 Q66 -270 66 -236 V-10 H40 Q54 -150 44 -286 Z" fill={PL.m} />
    {[-60, -30].map((y) => <path key={y} d={`M-70 ${y} Q0 ${y + 12} 70 ${y}`} stroke={PL.m} strokeWidth={5} fill="none" />)}
    <path d="M-52 -250 V-80" stroke="white" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
    <rect x={-36} y={-386} width={72} height={38} rx={8} fill={F.h} {...K} />
    {[-22, -8, 6, 20].map((x) => <path key={x} d={`M${x} -380 v26`} stroke={F.m} strokeWidth={4} />)}
    <rect x={-74} y={-200} width={148} height={84} fill={F.hell} {...K} strokeWidth={5} />
    <text y={-168} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={22} letterSpacing="0.08em" fill={PL.d}>EINWEG</text>
    <path d="M-18 -140 a18 18 0 1 1 6 14 M-14 -128 l2 10 l-10 -2" stroke={F.m} strokeWidth={5} fill="none" strokeLinecap="round" />
    <Augen t={t} y={-256} laune={laune} blick={blick} gr={0.9} />
    {schloss > 0.01 && <g transform={`translate(78 -70) scale(${schloss})`}>
      <path d="M-24 -34 V-50 Q-24 -74 0 -74 Q24 -74 24 -50 V-34" stroke={F.k} strokeWidth={16} fill="none" /><path d="M-24 -34 V-50 Q-24 -74 0 -74 Q24 -74 24 -50 V-34" stroke="#B9C6C0" strokeWidth={8} fill="none" />
      <circle r={44} fill={F.amber} {...K} /><circle r={34} fill="none" stroke={F.amberH} strokeWidth={4} />
      <text y={12} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={F.br0}>25 ct</text>
    </g>}
  </g>
);

// ─── Bierflasche aus Glas mit Gesicht (140 × 440). schein 0–1 = Heiligenschein, krone = Kronkorken glänzt ─────────
export const Bierflasche: React.FC<{t: number; laune?: number; blick?: number; schein?: number}> = ({t, laune = 0.4, blick = 0, schein = 0}) => (
  <g>
    {schein > 0.01 && <ellipse cx={0} cy={-470} rx={70 * schein} ry={18 * schein} fill="none" stroke={F.amberH} strokeWidth={10} opacity={0.6 + 0.4 * Math.sin(t * 4)} />}
    <path d="M-66 -8 V-236 Q-66 -280 -30 -306 V-392 H30 V-306 Q66 -280 66 -236 V-8 Q66 0 58 0 H-58 Q-66 0 -66 -8 Z" fill={GL.m} {...K} />
    <path d="M38 -290 Q60 -270 60 -236 V-10 H34 Q50 -150 38 -290 Z" fill={GL.d} />
    <path d="M-46 -240 V-70" stroke={GL.hell} strokeWidth={10} strokeLinecap="round" opacity={0.8} />
    <path d="M-18 -380 V-320" stroke={GL.hell} strokeWidth={7} strokeLinecap="round" opacity={0.7} />
    <path d="M-36 -404 H36 L32 -390 H-32 Z" fill="#C9D3CF" {...K} strokeWidth={5} />
    {[-24, -12, 0, 12, 24].map((x) => <path key={x} d={`M${x} -402 v10`} stroke="#8A9893" strokeWidth={3} />)}
    <path d="M-30 -350 H30 V-322 H-30 Z" fill={F.amber} {...K} strokeWidth={4} />
    <ellipse cx={0} cy={-150} rx={60} ry={46} fill={F.amberH} {...K} strokeWidth={5} />
    <text y={-140} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={26} letterSpacing="0.06em" fill={GL.d}>BIER</text>
    <Augen t={t} y={-244} laune={laune} blick={blick} gr={0.85} abstand={24} />
  </g>
);

// ─── Pfandautomat (440 × 660). anzeige = Text im Display, schluck 0–1 = Klappe öffnet, bon 0–1 = Bon kommt raus, netz 0–1 = Spinnennetz ─
export const Pfandautomat: React.FC<{t: number; anzeige?: string; farbe?: string; schluck?: number; bon?: number; bonText?: string; netz?: number}> = ({t, anzeige = '', farbe = F.h, schluck = 0, bon = 0, bonText = '', netz = 0}) => (
  <g>
    <rect x={-220} y={-660} width={440} height={660} rx={26} fill={F.d3} {...K} />
    <path d="M170 -650 H194 Q214 -650 214 -630 V-10 H180 Q196 -330 170 -650 Z" fill={F.d2} />
    <path d="M-196 -620 V-420" stroke={F.m} strokeWidth={9} strokeLinecap="round" />
    <rect x={-170} y={-620} width={340} height={130} rx={14} fill="#062016" {...K} />
    <text y={-532} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={74} letterSpacing="-0.03em" fill={farbe} style={{filter: 'drop-shadow(0 0 8px rgba(44,240,143,0.5))'}}>{anzeige}</text>
    {/* Einwurf mit Klappe */}
    <circle cx={0} cy={-370} r={92} fill={F.d2} {...K} />
    <circle cx={0} cy={-370} r={70} fill="#020905" />
    <g transform={`translate(0 -370) scale(1 ${1 - schluck * 0.9})`}><path d="M-70 0 A70 70 0 0 1 70 0 Z" fill={F.m} {...K} strokeWidth={4} /></g>
    {[0, 1, 2].map((i) => <circle key={i} cx={-40 + i * 40} cy={-246} r={10} fill={i === 1 ? F.amber : F.d1} opacity={i === 1 ? 0.6 + 0.4 * Math.sin(t * 6) : 1} />)}
    {/* Bon-Schlitz */}
    <rect x={-80} y={-200} width={160} height={14} rx={6} fill="#020905" />
    {bon > 0.01 && <g transform={`translate(0 ${-190 + bon * 120})`}>
      <path d={`M-62 ${-bon * 120} H62 V10 L50 2 L38 10 L26 2 L14 10 L2 2 L-10 10 L-22 2 L-34 10 L-46 2 L-62 10 Z`} fill="white" stroke={F.k} strokeWidth={4} strokeLinejoin="round" />
      <text y={-20} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={28} fill={F.k}>{bonText}</text>
    </g>}
    <rect x={-200} y={-40} width={400} height={40} fill={F.d1} {...K} />
    {netz > 0.01 && <g transform="translate(-170 -620)" opacity={netz} stroke="rgba(244,255,249,0.8)" strokeWidth={2.5} fill="none">
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 0 L${Math.cos((i / 4) * Math.PI / 2) * 110} ${Math.sin((i / 4) * Math.PI / 2) * 110}`} />)}
      {[30, 60, 90].map((r) => <path key={r} d={new Array(5).fill(0).map((_, i) => `${i ? 'L' : 'M'}${Math.cos((i / 4) * Math.PI / 2) * r} ${Math.sin((i / 4) * Math.PI / 2) * r}`).join('')} />)}
      <g transform={`translate(70 ${70 + Math.sin(t * 2) * 6})`}><circle r={7} fill={F.k} stroke="none" />{[-1, 1].map((s) => [0, 1, 2].map((j) => <path key={`${s}${j}`} d={`M0 0 l${s * 12} ${-6 + j * 6}`} />))}</g>
    </g>}
  </g>
);

// ─── Bierkasten (380 × 300). flaschen 0–20 = wie viele Hälse rausschauen ──────────────────────────────────
export const Bierkasten: React.FC<{flaschen?: number}> = ({flaschen = 20}) => (
  <g>
    {new Array(Math.min(5, Math.ceil(flaschen / 4))).fill(0).map((_, i) => <g key={i} transform={`translate(${-152 + i * 76} -230)`}>
      <path d="M-14 0 V-70 H14 V0" fill={GL.m} {...K} strokeWidth={5} />
      <rect x={-17} y={-82} width={34} height={14} rx={3} fill="#C9D3CF" {...K} strokeWidth={4} />
    </g>)}
    <path d="M-190 -240 H190 V-8 Q190 0 182 0 H-182 Q-190 0 -190 -8 Z" fill={F.m} {...K} />
    <path d="M150 -237 H187 V-6 H160 Q170 -120 150 -237 Z" fill={F.d3} />
    <rect x={-70} y={-220} width={140} height={46} rx={20} fill={F.d2} {...K} strokeWidth={5} />
    {[-120, -40, 40, 120].map((x) => <path key={x} d={`M${x} -150 V-30`} stroke={F.d3} strokeWidth={12} strokeLinecap="round" />)}
    <path d="M-176 -226 H140" stroke={F.mint} strokeWidth={8} strokeLinecap="round" opacity={0.7} />
  </g>
);

// ─── Mülltonne (280 × 400). voll 0–1 = Müll quillt raus, deckel 0–1 = offen ────────────────────────────────
export const Muelltonne: React.FC<{voll?: number; deckel?: number}> = ({voll = 1, deckel = 1}) => (
  <g>
    {voll > 0.05 && <g transform={`translate(0 ${-330 + (1 - voll) * 120}) scale(${0.3 + 0.7 * voll})`}>
      <rect x={-90} y={-60} width={50} height={70} rx={6} transform="rotate(-20)" fill={R.h} {...K} strokeWidth={5} />
      <path d="M10 -90 h40 v100 h-40 Z" transform="rotate(18)" fill={PL.h} {...K} strokeWidth={5} />
      <circle cx={-10} cy={-30} r={40} fill={F.br3} {...K} strokeWidth={5} />
      <path d="M60 -40 l40 -10 l10 40 l-44 8 Z" fill={F.hell} {...K} strokeWidth={5} />
    </g>}
    <g transform={`rotate(${-deckel * 30} -140 -340)`}>
      <path d="M-150 -360 H150 V-330 H-150 Z" fill="#5E6B66" {...K} />
      <rect x={-30} y={-380} width={60} height={22} rx={8} fill="#5E6B66" {...K} strokeWidth={5} />
    </g>
    <path d="M-130 -330 H130 L110 -8 Q110 0 100 0 H-100 Q-110 0 -110 -8 Z" fill="#7F8D88" {...K} />
    <path d="M100 -328 H128 L108 -6 H88 Q104 -160 100 -328 Z" fill="#5E6B66" />
    {[-60, 0, 60].map((x) => <path key={x} d={`M${x} -290 L${x * 0.85} -40`} stroke="#5E6B66" strokeWidth={10} strokeLinecap="round" />)}
    <path d="M-104 -300 L-90 -80" stroke="#C9D3CF" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
  </g>
);

// ─── Brauerei (420 × 480). schild = Text am Schild ────────────────────────────────────────────────────────
export const Brauerei: React.FC<{t: number; schild?: string; dach?: string}> = ({t, schild = '', dach = F.br2}) => (
  <g>
    {[0, 1].map((i) => { const k = (t * 0.5 + i / 2) % 1; return <circle key={i} cx={120 + k * 30} cy={-480 - k * 120} r={22 + k * 30} fill={F.hell} opacity={0.3 * (1 - k)} />; })}
    <rect x={100} y={-470} width={46} height={200} fill={F.br1} {...K} />
    <path d="M-200 -300 L0 -420 L200 -300 Z" fill={dach} {...K} />
    <rect x={-190} y={-300} width={380} height={300} fill={F.br4} {...K} />
    <path d="M150 -296 H186 V-4 H164 Q176 -150 150 -296 Z" fill={F.br3} />
    {/* Sudkessel im Fenster */}
    <path d="M-150 -240 H-30 V-120 H-150 Z" fill="#2A1608" {...K} strokeWidth={5} />
    <path d="M-140 -130 Q-140 -200 -90 -210 Q-40 -200 -40 -130 Z" fill={F.amber} {...K} strokeWidth={4} />
    <rect x={20} y={-250} width={120} height={70} rx={10} fill={F.hell} {...K} strokeWidth={5} />
    <text x={80} y={-203} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill={F.br0}>{schild}</text>
    <path d="M30 -150 H130 V0 H30 Z" fill={F.br1} {...K} />
    <path d="M-176 -280 V-150" stroke={F.amberH} strokeWidth={8} strokeLinecap="round" opacity={0.7} />
  </g>
);

// ─── Hintergrund: Getränkekisten-Stapel und Laternen (Nullpunkt Boden links) ──────────────────────────────
export const Kistenberg: React.FC<{t: number; breite?: number; licht?: number}> = ({t, breite = 5600, licht = 0.7}) => {
  const n = Math.ceil(breite / 230);
  return (
    <g>
      {new Array(n).fill(0).map((_, i) => {
        const hoch = 2 + Math.floor(random(`kh${i}`) * 4), x = i * 230 + random(`kx${i}`) * 30;
        return (
          <g key={i} transform={`translate(${x} 0)`}>
            {new Array(hoch).fill(0).map((_, j) => <g key={j} transform={`translate(${(random(`ko${i}${j}`) - 0.5) * 16} ${-j * 112})`}>
              <rect x={0} y={-108} width={196} height={108} rx={8} fill={j % 2 ? '#0C2A1D' : '#0A2318'} />
              <rect x={60} y={-96} width={76} height={24} rx={10} fill="#071A11" />
              {[30, 70, 110, 150].map((bx) => random(`kb${i}${j}${bx}`) > 0.4 && j === hoch - 1 ? <rect key={bx} x={bx} y={-150} width={16} height={44} rx={4} fill="#0F3323" /> : null)}
            </g>)}
            {i % 4 === 1 && <g transform="translate(212 0)">
              <rect x={-5} y={-620} width={10} height={620} fill="#0E2C1F" />
              <path d="M-5 -620 Q-5 -650 30 -650" stroke="#0E2C1F" strokeWidth={10} fill="none" />
              <circle cx={34} cy={-636} r={12} fill={F.amberH} opacity={0.25 + 0.5 * licht} />
              <circle cx={34} cy={-636} r={46} fill={F.amberH} opacity={0.05 + 0.06 * licht * (1 + Math.sin(t * 2 + i))} />
            </g>}
          </g>
        );
      })}
    </g>
  );
};
