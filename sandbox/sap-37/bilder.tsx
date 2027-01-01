import React from 'react';
import {Form, rund, Stil, Text, Verlauf} from '../../src/v2/form';
import {FORMEN, Kopf, LEISE, Person} from '../../src/v2/gesicht';
import {zufall} from '../../src/v2/rechnen';
import {Bild} from '../design-09c2/v2';

const K = '#03110B', GELB = '#FFD23F', ROT = '#E2463C';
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

/** Titelbild A: ein Stockwerk macht den Preis für das ganze Haus */
const Stock: React.FC = () => { const fx = 860, bw = 124, sw = 150, sh = 156, hell = 3; return <B g="#1B0C1E"><Verlauf id="sa" stufen={[[0, '#160A24'], [1, '#6B1F2E']]} /><rect width={1920} height={1080} fill="url(#sa)" />
  <path d="M0 1080V760H110V650H250V820H360V700H520V880H640V780H860V1080Z" fill="#120616" opacity={0.75} />
  <Form d="M820 -40H1960V1120H820Z" f="#7C2026" s="#5A1419" w={10} />
  {new Array(7).fill(0).map((_, r) => <g key={r}>{r === hell && <rect x={800} y={r * sh - 12} width={1160} height={sh + 4} fill="#FFB52E" stroke={K} strokeWidth={9} />}{new Array(7).fill(0).map((_, c) => <Fenster key={c} x={fx + c * sw} y={r * sh + 14} b={bw} h={106} art={r === hell ? [3, 0, 4, 1, 0, 2, 3][c] : Math.floor(z(`f${r}-${c}`) * 5.9)} an={r === hell} />)}</g>)}
  <Text x={60} y={240} g={198} a="start">37 Mrd.</Text><Text x={60} y={440} g={186} a="start" f="#FF6B5E">weg</Text>
  <Text x={60} y={640} g={88} a="start" f={GELB}>Hier wurde</Text><Text x={60} y={735} g={88} a="start" f={GELB}>verkauft</Text>
  <path d="M700 620C750 600 765 570 776 552" fill="none" stroke={GELB} strokeWidth={20} strokeLinecap="round" /><path d="M736 560L786 534L796 590" fill="none" stroke={GELB} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" /></B>; };

const MANN: Person = {...FORMEN.kantig, fein: true, haut: '#D9A27A', haar: '#3B2A20', frisur: 'scheitel', iris: '#4B5B3A', alter: 0.55, bart: 'stoppeln'};
/** Titelbild B: der Verkäufer fährt mit dem Geld davon */
const Wagen: React.FC = () => <B g="#F0A33A"><Verlauf id="wa" stufen={[[0, '#F7C65B'], [1, '#EE8A34']]} /><rect width={1920} height={1080} fill="url(#wa)" />
  <g fill="#D9772C" opacity={0.55}><path d="M0 850V420H190V560H330V360H520V850ZM1700 850V500H1920V850Z" /></g>
  <path d="M0 850H1920V1080H0Z" fill="#3A3F4B" /><path d="M0 850H1920" stroke={K} strokeWidth={10} /><path d="M40 985H330M520 985H810M1000 985H1290M1480 985H1770" stroke="#F4E3B0" strokeWidth={16} />
  <Form d={rund(-60, 330, 1010, 560, 24)} f="#F6F1E4" s="#D5C9AE" w={11} /><path d="M-60 720H950" stroke="#E0493E" strokeWidth={54} /><path d="M-60 693H950M-60 747H950" stroke={K} strokeWidth={6} />
  <Form d="M950 890V300Q950 250 1000 250H1420Q1490 250 1530 320L1640 560H1760Q1830 560 1830 640V890Z" f="#E0493E" s="#A92F2B" w={11} />
  <path id="sch" d="M1020 320H1400Q1440 320 1462 362L1560 570H1020Z" fill="#26384A" stroke={K} strokeWidth={10} />
  <clipPath id="wsc"><path d="M1020 -200H1700V570H1020Z" /></clipPath>
  <g clipPath="url(#wsc)"><Form d="M1060 640C1060 540 1130 515 1230 515S1400 540 1410 640Z" f="#35607D" s="#234358" /><g transform="translate(1235 425) scale(0.98)"><Stil w={6}><Kopf p={MANN} m={{...LEISE.verschmitzt, blick: [-0.3, 0.1]}} dreh={-0.25} /></Stil></g></g>
  <path d="M1020 570H1560" stroke={K} strokeWidth={12} />
  <Form d="M1180 790C1120 700 1180 600 1260 560L1235 505H1375L1350 560C1430 600 1490 700 1430 790Q1305 830 1180 790Z" f="#E9C27E" s="#B98A47" w={10} /><path d="M1245 562H1365" stroke="#8C3B2B" strokeWidth={18} strokeLinecap="round" /><Text x={1305} y={745} g={140} f="#6B4517">€</Text>
  <circle cx={1795} cy={700} r={30} fill="#FFF2B8" stroke={K} strokeWidth={9} />
  {[260, 1560].map((x) => <g key={x}><circle cx={x} cy={890} r={104} fill="#1B1E25" stroke={K} strokeWidth={10} /><circle cx={x} cy={890} r={46} fill="#C9CED6" stroke={K} strokeWidth={8} /></g>)}
  <Text x={60} y={225} g={206} a="start" f="#1A1204">Er hat dein Geld</Text></B>;

/** Schlüsselbild: 73 Stockwerke mal 16 Wohnungen, genau gezählt. Ein Stockwerk ist gehandelt */
const Haus: React.FC = () => { const R = 73, C = 16, w = 27, h = 12.6, x0 = 1120, y0 = 92, hell = 31; return <B g="#0D1B2E"><Verlauf id="ha" stufen={[[0, '#0A1426'], [0.7, '#23406A'], [1, '#E08A4E']]} /><rect width={1920} height={1080} fill="url(#ha)" />
  {new Array(46).fill(0).map((_, i) => <circle key={i} cx={z(`sx${i}`) * 1920} cy={z(`sy${i}`) * 480} r={1.6 + z(`sr${i}`) * 2.2} fill="#DDE9FF" opacity={0.75} />)}
  <path d="M0 1030V800H130V700H300V850H420V760H560V880H700V650H820V840H960V1030ZM1640 1030V720H1760V620H1870V780H1920V1030Z" fill="#101C30" stroke={K} strokeWidth={7} />
  <path d="M0 1018H1920V1080H0Z" fill="#0B1410" /><path d="M0 1018H1920" stroke={K} strokeWidth={8} />
  <Form d={rund(x0 - 26, y0 - 34, C * w + 52, R * h + 42, [12, 12, 0, 0])} f="#21506B" s="#173A50" w={9} />
  {new Array(R * C).fill(0).map((_, i) => { const c = i % C, r = Math.floor(i / C), an = r === hell; return <rect key={i} x={x0 + c * w + 3} y={y0 + r * h} width={w - 6} height={h - 4} fill={an ? GELB : z(`w${i}`) > 0.72 ? '#8FC3D6' : '#3E7C97'} />; })}
  <rect x={x0 - 34} y={y0 + hell * h - 7} width={C * w + 68} height={h + 10} fill="none" stroke={GELB} strokeWidth={6} rx={5} />
  <path d={`M${x0 - 44} ${y0 + hell * h + 2}H930`} stroke={GELB} strokeWidth={6} />
  <Form d={rund(330, 392, 600, 190, 16)} f="#FFF6DC" s="#E5D3A0" w={8} /><Text x={630} y={476} g={72} f="#1A1204">1 Stockwerk</Text><Text x={630} y={542} g={34} dick={700} f="#5B4A1E" eng={-0.01}>an diesem Tag auf Xetra verkauft</Text>
  <Text x={110} y={170} g={60} a="start">73 Stockwerke × 16 Wohnungen</Text><Text x={110} y={232} g={38} a="start" dick={600} f="#BFD3E6" eng={-0.01}>1 Wohnung = 1 Million SAP-Aktien</Text>
  <Text x={110} y={1060} g={24} a="start" dick={600} f="#9DB3A8" eng={0}>Xetra, 29.01.2026: 15,8 Mio. gehandelte Aktien. Eigene Darstellung</Text><Karton x={1040} y={1018} g={0.5} /><Karton x={1072} y={1018} g={0.42} /></B>; };
export const BILDER: Record<string, React.FC> = {stock: Stock, wagen: Wagen, haus: Haus};
