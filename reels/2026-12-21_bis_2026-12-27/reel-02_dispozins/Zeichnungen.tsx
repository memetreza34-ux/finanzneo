import React from 'react';
import {random} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {F} from '../../2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/Zeichnungen';
import {Gesicht} from '../reel-01_inflation/Zeichnungen';

// Neue Motive für „Dispozins: Wie teuer ist das Minus?“ (20.12.2026).
// Selbst gezeichnetes SVG, Nullpunkt = Mitte unten, Kontur F.k mit 6 px, zwei Schattentöne, ein Glanzstrich. Keine echten Logos.

const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const c01 = (x: number) => Math.min(1, Math.max(0, x));
/** Farben: Konto-Karte (blau), Sessel (Samtrot), Taxameter (Gelb wie ein Taxi), Minus-Rot */
export const DI = {konto: '#5B8DEF', kontoH: '#9DBCF7', kontoD: '#3A63B8', sessel: '#B94A5A', sesselD: '#7E2D3B', taxi: '#FFC94A', taxiD: '#C9932A', rot: '#FF4D5E', papier: '#F6F1E3'};

// ─── Held: Girokonto als Kontoauszug-Bildschirm mit Gesicht und Beinen (300 × 420). stand = angezeigter Kontostand ──
export const Konto: React.FC<{t: number; stand: string; minus?: boolean; laune?: number; schreck?: number; schwitz?: number; sitzt?: boolean}> = ({t, stand, minus = false, laune = 0.5, schreck = 0, schwitz = 0, sitzt = false}) => {
  const atem = Math.sin(t * 2.5) * 3, bein = Math.sin(t * 2) * 4;
  return (
    <g>
      {!sitzt && <><path d={`M-50 -6 L${-52 + bein} -90 M50 -6 L${52 - bein} -90`} stroke={F.k} strokeWidth={10} strokeLinecap="round" /><path d="M-50 -6 h-30 M50 -6 h30" stroke={F.k} strokeWidth={12} strokeLinecap="round" /></>}
      <g transform={`translate(0 ${(sitzt ? -10 : -88) - Math.max(0, atem)})`}>
        <rect x={-150} y={-330} width={300} height={330} rx={30} fill={DI.konto} {...K} />
        <rect x={-142} y={-80} width={284} height={74} rx={24} fill={DI.kontoD} opacity={0.5} />
        <rect x={-118} y={-300} width={236} height={104} rx={14} fill={F.k} />
        <text y={-268} textAnchor="middle" fontFamily={FONT.body} fontWeight={800} fontSize={24} fill={F.mint} opacity={0.8}>Kontostand</text>
        <text y={-218} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={stand.length > 8 ? 44 : 52} fill={minus ? DI.rot : F.mint}>{stand}</text>
        <path d="M-130 -312 q30 -6 70 -6" stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.5} />
        <g transform="translate(0 -140)"><Gesicht t={t} laune={laune} schreck={schreck} schwitz={schwitz} /></g>
        {[-1, 1].map((r) => <path key={r} d={`M${r * 150} -150 q${r * 40} 24 ${r * 48} 70`} stroke={F.k} strokeWidth={10} fill="none" strokeLinecap="round" />)}
      </g>
    </g>
  );
};

// ─── Zins-Taxameter (260 × 380): zaehler = angezeigter Betrag, laeuft 0–1 = die Fahne ist unten und das Licht blinkt ──
export const Taxameter: React.FC<{t: number; zaehler: string; laeuft?: number; zeile?: string}> = ({t, zaehler, laeuft = 1, zeile = 'Dispozins'}) => (
  <g>
    <rect x={-20} y={-120} width={40} height={120} fill={F.d3} {...K} />
    <g transform="translate(0 -120)">
      <rect x={-140} y={-260} width={280} height={260} rx={28} fill={DI.taxi} {...K} />
      <rect x={-132} y={-60} width={264} height={52} rx={20} fill={DI.taxiD} opacity={0.6} />
      <rect x={-110} y={-226} width={220} height={96} rx={12} fill={F.k} />
      <text y={-162} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={zaehler.length > 6 ? 44 : 54} fill={DI.rot} style={{fontVariantNumeric: 'tabular-nums'}}>{zaehler}</text>
      <text y={-92} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={F.br0}>{zeile}</text>
      <path d="M-120 -240 q24 -6 60 -6" stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.55} />
      <g transform={`translate(140 -200) rotate(${90 * c01(laeuft)})`}><rect x={0} y={-16} width={110} height={32} rx={8} fill={DI.rot} {...K} /><text x={55} y={10} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={22} fill="white">TARIF</text></g>
      <circle cx={-90} cy={-268} r={18} fill={laeuft > 0.5 && Math.sin(t * 8) > 0 ? DI.rot : '#5A1A22'} {...K} />
    </g>
  </g>
);

// ─── Samt-Sessel (520 × 420): bequem, mit Kissen. Kinder sitzen drin (Nullpunkt Sitzfläche Mitte) ───────────────
export const Sessel: React.FC<{children?: React.ReactNode; wipp?: number}> = ({children, wipp = 0}) => (
  <g transform={`rotate(${wipp * 3} 0 0)`}>
    <path d="M-200 0 v-30 M200 0 v-30" stroke={F.br1} strokeWidth={18} strokeLinecap="round" />
    <rect x={-240} y={-420} width={480} height={300} rx={80} fill={DI.sessel} {...K} />
    <rect x={-230} y={-200} width={460} height={70} rx={30} fill={DI.sesselD} opacity={0.5} />
    <g transform="translate(0 -170)">{children}</g>
    <rect x={-250} y={-200} width={500} height={170} rx={50} fill={DI.sessel} {...K} />
    <rect x={-240} y={-90} width={480} height={56} rx={26} fill={DI.sesselD} opacity={0.55} />
    {[-1, 1].map((r) => <rect key={r} x={r > 0 ? 170 : -270} y={-300} width={100} height={260} rx={46} fill={DI.sessel} {...K} />)}
    <path d="M-210 -400 q50 -14 120 -14" stroke="white" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.35} />
  </g>
);

// ─── Münzturm (Breite 150): n Münzen übereinander, farbe der Banderole, beschriftung darunter ───────────────────────
export const Muenzturm: React.FC<{n: number; farbe?: string; text?: string; zeige?: number}> = ({n, farbe = F.amber, text, zeige = 1}) => {
  const sichtbar = Math.floor(n * c01(zeige));
  return (
    <g>
      {new Array(sichtbar).fill(0).map((_, i) => (
        <g key={i} transform={`translate(${Math.sin(i * 1.7) * 4} ${-i * 26})`}>
          <rect x={-75} y={-26} width={150} height={26} fill={F.br3} stroke={F.k} strokeWidth={5} />
          <ellipse cy={-26} rx={75} ry={13} fill={farbe} stroke={F.k} strokeWidth={5} />
        </g>
      ))}
      {text && <text y={-sichtbar * 26 - 40} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill={F.hell}>{text}</text>}
    </g>
  );
};

// ─── Dispo-Anzeige wie eine Tankuhr (420 × 300): voll 0–1, die rote Zone beginnt bei 75 % ─────────────────────────────
export const DispoUhr: React.FC<{voll: number; monat?: number}> = ({voll, monat = 0}) => {
  const w = (a: number) => Math.PI * (1 - a), r = 170, zeiger = w(c01(voll));
  const bogen = (a0: number, a1: number) => `M${Math.cos(w(a0)) * r} ${-Math.sin(w(a0)) * r - 60} A${r} ${r} 0 0 1 ${Math.cos(w(a1)) * r} ${-Math.sin(w(a1)) * r - 60}`;
  return (
    <g>
      <rect x={-230} y={-300} width={460} height={300} rx={40} fill={F.d2} {...K} />
      <path d={bogen(0, 0.75)} stroke={F.h} strokeWidth={34} fill="none" />
      <path d={bogen(0.75, 1)} stroke={DI.rot} strokeWidth={34} fill="none" />
      <path d={bogen(0, 1)} stroke={F.k} strokeWidth={4} fill="none" opacity={0.5} />
      <text x={Math.cos(w(0.75)) * (r + 48)} y={-Math.sin(w(0.75)) * (r + 48) - 52} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={F.hell}>75 %</text>
      <line x1={0} y1={-60} x2={Math.cos(zeiger) * (r - 20)} y2={-Math.sin(zeiger) * (r - 20) - 60} stroke={F.k} strokeWidth={16} strokeLinecap="round" />
      <line x1={0} y1={-60} x2={Math.cos(zeiger) * (r - 20)} y2={-Math.sin(zeiger) * (r - 20) - 60} stroke={F.amber} strokeWidth={8} strokeLinecap="round" />
      <circle cy={-60} r={22} fill={F.amber} {...K} />
      <text y={-14} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={28} fill={F.mint}>Dispo genutzt</text>
      {monat > 0 && <g transform="translate(0 -332)">{new Array(6).fill(0).map((_, i) => <g key={i} transform={`translate(${-175 + i * 70} 0)`}><rect x={-28} y={-28} width={56} height={56} rx={10} fill={i < monat ? DI.rot : F.d3} stroke={F.k} strokeWidth={5} /><text y={11} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={28} fill="white">{i + 1}</text></g>)}</g>}
    </g>
  );
};

// ─── Beratungstisch (620 × 330): zwei Stühle, Tisch, Sprechblase mit text ─────────────────────────────────────────
export const Beratung: React.FC<{t: number; text?: string; blase?: number}> = ({t, text = 'Beratung', blase = 1}) => (
  <g>
    <rect x={-220} y={-170} width={440} height={30} rx={10} fill={F.br3} {...K} />
    <path d="M-170 -140 V0 M170 -140 V0" stroke={F.br1} strokeWidth={16} strokeLinecap="round" />
    <rect x={-90} y={-230} width={180} height={60} rx={8} fill={DI.papier} {...K} />
    <path d="M-70 -210 h110 M-70 -190 h80" stroke={F.k} strokeWidth={5} strokeLinecap="round" opacity={0.5} />
    <g transform={`translate(0 ${-430 + 8 * Math.sin(t * 2.4)}) scale(${blase})`} opacity={c01(blase * 2)}>
      <rect x={-Math.max(190, text.length * 15 + 40)} y={-70} width={Math.max(380, text.length * 30 + 80)} height={120} rx={40} fill="white" {...K} />
      <path d="M-30 48 L-60 100 L20 48Z" fill="white" {...K} />
      <rect x={-50} y={30} width={66} height={16} fill="white" />
      <text y={12} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={50} fill={F.k}>{text}</text>
    </g>
  </g>
);

// ─── Hintergrund: Bankenviertel bei Nacht mit großen Prozent-Leuchtschriften und Zins-Laufbändern ───────────────────
export const Zinsviertel: React.FC<{t: number; rot?: number}> = ({t, rot = 0}) => (
  <g opacity={0.55}>
    {new Array(18).fill(0).map((_, i) => {
      const x = 40 + i * 260 + random(`zx${i}`) * 50, b = 150 + random(`zb${i}`) * 80, h = 320 + random(`zh${i}`) * 300;
      return (
        <g key={i} transform={`translate(${x} 0)`}>
          <rect x={-b / 2} y={-h} width={b} height={h} fill="#0D2E20" />
          {new Array(Math.floor(h / 60)).fill(0).map((_, j) => <rect key={j} x={-b / 2 + 18} y={-h + 30 + j * 60} width={b - 36} height={14} fill="#123827" />)}
          {i % 3 === 0 && <text y={-h - 24} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={110} fill={rot > 0.5 ? '#7A1A26' : '#1C5A3E'} opacity={0.6 + 0.3 * Math.sin(t * 1.5 + i)}>%</text>}
          {i % 3 === 1 && <g transform={`translate(0 ${-h * 0.55})`}><rect x={-b / 2 + 8} y={-20} width={b - 16} height={36} rx={4} fill="#071A11" /><text y={8} textAnchor="middle" fontFamily={FONT.body} fontWeight={800} fontSize={22} fill={rot > 0.5 ? '#C23A4A' : '#2C8F64'}>{(2 + random(`zz${i}`) * 13).toFixed(2).replace('.', ',')} %</text></g>}
        </g>
      );
    })}
  </g>
);
