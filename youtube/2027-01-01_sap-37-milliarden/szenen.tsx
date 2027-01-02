import React from 'react';
import {c, mix} from '../../src/shorts/kern';
import {blickfahrt} from '../../src/v2/kamera';
import {Arm} from '../../sandbox/design-09c2/v2';
import {mische} from '../../src/v2/gesicht';
import {ERWACHSEN, HALTUNGEN, lebt, Leib} from '../../src/v2/leib';
import {P} from '../../src/v2/rechnen';
import {Ziffern} from '../../src/v2/rechnung';
import {Form, rund, Text} from '../../src/v2/form';
import {AYO, Blatt, Buendel, Bueste, da, Dampf, GELB, GERDA, GRIFFE, Hunderter, Innen, JON, K, Kamera, Karton, KIM, Lampe, LARS, lauf, LEISE, MANN, Marke, MIRA, n, OTTO, PAPIER, Pflanze, plopp, RENATE, Schild, Schluessel, SELIN, Stil, TINTE, Topf, Turm, turmP, Verlauf, z} from './welt';

export type Plan = Record<'klaut' | 'danach' | 'mehr' | 'sap' | 'rund' | 'sieben' | 'verloren' | 'einem' | 'und' | 'niemand' | 'wo' | 'hin' | 'bei' | 'konto' | 'cent' | 'am' | 'gewinn' | 'dann' | 'verkauft' | 'stell' | 'jede' | 'zieht' | 'geld' | 'zwar' | 'einzieht' | 'der' | 'andere' | 'dabei' | 'dazu' | 'trotzdem' | 'vermoegen' | 'nehmen' | 'zehn' | 'gleich' | 'eine' | 'hundert' | 'also' | 'million' | 'naechsten' | 'diesmal' | 'neunzig' | 'jetzt' | 'weniger' | 'mensch' | 'zehntausend' | 'anderen' | 'hause' | 'nudeln' | 'ende', number>;
type S = React.FC<{s: number; T: Plan}>;
const wackel = (s: number, a: number, f = 1) => Math.sin(s * 2.3 * f) * a + Math.sin(s * 5.1 * f + 1) * a * 0.4;

// ─── 1 · Straßenbahn, Hüfthöhe: Der Hunderter wechselt nur die Tasche ───────────────────────────────────
export const Bahn: S = ({s, T}) => {
  const g0 = Math.max(0.35, T.klaut - 1.0), g1 = T.klaut + 0.15, g2 = T.danach + 0.1, k1 = lauf(s, g0, g1 - 0.15, 0, 1), k2 = lauf(s, g1, g2, 0, 1), k3 = lauf(s, g2 + 0.12, g2 + 0.7, 0, 1);
  const TA: P = [812, 640], TB: P = [1232, 690], ruhe: P = [1160, 850];
  const hand: P = s < g1 ? [mix(ruhe[0], TA[0] + 62, k1), mix(ruhe[1], TA[1] - 40, k1)] : [mix(mix(TA[0] + 62, TB[0] - 40, k2), ruhe[0] + 30, k3), mix(TA[1] - 40, TB[1] - 60, k2) - Math.sin(Math.PI * k2) * 120 + k3 * 210];
  const schein: P = s < g1 ? [TA[0], TA[1] - 26] : s < g2 + 0.12 ? [hand[0] + mix(-58, 62, k2), hand[1] + mix(20, 30, k2)] : [TB[0], TB[1] - 46 + k3 * 30];
  const b = blickfahrt(s, [{t: 0, x: 850, y: 600, z: 1.75}, {t: Math.max(g1 - 0.1, 0.6), x: 880, y: 590, z: 1.62, durch: true}, {t: g2 + 0.2, x: 1120, y: 600, z: 1.5, durch: true}, {t: T.sap + 0.2, x: 1040, y: 575, z: 1.2}]);
  const fahr = s * 620;
  return <Blatt g="#123B3C"><Kamera b={{...b, y: b.y + wackel(s, 3), dreh: wackel(s, 0.25, 0.7)}}>
    <rect x={-300} y={-300} width={2500} height={1700} fill="#2C6E6A" />
    <Innen d={rund(-200, -60, 2400, 520, 40)}><Verlauf id="ba" stufen={[[0, '#F7B267'], [1, '#F4845F']]} /><rect x={-300} y={-100} width={2600} height={600} fill="url(#ba)" />
      {n(14).map((i) => { const w = 150 + z(`hb${i}`) * 130, x = ((i * 230 - fahr * 0.45) % 3220 + 3220) % 3220 - 500, h = 140 + z(`hh${i}`) * 230; return <g key={i}><rect x={x} y={470 - h} width={w} height={h} fill={i % 2 ? '#8A3F5C' : '#A34E5F'} />{n(6).map((j) => <rect key={j} x={x + 22 + (j % 2) * 60} y={490 - h + Math.floor(j / 2) * 56} width={28} height={32} fill="#FFD08A" opacity={z(`hf${i}${j}`) > 0.4 ? 0.9 : 0.15} />)}</g>; })}
      {n(5).map((i) => { const x = ((i * 700 - fahr * 1.6) % 3500 + 3500) % 3500 - 600; return <rect key={i} x={x} y={-60} width={34} height={540} fill="#3B1F33" />; })}
      <path d="M100 -60L-60 460M180 -60L20 460M1500 -60L1340 460" stroke="white" strokeWidth={16} opacity={0.16} />
    </Innen>
    <path d={rund(-200, -60, 2400, 520, 40)} fill="none" stroke={K} strokeWidth={14} /><path d="M1010 -80V480" stroke={K} strokeWidth={46} /><path d="M1010 -80V480" stroke="#2C6E6A" strokeWidth={26} />
    <path d="M-300 560H2300" stroke="#1F504E" strokeWidth={16} /><path d="M-300 900H2300V1500H-300Z" fill="#1F504E" />
    {[90, 1760].map((x) => <g key={x}><Form d={rund(x - 190, 520, 380, 420, 46)} f="#E0493E" s="#A92F2B" /><path d={`M${x - 130} 600H${x + 130}`} stroke="#F3857B" strokeWidth={12} strokeLinecap="round" opacity={0.6} /></g>)}
    <path d="M1000 -200V1400" stroke={K} strokeWidth={42} /><path d="M1000 -200V1400" stroke="#F2C230" strokeWidth={26} /><path d="M994 -200V1400" stroke="#FFE58A" strokeWidth={6} />
    {/* Bestohlener: gelbe Jacke, schaut weg */}
    <g transform={`rotate(${wackel(s, 0.3)} 600 1800)`}><Leib p={LARS} wo={[600, 1950]} k={{...ERWACHSEN, h: 2250}} kl={{oben: '#F2B632', unten: '#2A3A5C'}} dreh={-0.2} zR={{p: [930, 1010], winkel: 80, ell: 1}} gR={GRIFFE.locker} schatten={false} ohneArme />
      <Form d="M400 250L330 900L470 920L500 420Z" f="#E0A322" w={12} />
      <path d="M600 260V960" stroke="#B97F1D" strokeWidth={9} /><path d="M600 260V960" stroke={K} strokeWidth={3} strokeDasharray="10 12" />
      {s < g1 && <g transform={`translate(${schein[0]} ${schein[1]}) rotate(${-82 + wackel(s, 1)})`}><Hunderter g={0.78} /></g>}
    </g>
    {/* Dieb: dunkler Pulli */}
    <g transform={`rotate(${wackel(s + 2, 0.25)} 1400 1800)`}><Leib p={MANN} wo={[1440, 1960]} k={{...ERWACHSEN, h: 2250}} kl={{oben: '#4A3A6B', unten: '#1E2438'}} dreh={0.1} schatten={false} ohneArme />
      <Form d="M1640 260Q1740 560 1690 980L1560 960Q1590 600 1540 420Z" f="#3E3060" w={12} /></g>
    <Arm a={[1215, 330]} e={[mix(1120, 1010, k2), mix(640, 500, k2)]} h={hand} b={116} f="#54437A" s="#3A2D57" griff={k1 > 0.75 && k3 < 0.4 ? 'greift' : 'offen'} gr={1.4} haut="#D9A27A" hautS="#B47E58" haelt={s >= g1 && s < g2 + 0.12 ? <g transform={`translate(62 0) rotate(${mix(92, 62, k2) + Math.sin(k2 * Math.PI * 2) * 10})`}><Hunderter g={0.56} bieg={Math.sin(k2 * Math.PI * 3) * 14} /></g> : undefined} />
    {s >= g2 + 0.12 && <g transform={`translate(${schein[0]} ${schein[1]}) rotate(${mix(-82, -96, k2) + Math.sin(k2 * Math.PI * 2) * 12})`}><Hunderter g={0.78} bieg={Math.sin(k2 * Math.PI * 3) * 14} /></g>}
    {/* Taschen liegen vor dem Schein */}
    <Form d={`M${TA[0] - 96} ${TA[1]}H${TA[0] + 92}L${TA[0] + 78} ${TA[1] + 210}Q${TA[0]} ${TA[1] + 236} ${TA[0] - 82} ${TA[1] + 210}Z`} f="#E8A928" s="#C4861A" w={11} /><path d={`M${TA[0] - 80} ${TA[1] + 26}H${TA[0] + 76}`} stroke="#9C6912" strokeWidth={6} strokeDasharray="16 12" />
    <Form d={`M${TB[0] - 90} ${TB[1]}H${TB[0] + 104}L${TB[0] + 92} ${TB[1] + 200}H${TB[0] - 74}Z`} f="#433463" s="#32264C" w={11} /><path d={`M${TB[0] - 74} ${TB[1] + 26}H${TB[0] + 88}`} stroke="#7C68A8" strokeWidth={6} strokeDasharray="16 12" />
    <Marke x={TA[0] - 175} y={TA[1] - 130} text="−100 €" g={72} f="#FF8A80" k={plopp(s, g1 + 0.1)} /><Marke x={TB[0] + 260} y={TB[1] - 150} text="+100 €" g={72} f="#7DF0A8" k={plopp(s, T.danach + 0.35)} />
  </Kamera></Blatt>;
};

// ─── 2 · Turm in Untersicht: ein neuer Preis, überall geht Licht aus ─────────────────────────────────────
export const Kurssturz: S = ({s, T}) => {
  const [lx, ly] = turmP(0, 1), [rx] = turmP(1, 1), m = (lx + rx) / 2, k = lauf(s, T.sap + 0.35, T.rund + 0.1, 0, 1), front = lauf(s, T.rund - 0.1, T.verloren + 0.2, 1.1, -0.1, (x) => x);
  const b = blickfahrt(s, [{t: T.sap - 0.2, x: m, y: ly - 62, z: 2.9, dreh: -2}, {t: T.sap + 0.5, x: m, y: ly - 58, z: 2.7, dreh: -1.5}, {t: T.sieben + 0.5, x: 960, y: 540, z: 1}, {t: T.und + 0.4, x: 980, y: 520, z: 1.05}]);
  const fallend = mix(196.14, 164.62, k).toFixed(2).replace('.', ',');
  return <Blatt g="#0B1730"><Verlauf id="ku" stufen={[[0, '#0A1430'], [0.6, '#29457A'], [1, '#E58B5A']]} /><Kamera b={b}>
    <rect x={-900} y={-700} width={3800} height={2100} fill="url(#ku)" />
    {n(70).map((i) => <circle key={i} cx={z(`sx${i}`) * 2200 - 150} cy={z(`sy${i}`) * 620 - 90} r={1.4 + z(`sr${i}`) * 2.6} fill="#DDE9FF" opacity={0.5 + 0.4 * Math.sin(s * 2 + i)} />)}
    {[[250, 160, 0.9, 9], [1560, 330, 1.2, 14], [620, 560, 0.8, 7]].map(([x, y, g, v], i) => <path key={i} transform={`translate(${x + s * v} ${y}) scale(${g})`} d="M-130 0Q-120 -44 -70 -34Q-46 -84 16 -62Q70 -84 92 -32Q140 -32 142 0Z" fill="#8FA5D6" opacity={0.25} />)}
    <path d="M-200 1200L-60 560L210 620L330 1200ZM200 1200L300 720L520 760L610 1200ZM1640 1200L1700 640L1880 590L2160 1200Z" fill="#14233F" stroke={K} strokeWidth={8} strokeLinejoin="round" />
    {n(46).map((i) => <rect key={i} x={(i % 3 ? -60 : 330) + z(`nx${i}`) * 200} y={760 + z(`ny${i}`) * 330} width={13} height={17} fill="#FFD668" opacity={0.35 + 0.5 * z(`no${i}`)} />)}
    <Turm licht={(v) => (v > front ? 0 : 1)} />
    <path d={`M${lx + 40} ${ly}V${ly - 30}M${rx - 40} ${ly}V${ly - 30}`} stroke={K} strokeWidth={9} />
    <Form d={rund(m - 205, ly - 146, 410, 122, 12)} f="#101B16" w={8} /><rect x={m - 193} y={ly - 134} width={386} height={98} rx={6} fill={k > 0.02 ? '#3A0E12' : '#0C2A1C'} />
    <Text x={m} y={ly - 105} g={23} f="#E8F3EC" dick={700} eng={0}>SAP-Aktie</Text><Ziffern x={m} y={ly - 48} g={62} f={k > 0.02 ? '#FF7B72' : '#7DF0A8'} neu={`${fallend} €`} />
    <g transform={`translate(${lauf(s, T.sap, T.und, 2050, -260, (x) => x)} ${330 + Math.sin(s * 3) * 12})`}><path d="M-34 0Q-16 -22 0 0Q16 -22 34 0" fill="none" stroke={K} strokeWidth={8} strokeLinecap="round" /><path transform="translate(70 36) scale(.8)" d="M-34 0Q-16 -22 0 0Q16 -22 34 0" fill="none" stroke={K} strokeWidth={8} strokeLinecap="round" /></g>
  </Kamera>
    <g opacity={da(s, T.sieben - 0.1)} transform={`translate(${(1 - plopp(s, T.sieben - 0.1, 0.6)) * -160} 0)`}><Text x={88} y={430} g={190} a="start">−37</Text><Text x={92} y={585} g={136} a="start">Mrd. €</Text><Text x={96} y={660} g={44} a="start" dick={700} f="#FFD668" eng={-0.01}>Börsenwert von SAP</Text></g>
    <g opacity={da(s, T.einem - 0.1)}><path d={rund(92, 700, 392, 76, 14)} fill={PAPIER} stroke={K} strokeWidth={6} /><Text x={288} y={752} g={42} f={TINTE} eng={-0.02}>29. Januar 2026</Text></g>
  </Blatt>;
};

// ─── 3 · Vor dem Turm: ein Lichtkegel, in dem nichts liegt ───────────────────────────────────────────────
export const Leer: S = ({s, T}) => {
  const um = lauf(s, T.niemand - 0.55, T.niemand + 0.1, 1, 0), zeigen = da(s, T.und + 0.1), nah = lauf(s, T.wo + 0.5, T.wo + 1.3, 0, 1), frage = lauf(s, T.wo - 0.55, T.wo + 0.05, 0, 1), bw = 168, bh = 104, H = lebt({...HALTUNGEN.zugewandt}, mische(LEISE.aufmerksam, LEISE.zweifelt, lauf(s, T.niemand, T.niemand + 0.5, 0, 1)), s, 'mira');
  const b = blickfahrt(s, [{t: T.und - 0.3, x: 1020, y: 560, z: 1.02}, {t: T.niemand + 0.4, x: 1000, y: 555, z: 1.1}, {t: T.wo + 1.3, x: 800, y: 480, z: 1.42}, {t: T.bei + 0.5, x: 800, y: 475, z: 1.48}]);
  return <Blatt g="#0B1326"><Kamera b={b}>
    <Verlauf id="le" stufen={[[0, '#101B3A'], [1, '#27406B']]} /><rect x={-300} y={-300} width={2600} height={1250} fill="url(#le)" />
    <path d="M-300 820V-300H760V820Z" fill="#1B3550" stroke={K} strokeWidth={8} />{n(40).map((i) => <rect key={i} x={-240 + (i % 8) * 122} y={-240 + Math.floor(i / 8) * 190} width={84} height={130} fill={z(`lf${i}`) > 0.86 ? '#FFD668' : '#26516D'} stroke={K} strokeWidth={5} />)}
    <path d="M1560 820V120H2300V820Z" fill="#162B45" stroke={K} strokeWidth={8} /><Form d={rund(1640, 420, 300, 210, 10)} f="#0E1E30" /><path d="M1620 420H1960L1990 500H1590Z" fill="#8E3B46" stroke={K} strokeWidth={7} /><path d="M1690 420L1676 500M1790 420V500M1890 420L1904 500" stroke="#F3E3C0" strokeWidth={26} />
    <path d="M-300 820H2300V1400H-300Z" fill="#22304A" /><path d="M-300 820H2300" stroke={K} strokeWidth={10} /><path d="M-300 1000H2300V1400H-300Z" fill="#182238" /><path d="M-300 1000H2300" stroke="#3C4E70" strokeWidth={12} />
    {n(7).map((i) => <path key={i} d={`M${i * 330 - 120} 820L${i * 370 - 240} 1000`} stroke="#182238" strokeWidth={6} />)}
    {/* Laterne und Kegel */}
    <ellipse cx={1180} cy={925} rx={470} ry={86} fill="#FFE6A3" opacity={0.5 + 0.03 * Math.sin(s * 23)} /><path d="M1180 130L720 920Q1180 1040 1640 920Z" fill="#FFE6A3" opacity={0.2} />
    <path d="M1700 1000V120Q1700 60 1630 60H1230" fill="none" stroke={K} strokeWidth={34} strokeLinecap="round" /><path d="M1700 1000V120Q1700 60 1630 60H1230" fill="none" stroke="#46587A" strokeWidth={18} strokeLinecap="round" /><Form d="M1090 130Q1100 62 1180 62T1270 130Z" f="#46587A" /><path d="M1104 132H1256" stroke="#FFF6D0" strokeWidth={16} strokeLinecap="round" />
    {/* Der Geldberg, den man erwartet */}
    <g opacity={zeigen * um} fill="white" fillOpacity={0.07} stroke="white" strokeWidth={7} strokeDasharray="22 16" strokeDashoffset={-s * 26} strokeLinecap="round">{[4, 3, 2, 1].flatMap((m, r) => n(m).map((i) => { const x = 1180 - (m * bw) / 2 + i * bw + 6, y = 930 - (r + 1) * bh + 6; return <g key={`${r}${i}`}><path d={rund(x, y, bw - 12, bh - 12, 10)} /><path d={`M${x + 58} ${y}V${y + bh - 12}M${x + 96} ${y}V${y + bh - 12}`} strokeWidth={5} /></g>; }))}</g>
    {n(5).map((i) => { const k = (s * 0.23 + z(`bl${i}`)) % 1, x = mix(1900, 500, k), y = 880 + z(`by${i}`) * 90 - Math.abs(Math.sin(k * 19 + i)) * 50; return <path key={i} transform={`translate(${x} ${y}) rotate(${k * 900 + i * 50})`} d="M-15 0Q0 -14 15 0Q0 14 -15 0Z" fill={i % 2 ? '#E58B3A' : '#C9622E'} stroke={K} strokeWidth={4} />; })}
    <Leib p={MIRA} k={{...ERWACHSEN, h: 800}} wo={[600, 985]} kl={{oben: '#F4EDE0', unten: '#2B3A55', jacke: '#C2503F', schuhe: '#3B2A20'}} H={H.H} m={{...H.m, blick: [mix(0.85, 0.15, nah), mix(0.1, -0.5, nah)]}} dreh={0.22} schaut={mix(0.6, 0.12, nah)} zR={{p: [mix(706, 872, frage), mix(740, 610, frage) + Math.sin(s * 1.7) * 5], winkel: mix(70, -14, frage), ell: 1}} gR={frage > 0.5 ? GRIFFE.offen : GRIFFE.locker} gL={GRIFFE.locker} />
  </Kamera></Blatt>;
};

// ─── 4 · Schreibtisch von oben: zwei Blätter ─────────────────────────────────────────────────────────────
const Blattpapier: React.FC<{x: number; y: number; b: number; h: number; w: number; children: React.ReactNode}> = ({x, y, b, h, w, children}) => <g transform={`translate(${x} ${y}) rotate(${w})`}><path d={rund(-b / 2 + 16, -h / 2 + 20, b, h, 6)} fill={K} opacity={0.3} /><Form d={rund(-b / 2, -h / 2, b, h, 6)} f="#FFFDF6" s="#FFFDF6" w={7} />{children}</g>;
export const Schreibtisch: S = ({s, T}) => {
  const b = blickfahrt(s, [{t: T.bei - 0.3, x: 600, y: 560, z: 1.12, dreh: 5}, {t: T.cent, x: 620, y: 590, z: 1.3, dreh: 3}, {t: T.am + 0.5, x: 1390, y: 520, z: 1.16, dreh: -3}, {t: T.dann + 0.4, x: 1400, y: 540, z: 1.28, dreh: -2}]), mk = lauf(s, T.gewinn - 1.25, T.gewinn + 0.25, 0, 1), st = plopp(s, T.cent - 0.05, 0.35);
  const zeile = (y: number, a: string, w: string, f = TINTE) => <><Text x={-270} y={y} g={34} a="start" dick={600} f={f} eng={-0.01}>{a}</Text><Text x={270} y={y} g={34} a="end" dick={800} f={f} eng={-0.01}>{w}</Text><path d={`M-270 ${y + 22}H270`} stroke="#D9D2C0" strokeWidth={3} /></>;
  const hx = mix(-292, 300, mk), hy = 72;
  return <Blatt g="#8A5A36"><Kamera b={b}><rect x={-500} y={-500} width={3000} height={2200} fill="#A66F43" />{n(12).map((i) => <g key={i}><path d={`M-500 ${i * 170 - 380}H2500`} stroke="#7E4F2C" strokeWidth={7} /><path d={`M${z(`ho${i}`) * 1500} ${i * 170 - 300}q120 -26 250 0t240 6`} fill="none" stroke="#8F5C36" strokeWidth={6} /></g>)}
    <path d="M900 -500L1500 1700H2100L1350 -500Z" fill="#FFE2A8" opacity={0.16} />
    <Blattpapier x={600} y={590} b={640} h={720} w={-4}><path d="M-320 -354Q-320 -360 -314 -360H314Q320 -360 320 -354V-250H-320Z" fill="#2E7D78" /><Text x={-270} y={-288} g={46} a="start">Konto der Firma</Text>{zeile(-170, 'Stand am Morgen', '')}<path d="M96 -182H270" stroke="#2A2418" strokeWidth={26} strokeLinecap="round" />{zeile(-80, 'Aktie fällt auf 164,62 €', '')}{zeile(10, 'Abgebucht deswegen', '0,00 €')}{zeile(100, 'Stand am Abend', 'derselbe')}<Text x={0} y={306} g={25} dick={600} f="#8B8470" eng={0}>Sinnbild, kein echter Kontoauszug</Text>
      {st > 0 && <g transform={`translate(70 200) rotate(-9) scale(${mix(1.7, 1, c(st))})`} opacity={c(st * 2)}><path d={rund(-190, -48, 380, 92, 12)} fill="none" stroke="#2E7D78" strokeWidth={9} /><Text x={0} y={20} g={56} f="#2E7D78">nichts fehlt</Text></g>}</Blattpapier>
    <Blattpapier x={1400} y={520} b={720} h={800} w={3}><Text x={-292} y={-310} g={62} a="start" f={TINTE}>SAP</Text><Text x={-292} y={-258} g={31} a="start" dick={600} f="#6B6350" eng={0}>Mitteilung vom 29. Januar 2026</Text><path d="M-292 -228H292" stroke={TINTE} strokeWidth={5} />
      {[-180, -142, -104].map((y, i) => <path key={y} d={`M-292 ${y}H${[292, 250, 130][i]}`} stroke="#DDD6C4" strokeWidth={15} strokeLinecap="round" />)}
      <path d={`M-300 ${hy - 68}H${hx}V${hy + 78}H-300Z`} fill={GELB} opacity={mk > 0 ? 0.75 : 0} /><Text x={-284} y={hy - 18} g={36} a="start" dick={700} f={TINTE} eng={-0.01}>Gewinn nach Steuern 2025</Text><Text x={-284} y={hy + 56} g={74} a="start" f={TINTE}>7,49 Mrd. €</Text>
      {[196, 234, 272, 310].map((y, i) => <path key={y} d={`M-292 ${y}H${[292, 270, 292, 60][i]}`} stroke="#DDD6C4" strokeWidth={15} strokeLinecap="round" />)}</Blattpapier>
    <g transform="translate(150 190)"><circle r={104} fill={K} opacity={0.25} cx={12} cy={16} /><Form d="M0 -100A100 100 0 1 1 -1 -100Z" f="#F4EDE0" w={8} /><circle r={74} fill="#4A2A1A" stroke={K} strokeWidth={6} /><path d="M-40 -30Q0 -60 40 -30" stroke="#8A5A36" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M98 -24Q156 -20 150 20T92 36" fill="none" stroke={K} strokeWidth={30} /><path d="M98 -24Q156 -20 150 20T92 36" fill="none" stroke="#F4EDE0" strokeWidth={15} /></g>
    <g transform="translate(1900 300) rotate(64)"><circle cx={-62} r={54} fill="#CFE6E8" fillOpacity={0.4} stroke={K} strokeWidth={11} /><circle cx={66} r={54} fill="#CFE6E8" fillOpacity={0.4} stroke={K} strokeWidth={11} /><path d="M-8 -6Q2 -18 12 -6" fill="none" stroke={K} strokeWidth={10} /></g>
    {/* Hand mit Textmarker */}
    {(() => { const ein = lauf(s, T.am - 0.1, T.gewinn - 1.25, 0, 1), aus = lauf(s, T.gewinn + 0.5, T.gewinn + 1.2, 0, 1), X = 1400 + hx + 24 + (1 - ein) * 420 + aus * 380, Y = 520 + hy + 96 + hx * 0.05 + (1 - ein) * 560 + aus * 460; return <Arm a={[X + 430, Y + 720]} e={[X + 300, Y + 420]} h={[X + 84, Y + 104]} b={112} f="#3E6FA3" s="#2B5079" bund="#F4EDE0" griff="greift" gr={1.5} haut="#8A5636" hautS="#6B3F26" haelt={<g transform={`rotate(0)`}><Form d={rund(-30, -40, 170, 40, 12)} f="#F2C230" w={6} /><Form d="M140 -34L176 -26V-12L140 -4Z" f="#3B2A20" w={5} /></g>} />; })()}
  </Kamera></Blatt>;
};

// ─── 5 · Verkäufer im Bahnhofslicht ──────────────────────────────────────────────────────────────────────
export const Verkaeufer: S = ({s, T}) => {
  const k = {...ERWACHSEN, h: 1750, kopf: 0.2}, wo: P = [1060, 1960], zaehl = (s - T.dann) * 2.6, hoch = (i: number) => Math.max(0, Math.sin(Math.PI * c((zaehl % 1) * 1.4))) * (i === Math.floor(zaehl) % 4 ? 1 : 0);
  const b = blickfahrt(s, [{t: T.dann - 0.3, x: 930, y: 560, z: 1}, {t: T.stell + 0.3, x: 1000, y: 540, z: 1.14}]), m = lebt({}, LEISE.verschmitzt, s, 'mann');
  return <Blatt g="#3B2455"><Kamera b={b}><Verlauf id="ve" stufen={[[0, '#4B2C6B'], [0.7, '#D2607A'], [1, '#F6A15B']]} /><rect x={-200} y={-200} width={2400} height={1500} fill="url(#ve)" />
    {n(6).map((i) => <g key={i} opacity={0.9}><path d={`M${i * 400 - 160} 1100V${420 - (i % 2) * 90}Q${i * 400 + 20} ${230 - (i % 2) * 90} ${i * 400 + 200} ${420 - (i % 2) * 90}V1100Z`} fill="#3E2452" stroke={K} strokeWidth={8} /><path d={`M${i * 400 - 100} 1100V${470 - (i % 2) * 90}Q${i * 400 + 20} ${320 - (i % 2) * 90} ${i * 400 + 140} ${470 - (i % 2) * 90}V1100Z`} fill="#F9C27B" opacity={0.5} /></g>)}
    {n(5).map((i) => { const x = ((i * 480 + s * (i % 2 ? 46 : -38)) % 2400 + 2400) % 2400 - 240; return <g key={i} transform={`translate(${x} ${880 + Math.abs(Math.sin(s * 4 + i)) * -8})`} fill="#2A1840"><circle cy={-210} r={42} /><path d="M-64 260V-90Q-60 -160 0 -160T64 -90V260Z" /></g>; })}
    <Leib p={MANN} wo={wo} k={k} kl={{oben: '#F4EDE0', unten: '#22304F', jacke: '#2F6F9F'}} H={m.H} m={{...m.m, blick: [-0.35, 0.55 - 0.9 * lauf(s, T.verkauft, T.verkauft + 0.3, 0, 1)]}} dreh={-0.12} schatten={false} ohneArme />
    <g transform="translate(980 860)">{[3, 2, 1, 0].map((i) => <g key={i} transform={`translate(${i * 26 - 40} ${-i * 12 - 60 - hoch(i) * 46}) rotate(${i * 9 - 24 - hoch(i) * 12})`}><Hunderter g={1.15} /></g>)}</g>
    <Arm a={[850, 690]} e={[740, 1000]} h={[905, 900]} b={102} f="#2F6F9F" s="#204F73" bund="#F4EDE0" griff="greift" gr={1.7} haut="#D9A27A" hautS="#B47E58" /><Arm a={[1275, 690]} e={[1385, 1000]} h={[1135, 850 - hoch(Math.floor(zaehl) % 4) * 24]} b={102} f="#2F6F9F" s="#204F73" bund="#F4EDE0" griff="greift" gr={1.7} haut="#D9A27A" hautS="#B47E58" spiegel />
  </Kamera><Marke x={420} y={300} text="Die Verkäufer?" g={74} f={GELB} k={plopp(s, T.verkauft - 0.25)} /></Blatt>;
};

// ─── 6 · Fassade: erst die Fenster, dann hinunter zur Haustür ───────────────────────────────────────────
const LEUTE: [typeof MIRA, string, keyof typeof LEISE, number][] = [[JON, '#F2B632', 'freundlich', 0.2], [KIM, '#8E5BA6', 'konzentriert', 0.15], [OTTO, '#6E8C4E', 'aufmerksam', 0.3], [AYO, '#E0493E', 'begeistert', -0.2], [GERDA, '#2F6F9F', 'erleichtert', -0.3]];
const Glas: React.FC<{x: number; y: number; i: number; s: number; an?: number}> = ({x, y, i, s, an = 1}) => { const d = rund(x, y, 270, 330, 8), F = ['#FFD668', '#FFC07A', '#BFE3DC', '#FFE49A', '#F3B7A6', '#BBD7EE', '#FFD668', '#D9C4EA', '#FFE0B0', '#BFE3DC'][i % 10]; return <g>
  <Form d={rund(x - 22, y - 22, 314, 374, 10)} f="#F3E7CF" s="#CDBD9C" w={8} /><Innen d={d}><rect x={x} y={y} width={270} height={330} fill={an > 0.5 ? F : '#4A6378'} />
    {i < 5 ? <><Lampe x={x + 214} y={y} l={30 + (i % 3) * 14} f={['#E0493E', '#2E7D78', '#F2B93B'][i % 3]} /><Bueste s={s} p={LEUTE[i][0]} x={x + 128 + Math.sin(s * 0.7 + i * 2) * 7} y={y + 66} h={900} f={LEUTE[i][1]} m={LEISE[LEUTE[i][2]]} dreh={LEUTE[i][3]} name={`gl${i}`} /></> :
      i === 5 ? <><Pflanze x={x + 84} y={y + 330} g={1.15} s={s} /><Pflanze x={x + 200} y={y + 330} g={0.85} s={s + 2} /></> : i === 6 ? <g transform={`translate(${x + 150} ${y + 330})`}><path d={`M86 -10Q${136 + Math.sin(s * 2.4) * 18} -60 ${104 + Math.sin(s * 2.4) * 22} -130`} fill="none" stroke={K} strokeWidth={30} strokeLinecap="round" /><path d={`M86 -10Q${136 + Math.sin(s * 2.4) * 18} -60 ${104 + Math.sin(s * 2.4) * 22} -130`} fill="none" stroke="#E58B3A" strokeWidth={17} strokeLinecap="round" /><Form d="M-70 0Q-84 -150 -20 -170L-34 -230L8 -200H44L82 -230L70 -166Q112 -120 92 0Z" f="#E58B3A" w={8} /><circle cx={6} cy={-160} r={8} fill={K} /><circle cx={46} cy={-160} r={8} fill={K} /><path d="M18 -140Q26 -130 34 -140" stroke={K} strokeWidth={6} fill="none" /></g> :
      i === 7 ? <Bueste s={s} p={LARS} x={x + 135} y={y + 84 + Math.abs(Math.sin(s * 5)) * -12} h={900} f="#E0493E" m={LEISE.begeistert} name="tanzt" dreh={Math.sin(s * 2.5) * 0.25} /> : i === 8 ? <><path d={`M${x} ${y}H${x + 110}Q${x + 92} ${y + 200} ${x + 40} ${y + 330}H${x}ZM${x + 270} ${y}H${x + 160}Q${x + 178} ${y + 200} ${x + 230} ${y + 330}H${x + 270}Z`} fill="#C2503F" stroke={K} strokeWidth={6} /></> : <><Form d={rund(x + 46, y + 120, 180, 120, 10)} f="#22304F" /><rect x={x + 60} y={y + 134} width={152} height={92} fill={Math.sin(s * 7) > 0 ? '#8FD0F0' : '#6FB4E0'} /><path d={`M${x + 20} ${y + 262}H${x + 250}`} stroke="#8A5A36" strokeWidth={18} /></>}
  </Innen><path d={d} fill="none" stroke={K} strokeWidth={8} /><path d={`M${x + 20} ${y + 70}L${x + 70} ${y + 14}`} stroke="white" strokeWidth={12} strokeLinecap="round" opacity={0.55} /><Form d={rund(x - 34, y + 340, 338, 26, 6)} f="#F3E7CF" s="#CDBD9C" w={7} /></g>; };
export const Fassade: S = ({s, T}) => {
  const b = blickfahrt(s, [{t: T.stell - 0.3, x: 620, y: 300, z: 1.42, dreh: 1.5}, {t: T.jede + 0.4, x: 1260, y: 420, z: 1.3, dreh: -1, durch: true}, {t: T.zieht + 0.25, x: 960, y: 1610, z: 1.06}, {t: T.geld - 0.4, x: 945, y: 1590, z: 1.95}, {t: T.einzieht + 0.3, x: 950, y: 1625, z: 2.12}, {t: T.der + 0.3, x: 960, y: 1600, z: 1.3}, {t: T.dabei + 0.3, x: 960, y: 1540, z: 1}, {t: T.trotzdem + 0.4, x: 960, y: 1535, z: 0.97}]);
  const t1 = T.geld - 0.45, t2 = T.geld + 0.15, t3 = T.einzieht - 0.55, t4 = T.einzieht + 0.1, M: P = [935, 1612], N: P = [935, 1706];
  const a = lauf(s, t1 - 0.5, t1, 0, 1), nimm = lauf(s, t2, t2 + 0.5, 0, 1), her = lauf(s, t3 - 0.5, t3, 0, 1), fort = lauf(s, t4, t4 + 0.5, 0, 1), ge = 960;
  const sL: P = s < t2 ? [mix(1090, M[0] + 26, a), mix(1720, M[1], a)] : s < t3 ? [mix(M[0] + 26, 1030, nimm), mix(M[1], 1690, nimm)] : s < t4 ? [mix(1030, N[0] + 30, her), mix(1690, N[1], her)] : [mix(N[0] + 30, 1050, fort), mix(N[1], 1596, fort)];
  const mR: P = s < t2 ? [mix(900, M[0] - 20, a), mix(1740, M[1] + 6, a)] : [mix(M[0] - 20, 838, nimm), mix(M[1] + 6, 1586, nimm)], mL: P = s < t3 ? [mix(700, N[0] - 24, her), mix(1740, N[1], her)] : s < t4 ? [N[0] - 24, N[1]] : [mix(N[0] - 24, 722, fort), mix(N[1], 1740, fort)];
  const geldBei = s < t2 ? [sL[0] - 34, sL[1] - 30] : [mR[0] + 34, mR[1] - 32], keyBei = s < t4 ? [mL[0] + 34, mL[1] - 6] : [sL[0] - 22, sL[1] - 8];
  const geld = <g transform={`translate(${geldBei[0]} ${geldBei[1]}) rotate(-8)`}><Buendel g={0.8} /></g>, key = <g transform={`translate(${keyBei[0]} ${keyBei[1]}) rotate(12)`}><Schluessel g={0.78} /></g>;
  const q = lebt({...HALTUNGEN.locker}, mische(LEISE.aufmerksam, LEISE.freundlich, nimm), s, 'aus'), w = lebt({...HALTUNGEN.zugewandt}, mische(LEISE.aufmerksam, LEISE.erleichtert, fort), s, 'ein'), kk = {...ERWACHSEN, h: 790};
  const vor = plopp(s, T.dabei + 0.1), nach = plopp(s, T.dabei + 0.75);
  return <Blatt g="#B5533C"><Kamera b={b}><rect x={-500} y={-500} width={3000} height={3200} fill="#BF5A40" />
    {n(64).map((i) => <path key={i} d={`M-500 ${i * 40 - 400}H2500`} stroke="#A24831" strokeWidth={4} />)}{n(150).map((i) => <path key={i} d={rund(Math.round(z(`zx${i}`) * 34) * 80 - 400, Math.round(z(`zy${i}`) * 58) * 40 - 398, 76, 36, 3)} fill={i % 2 ? '#CC6A4D' : '#AD4D36'} />)}
    {n(10).map((i) => <Glas key={i} x={110 + (i % 5) * 358} y={i < 5 ? 110 : 590} i={[0, 5, 1, 6, 3, 7, 2, 8, 4, 9][i]} s={s} />)}
    <Form d={rund(-500, 1030, 3000, 56, 6)} f="#F3E7CF" s="#CDBD9C" w={9} />
    {[330, 1590].map((x, i) => <g key={x}><Form d={rund(x - 190, 1210, 380, 470, 8)} f="#F3E7CF" s="#CDBD9C" w={8} /><path d={rund(x - 164, 1236, 328, 418, 6)} fill="#35566B" stroke={K} strokeWidth={8} /><path d={`M${x} 1236V1654M${x - 164} 1440H${x + 164}`} stroke="#F3E7CF" strokeWidth={14} /><path d={`M${x - 130} 1380L${x - 50} 1270`} stroke="white" strokeWidth={14} opacity={0.3} strokeLinecap="round" />{i === 1 && <Pflanze x={x + 80} y={1690} g={0.9} s={s} />}</g>)}
    <Form d="M690 2010V1300Q690 1150 960 1150T1230 1300V2010Z" f="#F3E7CF" s="#CDBD9C" w={10} /><path d="M746 2010V1310Q746 1204 960 1204T1174 1310V2010Z" fill="#FFCE73" stroke={K} strokeWidth={9} /><path d="M746 2010L860 1900H1060L1174 2010Z" fill="#8C5A3A" /><path d="M860 1900V1330H1060V1900" fill="#F4B860" stroke={K} strokeWidth={6} /><Lampe x={960} y={1210} l={46} f="#2E7D78" /><Form d="M1174 2010V1310L1262 1350V2040Z" f="#2E6B58" w={9} /><circle cx={1250} cy={1690} r={10} fill={GELB} />
    <path d="M-500 2010H2500V2700H-500Z" fill="#7B8794" /><path d="M-500 2010H2500" stroke={K} strokeWidth={10} /><Form d="M640 2010H1280L1330 2060H590Z" f="#D8CDB6" w={8} /><path d="M-500 2130H2500" stroke="#5E6A78" strokeWidth={12} />
    <Karton x={470} y={2060} g={1.15} text="Küche" /><Karton x={520} y={1900} g={0.9} text="Bücher" /><g transform="translate(1480 2060)"><Form d={rund(-100, -270, 200, 250, 24)} f="#E0493E" w={9} /><path d="M-46 -270V-350H46V-270" fill="none" stroke={K} strokeWidth={14} /><path d="M-50 -250V-40M0 -250V-40M50 -250V-40" stroke="#A92F2B" strokeWidth={10} /><circle cx={-66} cy={-10} r={14} fill={K} /><circle cx={66} cy={-10} r={14} fill={K} /></g>
    <Leib p={MANN} k={kk} wo={[790, 2070]} kl={{oben: '#2F6F9F', unten: '#22304F', schuhe: '#5B3A26', kragen: '#F4EDE0'}} H={q.H} m={{...q.m, blick: [0.7, nimm > 0.5 && s < t3 ? 0.6 : 0.1]}} dreh={0.24} schaut={0.5} zR={{p: mR, winkel: mix(-10, -60, nimm), ell: 1}} zL={{p: mL, winkel: 6, ell: -1}} gL={GRIFFE.haelt} gR={s < t2 - 0.2 ? GRIFFE.offen : GRIFFE.haelt} haeltR={s >= t2 ? geld : undefined} haeltL={s < t4 ? key : undefined} vorn="beide" />
    <Leib p={SELIN} k={{...kk, h: 740}} wo={[1130, 2070]} kl={{oben: '#F4EDE0', unten: '#7A3E6B', schuhe: '#F4F4F0', jacke: '#D9923B'}} H={w.H} m={{...w.m, blick: [-0.7, 0.1]}} dreh={-0.24} schaut={-0.5} zL={{p: sL, winkel: 182, ell: 1}} gL={s > t2 && s < t4 - 0.1 ? GRIFFE.offen : GRIFFE.haelt} haeltL={s < t2 ? geld : s >= t4 ? key : undefined} vorn="beide" />
    <Marke x={ge - 400} y={1410} text="hat Geld" g={58} f="#7DF0A8" k={plopp(s, T.der + 0.35) * (1 - lauf(s, T.dabei - 0.3, T.dabei, 0, 1))} /><Marke x={ge + 505} y={1410} text="hat Wohnung" g={58} f={GELB} k={plopp(s, T.andere + 0.1) * (1 - lauf(s, T.dabei - 0.3, T.dabei, 0, 1))} />
  </Kamera>
    {vor > 0 && <g transform={`translate(0 ${(1 - c(vor)) * -260})`}><path d={rund(560, 34, 800, 210, 26)} fill={PAPIER} stroke={K} strokeWidth={8} /><Text x={750} y={92} g={38} f="#6B6350" eng={-0.01}>vorher</Text><g transform="translate(690 168)"><Schluessel g={0.95} /></g><g transform="translate(822 168)"><Buendel g={0.78} /></g><path d="M960 62V216" stroke="#D9CBA8" strokeWidth={6} /><g opacity={c(nach)}><Text x={1170} y={92} g={38} f="#6B6350" eng={-0.01}>nachher</Text><g transform={`translate(1110 168) scale(${Math.max(0.01, nach)})`}><Buendel g={0.78} /></g><g transform={`translate(1242 168) scale(${Math.max(0.01, nach)})`}><Schluessel g={0.95} /></g></g></g>}
  </Blatt>;
};

// ─── 7 · Zehn Wohnungen, aufgeklappt wie ein Puppenhaus ──────────────────────────────────────────────────
const RX = (i: number) => 276 + (i % 5) * 276, RY = (i: number) => (i < 5 ? 350 : 636), RB = 264, RH = 270;
const TON = ['#F6C667', '#9FD3C7', '#F3A683', '#C9B6E4', '#F7E0A3', '#A9CCE3', '#F5B7B1', '#B7D7A8', '#FAD7A0', '#9AC1D9'];
export const VERKAUF1 = 6, VERKAUF2 = 2;
const WER: [typeof MIRA, string][] = [[JON, '#2F6F9F'], [KIM, '#E0493E'], [OTTO, '#6E8C4E'], [RENATE, '#2E7D78'], [LARS, '#F2B632'], [GERDA, '#8E5BA6'], [SELIN, '#D9923B'], [AYO, '#E0493E'], [MIRA, '#C2503F'], [TIMchen(), '#4A3A6B']];
function TIMchen() { return {...KIM, haar: '#6B3F1F', frisur: 'locken' as const, haut: '#D9A27A'}; }
const Zimmer: React.FC<{i: number; s: number; T: Plan; kochen: number}> = ({i, s, T, kochen}) => {
  const x = RX(i), y = RY(i), f = y + RH, [p, fa] = WER[i], m = lebt({...HALTUNGEN[i % 2 ? 'locker' : 'zugewandt']}, kochen > 0.5 ? LEISE.freundlich : LEISE[['freundlich', 'konzentriert', 'aufmerksam', 'freundlich', 'begeistert', 'konzentriert', 'aufmerksam', 'begeistert', 'erleichtert', 'aufmerksam'][i]], s, `zi${i}`), da1 = i !== VERKAUF1 || s > T.eine + 0.5, lx = i === VERKAUF1 ? mix(-120, 0, lauf(s, T.eine + 0.3, T.eine + 1.5, 0, 1)) : 0, px = x + 150 + lx + (i === 4 && kochen < 0.5 ? Math.sin(s * 3) * 12 : 0), sp = i === 7 && kochen < 0.5 ? Math.abs(Math.sin(s * 5)) * 26 : 0;
  const A = (ax: number, ay: number, ell: 1 | -1) => ({p: [ax, f - ay - sp] as P, ell}), w = Math.sin(s * 4 + i), dinge: Record<number, Partial<React.ComponentProps<typeof Leib>>> = {
    0: {zL: A(px - 34, 112 + w * 3, -1), gL: GRIFFE.haelt, haeltL: <rect x={px - 44} y={f - 128 - w * 3} width={16} height={18} rx={3} fill="white" stroke={K} strokeWidth={3.5} />}, 1: {zL: A(x + 92, 98 + w * 3, -1), zR: A(x + 112, 98 - w * 3, -1)},
    2: {zL: A(px - 26, 106, -1), zR: A(px + 24, 106, 1), gL: GRIFFE.haelt, gR: GRIFFE.haelt, zwischen: <path d={`M${px} ${f - 102}L${px - 30} ${f - 110}V${f - 138}L${px} ${f - 130}L${px + 30} ${f - 138}V${f - 110}Z`} fill="white" stroke={K} strokeWidth={3.5} />}, 3: {zL: A(x + 84, 122 + w * 4, -1), gL: GRIFFE.haelt, haeltL: <path d={`M${x + 90} ${f - 132 - w * 4}h-26v22h26zM${x + 64} ${f - 122 - w * 4}l-16 -8`} fill="#5E7F9B" stroke={K} strokeWidth={3.5} />},
    4: {zL: A(px - 40, 122 + w * 18, -1), zR: A(px + 40, 122 - w * 18, 1)}, 5: {zL: A(x + 92, 112 + w * 4, -1), zR: A(x + 104, 112 - w * 4, -1)}, 7: {zL: A(px - 50, 178, 1), zR: A(px + 50, 178, -1)}, 8: {zR: A(px + 20, 148, 1), gR: GRIFFE.haelt}, 9: {zL: A(x + 76 + w * 8, 92, -1)}};
  const tun = kochen > 0.5 && i !== VERKAUF2 ? {zL: A(x + 92 + Math.cos(s * 5 + i) * 7, 138 + Math.sin(s * 5 + i) * 3, -1), gL: GRIFFE.haelt, haeltL: <path d={`M${x + 94 + Math.cos(s * 5 + i) * 7} ${f - 156}L${x + 72 + Math.cos(s * 5 + i) * 5} ${f - 112}`} stroke="#8A5A36" strokeWidth={6} strokeLinecap="round" />} : da1 && !(i === VERKAUF1) ? dinge[i] ?? {} : {};
  return <g><rect x={x} y={y} width={RB} height={RH} fill={TON[i]} /><Innen d={`M${x} ${y}H${x + RB}V${f}H${x}Z`}>
    <path d={`M${x} ${f - 24}H${x + RB}V${f}H${x}Z`} fill="#8A5A36" />{i % 3 === 0 && n(6).map((j) => <path key={j} d={`M${x + 20 + j * 46} ${y}V${f - 24}`} stroke="white" strokeWidth={9} opacity={0.18} />)}
    <g opacity={1 - kochen}>{i === 0 && <><Form d={`M${x + 16} ${f - 20}V${f - 104}Q${x + 20} ${f - 122} ${x + 50} ${f - 118}H${x + 96}V${f - 20}Z`} f="#C2503F" w={5} /><Form d={rund(x + 200, f - 150, 54, 76, 6)} f="#22304F" w={5} /></>}
      {i === 1 && <><Form d={rund(x + 14, f - 86, 96, 12, 4)} f="#8A5A36" w={4} /><path d={`M${x + 24} ${f - 74}V${f - 22}M${x + 100} ${f - 74}V${f - 22}`} stroke={K} strokeWidth={7} /><Form d={rund(x + 34, f - 132, 62, 42, 5)} f="#CFE6E8" w={5} /></>}
      {i === 2 && <><Form d={rund(x + 14, f - 176, 84, 152, 5)} f="#A66F43" w={5} />{[0, 1, 2].map((r) => <g key={r}>{n(6).map((j) => <rect key={j} x={x + 22 + j * 12} y={f - 166 + r * 48} width={9} height={34} fill={['#E0493E', '#2E7D78', '#F2B93B', '#4A3A6B'][(j + r) % 4]} />)}</g>)}</>}
      {i === 4 && <><Form d={rund(x + 16, f - 92, 62, 70, 6)} f="#22304F" w={5} /><circle cx={x + 47} cy={f - 56} r={20} fill="#7C8FA6" stroke={K} strokeWidth={5} />{[0, 1].map((j) => { const q = (s * 0.8 + j / 2) % 1; return <path key={j} transform={`translate(${x + 70 + q * 30} ${f - 110 - q * 70})`} d="M0 0V-26L16 -30V-6" fill="none" stroke={K} strokeWidth={5} opacity={1 - q} />; })}</>}
      {i === 5 && <><Form d={`M${x + 14} ${f - 22}V${f - 120}H${x + 104}V${f - 92}L${x + 92} ${f - 22}Z`} f="#1E2438" w={5} /><path d={`M${x + 22} ${f - 98}H${x + 100}`} stroke="white" strokeWidth={10} /></>}
      {i === 7 && <><path d={`M${x + 22} ${f - 30}H${x + 84}`} stroke={K} strokeWidth={9} /><circle cx={x + 24} cy={f - 38} r={16} fill="#5E7F9B" stroke={K} strokeWidth={5} /><circle cx={x + 84} cy={f - 38} r={16} fill="#5E7F9B" stroke={K} strokeWidth={5} /></>}
      {i === 9 && <><Form d={rund(x + 14, f - 64, 100, 40, 10)} f="#5E7F9B" w={5} /><circle cx={x + 40} cy={f - 76} r={15} fill="#E58B3A" stroke={K} strokeWidth={5} /><path d={`M${x + 30} ${f - 86}l-2 -12l10 5M${x + 48} ${f - 86}l4 -12l-10 5`} fill="#E58B3A" stroke={K} strokeWidth={4} /></>}</g>
    {(i === 3 || i === 8) && <Pflanze x={x + 40} y={f - 20} g={0.56} s={s + i} />}{i === VERKAUF1 && s > T.eine && <Karton x={x + 54} y={f - 20} g={0.45} />}
    {da1 && <Stil w={3.6}><Leib p={p} k={{...ERWACHSEN, h: 170}} wo={[px, f - 14 - sp]} kl={{oben: fa, unten: ['#22304F', '#5B3A26', '#3B4A6B'][i % 3]}} H={{...m.H, fL: [-15, 0], fR: [14, 0]}} m={m.m} dreh={[-0.2, -0.25, -0.2, 0.1, 0, -0.25, 0.2, 0, -0.1, -0.2][i]} schatten={false} {...tun} /></Stil>}
    {kochen > 0 && i !== VERKAUF2 && <g opacity={c(kochen * 2)} transform={`translate(${x + 62} ${f - 24}) scale(${kochen})`}><Form d={rund(-50, -62, 100, 62, 5)} f="#F4EDE0" w={5} /><circle cx={0} cy={-28} r={13} fill="none" stroke={K} strokeWidth={5} /><Stil w={6}><Topf x={0} y={-62} g={0.62} s={s + i * 0.37} /></Stil></g>}
  </Innen><path d={`M${x} ${y}H${x + RB}V${f}H${x}Z`} fill="none" stroke={K} strokeWidth={8} /></g>;
};
/** Reihenfolge, in der die Schilder umklappen: vom Verkauf nach außen */
export const welle = (i: number, von: number) => Math.hypot((i % 5) - (von % 5), Math.floor(i / 5) - Math.floor(von / 5)) * 0.11;
export const Puppenhaus: S = ({s, T}) => {
  const auf = lauf(s, T.nehmen - 0.1, T.zehn + 0.15, 0, 1), dun = lauf(s, T.trotzdem + 0.2, T.vermoegen + 0.5, 0, 1) * (1 - lauf(s, T.nehmen - 0.25, T.nehmen + 0.35, 0, 1)), nacht = Math.max(lauf(s, T.naechsten - 0.7, T.naechsten - 0.25, 0, 1) * (1 - lauf(s, T.naechsten + 0.2, T.naechsten + 0.75, 0, 1)), dun * 0.75), so = lauf(s, T.naechsten - 0.8, T.naechsten + 0.8, 0, 1), kochen = lauf(s, T.anderen - 0.25, T.anderen + 0.45, 0, 1);
  const erst = (i: number) => plopp(s, i === VERKAUF1 ? T.hundert - 0.1 : T.also + 0.05 + welle(i, VERKAUF1) * 1.6), um = (i: number) => c((s - (i === VERKAUF2 ? T.neunzig - 0.15 : T.jetzt + welle(i, VERKAUF2) * 1.7)) / 0.32);
  const w0 = lauf(s, T.million - 0.55, T.million + 0.2, 0, 1), w1 = lauf(s, T.weniger - 1.55, T.weniger - 0.55, 0, 1), wert = (Math.round(mix(mix(0, 1e6, w0), 9e5, w1) / 1000) * 1000).toLocaleString('de-DE');
  const b = s >= T.mensch ? blickfahrt(s, [{t: T.anderen - 0.5, x: 960, y: 560, z: 1.06}, {t: T.hause + 0.25, x: 960, y: 515, z: 1.1}, {t: T.nudeln + 0.05, x: RX(3) + 150, y: RY(3) + 120, z: 3.3}]) : blickfahrt(s, [{t: T.trotzdem - 0.3, x: 900, y: 640, z: 1.28, dreh: 2}, {t: T.nehmen, x: 960, y: 560, z: 1.06}, {t: T.gleich + 0.6, x: 960, y: 575, z: 1.12}, {t: T.eine + 0.5, x: RX(VERKAUF1) + 190, y: RY(VERKAUF1) + 90, z: 2.0}, {t: T.also - 0.1, x: RX(VERKAUF1) + 190, y: RY(VERKAUF1) + 80, z: 2.06}, {t: T.also + 1.0, x: 960, y: 520, z: 1.04}, {t: T.diesmal - 0.4, x: 960, y: 520, z: 1.05}, {t: T.diesmal + 0.5, x: RX(VERKAUF2) + 132, y: RY(VERKAUF2) + 110, z: 2.1}, {t: T.jetzt - 0.1, x: RX(VERKAUF2) + 132, y: RY(VERKAUF2) + 110, z: 2.16}, {t: T.jetzt + 0.9, x: 960, y: 520, z: 1.03}, {t: T.mensch - 0.05, x: 960, y: 515, z: 1.08}]);
  return <Blatt g="#7CC4DE"><Kamera b={b}><Verlauf id="pu" stufen={[[0, '#6DB9DA'], [1, '#D9F0EC']]} /><Verlauf id="pn" stufen={[[0, '#101B3A'], [1, '#3B5C8C']]} /><rect x={-500} y={-400} width={3000} height={1900} fill="url(#pu)" /><rect x={-500} y={-400} width={3000} height={1900} fill="url(#pn)" opacity={nacht} />
    {nacht > 0.1 && n(30).map((i) => <circle key={i} cx={z(`px${i}`) * 2000} cy={z(`py${i}`) * 420 - 60} r={3} fill="white" opacity={nacht * 0.8} />)}
    {(() => { const g = (k: number) => [mix(-100, 2050, k), 380 - Math.sin(Math.PI * k) * 330], sonne = s < T.naechsten ? g(0.8 + so * 0.6) : g(-0.2 + so * 0.35), mond = g((so - 0.2) * 1.6); return <><circle cx={sonne[0]} cy={sonne[1]} r={62} fill="#FFE07A" stroke={K} strokeWidth={7} />{so > 0.05 && so < 0.95 && <circle cx={mond[0]} cy={mond[1]} r={48} fill="#F4F0DC" stroke={K} strokeWidth={6} />}</>; })()}
    {[[120, 210, 1, 12], [1740, 150, 1.25, 9], [620, 60, 0.8, 15]].map(([x, y, g, v], i) => <path key={i} transform={`translate(${x + (s - T.trotzdem) * v} ${y}) scale(${g})`} d="M-110 0Q-104 -40 -60 -32Q-36 -76 14 -56Q62 -74 82 -28Q122 -28 124 0Z" fill="white" opacity={0.85 - nacht * 0.6} />)}
    <path d="M-500 860Q-100 700 300 830T1100 800T1900 820T2500 800V1000H-500Z" fill="#7FBF8E" /><path d="M-500 860Q-100 700 300 830T1100 800T1900 820T2500 800V1000H-500Z" fill="#14233F" opacity={nacht * 0.55} />
    <path d="M-500 930H2500V1600H-500Z" fill="#4F8F6A" /><path d="M-500 930H2500" stroke={K} strokeWidth={10} />
    {[90, 1800].map((x, i) => <g key={x}><path d={`M${x} 935V720`} stroke={K} strokeWidth={34} /><path d={`M${x} 935V720`} stroke="#8A5A36" strokeWidth={18} /><Form d={`M${x - 100} 740Q${x - 130} 620 ${x - 50} 590Q${x - 20} 500 ${x + 50} 570Q${x + 140} 600 ${x + 104} 720Q${x + 20} 790 ${x - 100} 740Z`} f={i ? '#4FA06B' : '#5DB07A'} w={9} /></g>)}
    {/* Haus */}
    <Form d={rund(244, 318, 1432, 618, 10)} f="#F3E7CF" s="#CDBD9C" w={11} />{n(10).map((i) => <Zimmer key={i} i={i} s={s} T={T} kochen={kochen} />)}
    <Form d="M206 326L268 236H1652L1714 326Z" f="#B5453A" s="#8C2F2B" w={11} />{n(17).map((i) => <path key={i} d={`M${296 + i * 82} 244L${280 + i * 84} 318`} stroke="#8C2F2B" strokeWidth={6} />)}<Form d={rund(1480, 150, 84, 100, 6)} f="#B5745A" w={9} /><Dampf s={s * 0.6} x={1522} y={140} g={1.1} o={0.5} />
    {n(10).map((i) => <Schild key={i} x={RX(i) + 132} y={RY(i) + 40} g={0.9} alt="100.000 €" neu="90.000 €" k={um(i)} an={erst(i)} rot />)}
    {s > T.eine && s < T.also + 0.4 && <g transform={`translate(${RX(VERKAUF1) + 196} ${RY(VERKAUF1) + 224}) rotate(-10) scale(${plopp(s, T.hundert + 0.55) * (1 - lauf(s, T.also, T.also + 0.35, 0, 1))})`}><path d={rund(-62, -20, 124, 40, 6)} fill="#1E7A4C" stroke={K} strokeWidth={4} /><Text x={0} y={9} g={25}>verkauft</Text></g>}
    {s > T.diesmal && s < T.jetzt + 0.3 && <g transform={`translate(${RX(VERKAUF2) + 190} ${RY(VERKAUF2) + 224}) rotate(-10) scale(${plopp(s, T.neunzig + 0.45) * (1 - lauf(s, T.jetzt - 0.1, T.jetzt + 0.2, 0, 1))})`}><path d={rund(-62, -20, 124, 40, 6)} fill="#1E7A4C" stroke={K} strokeWidth={4} /><Text x={0} y={9} g={25}>verkauft</Text></g>}
    {/* geschlossene Vorderwand, klappt nach oben weg */}
    {auf < 1 && <g transform={`translate(0 ${318 - 1040 * auf * auf}) `}><Form d={rund(250, 6, 1420, 608, 6)} f="#E9B44C" s="#C98F2E" w={11} />{n(10).map((i) => { const x = RX(i) + 62, y = RY(i) - 318 + 60; return <g key={i}><Form d={rund(x, y, 140, 156, 6)} f={dun > z(`du${i}`) * 0.8 + 0.1 ? '#35566B' : '#FFE9A8'} s={dun > z(`du${i}`) * 0.8 + 0.1 ? '#2A4558' : '#FFD668'} w={8} /><path d={`M${x + 70} ${y}V${y + 156}M${x} ${y + 70}H${x + 140}`} stroke={K} strokeWidth={6} /><Form d={rund(x - 12, y + 158, 164, 16, 4)} f="#F3E7CF" w={6} /></g>; })}<Form d={rund(900, 462, 120, 152, [50, 50, 0, 0])} f="#2E6B58" w={9} /></g>}
    {/* Anzeige auf dem Dach */}
    {w0 > 0 && <g transform={`translate(880 ${lauf(s, T.million - 0.75, T.million - 0.35, 330, 142)})`}><Innen d="M-500 -300H500V94H-500Z"><path d="M-220 60V120M220 60V120" stroke={K} strokeWidth={14} /><Form d={rund(-330, -78, 660, 150, 16)} f="#101B16" w={9} /><Text x={0} y={-36} g={32} dick={700} f="#E8F3EC" eng={0}>ganzes Haus</Text><Ziffern x={0} y={48} g={86} f={w1 > 0.02 ? '#FF7B72' : '#7DF0A8'} neu={`${wert} €`} /></Innen></g>}
    <Marke x={1455} y={130} text="−100.000 €" g={60} f="#FF8A80" k={s < T.mensch ? plopp(s, T.weniger - 0.45) : 0} />
  </Kamera></Blatt>;
};

// ─── 8 · Der eine, der wirklich weniger bekam ────────────────────────────────────────────────────────────
export const Einer: S = ({s, T}) => {
  const b = blickfahrt(s, [{t: T.mensch - 0.3, x: 960, y: 490, z: 1.1}, {t: T.zehntausend + 0.2, x: 1000, y: 545, z: 1.05}, {t: T.anderen, x: 1040, y: 570, z: 1.13}]), fort = lauf(s, T.zehntausend - 0.1, T.zehntausend + 0.45, 0, 1), m = lebt({}, mische(LEISE.aufmerksam, LEISE.bedrueckt, lauf(s, T.zehntausend - 0.4, T.zehntausend + 0.3, 0, 1)), s, 'otto'), k = {...ERWACHSEN, h: 1480, kopf: 0.195}, X = (i: number) => 960 + (i - 4.5) * 172;
  const f = {p: OTTO, k, wo: [960, 1690] as P, kl: {oben: '#6E8C4E', unten: '#3B2A20', kragen: '#F4EDE0'}, H: m.H, m: {...m.m, blick: [mix(0, 0.75, fort), 0.75] as P}, dreh: 0.08, schaut: mix(0, 0.3, fort), schatten: false, zL: {p: [610, 742] as P, winkel: 30, ell: -1 as const}, zR: {p: [1310, 742] as P, winkel: 150, ell: 1 as const}, gL: GRIFFE.flach, gR: GRIFFE.flach};
  return <Blatt g="#F3A683"><Kamera b={b}><rect x={-300} y={-300} width={2600} height={1200} fill="#EE9C78" />{n(18).map((i) => <path key={i} d={`M${i * 140 - 250} -300V800`} stroke="#F5B596" strokeWidth={34} />)}
    <Form d={rund(130, 60, 380, 560, 8)} f="#A66F43" w={10} />{[0, 1, 2].map((r) => <g key={r}><rect x={150} y={84 + r * 178} width={340} height={154} fill="#7E4F2C" />{n(11).map((j) => <Form key={j} d={rund(158 + j * 29, 106 + r * 178 + z(`bu${r}${j}`) * 34, 25, 130 - z(`bu${r}${j}`) * 34, 3)} f={['#E0493E', '#2E7D78', '#F2B93B', '#4A3A6B', '#F4EDE0'][(j * 3 + r) % 5]} w={4} />)}</g>)}
    <Form d={rund(1420, 90, 330, 330, 8)} f="#8FC9DC" w={11} /><path d="M1585 90V420M1420 250H1750" stroke="#F3E7CF" strokeWidth={14} /><Lampe x={960} y={-300} l={280} f="#2E7D78" />
    <Leib {...f} ohneArme />
    <path d="M-300 790H2300V1500H-300Z" fill="#8A5A36" /><path d="M-300 720H2300V880H-300Z" fill="#B97F4F" /><path d="M-300 720H2300M-300 882H2300" stroke={K} strokeWidth={9} />
    <Leib {...f} nur="L" /><Leib {...f} nur="R" />
    {n(10).map((i) => { const x = X(i), y = 838, l = i === 9; return <g key={i}>{l && <path d={rund(x - 72, y - 40, 144, 78, 10)} fill="white" fillOpacity={0.12} stroke="white" strokeWidth={7} strokeDasharray="18 13" opacity={fort} />}<g opacity={l ? 1 - fort : 1} transform={`translate(${x} ${y - (l ? fort * 130 : 0)})`}><Buendel g={0.94} /></g><Text x={x} y={946} g={34} f={l && fort > 0.5 ? '#FFB3AA' : '#FFF3D9'} eng={-0.01}>10.000</Text></g>; })}
    <Marke x={X(9) - 40} y={610} text="−10.000 €" g={60} f="#FF8A80" k={plopp(s, T.zehntausend + 0.25)} />
  </Kamera></Blatt>;
};

// ─── 9 · Renate und die Nudeln ───────────────────────────────────────────────────────────────────────────
export const Nudeln: S = ({s, T}) => {
  const a = T.nudeln + 0.05, b = blickfahrt(s, [{t: a - 0.3, x: 1010, y: 560, z: 1.3}, {t: a + 3.4, x: 960, y: 545, z: 1.02}]), k = {...ERWACHSEN, h: 1500, kopf: 0.215}, wo: P = [1000, 1650], L: P = [838, 838], R: P = [1162, 838], zieh = lauf(s, a + 0.35, a + 1.25, 0, 1, (x) => x), kaut = s > a + 1.2 ? Math.sin((s - a) * 11) * 0.5 + 0.5 : 0;
  const kl = {oben: '#2E7D78', unten: '#2B3A55', kragen: '#F4EDE0'}, arme = {p: RENATE, wo, k, kl, dreh: -0.06, zL: {p: L, winkel: 30, ell: -1 as const}, zR: {p: R, winkel: 150, ell: 1 as const}, gL: GRIFFE.haelt, gR: GRIFFE.haelt, schatten: false}, m = lebt({}, LEISE.freundlich, s, 'renate');
  const mund: P = [992, 452];
  return <Blatt g="#FFC94A"><Kamera b={b}><rect x={-300} y={-300} width={2600} height={1700} fill="#FFD668" />{n(20).map((i) => <path key={i} d={`M${i * 130 - 280} -300V760`} stroke="#FFE08A" strokeWidth={40} />)}
    <path d="M-300 560H640V760H-300ZM1380 560H2300V760H1380Z" fill="#F4EDE0" />{n(20).map((i) => <path key={i} d={`M${i * 130 - 280} 560V760`} stroke="#D8CDB6" strokeWidth={5} />)}<path d="M-300 660H640M1380 660H2300" stroke="#D8CDB6" strokeWidth={5} /><path d="M-300 560H2300" stroke={K} strokeWidth={0} />
    {/* Fenster mit dem Preisschild */}
    <Form d={rund(150, 70, 470, 430, 10)} f="#F3E7CF" s="#CDBD9C" w={11} /><Innen d={rund(184, 104, 402, 362, 6)}><rect x={180} y={100} width={420} height={370} fill="#8FD0E6" /><path d="M180 380Q300 320 420 370T600 350V480H180Z" fill="#7FBF8E" /><path transform={`translate(${260 + (s - a) * 16} 180)`} d="M-60 0Q-56 -24 -30 -18Q-16 -44 12 -32Q40 -42 50 -16Q72 -16 74 0Z" fill="white" /><g transform={`rotate(${Math.sin((s - a) * 2.6) * 5 * Math.exp(-(s - a) * 0.45)} 385 170)`}><Schild x={385} y={250} alt="100.000 €" neu="90.000 €" rot g={1.62} /></g></Innen><path d={rund(184, 104, 402, 362, 6)} fill="none" stroke={K} strokeWidth={10} /><Form d={rund(120, 490, 530, 34, 6)} f="#F3E7CF" w={9} /><Pflanze x={560} y={492} g={0.62} s={s} />
    <Lampe x={1000} y={-320} l={300} /><Form d={rund(1420, 120, 420, 210, 10)} f="#2E6B58" w={11} /><path d="M1630 120V330" stroke={K} strokeWidth={7} /><circle cx={1600} cy={230} r={9} fill={GELB} /><circle cx={1660} cy={230} r={9} fill={GELB} /><path d="M1440 430H1840" stroke={K} strokeWidth={13} />{[1480, 1570, 1660, 1760].map((x, i) => <g key={x} transform={`rotate(${Math.sin(s * 1.5 + i) * 1.6} ${x} 430)`}><path d={`M${x} 430V${500 + (i % 2) * 26}`} stroke={K} strokeWidth={9} /><Form d={`M${x - 26} ${500 + (i % 2) * 26}H${x + 26}V${540 + (i % 2) * 26}Q${x} ${564 + (i % 2) * 26} ${x - 26} ${540 + (i % 2) * 26}Z`} f="#7C8FA6" w={6} /></g>)}
    <Leib {...arme} m={{...m.m, blick: [lauf(s, a + 1.3, a + 1.5, 0, -0.1), 0.25 - lauf(s, a + 1.5, a + 1.7, 0, 0.3)], auf: zieh < 1 ? 0.22 : kaut * 0.1, breit: zieh < 1 ? 0.55 : 0.9, bogen: zieh < 1 ? 0 : 0.5}} ohneArme />
    <path d="M-300 905H2300V1500H-300Z" fill="#C2503F" /><path d="M-300 905H2300" stroke={K} strokeWidth={11} />{n(22).map((i) => <path key={i} d={`M${i * 120 - 300} 905V1400`} stroke="#F4EDE0" strokeWidth={30} opacity={0.3} />)}<path d="M-300 985H2300" stroke="#F4EDE0" strokeWidth={30} opacity={0.3} />
    {zieh < 1 && [-9, 9].map((d) => <g key={d} fill="none" strokeLinecap="round"><path d={`M${mund[0] + d * 0.5} ${mund[1]}Q${mund[0] + d * 3 + Math.sin(s * 22) * 9} ${mix(620, 560, zieh)} ${mund[0] + d * 2} ${mix(780, mund[1] + 14, zieh)}`} stroke={K} strokeWidth={22} /><path d={`M${mund[0] + d * 0.5} ${mund[1]}Q${mund[0] + d * 3 + Math.sin(s * 22) * 9} ${mix(620, 560, zieh)} ${mund[0] + d * 2} ${mix(780, mund[1] + 14, zieh)}`} stroke="#F6D679" strokeWidth={13} /></g>)}
    <g transform="translate(-330 0)"><g stroke="#F6D679" strokeWidth={15} fill="none" strokeLinecap="round"><path d="M1200 800C1230 730 1290 790 1320 740S1400 790 1460 800M1220 805C1260 760 1300 750 1350 790S1420 740 1450 800M1240 790Q1330 700 1430 795" /><path d="M1200 800C1230 730 1290 790 1320 740S1400 790 1460 800" stroke="#D9A63A" strokeWidth={4} /></g><circle cx={1275} cy={772} r={24} fill="#D8432F" stroke={K} strokeWidth={6} /><circle cx={1392} cy={772} r={20} fill="#D8432F" stroke={K} strokeWidth={6} /><Form d="M1160 795H1500C1495 890 1430 935 1330 935S1165 890 1160 795Z" f="#F8F6EE" s="#CFC9B6" w={9} /><path d="M1172 838H1488" stroke="#3E86B5" strokeWidth={14} /></g>
    <Dampf s={s} x={1000} y={730} g={1.3} o={0.45} /><Leib {...arme} nur="L" /><Leib {...arme} nur="R" />
  </Kamera></Blatt>;
};

// ─── 7b · Straßenhöhe: jemand rechnet es mit Kreide vor ──────────────────────────────────────────────────
export const Tafel: S = ({s, T}) => {
  const a = T.million - 0.85, b = blickfahrt(s, [{t: a - 0.3, x: 900, y: 560, z: 1.02, dreh: -1.5}, {t: a + 2.4, x: 860, y: 580, z: 1.16, dreh: 0.5}]), z1 = lauf(s, a - 0.05, a + 0.35, 0, 1), z2 = lauf(s, a + 0.4, a + 0.8, 0, 1), z3 = lauf(s, a + 0.95, a + 1.45, 0, 1, (x) => x), weg3 = lauf(s, a + 1.6, a + 2.2, 0, 1);
  const h: P = z2 < 1 ? [mix(560, 1120, z2 > 0 ? z2 : z1), (z2 > 0 ? 560 : 390) + Math.sin(s * 34) * 9] : [mix(480, 1210, z3) + weg3 * 260, mix(720, 740, z3) + Math.sin(s * 34) * 9 * (1 - weg3) + weg3 * 240];
  const zeile = (k: number, y: number, text: string, g: number, f: string) => <Innen d={`M380 ${y - g}H${380 + 920 * k}V${y + g * 0.4}H380Z`}><Text x={800} y={y} g={g} f={f}>{text}</Text></Innen>;
  return <Blatt g="#7CC4DE"><Kamera b={b}><Verlauf id="ta" stufen={[[0, '#6DB9DA'], [1, '#D9F0EC']]} /><rect x={-400} y={-400} width={2800} height={1400} fill="url(#ta)" />
    <path transform={`translate(${1500 + (s - a) * 20} 150)`} d="M-130 0Q-124 -46 -70 -36Q-42 -86 16 -64Q72 -84 96 -32Q142 -32 144 0Z" fill="white" opacity={0.9} />
    <path d="M-300 960L-180 60L1180 -150L1240 960Z" fill="#E9B44C" stroke={K} strokeWidth={12} strokeLinejoin="round" /><path d="M-360 90L-240 -80L1120 -330L1230 -110Z" fill="#B5453A" stroke={K} strokeWidth={12} strokeLinejoin="round" /><path d="M1240 960L1180 -150L1440 70L1480 960Z" fill="#C98F2E" stroke={K} strokeWidth={12} strokeLinejoin="round" />
    {n(5).map((i) => { const x = -80 + i * 250, y = 120 - i * 34; return <path key={i} d={`M${x} ${y}l150 -24v250l-150 20z`} fill="#FFE9A8" stroke={K} strokeWidth={9} />; })}
    <path d="M-400 940H2400V1500H-400Z" fill="#9AA5AE" /><path d="M-400 940H2400" stroke={K} strokeWidth={11} />{n(8).map((i) => <path key={i} d={`M${i * 330 - 200} 940L${i * 420 - 420} 1400`} stroke="#7B8794" strokeWidth={7} />)}<path d="M1620 945V560" stroke={K} strokeWidth={44} /><path d="M1620 945V560" stroke="#8A5A36" strokeWidth={26} /><Form d="M1440 600Q1400 420 1520 370Q1570 230 1700 320Q1850 370 1810 560Q1660 690 1440 600Z" f="#4FA06B" w={10} />
    <path d="M330 930L400 1040M1270 930L1210 1040" stroke={K} strokeWidth={34} /><ellipse cx={800} cy={1030} rx={560} ry={34} fill={K} opacity={0.25} />
    <Form d={rund(290, 250, 1020, 770, 22)} f="#A66F43" s="#7E4F2C" w={12} /><path d={rund(340, 300, 920, 670, 8)} fill="#1E3A30" stroke={K} strokeWidth={8} /><path d="M380 340Q700 420 1200 360M420 900Q800 820 1210 910" stroke="white" strokeWidth={34} opacity={0.05} fill="none" />
    {zeile(z1, 450, '10 Wohnungen', 104, '#F4F0DC')}{zeile(z2, 620, '× 100.000 €', 104, '#F4F0DC')}<path d={`M420 682H${mix(420, 1180, z2)}`} stroke="#F4F0DC" strokeWidth={9} strokeLinecap="round" opacity={z2} />{zeile(z3, 850, '1.000.000 €', 132, '#7DF0A8')}
    <Arm a={[h[0] + 1150, h[1] + 1000]} e={[h[0] + 600, h[1] + 520]} h={[h[0] + 92, h[1] + 84]} b={104} f="#8E5BA6" s="#6B3F80" griff="greift" gr={1.45} haut="#E8B896" hautS="#C08A66" haelt={<Form d={rund(40, -12, 62, 20, 5)} f="#FFFFFF" w={5} />} />
  </Kamera></Blatt>;
};
