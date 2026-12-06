import React from 'react';
import {interpolateColors, random} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {F} from '../reel-03_girokonto-zinsen/Zeichnungen';
import {R} from '../reel-04_tanken-12-uhr/Zeichnungen';

// Neue Motive für „Minus 50 %? Wovon eigentlich?“ (29.11.2026).
// Selbst gezeichnetes SVG, Nullpunkt = Mitte unten, Kontur F.k mit 6 px, zwei Schattentöne, ein Glanzstrich.

const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const misch = (k: number, a: string, b: string) => interpolateColors(c01(k), [0, 1], [a, b]);
export const G = {h: '#AFC0B8', m: '#82958C', d: '#566861', hell: '#E2ECE7'}; // Elefanten-Grau
const UVP = {h: '#C9D3CF', m: '#9AA8A2', d: '#6B7A74'};

// ─── Augen mit Stimmung: laune −1 traurig … 1 froh, blick −1…1, zwinker 0–1 (rechtes Auge) ────────────────────
const Augen: React.FC<{t: number; x: number; y: number; laune: number; blick?: number; abstand?: number; zwinker?: number; mund?: number}> = ({t, x, y, laune, blick = 0, abstand = 40, zwinker = 0, mund = 70}) => {
  const zu = (t + x * 0.013) % 3.3 < 0.12;
  return (
    <g transform={`translate(${x} ${y})`}>
      {[-1, 1].map((r) => (
        <g key={r} transform={`translate(${r * abstand} 0)`}>
          {zu || (r > 0 && zwinker > 0.5) ? <path d="M-17 2 q17 12 34 0" stroke={F.k} strokeWidth={8} fill="none" strokeLinecap="round" /> : <g><circle r={21} fill="white" stroke={F.k} strokeWidth={5} /><circle cx={blick * 8} cy={3 - laune * 2} r={10} fill={F.k} /><circle cx={blick * 8 + 4} cy={-2} r={4} fill="white" /></g>}
          {laune < -0.1 && <path d={`M${-18 * r} ${-30 + laune * 6} L${18 * r} -36`} stroke={F.k} strokeWidth={7} strokeLinecap="round" />}
        </g>
      ))}
      <path d={`M-26 ${mund - laune * 6} Q0 ${mund + laune * 24} 26 ${mund - laune * 6}`} stroke={F.k} strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>
  );
};

// ─── Preisschild mit Gesicht und Beinen (520 × 470). Held des Shorts ─────────────────────────────────────────
// alt = kleiner Preis oben (strich 0–1 streicht ihn rot durch), neu = großer Preis, rabatt = runder Aufkleber (rabattK 0–1),
// blase 0–1 = aufgeblasen, uvp = graues Herstellerschild, klein = Zusatzzeile unten (kleinK 0–1), geh = Beine laufen
export const Etikett: React.FC<{t: number; alt?: string; neu?: string; strich?: number; laune?: number; blick?: number; blase?: number; rabatt?: string; rabattK?: number; uvp?: boolean; klein?: string; kleinK?: number; geh?: number; zwinker?: number; rot?: number}> = ({t, alt = '', neu = '', strich = 0, laune = 0.6, blick = 0, blase = 0, rabatt = '−50 %', rabattK = 0, uvp, klein = '', kleinK = 0, geh = 0, zwinker = 0, rot = 0}) => {
  const farbe = uvp ? UVP : {h: F.amberH, m: F.amber, d: F.br3};
  const h = misch(rot, farbe.h, R.h), m = misch(rot, farbe.m, R.m);
  const wack = Math.sin(t * 9) * 6 * blase, sx = 1 + 0.2 * blase + wack * 0.004, sy = 1 + 0.26 * blase - wack * 0.004;
  const schritt = (r: number) => Math.sin(t * 9 + (r > 0 ? Math.PI : 0)) * 22 * geh;
  return (
    <g>
      {/* Beine */}
      {[-1, 1].map((r) => (
        <g key={r} transform={`translate(${r * 80} 0)`}>
          <path d={`M0 -130 L${schritt(r) * 0.5} -60 L${schritt(r)} -16`} stroke={F.k} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M0 -130 L${schritt(r) * 0.5} -60 L${schritt(r)} -16`} stroke={farbe.d} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx={schritt(r) + r * 14} cy={-12} rx={40} ry={18} fill={F.d2} {...K} />
        </g>
      ))}
      <g transform={`translate(0 -280) scale(${sx} ${sy}) translate(0 280)`}>
        {/* Faden */}
        <path d={`M-178 -282 Q-250 -380 -230 -${470 + Math.sin(t * 2) * 8}`} stroke={F.hell} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M-250 -282 L-172 -430 H228 Q252 -430 252 -406 V-154 Q252 -130 228 -130 H-172 Z" fill={h} {...K} />
        <path d="M200 -427 H228 Q249 -427 249 -406 V-154 Q249 -133 228 -133 H186 Q214 -280 200 -427 Z" fill={m} />
        <path d="M-150 -404 H120" stroke="white" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
        <circle cx={-176} cy={-282} r={22} fill={F.k} />
        <circle cx={-176} cy={-282} r={12} fill={F.d1} />
        <Augen t={t} x={-60} y={-320} laune={laune} blick={blick} zwinker={zwinker} />
        {blase > 0.3 && [-1, 1].map((r) => <ellipse key={r} cx={-60 + r * 62} cy={-270} rx={18} ry={10} fill={R.h} opacity={(blase - 0.3) * 0.9} />)}
        {/* Preise */}
        {alt && <g><text x={104} y={-338} textAnchor="middle" fontFamily={FONT.body} fontWeight={800} fontSize={54} fill={uvp ? '#46534E' : '#6B4A2A'}>{alt}</text>
          {strich > 0.01 && <path d={`M28 -354 L${28 + 156 * c01(strich)} ${-352 - 14 * c01(strich)}`} stroke={FARBE_ROT} strokeWidth={9} strokeLinecap="round" />}</g>}
        {neu && <text x={120} y={-188} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={neu.length > 4 ? 92 : 112} letterSpacing="-0.04em" fill={F.k}>{neu}</text>}
        {kleinK > 0.01 && <g opacity={kleinK} transform={`translate(30 ${-104 + (1 - kleinK) * 20})`}>
          <rect x={-240} y={-30} width={480} height={60} rx={12} fill={F.hell} {...K} strokeWidth={5} />
          <text y={14} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={38} fill={F.k}>{klein}</text>
        </g>}
      </g>
      {rabattK > 0.01 && (
        <g transform={`translate(262 -486) rotate(${-14 + (1 - rabattK) * 40}) scale(${rabattK})`}>
          <path d={new Array(24).fill(0).map((_, i) => `${i ? 'L' : 'M'}${Math.cos((i / 24) * Math.PI * 2) * (i % 2 ? 84 : 98)} ${Math.sin((i / 24) * Math.PI * 2) * (i % 2 ? 84 : 98)}`).join('') + 'Z'} fill={R.m} {...K} />
          <circle r={70} fill="none" stroke={R.h} strokeWidth={4} />
          <text y={17} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={rabatt.length > 5 ? 44 : 50} letterSpacing="-0.04em" fill="white">{rabatt}</text>
        </g>
      )}
    </g>
  );
};
const FARBE_ROT = '#FF4D5E';

// ─── Luftpumpe (220 × 520). druck 0–1 = Griff unten, schlauch = Länge nach rechts ─────────────────────────────
export const Pumpe: React.FC<{druck: number; schlauch?: number}> = ({druck, schlauch = 220}) => {
  const gy = -500 + druck * 150;
  return (
    <g>
      <path d={`M40 -24 C 120 -24 ${schlauch - 60} -10 ${schlauch} -40`} stroke={F.k} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d={`M40 -24 C 120 -24 ${schlauch - 60} -10 ${schlauch} -40`} stroke={F.d3} strokeWidth={11} fill="none" strokeLinecap="round" />
      <rect x={-110} y={-30} width={220} height={30} rx={10} fill={F.d2} {...K} />
      <rect x={-8} y={gy} width={16} height={-gy - 380} fill={F.hell} {...K} strokeWidth={4} />
      <rect x={-100} y={gy - 34} width={200} height={40} rx={18} fill={R.m} {...K} />
      <path d="M-80 -24 L-80 0" stroke={F.k} strokeWidth={0} />
      <rect x={-48} y={-400} width={96} height={372} rx={16} fill={R.h} {...K} />
      <path d="M22 -396 H34 Q44 -396 44 -384 V-40 Q44 -30 34 -30 H18 Q30 -200 22 -396 Z" fill={R.m} />
      <path d="M-28 -370 V-120" stroke="white" strokeWidth={9} strokeLinecap="round" opacity={0.55} />
      <circle cx={0} cy={-210} r={30} fill={F.hell} {...K} strokeWidth={5} />
      <path d={`M0 -210 L${Math.cos(-2.4 + druck * 2) * 22} ${-210 + Math.sin(-2.4 + druck * 2) * 22}`} stroke={R.d} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

// ─── Elefant, der nichts vergisst (640 × 480). ruessel 0–1 hebt, ohr = Wackeln, denk = Text in der Gedankenblase (denkK 0–1) ─
export const Elefant: React.FC<{t: number; laune?: number; ruessel?: number; denk?: string; denkK?: number; geh?: number}> = ({t, laune = 0.6, ruessel = 0, denk = '', denkK = 0, geh = 0}) => {
  const ohr = Math.sin(t * 3) * 6, atem = Math.sin(t * 2.2) * 4;
  const bein = (x: number, i: number) => { const sw = Math.sin(t * 7 + i * Math.PI) * 14 * geh; return <g key={x}><path d={`M${x} -170 L${x + sw} -14`} stroke={F.k} strokeWidth={80} strokeLinecap="round" /><path d={`M${x} -170 L${x + sw} -14`} stroke={i % 2 ? G.m : G.h} strokeWidth={66} strokeLinecap="round" /><path d={`M${x + sw - 26} -8 h52`} stroke={G.hell} strokeWidth={8} strokeLinecap="round" /></g>; };
  const re = {x: 300 + ruessel * 90, y: -70 - ruessel * 330};
  const zu = t % 3.6 < 0.13;
  return (
    <g transform={`translate(-30 ${-Math.max(0, atem)})`}>
      {[-210, 60].map((x, i) => bein(x, i * 2 + 1))}
      <path d="M-280 -270 Q-330 -230 -320 -170" stroke={F.k} strokeWidth={12} fill="none" strokeLinecap="round" />
      <ellipse cx={-50} cy={-270} rx={250} ry={175} fill={G.h} {...K} />
      <path d="M-260 -230 Q-50 -60 180 -220 Q170 -120 -50 -96 Q-230 -110 -260 -230 Z" fill={G.m} />
      <path d="M-220 -380 Q-120 -440 20 -430" stroke={G.hell} strokeWidth={12} fill="none" strokeLinecap="round" />
      {[-160, 110].map((x, i) => bein(x, i * 2))}
      {/* Rüssel */}
      <path d={`M270 -330 C 330 -260 ${re.x - 40} ${re.y + 120} ${re.x} ${re.y}`} stroke={F.k} strokeWidth={70} fill="none" strokeLinecap="round" />
      <path d={`M270 -330 C 330 -260 ${re.x - 40} ${re.y + 120} ${re.x} ${re.y}`} stroke={G.h} strokeWidth={56} fill="none" strokeLinecap="round" />
      {[0.3, 0.5, 0.7].map((k) => { const x = 270 + (re.x - 270) * k + 20 * Math.sin(k * 3), y = -330 + (re.y + 330) * k; return <path key={k} d={`M${x - 18} ${y} h30`} stroke={G.d} strokeWidth={5} strokeLinecap="round" />; })}
      <circle cx={210} cy={-350} r={128} fill={G.h} {...K} />
      <path d="M300 -420 Q340 -330 290 -260 Q320 -340 300 -420 Z" fill={G.m} />
      <path d="M250 -280 Q300 -250 320 -290" stroke={G.hell} strokeWidth={18} fill="none" strokeLinecap="round" />
      <path d="M250 -280 Q300 -250 320 -290" stroke={F.k} strokeWidth={4} fill="none" />
      {/* Ohr */}
      <g transform={`rotate(${ohr} 130 -360)`}>
        <path d="M150 -440 Q20 -470 10 -350 Q0 -230 130 -250 Q170 -300 150 -440 Z" fill={G.m} {...K} />
        <path d="M130 -410 Q50 -420 44 -350 Q40 -280 116 -282" fill="none" stroke={G.d} strokeWidth={10} strokeLinecap="round" />
      </g>
      {/* Auge */}
      <g transform="translate(250 -385)">
        {zu ? <path d="M-18 2 q18 12 36 0" stroke={F.k} strokeWidth={8} fill="none" strokeLinecap="round" /> : <g><circle r={22} fill="white" stroke={F.k} strokeWidth={5} /><circle cx={6} cy={3 - laune * 2} r={11} fill={F.k} /><circle cx={10} cy={-2} r={4} fill="white" /></g>}
        <path d={`M-22 ${-36 - laune * 6} Q0 ${-46 - laune * 4} 24 -38`} stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" />
      </g>
      <path d={`M232 -300 Q256 ${-300 + laune * 18} 278 -306`} stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" />
      {/* Gedankenblase */}
      {denkK > 0.01 && <g opacity={c01(denkK * 2)}>
        {[[150, -500, 14], [100, -545, 20]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * c01(denkK * 2 - i * 0.3)} fill={F.hell} {...K} strokeWidth={4} />)}
        <g transform={`translate(-60 -610) scale(${c01(denkK)})`}>
          <path d="M-140 -10 Q-170 -80 -100 -96 Q-80 -150 -10 -132 Q50 -170 100 -120 Q170 -120 160 -50 Q190 10 130 40 Q110 90 40 70 Q-20 100 -70 66 Q-150 70 -140 -10 Z" fill={F.hell} {...K} />
          <text y={22} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={78} letterSpacing="-0.04em" fill={F.m}>{denk}</text>
        </g>
      </g>}
    </g>
  );
};

// ─── Gerichtshof mit Hammer (640 × 560). schlag 0–1 = Hammer saust auf den Block ─────────────────────────────
export const Gericht: React.FC<{schlag: number; t: number}> = ({schlag, t}) => {
  const w = -60 + schlag * 70;
  return (
    <g>
      <path d="M-300 -40 H300 V0 H-300 Z" fill={F.d2} {...K} />
      <path d="M-270 -80 H270 V-40 H-270 Z" fill={F.d3} {...K} />
      {[-200, -70, 60, 190].map((x) => <g key={x}><rect x={x - 26} y={-390} width={52} height={310} fill={F.mint} {...K} /><path d={`M${x + 10} -386 V-84`} stroke={F.h} strokeWidth={10} /><path d={`M${x - 12} -380 V-100`} stroke="white" strokeWidth={6} opacity={0.6} /></g>)}
      <path d="M-280 -390 H280 V-430 H-280 Z" fill={F.hell} {...K} />
      <path d="M-300 -430 L0 -560 L300 -430 Z" fill={F.hell} {...K} />
      <path d="M-230 -440 L0 -540 L230 -440 Z" fill={F.mint} opacity={0.6} />
      <text y={-452} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={44} letterSpacing="0.06em" fill={F.d2}>EuGH</text>
      {/* Hammer auf Block */}
      <g transform="translate(-380 0)">
        <rect x={-70} y={-50} width={140} height={50} rx={10} fill={F.br2} {...K} />
        <path d="M-60 -38 H40" stroke={F.br4} strokeWidth={8} strokeLinecap="round" />
        <g transform={`translate(80 -200) rotate(${w})`}>
          <rect x={-150} y={-10} width={160} height={22} rx={8} fill={F.br3} {...K} />
          <rect x={-210} y={-50} width={78} height={104} rx={14} fill={F.br2} {...K} />
          <path d="M-196 -36 V36" stroke={F.br4} strokeWidth={8} strokeLinecap="round" />
        </g>
        {schlag > 0.95 && [0, 1, 2].map((i) => <path key={i} d={`M${-20 + i * 40} ${-70 - (t * 3 % 1) * 10} l${(i - 1) * 16} -30`} stroke={F.amber} strokeWidth={7} strokeLinecap="round" />)}
      </g>
    </g>
  );
};

// ─── Lupe (300 × 480). glanz 0–1 wandert über das Glas ───────────────────────────────────────────────────────
export const Lupe: React.FC<{glanz?: number}> = ({glanz = 0}) => (
  <g>
    <path d="M60 -150 L150 -20" stroke={F.k} strokeWidth={56} strokeLinecap="round" />
    <path d="M60 -150 L150 -20" stroke={F.br2} strokeWidth={42} strokeLinecap="round" />
    <path d="M86 -100 L136 -30" stroke={F.br4} strokeWidth={8} strokeLinecap="round" />
    <circle cx={-20} cy={-300} r={150} fill={F.mint} opacity={0.14} />
    <circle cx={-20} cy={-300} r={150} fill="none" stroke={F.k} strokeWidth={40} />
    <circle cx={-20} cy={-300} r={150} fill="none" stroke={F.d3} strokeWidth={26} />
    <path d={`M${-110 + glanz * 60} -380 Q${-80 + glanz * 60} -420 ${-40 + glanz * 60} -425`} stroke="white" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);

// ─── Hintergrund: Ladenregale mit Rabatt-Wimpeln (Nullpunkt Boden links) ─────────────────────────────────────
export const Regalwand: React.FC<{t: number; breite?: number; licht?: number}> = ({t, breite = 5600, licht = 0.7}) => {
  const n = Math.ceil(breite / 320);
  return (
    <g>
      {new Array(n).fill(0).map((_, i) => {
        const x = i * 320, hoch = 520 + random(`rh${i}`) * 140;
        return (
          <g key={i} transform={`translate(${x} 0)`}>
            <rect x={0} y={-hoch} width={300} height={hoch} fill="#0A2117" />
            <rect x={0} y={-hoch} width={12} height={hoch} fill="#0F2E20" /><rect x={288} y={-hoch} width={12} height={hoch} fill="#0F2E20" />
            {[0.24, 0.5, 0.76].map((k, j) => {
              const y = -hoch * k;
              return (
                <g key={j}>
                  <rect x={0} y={y} width={300} height={12} fill="#123826" />
                  {new Array(4).fill(0).map((_, b) => { const bw = 40 + random(`bw${i}${j}${b}`) * 30, bh = 50 + random(`bh${i}${j}${b}`) * 60; return <rect key={b} x={18 + b * 68} y={y - bh} width={bw} height={bh} rx={4} fill={random(`bf${i}${j}${b}`) > 0.7 ? '#173F2D' : '#0E2C1F'} />; })}
                </g>
              );
            })}
            {i % 2 === 0 && <g transform={`translate(150 ${-hoch - 70}) rotate(${Math.sin(t * 1.6 + i) * 4})`}>
              <path d="M0 -60 V-20" stroke="#174A33" strokeWidth={4} />
              <path d="M-50 -20 H50 L0 50 Z" fill="#164431" opacity={0.9} />
              <text y={14} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill="#2A7A55" opacity={0.5 + licht * 0.5}>%</text>
            </g>}
            <circle cx={150} cy={-hoch - 150} r={6} fill={F.amberH} opacity={0.15 + 0.25 * licht * (0.6 + 0.4 * Math.sin(t * 3 + i * 2))} />
          </g>
        );
      })}
    </g>
  );
};

// ─── Mauszeiger (190 × 290, Spitze = Nullpunkt oben links bei 0/−290). klick 0–1 = Ring an der Spitze ──────────────
export const Mauszeiger: React.FC<{klick?: number}> = ({klick = 0}) => (
  <g transform={`scale(${1 - 0.08 * Math.sin(Math.min(1, klick) * Math.PI)})`}>
    {klick > 0.01 && klick < 1 && <circle cx={0} cy={-290} r={30 + klick * 70} fill="none" stroke={F.amber} strokeWidth={8 * (1 - klick)} />}
    <path d="M0 -290 L0 -40 L60 -96 L104 0 L150 -22 L106 -116 L186 -116 Z" fill={F.hell} {...K} strokeWidth={8} />
    <path d="M120 -112 L160 -26 L148 -20 L108 -110 Z" fill={F.mint} />
    <path d="M18 -246 V-90" stroke="white" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
  </g>
);
