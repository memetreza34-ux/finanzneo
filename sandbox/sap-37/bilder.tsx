import React from 'react';
import {Form, rund, Stil, Text, Verlauf} from '../../src/v2/form';
import {GRIFFE} from '../../src/v2/figur';
import {FORMEN, LEISE, Person} from '../../src/v2/gesicht';
import {ERWACHSEN, geste, HALTUNGEN, Leib} from '../../src/v2/leib';
import {zufall} from '../../src/v2/rechnen';
import {Arm, Bild} from '../design-09c2/v2';

const K = '#03110B', GELB = '#FFD23F';
const B: React.FC<{children: React.ReactNode; g: string}> = ({children, g}) => <Bild b={1920} h={1080} grund={g}>{children}</Bild>;
const z = (n: string) => zufall(n);

/** Ein Fenster mit etwas darin. art 0–5 */
const Fenster: React.FC<{x: number; y: number; b: number; h: number; art: number; an?: boolean}> = ({x, y, b, h, art, an}) => { const D = an ? '#7A4A12' : '#5E1518'; return <g transform={`translate(${x} ${y})`}>
  <path d={rund(0, 0, b, h, 6)} fill={an ? GELB : '#B8332E'} stroke={K} strokeWidth={6} />
  {art === 0 && <><path d={`M${b * 0.12} ${h}V${h * 0.62}H${b * 0.6}V${h}Z`} fill={D} /><circle cx={b * 0.36} cy={h * 0.45} r={h * 0.15} fill={D} /></>}
  {art === 1 && <><path d={`M${b * 0.66} 0V${h * 0.3}`} stroke={D} strokeWidth={6} /><path d={`M${b * 0.48} ${h * 0.45}L${b * 0.58} ${h * 0.26}H${b * 0.74}L${b * 0.84} ${h * 0.45}Z`} fill={D} /></>}
  {art === 2 && <><path d={`M${b * 0.2} ${h}V${h * 0.72}H${b * 0.42}V${h}Z`} fill={D} /><g fill={D}><ellipse cx={b * 0.22} cy={h * 0.5} rx={b * 0.1} ry={h * 0.2} transform={`rotate(-24 ${b * 0.22} ${h * 0.5})`} /><ellipse cx={b * 0.4} cy={h * 0.48} rx={b * 0.1} ry={h * 0.2} transform={`rotate(24 ${b * 0.4} ${h * 0.48})`} /></g></>}
  {art === 3 && <path d={`M0 0H${b * 0.34}Q${b * 0.28} ${h * 0.6} ${b * 0.14} ${h}H0ZM${b} 0H${b * 0.66}Q${b * 0.72} ${h * 0.6} ${b * 0.86} ${h}H${b}Z`} fill={D} />}
  {art === 4 && <><path d={rund(b * 0.3, h * 0.34, b * 0.52, h * 0.4, 5)} fill={D} /><path d={rund(b * 0.35, h * 0.4, b * 0.42, h * 0.28, 3)} fill={an ? '#FFF3C4' : '#E8756C'} /></>}
  <path d={`M${b / 2} 0V${h}`} stroke={K} strokeWidth={4} opacity={0.5} /></g>; };
const Karton: React.FC<{x: number; y: number; g?: number}> = ({x, y, g = 1}) => <g transform={`translate(${x} ${y}) scale(${g})`}><Form d={rund(-46, -72, 92, 72, 6)} f="#D69A55" s="#A96F35" /><path d="M-12 -72V-44H12V-72" fill="#F3D6A4" /></g>;

const RENATE: Person = {...FORMEN.oval, fein: true, haut: '#E2AE86', haar: '#E6E2DC', frisur: 'dutt', iris: '#5A7A2C', alter: 0.8, brille: 'rund', brilleF: '#B5452F', lippe: '#B9575A'};
const MANN: Person = {...FORMEN.kantig, fein: true, haut: '#D9A27A', haar: '#3B2A20', frisur: 'scheitel', iris: '#4B5B3A', alter: 0.5, bart: 'stoppeln'};
const TIM: Person = {...FORMEN.schmal, fein: true, haut: '#C98F66', haar: '#2A1B14', frisur: 'seite', iris: '#3F2B1C', alter: 0.35, bart: 'stoppeln'};
/** Titelbild A: Das ganze Haus wird weniger wert, und Renate isst Nudeln */
const Nudeln: React.FC = () => { const k = {...ERWACHSEN, h: 1500, kopf: 0.215}, wo: [number, number] = [1330, 1650], L: [number, number] = [1168, 838], R: [number, number] = [1492, 838]; return <B g="#4A1016"><Verlauf id="na" stufen={[[0, '#7A1D22'], [1, '#3A0B12']]} /><rect width={1920} height={1080} fill="url(#na)" />
  {[0, 1, 2, 3, 4, 5].map((r) => <path key={r} d={`M0 ${r * 216 - 20}H1920`} stroke="#2A070C" strokeWidth={9} opacity={0.5} />)}
  {[[80, 850], [330, 850], [580, 850]].map(([x, y], i) => <Fenster key={i} x={x} y={y} b={190} h={270} art={[3, 1, 2][i]} />)}
  <path d={rund(930, 70, 860, 930, 16)} fill="#F3E3C0" stroke={K} strokeWidth={12} /><clipPath id="nf"><path d={rund(968, 108, 784, 820, 6)} /></clipPath>
  <g clipPath="url(#nf)"><rect x={960} y={100} width={800} height={840} fill="#FFC94A" /><rect x={960} y={100} width={800} height={840} fill="#FFE49A" opacity={0.5} />
    <path d="M1600 100V210" stroke={K} strokeWidth={8} /><Form d="M1520 290Q1530 205 1600 205T1680 290Z" f="#E0493E" s="#A92F2B" /><path d={rund(1000, 190, 170, 220, 8)} fill="#8FC9C0" stroke={K} strokeWidth={8} /><path d="M1012 390L1070 300L1105 345L1130 315L1160 390Z" fill="#3E7C6B" />
    <Leib p={RENATE} wo={wo} k={k} kl={{oben: '#2E7D78', unten: '#2B3A55', kragen: '#F4EDE0'}} m={{...LEISE.freundlich, blick: [-0.5, 0.15]}} dreh={-0.1} zL={{p: L, winkel: 30, ell: -1}} zR={{p: R, winkel: 150, ell: 1}} gL={GRIFFE.haelt} gR={GRIFFE.haelt} schatten={false} ohneArme />
    <g stroke="#F6D679" strokeWidth={15} fill="none" strokeLinecap="round"><path d="M1200 800C1230 730 1290 790 1320 740S1400 790 1460 800M1220 805C1260 760 1300 750 1350 790S1420 740 1450 800M1240 790Q1330 700 1430 795" /><path d="M1200 800C1230 730 1290 790 1320 740S1400 790 1460 800" stroke="#D9A63A" strokeWidth={4} /></g><circle cx={1290} cy={768} r={24} fill="#D8432F" stroke={K} strokeWidth={6} /><circle cx={1385} cy={770} r={20} fill="#D8432F" stroke={K} strokeWidth={6} />
    <Form d="M1160 795H1500C1495 890 1430 935 1330 935S1165 890 1160 795Z" f="#F8F6EE" s="#CFC9B6" w={9} /><path d="M1172 838H1488" stroke="#3E86B5" strokeWidth={14} />
    <Leib p={RENATE} wo={wo} k={k} kl={{oben: '#2E7D78', unten: '#2B3A55'}} dreh={-0.1} zL={{p: L, winkel: 30, ell: -1}} zR={{p: R, winkel: 150, ell: 1}} gL={GRIFFE.haelt} gR={GRIFFE.haelt} schatten={false} nur="L" /><Leib p={RENATE} wo={wo} k={k} kl={{oben: '#2E7D78', unten: '#2B3A55'}} dreh={-0.1} zL={{p: L, winkel: 30, ell: -1}} zR={{p: R, winkel: 150, ell: 1}} gL={GRIFFE.haelt} gR={GRIFFE.haelt} schatten={false} nur="R" />
  </g><path d={rund(968, 108, 784, 820, 6)} fill="none" stroke={K} strokeWidth={10} /><Form d={rund(895, 925, 930, 62, 10)} f="#F3E3C0" s="#CBB68A" w={11} />
  <path d={rund(-30, 90, 850, 700, 30)} fill="#16050A" /><Text x={58} y={300} g={210} a="start">37 Mrd.</Text><Text x={58} y={500} g={210} a="start" f="#FF6B5E">weg.</Text><Text x={62} y={690} g={118} a="start" f={GELB}>Wer hat sie?</Text></B>; };

/** Titelbild B: der Verkäufer fährt mit dem Geld davon */
const Wagen: React.FC = () => { const k = {...ERWACHSEN, h: 1420, kopf: 0.245}, wo: [number, number] = [1290, 1775], f = {p: MANN, wo, k, kl: {oben: '#2F6F9F', unten: '#22304F', kragen: '#F4EDE0'}, dreh: -0.15, schatten: false}; return <B g="#F0A33A"><Verlauf id="wa" stufen={[[0, '#FFD766'], [1, '#EE8A34']]} /><rect width={1920} height={1080} fill="url(#wa)" />
  <Form d={rund(-60, 330, 780, 800, 20)} f="#F6F1E4" s="#D5C9AE" w={12} /><path d="M-60 830H720" stroke="#E0493E" strokeWidth={70} /><path d="M-60 795H720M-60 865H720" stroke={K} strokeWidth={7} />
  <Form d="M720 1130V330Q720 262 790 262H1560Q1650 262 1700 350L1900 770H1990V1130Z" f="#E0493E" s="#A92F2B" w={13} />
  <path d="M815 355H1530Q1580 355 1606 405L1760 745H815Z" fill="#1F3142" stroke={K} strokeWidth={12} /><clipPath id="wsc"><path d="M815 -200H1900V745H815Z" /></clipPath>
  <path d="M1400 745L1540 360" stroke="#34506A" strokeWidth={60} opacity={0.6} />
  <g clipPath="url(#wsc)"><Leib {...f} m={{...LEISE.verschmitzt, blick: [-0.2, 0.05]}} ohneArme /></g>
  <Form d="M720 1130V757H1830L1900 770V1130Z" f="#E0493E" s="#E0493E" kontur={null} /><path d="M790 745H1775" stroke={K} strokeWidth={34} strokeLinecap="round" /><path d="M795 745H1770" stroke="#C23C33" strokeWidth={16} strokeLinecap="round" />
  <Form d="M880 1060C780 940 850 840 965 800L930 715H1095L1060 800C1175 840 1245 940 1145 1060Q1010 1110 880 1060Z" f="#E9C27E" s="#B98A47" w={12} /><path d="M940 800H1085" stroke="#8C3B2B" strokeWidth={24} strokeLinecap="round" /><Text x={1012} y={1010} g={180} f="#6B4517">€</Text>
  <Arm a={[1230, 800]} e={[1215, 690]} h={[1035, 745]} b={104} f="#2F6F9F" s="#204F73" bund="#F4EDE0" griff="greift" gr={1.9} haut="#D9A27A" hautS="#B47E58" />
  <Form d={rund(1560, 850, 120, 34, 16)} f="#F3D9C9" s="#C9A08C" w={8} />
  <Text x={60} y={222} g={198} a="start" f="#1A1204">Er bekam dein Geld</Text></B>; };

/** Titelbild C: Der Geldberg, den es nie gab */
const Umriss: React.FC = () => { const R = [5, 4, 3, 2], bw = 232, bh = 158, k = {...ERWACHSEN, h: 650, kopf: 0.235}, wo: [number, number] = [330, 1010], H = HALTUNGEN.locker; return <B g="#123A5C"><Verlauf id="uc" stufen={[[0, '#0F2F52'], [1, '#3F8DB5']]} /><rect width={1920} height={1080} fill="url(#uc)" /><path d="M0 905H1920V1080H0Z" fill="#16324A" /><path d="M0 905H1920" stroke={K} strokeWidth={9} />
  <g fill="#FFFFFF" fillOpacity={0.07} stroke="white" strokeWidth={13} strokeDasharray="34 24" strokeLinecap="round">{R.flatMap((n, z) => new Array(n).fill(0).map((_, i) => { const x = 1255 - (n * bw) / 2 + i * bw + 8, y = 905 - (z + 1) * bh + 8; return <g key={`${z}${i}`}><path d={rund(x, y, bw - 16, bh - 16, 14)} /><path d={`M${x + 84} ${y}V${y + bh - 16}M${x + 132} ${y}V${y + bh - 16}`} strokeWidth={8} /></g>; }))}</g>
  <Leib p={TIM} wo={wo} k={k} kl={{oben: '#F2A33D', unten: '#22304F', schuhe: '#F4F4F0'}} H={H} dreh={0.35} schaut={0.6} m={{...LEISE.zweifelt, blick: [0.8, -0.1]}} {...geste('denkt', k, wo, H, 0.35)} />
  <Text x={60} y={195} g={205} a="start">37 Mrd. €</Text><Text x={64} y={325} g={122} a="start" f={GELB}>waren nie da?</Text></B>; };

/** Schlüsselbild: 73 Stockwerke mal 16 Wohnungen, genau gezählt. Ein Stockwerk ist gehandelt */
const Haus: React.FC = () => { const R = 73, C = 16, w = 27, h = 12.6, x0 = 1120, y0 = 92, hell = 31; return <B g="#0D1B2E"><Verlauf id="ha" stufen={[[0, '#0A1426'], [0.7, '#23406A'], [1, '#E08A4E']]} /><rect width={1920} height={1080} fill="url(#ha)" />
  {new Array(46).fill(0).map((_, i) => <circle key={i} cx={z(`sx${i}`) * 1920} cy={z(`sy${i}`) * 480} r={1.6 + z(`sr${i}`) * 2.2} fill="#DDE9FF" opacity={0.75} />)}
  <path d="M0 1030V800H130V700H300V850H420V760H560V880H700V650H820V840H960V1030ZM1640 1030V720H1760V620H1870V780H1920V1030Z" fill="#101C30" stroke={K} strokeWidth={7} />
  <path d="M0 1018H1920V1080H0Z" fill="#0B1410" /><path d="M0 1018H1920" stroke={K} strokeWidth={8} />
  <Form d={rund(x0 - 26, y0 - 34, C * w + 52, R * h + 42, [12, 12, 0, 0])} f="#21506B" s="#173A50" w={9} />
  {new Array(R * C).fill(0).map((_, i) => { const c = i % C, r = Math.floor(i / C), an = r === hell; return <rect key={i} x={x0 + c * w + 3} y={y0 + r * h} width={w - 6} height={h - 4} fill={an ? GELB : z(`w${i}`) > 0.72 ? '#8FC3D6' : '#3E7C97'} />; })}
  <rect x={x0 - 34} y={y0 + hell * h - 7} width={C * w + 68} height={h + 10} fill="none" stroke={GELB} strokeWidth={6} rx={5} />
  <path d={`M${x0 - 44} ${y0 + hell * h + 2}H930`} stroke={GELB} strokeWidth={6} />
  <Form d={rund(330, 392, 600, 190, 16)} f="#FFF6DC" s="#E5D3A0" w={8} /><Text x={630} y={476} g={72} f="#1A1204">≈ 1 Stockwerk</Text><Text x={630} y={542} g={34} dick={700} f="#5B4A1E" eng={-0.01}>so viel wurde auf Xetra gehandelt</Text>
  <Text x={110} y={170} g={60} a="start">73 Stockwerke × 16 Wohnungen</Text><Text x={110} y={232} g={38} a="start" dick={600} f="#BFD3E6" eng={-0.01}>1 Wohnung = 1 Million SAP-Aktien</Text>
  <Text x={110} y={1060} g={24} a="start" dick={600} f="#9DB3A8" eng={0}>Xetra, 29.01.2026: 15,8 Mio. gehandelte Aktien, Mehrfachhandel enthalten. Reiner Mengenvergleich</Text><Karton x={1040} y={1018} g={0.5} /><Karton x={1072} y={1018} g={0.42} /></B>; };
export const BILDER: Record<string, React.FC> = {nudeln: Nudeln, wagen: Wagen, umriss: Umriss, haus: Haus};
