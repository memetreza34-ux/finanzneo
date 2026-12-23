import React from 'react';
import {Text, Uebergang} from '../../../src/v2/form';
import {bewege, haufen, inForm, Menge, punkte, raster, ringe, stelle} from '../../../src/v2/menge';
import {P, seiteFuer, zufall} from '../../../src/v2/rechnen';
import {abprall, An, bandform, Bandschrift, bogen, schleppe, weich} from '../../../src/v2/verbindung';
import {kante, scherben, Zerlegt} from '../../../src/v2/wandel';
import {auf, Bild, useT} from '../kern';

// Technisches Prüfblatt: Funktionen, die in keiner Szene vorkommen. Kein Stilvorschlag
const PFEIL = 'M20 150L230 20L440 150H330V330H130V150Z', FORM = stelle(inForm(PFEIL, 300)), REIHE = stelle(raster(300, 25, 17, [230, 180])), RING = ringe(180, 5, [60, 165], [230, 180], 0.75), K = {x: 40, y: 30, b: 380, h: 300}, BRUCH = scherben(K, 22), FELD = stelle(raster(8760, 146, 3, [230, 180])), HF = stelle(haufen(8760, 3.6, [230, 180], 0.9)), RISS = kante(K, {winkel: 20, rau: 26, zacken: 16}), WELLE = kante(K, {winkel: -90, rau: 14, zacken: 5, glatt: true});
const Motiv: React.FC<{a: string; b: string; t: string}> = ({a, b, t}) => <g><rect x={40} y={30} width={380} height={300} fill={a} /><circle cx={320} cy={120} r={60} fill={b} /><Text x={70} y={290} g={80} a="start" f={b}>{t}</Text></g>;
export const Pruefblatt: React.FC = () => {
  const t = useT(), k = auf(t, 0.3, 2.4), kopf = (z: number): P => [60 + z * 150, 170 + Math.sin(z * 3.2) * 90], w = bogen([20, 300], [330, 140], -70, 20), a = abprall(t % 2.4, {dauer: 0.7, stelle: 0.92, rueck: 0.3}), Z: [string, React.ReactNode][] = [
    ['inForm + bewege: 300', <Menge key="a" z={bewege(REIHE, FORM, k)} teil={() => <circle r={5.5} fill="#1F6F78" />} />],
    ['ringe: 180 Plätze', RING.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={6} fill={i < 63 ? '#D1495B' : '#C9CED6'} />)],
    ['punkte: 8.760 in einem Pfad', <path key="c" d={punkte(bewege(FELD, HF, k))} stroke="#5B3F8C" strokeWidth={2.4} strokeLinecap="round" />],
    ['seiteFuer: Fläche 1 : 2 : 4', [1, 2, 4].map((v, i) => { const s = seiteFuer(v, 1, 84); return <g key={v}><rect x={[30, 134, 272][i]} y={300 - s} width={s} height={s} fill="#EDAE49" /><Text x={[30, 134, 272][i] + s / 2} y={296 - s / 2} g={44} f="#3A2A08">{v}</Text></g>; })],
    ['schleppe + Bandschrift', (() => { const p = schleppe(kopf, t, 420, [[-500, 170]]); return <g key="e"><path d={bandform(p, 44)} fill="#1F6F78" /><Bandschrift p={p} g={26} f="white" ab={0.12}>läuft der Bewegung nach</Bandschrift><circle cx={p[0][0]} cy={p[0][1]} r={30} fill="#D1495B" /></g>; })()],
    ['abprall: dringt nie durch', <g key="f"><path d={weich(w)} stroke="#C9CED6" strokeWidth={6} fill="none" /><g transform={`translate(${a.wucht * 9} 0)`}><rect x={338} y={60} width={26} height={170} rx={6} fill="#30343B" /></g><An p={w} k={a.k}><circle r={24} fill="#D1495B" /></An></g>],
    ['scherben: 22, lückenlos', <Zerlegt key="g" teile={BRUCH} lage={(i, s) => ({dx: (s.mitte[0] - 230) * 0.22 * k, dy: (s.mitte[1] - 180) * 0.12 * k + k * k * zufall(`f${i}`) * 26, dreh: k * (zufall(`d${i}`) - 0.5) * 34, gr: 1 - 0.12 * k})}><Motiv a="#1F6F78" b="#F3E9D2" t="Vertrag" /></Zerlegt>],
    ['kante: Riss und Welle', <g key="h"><Uebergang k={k * 0.9} maske={RISS} alt={<Motiv a="#D8D3C8" b="#6C675E" t="alt" />} neu={<Uebergang k={k * 0.6} maske={WELLE} alt={<Motiv a="#EDAE49" b="#3A2A08" t="neu" />} neu={<Motiv a="#1F6F78" b="#F3E9D2" t="neu" />} />} /></g>],
  ];
  return <Bild b={1920} h={1080} f="#F7F8FA">{Z.map(([n, x], i) => <g key={n} transform={`translate(${10 + (i % 4) * 478} ${70 + Math.floor(i / 4) * 510})`}><Text x={230} y={0} g={30} f="#30343B" eng={0} dick={700}>{n}</Text><g transform="translate(0 40)">{x}</g></g>)}</Bild>;
};
