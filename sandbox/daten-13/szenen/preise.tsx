import React from 'react';
import vpi from '../../../reels/2026-12-21_bis_2026-12-27/reel-01_inflation/vpi.json';
import {achse, datum, satzwechsel, schreibe, veraenderung, verlauf, zeitachse, zeitreihe} from '../../../src/v2/daten';
import {Text} from '../../../src/v2/form';
import {pfad} from '../../../src/v2/rechnen';
import {Bild, lauf} from '../../design-09c2/v2';
import {useT} from '../kern';

// Wirtschaft: bewusst schlicht. Helles Papier, eine Linie, keine Kulisse. Achse ist ein Ausschnitt und sagt das auch
const R = zeitreihe((vpi as [string, number][]).filter(([d]) => d >= '2020-01'), {luecke: 32}), Z = zeitachse('2020-01', '2026-11', [130, 850]), A = achse(R.werte, [1130, 520], {ausschnitt: true, von: 95, bis: 130}), am = (d: string) => R.alle.find((m) => m.datum === d)!, JETZT = am('2026-11'), VOR = am('2025-11'), JAHR = veraenderung(VOR.wert, JETZT.wert), W = satzwechsel(3.3, 2.6);
const T = '#1D2B3A', BLAU = '#1F5FA8', ROT = '#C8402F';
export const Preise: React.FC = () => {
  const t = useT(), v = verlauf(R, lauf(t, 0.4, 2.8, Z.von, Z.bis), Z.x, A.p, {raste: true}), s = v.stand!, k = lauf(t, 3.4, 4), z = lauf(t, 4, 4.6), x0 = Z.x(VOR.tag), x1 = Z.x(JETZT.tag), y0 = A.p(VOR.wert), y1 = A.p(JETZT.wert);
  return (
    <Bild grund="#F3EEE2">
      <rect width={1080} height={1920} fill="#F3EEE2" />
      <Text x={90} y={262} g={42} a="start" dick={700} eng={-0.01} f={T}>Was 2020 im Schnitt 100 € kostete,</Text><Text x={90} y={316} g={42} a="start" dick={700} eng={-0.01} f={T}>kostet im {datum(s.tag, 'monat')}</Text><Text x={84} y={446} g={138} a="start" f={BLAU} eng={-0.05}>{schreibe(s.wert, '€', {stellen: 2}).text}</Text>
      {A.marken.map((m) => <g key={m.wert}><path d={`M130 ${m.p}H850`} stroke={T} strokeWidth={m.wert === 100 ? 4 : 2} opacity={m.wert === 100 ? 0.6 : 0.16} /><Text x={114} y={m.p + 11} g={31} a="end" dick={600} eng={-0.02} f={T}>{m.wert}</Text></g>)}
      {/* Zickzack: Die Achse beginnt nicht bei null */}
      <path d="M130 1130V1152L114 1160L146 1172L130 1180V1196" stroke={T} strokeWidth={4} fill="none" strokeLinejoin="round" /><Text x={164} y={1188} g={27} a="start" dick={600} eng={0} f={T} o={0.75}>Achse beginnt bei {A.von}, nicht bei 0</Text>
      {Z.grenzen('jahr', 2).map((g) => <Text key={g.name} x={g.x} y={1240} g={31} dick={600} eng={0} f={T}>{g.name}</Text>)}
      {v.linien.map((l, i) => <path key={i} d={pfad(l)} stroke={BLAU} strokeWidth={11} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={1 - k * 0.55} />)}{v.spitze && <circle cx={v.spitze[0]} cy={v.spitze[1]} r={15} fill={BLAU} />}
      {k > 0 && <g><path d={pfad(R.alle.filter((m) => m.tag >= VOR.tag).map((m) => [Z.x(m.tag), A.p(m.wert)]))} stroke={ROT} strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={k} /><path d={`M${x0} ${y0}H${x1 + 34}`} stroke={ROT} strokeWidth={4} strokeDasharray="3 11" strokeLinecap="round" opacity={k} /><path d={`M${x1 + 34} ${y0}V${y0 + (y1 - y0) * k}`} stroke={ROT} strokeWidth={9} strokeLinecap="round" /><Text x={x1 + 54} y={(y0 + y1) / 2 + 13} g={42} a="start" dick={800} f={ROT} o={k}>{schreibe(JAHR.prozent, '%', {stellen: 1, plus: true}).text}</Text></g>}
      {z > 0 && <g opacity={z}><rect x={440} y={812} width={414} height={206} fill="#F3EEE2" /><Text x={850} y={846} g={36} a="end" dick={700} eng={-0.01} f={T}>Inflationsrate</Text><Text x={850} y={906} g={56} a="end" dick={800} f={T}>3,3 % → 2,6 %</Text><Text x={850} y={952} g={33} a="end" dick={600} eng={0} f={T}>September bis November</Text><Text x={850} y={1002} g={36} a="end" dick={800} eng={-0.01} f={T}>{W.text}</Text></g>}
      <Text x={540} y={1478} g={66} f={T}>{t < 3.4 ? 'Das Leben wurde teurer.' : t < 5 ? 'Die Inflation sinkt …' : '… teurer wird es trotzdem.'}</Text><Text x={540} y={1536} g={26} dick={600} eng={0} f={T} o={0.8}>Destatis, Verbraucherpreisindex (2020 = 100), Stand November 2026</Text><Text x={540} y={1602} g={34} dick={800} eng={0} f={T}>finanzneo</Text>
    </Bild>
  );
};
