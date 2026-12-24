import React from 'react';
import {schreibe} from '../../../src/v2/daten';
import {Form, rund, Text} from '../../../src/v2/form';
import {aufBild, blickfahrt, sicht} from '../../../src/v2/kamera';
import {aufFlaeche} from '../../../src/v2/raum';
import {pfad, quader, schraeg, ton, zufall} from '../../../src/v2/rechnen';
import {Bild, Fuss, lauf} from '../../design-09c2/v2';
import {HOCH, Probe, useT} from '../kern';

// Perspektivwechsel statt Schnitt: Von oben sind alle Firmen gleich. Erst beim Kippen sieht man, was ihr Gewicht ausmacht. Höhe = Gewicht im Index, maßstäblich
const TOP: [string, number, number, number][] = [['Apple', 5.99, 11, 12], ['Nvidia', 4.04, 13, 10], ['Microsoft', 3.96, 9, 14], ['Amazon', 2.89, 14, 14], ['Alphabet A', 2.0, 10, 9], ['Broadcom', 1.69, 16, 11], ['Meta', 1.6, 8, 11], ['Alphabet C', 1.57, 12, 16], ['', 1.36, 15, 7], ['', 1.29, 6, 8]];
const REST = (100 - TOP.reduce((a, [, w]) => a + w, 0)) / (1249 - 10), HOEHE = 112, N = 26, RASTER = 100, FACH = Math.round(4.04 / REST);
const FARBEN = ['#3E8C86', '#4A7F9B', '#5B8F74', '#7A8F6B', '#4F7396'];
const HAEUSER = new Array(N * N).fill(0).map((_, i) => { const u = i % N, v = Math.floor(i / N), g = TOP.find(([, , a, b]) => a === u && b === v); return {u, v, name: g?.[0] ?? '', w: g?.[1] ?? REST, gross: Boolean(g), f: FARBEN[Math.floor(zufall(`h${i}`) * FARBEN.length)]}; });
const ort = (u: number, v: number): [number, number] => [(u - N / 2 + 0.5) * RASTER, (v - N / 2 + 0.5) * RASTER];
export const Stadt: Probe = ({fest}) => {
  const t = useT(), k = fest ? 1 : lauf(t, 2.1, 4.9), hoch = 1 - 0.56 * k, winkel = 34 * k, an = schraeg([0, 0], winkel, hoch), w = (winkel * Math.PI) / 180, bunt = fest ? 1 : lauf(t, 2.6, 4.2);
  const b = fest ? {x: 10, y: -170, z: 0.92} : blickfahrt(t, [{t: 0, x: -40, y: -20, z: 1.16}, {t: 2.1, x: 0, y: -20, z: 1.02, durch: true}, {t: 4.9, halt: 0.9, x: 10, y: -170, z: 0.92}, {t: 7.2, x: 95, y: -215, z: 1.12}]);
  const lot = 74, tiefe = (h: {u: number; v: number}) => { const [x, z] = ort(h.u, h.v); return x * Math.sin(w) + z * Math.cos(w); };
  const schild = (n: string) => { const h = HAEUSER.find((q) => q.name === n)!, [x, z] = ort(h.u, h.v), p = an(x, -h.w * HOEHE, z); return aufBild(b, HOCH, [p[0], p[1]]); }, z = fest ? 1 : lauf(t, 4.7, 5.3), klein = fest ? 1 : lauf(t, 5.6, 6.1), nv = schild('Nvidia'), ap = schild('Apple'), kl = HAEUSER.find((h) => h.u === 14 && h.v === 9)!, kp = an(...((q) => [q[0], -kl.w * HOEHE, q[1]] as [number, number, number])(ort(kl.u, kl.v))), kb = aufBild(b, HOCH, [kp[0], kp[1]]);
  return (
    <Bild grund="#16383B">
      <g transform={sicht(b, HOCH)}>
        {new Array(N + 1).fill(0).map((_, i) => { const a = (i - N / 2) * RASTER, r = (N / 2) * RASTER, q = (x: number, y: number) => { const p = an(x, 0, y); return `${p[0]} ${p[1]}`; }; return <g key={i} stroke="#2B5553" strokeWidth={20} fill="none"><path d={`M${q(a, -r)}L${q(a, r)}`} /><path d={`M${q(-r, a)}L${q(r, a)}`} /></g>; })}
        {[...HAEUSER].sort((p, q) => tiefe(q) - tiefe(p)).map((h) => { const [x, y] = ort(h.u, h.v), H = h.w * HOEHE, nvidia = h.name === 'Nvidia', ziel = nvidia ? '#26C97C' : h.gross ? '#F0AE4C' : h.f, basis = h.gross ? (bunt > 0.02 ? ziel : h.f) : h.f;
          return <g key={`${h.u}-${h.v}`}>{quader(an, [x - lot / 2, -H, y - lot / 2], [lot, H, lot]).map((s) => <g key={s.seite}><path d={s.d} fill={s.seite === 'oben' ? h.f : ton(basis, s.seite === 'vorn' ? -0.12 : -0.42)} stroke="#03110B" strokeWidth={h.gross ? 5 : 3.5} strokeLinejoin="round" />
            {s.seite === 'oben' && h.gross && <path d={s.d} fill={ziel} opacity={bunt} stroke="#03110B" strokeWidth={5} strokeLinejoin="round" />}
            {s.seite === 'oben' && <path d={pfad([[0.2, 0.2], [0.55, 0.2], [0.55, 0.5], [0.2, 0.5]].map(([p, q]) => aufFlaeche(s, p, q)), true)} fill="#03110B" opacity={0.2} />}
            {h.gross && s.seite !== 'oben' && k > 0.15 && new Array(Math.floor(H / 26)).fill(0).map((_, r) => [0.14, 0.42, 0.7].map((q) => <path key={`${r}${q}`} d={pfad([[q, (r * 26 + 10) / H], [q + 0.17, (r * 26 + 10) / H], [q + 0.17, (r * 26 + 22) / H], [q, (r * 26 + 22) / H]].map(([p, v]) => aufFlaeche(s, p, v)), true)} fill="#FFF0B8" opacity={(zufall(`${h.u}${r}${q}${s.seite}`) > 0.35 ? 0.85 : 0.15) * (s.seite === 'vorn' ? 1 : 0.6)} />))}
          </g>)}</g>; })}
      </g>
      {z > 0 && <g opacity={z}>{([[ap, 'Apple', 5.99, '#F0AE4C'], [nv, 'Nvidia', 4.04, '#26C97C']] as const).map(([p, n, g, f]) => <g key={n}><path d={`M${p[0]} ${p[1] - 8}V${p[1] - 44}`} stroke="#03110B" strokeWidth={6} /><Form d={rund(p[0] - 112, p[1] - 152, 224, 110, 18)} f={f} w={6} /><Text x={p[0]} y={p[1] - 109} g={34} dick={800} f="#03110B">{n}</Text><Text x={p[0]} y={p[1] - 60} g={44} f="#03110B">{schreibe(g, '%', {stellen: 2}).text}</Text></g>)}</g>}
      {klein > 0 && <g opacity={klein}><path d={`M${kb[0]} ${kb[1]}L${kb[0] + 60} ${kb[1] + 150}`} stroke="#F4FFF9" strokeWidth={6} strokeLinecap="round" /><circle cx={kb[0]} cy={kb[1]} r={11} fill="#F4FFF9" stroke="#03110B" strokeWidth={5} /><Form d={rund(kb[0] - 110, kb[1] + 146, 300, 110, 18)} f="#F4FFF9" w={6} /><Text x={kb[0] + 40} y={kb[1] + 190} g={31} dick={800} f="#03110B">übrige Firma</Text><Text x={kb[0] + 40} y={kb[1] + 237} g={40} f="#03110B">Ø {schreibe(REST, '%', {stellen: 2}).text}</Text></g>}
      <Fuss grund="7,26,28" wort={t < 2.4 && !fest ? 'Lauter gleiche Dächer?' : t < 5.4 ? 'Nicht, wenn du hinschaust.' : `Nvidia wiegt ${FACH} andere auf.`} quelle={`MSCI World, 30.11.2026 · Höhe = Gewicht · ${N * N} von 1.249 Firmen, kleine: Durchschnitt`} />
    </Bild>
  );
};
