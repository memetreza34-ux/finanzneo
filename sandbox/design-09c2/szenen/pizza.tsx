import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {Arm, Bild, c01, feder, Form, Fuss, K, lauf, mix, Neon, NEON, rr, Txt, WEISS} from '../v2';

// N3 Unternehmen: Vogelperspektive auf den Tisch. Stückgröße = Anteil am Preis (Beispielrechnung, 20 € inkl. 7 % Mehrwertsteuer).
const CX = 540, CY = 760, R = 322;
type Teil = {n: string; e: number; von: number; bis: number; f: string; s: string; haut: string; hautS: string; aus: [number, number]; b: number};
const T: Teil[] = (() => {
  const roh: [string, number, string, string, string, string, [number, number], number][] = [
    ['Personal', 7, '#4C8FD6', '#2A5F9E', '#8F5C3C', '#653C25', [-140, 1010], 104],
    ['Mehrwertsteuer', 1.3, '#4A4F63', '#2C3040', '#F6D3B3', '#D9A17A', [190, -140], 84],
    ['Zutaten', 6, '#E8604F', '#A83431', '#F0BE96', '#D08F66', [1180, -60], 104],
    ['Miete, Strom', 4.4, '#7A5BB0', '#513A80', '#C98E62', '#9A6240', [1230, 1180], 104],
    ['bleibt', 1.3, NEON, '#17B868', '', '', [0, 0], 0]];
  let a = 180 + (1.3 / 20) * 180;
  return roh.map(([n, e, f, s, haut, hautS, aus, b]) => { const von = a; a += (e / 20) * 360; return {n, e, von, bis: a, f, s, haut, hautS, aus, b}; });
})();
const pol = (g: number, r: number): [number, number] => [Math.sin((g * Math.PI) / 180) * r, -Math.cos((g * Math.PI) / 180) * r];
const sektor = (v: number, b: number, r: number) => { const [x0, y0] = pol(v, r), [x1, y1] = pol(b, r); return `M0 0 L${x0} ${y0} A${r} ${r} 0 ${b - v > 180 ? 1 : 0} 1 ${x1} ${y1}Z`; };
const euro = (n: number) => n.toFixed(2).replace('.', ',') + ' €';
const Belag: React.FC = React.memo(() => (
  <g>
    <circle r={R} fill="#E0A05A" /><circle r={R - 10} fill="#C97F3B" opacity={0.6} /><circle r={R - 34} fill="#D6452F" /><circle r={R - 44} fill="#FFD36F" />
    {new Array(46).fill(0).map((_, i) => { const [x, y] = pol(i * 137.5, Math.sqrt((i + 0.5) / 46) * (R - 62)); return <ellipse key={i} cx={x} cy={y} rx={20 + random(`kx${i}`) * 26} ry={14 + random(`ky${i}`) * 18} fill={i % 3 ? '#FFE7A3' : '#F2B04A'} opacity={0.75} transform={`rotate(${random(`kr${i}`) * 180} ${x} ${y})`} />; })}
    {new Array(17).fill(0).map((_, i) => { const [x, y] = pol(i * 137.5 + 24, Math.sqrt((i + 0.9) / 17) * (R - 78)); return <g key={i} transform={`translate(${x} ${y})`}><circle r={35} fill="#9C2A24" stroke={K} strokeWidth={5} /><circle cx={-3} cy={-3} r={28} fill="#D9483B" /><circle cx={-10} cy={6} r={5} fill="#F08A6E" /><circle cx={9} cy={-9} r={4} fill="#F08A6E" /><circle cx={6} cy={10} r={3.6} fill="#F08A6E" /><path d="M-22 -10 Q-16 -24 -2 -24" stroke="#FFB49C" strokeWidth={5} fill="none" strokeLinecap="round" /></g>; })}
    {new Array(11).fill(0).map((_, i) => { const [x, y] = pol(i * 137.5 + 86, Math.sqrt((i + 0.5) / 11) * (R - 88)); return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 71})`}><path d="M-32 0 Q0 -24 32 0 Q0 24 -32 0Z" fill="#4FAF5C" stroke={K} strokeWidth={5} /><path d="M-24 0 H22 M-6 0 l8 -9 M4 0 l8 8" stroke="#2C7A3C" strokeWidth={4} /></g>; })}
    <circle r={R - 5} fill="none" stroke="#F3C584" strokeWidth={9} strokeDasharray="60 34" opacity={0.7} />
  </g>
));
/** schnitt 0–1 Neon-Schnitte, zug[i] 0–1 Stück i wird weggezogen, rest = Betrag auf dem Bon */
export const Tisch: React.FC<{t: number; schnitt: number; zug: number[]; rest: number; kam?: string; puls?: number; wort?: React.ReactNode}> = ({t, schnitt, zug, rest, kam, puls = 0, wort}) => (
  <Bild grund="#7A4422">
    <defs>
      <radialGradient id="p-l" cx="0.42" cy="0.36" r="0.8"><stop offset="0" stopColor="#FFE2A8" stopOpacity={0.55} /><stop offset="0.5" stopColor="#FFB45E" stopOpacity={0.1} /><stop offset="1" stopColor="#1A0A06" stopOpacity={0.72} /></radialGradient>
      {T.map((s, i) => <clipPath key={i} id={`p-s${i}`}><path d={sektor(s.von, s.bis, R + 6)} /></clipPath>)}
      <pattern id="p-k" width={76} height={76} patternUnits="userSpaceOnUse"><rect width={76} height={76} fill="#F7F1E3" /><rect width={38} height={76} fill="#D94F45" opacity={0.55} /><rect width={76} height={38} fill="#D94F45" opacity={0.55} /></pattern>
    </defs>
    <g transform={kam}>
      {/* Holztisch */}
      {new Array(7).fill(0).map((_, i) => <g key={i}><rect x={-60 + i * 176} y={-80} width={176} height={2100} fill={['#A5683B', '#96572F', '#B0713F'][i % 3]} stroke="#5A2F16" strokeWidth={7} />{[0, 1, 2, 3].map((j) => <path key={j} d={`M${-20 + i * 176 + j * 34} ${random(`hm${i}${j}`) * 900 - 60} q${12 - j * 7} 220 0 ${360 + random(`hl${i}${j}`) * 500}`} stroke="#74401F" strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />)}</g>)}
      <g transform="translate(560 800) rotate(-11)"><path d={rr(-500, -480, 1000, 960, 10)} fill="#2A1208" opacity={0.35} transform="translate(16 20)" /><path d={rr(-500, -480, 1000, 960, 10)} fill="url(#p-k)" stroke={K} strokeWidth={7} /></g>
      <rect x={-80} y={-80} width={1240} height={2100} fill="url(#p-l)" />
      {/* Teller */}
      <circle cx={CX + 16} cy={CY + 22} r={R + 62} fill="#1A0A06" opacity={0.42} /><circle cx={CX} cy={CY} r={R + 58} fill="#F4FBFF" stroke={K} strokeWidth={9} /><circle cx={CX} cy={CY} r={R + 26} fill="#D5E1E6" /><circle cx={CX} cy={CY} r={R + 14} fill="#EAF2F5" />
      <path d={`M${CX - 338} ${CY - 116} A358 358 0 0 1 ${CX - 116} ${CY - 338}`} stroke="white" strokeWidth={13} fill="none" strokeLinecap="round" />
      {/* Stücke */}
      <g transform={`translate(${CX} ${CY})`}>
        {T.map((s, i) => { const z = Math.max(0, zug[i]), m = (s.von + s.bis) / 2, [dx, dy] = pol(m, z * (i === 4 ? 46 : 104)); return (
          <g key={s.n} transform={`translate(${dx} ${dy})`}>
            {z > 0.02 && <path d={sektor(s.von, s.bis, R)} fill="#1A0A06" opacity={0.3 * c01(z * 3)} transform={`translate(${12 * z} ${18 * z})`} />}
            <g clipPath={`url(#p-s${i})`}><Belag /></g>
            <path d={z > 0.02 || schnitt > 0.98 ? sektor(s.von, s.bis, R) : ''} fill="none" stroke={K} strokeWidth={8} strokeLinejoin="round" />
            {i === 4 && zug[4] > 0.4 && <Neon d={sektor(s.von, s.bis, R + 8)} w={9 + puls * 4} o={c01(zug[4] * 2 - 0.8)} />}
          </g>); })}
        {schnitt < 0.98 && <circle r={R} fill="none" stroke={K} strokeWidth={9} />}
        {schnitt > 0 && T.map((s, i) => { const q = c01(schnitt * 5 - i), [x, y] = pol(s.von, (R + 26) * q); return q > 0 && zug[i] < 0.05 && zug[(i + 4) % 5] < 0.05 && <Neon key={i} d={`M0 0 L${x} ${y}`} w={8} />; })}
      </g>
      {/* Hände ziehen die Stücke weg, Fähnchen nennen Name und Betrag */}
      {T.slice(0, 4).map((s, i) => { const m = (s.von + s.bis) / 2, z = zug[i], an = c01(z * 3 + 0.0), [px, py] = pol(m, R - 40 + z * 104); if (z <= -0.99) return null; const nah = c01(z + 1), hx = CX + mix(s.aus[0] - CX, px, nah), hy = CY + mix(s.aus[1] - CY, py, nah), ex = mix(s.aus[0], hx, 0.55) + (i % 2 ? 22 : -22), ey = mix(s.aus[1], hy, 0.55) + 26; return <g key={s.n} opacity={an >= 0 ? 1 : 1}><Arm a={s.aus} e={[ex, ey]} h={[hx, hy]} b={s.b} f={s.f} s={s.s} bund={WEISS} griff="kralle" haut={s.haut} hautS={s.hautS} gr={s.b / 86} /></g>; })}
      {T.map((s, i) => { const m = (s.von + s.bis) / 2, z = i === 4 ? c01(zug[4] * 1.4 - 0.4) : c01(zug[i] * 1.8 - 0.5); if (z <= 0) return null; const r0 = i === 1 ? 150 : i === 4 ? 214 : i === 3 ? 150 : 128, [x, y] = pol(m, r0 + (i === 4 ? 46 : 104) * zug[i]), w = i === 4 ? 210 : Math.max(180, s.n.length * 21 + 44), yy = i === 4 ? 26 : 0; return (
        <g key={s.n} transform={`translate(${CX + x - (i === 1 ? 34 : 0)} ${CY + y + yy}) rotate(${[-4, 3, 4, -3, 0][i] + Math.sin(t * 3 + i) * 0.8}) scale(${z})`}>
          <Form d={rr(-w / 2, -62, w, 118, 16)} f={i === 4 ? NEON : '#FFFDF2'} s={i === 4 ? '#17B868' : '#D8D2B4'} w={7} />
          <Txt x={0} y={-18} g={33} f={K} w={800} ls="-0.02em">{s.n}</Txt><Txt x={0} y={38} g={55} f={K} ls="-0.05em">{euro(s.e)}</Txt>
        </g>); })}
      {/* Kassenbon */}
      <g transform="translate(800 190) rotate(4)"><path d="M-216 -92 H216 V104 l-24 -16 l-24 16 l-24 -16 l-24 16 l-24 -16 l-24 16 l-24 -16 l-24 16 l-24 -16 l-24 16 l-24 -16 l-24 16 l-24 -16 l-24 16 l-24 -16 l-24 16 l-24 -16 l-24 16Z" fill="#1A0A06" opacity={0.35} transform="translate(12 14)" /><path d="M-216 -92 H216 V104 l-24 -16 l-24 16 l-24 -16 l-24 16 l-24 -16 l-24 16 l-24 -16 l-24 16 l-24 -16 l-24 16 l-24 -16 l-24 16 l-24 -16 l-24 16 l-24 -16 l-24 16 l-24 -16 l-24 16Z" fill="#FFFDF2" stroke={K} strokeWidth={7} strokeLinejoin="round" />
        <Txt x={-186} y={-36} g={36} f="#5C6B64" a="start" w={800}>{rest > 19.99 ? '1 × Pizza' : 'bleibt übrig'}</Txt><Txt x={188} y={58} g={98} f={rest < 1.4 ? '#0E8F55' : K} a="end" ls="-0.05em">{euro(rest)}</Txt></g>
      {/* Glas und Besteck von oben */}
      <g transform="translate(150 1290)"><circle r={92} cx={8} cy={12} fill="#1A0A06" opacity={0.35} /><circle r={90} fill="#CDE8EC" stroke={K} strokeWidth={8} /><circle r={70} fill="#8E2B45" stroke={K} strokeWidth={5} /><path d="M-46 -20 Q-34 -50 0 -54" stroke="#E58CA0" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
    </g>
    <Fuss wort={wort ?? <>Es bleiben <tspan fill={NEON}>1,30 Euro.</tspan></>} quelle="Beispielrechnung, gerundet · 7 % Mehrwertsteuer auf Speisen seit 1.1.2026" grund="24,10,5" />
  </Bild>
);
export const Pizza: React.FC = () => <Tisch t={1} schnitt={1} zug={[1, 1, 1, 1, 1]} rest={1.3} />;
export const PizzaClip: React.FC = () => {
  const t = useCurrentFrame() / 30, ab = [1.45, 1.85, 2.2, 2.6];
  // −1…0 Hand kommt, 0…1 Hand zieht
  const zug = ab.map((a) => (t < a + 0.32 ? lauf(t, a - 0.12, a + 0.3, -1, 0) : feder(t, a + 0.32, 9, 8)));
  const e = [7, 1.3, 6, 4.4], rest = 20 - e.reduce((s, x, i) => s + x * lauf(t, ab[i] + 0.36, ab[i] + 0.66), 0), z5 = feder(t, 3.35, 9, 7);
  const f = 1 + lauf(t, 3.3, 4.6) * 0.07;
  const wort = t < 1.4 ? 'Eine Pizza, 20 Euro.' : t < 1.85 ? 'Personal,' : t < 2.25 ? 'Mehrwertsteuer,' : t < 2.65 ? 'Zutaten,' : t < 3.3 ? 'Miete und Strom.' : undefined;
  return <Tisch wort={wort} t={t} schnitt={lauf(t, 0.45, 1.35, 0, 1, (x) => x)} zug={[...zug, z5]} rest={rest} puls={t > 3.6 ? 0.5 + 0.5 * Math.sin((t - 3.6) * 6) : 0} kam={`translate(${540 * (1 - f)} ${960 * (1 - f)}) scale(${f})`} />;
};
