import React from 'react';
import roh from '../../../reels/2026-12-07_bis_2026-12-13/reel-04_etf-nvidia/nvda-schluss.json';
import {achse, datum, schreibe, tag, veraenderung, verlauf, zeitachse, zeitreihe} from '../../../src/v2/daten';
import {Form, rund, Text} from '../../../src/v2/form';
import {pfad, zufall} from '../../../src/v2/rechnen';
import {Bild, Fuss, lauf} from '../../design-09c2/v2';
import {useT} from '../kern';

// Aktie: Die Leiterbahn auf einer Grafikkarte IST der Kursverlauf. Achse ab null, echte Schlusskurse, echte Abstände
// Der gespeicherte Wert vom 07.12. (129,13) wurde während des Handels geholt. Schlusskurs laut financialcontent.com: 130,87
const R = zeitreihe((roh as [string, number][]).map(([d, w]) => [d, d === '2026-12-07' ? 130.87 : w] as [string, number]), {luecke: 6}), Z = zeitachse('2026-06-08', '2026-12-07', [170, 960]), A = achse(R.werte, [1180, 700], {teile: 5}), ENDE = R.alle[R.alle.length - 1], V = veraenderung(R.hoch.wert, ENDE.wert);
const G = '#F0B94A', DRUCK = '#CFE8DC';
export const Kurs: React.FC = () => {
  const t = useT(), bis = t < 2.9 ? lauf(t, 0.5, 2.7, Z.von, R.hoch.tag) : lauf(t, 3.2, 4.6, R.hoch.tag, ENDE.tag), v = verlauf(R, bis, Z.x, A.p, {raste: true}), s = v.stand ?? R.alle[0], m = lauf(t, 4.7, 5.3), rot = bis > R.hoch.tag + 0.5;
  const hx = Z.x(R.hoch.tag), hy = A.p(R.hoch.wert), ey = A.p(ENDE.wert), f = rot ? '#FF6B62' : '#5CF5A9';
  return (
    <Bild grund="#0C4A3F">
      <defs><radialGradient id="ku-l" cx="0.3" cy="0.22" r="0.95"><stop offset="0" stopColor="#1C7A63" /><stop offset="0.55" stopColor="#0F5446" /><stop offset="1" stopColor="#062B26" /></radialGradient><linearGradient id="ku-c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#47525F" /><stop offset="0.5" stopColor="#242C37" /><stop offset="1" stopColor="#171D26" /></linearGradient></defs>
      <rect width={1080} height={1920} fill="url(#ku-l)" />
      {/* Nebenbahnen: Verzierung, bewusst dunkel und rechtwinklig, damit sie nicht wie Daten aussehen */}
      <g stroke="#0A3F36" strokeWidth={7} fill="none">{Array.from({length: 13}, (_, i) => <path key={i} d={`M${30 + i * 22} 0V${120 + i * 14}L${8 + i * 10} ${160 + i * 24}V${520 + i * 6}`} opacity={0.8} />)}{Array.from({length: 11}, (_, i) => <path key={`r${i}`} d={`M${1080} ${150 + i * 26}H${900 + i * 9}L${860 + i * 9} ${110 + i * 26}`} opacity={0.8} />)}</g>
      {/* Rechenchip: hier wird der Kurs angezeigt */}
      <g>{Array.from({length: 22}, (_, i) => <g key={i} fill={G}><rect x={222 + i * 30} y={196} width={14} height={34} rx={4} /><rect x={222 + i * 30} y={560} width={14} height={34} rx={4} /></g>)}{Array.from({length: 11}, (_, i) => <g key={i} fill={G}><rect x={172} y={246 + i * 28} width={34} height={13} rx={4} /><rect x={874} y={246 + i * 28} width={34} height={13} rx={4} /></g>)}</g>
      <Form d={rund(196, 222, 688, 346, 26)} f="url(#ku-c)" w={8} /><path d="M232 262Q232 252 246 252H420" stroke="white" opacity={0.35} strokeWidth={7} strokeLinecap="round" fill="none" />
      <circle cx={842} cy={264} r={13} fill="#0E131A" />
      <Text x={540} y={312} g={36} dick={700} eng={0.01} f="#AEBBC8">Nvidia-Aktie · {datum(s.tag)}</Text><Text x={540} y={448} g={136} f={rot ? '#FF8A80' : '#E9FFF4'} eng={-0.04}>{schreibe(s.wert, '$', {stellen: 2}).text}</Text><Text x={540} y={516} g={32} dick={600} eng={0} f="#8E9BA8">Schlusskurs an der Nasdaq</Text>
      {/* Skala als Aufdruck auf der Platine */}
      {A.marken.map((q) => <g key={q.wert}><path d={`M170 ${q.p}H960`} stroke={DRUCK} strokeWidth={q.wert ? 2.5 : 5} opacity={q.wert ? 0.28 : 0.8} /><Text x={150} y={q.p + 11} g={32} a="end" dick={700} eng={0} f={DRUCK}>{q.wert}{q.wert ? '' : ' $'}</Text></g>)}
      {Z.grenzen('monat').map((q) => <g key={q.tag}><path d={`M${q.x} 1180V1196`} stroke={DRUCK} strokeWidth={4} /><Text x={q.x} y={1236} g={30} dick={700} eng={0} f={DRUCK}>{q.name.slice(0, 3)}</Text></g>)}
      {/* Strom kommt aus dem Chip */}
      <path d={`M206 594V640L${Z.x(Z.von)} 676V${A.p(R.alle[0].wert)}`} stroke={G} strokeWidth={9} fill="none" strokeLinejoin="round" />
      {v.linien.map((l, i) => l.length > 1 && <g key={i} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={pfad(l)} stroke="#04231E" strokeWidth={24} /><path d={pfad(l)} stroke={G} strokeWidth={13} /><path d={pfad(l)} stroke="#FFF1C9" strokeWidth={4} /></g>)}
      {v.spitze && <g><circle cx={v.spitze[0]} cy={v.spitze[1]} r={34 + 5 * Math.sin(t * 18)} fill={f} opacity={0.28} /><circle cx={v.spitze[0]} cy={v.spitze[1]} r={15} fill={f} stroke="#04231E" strokeWidth={6} /></g>}
      {bis >= R.hoch.tag - 0.5 && <g opacity={lauf(t, 2.6, 2.9)}><circle cx={hx} cy={hy} r={14} fill="#0C4A3F" stroke="#FFF1C9" strokeWidth={6} /></g>}
      {m > 0 && <g><path d={`M${hx} ${hy}H1010`} stroke="#FFF1C9" strokeWidth={4} strokeDasharray="4 12" strokeLinecap="round" opacity={m} /><path d={`M1000 ${hy}V${hy + (ey - hy) * m}`} stroke="#FF6B62" strokeWidth={12} /><path d={`M978 ${ey - 24}L1000 ${ey + 2}L1022 ${ey - 24}`} stroke="#FF6B62" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={lauf(t, 5.1, 5.3)} />
        <g opacity={m}><path d={rund(200, 990, 620, 150, 22)} fill="#3A0F14" stroke="#FF6B62" strokeWidth={6} /><Text x={510} y={1054} g={50} f="#FFD9D5">{schreibe(V.prozent, '%', {stellen: 1}).text} seit dem Hoch</Text><Text x={510} y={1108} g={36} dick={600} eng={0} f="#FFB9B3">zurück bräuchte es {schreibe(V.noetig ?? 0, '%', {stellen: 1, plus: true}).text}</Text></g></g>}
      {[[60, 1262], [1020, 640]].map(([x, y]) => <g key={y}><circle cx={x} cy={y} r={26} fill={G} /><circle cx={x} cy={y} r={14} fill="#06201C" /></g>)}{Array.from({length: 9}, (_, i) => <rect key={i} x={300 + i * 62} y={622 + (zufall(`r${i}`) > 0.5 ? 0 : 6)} width={36} height={16} rx={4} fill="#1B2530" stroke="#9FB0BD" strokeWidth={3} />)}
      <Fuss wort={t < 2.9 ? 'Erst ging es rauf …' : t < 4.7 ? '… dann ging es runter.' : 'Der Weg zurück ist länger.'} quelle="Yahoo Finance, Financialcontent · Schlusskurse bis 07.12.2026" />
    </Bild>
  );
};
