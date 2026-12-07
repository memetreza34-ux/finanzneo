import React from 'react';
import {random} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {F} from '../../2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/Zeichnungen';

// Neue Motive für „Nvidia fällt, dein ETF fällt mit: Warum?“ (07.12.2026).
// Selbst gezeichnetes SVG, Nullpunkt = Mitte unten, Kontur F.k mit 6 px, zwei Schattentöne, ein Glanzstrich. Keine echten Logos.

const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const c01 = (x: number) => Math.min(1, Math.max(0, x));
/** Chip-Grün (Grafikchip), Korb-Braun, Aktien-Papier, Firmenfarben für die Blöcke (Fantasie, keine Markenfarben) */
export const EN = {chip: '#3FB27F', chipH: '#7BE0AE', chipD: '#1F6E4C', die: '#0E3A2A', papier: '#F6F1E3', papierD: '#DDD3BA', usa: '#5B8DEF', usaD: '#3A63B8', welt: '#F0B866'};
export const FIRMEN = ['#5B8DEF', '#3FB27F', '#9C7BEF', '#F0B866', '#EF7B9C', '#5FC7D9', '#C9A0F0', '#8FD16B', '#F59A5B', '#E06D6D'];
const ROT = '#FF4D5E';

// ─── Gesicht: laune −1 traurig … 1 froh, schreck 0–1 ──────────────────────────────────────────────────────────
const Gesicht: React.FC<{t: number; laune: number; schreck?: number; blick?: number; abstand?: number; gr?: number}> = ({t, laune, schreck = 0, blick = 0, abstand = 34, gr = 1}) => {
  const zu = t % 3.1 < 0.12 && schreck < 0.3;
  return (
    <g transform={`scale(${gr})`}>
      {[-1, 1].map((r) => (
        <g key={r} transform={`translate(${r * abstand} 0)`}>
          {zu ? <path d="M-15 2 q15 10 30 0" stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" /> : (
            <g><circle r={18 + schreck * 6} fill="white" stroke={F.k} strokeWidth={5} /><circle cx={blick * 6} cy={2 - laune * 2} r={8.5 - schreck * 3} fill={F.k} /><circle cx={blick * 6 + 3} cy={-2} r={3} fill="white" /></g>
          )}
          {laune < -0.1 && <path d={`M${-16 * r} ${-28 - -laune * 4} L${14 * r} ${-32 + -laune * 6}`} stroke={F.k} strokeWidth={6} strokeLinecap="round" />}
        </g>
      ))}
      {schreck > 0.3 ? <ellipse cx={0} cy={38} rx={12} ry={16} fill={F.k} /> : <path d={`M-22 ${36 - laune * 5} Q0 ${36 + laune * 20} 22 ${36 - laune * 5}`} stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" />}
    </g>
  );
};

// ─── Held: Grafikchip mit Gesicht (260 × 300). riss 0–1 = bricht in zwei Hälften, name = Schild darunter ─────────
export const Chip: React.FC<{t: number; laune?: number; schreck?: number; riss?: number; name?: string; glut?: number; blick?: number}> = ({t, laune = 0.5, schreck = 0, riss = 0, name, glut = 0.6, blick = 0}) => {
  const atem = Math.sin(t * 2.4) * 3, r = c01(riss), y0 = -170;
  const pins = (seite: number) => new Array(6).fill(0).map((_, i) => -75 + i * 30).map((p, i) => (
    <rect key={`${seite}${i}`} x={seite % 2 ? (seite === 1 ? 108 : -128) : p - 7} y={seite % 2 ? y0 + p - 7 : (seite === 0 ? y0 - 128 : y0 + 108)} width={seite % 2 ? 20 : 14} height={seite % 2 ? 14 : 20} rx={3} fill={F.amber} stroke={F.k} strokeWidth={4} />
  ));
  const haelfte = (seite: -1 | 1) => (
    <g transform={`translate(${seite * r * 16} ${r * 6}) rotate(${seite * r * 6} 0 ${y0 + 110})`}>
      <g clipPath={`url(#chipHalb${seite})`}>
        {[0, 1, 2, 3].map(pins)}
        <rect x={-110} y={y0 - 110} width={220} height={220} rx={22} fill={EN.chip} {...K} />
        <rect x={-110} y={y0 + 70} width={220} height={40} rx={18} fill={EN.chipD} opacity={0.5} />
        <rect x={-70} y={y0 - 70} width={140} height={140} rx={12} fill={EN.die} stroke={F.k} strokeWidth={5} />
        {[-35, 0, 35].map((g) => <g key={g} opacity={0.35}><line x1={-62} x2={62} y1={y0 + g} y2={y0 + g} stroke={EN.chipH} strokeWidth={2} /><line y1={y0 - 62} y2={y0 + 62} x1={g} x2={g} stroke={EN.chipH} strokeWidth={2} /></g>)}
        <rect x={-70} y={y0 - 70} width={140} height={140} rx={12} fill={EN.chipH} opacity={glut * (0.18 + 0.08 * Math.sin(t * 5))} />
        <path d={`M-92 ${y0 - 92} q20 -6 46 -6`} stroke="white" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6} />
      </g>
    </g>
  );
  return (
    <g transform={`translate(0 ${-Math.max(0, atem)})`}>
      <defs>
        <clipPath id="chipHalb-1"><path d={`M-200 ${y0 - 200} H8 L-12 ${y0 - 60} L14 ${y0 + 10} L-10 ${y0 + 80} L6 ${y0 + 200} H-200Z`} /></clipPath>
        <clipPath id="chipHalb1"><path d={`M200 ${y0 - 200} H8 L-12 ${y0 - 60} L14 ${y0 + 10} L-10 ${y0 + 80} L6 ${y0 + 200} H200Z`} /></clipPath>
      </defs>
      <path d="M-50 -30 V-6 M50 -30 V-6" stroke={F.k} strokeWidth={9} strokeLinecap="round" />
      <path d="M-50 -6 h-26 M50 -6 h26" stroke={F.k} strokeWidth={10} strokeLinecap="round" />
      {haelfte(-1)}{haelfte(1)}
      {r > 0.02 && <path d={`M8 ${y0 - 112} L-12 ${y0 - 60} L14 ${y0 + 10} L-10 ${y0 + 80} L6 ${y0 + 112}`} stroke={F.k} strokeWidth={4 + r * 8} fill="none" strokeLinejoin="round" />}
      <g transform={`translate(0 ${y0 - 6})`}><Gesicht t={t} laune={laune} schreck={schreck} blick={blick} /></g>
      {name && <g transform="translate(0 -52)"><rect x={-80} y={-20} width={160} height={40} rx={10} fill={F.k} stroke={EN.chipH} strokeWidth={3} /><text y={10} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={27} fill={EN.chipH}>{name}</text></g>}
    </g>
  );
};

// ─── Firmen-Block: Kiste mit Glanzstrich. w × h, farbe, name (nur ab 90 px Breite) ──────────────────────────────
export const Firma: React.FC<{w: number; h: number; farbe: string; name?: string; schrift?: number}> = ({w, h, farbe, name, schrift = 26}) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={Math.min(10, w / 6)} fill={farbe} stroke={F.k} strokeWidth={w > 40 ? 5 : 3} />
    {w > 40 && <rect x={-w / 2 + 4} y={-h * 0.28} width={w - 8} height={h * 0.28 - 4} rx={6} fill={F.k} opacity={0.18} />}
    {w > 40 && <path d={`M${-w / 2 + 12} ${-h + 14} h${Math.min(40, w * 0.3)}`} stroke="white" strokeWidth={5} strokeLinecap="round" opacity={0.55} />}
    {name && w >= 90 && <text y={-h / 2 + schrift * 0.35} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={schrift} fill={F.k}>{name}</text>}
  </g>
);

// ─── ETF-Korb als Einkaufskorb aus Draht (breite × 260): man sieht hinein. Kinder liegen im Korb (Nullpunkt = Korbboden
// Mitte), etikett = Anhänger rechts am Rand, wackel 0–1, rot 0–1 färbt den Draht
export const Korb: React.FC<{breite?: number; etikett?: string; children?: React.ReactNode; wackel?: number; t?: number; rot?: number}> = ({breite = 560, etikett = 'MSCI World', children, wackel = 0, t = 0, rot = 0}) => {
  const b = breite / 2, h = 260, oben = b + 40, draht = rot > 0 ? mischFarbe('#C9E6D8', ROT, rot) : '#C9E6D8';
  const x = (u: number, k: number) => u * (b + (oben - b) * k); // u −1…1 quer, k 0 unten … 1 oben
  const senk = new Array(11).fill(0).map((_, i) => -1 + (i * 2) / 10);
  const strich = (d: string, w = 5, farbe = draht) => <><path d={d} stroke={F.k} strokeWidth={w + 5} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={farbe} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>;
  return (
    <g transform={`rotate(${Math.sin(t * 14) * wackel * 4} 0 0)`}>
      <path d={`M${-oben} ${-h} L${oben} ${-h} L${b} 0 L${-b} 0Z`} fill={F.d1} opacity={0.55} />
      <path d={`M${-oben + 30} ${-h - 4} H${oben - 30}`} stroke={F.d3} strokeWidth={8} strokeLinecap="round" />
      <g transform="translate(0 -14)">{children}</g>
      {senk.map((u) => <g key={u}>{strich(`M${x(u, 0)} -2 L${x(u, 1)} ${-h}`, 4)}</g>)}
      {[0.36, 0.7].map((k) => <g key={k}>{strich(`M${x(-1, k)} ${-h * k} H${x(1, k)}`, 4)}</g>)}
      {strich(`M${-b} 0 H${b}`, 8)}
      {strich(`M${-b} 0 L${-oben} ${-h} M${b} 0 L${oben} ${-h}`, 8)}
      {strich(`M${-oben - 10} ${-h} H${oben + 10}`, 12)}
      <path d={`M${-oben + 14} ${-h - 3} H${-oben + 120}`} stroke="white" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
      {etikett && <g transform={`translate(${oben * 0.5} ${-h + 6}) rotate(${-6 + Math.sin(t * 2) * 3})`}>
        <path d="M0 0 L0 34" stroke={F.k} strokeWidth={5} />
        <g transform="translate(0 34)"><rect x={-etikett.length * 10.5 - 18} y={0} width={etikett.length * 21 + 36} height={58} rx={12} fill={F.amber} {...K} /><circle cx={0} cy={12} r={5} fill={F.k} /><text y={46} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={F.br0}>{etikett}</text></g>
      </g>}
    </g>
  );
};

// ─── Aktie: Urkunde (260 × 180) ─────────────────────────────────────────────────────────────────────────────
export const Aktie: React.FC<{text?: string}> = ({text = 'AKTIE'}) => (
  <g>
    <rect x={-130} y={-180} width={260} height={180} rx={10} fill={EN.papier} {...K} />
    <rect x={-112} y={-162} width={224} height={144} rx={6} fill="none" stroke={F.amber} strokeWidth={6} strokeDasharray="14 7" />
    <text y={-108} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={36} fill={F.br1}>{text}</text>
    <path d="M-80 -78 H60 M-80 -56 H30" stroke={EN.papierD} strokeWidth={8} strokeLinecap="round" />
    <circle cx={72} cy={-48} r={22} fill={ROT} stroke={F.k} strokeWidth={4} /><path d="M62 -30 l-6 24 l16 -8 l16 8 l-6 -24" fill={ROT} stroke={F.k} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

// ─── Factsheet: Papier (320 × 430) mit Top-10-Liste. zeilen 0–10 werden nacheinander sichtbar, mark = markierte Zeile ─
export const Factsheet: React.FC<{zeilen?: number; mark?: number}> = ({zeilen = 10, mark = -1}) => (
  <g>
    <path d="M-160 -430 H120 L160 -390 V0 H-160Z" fill={EN.papier} {...K} />
    <path d="M120 -430 V-390 H160" fill={EN.papierD} {...K} />
    <rect x={-160} y={-430} width={280} height={66} fill={F.d3} stroke={F.k} strokeWidth={6} />
    <text x={-140} y={-385} fontFamily={FONT.body} fontWeight={900} fontSize={34} fill={F.hell}>Factsheet</text>
    <text x={-136} y={-334} fontFamily={FONT.body} fontWeight={900} fontSize={24} fill={F.br1}>TOP 10</text>
    {new Array(10).fill(0).map((_, i) => i < zeilen && (
      <g key={i} transform={`translate(0 ${-300 + i * 29})`}>
        {i === mark && <rect x={-144} y={-14} width={288} height={26} rx={5} fill={F.amber} opacity={0.75} />}
        <rect x={-134} y={-6} width={110 - (i % 3) * 18} height={11} rx={5} fill={F.d2} opacity={0.55} />
        <rect x={60} y={-6} width={70 - i * 4.5} height={11} rx={5} fill={F.m} />
      </g>
    ))}
  </g>
);

// ─── Hintergrund: Börsensaal (Nullpunkt Boden links, ca. 1800 breit). Kurstafel, Laufband, Händlertische ────────
export const Boersensaal: React.FC<{t: number; rot?: number}> = ({t, rot = 0}) => {
  const farbe = (i: number) => (random(`bf${i}`) < 0.5 + rot * 0.45 ? `rgba(255,77,94,${0.3 + rot * 0.2})` : 'rgba(165,243,207,0.3)');
  const band = (t * 60) % 300;
  return (
    <g>
      <rect x={0} y={-690} width={1900} height={330} rx={18} fill="#071A13" stroke="#0E2E21" strokeWidth={6} />
      {new Array(5).fill(0).map((_, r) => new Array(11).fill(0).map((_, k) => {
        const i = r * 11 + k, hoch = random(`bh${i}`) < 0.5 + rot * 0.45 ? 1 : -1, x = 40 + k * 170, y = -650 + r * 62;
        return (
          <g key={i} opacity={0.75}>
            <rect x={x} y={y} width={70 + random(`bw${i}`) * 30} height={14} rx={5} fill="rgba(165,243,207,0.12)" />
            <path d={hoch > 0 ? `M${x + 120} ${y + 14} l10 -14 l10 14Z` : `M${x + 120} ${y} l10 14 l10 -14Z`} fill={farbe(i)} />
          </g>
        );
      }))}
      <rect x={0} y={-340} width={1900} height={44} fill="#06140E" />
      <g clipPath="url(#bandClip)">
        <clipPath id="bandClip"><rect x={0} y={-340} width={1900} height={44} /></clipPath>
        {new Array(9).fill(0).map((_, i) => (
          <g key={i} transform={`translate(${i * 300 - band} -318)`}>
            {new Array(8).fill(0).map((_, j) => { const up = random(`kc${i}${j}`) > 0.42 + rot * 0.4, hh = 8 + random(`kh${i}${j}`) * 12; return <rect key={j} x={j * 30} y={up ? -hh / 2 - 2 : -hh / 2 + 2} width={14} height={hh} rx={2} fill={up ? 'rgba(165,243,207,0.35)' : `rgba(255,77,94,${0.35 + rot * 0.15})`} />; })}
          </g>
        ))}
      </g>
      {new Array(10).fill(0).map((_, i) => {
        const x = 60 + i * 190;
        return (
          <g key={i} transform={`translate(${x} 0)`}>
            <rect x={0} y={-96} width={150} height={20} rx={4} fill="#0A2419" />
            <rect x={10} y={-76} width={12} height={76} fill="#081D14" /><rect x={128} y={-76} width={12} height={76} fill="#081D14" />
            {[0, 1].map((m) => <g key={m}><rect x={14 + m * 66} y={-150} width={56} height={44} rx={4} fill="#0B2A1E" stroke="#103A2A" strokeWidth={3} /><rect x={20 + m * 66} y={-144} width={44} height={32} rx={2} fill={random(`mf${i}${m}`) < 0.5 + rot * 0.4 ? `rgba(255,77,94,${0.16 + rot * 0.14})` : 'rgba(44,240,143,0.16)'} opacity={0.7 + 0.3 * Math.sin(t * 3 + i + m)} /></g>)}
          </g>
        );
      })}
    </g>
  );
};

// ─── Korb-Inhalt nach echten Gewichten (MSCI World, Factsheet 30.11.2026) ─────────────────────────────────────
// Top 10 als Blöcke, Fläche ∝ Gewicht; die übrigen 1.239 Firmen als Teppich aus kleinen Quadraten (gleiche Fläche je Prozent).
export const TOP10: [string, number][] = [['Apple', 5.99], ['Nvidia', 4.04], ['Microsoft', 3.96], ['Amazon', 2.89], ['Alphabet A', 2.0], ['Broadcom', 1.69], ['Meta', 1.6], ['Alphabet C', 1.57], ['Tesla', 1.36], ['Eli Lilly', 1.29]];
const SK = 36; // Kantenlänge je Wurzel-Prozent
const teppich = (n: number, schritt: number) => {
  const out: [number, number][] = [];
  for (let r = 0; out.length < n; r++) {
    const y = r * schritt, breite = 520 + 80 * (y / 260) - 30, cols = Math.floor(breite / schritt);
    for (let k = 0; k < cols && out.length < n; k++) out.push([-((cols - 1) * schritt) / 2 + k * schritt, -y - schritt / 2 - 2]);
  }
  return out;
};
const TEPPICH = teppich(1239, 10), GLEICH = teppich(1249, 10);
const TEPPICH_OBEN = Math.min(...TEPPICH.map((p) => p[1])) - 6;
const HAUFEN = (() => { const w = TOP10.map(([, g]) => Math.sqrt(g) * SK), summe = w.reduce((a, b) => a + b, 0) + 9 * 4; let x = -summe / 2; return w.map((b) => { const m = x + b / 2; x += b + 4; return [m, b] as [number, number]; }); })();
/** klein 0–1 = Teppich füllt sich von unten, gross 0–10 = so viele Top-Blöcke, mark = Index des hervorgehobenen Blocks,
 *  rot 0–1 färbt die großen rot, sink 0–1 = große sacken ein, gleich = alle 1.249 Firmen gleich groß, grossY = Blöcke schweben (Marionette) */
export const KorbInhalt: React.FC<{klein?: number; gross?: number; mark?: number; rot?: number; sink?: number; gleich?: boolean; t?: number; hupf?: number}> = ({klein = 1, gross = 10, mark = -1, rot = 0, sink = 0, gleich = false, t = 0, hupf = 0}) => {
  const feld = gleich ? GLEICH : TEPPICH, n = Math.floor(feld.length * c01(klein));
  return (
    <g>
      {feld.slice(0, n).map(([x, y], i) => <rect key={i} x={x - 4} y={y - 4} width={8} height={8} rx={1.5} fill={FIRMEN[i % 10]} opacity={0.85} />)}
      {!gleich && HAUFEN.map(([x, b], i) => {
        if (i >= gross) return null;
        const auf = c01(gross - i), farbe = rot > 0 ? mischFarbe(i === mark ? EN.chip : FIRMEN[i], ROT, rot) : i === mark ? EN.chip : FIRMEN[i];
        const hoch = Math.abs(Math.sin(t * 7 + i)) * 14 * hupf;
        return <g key={i} transform={`translate(${x} ${TEPPICH_OBEN + b * 0.55 * sink - hoch}) scale(${auf})`}><Firma w={b} h={b} farbe={farbe} /></g>;
      })}
    </g>
  );
};
/** Position eines Top-Blocks im Korb (für Pfeile und Fäden): [x, y oben, Kante] */
export const topBlock = (i: number): [number, number, number] => [HAUFEN[i][0], TEPPICH_OBEN - HAUFEN[i][1] - 20, HAUFEN[i][1]];
const mischFarbe = (a: string, b: string, k: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)]; return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * c01(k))).join(',')})`;
};

// ─── Bauplan (760 × 560): blaues Papier, der Korb zeichnet sich in weißen Linien. zeichne 0–1 ─────────────────
export const Bauplan: React.FC<{zeichne: number}> = ({zeichne}) => {
  const z = (a: number, b: number) => c01((zeichne - a) / (b - a));
  const linie = {stroke: 'white', strokeWidth: 5, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, pathLength: 1};
  return (
    <g>
      <rect x={-380} y={-560} width={760} height={560} rx={16} fill="#1E5AA8" {...K} />
      {new Array(18).fill(0).map((_, i) => <line key={`v${i}`} x1={-360 + i * 42} x2={-360 + i * 42} y1={-545} y2={-15} stroke="white" strokeWidth={1.5} opacity={0.14} />)}
      {new Array(13).fill(0).map((_, i) => <line key={`h${i}`} y1={-545 + i * 42} y2={-545 + i * 42} x1={-365} x2={365} stroke="white" strokeWidth={1.5} opacity={0.14} />)}
      <path d="M-240 -90 L240 -90 L290 -330 L-290 -330Z" {...linie} strokeDasharray={`${z(0, 0.35)} 1`} />
      <path d="M-235 -130 H235 M-245 -170 H245" {...linie} strokeWidth={3} opacity={0.6} strokeDasharray={`${z(0.3, 0.5)} 1`} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-210 + i * 70 - (i === 1 ? 6 : 0)} y={-330 - [70, 58, 58, 50, 42][i]} width={[70, 58, 58, 50, 42][i] - 6} height={[70, 58, 58, 50, 42][i]} {...linie} strokeWidth={4} strokeDasharray={`${z(0.45 + i * 0.07, 0.6 + i * 0.07)} 1`} />)}
      <path d="M-300 -60 H300 M-300 -72 V-48 M300 -72 V-48" {...linie} strokeWidth={3} strokeDasharray={`${z(0.8, 1)} 1`} />
      <text x={0} y={-470} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={46} fill="white" opacity={z(0.1, 0.4)}>Bauplan: MSCI World</text>
      <text x={0} y={-24} textAnchor="middle" fontFamily={FONT.body} fontWeight={700} fontSize={28} fill="white" opacity={z(0.8, 1)}>1.249 Firmen</text>
    </g>
  );
};

// ─── 10 × 10 Kästchen = 100 % (560 × 560). teil = wie viele farbig, an = wie viele schon sichtbar ─────────────
export const Waffel: React.FC<{teil: number; an: number; farbe?: string; rest?: string}> = ({teil, an, farbe = EN.usa, rest = EN.welt}) => (
  <g>
    {new Array(100).fill(0).map((_, i) => {
      const r = Math.floor(i / 10), k = i % 10, sicht = c01(an - i);
      return sicht <= 0 ? null : <rect key={i} x={-275 + k * 55} y={-555 + r * 55} width={48} height={48} rx={8} fill={i < teil ? farbe : rest} stroke={F.k} strokeWidth={4} transform={`translate(${-275 + k * 55 + 24} ${-555 + r * 55 + 24}) scale(${sicht}) translate(${275 - k * 55 - 24} ${555 - r * 55 - 24})`} />;
    })}
  </g>
);

// ─── Münzstapel von der Seite: n Münzen, weg = wie viele oben schon fehlen (für fallende Münzen außerhalb zeichnen) ──
export const Stapel: React.FC<{n: number; r?: number}> = ({n, r = 70}) => (
  <g>
    {new Array(Math.max(0, n)).fill(0).map((_, i) => (
      <g key={i} transform={`translate(0 ${-14 - i * 22})`}>
        <rect x={-r} y={-11} width={r * 2} height={22} fill={F.br3} stroke={F.k} strokeWidth={5} />
        <ellipse cy={-11} rx={r} ry={11} fill={F.amber} stroke={F.k} strokeWidth={5} />
        <path d={`M${-r + 14} 2 h${r * 0.5}`} stroke={F.amberH} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
      </g>
    ))}
  </g>
);
