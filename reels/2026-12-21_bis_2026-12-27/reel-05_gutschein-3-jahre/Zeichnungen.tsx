import React from 'react';
import {random} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {F} from '../../2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/Zeichnungen';
import {Gesicht} from '../reel-01_inflation/Zeichnungen';

// Neue Motive für „Gutschein geschenkt: Wie lange gilt er?“ (20.12.2026).
// Selbst gezeichnetes SVG, Nullpunkt = Mitte unten, Kontur F.k mit 6 px, zwei Schattentöne, ein Glanzstrich. Keine echten Logos.

const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const c01 = (x: number) => Math.min(1, Math.max(0, x));
/** Farben: Gutschein (Beere), Schleife (Gold), Holz, Tanne, Rot */
export const GU = {beere: '#C2416B', beereH: '#E86F96', beereD: '#8A2A4A', gold: '#FFC94A', holz: '#9B6A3F', holzD: '#6E4626', holzH: '#C08A57', tanne: '#2E8B57', tanneD: '#1D6340', rot: '#FF4D5E'};

// ─── Held: Gutschein-Karte mit Gesicht und Schleife (380 × 240). wert = Betrag, datum = kleine Zeile unten ─────────
export const Gutschi: React.FC<{t: number; wert?: string; datum?: string; laune?: number; schreck?: number; schwitz?: number; huepf?: number; grau?: number}> = ({t, wert = '50 €', datum, laune = 0.7, schreck = 0, schwitz = 0, huepf = 0, grau = 0}) => {
  const dy = -Math.abs(Math.sin(t * 5)) * 16 * huepf, bein = Math.sin(t * 2.2) * 4;
  return (
    <g transform={`translate(0 ${dy})`} opacity={1 - 0.5 * grau}>
      <path d={`M-70 -6 L${-72 + bein} -70 M70 -6 L${72 - bein} -70`} stroke={F.k} strokeWidth={10} strokeLinecap="round" />
      <path d="M-70 -6 h-30 M70 -6 h30" stroke={F.k} strokeWidth={12} strokeLinecap="round" />
      <g transform="translate(0 -66)">
        <rect x={-190} y={-240} width={380} height={240} rx={26} fill={grau > 0.5 ? '#7A7F7C' : GU.beere} {...K} />
        <rect x={-182} y={-62} width={364} height={54} rx={20} fill={GU.beereD} opacity={0.55} />
        <rect x={-30} y={-240} width={60} height={240} fill={GU.gold} opacity={0.9} />
        <path d="M-30 -240 V0 M30 -240 V0" stroke={F.k} strokeWidth={4} opacity={0.5} />
        <g transform="translate(0 -244)"><path d="M0 0 C-60 -70 -110 -10 -10 4 M0 0 C60 -70 110 -10 10 4" fill={GU.gold} {...K} /><circle r={16} fill={GU.gold} {...K} /></g>
        <path d="M-170 -222 q50 -8 110 -8" stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.4} />
        <g transform="translate(-100 -126) scale(0.8)"><Gesicht t={t} laune={laune} schreck={schreck} schwitz={schwitz} /></g>
        <text x={110} y={-110} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={wert.length > 5 ? 48 : 56} fill="white" stroke={F.k} strokeWidth={2}>{wert}</text>
        {datum && <text x={110} y={-62} textAnchor="middle" fontFamily={FONT.body} fontWeight={800} fontSize={datum.length > 10 ? 20 : 26} fill="white">{datum}</text>}
      </g>
    </g>
  );
};

// ─── Kommode mit Schublade (560 × 420): auf = 0–1 Schublade raus, staub 0–1, inhalt sitzt in der Schublade ─────────
export const Schublade: React.FC<{auf?: number; staub?: number; children?: React.ReactNode}> = ({auf = 0, staub = 0, children}) => (
  <g>
    <rect x={-260} y={-420} width={520} height={400} rx={18} fill={GU.holz} {...K} />
    <path d="M-240 -20 v20 M240 -20 v20" stroke={F.k} strokeWidth={14} strokeLinecap="round" />
    <rect x={-230} y={-200} width={460} height={160} rx={10} fill={GU.holzD} {...K} />
    <g transform={`translate(0 ${-40 * c01(auf)})`}>
      <g transform={`translate(0 ${-120 + 80 * (1 - c01(auf))})`} opacity={c01(auf * 1.5)}>{children}</g>
      <rect x={-240} y={-390} width={480} height={160} rx={10} fill={GU.holzH} {...K} transform={`translate(0 ${170 * c01(auf)}) scale(${1 + 0.08 * c01(auf)})`} />
      <rect x={-50} y={-322} width={100} height={22} rx={10} fill={F.amber} {...K} transform={`translate(0 ${170 * c01(auf)})`} />
    </g>
    <rect x={-50} y={-132} width={100} height={22} rx={10} fill={F.amber} {...K} />
    {staub > 0 && new Array(14).fill(0).map((_, i) => <circle key={i} cx={-220 + i * 34} cy={-430 - (i % 3) * 8} r={10} fill="#BFB8A8" opacity={0.6 * c01(staub)} />)}
  </g>
);

// ─── Weihnachtsbaum (Höhe 560) mit Kugeln, leuchten 0–1 ─────────────────────────────────────────────────────────
export const Tanne: React.FC<{t: number; leuchten?: number}> = ({t, leuchten = 1}) => (
  <g>
    <rect x={-30} y={-80} width={60} height={80} fill={GU.holzD} {...K} />
    {[0, 1, 2].map((i) => <path key={i} d={`M0 ${-560 + i * 140} L${120 + i * 60} ${-300 + i * 110} H${-120 - i * 60}Z`} fill={i % 2 ? GU.tanneD : GU.tanne} {...K} />)}
    {new Array(9).fill(0).map((_, i) => <circle key={i} cx={(random(`kx${i}`) - 0.5) * (100 + i * 22)} cy={-430 + i * 38} r={16} fill={[GU.rot, F.amber, '#5B8DEF'][i % 3]} stroke={F.k} strokeWidth={4} opacity={0.6 + 0.4 * c01(leuchten) * (0.5 + 0.5 * Math.sin(t * 4 + i))} />)}
    <path d="M0 -620 l14 30 h32 l-26 20 l10 32 l-30 -20 l-30 20 l10 -32 l-26 -20 h32z" fill={F.amber} {...K} />
  </g>
);

// ─── Zeitstrahl 2026 → 2029 (Breite 860): p 0–1 = Fortschritt des Pfeils, start = Index des Startjahres (0) ─────────
export const Zeitstrahl: React.FC<{p: number; markiert?: number}> = ({p, markiert = -1}) => {
  const jahre = ['2026', '2027', '2028', '2029'], x = (i: number) => -390 + i * 260;
  return (
    <g transform="translate(0 -200)">
      <path d={`M-420 0 H420`} stroke={F.d3} strokeWidth={20} strokeLinecap="round" />
      <path d={`M${x(0)} 0 H${x(0) + (x(3) - x(0)) * c01(p)}`} stroke={F.h} strokeWidth={20} strokeLinecap="round" />
      {jahre.map((j, i) => (
        <g key={j} transform={`translate(${x(i)} 0)`}>
          <circle r={26} fill={i === markiert ? F.amber : F.d2} {...K} />
          <text y={-50} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={44} fill={i === markiert ? F.amber : F.hell}>{j}</text>
          {i > 0 && <text y={76} textAnchor="middle" fontFamily={FONT.body} fontWeight={800} fontSize={28} fill={F.mint} opacity={c01(p * 3 - i + 1)}>{`Jahr ${i}`}</text>}
        </g>
      ))}
      <g transform={`translate(${x(0) + 130} 0)`}><path d="M0 -14 V14" stroke={F.amber} strokeWidth={8} /><text y={56} textAnchor="middle" fontFamily={FONT.body} fontWeight={800} fontSize={24} fill={F.amber}>31.12.</text></g>
    </g>
  );
};

// ─── Warteschlange vor dem pleiten Laden: n Strichfiguren mit Rechnungen, letzter = Gutschein ─────────────────────
export const Schlange: React.FC<{t: number; n?: number; zeige?: number}> = ({t, n = 5, zeige = 1}) => (
  <g>
    {new Array(n).fill(0).map((_, i) => {
      const k = c01(zeige * n - i), x = -330 + i * 150, w = Math.sin(t * 3 + i) * 4;
      if (k <= 0) return null;
      return (
        <g key={i} transform={`translate(${x} 0) scale(${k})`}>
          <path d={`M-20 0 L0 -110 L20 0 M0 -110 V-210 M0 -180 L${-34} ${-130 + w} M0 -180 L40 -150`} stroke={F.hell} strokeWidth={10} strokeLinecap="round" fill="none" />
          <circle cy={-245} r={34} fill={F.d2} stroke={F.hell} strokeWidth={8} />
          <g transform={`translate(46 -170) rotate(${8 + w})`}><rect x={-20} y={-28} width={46} height={58} rx={4} fill="white" stroke={F.k} strokeWidth={4} /><path d="M-10 -12 h26 M-10 0 h26 M-10 12 h18" stroke={F.k} strokeWidth={3} /></g>
        </g>
      );
    })}
  </g>
);

// ─── Hintergrund: Wohnzimmer-Fensterfront bei Nacht mit Lichterkette und Schnee draußen ─────────────────────────
export const Stube: React.FC<{t: number}> = ({t}) => (
  <g opacity={0.5}>
    {new Array(10).fill(0).map((_, i) => (
      <g key={i} transform={`translate(${80 + i * 460} -700)`}>
        <rect x={0} y={0} width={340} height={420} rx={10} fill="#0B2A1E" stroke="#16402D" strokeWidth={10} />
        <path d="M170 0 V420 M0 210 H340" stroke="#16402D" strokeWidth={10} />
        {new Array(8).fill(0).map((_, j) => <circle key={j} cx={20 + random(`sx${i}${j}`) * 300} cy={(random(`sy${i}${j}`) * 420 + t * 40) % 420} r={4} fill="white" opacity={0.5} />)}
      </g>
    ))}
    <path d="M-200 -740 Q300 -690 800 -740 T1800 -740 T2800 -740 T3800 -740 T4800 -740" fill="none" stroke="#1B4A34" strokeWidth={4} />
    {new Array(44).fill(0).map((_, i) => <circle key={`l${i}`} cx={-200 + i * 115} cy={-728 + 12 * Math.sin(i * 1.1)} r={9} fill={['#FFD34D', '#FF4D5E', '#7FD3A0'][i % 3]} opacity={0.4 + 0.4 * Math.sin(t * 3 + i)} />)}
  </g>
);
