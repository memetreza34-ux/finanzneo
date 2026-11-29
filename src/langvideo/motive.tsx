import React from 'react';
import {Auto, F, R} from '../shorts/motive';
// Motive der Langvideos (zusätzlich zu src/shorts/motive.tsx). Nullpunkt = Mitte unten.
export {Umschlag, Schein, Briefbogen, Lupe, Hammer, Taler} from '../../youtube/2026-11-25_muster-langvideo/Zeichnungen';
const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const TXT = {fontFamily: 'Inter, sans-serif', textAnchor: 'middle' as const};
const PAPIER = '#FBF6E8', SCH = '#E6DCC2';

/** Aktenordner (440 × 480). Kinder stecken zwischen Rücken und Front */
export const Ordner: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <g>
    <path d="M-220 -2 V-470 H-70 L-40 -500 H220 V-2 Z" fill={F.m} {...K} /><path d="M-206 -440 H206 V-20 H-206 Z" fill={F.d2} />
    {children}
    <path d="M-220 -14 V-380 Q-220 -392 -208 -392 H208 Q220 -392 220 -380 V-14 Q220 -2 208 -2 H-208 Q-220 -2 -220 -14 Z" fill={F.h} {...K} /><path d="M130 -389 H208 Q217 -389 217 -380 V-14 Q217 -5 208 -5 H130 Z" fill={F.m} />
    <path d="M-196 -366 V-60" stroke={F.mint} strokeWidth={9} strokeLinecap="round" />
    <rect x={-130} y={-300} width={230} height={92} rx={10} fill={PAPIER} {...K} /><text x={-15} y={-240} {...TXT} fontWeight={900} fontSize={50} fill={F.d2}>BANK</text>
    <circle cx={-15} cy={-110} r={38} fill={F.d1} {...K} /><circle cx={-15} cy={-110} r={20} fill={F.m} />
  </g>
);
/** Handy (330 × 620). art zustimmen: Knopf (druck 0–1), art haken: Kästchen (haken 0–1) */
export const Handy: React.FC<{art: 'zustimmen' | 'haken'; druck?: number; haken?: number; puls?: number}> = ({art, druck = 0, haken = 0, puls = 0}) => (
  <g>
    <rect x={-165} y={-620} width={330} height={618} rx={46} fill="#16241D" {...K} /><rect x={-144} y={-592} width={288} height={562} rx={26} fill="#F4FFFB" /><rect x={-46} y={-582} width={92} height={22} rx={11} fill="#16241D" />
    <text y={-500} {...TXT} fontWeight={900} fontSize={38} fill={F.k}>Neue Preise</text>
    {[0, 1, 2].map((i) => <path key={i} d={`M-110 ${-448 + i * 34} H${[110, 80, 30][i]}`} stroke="#CFE0D7" strokeWidth={14} strokeLinecap="round" />)}
    <rect x={-112} y={-330} width={224} height={76} rx={14} fill="#E3F3EA" /><text y={-280} {...TXT} fontWeight={900} fontSize={46} fill={R.m}>10,90 €</text>
    {art === 'zustimmen' ? <g transform={`translate(0 -140) scale(${1 - druck * 0.08 + puls * 0.05})`}><rect x={-122} y={-46} width={244} height={92} rx={24} fill="#2CF08F" {...K} /><text y={14} {...TXT} fontWeight={900} fontSize={37} fill={F.k}>Zustimmen</text></g>
      : <g transform="translate(0 -140)"><rect x={-112} y={-38} width={76} height={76} rx={14} fill={haken > 0 ? '#2CF08F' : 'white'} {...K} />{haken > 0 && <path d="M-96 0 l16 18 l30 -38" stroke={F.k} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={80} strokeDashoffset={80 * (1 - haken)} />}<text x={-16} y={14} fontFamily="Inter, sans-serif" fontWeight={800} fontSize={27} fill={F.k}>Ich bin ein-</text><text x={-16} y={46} fontFamily="Inter, sans-serif" fontWeight={800} fontSize={27} fill={F.k}>verstanden</text></g>}
  </g>
);
/** Laptop (760 × 480), Kinder auf dem Bildschirm: Mitte = 0/0, Platz 600 × 350 */
export const Laptop: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <g><rect x={-325} y={-470} width={650} height={430} rx={26} fill="#16241D" {...K} /><rect x={-300} y={-446} width={600} height={366} rx={12} fill="#F4FFFB" /><g transform="translate(0 -263)">{children}</g><path d="M-400 -42 H400 L376 -6 Q374 -2 366 -2 H-366 Q-374 -2 -376 -6 Z" fill={F.mint} {...K} /><path d="M-70 -40 H70 L60 -24 H-60 Z" fill={F.h} /></g>
);
/** Kalenderblatt (340 × 400) */
export const Kalender: React.FC<{oben: string; zahl: string; rot?: boolean}> = ({oben, zahl, rot}) => (
  <g><rect x={-170} y={-380} width={340} height={378} rx={22} fill={PAPIER} {...K} /><path d="M-170 -270 V-358 Q-170 -380 -148 -380 H148 Q170 -380 170 -358 V-270 Z" fill={rot ? R.m : F.m} {...K} />{[-90, 90].map((x) => <rect key={x} x={x - 12} y={-412} width={24} height={62} rx={12} fill={F.mint} {...K} />)}<text y={-298} {...TXT} fontWeight={900} fontSize={50} fill="white">{oben}</text><text y={-86} {...TXT} fontWeight={900} fontSize={zahl.length > 2 ? 118 : 180} letterSpacing={-6} fill={rot ? R.m : F.k}>{zahl}</text></g>
);
/** Papier mit Überschrift (320 × 420). haken 0–1 hakt die Zeilen ab */
export const Zettel: React.FC<{kopf: string; zeilen?: number; haken?: number; farbe?: string; fett?: string}> = ({kopf, zeilen = 4, haken = 0, farbe = F.m, fett}) => (
  <g><path d="M-160 -2 V-420 H110 L160 -370 V-2 Z" fill={PAPIER} {...K} /><path d="M110 -420 V-370 H160 Z" fill={SCH} {...K} /><rect x={-132} y={-388} width={212} height={58} rx={10} fill={farbe} /><text x={-26} y={-347} {...TXT} fontWeight={900} fontSize={Math.min(36, 330 / Math.max(1, kopf.length))} fill="white">{kopf}</text>
    {new Array(zeilen).fill(0).map((_, i) => { const y = -282 + i * 58, h = Math.min(1, Math.max(0, haken * zeilen - i)); return <g key={i}><path d={`M-78 ${y} H${[120, 90, 124, 60][i % 4]}`} stroke="#CFC8B2" strokeWidth={14} strokeLinecap="round" /><circle cx={-116} cy={y} r={17} fill={h > 0 ? '#2CF08F' : 'white'} stroke={F.k} strokeWidth={4} />{h > 0 && <path d={`M-124 ${y} l6 7 l12 -14`} stroke={F.k} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</g>; })}
    {fett && <text y={-36} {...TXT} fontWeight={900} fontSize={46} fill={R.m}>{fett}</text>}
  </g>
);
/** Gutschein (640 × 300) */
export const Gutschein: React.FC<{betrag: string}> = ({betrag}) => (
  <g><path d="M-320 -300 H320 V-196 A46 46 0 0 0 320 -104 V-2 H-320 V-104 A46 46 0 0 0 -320 -196 Z" fill="#2CF08F" {...K} /><path d="M-150 -280 V-20" stroke={F.k} strokeWidth={5} strokeDasharray="16 14" /><g transform="translate(-204 -150) scale(2.3)"><path d="M9 -13 A15 15 0 1 0 9 13 M-18 -4 H2 M-18 4 H2" stroke={F.k} strokeWidth={6} fill="none" strokeLinecap="round" /></g><text x={85} y={-190} {...TXT} fontWeight={900} fontSize={56} fill={F.k}>GUTSCHEIN</text><text x={85} y={-66} {...TXT} fontWeight={900} fontSize={126} letterSpacing={-5} fill={F.k}>{betrag}</text></g>
);
/** Auto mit Umzugskisten */
export const Umzug: React.FC<{t: number}> = ({t}) => { const w = Math.abs(Math.sin(t * 9)) * 7; return <g><g transform={`translate(0 ${-w})`}>{[[-110, 0], [20, 0], [-46, -96]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${-216 + y})`}><rect x={-60} y={-92} width={120} height={94} rx={8} fill={F.br4} {...K} /><path d="M-60 -60 H60" stroke={F.br3} strokeWidth={6} /><rect x={-16} y={-92} width={32} height={46} fill={F.amberH} /></g>)}</g><Auto t={t} fahrt={1} /></g>; };
