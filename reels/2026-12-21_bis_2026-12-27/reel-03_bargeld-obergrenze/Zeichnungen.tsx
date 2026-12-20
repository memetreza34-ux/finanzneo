import React from 'react';
import {random} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {F} from '../../2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/Zeichnungen';
import {Gesicht} from '../reel-01_inflation/Zeichnungen';

// Neue Motive für „Bargeld-Obergrenze: 10.000 € ab 2027“ (20.12.2026).
// Selbst gezeichnetes SVG, Nullpunkt = Mitte unten, Kontur F.k mit 6 px, zwei Schattentöne, ein Glanzstrich. Keine echten Logos.

const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const c01 = (x: number) => Math.min(1, Math.max(0, x));
/** Farben: Koffer (Leder), Schein-Grün, Auto (Kirschrot), Schranke (Rot/Weiß), Stern-Gold */
export const BG = {leder: '#8A5A33', lederH: '#B57D4C', lederD: '#5E3B1F', schein: '#7FD3A0', scheinD: '#4E9E6F', auto: '#D9485A', autoD: '#9C2E3D', autoH: '#F07A88', rot: '#FF4D5E', gold: '#FFD34D', blau: '#2B4C9B'};

/** Ein Bündel Scheine von der Seite (Breite 170, Höhe 46) */
const Pack: React.FC<{x?: number; y?: number}> = ({x = 0, y = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-85} y={-46} width={170} height={46} rx={6} fill={BG.schein} {...K} />
    <rect x={-85} y={-18} width={170} height={18} rx={4} fill={BG.scheinD} opacity={0.6} />
    <rect x={-22} y={-46} width={44} height={46} fill={F.amber} stroke={F.k} strokeWidth={5} />
  </g>
);

// ─── Held: Geldkoffer mit Gesicht (360 × 330). packs = Bündel, die oben herausschauen (0–6), offen 0–1 ─────────────
export const Geldkoffer: React.FC<{t: number; packs?: number; offen?: number; laune?: number; schreck?: number; schwitz?: number; text?: string}> = ({t, packs = 3, offen = 0, laune = 0.6, schreck = 0, schwitz = 0, text}) => {
  const bein = Math.sin(t * 2.2) * 4, atem = Math.max(0, Math.sin(t * 2.5)) * 3;
  return (
    <g>
      <path d={`M-90 -6 L${-92 + bein} -70 M90 -6 L${92 - bein} -70`} stroke={F.k} strokeWidth={10} strokeLinecap="round" />
      <path d="M-90 -6 h-30 M90 -6 h30" stroke={F.k} strokeWidth={12} strokeLinecap="round" />
      <g transform={`translate(0 ${-66 - atem})`}>
        <g transform={`translate(0 -250) rotate(${-38 * c01(offen)} -170 0)`}>
          {new Array(Math.min(6, packs)).fill(0).map((_, i) => <Pack key={i} x={-110 + (i % 3) * 110} y={-4 - Math.floor(i / 3) * 40 + 40 * (1 - c01(offen))} />)}
        </g>
        <rect x={-180} y={-260} width={360} height={260} rx={30} fill={BG.leder} {...K} />
        <rect x={-172} y={-70} width={344} height={62} rx={24} fill={BG.lederD} opacity={0.6} />
        <path d="M-180 -200 H180" stroke={F.k} strokeWidth={5} opacity={0.6} />
        <path d="M-60 -260 v-40 q0 -20 20 -20 h80 q20 0 20 20 v40" fill="none" stroke={F.k} strokeWidth={16} />
        <path d="M-60 -260 v-40 q0 -20 20 -20 h80 q20 0 20 20 v40" fill="none" stroke={BG.lederD} strokeWidth={8} />
        {[-120, 120].map((x) => <rect key={x} x={x - 20} y={-214} width={40} height={30} rx={6} fill={F.amber} stroke={F.k} strokeWidth={5} />)}
        <path d="M-160 -244 q40 -8 100 -8" stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.35} />
        <g transform="translate(0 -110)"><Gesicht t={t} laune={laune} schreck={schreck} schwitz={schwitz} /></g>
        {text && <g transform="translate(0 -24)"><rect x={-110} y={-30} width={220} height={44} rx={10} fill={F.hell} stroke={F.k} strokeWidth={5} /><text y={2} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={F.k}>{text}</text></g>}
      </g>
    </g>
  );
};

// ─── Schlagbaum (Breite 560): zu = 1 heißt Schranke unten, schild = Text auf dem Schild am Pfosten ──────────────────
export const Schlagbaum: React.FC<{t: number; zu?: number; schild?: string}> = ({t, zu = 1, schild = 'max. 10.000 €'}) => (
  <g>
    <rect x={-300} y={-300} width={50} height={300} fill={F.d3} {...K} />
    <rect x={-310} y={-30} width={70} height={30} rx={6} fill={F.d2} {...K} />
    <g transform={`translate(-275 -240) rotate(${-80 * (1 - c01(zu))})`}>
      <rect x={0} y={-22} width={560} height={44} rx={22} fill="white" {...K} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={40 + i * 110} y={-19} width={55} height={38} fill={BG.rot} />)}
      <rect x={0} y={-22} width={560} height={44} rx={22} fill="none" {...K} />
      <circle cx={540} cy={0} r={14} fill={Math.sin(t * 6) > 0 && zu > 0.5 ? BG.rot : '#5A1A22'} stroke={F.k} strokeWidth={4} />
    </g>
    <circle cx={-275} cy={-240} r={22} fill={F.amber} {...K} />
    <g transform="translate(-275 -360)">
      <rect x={-140} y={-46} width={280} height={80} rx={14} fill={F.hell} {...K} />
      <text y={8} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={schild.length > 12 ? 32 : 40} fill={BG.rot}>{schild}</text>
    </g>
  </g>
);

// ─── Gebrauchtwagen (Breite 560) mit Preisschild hinter der Scheibe ────────────────────────────────────────────────
export const Gebrauchtwagen: React.FC<{t: number; preis?: string; huepf?: number; laune?: number}> = ({t, preis = '12.000 €', huepf = 0, laune = 0.6}) => {
  const dy = -Math.abs(Math.sin(t * 6)) * 10 * huepf;
  return (
    <g transform={`translate(0 ${dy})`}>
      {[-170, 170].map((x) => <g key={x} transform={`translate(${x} -52)`}><circle r={52} fill={F.k} /><circle r={24} fill="#9AA7A1" stroke={F.k} strokeWidth={5} /></g>)}
      <path d="M-270 -60 V-150 Q-262 -180 -230 -186 L-150 -196 L-90 -276 Q-76 -292 -50 -292 H110 Q140 -292 156 -270 L210 -196 L250 -188 Q276 -180 276 -150 V-60 Z" fill={BG.auto} {...K} />
      <path d="M-268 -110 H274 V-64 H-268Z" fill={BG.autoD} opacity={0.5} />
      <path d="M-70 -268 H100 Q120 -268 130 -254 L172 -200 H-128 Z" fill="#BFE9FF" stroke={F.k} strokeWidth={5} />
      <path d="M20 -268 V-200" stroke={F.k} strokeWidth={6} />
      <path d="M-240 -176 q60 -10 120 -12" stroke={BG.autoH} strokeWidth={9} fill="none" strokeLinecap="round" />
      <circle cx={254} cy={-150} r={14} fill={F.amberH} stroke={F.k} strokeWidth={4} />
      <g transform={`translate(-60 -150) scale(0.8)`}><Gesicht t={t} laune={laune} /></g>
      <g transform="translate(90 -240) rotate(-6)">
        <rect x={-58} y={-26} width={116} height={46} rx={6} fill={F.amber} stroke={F.k} strokeWidth={4} />
        <text y={6} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={preis.length > 8 ? 22 : 26} fill={F.k}>{preis}</text>
      </g>
    </g>
  );
};

// ─── Kartenterminal (180 × 300) mit Karte, bezahlt 0–1 = grüner Haken ───────────────────────────────────────────
export const Kartenterminal: React.FC<{betrag?: string; bezahlt?: number}> = ({betrag = '2.000 €', bezahlt = 0}) => (
  <g>
    <rect x={-90} y={-300} width={180} height={300} rx={26} fill={F.d2} {...K} />
    <rect x={-70} y={-276} width={140} height={90} rx={10} fill={F.k} />
    <text y={-224} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={F.mint}>{betrag}</text>
    {new Array(9).fill(0).map((_, i) => <rect key={i} x={-60 + (i % 3) * 44} y={-168 + Math.floor(i / 3) * 40} width={34} height={28} rx={6} fill={F.d3} stroke={F.k} strokeWidth={3} />)}
    <g transform={`translate(${30 + 60 * (1 - c01(bezahlt * 2))} ${-330 + 20 * c01(bezahlt * 2)}) rotate(-12)`}>
      <rect x={-70} y={-44} width={140} height={88} rx={12} fill={BG.blau} {...K} />
      <rect x={-50} y={-16} width={34} height={26} rx={4} fill={F.amber} stroke={F.k} strokeWidth={3} />
    </g>
    {bezahlt > 0.6 && <g transform="translate(0 -230)" opacity={c01((bezahlt - 0.6) * 4)}><circle r={46} fill={F.h} {...K} /><path d="M-20 0 l14 14 l26 -30" fill="none" stroke={F.k} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>}
  </g>
);

// ─── Sternenkreis (Durchmesser 360): zwölf Sterne, die nacheinander aufleuchten (p 0–1) ───────────────────────────
export const Sternkreis: React.FC<{t: number; p?: number; text?: string}> = ({t, p = 1, text = 'EU'}) => (
  <g transform="translate(0 -220)">
    <circle r={190} fill={BG.blau} {...K} />
    {new Array(12).fill(0).map((_, i) => {
      const w = (i / 12) * Math.PI * 2 - Math.PI / 2, an = c01(p * 12 - i);
      return <path key={i} transform={`translate(${Math.cos(w) * 130} ${Math.sin(w) * 130}) scale(${0.4 + 0.6 * an}) rotate(${t * 20})`} d="M0 -24 L7 -8 L24 -8 L10 3 L15 20 L0 10 L-15 20 L-10 3 L-24 -8 L-7 -8Z" fill={BG.gold} opacity={0.3 + 0.7 * an} stroke={F.k} strokeWidth={2} />;
    })}
    <text y={26} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={84} fill={F.hell}>{text}</text>
  </g>
);

// ─── Meldestelle: Aktenordner mit Stempel (240 × 330), stempel 0–1 knallt den Stempel drauf ───────────────────────
export const Meldeakte: React.FC<{stempel?: number; text?: string}> = ({stempel = 0, text = 'GEMELDET'}) => (
  <g>
    <rect x={-120} y={-330} width={240} height={330} rx={14} fill="#E8E1CF" {...K} />
    <rect x={-120} y={-330} width={50} height={330} rx={10} fill={F.d3} {...K} />
    <circle cx={-95} cy={-80} r={14} fill={F.hell} stroke={F.k} strokeWidth={4} />
    <rect x={-50} y={-290} width={140} height={50} rx={6} fill="white" stroke={F.k} strokeWidth={4} />
    <text x={20} y={-256} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={22} fill={F.k}>Meldestelle</text>
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M-40 ${-200 + i * 32} h120`} stroke={F.k} strokeWidth={5} strokeLinecap="round" opacity={0.35} />)}
    {stempel > 0 && <g transform={`translate(20 -110) rotate(-14) scale(${1 + 0.6 * (1 - c01(stempel * 3))})`} opacity={c01(stempel * 3)}>
      <rect x={-105} y={-34} width={210} height={64} rx={8} fill="none" stroke={BG.rot} strokeWidth={7} />
      <text y={12} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill={BG.rot}>{text}</text>
    </g>}
  </g>
);

// ─── Hintergrund: Autohof bei Nacht, Reihen von Autos mit Preisschildern und Lichterkette ─────────────────────────
export const Autohof: React.FC<{t: number}> = ({t}) => (
  <g opacity={0.5}>
    <path d="M-200 -560 Q600 -500 1400 -560 T3000 -560 T4600 -560" fill="none" stroke="#1B4A34" strokeWidth={4} />
    {new Array(40).fill(0).map((_, i) => <circle key={`l${i}`} cx={-200 + i * 120} cy={-546 + 10 * Math.sin(i * 1.3)} r={9} fill={['#FFD34D', '#FF4D5E', '#7FD3A0'][i % 3]} opacity={0.4 + 0.4 * Math.sin(t * 3 + i)} />)}
    {new Array(16).fill(0).map((_, i) => {
      const x = i * 300 + random(`ah${i}`) * 40;
      return (
        <g key={i} transform={`translate(${x} -40) scale(0.5)`}>
          <path d="M-270 -60 V-150 Q-262 -180 -230 -186 L-150 -196 L-90 -276 Q-76 -292 -50 -292 H110 Q140 -292 156 -270 L210 -196 L250 -188 Q276 -180 276 -150 V-60 Z" fill="#103826" />
          <rect x={30} y={-262} width={110} height={44} rx={6} fill="#1F5A3E" />
          {[-170, 170].map((w) => <circle key={w} cx={w} cy={-52} r={50} fill="#061810" />)}
        </g>
      );
    })}
  </g>
);
