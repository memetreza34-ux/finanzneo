import React from 'react';
import {random} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {F} from '../../2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/Zeichnungen';
import {Gesicht} from '../reel-01_inflation/Zeichnungen';

// Neue Motive für „Homeoffice-Pauschale: 6 € pro Tag“ (20.12.2026).
// Selbst gezeichnetes SVG, Nullpunkt = Mitte unten, Kontur F.k mit 6 px, zwei Schattentöne, ein Glanzstrich. Keine echten Logos.

const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const c01 = (x: number) => Math.min(1, Math.max(0, x));
/** Farben: Haus (Ziegel/Putz), Tafel, Balken (Mint/Amber), Buch */
export const HO = {putz: '#F2E3C6', putzD: '#CDB58A', dach: '#C4553F', dachD: '#8E3829', fenster: '#FFE28A', tafel: '#1F3D30', kreide: '#F4F7F5', buch1: '#5B8DEF', buch2: '#E8434F', buch3: '#F2B33D', rot: '#FF4D5E'};

// ─── Held: Zuhause mit Gesicht (Breite 440). licht 0–1 = Fenster leuchtet (Homeoffice-Tag), laune wie Gesicht ──────
export const Zuhause: React.FC<{t: number; licht?: number; laune?: number; schreck?: number; schwitz?: number; huepf?: number; schild?: string}> = ({t, licht = 1, laune = 0.6, schreck = 0, schwitz = 0, huepf = 0, schild}) => {
  const dy = -Math.abs(Math.sin(t * 5)) * 14 * huepf;
  return (
    <g transform={`translate(0 ${dy})`}>
      <rect x={-200} y={-330} width={400} height={330} fill={HO.putz} {...K} />
      <rect x={-192} y={-60} width={384} height={52} fill={HO.putzD} opacity={0.6} />
      <path d="M-240 -320 L0 -520 L240 -320Z" fill={HO.dach} {...K} />
      <path d="M-200 -340 L0 -505 L30 -480 L-170 -320Z" fill={HO.dachD} opacity={0.35} />
      <rect x={110} y={-500} width={50} height={110} fill={HO.dachD} {...K} />
      <g transform="translate(-95 -200) scale(0.8)"><Gesicht t={t} laune={laune} schreck={schreck} schwitz={schwitz} /></g>
      <rect x={40} y={-270} width={130} height={110} rx={8} fill={licht > 0.5 ? HO.fenster : '#2A3A33'} {...K} />
      <path d="M105 -270 V-160 M40 -215 H170" stroke={F.k} strokeWidth={5} />
      {licht > 0.5 && <g transform="translate(105 -178)"><rect x={-34} y={-24} width={68} height={24} rx={4} fill="#3A4A44" /><rect x={-28} y={-20} width={56} height={16} fill="#BFE9FF" /></g>}
      <rect x={60} y={-120} width={90} height={120} rx={8} fill={F.br2} {...K} />
      <circle cx={132} cy={-58} r={7} fill={F.amber} />
      {schild && <g transform="translate(-95 -40)"><rect x={-90} y={-30} width={180} height={50} rx={10} fill={F.hell} stroke={F.k} strokeWidth={5} /><text y={6} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={F.k}>{schild}</text></g>}
    </g>
  );
};

// ─── Strichliste an der Tafel (Breite 560): n Striche in Fünferbündeln, text = Zeile unten ─────────────────────────
export const Strichliste: React.FC<{n: number; text?: string}> = ({n, text}) => {
  const bund = Math.ceil(n / 5);
  return (
    <g>
      <rect x={-290} y={-420} width={580} height={380} rx={18} fill={F.br2} {...K} />
      <rect x={-266} y={-396} width={532} height={332} rx={10} fill={HO.tafel} />
      {new Array(Math.min(bund, 12)).fill(0).map((_, b) => {
        const m = Math.min(5, n - b * 5), x0 = -240 + (b % 4) * 128, y0 = -370 + Math.floor(b / 4) * 100;
        return (
          <g key={b} transform={`translate(${x0} ${y0})`}>
            {new Array(Math.min(4, m)).fill(0).map((_, i) => <path key={i} d={`M${i * 22} 0 V70`} stroke={HO.kreide} strokeWidth={7} strokeLinecap="round" />)}
            {m === 5 && <path d="M-10 60 L80 10" stroke={HO.kreide} strokeWidth={7} strokeLinecap="round" />}
          </g>
        );
      })}
      <rect x={-60} y={-50} width={120} height={14} rx={6} fill={F.br1} />
      {text && <text y={-446} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={40} fill={F.hell}>{text}</text>}
    </g>
  );
};

// ─── Zwei Balken (Breite 600): links = Wert, rechts = Grenze. Ober-Text je Balken, max = Skala ─────────────────────
export const Balkenpaar: React.FC<{links: number; rechts: number; max?: number; textL?: string; textR?: string; zeige?: number; drauf?: number}> = ({links, rechts, max = 1600, textL = '', textR = '', zeige = 1, drauf = 0}) => {
  const h = (v: number) => (v / max) * 560 * c01(zeige);
  return (
    <g>
      <rect x={-260} y={-h(links)} width={200} height={h(links)} rx={10} fill={F.h} {...K} />
      {drauf > 0 && <rect x={-260} y={-h(links) - h(drauf)} width={200} height={h(drauf)} rx={10} fill={F.amber} {...K} />}
      <rect x={60} y={-h(rechts)} width={200} height={h(rechts)} rx={10} fill={F.d3} {...K} />
      <path d={`M-300 ${-h(rechts)} H300`} stroke={HO.rot} strokeWidth={6} strokeDasharray="16 12" />
      <text x={-160} y={-h(links + drauf) - 20} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={40} fill={F.hell}>{textL}</text>
      <text x={160} y={-h(rechts) - 20} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={40} fill={F.hell}>{textR}</text>
    </g>
  );
};

// ─── Bücherstapel (Breite 260): n Bücher (1–4) ────────────────────────────────────────────────────────────────
export const Buecher: React.FC<{n?: number}> = ({n = 3}) => (
  <g>
    {new Array(n).fill(0).map((_, i) => (
      <g key={i} transform={`translate(${(i % 2) * 14 - 7} ${-i * 54}) rotate(${(i % 2 ? 2 : -2)})`}>
        <rect x={-130} y={-54} width={260} height={54} rx={6} fill={[HO.buch1, HO.buch2, HO.buch3, F.h][i % 4]} {...K} />
        <rect x={-120} y={-44} width={20} height={34} fill="white" opacity={0.5} />
        <path d="M-80 -27 h150" stroke={F.k} strokeWidth={4} opacity={0.4} />
      </g>
    ))}
  </g>
);

// ─── Hintergrund: Wohnsiedlung bei Nacht, viele Fenster leuchten (Homeoffice) ────────────────────────────────────
export const Siedlung: React.FC<{t: number; an?: number}> = ({t, an = 0.6}) => (
  <g opacity={0.5}>
    {new Array(18).fill(0).map((_, i) => {
      const x = 40 + i * 260 + random(`hx${i}`) * 40, b = 200 + random(`hb${i}`) * 40, h = 180 + random(`hh${i}`) * 80;
      return (
        <g key={i} transform={`translate(${x} 0)`}>
          <rect x={-b / 2} y={-h} width={b} height={h} fill="#0E3122" />
          <path d={`M${-b / 2 - 20} ${-h} L0 ${-h - 110} L${b / 2 + 20} ${-h}Z`} fill="#0B2519" />
          {[0, 1, 2, 3].map((j) => <rect key={j} x={-b / 2 + 24 + (j % 2) * (b / 2 - 10)} y={-h + 30 + Math.floor(j / 2) * 70} width={b / 2 - 50} height={44} fill={random(`hw${i}${j}`) < an ? '#E8C46A' : '#123827'} opacity={0.55 + 0.2 * Math.sin(t + i + j)} />)}
        </g>
      );
    })}
  </g>
);
