import React from 'react';
import {FONT} from '../brand/fonts';

// FIGUREN (seit 21.12.2026): Menschen statt immer Gegenstände mit Gesicht. Ein Mensch mit Namen handelt im Beispiel (Skript-Regel „Abwechslung statt Schablone“).
// <Mensch {...FIGUREN.lena} t={s} pose="gehen" />. Nullpunkt = Mitte zwischen den Füßen, steht auf der Linie. Erwachsene 440 hoch, Kinder 300.
// Regel: in einer Woche keine Figur doppelt als Hauptfigur (Prüfung: scripts/kanal/welt_woche.py). Übersicht: docs/shorts/welten.png
const K = '#0B1F16';
export const HAUT = ['#F6D3B3', '#E8B48E', '#C68A5E', '#8D5A3B', '#5E3A26'];
export type Haare = 'kurz' | 'lang' | 'dutt' | 'locken' | 'glatze' | 'zopf' | 'kappe';
export type Pose = 'stehen' | 'gehen' | 'winken' | 'jubeln' | 'denken' | 'schreck' | 'zeigen' | 'halten' | 'traurig';
export type Mund = 'lacht' | 'neutral' | 'o' | 'traurig' | 'grinst';
export type Aussehen = {name: string; haut: number; haare: Haare; haarFarbe: string; oben: string; unten: string; rock?: boolean; brille?: boolean; bart?: boolean; alter?: 'kind' | 'jung' | 'alt'; kappe?: string; schuhe?: string};

export const FIGUREN: Record<string, Aussehen> = {
  lena: {name: 'Lena', haut: 1, haare: 'zopf', haarFarbe: '#6B3A1F', oben: '#7A5BB0', unten: '#2E3A59'},
  max: {name: 'Max', haut: 0, haare: 'kurz', haarFarbe: '#D8A93A', oben: '#4C8FD6', unten: '#3A3A44', brille: true},
  aylin: {name: 'Aylin', haut: 2, haare: 'lang', haarFarbe: '#1E1410', oben: '#E05B4B', unten: '#2E3A59', rock: true},
  ben: {name: 'Ben', haut: 3, haare: 'locken', haarFarbe: '#1A120C', oben: '#F2C14E', unten: '#2E4A6B', bart: true},
  hilde: {name: 'Oma Hilde', haut: 0, haare: 'dutt', haarFarbe: '#C9CED3', oben: '#B36FD0', unten: '#5A4A6A', rock: true, brille: true, alter: 'alt'},
  tom: {name: 'Tom', haut: 1, haare: 'kappe', haarFarbe: '#7A4A22', oben: '#4FB07A', unten: '#4C8FD6', alter: 'kind', kappe: '#E05B4B'},
  yusuf: {name: 'Yusuf', haut: 2, haare: 'kurz', haarFarbe: '#141010', oben: '#2C5F8A', unten: '#2A2F3A', bart: true},
  mia: {name: 'Mia', haut: 4, haare: 'locken', haarFarbe: '#1A120C', oben: '#F08A3C', unten: '#3A3F5A', alter: 'kind', rock: true},
  karl: {name: 'Opa Karl', haut: 1, haare: 'glatze', haarFarbe: '#D5D9DC', oben: '#6B7A5A', unten: '#3A3A3A', bart: true, alter: 'alt'},
  sophie: {name: 'Sophie', haut: 0, haare: 'lang', haarFarbe: '#B5532E', oben: '#2E8A8A', unten: '#2A2A3A'},
};

type P = [number, number];
const glied = (a: P, w1: number, w2: number, l1: number, l2: number): [P, P] => {
  const e: P = [a[0] + Math.sin(w1) * l1, a[1] + Math.cos(w1) * l1];
  return [e, [e[0] + Math.sin(w1 + w2) * l2, e[1] + Math.cos(w1 + w2) * l2]];
};
const Strich: React.FC<{pts: P[]; farbe: string; b: number}> = ({pts, farbe, b}) => {
  const d = 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
  return <><path d={d} stroke={K} strokeWidth={b + 10} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={farbe} strokeWidth={b} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>;
};
const rad = (g: number) => (g * Math.PI) / 180;

/** Ein Mensch. t = Zeit (für Gehen, Winken, Blinzeln), spiegel = schaut nach links, haelt = Gegenstand in der rechten Hand (Nullpunkt = Hand). */
export const Mensch: React.FC<Aussehen & {t: number; pose?: Pose; mund?: Mund; blick?: number; spiegel?: boolean; haelt?: React.ReactNode}> = (p) => {
  const {t, pose = 'stehen', blick = 0, spiegel, haelt} = p;
  const alt = p.alter === 'alt', kind = p.alter === 'kind';
  const H = kind ? 300 : 440, kopfR = kind ? 56 : 54;
  const haut = HAUT[p.haut] ?? HAUT[0], haar = p.haarFarbe;
  const huepf = pose === 'jubeln' ? -Math.abs(Math.sin(t * 7)) * 34 : pose === 'schreck' ? -Math.max(0, Math.sin(Math.min(1, t * 3) * Math.PI)) * 30 : pose === 'gehen' ? -Math.abs(Math.sin(t * 8)) * 8 : 0;
  const beuge = alt ? 8 : 0;
  const huefteY = -H * (kind ? 0.4 : 0.44), schulterY = -H * (kind ? 0.7 : 0.75), kopfY = schulterY - kopfR - (kind ? 6 : 14);
  const bein = -huefteY / 2 - 2, arm = (kind ? 58 : 82);
  // Winkel (Grad, 0 = nach unten, + = nach vorn/rechts)
  const sw = Math.sin(t * 8);
  let ar: [number, number] = [12, 10], al: [number, number] = [-12, -10], br: [number, number] = [4, 0], bl: [number, number] = [-4, 0];
  if (pose === 'gehen') { ar = [-30 * sw, 20]; al = [30 * sw, 20]; br = [30 * sw, -Math.max(0, -sw) * 40]; bl = [-30 * sw, -Math.max(0, sw) * 40]; }
  if (pose === 'winken') { ar = [150, 25 + Math.sin(t * 10) * 28]; }
  if (pose === 'jubeln') { ar = [160 + Math.sin(t * 7) * 8, 10]; al = [-160 - Math.sin(t * 7) * 8, -10]; }
  if (pose === 'denken') { ar = [30, 140]; al = [-10, -20]; }
  if (pose === 'schreck') { ar = [130, 30]; al = [-130, -30]; br = [12, 0]; bl = [-12, 0]; }
  if (pose === 'zeigen') { ar = [92, 0]; }
  if (pose === 'halten') { ar = [60, 40]; al = [-20, 70]; }
  if (pose === 'traurig') { ar = [4, 4]; al = [-4, -4]; }
  const mund: Mund = p.mund ?? (pose === 'schreck' ? 'o' : pose === 'traurig' ? 'traurig' : pose === 'jubeln' ? 'lacht' : pose === 'denken' ? 'neutral' : 'grinst');
  const sR: P = [kind ? 30 : 40, schulterY + 14], sL: P = [-(kind ? 30 : 40), schulterY + 14], hR: P = [16, huefteY], hL: P = [-16, huefteY];
  const [eR, haR] = glied(sR, rad(ar[0]), rad(ar[1]), arm, arm * 0.95), [eL, haL] = glied(sL, rad(al[0]), rad(al[1]), arm, arm * 0.95);
  const [kR, fR] = glied(hR, rad(br[0]), rad(br[1]), bein, bein), [kL, fL] = glied(hL, rad(bl[0]), rad(bl[1]), bein, bein);
  const blinz = (t % 3.1) > 3.0 ? 0.15 : 1;
  const armB = kind ? 22 : 26, beinB = kind ? 26 : 30;
  const Schuh = ({f, r}: {f: P; r: number}) => <ellipse cx={f[0] + r * 12} cy={Math.min(f[1], -2) + 2} rx={26} ry={13} fill={p.schuhe ?? '#2A2A2A'} stroke={K} strokeWidth={5} />;
  const kopf = (
    <g transform={`translate(0 ${kopfY}) rotate(${pose === 'denken' ? -8 : pose === 'traurig' ? 10 : 0})`}>
      {(p.haare === 'lang') && <path d={`M${-kopfR - 8} -10 Q${-kopfR - 14} ${kopfR * 1.6} ${-kopfR + 6} ${kopfR * 1.9} H${kopfR - 6} Q${kopfR + 14} ${kopfR * 1.6} ${kopfR + 8} -10Z`} fill={haar} stroke={K} strokeWidth={6} />}
      {(p.haare === 'zopf') && <path d={`M${-kopfR + 10} -20 Q${-kopfR - 60 - Math.sin(t * 5) * 10} 30 ${-kopfR - 40 - Math.sin(t * 5) * 14} 110`} stroke={haar} strokeWidth={30} fill="none" strokeLinecap="round" />}
      <circle cx={kopfR - 4} cy={6} r={12} fill={haut} stroke={K} strokeWidth={5} />
      <circle cx={-kopfR + 4} cy={6} r={12} fill={haut} stroke={K} strokeWidth={5} />
      <circle r={kopfR} fill={haut} stroke={K} strokeWidth={6} />
      {p.haare === 'kurz' && <path d={`M${-kopfR - 2} 2 Q${-kopfR} ${-kopfR - 18} 0 ${-kopfR - 10} Q${kopfR} ${-kopfR - 18} ${kopfR + 2} 2 Q${kopfR - 10} -26 ${kopfR - 30} -30 Q0 -50 ${-kopfR + 16} -28Z`} fill={haar} stroke={K} strokeWidth={5} />}
      {(p.haare === 'lang' || p.haare === 'zopf' || p.haare === 'dutt') && <path d={`M${-kopfR - 4} 10 Q${-kopfR - 4} ${-kopfR - 12} 0 ${-kopfR - 6} Q${kopfR + 4} ${-kopfR - 12} ${kopfR + 4} 10 Q${kopfR - 6} -30 10 -34 Q-20 -24 ${-kopfR + 4} -8Z`} fill={haar} stroke={K} strokeWidth={5} />}
      {p.haare === 'dutt' && <circle cy={-kopfR - 16} r={kopfR * 0.42} fill={haar} stroke={K} strokeWidth={5} />}
      {p.haare === 'locken' && [-1, -0.6, -0.2, 0.2, 0.6, 1].map((a, i) => <circle key={i} cx={Math.sin(a * 1.3) * kopfR * 0.95} cy={-Math.cos(a * 1.3) * kopfR * 0.92} r={kopfR * 0.34} fill={haar} stroke={K} strokeWidth={4} />)}
      {p.haare === 'glatze' && <><path d={`M${-kopfR + 2} 14 Q${-kopfR - 6} -6 ${-kopfR + 10} -22`} stroke={haar} strokeWidth={14} fill="none" strokeLinecap="round" /><path d={`M${kopfR - 2} 14 Q${kopfR + 6} -6 ${kopfR - 10} -22`} stroke={haar} strokeWidth={14} fill="none" strokeLinecap="round" /></>}
      {p.haare === 'kappe' && <><path d={`M${-kopfR - 2} -6 Q${-kopfR} ${-kopfR - 16} 0 ${-kopfR - 12} Q${kopfR} ${-kopfR - 16} ${kopfR + 2} -6Z`} fill={p.kappe ?? '#E05B4B'} stroke={K} strokeWidth={5} /><path d={`M${kopfR - 20} -10 Q${kopfR + 40} -16 ${kopfR + 46} -2 L${kopfR - 6} -2Z`} fill={p.kappe ?? '#E05B4B'} stroke={K} strokeWidth={5} /></>}
      <g transform={`translate(${blick * 8 + 4} 0)`}>
        <ellipse cx={-18} cy={2} rx={7} ry={11 * blinz} fill={K} />
        <ellipse cx={18} cy={2} rx={7} ry={11 * blinz} fill={K} />
        {pose === 'schreck' && <path d="M-30 -22 l20 -6 M30 -22 l-20 -6" stroke={K} strokeWidth={5} strokeLinecap="round" />}
        {pose === 'traurig' && <path d="M-30 -14 l18 -8 M30 -14 l-18 -8" stroke={K} strokeWidth={5} strokeLinecap="round" />}
        {pose === 'denken' && <path d="M-28 -18 q10 -8 20 -2 M10 -22 q10 -4 20 0" stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" />}
        {p.brille && <g fill="none" stroke={K} strokeWidth={5}><circle cx={-18} cy={2} r={16} /><circle cx={18} cy={2} r={16} /><path d="M-2 0 h4" /></g>}
        <circle cx={-32} cy={20} r={8} fill="#FF8A8A" opacity={0.35} /><circle cx={32} cy={20} r={8} fill="#FF8A8A" opacity={0.35} />
        {p.bart && <path d={`M${-kopfR + 10} 14 Q-30 ${kopfR + 8} 0 ${kopfR + 8} Q30 ${kopfR + 8} ${kopfR - 10} 14 Q30 34 0 30 Q-30 34 ${-kopfR + 10} 14Z`} fill={haar} stroke={K} strokeWidth={4} />}
        {mund === 'grinst' && <path d="M-14 26 Q0 36 14 26" stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" />}
        {mund === 'lacht' && <path d="M-18 22 Q0 48 18 22Z" fill={K} />}
        {mund === 'neutral' && <path d="M-10 30 H10" stroke={K} strokeWidth={5} strokeLinecap="round" />}
        {mund === 'o' && <ellipse cy={32} rx={9} ry={12} fill={K} />}
        {mund === 'traurig' && <path d="M-14 34 Q0 24 14 34" stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" />}
      </g>
    </g>
  );
  return (
    <g transform={`translate(0 ${huepf}) scale(${spiegel ? -1 : 1} 1) rotate(${beuge} 0 ${huefteY})`}>
      <Strich pts={[hL, kL, fL]} farbe={p.rock ? haut : p.unten} b={beinB} />
      <Strich pts={[hR, kR, fR]} farbe={p.rock ? haut : p.unten} b={beinB} />
      <Schuh f={fL} r={1} /><Schuh f={fR} r={1} />
      <Strich pts={[sL, eL, haL]} farbe={p.oben} b={armB} />
      <circle cx={haL[0]} cy={haL[1]} r={armB * 0.62} fill={haut} stroke={K} strokeWidth={5} />
      <path d={`M${sL[0] - 6} ${schulterY + 4} Q0 ${schulterY - 10} ${sR[0] + 6} ${schulterY + 4} L${hR[0] + 22} ${huefteY + 8} L${hL[0] - 22} ${huefteY + 8}Z`} fill={p.oben} stroke={K} strokeWidth={6} strokeLinejoin="round" />
      {p.rock ? <path d={`M${hL[0] - 24} ${huefteY - 6} L${hR[0] + 24} ${huefteY - 6} L${hR[0] + 46} ${huefteY + bein * 0.9} L${hL[0] - 46} ${huefteY + bein * 0.9}Z`} fill={p.unten} stroke={K} strokeWidth={6} strokeLinejoin="round" /> : <path d={`M${hL[0] - 22} ${huefteY - 2} H${hR[0] + 22}`} stroke={K} strokeWidth={6} />}
      <path d={`M-14 ${schulterY - 2} L0 ${schulterY + 14} L14 ${schulterY - 2}`} fill={haut} stroke={K} strokeWidth={4} />
      {kopf}
      <Strich pts={[sR, eR, haR]} farbe={p.oben} b={armB} />
      <circle cx={haR[0]} cy={haR[1]} r={armB * 0.62} fill={haut} stroke={K} strokeWidth={5} />
      {haelt && <g transform={`translate(${haR[0]} ${haR[1]}) scale(${spiegel ? -1 : 1} 1)`}>{haelt}</g>}
      {alt && !haelt && Math.abs(al[0]) < 40 && <g><path d={`M${haL[0]} ${haL[1]} L${haL[0] - 6} ${-2}`} stroke="#6B3A1F" strokeWidth={10} strokeLinecap="round" /><path d={`M${haL[0]} ${haL[1]} q-10 -24 10 -26`} stroke="#6B3A1F" strokeWidth={10} fill="none" strokeLinecap="round" /></g>}
    </g>
  );
};

/** Namensschild über einer Figur (erscheint, wenn die Stimme den Namen sagt) */
export const Namensschild: React.FC<{name: string; y?: number; a?: number}> = ({name, y = -520, a = 1}) => (
  <g transform={`translate(0 ${y}) scale(${a})`} opacity={Math.min(1, a * 1.5)}>
    <rect x={-name.length * 21 - 32} y={-50} width={name.length * 42 + 64} height={80} rx={40} fill="#F4FFF9" stroke={K} strokeWidth={6} />
    <path d="M-16 28 L0 52 L16 28Z" fill="#F4FFF9" stroke={K} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-18} y={22} width={36} height={10} fill="#F4FFF9" />
    <text y={8} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={46} fill={K}>{name}</text>
  </g>
);

/** Hund als Begleiter (300 breit). farbe = Fell, wedel = Schwanz */
export const Hund: React.FC<{t: number; farbe?: string; gehen?: boolean; spiegel?: boolean}> = ({t, farbe = '#C08A52', gehen, spiegel}) => {
  const sw = gehen ? Math.sin(t * 10) * 18 : 0, w = Math.sin(t * 12) * 20;
  return (
    <g transform={`scale(${spiegel ? -1 : 1} 1) translate(0 ${gehen ? -Math.abs(Math.sin(t * 10)) * 6 : 0})`}>
      <path d={`M-100 -110 q-30 ${-30 + w} -60 ${-50 + w}`} stroke={K} strokeWidth={22} fill="none" strokeLinecap="round" /><path d={`M-100 -110 q-30 ${-30 + w} -60 ${-50 + w}`} stroke={farbe} strokeWidth={12} fill="none" strokeLinecap="round" />
      {[-80, -40, 50, 90].map((x, i) => <path key={i} d={`M${x} -80 L${x + (i % 2 ? sw : -sw)} -4`} stroke={K} strokeWidth={30} strokeLinecap="round" />)}
      {[-80, -40, 50, 90].map((x, i) => <path key={`b${i}`} d={`M${x} -80 L${x + (i % 2 ? sw : -sw)} -4`} stroke={farbe} strokeWidth={20} strokeLinecap="round" />)}
      <rect x={-115} y={-150} width={240} height={90} rx={45} fill={farbe} stroke={K} strokeWidth={6} />
      <g transform="translate(130 -170)">
        <path d="M-30 -30 q-26 10 -20 60 q16 -6 22 -30Z" fill={farbe} stroke={K} strokeWidth={5} />
        <circle r={52} fill={farbe} stroke={K} strokeWidth={6} />
        <ellipse cx={40} cy={16} rx={30} ry={22} fill="#F0D4AE" stroke={K} strokeWidth={5} />
        <circle cx={62} cy={8} r={9} fill={K} />
        <circle cx={10} cy={-10} r={7} fill={K} />
        <path d="M40 34 q10 10 20 0" stroke={K} strokeWidth={4} fill="none" />
      </g>
      <path d="M90 -150 l-6 50" stroke="#E05B4B" strokeWidth={10} />
    </g>
  );
};
