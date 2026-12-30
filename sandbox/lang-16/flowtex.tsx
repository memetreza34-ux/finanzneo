import React from 'react';
import {Form, Lichtkegel, rund, Text, Verlauf} from '../../src/v2/form';
import {GRIFFE} from '../../src/v2/figur';
import {MIENEN} from '../../src/v2/gesicht';
import {Leib, schreite} from '../../src/v2/leib';
import {Arm, Bild} from '../design-09c2/v2';
import {BEN} from '../figur-11/szenen/koerper';
import {Zeile} from './kern';

// „Dieselbe Maschine“ FlowTex, Zahlen: recherche/T32.md. Nummern auf den Schildern sind erfunden
const K = '#03110B', GELB = '#F2B134';
/** Bohrgerät auf Lkw, etwa 760 × 360, Nullpunkt = Boden Mitte. leer = nur auf dem Papier. Die Schramme an der Tür ist auf jedem Bild dieselbe */
export const Bohrer: React.FC<{x: number; y: number; g?: number; nr?: string; leer?: boolean; f?: string}> = ({x, y, g = 1, nr, leer, f = GELB}) => {
  if (leer) return <g transform={`translate(${x} ${y}) scale(${g})`} fill="none" stroke="#5B4A33" strokeWidth={Math.max(9, 2.6 / g)} strokeLinejoin="round" strokeLinecap="round" opacity={0.75}><path d="M230 -72H-370V-150H230" /><path d="M-360 -178L250 -342L262 -300L-348 -136Z" /><path d="M230 -72V-276H336L382 -170V-72Z" />{[-280, -170, 300].map((r) => <circle key={r} cx={r} cy={-46} r={44} />)}</g>;
  return <g transform={`translate(${x} ${y}) scale(${g})`}>
    <ellipse cy={2} rx={420} ry={22} fill={K} opacity={0.3} />
    <Form d={rund(-370, -150, 610, 80, 8)} f="#5C6670" />
    <Form d="M-360 -178L250 -342L262 -300L-348 -136Z" f="#B9C3C9" /><path d="M-330 -164L240 -318" stroke={K} strokeWidth={7} strokeDasharray="6 22" /><Form d="M-372 -196L-316 -212L-298 -146L-354 -130Z" f="#8893A0" />
    <Form d="M60 -300L176 -332L190 -280L74 -248Z" f="#D9534A" />
    <Form d="M230 -72V-262Q230 -276 244 -276H330Q344 -276 350 -262L382 -170V-72Z" f={f} /><path d="M262 -252H322L346 -178H262Z" fill="#A9DDE2" stroke={K} strokeWidth={6} />
    <path d="M268 -128l34 -16l-10 18l40 -20" stroke="#7A4310" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {[-280, -170, 300].map((r) => <g key={r}><circle cx={r} cy={-46} r={48} fill="#2A3036" stroke={K} strokeWidth={8} /><circle cx={r} cy={-46} r={19} fill="#B9C3C9" stroke={K} strokeWidth={6} /></g>)}
    {nr && <g transform="translate(-20 -110)"><Form d={rund(-104, -32, 208, 64, 6)} f="#F4F7FA" w={6} /><Text x={0} y={16} g={42} eng={0.02} f="#1B2430">{nr}</Text></g>}
  </g>;
};
const Erde: React.FC<{id: string; h?: string; b?: string; boden?: string; y?: number}> = ({id, h = '#86B6CC', b = '#DCE6D8', boden = '#8B6A48', y = 780}) => <><Verlauf id={id} stufen={[[0, h], [1, b]]} /><rect width={1920} height={1080} fill={`url(#${id})`} /><path d={`M0 ${y}H1920V1080H0Z`} fill={boden} stroke={K} strokeWidth={8} /></>;
const Liste: React.FC<{x: number; y: number; g?: number; n: string[]; ab: number; dreh?: number}> = ({x, y, g = 1, n, ab, dreh = 0}) => <g transform={`translate(${x} ${y}) rotate(${dreh}) scale(${g})`}><Form d={rund(-150, -20, 300, 90 + n.length * 74, 8)} f="#8A5634" /><Form d={rund(-130, 14, 260, 40 + n.length * 74, 4)} f="#FBF7EC" w={5} /><Form d={rund(-50, -40, 100, 44, 8)} f="#B9C3C9" w={6} />{n.map((s, i) => <g key={s}><Text x={-104} y={78 + i * 74} g={42} a="start" eng={0} f="#1B2430">{s}</Text>{i < ab && <path d={`M66 ${62 + i * 74}l18 20l34 -44`} fill="none" stroke="#0E8F5A" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />}</g>)}</g>;
const Pruefer: React.FC = () => (
  <Bild b={1920} h={1080} grund="#86B6CC"><Erde id="b1" /><path d="M0 780V690L300 610L620 700L960 640L1300 710L1640 620L1920 690V780Z" fill="#7FA07E" />
    <Bohrer x={760} y={900} g={1.75} nr="1047" />
    <Leib p={{...BEN, brille: 'halb'}} wo={[1610, 1000]} k={{h: 640}} dreh={-0.5} schaut={-0.4} m={{...MIENEN.ruhig, blick: [-0.7, 0.4]}} kl={{oben: '#4A5F7F', unten: '#2F3748', saum: 0.2}} zL={{p: [1510, 740], winkel: -150}} zR={{p: [1650, 700], winkel: -160}} gL={GRIFFE.greift} gR={GRIFFE.greift} hut={<g><Form d="M-128 -52Q-130 -186 0 -190Q130 -186 128 -52Z" f="#F4F7FA" /><path d={rund(-150, -68, 300, 32, 16)} fill="#F4F7FA" stroke={K} strokeWidth={8} /></g>} zwischen={<Liste x={1560} y={620} g={0.72} n={['1047', '1048', '1049']} ab={1} dreh={-6} />} />
    <Zeile q="Nachgestellt, Nummern erfunden" /></Bild>
);
const Schild: React.FC = () => (
  <Bild b={1920} h={1080} grund="#141B2E"><Verlauf id="b2" stufen={[[0, '#C98E2A'], [1, '#8F5F14']]} /><rect width={1920} height={1080} fill="url(#b2)" /><path d="M0 170H1920M0 930H1920" stroke={K} strokeWidth={10} opacity={0.6} />{[120, 520, 1400, 1800].flatMap((x) => [110, 990].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={22} fill="#6E4A12" stroke={K} strokeWidth={6} />))}
    <path d="M1240 300l150 -74l-40 86l190 -104" stroke="#5A3208" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <rect x={520} y={420} width={700} height={270} rx={12} fill="#5F3F0E" /><g transform="translate(760 640) rotate(-13)"><Form d={rund(-350, -125, 700, 250, 14)} f="#E3E8EC" /><Text x={0} y={52} g={150} eng={0.02} f="#1B2430">1047</Text></g>
    <g transform="translate(1010 480) rotate(3)"><Form d={rund(-350, -125, 700, 250, 14)} f="#F8FAFC" />{[-305, 305].map((x) => <circle key={x} cx={x} r={18} fill="#8893A0" stroke={K} strokeWidth={6} />)}<Text x={0} y={52} g={150} eng={0.02} f="#1B2430">1048</Text></g>
    <Lichtkegel von={[200, -200]} a={[400, 1080]} b={[1700, 700]} o={0.22} /><rect width={1920} height={1080} fill="#0B1226" opacity={0.16} />
    <Arm a={[1980, 1060]} e={[1760, 760]} h={[1395, 520]} b={170} f="#3F6C8F" s="#274A66" bund="#E3B04E" griff="greift" gr={2} />
    <Zeile q="Nachgestellt · Schildertausch: Heck 2006, zitiert nach Joswowitz 2024" /></Bild>
);
const Dreimal: React.FC = () => { const o: [string, string, string, string][] = [['1047', '#86B6CC', '#DCE6D8', '#8B6A48'], ['1048', '#B7A9C9', '#F2D3B4', '#6F6A58'], ['1049', '#7F98A8', '#C9D3D8', '#59646A']]; return (
  <Bild b={1920} h={1080} grund="#10181C">{o.map(([nr, h, b, e], i) => <g key={nr} transform={`translate(${i * 640} 0)`}><clipPath id={`b3c${i}`}><rect width={640} height={1080} /></clipPath><g clipPath={`url(#b3c${i})`}><Verlauf id={`b3${i}`} stufen={[[0, h], [1, b]]} /><rect width={640} height={1080} fill={`url(#b3${i})`} />
      {i === 0 && <path d="M0 640L200 540L420 620L640 560V700H0Z" fill="#7FA07E" />}{i === 1 && <path d="M60 680V470h200v-70h60v70h240v210Z" fill="#8E7B9E" />}{i === 2 && <g stroke="#51646F" strokeWidth={12}>{[0, 1, 2, 3, 4, 5, 6].map((j) => <path key={j} d={`M${j * 110} 330V680`} />)}<path d="M0 420H640" /></g>}
      <path d="M0 680H640V1080H0Z" fill={e} stroke={K} strokeWidth={8} /><Bohrer x={315} y={800} g={0.78} nr={nr} /><g transform="translate(96 150)"><circle r={52} fill="#0E8F5A" stroke={K} strokeWidth={7} /><path d="M-24 2l16 20l32 -42" fill="none" stroke="white" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" /></g></g></g>)}
    <path d="M640 0V1080M1280 0V1080" stroke="#F4EEDD" strokeWidth={14} /><rect y={980} width={1920} height={100} fill="#10181C" opacity={0.8} /><Zeile q="Nachgestellt, Orte und Nummern erfunden" /></Bild>
); };
const Buch: React.FC = () => { const N = 129, E = 12, C = 15; return (
  <Bild b={1920} h={1080} grund="#6B4426"><Verlauf id="b4" rund={[0.5, 0.4, 0.8]} stufen={[[0, '#9A683E'], [1, '#4E2F18']]} /><rect width={1920} height={1080} fill="url(#b4)" /><path d={rund(116, 66, 1720, 940, 10)} fill={K} opacity={0.35} /><Form d={rund(100, 46, 1720, 930, 8)} f="#F6EFDC" /><path d="M960 50V972" stroke="#CDBF9C" strokeWidth={5} opacity={0.5} />
    <Text x={170} y={140} g={62} a="start" f="#1B2430">1991 in den Büchern: 129</Text><Text x={1750} y={140} g={62} a="end" f="#B5691A">wirklich da: 12</Text>
    {new Array(N).fill(0).map((_, i) => { const c = i % C, r = Math.floor(i / C); return <Bohrer key={i} x={212 + c * 107} y={266 + r * 82} g={i < E ? 0.128 : 0.115} leer={i >= E} />; })}
    <Zeile q="Heck 2006, zitiert nach Joswowitz, Junior Management Science 9(4), 2024" /></Bild>
); };
const Kreis: React.FC = () => { const P: React.FC<{d: string; f: string; w: number}> = ({d, f, w}) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={K} strokeWidth={w + 14} /><path d={d} stroke={f} strokeWidth={w} /></g>, Tuer: React.FC<{x: number; n: string; f: string}> = ({x, n, f}) => <g><Form d={rund(x - 190, 392, 380, 96, 8)} f={f} /><Text x={x} y={462} g={64}>{n}</Text></g>; return (
  <Bild b={1920} h={1080} grund="#6F98AE"><Verlauf id="b5" stufen={[[0, '#6F98AE'], [1, '#D8E0D6']]} /><rect width={1920} height={1080} fill="url(#b5)" /><path d="M0 900H1920V1080H0Z" fill="#4C565B" stroke={K} strokeWidth={8} />
    {/* Leasingfirma oben, eigenes Haus */}
    <P d="M1180 200H1560V470" f="#4FB37C" w={50} /><P d="M740 200H360V470" f="#C4524A" w={18} /><path d="M1540 320l20 28l20 -28M344 340l16 -26l16 26" fill="none" stroke="white" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    <Form d={rund(730, 50, 460, 250, 8)} f="#4A6FA5" /><Text x={960} y={128} g={58}>Leasingfirma</Text>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={rund(768 + i * 80, 168, 62, 90, 4)} fill="#A9DDE2" stroke={K} strokeWidth={5} />)}
    <Text x={1620} y={300} g={42} a="start" f="#1B2430">Kaufpreis,</Text><Text x={1620} y={350} g={42} a="start" f="#1B2430">sofort</Text><Text x={310} y={300} g={42} a="end" f="#1B2430">Raten,</Text><Text x={310} y={350} g={42} a="end" f="#1B2430">jeden Monat</Text>
    {/* Zwei Schilder, ein Haus. Die Vorderwand ist offen */}
    <Form d={rund(130, 440, 1660, 462, 8)} f="#C9B79C" /><path d={rund(180, 520, 1560, 376, 4)} fill="#4A3A35" stroke={K} strokeWidth={8} /><path d="M184 830H1736V892H184Z" fill="#7C5A3E" />{[520, 960, 1400].map((x) => <Lichtkegel key={x} von={[x, 524]} a={[x - 150, 830]} b={[x + 150, 830]} o={0.35} />)}
    <Tuer x={360} n="FlowTex" f="#C98A3A" /><Tuer x={1560} n="KSK" f="#2F8F68" />
    <g transform="translate(1500 830)">{[0, 1, 2].map((i) => <Form key={i} d={rund(-80 + i * 6, -44 - i * 40, 150, 40, 5)} f="#6CC58B" w={6} />)}</g><g transform="translate(400 830)">{[0].map((i) => <Form key={i} d={rund(-80, -44, 150, 40, 5)} f="#6CC58B" w={6} />)}</g>
    <Leib p={{haut: '#F0BE96', haar: '#5A5148', frisur: 'glatt', kiefer: 0.7, alter: 0.4}} wo={[960, 870]} k={{h: 320, bauch: 0.12}} dreh={-0.7} H={schreite(40, 80, undefined, -1)} kl={{oben: '#3C3550', unten: '#272238', kragen: '#F4F7FA'}} m={MIENEN.froh} zL={{p: [860, 730]}} zR={{p: [880, 740]}} zwischen={<Form d={rund(790, 690, 130, 80, 6)} f="#6CC58B" w={6} />} />
    <Zeile q="Vereinfacht nach Lenz 2012 (bei Joswowitz 2024) und Tagesspiegel, 24.09.2003 · Haus als Sinnbild" /></Bild>
); };
const Monat: React.FC = () => (
  <Bild b={1920} h={1080} grund="#3B3326"><Verlauf id="b6" stufen={[[0, '#5A4C38'], [1, '#2C251B']]} /><rect width={1920} height={1080} fill="url(#b6)" /><path d={rund(86, 56, 1190, 930, 10)} fill={K} opacity={0.35} /><Form d={rund(70, 40, 1190, 930, 8)} f="#F6EFDC" /><path d={rund(70, 40, 1190, 120, 8)} fill="#B4473F" stroke={K} strokeWidth={7} /><Text x={665} y={122} g={64}>Ein Monat</Text>
    {new Array(30).fill(0).map((_, i) => { const x = 104 + (i % 6) * 188, y = 184 + Math.floor(i / 6) * 154, zwei = [6, 15, 24].includes(i); return <g key={i}><path d={rund(x, y, 176, 142, 4)} fill="#FFFDF5" stroke="#CDBF9C" strokeWidth={4} /><Text x={x + 14} y={y + 34} g={28} a="start" dick={700} eng={0} f="#9A8F76">{i + 1}</Text>{zwei ? <><Bohrer x={x + 78} y={y + 78} g={0.15} leer /><Bohrer x={x + 100} y={y + 132} g={0.15} leer /></> : <Bohrer x={x + 90} y={y + 118} g={0.2} leer />}</g>; })}
    <Text x={1590} y={270} g={40} dick={700} eng={0} f="#E9DCC0">Geldbedarf am Ende</Text><Text x={1590} y={350} g={72}>ab 50 Mio. DM</Text><Text x={1590} y={450} g={40} dick={700} eng={0} f="#E9DCC0">Preis je Maschine</Text><Text x={1590} y={530} g={72}>1,5 Mio. DM</Text><path d="M1370 590H1810" stroke="#E9DCC0" strokeWidth={6} /><Text x={1590} y={730} g={150} f={GELB}>33</Text><Text x={1590} y={790} g={40} dick={700} eng={0} f="#E9DCC0">neue Maschinen im Monat</Text>
    <Zeile q="Eigene Rechnung mit 1,5 Mio. DM je Gerät, falls alles aus Verkäufen käme · Bedarf 50 bis 60 Mio. DM: Tagesspiegel, 24.09.2001" /></Bild>
);
export const BILDER: Record<string, React.FC> = {b1: Pruefer, b2: Schild, b3: Dreimal, b4: Buch, b5: Kreis, b6: Monat};
