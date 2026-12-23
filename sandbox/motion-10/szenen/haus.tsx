import React from 'react';
import {rund, Text} from '../../../src/v2/form';
import {skala} from '../../../src/v2/rechnen';
import {cent, euro, posten, Ziffern} from '../../../src/v2/rechnung';
import {traege} from '../../../src/v2/verbindung';
import {Verblassen} from '../../../src/v2/wandel';
import {auf, Bild, useT} from '../kern';

// LEBENDE RECHNUNG + EHRLICHER MASSSTAB, Short. Thema: Kaufnebenkosten. Welt: Architekturmodell aus Pappe, zwei Farben
const PREIS = 400000, BASIS = 1560, hoch = skala([0, PREIS], [0, 900]), X = 90, BR = 560;
const TEILE = [{text: 'Grunderwerbsteuer', satz: '6,5 %', ct: cent(PREIS * 0.065), ab: 1.0, f: '#E4572E'}, {text: 'Notar und Grundbuch', satz: '2 %', ct: cent(PREIS * 0.02), ab: 2.0, f: '#F0885F'}, {text: 'Makler', satz: '3,57 %', ct: cent(PREIS * 0.0357), ab: 3.0, f: '#B73D1B'}];
const D = 0.55;
export const HausKauf: React.FC = () => {
  const t = useT(), p = posten(TEILE, t, {dauer: D}), leer = auf(t, 5, 0.9), oben = BASIS - hoch(PREIS);
  // Das Dach hebt sich, die Platte schiebt sich darunter, das Dach setzt auf und federt kurz nach
  let y = oben; const platten = TEILE.map((z) => { const h = hoch(z.ct / 100), k = Math.min(1, Math.max(0, (t - z.ab) / D)), ziel = y - h; y -= h; return {...z, h, k, x: -760 * (1 - k) ** 2, y: ziel, ziel}; });
  const dachY = (s: number) => oben - TEILE.reduce((a, z) => a + (s >= z.ab + D - 0.02 ? hoch(z.ct / 100) : 0), 0), dach = traege((s) => [0, dachY(s)], t, {hz: 2.6, daempf: 0.32, fenster: 2})[1];
  const dachLage = Math.min(dach, dachY(t)) - TEILE.reduce((a, z) => { const k = Math.min(1, Math.max(0, (t - z.ab) / D)); return a + Math.sin(Math.min(1, k) * Math.PI) * 120; }, 0);
  return <Bild b={1080} h={1920} f="#EFE6D6">
    <path d="M0 1560H1080V1920H0Z" fill="#DDD0BA" /><path d={`M${X + BR} 1560L1080 1500V1560Z`} fill="#C9BA9F" opacity={0.6} /><path d={`M${X + BR} ${dachLage + 60}L${X + BR + 120} ${dachLage + 190}V1560H${X + BR}Z`} fill="#CFC0A6" opacity={0.55} />
    <rect x={X} y={oben} width={BR} height={BASIS - oben} fill="#FFFBF2" /><rect x={X + BR - 90} y={oben} width={90} height={BASIS - oben} fill="#EADFCB" />
    {[0, 1, 2].map((r) => [0, 1, 2].map((c) => { const fx = X + 56 + c * 160, fy = oben + 80 + r * 270; return r === 2 && c === 1 ? <g key={`${r}${c}`}><path d={`M${fx} ${BASIS}V${fy + 70}Q${fx} ${fy + 14} ${fx + 56} ${fy + 14}T${fx + 112} ${fy + 70}V${BASIS}Z`} fill="#27404E" /><circle cx={fx + 92} cy={fy + 160} r={7} fill="#F0C987" /></g> : <g key={`${r}${c}`}><rect x={fx} y={fy} width={112} height={150} fill="#27404E" /><path d={`M${fx} ${fy}h112v26h-112z`} fill="#16262F" /><path d={`M${fx + 56} ${fy}v150M${fx} ${fy + 74}h112`} stroke="#FFFBF2" strokeWidth={8} /><rect x={fx - 10} y={fy + 150} width={132} height={14} fill="#D8CAB0" /></g>; }))}
    <Text x={X + BR / 2} y={1640} g={44} f="#27404E" eng={0} dick={700}>Kaufpreis 400.000 €</Text>
    {platten.map((z) => z.k > 0 && <g key={z.text}><Verblassen k={leer} zu="umriss" f={z.f} w={5}><path transform={`translate(${z.x} 0)`} d={`M${X - 16} ${z.y}H${X + BR + 16}V${z.y + z.h}H${X - 16}Z`} fill={z.f} /></Verblassen></g>)}
    <g transform={`translate(0 ${dachLage})`}><path d={`M${X - 34} 0L${X + BR / 2} -210L${X + BR + 34} 0Z`} fill="#27404E" /><path d={`M${X + BR / 2} -210L${X + BR + 34} 0H${X + BR - 120}Z`} fill="#16262F" /><path d={`M${X + 90} -80V-190H${X + 150}V-120Z`} fill="#27404E" /><circle cx={X + BR / 2 - 10} cy={-80} r={34} fill="#FFFBF2" /></g>
    {platten.map((z, i) => { const k = auf(t, z.ab + D, 0.35), m = z.ziel + z.h / 2, ty = [590, 480, 330][i] + 40; return <g key={z.text} opacity={k}><path d={`M${X + BR + 20} ${m}L${X + BR + 52} ${m}L${X + BR + 76} ${ty}`} stroke={z.f} strokeWidth={5} fill="none" /><Text x={X + BR + 90} y={ty - 6} g={30} a="start" f="#27404E" eng={0} dick={700}>{i === 1 ? 'Notar, Grundbuch' : z.text}</Text><Text x={X + BR + 90} y={ty + 40} g={46} a="start" f={z.f} eng={-0.02}>{euro(z.ct)}</Text></g>; })}
    <Ziffern x={540} y={200} g={150} f="#27404E" alt={euro(cent(PREIS) + p.vorher)} neu={euro(cent(PREIS) + p.summe)} k={Math.min(1, p.seit / 0.4)} />
    <g opacity={leer}><Text x={540} y={1764} g={60} f="#B73D1B">48.280 € mehr, kein Zimmer mehr</Text></g><Text x={540} y={1868} g={28} f="#6B5F4B" eng={0} dick={600}>Rechenbeispiel Nordrhein-Westfalen · Höhen maßstäblich</Text>
  </Bild>;
};
