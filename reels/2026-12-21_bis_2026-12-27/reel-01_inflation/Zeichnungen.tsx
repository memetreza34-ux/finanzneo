import React from 'react';
import {random} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {F} from '../../2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/Zeichnungen';

// Neue Motive für „Was ist Inflation? 2,6 % erklärt“ (20.12.2026).
// Selbst gezeichnetes SVG, Nullpunkt = Mitte unten, Kontur F.k mit 6 px, zwei Schattentöne, ein Glanzstrich. Keine echten Logos.

const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const c01 = (x: number) => Math.min(1, Math.max(0, x));
/** Farben: Hunderter-Grün (wie der echte 100-€-Schein), Markt-Markisen, Heizöl-Orange, Strom-Blau */
export const IN = {schein: '#8FCB8C', scheinH: '#C4EBC0', scheinD: '#4F8F5A', markise: ['#E06D6D', '#F0B866', '#5B8DEF', '#3FB27F'], oel: '#F59A5B', oelD: '#B8612E', strom: '#5FC7D9', stromD: '#2F8797', metall: '#B9C7C1', metallD: '#7C8C86'};

// ─── Gesicht: laune −1 traurig … 1 froh, schreck 0–1, schwitz 0–1 ────────────────────────────────────────────
export const Gesicht: React.FC<{t: number; laune?: number; schreck?: number; schwitz?: number; abstand?: number; gr?: number}> = ({t, laune = 0.5, schreck = 0, schwitz = 0, abstand = 30, gr = 1}) => {
  const zu = t % 3.4 < 0.12 && schreck < 0.3;
  return (
    <g transform={`scale(${gr})`}>
      {[-1, 1].map((r) => (
        <g key={r} transform={`translate(${r * abstand} 0)`}>
          {zu ? <path d="M-14 2 q14 10 28 0" stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" /> : (
            <g><circle r={16 + schreck * 6} fill="white" stroke={F.k} strokeWidth={5} /><circle cy={2 - laune * 2} r={7.5 - schreck * 2.5} fill={F.k} /><circle cx={3} cy={-2} r={2.6} fill="white" /></g>
          )}
          {laune < -0.1 && <path d={`M${-15 * r} ${-26 + laune * 4} L${13 * r} ${-30 - laune * 6}`} stroke={F.k} strokeWidth={6} strokeLinecap="round" />}
        </g>
      ))}
      {schreck > 0.3 ? <ellipse cy={34} rx={11} ry={15} fill={F.k} /> : <path d={`M-20 ${32 - laune * 5} Q0 ${32 + laune * 18} 20 ${32 - laune * 5}`} stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" />}
      {schwitz > 0.05 && [0, 1].map((i) => { const p = (t * 1.3 + i * 0.5) % 1; return <path key={i} d="M0 -14 q9 14 0 20 q-9 -6 0 -20Z" transform={`translate(${56 + i * 14} ${-20 + p * 50})`} fill="#8FDBFF" stroke={F.k} strokeWidth={3} opacity={schwitz * (1 - p)} />; })}
    </g>
  );
};

// ─── Held: Hunderter-Schein mit Gesicht und Beinen (220 × 420). kauf 0–1 = Kaufkraft: der Schein schrumpft auf diesen Anteil ──
export const Hunderter: React.FC<{t: number; kauf?: number; laune?: number; schreck?: number; wert?: string; schritt?: number}> = ({t, kauf = 1, laune = 0.6, schreck = 0, wert = '100', schritt = 0}) => {
  const w = 210, h = 330, atem = Math.sin(t * 2.6) * 3, bein = Math.sin(t * 9) * 14 * schritt;
  return (
    <g>
      <path d={`M-40 -6 L${-44 + bein} -80 M40 -6 L${44 - bein} -80`} stroke={F.k} strokeWidth={10} strokeLinecap="round" />
      <path d={`M-40 -6 h-30 M40 -6 h30`} stroke={F.k} strokeWidth={12} strokeLinecap="round" />
      <g transform={`translate(0 ${-78 - Math.max(0, atem)}) scale(${kauf})`}>
        <rect x={-w / 2} y={-h} width={w} height={h} rx={16} fill={IN.schein} {...K} />
        <rect x={-w / 2 + 6} y={-h * 0.24} width={w - 12} height={h * 0.24 - 6} rx={10} fill={IN.scheinD} opacity={0.45} />
        <rect x={-w / 2 + 16} y={-h + 16} width={w - 32} height={h - 32} rx={10} fill="none" stroke={IN.scheinD} strokeWidth={4} strokeDasharray="10 8" />
        <circle cy={-h * 0.36} r={52} fill={IN.scheinH} stroke={IN.scheinD} strokeWidth={4} opacity={0.7} />
        <text y={-h + 74} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={64} fill={F.k}>{wert}</text>
        <text x={-w / 2 + 34} y={-28} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill={F.k}>€</text>
        <path d={`M${-w / 2 + 14} ${-h + 18} q24 -4 50 -4`} stroke="white" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6} />
        <g transform={`translate(0 ${-h * 0.4})`}><Gesicht t={t} laune={laune} schreck={schreck} /></g>
        {[-1, 1].map((r) => <path key={r} d={`M${r * w / 2} ${-h * 0.42} q${r * 34} 20 ${r * 40} 60`} stroke={F.k} strokeWidth={10} fill="none" strokeLinecap="round" />)}
      </g>
    </g>
  );
};

// ─── Dinge im Warenkorb (je etwa 110 × 110, Nullpunkt Mitte unten) ───────────────────────────────────────────
export const Brot: React.FC = () => (
  <g><path d="M-62 -4 Q-70 -80 -6 -90 Q66 -96 64 -10 Q62 0 -60 0Z" fill={F.br3} {...K} /><path d="M-40 -60 l18 18 M-10 -70 l18 18 M20 -72 l18 18" stroke={F.br1} strokeWidth={6} strokeLinecap="round" /><path d="M-44 -72 q14 -10 30 -10" stroke={F.br4} strokeWidth={6} fill="none" strokeLinecap="round" /></g>
);
export const Haus: React.FC = () => (
  <g><rect x={-50} y={-70} width={100} height={70} fill={F.hell} {...K} /><path d="M-64 -66 L0 -124 L64 -66Z" fill={IN.markise[0]} {...K} /><rect x={-14} y={-42} width={28} height={42} fill={F.br2} stroke={F.k} strokeWidth={5} /><rect x={20} y={-58} width={22} height={20} fill={F.amber} stroke={F.k} strokeWidth={4} /></g>
);
export const Blitz: React.FC = () => (
  <g><path d="M10 -124 L-46 -50 H-6 L-22 0 L46 -78 H6 L24 -124Z" fill={F.amber} {...K} /><path d="M6 -112 L-20 -76" stroke="white" strokeWidth={5} strokeLinecap="round" opacity={0.6} /></g>
);
export const Zapfhahn: React.FC = () => (
  <g><path d="M-46 0 V-70 Q-46 -96 -20 -96 H30 L56 -70 V-50 H20 V0Z" fill={IN.markise[3]} {...K} /><path d="M30 -96 L70 -120" stroke={F.k} strokeWidth={12} strokeLinecap="round" /><rect x={-34} y={-84} width={40} height={24} rx={6} fill={F.hell} stroke={F.k} strokeWidth={4} /></g>
);
export const Schere: React.FC = () => (
  <g transform="rotate(-30 0 -60)"><circle cx={-26} cy={-22} r={20} fill="none" stroke={F.k} strokeWidth={14} /><circle cx={-26} cy={-22} r={20} fill="none" stroke={IN.markise[2]} strokeWidth={7} /><circle cx={26} cy={-22} r={20} fill="none" stroke={F.k} strokeWidth={14} /><circle cx={26} cy={-22} r={20} fill="none" stroke={IN.markise[2]} strokeWidth={7} /><path d="M-12 -38 L18 -128 L6 -40 M12 -38 L-18 -128 L-6 -40" fill={IN.metall} {...K} strokeWidth={5} /></g>
);
const DINGE = [Brot, Haus, Blitz, Zapfhahn, Schere];
export const DING_NAMEN = ['Essen', 'Miete', 'Strom', 'Tanken', 'Friseur'];

// ─── Einkaufswagen (560 × 520): n Dinge liegen drin (0–5), etikett = Preisschild vorne, wackel 0–1 ─────────────
export const Einkaufswagen: React.FC<{t: number; n?: number; etikett?: string; etikettFarbe?: string; wackel?: number; namen?: number}> = ({t, n = 5, etikett, etikettFarbe = F.amber, wackel = 0, namen = 0}) => {
  const w = Math.sin(t * 18) * 3 * wackel;
  return (
    <g transform={`rotate(${w} 0 -40)`}>
      {[-170, 150].map((x) => <g key={x}><circle cx={x} cy={-30} r={30} fill={F.k} /><circle cx={x} cy={-30} r={13} fill={IN.metallD} /></g>)}
      <path d="M-200 -60 H200" stroke={F.k} strokeWidth={14} strokeLinecap="round" /><path d="M-200 -60 H200" stroke={IN.metall} strokeWidth={6} strokeLinecap="round" />
      <path d="M-190 -60 L-230 -140 M180 -60 L200 -140" stroke={F.k} strokeWidth={12} strokeLinecap="round" />
      {DINGE.slice(0, Math.max(0, Math.min(5, Math.floor(n)))).map((D, i) => {
        const k = c01(n - i), x = -170 + i * 86, y = -330 + Math.sin(t * 2 + i) * 4;
        return <g key={i} transform={`translate(${x} ${y - (1 - k) * 200}) rotate(${(i % 2 ? 1 : -1) * 8}) scale(${0.95})`} opacity={c01(k * 3)}><D />{namen > 0 && <text y={i % 2 ? -200 : -140} transform={`rotate(${(i % 2 ? -1 : 1) * 8})`} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={F.hell} opacity={namen}>{DING_NAMEN[i]}</text>}</g>;
      })}
      <path d="M-250 -380 L250 -380 L210 -150 L-210 -150Z" fill={IN.metallD} fillOpacity={0.25} {...K} />
      {new Array(9).fill(0).map((_, i) => { const x = -250 + i * 62.5; return <line key={i} x1={x} y1={-376} x2={x * 0.84} y2={-154} stroke={IN.metall} strokeWidth={5} />; })}
      {[-320, -260, -200].map((y) => <line key={y} x1={-250 + (y + 380) * 0.17} x2={250 - (y + 380) * 0.17} y1={y} y2={y} stroke={IN.metall} strokeWidth={5} />)}
      <path d="M-250 -380 L250 -380 L210 -150 L-210 -150Z" fill="none" {...K} />
      <path d="M250 -380 L300 -430 H340" stroke={F.k} strokeWidth={14} strokeLinecap="round" fill="none" /><path d="M300 -430 H340" stroke={IN.markise[0]} strokeWidth={8} strokeLinecap="round" />
      <path d="M-236 -368 h90" stroke="white" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
      {etikett && <g transform="translate(-60 -250) rotate(-4)"><path d="M-110 -40 H90 L120 0 L90 40 H-110Z" fill={etikettFarbe} {...K} /><circle cx={92} r={8} fill={F.k} /><text x={-10} y={15} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={44} fill={F.br0}>{etikett}</text></g>}
    </g>
  );
};

// ─── Preis-Ballon: Preisschild am Ballon, gross 0–1 bläst ihn auf, text im Ballon ─────────────────────────────
export const Ballon: React.FC<{t: number; gross?: number; text?: string; farbe?: string}> = ({t, gross = 0.5, text = '', farbe = '#EF7B9C'}) => {
  const r = 80 + 110 * c01(gross), y = -260 - r, sw = Math.sin(t * 1.8) * 10;
  return (
    <g>
      <path d={`M0 0 Q${sw} -120 0 ${y + r}`} stroke={F.k} strokeWidth={5} fill="none" />
      <g transform="translate(0 -10)"><path d="M-70 -30 H40 L70 0 L40 30 H-70Z" fill={F.amber} {...K} transform="scale(0.8)" /></g>
      <g transform={`translate(${sw} ${y})`}>
        <ellipse rx={r} ry={r * 1.12} fill={farbe} {...K} />
        <ellipse rx={r * 0.9} ry={r * 0.32} cy={r * 0.62} fill={F.k} opacity={0.15} />
        <path d={`M-12 ${r * 1.12} l12 22 l12 -22Z`} fill={farbe} {...K} />
        <path d={`M${-r * 0.6} ${-r * 0.5} q${r * 0.2} ${-r * 0.35} ${r * 0.5} ${-r * 0.4}`} stroke="white" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.6} />
        <text y={r * 0.16} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={Math.max(36, r * 0.48)} fill={F.k}>{text}</text>
      </g>
    </g>
  );
};

// ─── Heizöltank mit Gesicht (480 × 330), heiss 0–1 = schwitzt und glüht ────────────────────────────────────────
export const Oeltank: React.FC<{t: number; heiss?: number}> = ({t, heiss = 0}) => (
  <g transform={`translate(${Math.sin(t * 30) * 3 * heiss} 0)`}>
    <path d="M-160 0 V-60 M160 0 V-60" stroke={F.k} strokeWidth={14} strokeLinecap="round" />
    <rect x={-230} y={-330} width={460} height={270} rx={130} fill={IN.oel} {...K} />
    <rect x={-222} y={-150} width={444} height={84} rx={42} fill={IN.oelD} opacity={0.5} />
    <rect x={-30} y={-370} width={60} height={44} rx={6} fill={IN.metallD} {...K} />
    <path d="M-170 -300 q60 -24 140 -24" stroke="white" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5} />
    <rect x={-220} y={-330} width={440} height={270} rx={130} fill="#FF4D5E" opacity={0.28 * heiss * (0.7 + 0.3 * Math.sin(t * 7))} />
    <g transform="translate(-40 -210)"><Gesicht t={t} laune={-0.6 * heiss + 0.3 * (1 - heiss)} schreck={heiss * 0.5} schwitz={heiss} /></g>
    <g transform="translate(120 -150)"><rect x={-58} y={-24} width={116} height={48} rx={10} fill={F.k} /><text y={11} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={IN.oel}>Heizöl</text></g>
  </g>
);

// ─── Steckdose mit Gesicht (300 × 320): die Löcher sind die Augen ──────────────────────────────────────────────
export const Steckdose: React.FC<{t: number; laune?: number}> = ({t, laune = 0.7}) => (
  <g transform={`translate(0 ${-Math.max(0, Math.sin(t * 3) * 4)})`}>
    <rect x={-150} y={-320} width={300} height={300} rx={46} fill={F.hell} {...K} />
    <rect x={-142} y={-110} width={284} height={84} rx={36} fill={IN.metall} opacity={0.6} />
    <circle cy={-180} r={104} fill={IN.strom} {...K} />
    <circle cy={-180} r={104} fill={IN.stromD} opacity={0.25} />
    {[-1, 1].map((r) => <g key={r} transform={`translate(${r * 40} -196)`}>{t % 3.7 < 0.12 ? <path d="M-14 0 q14 10 28 0" stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" /> : <circle r={15} fill={F.k} />}</g>)}
    <path d={`M-34 ${-140 - laune * 4} Q0 ${-140 + laune * 18} 34 ${-140 - laune * 4}`} stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M-126 -300 q30 -6 70 -6" stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
    <g transform="translate(0 -52)"><text textAnchor="middle" y={10} fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={IN.stromD}>Strom</text></g>
  </g>
);

// ─── Rolltreppe (840 × 640): Stufen laufen mit tempo nach oben, p 0–1 = wo das Preisschild gerade steht ─────────
export const Rolltreppe: React.FC<{t: number; tempo?: number; p?: number; text?: string}> = ({t, tempo = 1, p = 0.5, text = 'Preise'}) => {
  const x0 = -420, y0 = -30, x1 = 300, y1 = -560, stufen = 14, phase = (t * tempo * 0.9) % 1;
  const auf = (q: number) => [x0 + (x1 - x0) * q, y0 + (y1 - y0) * q];
  const [px, py] = auf(c01(p));
  return (
    <g>
      <path d={`M${x0 - 60} 0 L${x0} ${y0} L${x1} ${y1} L${x1 + 120} ${y1} L${x1 + 120} 0Z`} fill={IN.metallD} fillOpacity={0.35} {...K} />
      {new Array(stufen).fill(0).map((_, i) => { const q = (i + phase) / stufen, [x, y] = auf(q); return <path key={i} d={`M${x} ${y} h${(x1 - x0) / stufen} v${(y1 - y0) / stufen}`} stroke={F.k} strokeWidth={8} fill="none" opacity={q > 0.02 && q < 0.98 ? 1 : 0} />; })}
      <path d={`M${x0 - 60} ${y0 - 160} L${x1 - 10} ${y1 - 170} H${x1 + 120}`} stroke={F.k} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${x0 - 60} ${y0 - 160} L${x1 - 10} ${y1 - 170} H${x1 + 120}`} stroke={IN.markise[0]} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <g transform={`translate(${px + 26} ${py})`}>
        <path d="M-60 -110 H40 L70 -80 L40 -50 H-60Z" fill={F.amber} {...K} />
        <circle cx={42} cy={-80} r={7} fill={F.k} />
        <text x={-10} y={-68} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={F.br0}>{text}</text>
        <path d={`M-30 -50 L${-34 + Math.sin(t * 6) * 6} -4 M10 -50 L${14 - Math.sin(t * 6) * 6} -4`} stroke={F.k} strokeWidth={8} strokeLinecap="round" />
      </g>
    </g>
  );
};

// ─── Statistik-Klemmbrett (300 × 380): haken 0–5 Zeilen abgehakt ────────────────────────────────────────────────
export const Klemmbrett: React.FC<{haken?: number}> = ({haken = 0}) => (
  <g>
    <rect x={-150} y={-380} width={300} height={380} rx={20} fill={F.br3} {...K} />
    <rect x={-120} y={-340} width={240} height={320} rx={8} fill={F.hell} stroke={F.k} strokeWidth={5} />
    <rect x={-50} y={-400} width={100} height={46} rx={12} fill={IN.metallD} {...K} />
    {DING_NAMEN.map((n, i) => (
      <g key={n} transform={`translate(-96 ${-292 + i * 58})`}>
        <rect width={34} height={34} rx={6} fill="white" stroke={F.k} strokeWidth={4} />
        {haken > i && <path d="M6 18 l10 10 l18 -24" stroke={IN.markise[3]} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={c01((haken - i) * 2)} />}
        <text x={52} y={28} fontFamily={FONT.body} fontWeight={800} fontSize={30} fill={F.k}>{n}</text>
      </g>
    ))}
  </g>
);

// ─── Hintergrund: Wochenmarkt bei Nacht. Stände mit gestreiften Markisen und Preistafeln, Lichterketten ────────
export const Wochenmarkt: React.FC<{t: number; hoch?: number}> = ({t, hoch = 0}) => (
  <g opacity={0.55}>
    {new Array(16).fill(0).map((_, i) => {
      const x = 60 + i * 300 + random(`mx${i}`) * 60, b = 230 + random(`mb${i}`) * 60, h = 200 + random(`mh${i}`) * 70, fa = IN.markise[i % 4];
      const preis = (1.49 + random(`mp${i}`) * 3) * (1 + 0.26 * hoch);
      return (
        <g key={i} transform={`translate(${x} 0)`}>
          <rect x={-b / 2} y={-h * 0.45} width={b} height={h * 0.45} fill="#0D2E20" />
          <path d={`M${-b / 2} ${-h * 0.45} V${-h} M${b / 2} ${-h * 0.45} V${-h}`} stroke="#0A2218" strokeWidth={8} />
          {new Array(6).fill(0).map((_, j) => <path key={j} d={`M${-b / 2 - 14 + (j * (b + 28)) / 6} ${-h - 40} h${(b + 28) / 6} l-6 46 h${-(b + 28) / 6 + 12}Z`} fill={j % 2 ? '#123827' : fa} opacity={j % 2 ? 1 : 0.45} />)}
          <g transform={`translate(${b * 0.18} ${-h * 0.62})`}><rect x={-46} y={-26} width={92} height={46} rx={6} fill="#071A11" stroke="#1C4A35" strokeWidth={3} /><text y={8} textAnchor="middle" fontFamily={FONT.body} fontWeight={800} fontSize={24} fill={F.amber} opacity={0.75}>{preis.toFixed(2).replace('.', ',')}</text></g>
          {new Array(5).fill(0).map((_, j) => <circle key={j} cx={-b / 2 + j * (b / 4)} cy={-h - 52 + Math.sin(j) * 6} r={5} fill={F.amber} opacity={0.35 + 0.3 * Math.sin(t * 2 + i + j)} />)}
        </g>
      );
    })}
  </g>
);
