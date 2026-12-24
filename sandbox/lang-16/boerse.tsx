import React from 'react';
import {Form, Leuchtlinie, rund, Text, Verlauf} from '../../src/v2/form';
import {MIENEN} from '../../src/v2/gesicht';
import {Leib, schreite} from '../../src/v2/leib';
import {Arm, Bild} from '../design-09c2/v2';
import {BEN, LENA} from '../figur-11/szenen/koerper';
import {Zeile} from './kern';

// „Wo sind die Milliarden?“ SAP am 29.01.2026, Zahlen: recherche/T31.md
const VOR = 196.14, AUF = 179, NACH = 164.62, STUECK = 1167559048, GEHANDELT = 15846791, K = '#03110B', ROT = '#FF6B5E', GRUEN = '#2CF08F';
const de = (x: number, n = 2) => x.toLocaleString('de-DE', {minimumFractionDigits: n, maximumFractionDigits: n});
const mrd = (x: number) => de(x / 1e9, 1);
const Etikett: React.FC<{x: number; y: number; preis: number; rot?: boolean; g?: number; dreh?: number}> = ({x, y, preis, rot, g = 1, dreh = 0}) => <g transform={`translate(${x} ${y}) rotate(${dreh}) scale(${g})`}><path d="M0 -118V-330" stroke={K} strokeWidth={9} /><Form d="M-190 -50L-60 -140H60L190 -50V110H-190Z" f={rot ? '#F7D9D2' : '#FBF3DC'} s={rot ? '#D9A79C' : '#DCCDA6'} /><circle cy={-98} r={15} fill="#33505A" stroke={K} strokeWidth={6} /><Text x={0} y={42} g={78} f={rot ? '#B5221B' : '#1B2430'}>{de(preis)} €</Text><Text x={0} y={86} g={30} dick={700} eng={0} f="#5B5B52">eine Aktie</Text></g>;

const Turm: React.FC<{nach?: boolean}> = ({nach}) => (
  <Bild b={1920} h={1080} grund="#8FB7CF">
    <Verlauf id="a-h" stufen={[[0, '#5D8FB5'], [0.62, '#F0C9A0'], [1, '#F6DDB8']]} /><Verlauf id="a-g" stufen={[[0, '#2F6F7E'], [1, '#1E4C5C']]} />
    <rect width={1920} height={1080} fill="url(#a-h)" /><circle cx={330} cy={600} r={82} fill="#FFE9B8" />
    <path d="M0 860V640h150v-90h170v170h110v-120h150v260ZM1400 860V560h190v-80h140v170h190v210Z" fill="#7FA3B4" /><path d="M0 880V740h230v60h200v80ZM1480 880V700h180v80h260v100Z" fill="#5F8798" />
    <Form d={rund(640, 90, 640, 800, 10)} f="url(#a-g)" s="#17404E" />
    {new Array(77).fill(0).map((_, i) => { const x = 676 + (i % 11) * 52, y = 124 + Math.floor(i / 11) * 82, an = [3, 8, 14, 20, 29, 33, 41, 47, 52, 60, 66, 71].includes(i); return <path key={i} d={rund(x, y, 40, 58, 3)} fill={an ? '#FFD98A' : '#5FA9B5'} stroke={K} strokeWidth={4} />; })}
    <Form d={rund(850, 726, 220, 164, 6)} f="#A9DDE2" /><path d="M960 730V888" stroke={K} strokeWidth={6} />
    <path d="M0 888H1920V1080H0Z" fill="#40565E" stroke={K} strokeWidth={7} /><path d="M0 930H1920" stroke="#5C747C" strokeWidth={10} />
    <Leib p={LENA} wo={[430, 960]} k={{h: 290}} dreh={0.7} H={schreite(60, 70)} kl={{oben: '#FFB83F', unten: '#2F3E6B'}} m={MIENEN.ruhig} />
    <Leib p={BEN} wo={[1530, 960]} k={{h: 310}} dreh={-0.6} H={schreite(30, 70, undefined, -1)} kl={{oben: '#4C8FD6', unten: '#3A3F55'}} m={MIENEN.froh} />
    <Etikett x={960} y={420} preis={nach ? NACH : VOR} rot={nach} g={1.25} dreh={nach ? 5 : -2} />
    <Zeile q={nach ? 'SAP, Schlusskurs Xetra, 29.01.2026' : 'SAP, Schlusskurs Xetra, 28.01.2026'} />
  </Bild>
);
const Schein: React.FC<{x: number; y: number; d: number}> = ({x, y, d}) => <g transform={`translate(${x} ${y}) rotate(${d})`}><Form d={rund(-120, -56, 240, 112, 8)} f="#6CC58B" w={6} /><ellipse rx={56} ry={34} fill="#DDF5E2" stroke={K} strokeWidth={5} /><Text x={0} y={14} g={40} f="#12402A">€</Text></g>;
const Tausch: React.FC = () => (
  <Bild b={1920} h={1080} grund="#24443F">
    <Verlauf id="a-t" rund={[0.5, 0.45, 0.8]} stufen={[[0, '#2F6B60'], [1, '#12302C']]} /><rect width={1920} height={1080} fill="url(#a-t)" />
    <path d="M960 150V850" stroke="#8FD6BF" strokeWidth={5} strokeDasharray="4 24" strokeLinecap="round" opacity={0.6} />
    <Schein x={1000} y={672} d={-7} /><Schein x={1012} y={644} d={3} />
    <g transform="translate(925 376) rotate(5)"><Form d={rund(-130, -84, 260, 168, 8)} f="#FBF3DC" w={6} /><path d={rund(-114, -68, 228, 136, 4)} fill="none" stroke="#2F8F68" strokeWidth={5} strokeDasharray="10 7" /><Text x={0} y={18} g={48} f="#1B5A40">AKTIE</Text></g>
    <Arm a={[-60, 330]} e={[300, 300]} h={[690, 366]} b={150} f="#4C6FA8" s="#33507F" bund="#F4F7FA" griff="greift" gr={1.9} />
    <Arm a={[1980, 720]} e={[1600, 740]} h={[1196, 660]} b={150} f="#D9694F" s="#A9452F" bund="#F4F7FA" griff="greift" haut="#8F5C3C" hautS="#653C25" gr={1.9} spiegel />
    <Text x={250} y={600} g={46} dick={800}>gibt eine Aktie</Text><Text x={250} y={680} g={76} f={GRUEN}>+{de(NACH)} €</Text>
    <Text x={1660} y={340} g={46} dick={800}>gibt Geld</Text><Text x={1660} y={420} g={76} f="#FFC25A">−{de(NACH)} €</Text>
    <Zeile q="Beispiel: ein Handel zum Schlusskurs vom 29.01.2026, ohne Gebühren" />
  </Bild>
);
const Feld: React.FC<{alle?: boolean}> = ({alle}) => { const n = Math.round(STUECK / 1e6), spalte = Math.round(GEHANDELT / 1e6), sp = n / spalte; if (sp !== 73) throw new Error('Feld passt nicht'); return (
  <Bild b={1920} h={1080} grund="#0E2230">
    <Verlauf id="a-f" rund={[0.5, 0.4, 0.9]} stufen={[[0, '#173A4C'], [1, '#0A1924']]} /><rect width={1920} height={1080} fill="url(#a-f)" />
    {new Array(n).fill(0).map((_, i) => { const c = Math.floor(i / spalte), r = i % spalte, an = c === 36, f = an ? (alle ? ROT : '#FFC25A') : alle ? '#C9574D' : '#3E6B80'; return <circle key={i} cx={96 + c * 24} cy={318 + r * 34} r={an ? 11 : 8.5} fill={f} />; })}
    {!alle && <><Leuchtlinie d={rund(96 + 36 * 24 - 17, 298, 34, 550, 14)} f="#FFC25A" w={5} /><Text x={960} y={140} g={64}>Gehandelt: 16 Punkte</Text><Text x={960} y={208} g={36} dick={600} eng={0} f="#A9C9D6">1 Punkt = 1 Million Aktien, alle zusammen 1.168</Text></>}
    {alle && <><Text x={960} y={140} g={72}><tspan fill="#A9C9D6">1.168 Mio. Aktien × 31,52 € =</tspan> <tspan fill={ROT}>36,8 Mrd. €</tspan></Text><Text x={960} y={208} g={36} dick={600} eng={0} f="#A9C9D6">Der neue Preis gilt jetzt für jeden Punkt</Text></>}
    <Zeile q="SAP, 29.01.2026, nur Handel auf Xetra · Aktien ohne eigene Aktien, Stand 31.12.2025 · gerundet" />
  </Bild>
); };
const Nacht: React.FC = () => { const tage: [string, number][] = [['22.01.', 189.84], ['23.01.', 197.92], ['26.01.', 200.95], ['27.01.', 195.54], ['28.01.', VOR]], y = (p: number) => 860 - (p - 155) * 13.2, x = (i: number) => 230 + i * 190; return (
  <Bild b={1920} h={1080} grund="#F4EEDD">
    <rect width={1920} height={1080} fill="#F4EEDD" /><Verlauf id="a-n" stufen={[[0, '#16243F'], [1, '#2B3F66']]} /><rect x={1050} width={420} height={940} fill="url(#a-n)" />
    <path d="M1330 150a56 56 0 1 0 50 84a48 48 0 1 1 -50 -84Z" fill="#FFE9B8" />{[[1110, 130], [1200, 90], [1160, 260], [1420, 330]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={5} fill="#FFE9B8" />)}
    {[160, 180, 200].map((p) => <g key={p}><path d={`M160 ${y(p)}H1050M1470 ${y(p)}H1800`} stroke="#C9BEA3" strokeWidth={3} /><Text x={140} y={y(p) + 10} g={30} a="end" dick={700} eng={0} f="#7B7462">{p} €</Text></g>)}
    <path d={'M' + tage.map(([, p], i) => `${x(i)} ${y(p)}`).join('L')} fill="none" stroke="#1B2430" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
    {tage.map(([d], i) => <Text key={d} x={x(i)} y={925} g={28} dick={700} eng={0} f="#7B7462">{d}</Text>)}<Text x={1640} y={925} g={28} dick={700} eng={0} f="#7B7462">29.01.</Text>
    <circle cx={x(4)} cy={y(VOR)} r={17} fill="#1B2430" /><Text x={x(4) + 40} y={y(VOR) - 40} g={50} a="end" f="#1B2430">{de(VOR)} €</Text>
    <path d={`M1560 ${y(AUF)}L1700 ${y(NACH)}`} stroke="#B5221B" strokeWidth={9} strokeLinecap="round" /><circle cx={1560} cy={y(AUF)} r={17} fill="#B5221B" /><Text x={1610} y={y(AUF) - 36} g={50} f="#B5221B">{de(AUF)} €</Text><Text x={1730} y={y(NACH) + 62} g={40} f="#B5221B">{de(NACH)} €</Text>
    <path d={`M1080 ${y(VOR)}H1440M1080 ${y(AUF)}H1440`} stroke="#FFE9B8" strokeWidth={4} strokeDasharray="4 16" strokeLinecap="round" /><Text x={1260} y={(y(VOR) + y(AUF)) / 2 + 2} g={76}>−{mrd((VOR - AUF) * STUECK).replace(',0', '')} Mrd. €</Text><Text x={1260} y={(y(VOR) + y(AUF)) / 2 + 56} g={34} dick={600} eng={0} f="#C8D3EA">über Nacht</Text>
    <Zeile f="#1B2430" q="SAP, Xetra, Schlusskurse und erster Kurs am 29.01.2026 · Skala beginnt bei 155 €" />
  </Bild>
); };
const Treppe: React.FC = () => { const G: [number, number][] = [[164, 2], [160, 3], [150, 4], [130, 5], [100, 6]], X0 = 700; let x = X0; return (
  <Bild b={1920} h={1080} grund="#3A2C4E">
    <Verlauf id="a-k" stufen={[[0, '#2B2146'], [1, '#6E4A6B']]} /><rect width={1920} height={1080} fill="url(#a-k)" /><path d="M0 330H700V1080H0Z" fill="#4E3A63" stroke={K} strokeWidth={8} />
    {new Array(66).fill(0).map((_, i) => { const c = i % 22, r = Math.floor(i / 22); return <g key={i} transform={`translate(${24 + c * 30 + (r % 2) * 14} ${318 - (2 - r) * 34})`}><path d="M-14 6Q-14 -30 0 -30T14 6Z" fill={['#7E8FB8', '#B87E8F', '#8FB08A'][(i * 7) % 3]} stroke={K} strokeWidth={4} /><circle cy={-40} r={12} fill={['#F0BE96', '#8F5C3C', '#C98E62'][(i * 5) % 3]} stroke={K} strokeWidth={4} /></g>; })}
    <Text x={340} y={140} g={52}>Alle wollen raus</Text>
    {G.map(([p, n], i) => { const b = 78 + n * 27, sx = x, yy = 420 + (164 - p) * 7.2; x += b; return <g key={p}><path d={`M${sx} ${yy}H${sx + b}V1080H${sx}Z`} fill={['#3E8C6A', '#3A7F63', '#33705A', '#2A5C4C', '#21483D'][i]} stroke={K} strokeWidth={8} />{new Array(n).fill(0).map((_, j) => <g key={j} transform={`translate(${sx + b / 2 + (j - (n - 1) / 2) * 32} ${yy - 6})`}><path d="M-14 0Q-14 -36 0 -36T14 0Z" fill="#2CF08F" stroke={K} strokeWidth={4} /><circle cy={-46} r={12} fill="#F0BE96" stroke={K} strokeWidth={4} /></g>)}<Text x={sx + b / 2} y={yy - 84} g={46}>{p} €</Text></g>; })}
    <Text x={1240} y={210} g={52} f={GRUEN}>Wer nimmt sie, und für wie viel?</Text>
    <Zeile q="Gedankenexperiment, Gebote erfunden" />
  </Bild>
); };
const Begriff: React.FC = () => (
  <Bild b={1920} h={1080} grund="#FFFFFF"><rect width={1920} height={1080} fill="#FFFFFF" />
    <Text x={960} y={380} g={150} f="#0B1D16">Börsenwert</Text><path d="M590 432H1330" stroke="#BFF0D5" strokeWidth={26} />
    <Text x={960} y={620} g={84} f="#0B1D16">letzter Preis <tspan fill="#0E9F62">×</tspan> alle Aktien</Text>
    <Zeile f="#0B1D16" q="Hier gerechnet ohne eigene Aktien der Firma" />
  </Bild>
);
export const BILDER: Record<string, React.FC> = {a1: () => <Turm />, a2: () => <Turm nach />, a3: Tausch, a4: () => <Feld />, a5: () => <Feld alle />, a6: Begriff, a7: Nacht, a8: Treppe};
