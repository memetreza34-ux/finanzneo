import React from 'react';
import {random} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {F} from '../../2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/Zeichnungen';
import {Gesicht} from '../reel-01_inflation/Zeichnungen';

// Neue Motive für „Zinseszins: Warum Geld immer schneller wächst“ (20.12.2026).
// Selbst gezeichnetes SVG, Nullpunkt = Mitte unten, Kontur F.k mit 6 px, zwei Schattentöne, ein Glanzstrich. Keine echten Logos.

const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const c01 = (x: number) => Math.min(1, Math.max(0, x));
/** Farben: Gold der Münzen, Schnee, Sand, Minus-Rot */
export const ZZ = {gold: '#FFC94A', goldH: '#FFE7A0', goldD: '#C9932A', schnee: '#EAF6FF', schneeD: '#B7D3E6', sand: '#F2C879', glas: '#BFE9FF', rot: '#FF4D5E'};

// ─── Held: Goldmünze mit Gesicht (r = Radius). text = Aufschrift unten, laune/schreck wie Gesicht ────────────────────
export const Goldi: React.FC<{t: number; r?: number; text?: string; laune?: number; schreck?: number; huepf?: number; rot?: boolean}> = ({t, r = 120, text, laune = 0.7, schreck = 0, huepf = 0, rot}) => {
  const dy = -Math.abs(Math.sin(t * 5)) * 18 * huepf, g = r / 120;
  return (
    <g transform={`translate(0 ${dy})`}>
      <g transform={`translate(0 ${-r}) scale(${g})`}>
        <circle r={120} fill={rot ? '#E86A72' : ZZ.goldD} {...K} />
        <circle r={100} fill={rot ? '#FF8E96' : ZZ.gold} stroke={F.k} strokeWidth={4} />
        <path d="M-80 -50 A92 92 0 0 1 -20 -92" stroke="white" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.55} />
        <g transform="translate(0 -8) scale(0.85)"><Gesicht t={t} laune={laune} schreck={schreck} /></g>
        {text && <text y={78} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill={F.k}>{text}</text>}
      </g>
    </g>
  );
};

// ─── Münzfamilie: großer Goldi, darum Kinder-Münzen (Zinsen), die selbst wieder Enkel bekommen (stufe 0–3) ──────────
export const Muenzfamilie: React.FC<{t: number; stufe: number; laune?: number}> = ({t, stufe, laune = 0.8}) => {
  const kinder = [[-230, 0], [230, 0], [-130, -330], [140, -330]] as const;
  return (
    <g>
      <Goldi t={t} r={130} laune={laune} />
      {kinder.map(([x, y], i) => {
        const k = c01(stufe - i * 0.5);
        if (k <= 0) return null;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
            <Goldi t={t + i} r={62} laune={0.9} huepf={0.4} />
            {stufe > 2 && [[-70, 0], [70, 0]].map(([ex], j) => <g key={j} transform={`translate(${ex} 0) scale(${c01(stufe - 2 - j * 0.3)})`}><Goldi t={t + i + j} r={30} laune={1} /></g>)}
          </g>
        );
      })}
    </g>
  );
};

// ─── Schneeball rollt und wächst (gross 0–1), spur = Länge der Spur nach links ─────────────────────────────────────
export const Schneeball: React.FC<{t: number; gross: number; spur?: number; text?: string}> = ({t, gross, spur = 0, text}) => {
  const r = 60 + 190 * c01(gross);
  return (
    <g>
      {spur > 0 && <path d={`M${-r - 600 * spur} -6 H${-r * 0.4}`} stroke={ZZ.schneeD} strokeWidth={14} strokeLinecap="round" opacity={0.6} />}
      <g transform={`translate(0 ${-r})`}>
        <circle r={r} fill={ZZ.schnee} {...K} />
        <path d={`M${-r * 0.7} ${r * 0.35} A${r} ${r} 0 0 0 ${r * 0.7} ${r * 0.35}`} fill={ZZ.schneeD} opacity={0.7} />
        <g transform={`rotate(${t * 120})`}>{new Array(7).fill(0).map((_, i) => <circle key={i} cx={Math.cos(i) * r * 0.6} cy={Math.sin(i * 1.7) * r * 0.6} r={r * 0.08} fill={ZZ.gold} stroke={F.k} strokeWidth={3} />)}</g>
        <path d={`M${-r * 0.6} ${-r * 0.5} A${r * 0.8} ${r * 0.8} 0 0 1 ${-r * 0.1} ${-r * 0.78}`} stroke="white" strokeWidth={10} fill="none" strokeLinecap="round" />
        {text && <text y={r * 0.15} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={Math.max(34, r * 0.32)} fill={F.k}>{text}</text>}
      </g>
    </g>
  );
};

// ─── Sanduhr (200 × 360): p 0–1 = wie viel Sand unten ist, dreh = Drehung in Grad ────────────────────────────────
export const Sanduhr: React.FC<{p: number; dreh?: number}> = ({p, dreh = 0}) => {
  const o = 1 - c01(p), u = c01(p);
  return (
    <g transform={`translate(0 -180) rotate(${dreh})`}>
      <rect x={-110} y={-180} width={220} height={30} rx={10} fill={F.br2} {...K} />
      <rect x={-110} y={150} width={220} height={30} rx={10} fill={F.br2} {...K} />
      <path d="M-80 -150 Q-80 -40 -12 0 Q-80 40 -80 150 H80 Q80 40 12 0 Q80 -40 80 -150Z" fill={ZZ.glas} opacity={0.6} {...K} />
      <path d={`M${-70 * o} ${-10 - 120 * o} H${70 * o} L0 -8Z`} fill={ZZ.sand} />
      <path d={`M-74 146 Q0 ${146 - 120 * u} 74 146Z`} fill={ZZ.sand} />
      {p > 0 && p < 1 && <path d="M0 -6 V140" stroke={ZZ.sand} strokeWidth={5} />}
      <path d="M-60 -130 q-6 40 10 80" stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.5} />
    </g>
  );
};

// ─── Jahres-Säulen (Breite 760): n Säulen, Höhe wächst mit Zinseszins, letzte hervorgehoben ───────────────────────
export const Jahressaeulen: React.FC<{n: number; zeige: number; mit?: boolean}> = ({n, zeige, mit = true}) => (
  <g>
    {new Array(n).fill(0).map((_, i) => {
      const h = (mit ? Math.pow(1.025, i) * 250 : 250) * 1.1, k = c01(zeige * n - i), x = -380 + i * (760 / n);
      return <rect key={i} x={x} y={-h * k} width={760 / n - 6} height={h * k} rx={4} fill={i === n - 1 ? ZZ.gold : F.h} stroke={F.k} strokeWidth={3} />;
    })}
  </g>
);

// ─── Hintergrund: Winterhang mit Tannen, auf dem der Schneeball rollt ───────────────────────────────────────────
export const Winterhang: React.FC<{t: number}> = ({t}) => (
  <g opacity={0.5}>
    <path d="M-200 0 L-200 -520 Q800 -300 2000 -180 T4600 -60 V0Z" fill="#0E3424" />
    {new Array(26).fill(0).map((_, i) => {
      const x = -100 + i * 180 + random(`tx${i}`) * 60, h = 120 + random(`th${i}`) * 120, y = -Math.max(40, 480 - x * 0.18);
      return <g key={i} transform={`translate(${x} ${y})`}><path d={`M0 ${-h} L${h * 0.38} 0 H${-h * 0.38}Z`} fill="#0A2A1C" /><path d={`M0 ${-h} l${h * 0.12} ${h * 0.3} h${-h * 0.24}Z`} fill="#CFE6F2" opacity={0.6} /></g>;
    })}
    {new Array(40).fill(0).map((_, i) => <circle key={`f${i}`} cx={(random(`fx${i}`) * 4400 + t * 30) % 4400} cy={-900 + ((random(`fy${i}`) * 900 + t * 60) % 900)} r={3 + random(`fr${i}`) * 4} fill="white" opacity={0.5} />)}
  </g>
);
