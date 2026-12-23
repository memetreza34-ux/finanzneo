import React from 'react';
import {Text} from '../../../src/v2/form';
import {inForm, Menge, stelle} from '../../../src/v2/menge';
import {mix, P, ton, zufall} from '../../../src/v2/rechnen';
import {cent, euro} from '../../../src/v2/rechnung';
import {An, bandform, Bandschrift, strecke, takt, teileStrom} from '../../../src/v2/verbindung';
import {auf, Bild, useT} from '../kern';

// VERBINDUNG / GELDFLUSS, Langvideo. Thema: Die Miete steigt, der Rest vertrocknet. Welt: Flussdelta als gemalte Landkarte
const GANZ = cent(3000), B = 300, ZIEL: P[] = [[1980, 150], [1980, 420], [1980, 690], [1980, 930]], NAME = ['Miete', 'Essen', 'Auto', 'Übrig'];
const WALD = stelle(inForm('M0 0H1920V1080H0Z', 520).map((p, i): P => [p[0] + (zufall(`wx${i}`) - 0.5) * 60, p[1] + (zufall(`wy${i}`) - 0.5) * 60]), (i) => ({gr: 0.6 + zufall(`wg${i}`) * 0.9}));
const fluss = (w: number[]) => teileStrom([-40, 560], B, ZIEL.map((p, i) => ({p, wert: w[i]})), 0, {ganzes: GANZ, zug: 0.52, gerade: 470});
export const Delta: React.FC = () => {
  const t = useT(), k = auf(t, 1.6, 2.2), miete = cent(Math.round(mix(1200, 1530, k))), W = [miete, cent(650), cent(700)], alt = [cent(1200), cent(650), cent(700), cent(450)], werte = [...W, GANZ - W[0] - W[1] - W[2]], jetzt = fluss(werte), bett = fluss(alt);
  const nah = (p: P) => bett.concat(jetzt).some((f) => f.p.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < f.breite / 2 + 46)), frei = WALD.map((d) => (nah(d.p) || (d.p[0] < 520 && d.p[1] > 380 && d.p[1] < 740) || (d.p[0] < 1000 && d.p[1] > 985) || (d.p[0] > 1130 && d.p[0] < 1520 && d.p[1] > 790 && d.p[1] < 1000) ? {...d, o: 0} : d)), trocken = (i: number, p: P) => p[1] > 800 && p[0] > 900 && k > 0.15 + zufall(`tr${i}`) * 0.8;
  return <Bild b={1920} h={1080} f="#D9C48A">
    <path d="M0 0H1920V470Q1500 380 1100 420T0 330Z" fill="#A9B96B" /><path d="M0 760Q500 800 900 760T1920 800V1080H0Z" fill="#B9BF74" /><path d="M900 1080Q1200 800 1920 800V1080Z" fill="#D8B878" opacity={k} />
    <Menge z={frei} teil={(i, d) => { const f = trocken(i, d.p) ? '#B98D4F' : i % 3 ? '#5E8A4A' : '#7FA257'; return <g><ellipse cx={5} cy={7} rx={15} ry={10} fill="#5B4A24" opacity={0.25} /><circle r={13} fill={f} /><circle cx={-4} cy={-4} r={7} fill={ton(f, 0.18)} /></g>; }} />
    {bett.map((f, i) => <path key={i} d={bandform(f.p, Math.max(f.breite, jetzt[i].breite) + 34)} fill="#EAD7A2" />)}{bett.map((f, i) => <path key={i} d={bandform(f.p, f.breite)} fill="#C49A5E" />)}
    <g stroke="#9C7642" strokeWidth={3} fill="none" opacity={k}>{Array.from({length: 26}, (_, i) => <An key={i} p={bett[3].p} k={0.42 + i * 0.022} dreht versatz={(i % 2 ? 1 : -1) * 13}><path d="M-9 -6L0 3L8 -4M0 3L-2 10" /></An>)}</g>
    {jetzt.map((f, i) => <g key={i}><path d={bandform(f.p, f.breite)} fill="#2E86AB" /></g>)}{jetzt.map((f, i) => <g key={i} fill="none" stroke="#8FD0E3" strokeLinecap="round">{[-0.28, 0.02, 0.3].flatMap((v, j) => takt(t + j * 1.3, 9, 0.11).filter((q) => q.k > 0.27 && (q.k < 0.56 || i === 3)).map((q) => <An key={`${j}-${q.i}`} p={f.p} k={q.k} dreht versatz={v * f.breite}><path d="M-20 0Q0 -5 20 0" strokeWidth={Math.max(2, f.breite * 0.045)} /></An>))}</g>)}
    {jetzt.map((f, i) => { const rot = (i === 0 || i === 3) && k > 0, p = strecke(f.p).teil(0.6, 0.97), q = i === 3 ? p.map((v): P => [v[0], v[1] + 62]) : p; return <Bandschrift key={i} p={q} g={[62, 50, 50, 54][i]} dick={900} eng={0} f={i === 3 ? (rot ? '#A3200F' : '#4A3A1C') : 'white'}>{`${NAME[i]} ${euro(werte[i], {nachkomma: 0})}`}</Bandschrift>; })}
    <Text x={70} y={520} g={42} a="start" f="#EAF7FB" eng={0} dick={700}>Netto im Monat</Text><Text x={66} y={618} g={104} a="start">3.000 €</Text>
    <Text x={70} y={1036} g={28} a="start" f="#5B4A24" eng={0} dick={600}>Erfundenes Beispiel. Flussbreite = Betrag, braunes Bett = vorher</Text>
  </Bild>;
};
