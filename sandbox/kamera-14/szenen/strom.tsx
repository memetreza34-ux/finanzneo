import React from 'react';
import {Form, rund, Text, Verlauf} from '../../../src/v2/form';
import {anschluss, aufBild, Blick, blickZwischen, sicht} from '../../../src/v2/kamera';
import {mix, P, pfad, skala, wertBei} from '../../../src/v2/rechnen';
import {Bild, Fuss, lauf} from '../../design-09c2/v2';
import {Probe, QUER, useT} from '../kern';

// Match Cut: Der tiefste Punkt der Preiskurve ist im nächsten Bild die Sonne, die ihn verursacht. Kurve schematisch, Stundenzahl echt (recherche/T21.md, A1)
const TAG: P[] = [[0, 78], [3, 70], [6, 92], [8, 104], [10, 38], [12, -14], [13.5, -38], [15, -20], [17, 48], [19, 122], [21, 108], [24, 82]];
const fein: P[] = new Array(481).fill(0).map((_, i) => { const x = i / 20, j = Math.max(0, Math.min(TAG.length - 2, TAG.findIndex((p) => p[0] > x) - 1 < 0 ? TAG.length - 2 : TAG.findIndex((p) => p[0] > x) - 1)), a = TAG[j], b = TAG[j + 1], k = (x - a[0]) / (b[0] - a[0]), m = (q: number) => { const p = TAG[q - 1], c = TAG[q], n = TAG[q + 1]; if (!p || !n) return 0; const l = (c[1] - p[1]) / (c[0] - p[0]), r = (n[1] - c[1]) / (n[0] - c[0]); return l * r <= 0 ? 0 : (2 * l * r) / (l + r); }, d = b[0] - a[0], k2 = k * k, k3 = k2 * k; return [x, (2 * k3 - 3 * k2 + 1) * a[1] + (k3 - 2 * k2 + k) * d * m(j) + (3 * k2 - 2 * k3) * b[1] + (k3 - k2) * d * m(j + 1)]; });
const sx = skala([0, 24], [300, 1660]), sy = skala([-50, 130], [720, 190]), TIEF: P = [sx(13.5), sy(-38)], R = 19;
export const CUT = 4;
const RUHE: Blick = {x: 960, y: 410, z: 1}, NAH: Blick = {x: TIEF[0] - 6, y: TIEF[1] + 16, z: 6.4}, SONNE = {x: 1010, y: 90, b: 240, h: 240}, mitteK = (b: Blick) => { const p = aufBild(b, QUER, [TIEF[0] - R, TIEF[1] - R]); return {x: p[0], y: p[1], b: R * 2 * b.z, h: R * 2 * b.z}; };
const START = anschluss(mitteK(NAH), SONNE, QUER);
const Kurve: React.FC<{t: number; b: Blick}> = ({t, b}) => { const h = lauf(t, 0.3, 2.3, 0, 24, (k) => k), da = fein.filter((p) => p[0] <= h), sp: P = [h, wertBei(fein, h)], punkt = lauf(t, 2.2, 2.5); return <g><rect width={1920} height={1080} fill="#123A44" /><g transform={sicht(b, QUER)}>
  <rect x={300} y={sy(0)} width={1360} height={sy(-50) - sy(0)} fill="#8E2A3A" opacity={0.45} />{[0, 50, 100].map((v) => <g key={v}><path d={`M300 ${sy(v)}H1660`} stroke="#F4FFF9" strokeWidth={v ? 2 : 6} opacity={v ? 0.25 : 0.9} /><Text x={272} y={sy(v) + 13} g={38} a="end" dick={700} eng={0}>{v}</Text></g>)}<Text x={300} y={132} g={34} a="start" dick={700} eng={0} o={0.8}>Strompreis an der Börse, € je MWh</Text>{[0, 6, 12, 18, 24].map((v) => <Text key={v} x={sx(v)} y={776} g={36} dick={700} eng={0} o={0.8 * Math.max(0, 1 - (b.z - 1) / 1.5)}>{v} Uhr</Text>)}
  <path d={pfad([...da, sp].map(([x, y]): P => [sx(x), sy(y)]))} fill="none" stroke="#03110B" strokeWidth={24} strokeLinejoin="round" strokeLinecap="round" /><path d={pfad([...da, sp].map(([x, y]): P => [sx(x), sy(y)]))} fill="none" stroke="#6FD3E0" strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" />
  {punkt > 0 && <circle cx={TIEF[0]} cy={TIEF[1]} r={R * punkt} fill="#FFD84D" />}
</g></g>; };
const feld = (r: number, s: number) => { const z0 = 1 + r * 0.42, y = 640 + r * r * 13 + r * 46, x = 1130 + (s - 7) * 235 * z0; return {x, y, b: 200 * z0, h: 62 * z0}; };
const Anlage: React.FC<{u: number; b: Blick}> = ({u, b}) => <g><rect width={1920} height={1080} fill="url(#st-h)" /><g transform={sicht(b, QUER)}>
  <circle cx={1130} cy={210} r={300} fill="#FFF3B0" opacity={0.35 * lauf(u, 0, 0.6)} />{lauf(u, 0.1, 0.8) > 0 && new Array(12).fill(0).map((_, i) => { const w = (i / 12) * Math.PI * 2 + u * 0.12, l = 60 * lauf(u, 0.1, 0.8); return <path key={i} d={`M${1130 + Math.cos(w) * 150} ${210 + Math.sin(w) * 150}L${1130 + Math.cos(w) * (150 + l)} ${210 + Math.sin(w) * (150 + l)}`} stroke="#FFD84D" strokeWidth={15} strokeLinecap="round" />; })}<circle cx={1130} cy={210} r={120} fill="#FFD84D" />
  <path d="M-1600 620Q-500 470 300 590T1700 560T3800 620V2400H-1600Z" fill="#8DBB76" stroke="#03110B" strokeWidth={6} /><path d="M-1600 640Q200 600 1200 634T3800 640V2400H-1600Z" fill="#6C9E5C" />
  {[330, 760, 1720, 2150].map((x) => <g key={x} fill="none" stroke="#03110B"><path d={`M${x} 620V330M${x - 70} 385h140M${x - 50} 350h100`} strokeWidth={9} /></g>)}<path d="M-1600 380Q-600 440 330 385Q545 440 760 385Q1240 480 1720 385Q1935 440 2150 385Q3000 440 3800 380" fill="none" stroke="#03110B" strokeWidth={5} />
  {[0, 1, 2, 3].flatMap((r) => new Array(15).fill(0).map((_, s) => { const q = feld(r, s), k = q.b * 0.16; return <g key={`${r}${s}`}><path d={`M${q.x} ${q.y + q.h}v${q.h * 0.4}`} stroke="#03110B" strokeWidth={9} /><path d={`M${q.x - q.b / 2 + k} ${q.y}H${q.x + q.b / 2}L${q.x + q.b / 2 - k} ${q.y + q.h}H${q.x - q.b / 2}Z`} fill="#24508A" stroke="#03110B" strokeWidth={6} strokeLinejoin="round" /><path d={`M${q.x - q.b / 4 + k * 0.75} ${q.y}l${-k} ${q.h}M${q.x + k / 2} ${q.y}l${-k} ${q.h}M${q.x + q.b / 4 + k * 0.25} ${q.y}l${-k} ${q.h}M${q.x - q.b / 2 + k / 2} ${q.y + q.h / 2}h${q.b - k}`} stroke="#7FB4E8" strokeWidth={3} /><path d={`M${q.x - q.b / 2 + k} ${q.y}H${q.x - q.b / 8}L${q.x - q.b / 2 + k * 0.5} ${q.y + q.h / 2}Z`} fill="white" opacity={0.18} /></g>; }))}
</g></g>;
export const Strom: Probe = ({fest}) => {
  const t = useT(), u = t - CUT, nach: Blick = {x: 1130, y: 480, z: 0.9}, b1 = fest ? RUHE : blickZwischen(RUHE, NAH, lauf(t, 2.7, CUT, 0, 1, (k) => k * k * (3 - 2 * k))), b2 = fest ? nach : blickZwischen(START, nach, lauf(u, 0.1, 2)), z = lauf(u, 2, 2.5);
  return (
    <Bild b={1920} h={1080} grund="#123A44">
      <Verlauf id="st-h" stufen={[[0, '#6FC0DE'], [0.62, '#CBEAE6']]} />
      {fest ? <>{u < 0.3 && <Kurve t={t} b={b1} />}{u > 0 && <g opacity={lauf(u, 0, 0.3)}><Anlage u={u} b={b2} /></g>}</> : u < 0 ? <Kurve t={t} b={b1} /> : <Anlage u={u} b={b2} />}
      {z > 0 && <g opacity={z}><Form d={rund(110, 56, 660, 200, 24)} f="#F4FFF9" /><Text x={150} y={152} g={92} a="start" f="#123A44">573 Stunden</Text><Text x={152} y={216} g={38} a="start" dick={700} eng={0} f="#123A44">mit Minuspreis im Jahr 2025</Text></g>}
      <Fuss quer grund="6,26,32" wort={t < 1.8 ? 'Mittags fällt der Strompreis …' : t < 4.3 ? '… manchmal unter null.' : 'Oft, weil viel Sonnenstrom da ist.'} quelle="Tagesverlauf schematisch · 573 von 8.760 Stunden: Deutschland, Day-Ahead-Markt 2025, Bundesnetzagentur" />
    </Bild>
  );
};
