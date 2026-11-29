import React from 'react';
import {F, R} from '../../src/shorts/motive';
import {mix} from '../../src/shorts/kern';

// Neue Motive für das Langvideo „Girokonto“. Nullpunkt = Mitte unten, gleiche Kontur wie die Shorts.
const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const PAPIER = '#FBF6E8', SCH = '#E6DCC2';

/** Umschlag mit Gesicht (380 × 260). schlaf 0–1, offen 0–1, blick −1…1 */
export const Umschlag: React.FC<{t: number; schlaf?: number; offen?: number; blick?: number; froh?: number; children?: React.ReactNode}> = ({t, schlaf = 0, offen = 0, blick = 0, froh = 0, children}) => {
  const at = Math.sin(t * 2.2) * schlaf, klappe = mix(-128, -396, offen);
  return (
    <g transform={`scale(${1 + at * 0.012} ${1 - at * 0.02})`}>
      {offen > 0.45 && <path d={`M-190 -256 L0 ${klappe} L190 -256 Z`} fill={SCH} {...K} />}
      <rect x={-190} y={-260} width={380} height={258} rx={14} fill="#CDBF9C" {...K} />
      {children}
      <path d="M-190 -250 L-20 -118 Q0 -104 20 -118 L190 -250 V-16 Q190 -2 176 -2 H-176 Q-190 -2 -190 -16 Z" fill={PAPIER} {...K} />
      <path d="M70 -156 L187 -246 V-16 Q187 -5 176 -5 H110 Q150 -80 70 -156 Z" fill={SCH} />
      <path d="M-186 -8 L-70 -92 M186 -8 L70 -92" stroke={SCH} strokeWidth={5} />
      {offen <= 0.45 && <><path d={`M-190 -252 Q-190 -260 -176 -260 H176 Q190 -260 190 -252 L16 ${klappe + 8} Q0 ${klappe + 18} -16 ${klappe + 8} Z`} fill={PAPIER} {...K} /><path d={`M30 -257 H176 Q186 -257 184 -250 L18 ${klappe + 4} Q80 -200 30 -257 Z`} fill={SCH} /></>}
      {offen < 0.1 && <g transform="translate(0 -150)"><circle r={34} fill={R.m} {...K} strokeWidth={5} /><path d="M9 -13 A15 15 0 1 0 9 13 M-18 -4 H2 M-18 4 H2" stroke="#FFE9E9" strokeWidth={5} fill="none" strokeLinecap="round" /></g>}
      <g transform="translate(0 -62)">
        {schlaf > 0.5 ? <path d="M-64 -8 q17 14 34 0 M30 -8 q17 14 34 0" stroke={F.k} strokeWidth={8} fill="none" strokeLinecap="round" /> : [-46, 46].map((x) => <g key={x}><ellipse cx={x} cy={-8} rx={12} ry={14} fill={F.k} /><circle cx={x + blick * 5 + 3} cy={-13} r={4.5} fill="white" /></g>)}
        {schlaf > 0.5 ? <ellipse cx={0} cy={26} rx={11} ry={8 + at * 4} fill={F.k} /> : froh > 0.5 ? <path d="M-26 14 Q0 48 26 14 Z" fill={F.k} /> : <path d="M-18 22 q18 10 36 0" stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" />}
        <ellipse cx={-84} cy={14} rx={16} ry={9} fill="#F7B79A" opacity={0.7} /><ellipse cx={84} cy={14} rx={16} ry={9} fill="#F7B79A" opacity={0.7} />
      </g>
    </g>
  );
};

/** Geldschein, Mitte = Nullpunkt (190 × 96) */
export const Schein: React.FC<{hoch?: boolean}> = ({hoch}) => <g><rect x={-95} y={-48} width={190} height={96} rx={10} fill={F.h} {...K} /><rect x={-80} y={-34} width={160} height={68} rx={6} fill="none" stroke={F.mint} strokeWidth={4} /><circle r={25} fill={F.mint} /><path transform={hoch ? 'rotate(90)' : undefined} d="M9 -13 A15 15 0 1 0 9 13 M-18 -4 H2 M-18 4 H2" stroke={F.d3} strokeWidth={6} fill="none" strokeLinecap="round" /></g>;

/** Brief der Bank (520 × 660) mit Kleingedrucktem unten */
export const Briefbogen: React.FC = () => (
  <g>
    <path d="M-260 -4 V-650 H190 L260 -580 V-4 Z" fill={PAPIER} {...K} strokeWidth={8} /><path d="M190 -650 V-580 H260 Z" fill={SCH} {...K} />
    <g transform="translate(-196 -562) scale(0.13)"><path d="M-300 -330 L0 -480 L300 -330 Z" fill={F.m} {...K} strokeWidth={30} /><path d="M-230 -300 V-60 M-75 -300 V-60 M75 -300 V-60 M230 -300 V-60" stroke={F.m} strokeWidth={70} /><path d="M-310 -20 H310" stroke={F.m} strokeWidth={70} strokeLinecap="round" /></g>
    <text x={-120} y={-572} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={38} fill={F.d3}>Deine Bank</text>
    <text x={-216} y={-476} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={42} letterSpacing={-1} fill={F.k}>Ihr Konto wird teurer</text>
    {[0, 1, 2].map((i) => <path key={i} d={`M-210 ${-420 + i * 34} H${[200, 170, 60][i]}`} stroke="#CFC8B2" strokeWidth={13} strokeLinecap="round" />)}
    <rect x={-216} y={-312} width={432} height={92} rx={14} fill="#F1E8CF" /><text x={-190} y={-250} fontFamily="Inter, sans-serif" fontWeight={800} fontSize={46} fill="#8B8168">6,90 €</text><path d="M-30 -266 H26 M8 -284 L28 -266 L8 -248" stroke={R.m} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /><text x={48} y={-250} fontFamily="Inter, sans-serif" fontWeight={900} fontSize={46} fill={R.m}>10,90 €</text>
    {[0, 1].map((i) => <path key={i} d={`M-210 ${-184 + i * 34} H${[190, 110][i]}`} stroke="#CFC8B2" strokeWidth={13} strokeLinecap="round" />)}
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-210 ${-102 + i * 17} H${[206, 190, 204, 196, 40][i]}`} stroke="#DDD5BD" strokeWidth={6} strokeLinecap="round" />)}
  </g>
);
/** Lupe, Mitte des Glases = Nullpunkt (Radius 150) */
export const Lupe: React.FC<{winkel?: number; children?: React.ReactNode}> = ({winkel = 0, children}) => (
  <g>
    <g transform={`rotate(${winkel})`}><path d="M112 112 L236 236" stroke={F.k} strokeWidth={64} strokeLinecap="round" /><path d="M112 112 L236 236" stroke={F.br3} strokeWidth={48} strokeLinecap="round" /><path d="M128 112 L246 230" stroke={F.br4} strokeWidth={10} strokeLinecap="round" /></g>
    <circle r={150} fill="#F4FFFB" /><g clipPath="url(#lupenglas)">{children}</g><clipPath id="lupenglas"><circle r={146} /></clipPath>
    <circle r={150} fill="none" stroke={F.k} strokeWidth={34} /><circle r={150} fill="none" stroke={F.h} strokeWidth={20} /><path d="M-92 -78 A120 120 0 0 1 -30 -116" stroke="white" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.9} />
  </g>
);
/** Richterhammer, schlag 0 = oben, 1 = liegt auf dem Klotz (Klotz 300 breit) */
export const Hammer: React.FC<{schlag: number; staub: number}> = ({schlag, staub}) => (
  <g>
    <path d="M-160 0 V-34 Q-160 -44 -150 -44 H150 Q160 -44 160 -34 V0 Z" fill={F.br1} {...K} /><path d="M-120 -44 V-66 Q-120 -76 -110 -76 H110 Q120 -76 120 -66 V-44 Z" fill={F.br2} {...K} /><path d="M-104 -64 H104" stroke={F.br4} strokeWidth={6} strokeLinecap="round" />
    <g transform={`translate(330 -110) rotate(${mix(56, 0, schlag)})`}>
      <path d="M0 -10 H-250" stroke={F.k} strokeWidth={44} strokeLinecap="round" /><path d="M0 -10 H-250" stroke={F.br3} strokeWidth={30} strokeLinecap="round" /><path d="M-6 -18 H-200" stroke={F.br4} strokeWidth={6} strokeLinecap="round" />
      <rect x={-412} y={-92} width={164} height={150} rx={18} fill={F.br2} {...K} transform="translate(0 -24)" /><rect x={-424} y={-128} width={188} height={34} rx={12} fill={F.amber} {...K} /><rect x={-424} y={6} width={188} height={30} rx={12} fill={F.amber} {...K} /><path d="M-396 -84 V-6" stroke={F.br4} strokeWidth={10} strokeLinecap="round" />
    </g>
    {staub > 0 && staub < 1 && [-1, 1].map((r) => [0, 1, 2].map((i) => <circle key={`${r}${i}`} cx={r * (130 + staub * (90 + i * 60))} cy={-60 - i * 34 * staub} r={(22 - i * 4) * (1 - staub)} fill={F.amber} stroke={F.k} strokeWidth={4} />))}
  </g>
);
/** Münze von der Seite für Stapel (150 × 36), Nullpunkt Mitte unten */
export const Taler: React.FC<{rot?: number}> = ({rot = 0}) => <g><rect x={-76} y={-36} width={152} height={36} rx={12} fill={rot > 0.5 ? R.h : F.amber} {...K} strokeWidth={5} /><path d="M-58 -25 H30" stroke={rot > 0.5 ? '#FFC2C8' : F.amberH} strokeWidth={6} strokeLinecap="round" /><path d="M-40 -8 v-8 M-14 -8 v-8 M12 -8 v-8 M38 -8 v-8" stroke={rot > 0.5 ? R.d : '#C98A2B'} strokeWidth={4} /></g>;
