import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Bild, c01, lauf, Neon, Txt} from '../../design-09c2/v2';
import {beuge, fuss, Gehend, KLEID, T} from '../lang';
import Z from '../zinsen.json';

// L2: Der Abstand zwischen zwei echten Zinsreihen ist ein Raum. Oben Kreditzins (Decke), unten Guthabenzins (Boden).
const N = Z.kredit.length, J = (i: number) => 2003 + (i + 0.5) / 12;
const an = (a: number[], jahr: number) => { const f = Math.min(N - 1, Math.max(0, (jahr - 2003) * 12 - 0.5)), i = Math.floor(f); return a[i] + ((a[i + 1] ?? a[i]) - a[i]) * (f - i); };
const de = (n: number, k = 2) => n.toFixed(k).replace('.', ',');
type Sicht = {x: (j: number) => number; y: (p: number) => number};
const Schnitt: React.FC<{v: Sicht; id: string; bis?: number; w?: number}> = ({v, id, bis = 1920, w = 9}) => {
  const L = (a: number[]) => a.map((p, i) => `${v.x(J(i)).toFixed(1)} ${v.y(p).toFixed(1)}`).join('L'), o = L(Z.kredit), u = L(Z.einlage), x1 = v.x(J(N - 1)), x0 = v.x(J(0));
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1F6B5A" /><stop offset="1" stopColor="#CFE8C4" /></linearGradient>
        <pattern id={`${id}s`} width={22} height={22} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V22" stroke="#1E4F47" strokeWidth={4} /></pattern>
      </defs>
      <rect width={1920} height={1080} fill={T.tief} /><rect width={1920} height={1080} fill={`url(#${id}s)`} opacity={0.5} />
      <path d={`M${x0} ${v.y(Z.einlage[0])}L${o}L${bis} ${v.y(Z.kredit[N - 1])}V${v.y(Z.einlage[N - 1])}L${x1} ${v.y(Z.einlage[N - 1])}L${u.split('L').reverse().join('L')}Z`} fill={`url(#${id})`} />
      <path d={`M${o}`} fill="none" stroke={T.k} strokeWidth={w * 2.2} strokeLinejoin="round" /><path d={`M${o}`} fill="none" stroke={T.licht} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
      <path d={`M${u}`} fill="none" stroke={T.k} strokeWidth={w * 2.2} strokeLinejoin="round" /><Neon d={`M${u}`} w={w * 0.9} />
    </g>
  );
};
const schatten = (x: number, y: number, b: number) => <ellipse cx={x} cy={y + 2} rx={b} ry={b * 0.13} fill={T.k} opacity={0.35} />;
export const Abstand: React.FC = () => {
  const v: Sicht = {x: (j) => 146 + (j - 2003) * 59, y: (p) => 900 - p * 128}, g = 0.84, xe = v.x(J(N - 1)), b21 = 2021.05, d = beuge(((an(Z.kredit, b21) - an(Z.einlage, b21)) * 128 - 14) / g);
  return (
    <Bild b={1920} h={1080} grund={T.tief}>
      <Schnitt v={v} id="l2" bis={xe} />
      <rect x={xe} y={0} width={1920 - xe} height={1080} fill={T.tief} /><rect x={0} y={0} width={v.x(J(0))} height={1080} fill={T.tief} />
      {[2003, 2008, 2013, 2018, 2023].map((j) => <Txt key={j} x={v.x(j + 0.04)} y={968} g={28} w={700} ls="0" f={T.leise}>{j}</Txt>)}
      {[1, 3, 5].map((p) => <g key={p}><Txt x={118} y={v.y(p) + 9} g={26} a="end" w={700} ls="0" f={T.leise}>{p} %</Txt></g>)}
      <Txt x={v.x(2004.2)} y={v.y(5.32) - 34} g={34} a="start" f={T.licht} w={800} ls="-0.02em">Kreditzins</Txt><Txt x={v.x(2004.2)} y={v.y(1.1) + 54} g={34} a="start" f={T.neon} w={800} ls="-0.02em">Guthabenzins</Txt>
      {schatten(v.x(b21), v.y(an(Z.einlage, b21)) - 6, 62)}<g transform={`translate(${v.x(b21)} ${v.y(an(Z.einlage, b21)) - 6}) scale(${g})`}><Gehend k={KLEID.mantel} d={d} phase={0.12} schritt={0.8} /></g>
      {schatten(v.x(2025.6), v.y(0.45) - 6, 54)}<g transform={`translate(${v.x(2025.6)} ${v.y(0.45) - 6}) scale(${g})`}><Gehend k={KLEID.mantel} phase={0.05} schritt={0.45} blick={1} /></g>
      <Txt x={v.x(2020.2)} y={v.y(2.55)} g={78} f={T.hell} ls="-0.05em">1,2</Txt><Txt x={v.x(2020.2)} y={v.y(2.55) + 40} g={28} f={T.leise} w={700} ls="0">Anfang 2021</Txt>
      <g><path d={`M${xe + 34} ${v.y(4.26)} H${xe + 66} M${xe + 50} ${v.y(4.26)} V${v.y(0.54)} M${xe + 34} ${v.y(0.54)} H${xe + 66}`} stroke={T.hell} strokeWidth={5} /></g>
      <Txt x={xe + 90} y={v.y(2.5) + 10} g={104} a="start" f={T.hell} ls="-0.06em">3,7</Txt><Txt x={xe + 94} y={v.y(2.5) + 58} g={28} a="start" f={T.leise} w={700} ls="0">Prozentpunkte</Txt>
      <Txt x={xe + 94} y={v.y(2.5) + 94} g={28} a="start" f={T.leise} w={700} ls="0">Oktober 2026</Txt>
      <Txt x={v.x(2010.1)} y={200} g={76} a="start" f={T.hell} ls="-0.045em">Von diesem Abstand</Txt><Txt x={v.x(2010.1)} y={286} g={76} a="start" f={T.hell} ls="-0.045em">lebt die Bank.</Txt>
      {fuss('Bundesbank, MFI-Zinsstatistik (SUD101, SUD131Z), Jan. 2003 bis Okt. 2026 · verschiedene Laufzeiten, der Abstand ist kein Gewinn')}
    </Bild>
  );
};
/** L2 in Bewegung, 5 s: mit den Daten durch den Raum gehen. 2020 muss man sich ducken, ab 2022 hebt sich die Decke. */
export const AbstandClip: React.FC = () => {
  const f = useCurrentFrame(), t = f / 30, py = 150, gr = 0.85, pj = 300, geh = c01((t - 0.1) / 4.0), e = 1 - Math.pow(1 - geh, 1.35), j = 2020.2 + e * (2026.34 - 2020.2), tempo = c01((1 - geh) * 6), z = lauf(t, 3.4, 4.7, 1, 0.94);
  const cam = j + 0.9 - lauf(t, 3.0, 4.6, 0, 0.75), v: Sicht = {x: (q) => 960 + (q - cam) * pj, y: (p) => 880 - p * py}, boden = v.y(an(Z.einlage, j)) - 7;
  const platz = Math.min(...[-0.12, 0, 0.12, 0.24].map((q) => an(Z.kredit, j + q))) - an(Z.einlage, j), d = beuge((platz * py - 20) / gr), jm = Math.min(J(N - 1), j + 0.44), ab = an(Z.kredit, jm) - an(Z.einlage, jm), mx = v.x(jm), my = v.y(an(Z.kredit, jm)), ende = lauf(t, 4.0, 4.5), px = v.x(j), xe = v.x(J(N - 1));
  return (
    <Bild b={1920} h={1080} grund={T.tief}>
      <g transform={`translate(${960 * (1 - z)} ${700 * (1 - z)}) scale(${z})`}>
        <g transform="translate(-200 0)"><rect y={-200} width={2400} height={1500} fill={T.tief} /></g>
        <Schnitt v={v} id="c1" w={12} bis={xe} />
        {[2020, 2021, 2022, 2023, 2024, 2025, 2026].map((q) => <g key={q}><path d={`M${v.x(q)} 906 v22`} stroke={T.leise} strokeWidth={4} /><Txt x={v.x(q)} y={968} g={34} w={700} ls="0" f={T.leise}>{q}</Txt></g>)}
        {schatten(px, boden, 78)}<g transform={`translate(${px} ${boden}) scale(${gr})`}><Gehend k={KLEID.mantel} d={d} phase={(e * 6.35 * pj) / 190} schritt={0.25 + 0.75 * tempo} blick={ende} /></g>
        {/* Maß läuft mit */}
        <path d={`M${mx - 16} ${my + 14} H${mx + 16} M${mx} ${my + 14} V${v.y(an(Z.einlage, jm)) - 12} M${mx - 16} ${v.y(an(Z.einlage, jm)) - 12} H${mx + 16}`} stroke={T.k} strokeWidth={6} opacity={0.8} />
        <Txt x={mx - 8} y={Math.min(my, v.y(an(Z.kredit, jm - 0.25)), v.y(an(Z.kredit, Math.min(J(N - 1), jm + 0.2)))) - 34} g={118} f={T.hell} ls="-0.06em">{de(ab, 1)}</Txt>
      </g>
      <Txt x={64} y={96} g={34} a="start" f={T.leise} w={700} ls="0" o={1 - ende}>Abstand in Prozentpunkten</Txt>
      <g opacity={ende}><Txt x={1190} y={500} g={76} a="start" f={T.hell} ls="-0.045em">Von diesem</Txt><Txt x={1190} y={586} g={76} a="start" f={T.hell} ls="-0.045em">Abstand lebt</Txt><Txt x={1190} y={672} g={76} a="start" f={T.hell} ls="-0.045em">die Bank.</Txt></g>
      {fuss('Bundesbank, MFI-Zinsstatistik (SUD101, SUD131Z) · verschiedene Laufzeiten, der Abstand ist kein Gewinn')}
    </Bild>
  );
};
