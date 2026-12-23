import React, {useId} from 'react';
import {Easing, interpolate} from 'remotion';
import {FONT} from '../../src/brand/fonts';

// FINANZNEO V2 (Entwurf Phase 09C2): bisherige Mix-2D-Zeichensprache (dunkle Kontur, zwei Schattentöne, Glanzstrich, Neon-Grün),
// neu: Licht aus einer Richtung (Form), echte Hände, Gesichter mit Lidern und Brauen, freie Perspektive. Kein Produktionsstandard.
export const K = '#03110B', NEON = '#2CF08F', ROT = '#FF4D5E', WEISS = '#F4FFF9', AMBER = '#FFC25A';
export const c01 = (x: number) => Math.min(1, Math.max(0, x));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const kl = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
/** Wert a→b zwischen t0 und t1, weich */
export const lauf = (t: number, t0: number, t1: number, a = 0, b = 1, e = Easing.bezier(0.5, 0, 0.2, 1)) => interpolate(t, [t0, t1], [a, b], {...kl, easing: e});
/** 0→1 mit kurzem Überschwingen */
export const feder = (t: number, t0: number, steif = 13, daempf = 7) => { const d = t - t0; return d <= 0 ? 0 : 1 - Math.exp(-daempf * d) * Math.cos(steif * d); };
const uid = () => 'u' + useId().replace(/:/g, '');

/** Fläche mit Kontur und hartem Schlagschatten innen: Licht kommt aus Richtung v (Standard oben links) */
export const Form: React.FC<{d: string; f: string; s: string; w?: number; v?: [number, number]; glanz?: string; children?: React.ReactNode; k?: string}> = ({d, f, s, w = 7, v = [-12, -10], glanz, children, k = K}) => {
  const id = uid();
  return (
    <g>
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill={s} />
      <g clipPath={`url(#${id})`}><path d={d} fill={f} transform={`translate(${v[0]} ${v[1]})`} />{children}</g>
      {glanz && <path d={glanz} stroke="white" strokeWidth={w * 1.1} fill="none" strokeLinecap="round" opacity={0.55} />}
      <path d={d} fill="none" stroke={k} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
};
export const rr = (x: number, y: number, w: number, h: number, r = 14) => `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
/** Mehrere Rundstriche mit gemeinsamer Außenkontur (Hände, Arme) */
export const Strang: React.FC<{t: [string, number][]; f: string; o?: number}> = ({t, f, o = 6}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">{t.map(([d, w], i) => <path key={i} d={d} stroke={K} strokeWidth={w + o * 2} />)}{t.map(([d, w], i) => <path key={i} d={d} stroke={f} strokeWidth={w} />)}</g>
);
export const Txt: React.FC<{x: number; y: number; g: number; f?: string; a?: 'start' | 'middle' | 'end'; w?: number; ls?: string; o?: number; children: React.ReactNode}> = ({x, y, g, f = WEISS, a = 'middle', w = 900, ls = '-0.03em', o = 1, children}) => <text x={x} y={y} textAnchor={a} fontFamily={FONT.body} fontWeight={w} fontSize={g} letterSpacing={ls} fill={f} opacity={o}>{children}</text>;

// ─── Hände ────────────────────────────────────────────────────────────────────────────────────────────────
export type Griff = 'offen' | 'greift' | 'zeigt' | 'kralle';
const HAND: Record<Griff, {t: [string, number][]; falte: string}> = {
  offen: {t: [['M-6 2 Q18 6 40 4', 54], ['M46 -14 Q78 -24 104 -20', 19], ['M52 0 Q88 -2 114 4', 19], ['M50 14 Q82 18 104 26', 19], ['M44 24 Q68 34 84 44', 17], ['M14 -16 Q22 -44 46 -54', 20]], falte: 'M14 -2 Q34 10 50 6 M58 -8 L52 -4'},
  greift: {t: [['M-6 0 Q10 2 24 0', 56], ['M20 -26 L54 -24', 19], ['M22 -8 L60 -6', 19], ['M22 10 L58 12', 19], ['M18 27 L48 29', 18]], falte: 'M22 -17 H46 M24 1 H50 M22 19 H46'},
  zeigt: {t: [['M-6 0 Q10 2 26 2', 54], ['M30 -16 Q70 -22 112 -18', 20], ['M30 4 L50 6', 20], ['M28 20 L44 22', 19], ['M8 -18 Q24 -38 46 -30', 20]], falte: 'M34 -4 H48 M34 13 H46'},
  kralle: {t: [['M-6 0 Q12 0 28 0', 54], ['M34 -18 Q66 -34 84 -10', 19], ['M40 -4 Q74 -14 92 10', 19], ['M36 14 Q64 14 78 32', 19], ['M8 20 Q24 44 48 40', 20]], falte: 'M20 -6 Q32 4 34 14'},
};
export const Hand: React.FC<{griff?: Griff; haut?: string; schatten?: string; spiegel?: boolean}> = ({griff = 'offen', haut = '#F0BE96', schatten = '#C98B62', spiegel}) => (
  <g transform={spiegel ? 'scale(1 -1)' : undefined}><Strang t={HAND[griff].t} f={haut} /><path d={HAND[griff].falte} stroke={schatten} strokeWidth={5} fill="none" strokeLinecap="round" /></g>
);
/** Arm von a über Ellbogen e zur Hand h. Hand dreht sich mit dem Unterarm (+ dreh Grad) */
export const Arm: React.FC<{a: [number, number]; e: [number, number]; h: [number, number]; b?: number; f: string; s: string; bund?: string; griff?: Griff; haut?: string; hautS?: string; dreh?: number; gr?: number; spiegel?: boolean; haelt?: React.ReactNode; vorn?: React.ReactNode; schulter?: boolean}> = ({schulter, a, e, h, b = 74, f, s, bund, griff = 'offen', haut, hautS, dreh = 0, gr = 1, spiegel, haelt, vorn}) => {
  const w = Math.atan2(h[1] - e[1], h[0] - e[0]), g = (w * 180) / Math.PI, ux = Math.cos(w), uy = Math.sin(w), l = 30 * gr;
  const m = [h[0] - ux * l, h[1] - uy * l], d = `M${a[0]} ${a[1]} Q${e[0]} ${e[1]} ${m[0]} ${m[1]}`;
  return (
    <g>
      <g transform={`translate(${h[0]} ${h[1]}) rotate(${g + dreh}) scale(${gr})`}>{haelt}<Hand griff={griff} haut={haut} schatten={hautS} spiegel={spiegel} />{vorn}</g>
      <g fill="none" strokeLinecap="butt"><path d={d} stroke={K} strokeWidth={b + 14} strokeLinecap="round" /><path d={d} stroke={s} strokeWidth={b} strokeLinecap="round" /><path d={d} stroke={f} strokeWidth={b * 0.68} strokeLinecap="round" transform={`translate(${-b * 0.09} ${-b * 0.13})`} /></g>
      {schulter && <ellipse cx={a[0]} cy={a[1] - b * 0.16} rx={b * 0.66} ry={b * 0.62} fill={f} />}
      <g transform={`translate(${m[0]} ${m[1]}) rotate(${g})`}><path d={rr(-20, -b / 2 - 5, 34, b + 10, 12)} fill={bund ?? s} stroke={K} strokeWidth={7} /></g>
    </g>
  );
};

// ─── Augen und Gesichter ──────────────────────────────────────────────────────────────────────────────────
export type Miene = {blick?: [number, number]; lid?: number; lidU?: number; braueL?: [number, number]; braueR?: [number, number]; mund?: 'froh' | 'lacht' | 'schmal' | 'schief' | 'oh' | 'traurig' | 'zaehne'};
/** Ein Auge: offen mit Lid (0 = weit offen, 1 = zu) */
export const Auge: React.FC<{r?: number; blick?: [number, number]; lid?: number; lidU?: number; iris?: string; haut: string}> = ({r = 30, blick = [0, 0], lid = 0, lidU = 0, iris = '#2C8F64', haut}) => {
  const id = uid(), px = blick[0] * r * 0.42, py = blick[1] * r * 0.4;
  if (lid > 0.93) return <path d={`M${-r} 4 Q0 ${r * 0.55} ${r} 4`} stroke={K} strokeWidth={r * 0.26} fill="none" strokeLinecap="round" />;
  return (
    <g>
      <clipPath id={id}><ellipse rx={r} ry={r * 1.1} /></clipPath>
      <ellipse rx={r} ry={r * 1.1} fill="white" />
      <g clipPath={`url(#${id})`}>
        <path d={`M${-r} ${-r * 1.1}H${r}V${-r * 0.55}Q0 ${-r * 0.95} ${-r} ${-r * 0.55}Z`} fill="#C9D8D8" />
        <circle cx={px} cy={py} r={r * 0.56} fill={iris} /><circle cx={px} cy={py} r={r * 0.34} fill={K} /><circle cx={px + r * 0.2} cy={py - r * 0.22} r={r * 0.17} fill="white" />
        <path d={`M${-r - 4} ${-r * 1.3}H${r + 4}V${-r * 1.1 + lid * r * 2.2}Q0 ${-r * 1.42 + lid * r * 2.5} ${-r - 4} ${-r * 1.1 + lid * r * 2.2}Z`} fill={haut} stroke={K} strokeWidth={r * 0.2} />
        {lidU > 0 && <path d={`M${-r - 4} ${r * 1.3}H${r + 4}V${r * 1.1 - lidU * r}Q0 ${r * 0.9 - lidU * r * 1.3} ${-r - 4} ${r * 1.1 - lidU * r}Z`} fill={haut} stroke={K} strokeWidth={r * 0.14} />}
      </g>
      <ellipse rx={r} ry={r * 1.1} fill="none" stroke={K} strokeWidth={r * 0.2} />
    </g>
  );
};
/** Mund, Mitte = 0,0, Breite ~2 b */
export const Mund: React.FC<{art: NonNullable<Miene['mund']>; b?: number}> = ({art, b = 34}) => {
  const s = {stroke: K, strokeWidth: b * 0.2, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  if (art === 'froh') return <path d={`M${-b} ${-b * 0.2} Q0 ${b * 0.75} ${b} ${-b * 0.25} M${b * 0.92} ${-b * 0.5} q${b * 0.18} ${b * 0.2} 0 ${b * 0.4}`} {...s} />;
  if (art === 'lacht') return <g><path d={`M${-b} ${-b * 0.35} Q0 ${-b * 0.1} ${b} ${-b * 0.35} Q${b * 0.75} ${b * 0.85} 0 ${b * 0.85} Q${-b * 0.75} ${b * 0.85} ${-b} ${-b * 0.35}Z`} fill="#5A1420" /><path d={`M${-b * 0.5} ${b * 0.62} Q0 ${b * 0.15} ${b * 0.5} ${b * 0.62} Q0 ${b * 0.95} ${-b * 0.5} ${b * 0.62}Z`} fill="#FF7A86" /><path d={`M${-b * 0.86} ${-b * 0.3} Q0 ${-b * 0.05} ${b * 0.86} ${-b * 0.3} L${b * 0.74} ${b * 0.02} Q0 ${b * 0.2} ${-b * 0.74} ${b * 0.02}Z`} fill="white" /><path d={`M${-b} ${-b * 0.35} Q0 ${-b * 0.1} ${b} ${-b * 0.35} Q${b * 0.75} ${b * 0.85} 0 ${b * 0.85} Q${-b * 0.75} ${b * 0.85} ${-b} ${-b * 0.35}Z`} {...s} strokeWidth={b * 0.17} /></g>;
  if (art === 'schmal') return <path d={`M${-b * 0.7} 0 Q0 ${-b * 0.12} ${b * 0.7} 0`} {...s} />;
  if (art === 'schief') return <path d={`M${-b * 0.8} ${b * 0.22} Q${-b * 0.1} ${b * 0.02} ${b * 0.8} ${-b * 0.24} M${b * 0.7} ${-b * 0.46} q${b * 0.24} ${b * 0.16} ${b * 0.12} ${b * 0.42}`} {...s} />;
  if (art === 'oh') return <g><ellipse rx={b * 0.42} ry={b * 0.58} fill="#5A1420" stroke={K} strokeWidth={b * 0.18} /><ellipse cy={b * 0.3} rx={b * 0.24} ry={b * 0.16} fill="#FF7A86" /></g>;
  if (art === 'zaehne') return <g><path d={rr(-b * 0.85, -b * 0.3, b * 1.7, b * 0.62, b * 0.26)} fill="white" stroke={K} strokeWidth={b * 0.17} /><path d={`M${-b * 0.8} 0 H${b * 0.8} M${-b * 0.4} ${-b * 0.26} V${b * 0.28} M0 ${-b * 0.28} V${b * 0.3} M${b * 0.4} ${-b * 0.26} V${b * 0.28}`} {...s} strokeWidth={b * 0.09} /></g>;
  return <path d={`M${-b * 0.8} ${b * 0.35} Q0 ${-b * 0.5} ${b * 0.8} ${b * 0.35}`} {...s} />;
};
/** Augen + Brauen + Mund für Gegenstände und Menschen */
export const Antlitz: React.FC<Miene & {r?: number; ab?: number; my?: number; mb?: number; haut: string; iris?: string; braue?: string}> = ({blick, lid = 0.12, lidU = 0, braueL = [0, 0], braueR = [0, 0], mund = 'froh', r = 28, ab = 44, my = 62, mb = 32, haut, iris, braue = K}) => (
  <g>
    {([-1, 1] as const).map((z) => { const [h, n] = z < 0 ? braueL : braueR; return (
      <g key={z} transform={`translate(${z * ab} 0)`}>
        <Auge r={r} blick={blick} lid={lid} lidU={lidU} haut={haut} iris={iris} />
        <path d={`M${-r * 0.95} 0 Q0 ${-r * 0.5} ${r * 0.95} 0`} transform={`translate(0 ${-r * 1.55 - h * r * 0.7}) rotate(${n * z})`} stroke={braue} strokeWidth={r * 0.36} fill="none" strokeLinecap="round" />
      </g>); })}
    <g transform={`translate(0 ${my})`}><Mund art={mund} b={mb} /></g>
  </g>
);

// ─── Menschenkopf (Radius ~130, Nullpunkt = Mitte des Gesichts). dreh −1…1 = schaut nach links/rechts ──────────
export type Frisur = 'zopf' | 'koch' | 'seite' | 'locken';
export type Person = {haut: string; hautS: string; haar: string; haarS: string; frisur: Frisur; brille?: boolean; iris?: string; schnurrbart?: boolean};
export const LEUTE: Record<string, Person> = {
  lena: {haut: '#F0BE96', hautS: '#D08F66', haar: '#7A4122', haarS: '#4E2613', frisur: 'zopf', iris: '#3C8C6A'},
  yusuf: {haut: '#C98E62', hautS: '#9A6240', haar: '#231814', haarS: '#110B09', frisur: 'seite', brille: true, iris: '#5A3A22'},
  ben: {haut: '#8F5C3C', hautS: '#653C25', haar: '#1C1310', haarS: '#0C0807', frisur: 'locken', iris: '#3A2415'},
  sophie: {haut: '#F6D3B3', hautS: '#D9A17A', haar: '#C2592F', haarS: '#8A3818', frisur: 'zopf', iris: '#3A7CA5'},
};
export const Kopf: React.FC<{p: Person; dreh?: number; neig?: number; m: Miene; wippe?: number}> = ({p, dreh = 0, neig = 0, m, wippe = 0}) => {
  const x = dreh * 34, F = 'M-112 -30 Q-118 -128 0 -132 Q118 -128 112 -30 Q112 44 70 96 Q38 130 0 130 Q-38 130 -70 96 Q-112 44 -112 -30Z';
  return (
    <g transform={`rotate(${neig})`}>
      {p.frisur === 'zopf' && <g transform={`translate(${-dreh * 96 - 10} -40) rotate(${dreh * 24 + wippe})`}><Form d="M-34 -20 Q-96 40 -74 130 Q-66 196 -92 236 Q-30 226 -14 160 Q6 80 30 10Z" f={p.haar} s={p.haarS} glanz="M-58 60 Q-62 110 -52 140" /><path d={rr(-30, -26, 62, 30, 14)} fill={NEON} stroke={K} strokeWidth={6} /></g>}
      {p.frisur === 'locken' && <g>{[[-104, -40], [-96, -98], [-50, -140], [6, -152], [62, -138], [102, -94], [108, -36]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={46} fill={p.haar} stroke={K} strokeWidth={7} />)}</g>}
      {dreh < 0.6 && <Form d="M-104 -14 q-34 -14 -36 20 q2 40 40 34Z" f={p.haut} s={p.hautS} w={6} />}
      {dreh > -0.6 && <Form d="M104 -14 q34 -14 36 20 q-2 40 -40 34Z" f={p.haut} s={p.hautS} w={6} />}
      <Form d={F} f={p.haut} s={p.hautS} v={[-20, -10]}><ellipse cx={x - 66} cy={52} rx={24} ry={15} fill="#FF7A6B" opacity={0.32} /><ellipse cx={x + 66} cy={52} rx={24} ry={15} fill="#FF7A6B" opacity={0.32} /></Form>
      <g transform={`translate(${x} 4)`}>
        <Antlitz {...m} haut={p.haut} iris={p.iris} braue={p.haarS} r={27} ab={47} my={78} mb={33} />
        <path d={`M${dreh * 8 - 4} 14 q${dreh >= 0 ? 24 : -24} 18 0 26`} stroke={p.hautS} strokeWidth={9} fill="none" strokeLinecap="round" />
        {p.brille && <g fill="rgba(200,240,255,0.16)" stroke={K} strokeWidth={8}><path d={rr(-88, -36, 78, 72, 26)} /><path d={rr(10, -36, 78, 72, 26)} /><path d="M-10 -8 Q0 -16 10 -8" fill="none" /></g>}
        {p.schnurrbart && <Form d="M0 46 Q-24 34 -58 56 Q-40 74 0 62 Q40 74 58 56 Q24 34 0 46Z" f={p.haar} s={p.haarS} w={5} />}
      </g>
      {p.frisur === 'zopf' && <Form d={`M-120 6 Q-136 -150 0 -158 Q136 -150 120 6 Q104 -50 ${70 + x * 0.6} -84 Q${20 + x} -60 -40 -74 Q-92 -66 -120 6Z`} f={p.haar} s={p.haarS} glanz="M-74 -112 Q-40 -134 -4 -136" />}
      {p.frisur === 'seite' && <Form d={`M-120 -6 Q-134 -90 -84 -132 Q-20 -176 60 -150 Q130 -126 120 -2 Q108 -50 88 -72 Q10 -56 -60 -92 Q-104 -64 -120 -6Z`} f={p.haar} s={p.haarS} glanz="M-40 -134 Q0 -148 40 -140" />}
      {p.frisur === 'locken' && <g>{[[-84, -92], [-40, -112], [10, -116], [58, -106], [92, -80]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={34} fill={p.haar} />)}<path d="M-60 -128 q18 -14 34 -4 M20 -136 q16 -8 30 4" stroke="#5A4236" strokeWidth={8} fill="none" strokeLinecap="round" /></g>}
    </g>
  );
};

// ─── Einziger fester Bereich: Untertitel, Quelle, Zeichen (gleiche Lage wie bisher) ─────────────────────────────
export const Fuss: React.FC<{wort: React.ReactNode; quelle: string; grund?: string; quer?: boolean}> = ({wort, quelle, grund = '3,14,9', quer}) => {
  const id = uid(), B = quer ? 1920 : 1080, H = quer ? 1080 : 1920, y0 = quer ? 830 : 1290;
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={`rgb(${grund})`} stopOpacity={0} /><stop offset={quer ? 0.42 : 0.2} stopColor={`rgb(${grund})`} stopOpacity={0.9} /><stop offset={quer ? 1 : 0.52} stopColor={`rgb(${grund})`} stopOpacity={0.94} /><stop offset="1" stopColor={`rgb(${grund})`} stopOpacity={quer ? 0.95 : 0.7} /></linearGradient></defs>
      <rect y={y0} width={B} height={H - y0} fill={`url(#${id})`} />
      <Txt x={B / 2} y={quer ? 984 : 1478} g={quer ? 58 : 74}>{wort}</Txt>
      <Txt x={B / 2} y={quer ? 1030 : 1536} g={quer ? 23 : 25} w={600} ls="0" o={0.78}>{quelle}</Txt>
      {quer ? <text x={1860} y={1030} textAnchor="end" fontFamily={FONT.body} fontWeight={800} fontSize={32} fill={WEISS}>finanz<tspan fill={NEON}>neo</tspan></text>
        : <text x={540} y={1602} textAnchor="middle" fontFamily={FONT.body} fontWeight={800} fontSize={34} fill={WEISS}>finanz<tspan fill={NEON}>neo</tspan></text>}
    </g>
  );
};
/** Neon-Strich mit Schein: bleibt das Erkennungszeichen, ist aber Teil der Handlung statt immer Boden */
export const Neon: React.FC<{d: string; w?: number; f?: string; o?: number; dash?: string; off?: number}> = ({d, w = 9, f = NEON, o = 1, dash, off}) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}><path d={d} stroke={f} strokeWidth={w * 4.4} opacity={0.13} /><path d={d} stroke={f} strokeWidth={w * 2.4} opacity={0.22} /><path d={d} stroke={f} strokeWidth={w} strokeDasharray={dash} strokeDashoffset={off} /></g>
);
export const Bild: React.FC<{b?: number; h?: number; grund: string; children: React.ReactNode}> = ({b = 1080, h = 1920, grund, children}) => <svg width={b} height={h} viewBox={`0 0 ${b} ${h}`} style={{position: 'absolute', background: grund}}>{children}</svg>;

/** Ganze Figur für Totalen, Nullpunkt = zwischen den Füßen, etwa 560 hoch. arm = [Ellbogen, Hand] relativ zur Schulter */
export const Figur: React.FC<{p: Person; oben: string; obenS: string; hose: string; m: Miene; dreh?: number; neig?: number; armL?: [[number, number], [number, number]]; armR?: [[number, number], [number, number]]; griffL?: Griff; griffR?: Griff; helm?: string; sitzt?: boolean; inR?: React.ReactNode; inL?: React.ReactNode; schritt?: number}> = ({p, oben, obenS, hose, m, dreh = 0, neig = 0, armL = [[-30, 80], [-20, 160]], armR = [[30, 80], [20, 160]], griffL = 'greift', griffR = 'greift', helm, sitzt, inL, inR, schritt = 0}) => {
  const y = sitzt ? 90 : 0, Schuh = ({x, yy}: {x: number; yy: number}) => <Form d={`M${x - 24} ${yy} V${yy - 24} Q${x} ${yy - 40} ${x + 20} ${yy - 22} Q${x + 48} ${yy - 18} ${x + 48} ${yy}Z`} f="#F4FBFF" s="#A9BCC4" w={6} />;
  const arm = (r: 1 | -1, [e, h]: [[number, number], [number, number]], g: Griff, i?: React.ReactNode) => { const a: [number, number] = [r * 66, -322 + y]; return <Arm a={a} e={[a[0] + e[0], a[1] + e[1]]} h={[a[0] + h[0], a[1] + h[1]]} b={42} f={oben} s={obenS} griff={g} haut={p.haut} hautS={p.hautS} gr={0.56} haelt={i} />; };
  return (
    <g>
      <Strang t={sitzt ? [['M-30 -90 H52 V-20', 46], ['M26 -84 H104 V-20', 46]] : [[`M-32 -180 L${-36 - schritt * 26} -26`, 48], [`M32 -180 L${36 + schritt * 26} -26`, 48]]} f={hose} o={6} />
      <Schuh x={sitzt ? 52 : -38 - schritt * 26} yy={0} /><Schuh x={sitzt ? 104 : 34 + schritt * 26} yy={0} />
      {arm(-1, armL, griffL, inL)}
      <Form d={`M-84 ${-160 + y} Q-96 ${-300 + y} -76 ${-342 + y} Q-40 ${-372 + y} 0 ${-370 + y} Q40 ${-372 + y} 76 ${-342 + y} Q96 ${-300 + y} 84 ${-160 + y} Q0 ${-140 + y} -84 ${-160 + y}Z`} f={oben} s={obenS} />
      <Form d={`M-24 ${-350 + y} V${-390 + y} H24 V${-350 + y} Q0 ${-332 + y} -24 ${-350 + y}Z`} f={p.hautS} s={p.hautS} w={6} />
      <g transform={`translate(0 ${-468 + y}) scale(0.74) rotate(${neig})`}><Kopf p={p} dreh={dreh} m={m} />{helm && <g><Form d="M-128 -60 Q-130 -196 0 -200 Q130 -196 128 -60Z" f={helm} s="#C97A1E" glanz="M-80 -140 Q-60 -166 -30 -172" /><path d={rr(-152, -76, 304, 34, 17)} fill={helm} stroke={K} strokeWidth={8} /></g>}</g>
      {arm(1, armR, griffR, inR)}
    </g>
  );
};
