import React from 'react';
import {random} from 'remotion';

// Selbst gezeichnete 2D-Motive (SVG, keine KI-Bilder). Nullpunkt = Mitte unten, jedes Motiv steht auf der Linie.
// Jedes Teil ist einzeln beweglich: Säulen wachsen, Lichter gehen an, Geldbörse klappt, Motte schlägt mit den Flügeln.

export const F = {
  k: '#03110B', // Kontur
  d1: '#0A2419', d2: '#113A29', d3: '#1A5A40', m: '#2C8F64', h: '#4FC892', mint: '#A5F3CF', hell: '#E9FFF4',
  amber: '#FFC25A', amberH: '#FFE6AE', br0: '#3C2012', br1: '#6B3A1F', br2: '#96572F', br3: '#C07B47', br4: '#E0A36D',
};
const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const aus = (x: number) => 1 - Math.pow(1 - c01(x), 3);

// ─── Bank (720 × 600). auf: 0–1 Aufbau, licht: 0–1, druck: Stauchen beim Schlucken ──────────────────────────
export const Bank: React.FC<{auf: number; licht: number; druck?: number; t: number}> = ({auf, licht, druck = 0, t}) => {
  const stufen = aus(auf / 0.25), dach = aus((auf - 0.55) / 0.45);
  const saeulen = [-255, -153, -51, 51, 153, 255];
  const fenster = [-204, -102, 102, 204];
  const flacker = licht * (0.94 + 0.06 * Math.sin(t * 9));
  return (
    <g transform={`scale(${1 + druck * 0.05} ${1 - druck * 0.07})`}>
      {/* Rückwand */}
      <g transform={`scale(1 ${aus((auf - 0.15) / 0.4)})`}>
        <rect x={-290} y={-408} width={580} height={336} fill={F.d2} {...K} />
        <rect x={-290} y={-408} width={580} height={60} fill={F.d1} />
        {fenster.map((x) => (
          <g key={x}>
            <path d={`M${x - 26} -130 V-270 A26 26 0 0 1 ${x + 26} -270 V-130 Z`} fill={F.d1} />
            <path d={`M${x - 26} -130 V-270 A26 26 0 0 1 ${x + 26} -270 V-130 Z`} fill={F.amber} opacity={flacker} />
            <path d={`M${x - 26} -130 V-270 A26 26 0 0 1 ${x} -296 V-130 Z`} fill={F.amberH} opacity={flacker * 0.8} />
            <path d={`M${x} -296 V-130 M${x - 26} -210 H${x + 26}`} stroke={F.k} strokeWidth={5} fill="none" />
          </g>
        ))}
        <path d="M-48 -72 V-250 A48 48 0 0 1 48 -250 V-72 Z" fill={F.br0} {...K} />
        <path d="M-38 -72 V-248 A38 38 0 0 1 38 -248 V-72 Z" fill={F.amber} opacity={0.25 + 0.75 * flacker} />
        <path d="M-38 -72 V-248 A38 38 0 0 1 0 -286 V-72 Z" fill={F.amberH} opacity={flacker * 0.75} />
        <path d="M0 -286 V-72" stroke={F.k} strokeWidth={5} />
      </g>
      {/* Säulen */}
      {saeulen.map((x, i) => {
        const g = aus((auf - 0.2 - i * 0.035) / 0.3);
        return (
          <g key={x} transform={`translate(${x} -72) scale(1 ${g})`}>
            <rect x={-25} y={-316} width={50} height={316} fill={F.hell} {...K} />
            <rect x={6} y={-316} width={19} height={316} fill={F.h} />
            <rect x={-4} y={-316} width={10} height={316} fill={F.mint} />
            <path d="M-14 -300 V-18 M-4 -300 V-18 M7 -300 V-18" stroke={F.m} strokeWidth={3} opacity={0.6} />
            <rect x={-34} y={-18} width={68} height={18} fill={F.mint} {...K} />
            <path d="M-36 -336 H36 L28 -312 H-28 Z" fill={F.mint} {...K} />
          </g>
        );
      })}
      {/* Treppe */}
      {[[360, 0, 26], [330, -26, 24], [305, -50, 22]].map(([b, y, h], i) => (
        <g key={i} transform={`scale(${stufen} 1)`}>
          <rect x={-b} y={y - h} width={b * 2} height={h} fill={i === 1 ? F.h : F.m} {...K} />
          <rect x={-b + 4} y={y - h + 4} width={b * 2 - 8} height={7} fill={F.mint} opacity={0.8} />
        </g>
      ))}
      {/* Gebälk + Giebel */}
      <g transform={`translate(0 ${(1 - dach) * -260})`} opacity={dach > 0.02 ? 1 : 0}>
        <rect x={-318} y={-450} width={636} height={46} fill={F.hell} {...K} />
        <rect x={-315} y={-424} width={630} height={17} fill={F.h} />
        {new Array(17).fill(0).map((_, i) => <rect key={i} x={-300 + i * 36} y={-420} width={16} height={12} fill={F.d3} />)}
        <path d="M-346 -450 L0 -596 L346 -450 Z" fill={F.hell} {...K} />
        <path d="M-346 -450 L0 -596 L0 -450 Z" fill={F.mint} opacity={0.45} />
        <path d="M-262 -464 L0 -574 L262 -464 Z" fill={F.d3} {...K} strokeWidth={5} />
        <circle cx={0} cy={-506} r={33} fill={F.amber} {...K} strokeWidth={5} />
        <path d="M14 -524 A21 21 0 1 0 14 -488 M-27 -511 H3 M-27 -501 H3" stroke={F.br0} strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

// ─── Geldbörse (560 × 400). offen 0–1 ─────────────────────────────────────────────────────────────────────
export const BoerseHinten: React.FC<{offen: number}> = ({offen}) => (
  <g>
    <path d={`M-262 0 V${-300 - offen * 74} Q-262 ${-338 - offen * 74} -224 ${-338 - offen * 74} H224 Q262 ${-338 - offen * 74} 262 ${-300 - offen * 74} V0 Z`} fill={F.br2} {...K} />
    <path d={`M-240 0 V${-296 - offen * 70} Q-240 ${-318 - offen * 70} -218 ${-318 - offen * 70} H218 Q240 ${-318 - offen * 70} 240 ${-296 - offen * 70} V0 Z`} fill={F.br0} />
    <path d={`M-240 -230 H240 V${-296 - offen * 70} Q240 ${-318 - offen * 70} 218 ${-318 - offen * 70} H-218 Q-240 ${-318 - offen * 70} -240 ${-296 - offen * 70} Z`} fill="#24120A" />
    <path d={`M-224 ${-302 - offen * 72} H224`} stroke={F.br4} strokeWidth={4} strokeDasharray="14 10" strokeLinecap="round" />
  </g>
);
export const BoerseVorn: React.FC<{offen: number}> = ({offen}) => {
  const o = 306 - offen * 34;
  return (
    <g>
      <path d={`M-280 -34 V${-o + 40} Q-280 ${-o} -240 ${-o} L-40 ${-o + offen * 30} Q0 ${-o + offen * 38} 40 ${-o + offen * 30} L240 ${-o} Q280 ${-o} 280 ${-o + 40} V-34 Q280 0 246 0 H-246 Q-280 0 -280 -34 Z`} fill={F.br3} {...K} />
      <path d="M-277 -120 V-34 Q-277 -3 -246 -3 H246 Q277 -3 277 -34 V-120 Q0 -52 -277 -120 Z" fill={F.br2} />
      <path d={`M-262 ${-o + 36} Q-262 ${-o + 16} -238 ${-o + 16}`} stroke={F.br4} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M-258 -38 V${-o + 46} M258 -38 V${-o + 46} M-236 -20 H236`} stroke={F.br4} strokeWidth={4} strokeDasharray="14 10" fill="none" strokeLinecap="round" />
      {/* Kartenfächer, leer */}
      {[0, 1].map((i) => (
        <g key={i}>
          <path d={`M-214 ${-196 + i * 62} H-34 V-46 H-214 Z`} fill={i ? F.br2 : F.br1} stroke={F.k} strokeWidth={4} strokeLinejoin="round" />
          <path d={`M-204 ${-184 + i * 62} H-44`} stroke={F.br4} strokeWidth={3} strokeDasharray="10 8" />
        </g>
      ))}
      <path d={`M${238} ${-o + 20} Q262 ${-o + 24} 262 ${-o + 52} V-40 Q262 -18 244 -14 H200 Q236 -30 236 -70 Z`} fill={F.br1} opacity={0.35} />
      {/* leeres Sichtfenster rechts */}
      <path d="M-4 -190 H108 Q118 -190 118 -180 V-58 Q118 -48 108 -48 H-4 Q-14 -48 -14 -58 V-180 Q-14 -190 -4 -190 Z" fill={F.br1} stroke={F.k} strokeWidth={4} />
      <path d="M2 -176 H102 V-62 H2 Z" fill="#2A150B" /><path d="M14 -164 L56 -164 L14 -118 Z" fill={F.br4} opacity={0.25} />
      {/* Lasche */}
      <path d="M284 -196 H176 Q136 -196 136 -158 Q136 -120 176 -120 H284 Z" fill={F.br2} {...K} />
      <path d="M284 -140 H168 Q146 -140 140 -150 Q144 -120 176 -120 H284 Z" fill={F.br1} />
      <circle cx={178} cy={-158} r={17} fill={F.amber} {...K} strokeWidth={5} />
      <circle cx={173} cy={-163} r={5} fill={F.amberH} />
    </g>
  );
};

export const Motte: React.FC<{schlag: number; s?: number}> = ({schlag, s = 1}) => (
  <g transform={`scale(${s})`}>
    {[-1, 1].map((r) => (
      <g key={r} transform={`scale(${r * (0.25 + 0.75 * Math.abs(schlag))} 1)`}>
        <path d="M6 -6 C30 -70 92 -66 88 -22 C86 6 40 10 8 8 Z" fill="#D9C7A3" {...K} strokeWidth={5} />
        <path d="M8 6 C40 6 72 22 60 48 C46 68 16 40 6 16 Z" fill="#B9A27A" {...K} strokeWidth={5} />
        <circle cx={58} cy={-28} r={9} fill="#8D764F" />
        <path d="M20 -18 C36 -40 60 -48 76 -40" stroke="#B9A27A" strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    ))}
    <ellipse cx={0} cy={8} rx={13} ry={34} fill="#7A6442" {...K} strokeWidth={5} />
    <path d="M-12 2 H12 M-12 14 H12 M-9 26 H9" stroke="#5A4729" strokeWidth={4} />
    <circle cx={0} cy={-30} r={13} fill="#7A6442" {...K} strokeWidth={5} />
    <path d="M-6 -42 Q-18 -60 -30 -62 M6 -42 Q18 -60 30 -62" stroke={F.k} strokeWidth={4} fill="none" strokeLinecap="round" />
    <circle cx={-5} cy={-32} r={3.5} fill="white" /><circle cx={5} cy={-32} r={3.5} fill="white" />
  </g>
);

// ─── Geldbündel 340 × 52 ──────────────────────────────────────────────────────────────────────────────────
export const Buendel: React.FC<{i?: number}> = ({i = 0}) => {
  const dx = (random(`b${i}`) - 0.5) * 18;
  return (
    <g transform={`translate(${dx} 0)`}>
      <rect x={-170} y={-52} width={340} height={52} rx={7} fill={F.h} {...K} />
      <rect x={-167} y={-22} width={334} height={19} rx={5} fill={F.m} />
      <path d="M-156 -40 H156 M-160 -31 H150 M-150 -14 H158" stroke={F.mint} strokeWidth={3} opacity={0.75} />
      <path d="M-160 -8 H140" stroke={F.d3} strokeWidth={3} opacity={0.7} />
      <rect x={-44} y={-52} width={88} height={52} fill={F.hell} {...K} strokeWidth={5} />
      <rect x={-41} y={-20} width={82} height={17} fill="#BFE5D2" />
      <path d="M12 -38 A14 14 0 1 0 12 -14 M-16 -30 H4 M-16 -22 H4" stroke={F.d3} strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};

export const Muenze: React.FC<{r?: number; dreh?: number}> = ({r = 34, dreh = 1}) => (
  <g transform={`scale(${r / 34})`}>
    <ellipse rx={34 * Math.max(0.12, Math.abs(dreh))} ry={34} fill={F.amber} {...K} strokeWidth={5} />
    {Math.abs(dreh) > 0.35 && <g transform={`scale(${Math.abs(dreh)} 1)`}><circle r={24} fill="none" stroke={F.amberH} strokeWidth={4} /><path d="M9 -13 A15 15 0 1 0 9 13 M-18 -4 H2 M-18 4 H2" stroke={F.br1} strokeWidth={5} fill="none" strokeLinecap="round" /></g>}
  </g>
);

// ─── Zentralbank: zwei Türme (560 × 640). licht 0–1 schaltet Fenster einzeln an ───────────────────────────
export const Zentralbank: React.FC<{auf: number; licht: number; druck?: number}> = ({auf, licht, druck = 0}) => {
  const h = aus(auf / 0.7);
  const halle = aus((auf - 0.1) / 0.4);
  const turm = (k: string, x0: number, b: number, hoch: number, neig: number, spiegel: boolean) => {
    const reihen = Math.floor((hoch - 70) / 30);
    return (
      <g key={k}>
        <path d={`M${x0} -70 L${x0 + neig} ${-hoch} L${x0 + b * 0.62} ${-hoch - 34} L${x0 + b - neig * 0.4} ${-hoch + 26} L${x0 + b} -70 Z`} fill={F.d3} {...K} />
        <path d={spiegel ? `M${x0} -70 L${x0 + neig} ${-hoch} L${x0 + b * 0.62} ${-hoch - 34} L${x0 + b * 0.42} -70 Z` : `M${x0 + b * 0.58} -70 L${x0 + b * 0.62} ${-hoch - 34} L${x0 + b - neig * 0.4} ${-hoch + 26} L${x0 + b} -70 Z`} fill={F.d2} />
        {new Array(reihen).fill(0).map((_, r) => {
          const y = -86 - r * 30;
          return new Array(6).fill(0).map((__, s) => {
            const an = random(`${k}${r}-${s}`) < licht * 0.78;
            const schief = (r / reihen) * neig * 0.55;
            return <rect key={`${r}-${s}`} x={x0 + 14 + schief + s * ((b - 34) / 6)} y={y - 15} width={(b - 34) / 6 - 8} height={15} rx={2} fill={an ? (random(`f${k}${r}${s}`) < 0.3 ? F.amberH : F.amber) : F.d1} opacity={an ? 1 : 0.8} />;
          });
        })}
        <path d={`M${x0 + 5} -74 L${x0 + neig + 4} ${-hoch + 4}`} stroke={F.mint} strokeWidth={7} strokeLinecap="round" opacity={0.9} />
      </g>
    );
  };
  return (
    <g transform={`scale(${1 + druck * 0.05} ${1 - druck * 0.06})`}>
      <g transform={`scale(1 ${Math.max(0.001, h)})`}>
        {turm('a', -230, 190, 560, 20, false)}
        <g stroke={F.k} strokeWidth={22} strokeLinecap="round"><path d="M-44 -180 L44 -250 M-44 -330 L44 -300 M-40 -420 L44 -480" /></g>
        <g stroke={F.h} strokeWidth={12} strokeLinecap="round"><path d="M-44 -180 L44 -250 M-44 -330 L44 -300 M-40 -420 L44 -480" /></g>
        {turm('b', 40, 190, 606, 16, true)}
      </g>
      <g transform={`scale(${halle} 1)`}>
        <rect x={-300} y={-92} width={600} height={92} rx={8} fill={F.m} {...K} />
        <rect x={-297} y={-89} width={594} height={14} fill={F.mint} />
        {new Array(9).fill(0).map((_, i) => i !== 4 && <rect key={i} x={-282 + i * 64} y={-62} width={50} height={50} rx={3} fill={licht > 0.15 ? F.amber : F.d1} opacity={0.9} />)}
        <path d="M-42 0 V-72 H42 V0 Z" fill={F.br0} {...K} /><rect x={-33} y={-64} width={66} height={64} fill={F.amberH} opacity={0.35 + licht * 0.65} />
        <path d="M0 -64 V0" stroke={F.k} strokeWidth={5} />
      </g>
    </g>
  );
};

export const Mond: React.FC = () => (
  <g><circle r={70} fill="#F3FFE9" opacity={0.14} /><path d="M20 -50 A54 54 0 1 0 50 26 A44 44 0 0 1 20 -50 Z" fill="#F3FFE9" {...K} strokeWidth={5} /><circle cx={-26} cy={14} r={7} fill="#CFE6CB" /><circle cx={-8} cy={34} r={5} fill="#CFE6CB" /></g>
);

// Stadt im Hintergrund, sehr leise
export const Stadt: React.FC<{seed: string; breite: number; farbe: string; hoch: number; licht: number}> = ({seed, breite, farbe, hoch, licht}) => {
  const teile: React.ReactNode[] = [];
  let x = 0, i = 0;
  while (x < breite) {
    const b = 70 + random(`${seed}b${i}`) * 110, h = hoch * (0.3 + 0.7 * random(`${seed}h${i}`));
    const art = random(`${seed}a${i}`);
    teile.push(<path key={i} d={art < 0.2 ? `M${x} 0 V${-h} L${x + b / 2} ${-h - 46} L${x + b} ${-h} V0 Z` : art < 0.35 ? `M${x} 0 V${-h} H${x + b * 0.45} V${-h - 60} H${x + b * 0.55} V${-h} H${x + b} V0 Z` : `M${x} 0 V${-h} H${x + b} V0 Z`} fill={farbe} />);
    if (licht > 0) for (let f = 0; f < 5; f++) {
      if (random(`${seed}l${i}${f}`) < 0.5) teile.push(<rect key={`${i}-${f}`} x={x + 12 + random(`${seed}x${i}${f}`) * (b - 34)} y={-h + 16 + random(`${seed}y${i}${f}`) * Math.max(10, h - 60)} width={9} height={12} fill={F.amber} opacity={licht * 0.5} />);
    }
    x += b + 4; i++;
  }
  return <g>{teile}</g>;
};

// ═══ Neue Motive für den ganzen Short ═════════════════════════════════════════════════════════════════════

// Wohnhaus (200 × 300), art 0–3
export const Haus: React.FC<{art: number; auf: number; licht: number}> = ({art, auf, licht}) => {
  const wand = [F.hell, F.mint, '#F3D9A8', F.h][art % 4], schatten = ['#BFE5D2', F.h, '#D9B676', F.m][art % 4];
  const h = [190, 240, 170, 215][art % 4];
  return (
    <g transform={`scale(1 ${Math.max(0.001, aus(auf))})`}>
      <rect x={-84} y={-h} width={168} height={h} fill={wand} {...K} />
      <rect x={36} y={-h + 3} width={45} height={h - 6} fill={schatten} />
      <rect x={30} y={-h - 92} width={30} height={60} fill={F.br1} {...K} strokeWidth={5} />
      <path d={`M-108 ${-h} L0 ${-h - 96} L108 ${-h} Z`} fill={art % 2 ? F.d3 : F.br2} {...K} />
      <path d={`M0 ${-h - 96} L108 ${-h} H40 Z`} fill={art % 2 ? F.d2 : F.br1} />
      <path d="M-22 0 V-74 H22 V0 Z" fill={F.br1} {...K} strokeWidth={5} /><circle cx={12} cy={-36} r={4} fill={F.amber} />
      {[[-54, -h + 34], [12, -h + 34], [-66, -h + 104], [42, -h + 104]].slice(0, h > 200 ? 4 : 2).map(([x, y], i) => (
        <g key={i}><rect x={x} y={y} width={40} height={40} rx={4} fill={licht > i * 0.2 ? F.amber : F.d1} {...K} strokeWidth={5} /><path d={`M${x + 20} ${y} v40 M${x} ${y + 20} h40`} stroke={F.k} strokeWidth={4} /></g>
      ))}
    </g>
  );
};

// Filiale mit Geldautomat (300 × 320)
export const Filiale: React.FC = () => (
  <g>
    <rect x={-140} y={-270} width={280} height={270} fill={F.hell} {...K} />
    <rect x={70} y={-267} width={67} height={264} fill="#BFE5D2" />
    <path d="M-156 -270 H156 L140 -206 H-140 Z" fill={F.m} {...K} />
    {[-118, -62, -6, 50].map((x) => <path key={x} d={`M${x} -267 h28 l-4 58 h-26 Z`} fill={F.mint} />)}
    <rect x={-114} y={-176} width={96} height={176} fill={F.br0} {...K} /><rect x={-104} y={-166} width={76} height={166} fill={F.amber} opacity={0.9} />
    <rect x={14} y={-182} width={96} height={150} rx={10} fill={F.d3} {...K} />
    <rect x={28} y={-166} width={68} height={48} rx={5} fill={F.mint} {...K} strokeWidth={5} />
    <rect x={30} y={-104} width={40} height={30} rx={4} fill={F.d1} />{[0, 1, 2].map((i) => <path key={i} d={`M34 ${-97 + i * 8} h32`} stroke={F.h} strokeWidth={4} strokeDasharray="7 5" />)}
    <path d="M30 -56 H94" stroke={F.k} strokeWidth={9} strokeLinecap="round" /><path d="M42 -54 h40 v26 h-40 Z" fill={F.h} {...K} strokeWidth={4} />
  </g>
);

// Bankkarte, hochkant gelehnt (300 × 190)
export const Karte: React.FC = () => (
  <g transform="translate(0 -14) rotate(-7)">
    <rect x={-150} y={-196} width={300} height={190} rx={22} fill={F.m} {...K} />
    <path d="M-147 -90 Q0 -170 147 -120 V-28 Q147 -9 128 -9 H-128 Q-147 -9 -147 -28 Z" fill={F.d3} />
    <rect x={-122} y={-150} width={58} height={44} rx={8} fill={F.amber} {...K} strokeWidth={5} /><path d="M-122 -128 h58 M-93 -150 v44" stroke={F.br1} strokeWidth={4} />
    <path d="M-40 -146 q14 18 0 36 M-24 -154 q22 26 0 52" stroke={F.hell} strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M-122 -58 h54 M-54 -58 h54 M14 -58 h54" stroke={F.hell} strokeWidth={10} strokeLinecap="round" />
    <path d="M-122 -32 h90" stroke={F.mint} strokeWidth={7} strokeLinecap="round" />
    <circle cx={92} cy={-44} r={22} fill={F.amber} {...K} strokeWidth={4} /><circle cx={118} cy={-44} r={22} fill={F.hell} opacity={0.9} {...K} strokeWidth={4} />
  </g>
);

// Serverschrank (200 × 330)
export const Server: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-100} y={-330} width={200} height={330} rx={14} fill={F.mint} {...K} /><rect x={62} y={-326} width={34} height={322} fill={F.h} />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}><rect x={-82} y={-312 + i * 76} width={164} height={60} rx={8} fill={F.d3} {...K} strokeWidth={5} />
        {[0, 1, 2].map((j) => <circle key={j} cx={-58 + j * 24} cy={-282 + i * 76} r={8} fill={(Math.floor(t * 6) + i * 2 + j) % 3 === 0 ? F.amber : F.h} />)}
        <path d={`M28 ${-292 + i * 76} h38 M28 ${-272 + i * 76} h38`} stroke={F.mint} strokeWidth={6} strokeLinecap="round" /></g>
    ))}
  </g>
);

// Sparschwein (440 × 330)
export const Schwein: React.FC<{huepf?: number; zwinkern?: number}> = ({huepf = 0, zwinkern = 0}) => (
  <g transform={`scale(${1 + huepf * 0.05} ${1 - huepf * 0.06})`}>
    {[-120, -56, 64, 124].map((x, i) => <path key={i} d={`M${x - 26} -80 h52 v66 q0 14 -14 14 h-24 q-14 0 -14 -14 Z`} fill={i % 2 ? F.h : F.m} {...K} />)}
    <path d="M-206 -190 q-44 -8 -36 -46 q24 -12 34 14 q-20 8 -8 20" fill="none" stroke={F.k} strokeWidth={20} strokeLinecap="round" /><path d="M-206 -190 q-44 -8 -36 -46 q24 -12 34 14" fill="none" stroke={F.h} strokeWidth={10} strokeLinecap="round" />
    <ellipse cx={0} cy={-172} rx={206} ry={134} fill={F.h} {...K} />
    <path d="M-200 -146 Q-150 -44 0 -42 Q150 -44 200 -146 Q150 -86 0 -84 Q-150 -86 -200 -146 Z" fill={F.m} />
    <path d="M-120 -262 Q-40 -302 60 -282" stroke={F.mint} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.9} />
    <rect x={-52} y={-304} width={104} height={20} rx={10} fill={F.k} />
    <path d="M128 -272 Q136 -334 168 -330 Q184 -300 176 -246 Z" fill={F.m} {...K} /><path d="M70 -286 Q76 -350 108 -348 Q134 -322 128 -272 Z" fill={F.h} {...K} /><path d="M86 -292 Q92 -326 106 -326 Q116 -308 114 -286 Z" fill={F.mint} />
    <circle cx={128} cy={-214} r={13} fill={F.k} transform={`translate(0 ${-214 * 0}) `} opacity={zwinkern > 0.5 ? 0 : 1} /><circle cx={132} cy={-219} r={4.5} fill="white" opacity={zwinkern > 0.5 ? 0 : 1} />
    {zwinkern > 0.5 && <path d="M112 -214 q16 14 32 0" stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" />}
    <ellipse cx={204} cy={-172} rx={40} ry={48} fill={F.mint} {...K} /><ellipse cx={196} cy={-174} rx={8} ry={14} fill={F.d3} /><ellipse cx={220} cy={-174} rx={8} ry={14} fill={F.d3} />
    <path d="M128 -128 q26 22 54 6" stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);

// Schild (300 × 360), Mitte
export const Schild: React.FC<{haken: number}> = ({haken}) => (
  <g>
    <path d="M0 -380 L150 -330 V-190 Q150 -66 0 -6 Q-150 -66 -150 -190 V-330 Z" fill={F.hell} {...K} strokeWidth={8} />
    <path d="M0 -352 L124 -311 V-190 Q124 -86 0 -36 Z" fill={F.h} /><path d="M0 -352 L-124 -311 V-190 Q-124 -86 0 -36 Z" fill={F.m} />
    <path d="M-62 -196 L-16 -146 L70 -258" fill="none" stroke={F.k} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - haken} opacity={haken > 0 ? 1 : 0} />
    <path d="M-62 -196 L-16 -146 L70 -258" fill="none" stroke={F.hell} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - haken} opacity={haken > 0 ? 1 : 0} />
  </g>
);

// Waage (620 × 560), kipp −1 … 1
export const Waage: React.FC<{kipp: number; links?: React.ReactNode; rechts?: React.ReactNode}> = ({kipp, links, rechts}) => {
  const a = kipp * 13, r = (a * Math.PI) / 180, L = 240;
  const p = (v: number) => ({x: v * L * Math.cos(r), y: -500 + v * L * Math.sin(r)});
  const schale = (v: number, inhalt: React.ReactNode) => {
    const q = p(v);
    return (
      <g transform={`translate(${q.x} ${q.y})`}>
        <path d="M0 0 L-104 196 M0 0 L104 196" stroke={F.mint} strokeWidth={6} />
        <g transform="translate(0 196)">{inhalt}</g>
        <path d="M-124 196 H124 Q104 252 0 252 Q-104 252 -124 196 Z" fill={F.amber} {...K} /><path d="M20 250 Q104 248 121 199 H40 Z" fill="#D99A35" />
        <circle r={13} fill={F.amber} {...K} strokeWidth={5} />
      </g>
    );
  };
  return (
    <g>
      <path d="M-150 0 Q-150 -44 -90 -44 H90 Q150 -44 150 0 Z" fill={F.m} {...K} /><path d="M30 -41 H90 Q147 -41 147 -3 H60 Z" fill={F.d3} />
      <rect x={-20} y={-512} width={40} height={470} fill={F.hell} {...K} /><rect x={4} y={-509} width={13} height={464} fill={F.h} />
      <g transform={`translate(0 -500) rotate(${a})`}><rect x={-L - 14} y={-15} width={2 * L + 28} height={30} rx={15} fill={F.h} {...K} /><rect x={-L} y={-9} width={2 * L} height={8} rx={4} fill={F.mint} /></g>
      {schale(-1, links)}{schale(1, rechts)}
      <circle cx={0} cy={-500} r={34} fill={F.amber} {...K} /><circle cx={-8} cy={-508} r={9} fill={F.amberH} />
    </g>
  );
};

// Schlafendes Bündel mit Zipfelmütze
export const Schlaefer: React.FC<{t: number}> = ({t}) => {
  const at = Math.sin(t * 2.2);
  return (
    <g transform={`scale(${1 + at * 0.012} ${1 - at * 0.02})`}>
      <rect x={-250} y={-150} width={500} height={150} rx={18} fill={F.h} {...K} /><rect x={-246} y={-58} width={492} height={54} rx={14} fill={F.m} />
      <path d="M-226 -118 H226 M-230 -94 H216 M-226 -30 H230" stroke={F.mint} strokeWidth={5} opacity={0.75} />
      <rect x={-96} y={-150} width={192} height={150} fill={F.hell} {...K} /><rect x={-92} y={-44} width={184} height={40} fill="#BFE5D2" />
      <path d="M-58 -84 q18 16 36 0 M22 -84 q18 16 36 0" stroke={F.k} strokeWidth={8} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={-50} rx={14} ry={10 + at * 4} fill={F.d1} />
      <ellipse cx={-66} cy={-60} rx={15} ry={9} fill="#F7B79A" opacity={0.8} /><ellipse cx={66} cy={-60} rx={15} ry={9} fill="#F7B79A" opacity={0.8} />
      <path d="M-100 -146 Q-80 -262 60 -262 Q170 -262 190 -190 Q130 -226 100 -146 Z" fill="#7C6BD6" {...K} /><path d="M20 -258 Q170 -262 188 -192 Q130 -226 100 -150 H50 Q70 -220 20 -258 Z" fill="#5D4DB4" />
      <rect x={-112} y={-166} width={224} height={30} rx={15} fill={F.hell} {...K} /><circle cx={194} cy={-182} r={24} fill={F.hell} {...K} />
    </g>
  );
};

// Laufendes Bündel mit Beinen (für „Dein Geld arbeitet“)
export const Laeufer: React.FC<{t: number}> = ({t}) => {
  const p = t * 14, b = (v: number) => Math.sin(p + v);
  return (
    <g>
      {[0, Math.PI].map((v, i) => { const s = b(v), c = Math.cos(p + v); return <path key={i} d={`M${i ? 34 : -34} -74 Q${(i ? 34 : -34) + s * 34} -40 ${(i ? 34 : -34) + s * 62} ${-8 - Math.max(0, c) * 34} h26`} stroke={F.k} strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" />; })}
      <g transform={`translate(0 ${-70 - Math.abs(Math.sin(p)) * 12}) rotate(5)`}>
        <rect x={-150} y={-110} width={300} height={110} rx={15} fill={F.h} {...K} /><rect x={-146} y={-42} width={292} height={38} rx={11} fill={F.m} />
        <path d="M-132 -86 H132 M-134 -68 H126" stroke={F.mint} strokeWidth={4} opacity={0.75} />
        <rect x={-60} y={-110} width={132} height={110} fill={F.hell} {...K} />
        <circle cx={-12} cy={-70} r={9} fill={F.k} /><circle cx={36} cy={-70} r={9} fill={F.k} /><circle cx={-9} cy={-73} r={3} fill="white" /><circle cx={39} cy={-73} r={3} fill="white" />
        <path d="M-14 -40 q26 22 50 0" stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d="M-70 -108 Q-64 -164 8 -168 Q76 -164 84 -108 Z" fill={F.amber} {...K} /><path d="M30 -166 Q76 -160 81 -111 H50 Q52 -146 30 -166 Z" fill="#D99A35" /><rect x={-84} y={-118} width={180} height={18} rx={9} fill={F.amber} {...K} strokeWidth={5} />
      </g>
    </g>
  );
};

export const Schluessel: React.FC = () => (
  <g><circle r={34} fill="none" stroke={F.k} strokeWidth={30} /><circle r={34} fill="none" stroke={F.amber} strokeWidth={17} /><path d="M34 0 H138 M106 0 V30 M132 0 V36" stroke={F.k} strokeWidth={28} strokeLinecap="round" /><path d="M34 0 H138 M106 0 V30 M132 0 V36" stroke={F.amber} strokeWidth={15} strokeLinecap="round" /></g>
);
