import React from 'react';
import {Form, rund, Text, Verlauf} from '../../src/v2/form';
import {Leib} from '../../src/v2/leib';
import {MIENEN} from '../../src/v2/gesicht';
import {Arm, Bild} from '../design-09c2/v2';
import {LENA} from '../figur-11/szenen/koerper';
import {Bohrer} from '../lang-16/flowtex';

const K = '#03110B', B: React.FC<{children: React.ReactNode; g?: string}> = ({children, g = '#0B2A1E'}) => <Bild b={1920} h={1080} grund={g}>{children}</Bild>;
/** A = bisheriger Aufbau: dunkelgrün, Schrift links, Gegenstand rechts */
const Bisher: React.FC<{z1: string; z2: string; b?: number; children: React.ReactNode}> = ({z1, z2, b = 780, children}) => <B><Verlauf id="la" rund={[0.7, 0.4, 0.8]} stufen={[[0, '#0E4A33'], [1, '#04120C']]} /><rect width={1920} height={1080} fill="url(#la)" /><Text x={90} y={300} g={150} a="start">{z1}</Text><path d={rund(80, 370, b, 220, 26)} fill="#2CF08F" /><Text x={120} y={535} g={160} a="start" f="#04120C">{z2}</Text>{children}</B>;
const L1A: React.FC = () => <Bisher z1="SAP verliert" z2="37 Mrd. €"><g transform="translate(1400 640) rotate(-6) scale(1.7)"><Form d="M-190 -50L-60 -140H60L190 -50V110H-190Z" f="#FBF3DC" s="#DCCDA6" /><circle cy={-98} r={15} fill="#33505A" stroke={K} strokeWidth={6} /><Text x={0} y={58} g={82} f="#B5221B">−16 %</Text></g></Bisher>;

/** 1.168 Punkte = 1.168 Mio. Aktien, 16 davon gehandelt (recherche/T31.md) */
const L1B: React.FC = () => { const N = 1168, C = 46, D = 42, an = (c: number, r: number) => c >= 34 && c < 38 && r >= 10 && r < 14; return <B g="#2A0D10"><rect width={1920} height={1080} fill="#2A0D10" />
  {new Array(N).fill(0).map((_, i) => { const c = i % C, r = Math.floor(i / C); return an(c, r) ? null : <circle key={i} cx={15 + c * D} cy={20 + r * D} r={14} fill="#E2463C" />; })}
  <path d={rund(1397, 394, 236, 236, 44)} fill="#2A0D10" />{new Array(16).fill(0).map((_, i) => <circle key={i} cx={1443 + (i % 4) * 48} cy={440 + Math.floor(i / 4) * 48} r={21} fill="#FFD23F" />)}<path d={rund(1397, 394, 236, 236, 44)} fill="none" stroke="#FFD23F" strokeWidth={14} />
  <path d={rund(-30, 290, 1330, 440, 34)} fill="#120506" /><Text x={80} y={475} g={168} a="start" f="#FFD23F">Nur die gelben</Text><Text x={80} y={650} g={136} a="start">wurden gehandelt</Text></B>; };

/** Der Geldberg, den es nie gab */
const L1C: React.FC = () => { const R = [[5, 0], [4, 1], [3, 2], [2, 3]], bw = 232, bh = 158; return <B g="#2F7FB5"><Verlauf id="lc" stufen={[[0, '#1F6FA8'], [1, '#8FD0E8']]} /><rect width={1920} height={1080} fill="url(#lc)" /><path d="M0 900H1920V1080H0Z" fill="#E9C58B" stroke={K} strokeWidth={10} />
  <g fill="none" stroke="white" strokeWidth={13} strokeDasharray="34 24" strokeLinecap="round">{R.flatMap(([n, z]) => new Array(n).fill(0).map((_, i) => { const x = 1240 - (n * bw) / 2 + i * bw + 8, y = 900 - (z + 1) * bh + 8; return <g key={`${z}${i}`}><path d={rund(x, y, bw - 16, bh - 16, 12)} fill="white" fillOpacity={0.1} /><path d={`M${x + 84} ${y}v${bh - 16}M${x + 132} ${y}v${bh - 16}`} strokeWidth={8} strokeDasharray="16 16" /></g>; }))}</g>
  <Leib p={LENA} wo={[420, 985]} k={{h: 560}} dreh={0.7} schaut={0.8} H={{kopf: -14, neig: -3}} m={{...MIENEN.staunt, blick: [0.7, -0.7]}} kl={{oben: '#F2543D', unten: '#22304F'}} />
  <Text x={70} y={200} g={190} a="start">37 Mrd. €</Text><Text x={76} y={350} g={130} a="start" f="#FFE36B">waren nie da?</Text></B>; };

const L2A: React.FC = () => <Bisher z1="3.000 Maschinen" z2="erfunden"><Bohrer x={1360} y={960} g={1.18} /></Bisher>;
const L2B: React.FC = () => { const Pl: React.FC<{n: string; f: string}> = ({n, f}) => <g><Form d={rund(-560, -190, 1120, 380, 22)} f={f} w={12} />{[-500, 500].map((x) => <circle key={x} cx={x} r={26} fill="#8893A0" stroke={K} strokeWidth={9} />)}<Text x={0} y={104} g={300} eng={0.01} f="#1B2430">{n}</Text></g>; return <B g="#E0A02C"><Verlauf id="ld" stufen={[[0, '#F7BE45'], [1, '#C7831A']]} /><rect width={1920} height={1080} fill="url(#ld)" /><path d="M0 1000H1920" stroke={K} strokeWidth={12} opacity={0.5} />
  <g transform="translate(720 800) rotate(-9)"><Pl n="1047" f="#BFC8CE" /></g><g transform="translate(980 500) rotate(4)"><Pl n="1048" f="#FBFCFD" /></g>
  <Arm a={[2080, 1010]} e={[1900, 760]} h={[1545, 590]} b={230} f="#3F6C8F" s="#274A66" bund="#E3B04E" griff="greift" gr={2.7} />
  <Text x={70} y={190} g={158} a="start" f="#1A1204">Dieselbe Maschine</Text></B>; };
/** 1 von 12: knapp 300 von über 3.400 (recherche/T32.md) */
const L2C: React.FC = () => <B g="#22303A"><rect width={1920} height={1080} fill="#26343E" />{new Array(12).fill(0).map((_, i) => { const x = 250 + (i % 4) * 474, y = 505 + Math.floor(i / 4) * 250; return i === 6 ? null : <g key={i} transform={`translate(${x} ${y}) scale(0.54)`} fill="none" stroke="#DCE8EE" strokeWidth={13} strokeLinejoin="round" strokeDasharray="30 22" strokeLinecap="round"><path d="M230 -72H-370V-150H230" /><path d="M-360 -178L250 -342L262 -300L-348 -136Z" /><path d="M230 -72V-276H336L382 -170V-72Z" />{[-280, -170, 300].map((r) => <circle key={r} cx={r} cy={-46} r={44} />)}</g>; })}
  <Bohrer x={1190} y={764} g={0.6} /><Text x={70} y={225} g={186} a="start"><tspan fill="#FFC53D">Eine</tspan> davon ist echt</Text></B>;
export const LANG: Record<string, React.FC> = {l1a: L1A, l1b: L1B, l1c: L1C, l2a: L2A, l2b: L2B, l2c: L2C};
