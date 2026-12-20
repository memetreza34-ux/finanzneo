import React from 'react';
import {random} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {F} from '../../2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/Zeichnungen';

// Neue Motive für „Online bestellt: 14 Tage ab Erhalt“ (20.12.2026).
// Selbst gezeichnetes SVG, Nullpunkt = Mitte unten, Kontur F.k mit 6 px, zwei Schattentöne, ein Glanzstrich. Keine echten Logos.

const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const c01 = (x: number) => Math.min(1, Math.max(0, x));
/** Farben: Knopf (Rot), Browser (Hell), Porto (Blau), Geldbörse (Braun), Karton */
export const WR = {knopf: '#E8434F', knopfD: '#A82A35', knopfH: '#FF7F88', fenster: '#F4F7F5', leiste: '#C9D6CF', porto: '#4A7BD8', portoD: '#2F559E', boerse: '#8A5A33', boerseD: '#5E3B1F', karton: '#C9955B', rot: '#FF4D5E'};

// ─── Großer Knopf „Vertrag widerrufen“ (Breite 520): druck 0–1 = gedrückt, fertig 0–1 = grüner Haken ───────────────
export const Widerrufsknopf: React.FC<{druck?: number; fertig?: number; text?: string}> = ({druck = 0, fertig = 0, text = 'Vertrag widerrufen'}) => {
  const d = c01(druck) * 22;
  return (
    <g>
      <rect x={-270} y={-200} width={540} height={200} rx={40} fill={F.d2} {...K} />
      <rect x={-240} y={-190 + d} width={480} height={130} rx={34} fill={WR.knopfD} {...K} />
      <rect x={-240} y={-212 + d} width={480} height={130} rx={34} fill={fertig > 0.5 ? F.h : WR.knopf} {...K} />
      <path d={`M-210 ${-196 + d} q60 -10 140 -10`} stroke={fertig > 0.5 ? F.mint : WR.knopfH} strokeWidth={10} fill="none" strokeLinecap="round" />
      <text y={-132 + d} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={text.length > 14 ? 46 : 56} fill="white" stroke={F.k} strokeWidth={1.5}>{text}</text>
      {fertig > 0 && <g transform={`translate(230 -260) scale(${c01(fertig * 2)})`}><circle r={48} fill={F.h} {...K} /><path d="M-22 0 l15 15 l28 -32" fill="none" stroke={F.k} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></g>}
    </g>
  );
};

// ─── Shop im Browserfenster (680 × 520): zeigt Produkt-Kachel, maus 0–1 fährt zum Knopf unten, knopf = Text ─────────
export const ShopFenster: React.FC<{t: number; maus?: number; knopf?: string; gedrueckt?: number}> = ({t, maus = 0, knopf = 'Vertrag widerrufen', gedrueckt = 0}) => {
  const mx = 260 - 230 * c01(maus), my = -470 + 330 * c01(maus);
  return (
    <g>
      <rect x={-340} y={-520} width={680} height={500} rx={24} fill={WR.fenster} {...K} />
      <path d="M-340 -460 H340" stroke={F.k} strokeWidth={6} />
      <rect x={-334} y={-514} width={668} height={52} rx={18} fill={WR.leiste} />
      {[0, 1, 2].map((i) => <circle key={i} cx={-300 + i * 34} cy={-489} r={11} fill={[WR.rot, F.amber, F.h][i]} stroke={F.k} strokeWidth={3} />)}
      <rect x={-180} y={-506} width={420} height={34} rx={17} fill="white" stroke={F.k} strokeWidth={3} />
      <text x={-160} y={-482} fontFamily={FONT.body} fontWeight={700} fontSize={20} fill="#56645C">mein-konto / bestellungen</text>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${-300} ${-430 + i * 130})`}>
          <rect width={600} height={110} rx={14} fill="white" stroke={F.k} strokeWidth={4} />
          <rect x={14} y={14} width={82} height={82} rx={10} fill={i ? '#5B8DEF' : WR.rot} stroke={F.k} strokeWidth={3} />
          <path d={`M120 40 h${i ? 220 : 280} M120 72 h160`} stroke={F.k} strokeWidth={8} strokeLinecap="round" opacity={0.35} />
        </g>
      ))}
      <g transform={`translate(0 ${-60 + 20 * c01(gedrueckt) * 0})`}>
        <rect x={-180} y={-110 + 8 * c01(gedrueckt)} width={360} height={80} rx={20} fill={gedrueckt > 0.6 ? F.h : WR.knopf} {...K} />
        <text y={-58 + 8 * c01(gedrueckt)} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill="white">{gedrueckt > 0.6 ? 'Widerruf gesendet' : knopf}</text>
      </g>
      <g transform={`translate(${mx} ${my + Math.sin(t * 6) * 2})`}><path d="M0 0 L0 54 L14 42 L26 66 L36 61 L24 38 L42 38Z" fill="white" stroke={F.k} strokeWidth={4} strokeLinejoin="round" /></g>
    </g>
  );
};

// ─── Briefmarke Porto (220 × 260) mit Betrag, wer = Zeile darunter ─────────────────────────────────────────────
export const Porto: React.FC<{betrag?: string; wer?: string}> = ({betrag = 'Porto', wer}) => (
  <g>
    <rect x={-110} y={-260} width={220} height={260} rx={8} fill="white" {...K} strokeDasharray="10 8" />
    <rect x={-86} y={-236} width={172} height={212} rx={6} fill={WR.porto} stroke={F.k} strokeWidth={4} />
    <path d="M-56 -196 h112 v80 h-112z M-56 -196 l56 44 l56 -44" stroke={F.mint} strokeWidth={8} fill="none" strokeLinejoin="round" />
    <text y={-56} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={40} fill="white">{betrag}</text>
    {wer && <text y={50} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill={F.hell}>{wer}</text>}
  </g>
);

// ─── Geldbörse (300 × 220), voll 0–1 = Scheine schauen heraus, fliegt = Schein fliegt von rechts herein ────────────
export const Geldboerse: React.FC<{t: number; voll?: number; fliegt?: number}> = ({t, voll = 0, fliegt = 0}) => (
  <g>
    {fliegt > 0 && fliegt < 1 && <g transform={`translate(${400 * (1 - fliegt)} ${-260 - 120 * Math.sin(fliegt * Math.PI)}) rotate(${-30 * (1 - fliegt)})`}><rect x={-70} y={-36} width={140} height={72} rx={8} fill="#7FD3A0" {...K} /><text y={12} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={32} fill={F.k}>€</text></g>}
    {voll > 0 && [0, 1, 2].map((i) => <rect key={i} x={-110 + i * 60} y={-250 - 40 * c01(voll) + Math.sin(t * 3 + i) * 3} width={110} height={70} rx={8} fill="#7FD3A0" stroke={F.k} strokeWidth={5} transform={`rotate(${-8 + i * 8} ${-55 + i * 60} -220)`} />)}
    <rect x={-150} y={-220} width={300} height={220} rx={34} fill={WR.boerse} {...K} />
    <rect x={-142} y={-60} width={284} height={52} rx={22} fill={WR.boerseD} opacity={0.6} />
    <path d="M-150 -150 H90 Q150 -150 150 -100 V-60 H60 Q30 -60 30 -105 Q30 -150 90 -150" fill={WR.boerseD} {...K} />
    <circle cx={90} cy={-105} r={14} fill={F.amber} stroke={F.k} strokeWidth={4} />
    <path d="M-130 -196 q40 -8 100 -8" stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.3} />
  </g>
);

// ─── Hintergrund: Paketzentrum bei Nacht mit Förderbändern und Kartons ──────────────────────────────────────────
export const Paketzentrum: React.FC<{t: number}> = ({t}) => (
  <g opacity={0.5}>
    {[0, 1].map((r) => (
      <g key={r} transform={`translate(0 ${-240 - r * 260})`}>
        <rect x={-200} y={0} width={5000} height={26} fill="#0F3424" />
        {new Array(60).fill(0).map((_, i) => <circle key={i} cx={-200 + i * 84} cy={13} r={9} fill="#081F15" />)}
        {new Array(22).fill(0).map((_, i) => {
          const x = ((i * 230 + random(`p${r}${i}`) * 80 + t * (r ? 40 : -30) * 3) % 5000 + 5000) % 5000 - 200, w = 90 + random(`pw${r}${i}`) * 70;
          return <g key={`k${i}`} transform={`translate(${x} 0)`}><rect x={-w / 2} y={-w * 0.8} width={w} height={w * 0.8} fill="#2A4E3B" /><path d={`M0 ${-w * 0.8} V0`} stroke="#3B6B52" strokeWidth={8} /></g>;
        })}
      </g>
    ))}
  </g>
);
