import React from 'react';
import {Figur, GRIFFE, Hand, Koerper, POSEN} from '../../../src/v2/figur';
import {Form, Lichtkegel, rund, Stil, Strang, Text, useUid, Verlauf} from '../../../src/v2/form';
import {Miene, MIENEN, mische, Person} from '../../../src/v2/gesicht';
import {P} from '../../../src/v2/rechnen';

// SHORT-BILDPLAN „Das Erbe, das keiner will“ (T16). Ein Gegenstand trägt alles: Karls Schlüsselbund, an dem seine Schulden als Papierband hängen.
// Zweiter Träger: das Familienfoto. Wer ausschlägt, fehlt darin. Bildplan: docs/FINANZNEO-VISUELLE-REGIE-PHASE-08.md
const LINIE = '#2B1B1A', ROT = '#C63D2E', PAPIER = '#F4E8D0', AMT = '#3F5E5A';
const Bild: React.FC<{f: string; children: React.ReactNode}> = ({f, children}) => <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{background: f}}><Stil kontur={LINIE} w={5} licht={[-9, -6]} tiefe={0.2}>{children}</Stil></svg>;

/** Schuldenband: ein langer Kassenbon, der überall hinterherhängt. o = Beschriftung ab */
const Band: React.FC<{d: string; b?: number; text?: boolean}> = ({d, b = 46, text = true}) => {
  const id = useUid();
  return <g fill="none" strokeLinejoin="round" strokeLinecap="butt"><path d={d} stroke={LINIE} strokeWidth={b + 9} /><path d={d} stroke={ROT} strokeWidth={b} /><path d={d} stroke="#E3705F" strokeWidth={b * 0.86} strokeDasharray="3 40" opacity={0.7} />
    {text && <><path id={id} d={d} /><text fontFamily="Inter" fontWeight={800} fontSize={b * 0.5} fill="#FFE9DC" letterSpacing="0.06em" dy={b * 0.18}><textPath href={`#${id}`}>{'  MAHNUNG  ·  RATE OFFEN  ·  KREDIT  ·  ZINSEN  ·  STROM  '.repeat(8)}</textPath></text></>}</g>;
};
const Bund: React.FC<{x: number; y: number; g?: number; r?: number}> = ({x, y, g = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${g})`}>
    {[[-24, '#D9A93A'], [16, '#B9BEC2']].map(([w, f], i) => <g key={i} transform={`rotate(${w})`}><Form d="M-13 40H13V150H34V168H13V184H28V202H-13Z" f={f as string} /><Form d="M-34 58a34 34 0 1 1 68 0a34 34 0 1 1 -68 0Z" f={f as string} /><circle cy={48} r={11} fill={LINIE} /></g>)}
    <circle r={42} fill="none" stroke={LINIE} strokeWidth={20} /><circle r={42} fill="none" stroke="#DDE1E3" strokeWidth={10} />
  </g>
);
const Stempel: React.FC<{x: number; y: number; r?: number; g?: number; t?: string}> = ({x, y, r = -12, g = 1, t = 'NEIN'}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${g})`}><rect x={-108} y={-48} width={216} height={96} rx={12} fill={PAPIER} stroke={ROT} strokeWidth={11} /><Text x={0} y={27} g={76} f={ROT} eng={0.02}>{t}</Text></g>;

// ─── Die Familie ───────────────────────────────────────────────────────────────────────────────────────────
type Glied = {p: Person; m: Partial<Miene>; oben: string; unten: string; k: Partial<Koerper>; x: number; y: number; dreh?: number};
const FAM: Record<'karl' | 'tochter' | 'enkel' | 'bruder' | 'nichte', Glied> = {
  karl: {p: {haut: '#E6BE9E', haar: '#D8D3C8', frisur: 'kranz', b: 0.98, h: 1.08, kiefer: 0.6, kinn: 0.3, alter: 1, ohr: 1.25, bart: 'schnurr', nase: {art: 'voll', lang: 0.9, breit: 0.8}, augen: 'mandel'}, m: MIENEN.froh, oben: '#6B7A5A', unten: '#3B3A36', k: {h: 940, kopf: 0.2, bauch: 0.17}, x: 450, y: 1290},
  bruder: {p: {haut: '#DDB08C', haar: '#8F8A82', frisur: 'seite', b: 1.08, h: 1.02, kiefer: 0.8, kinn: 0.1, alter: 0.85, brille: 'eckig', nase: {art: 'voll', lang: 0.7, breit: 0.9}, augen: 'mandel'}, m: MIENEN.ruhig, oben: '#8A5A34', unten: '#3B3A36', k: {h: 900, kopf: 0.2, bauch: 0.2, schulter: 0.24}, x: 165, y: 1330},
  nichte: {p: {haut: '#C98F68', haar: '#3A241C', frisur: 'locken', b: 0.93, h: 1, kiefer: 0.4, kinn: 0.4, alter: 0.35, augen: 'mandel', lippe: '#A84A48', nase: {art: 'voll', lang: 0.4, breit: 0.5}}, m: MIENEN.froh, oben: '#B9863A', unten: '#3B3A36', k: {h: 860, kopf: 0.2}, x: 735, y: 1330},
  tochter: {p: {haut: '#E9BF9C', haar: '#7A3E26', frisur: 'bob', b: 0.94, h: 1, kiefer: 0.45, kinn: 0.35, alter: 0.5, augen: 'mandel', lippe: '#B0504A', nase: {art: 'voll', lang: 0.5, breit: 0.4}}, m: MIENEN.froh, oben: '#2F6A6B', unten: '#2B2F3A', k: {h: 880, kopf: 0.21}, x: 300, y: 1640},
  enkel: {p: {haut: '#E3B48F', haar: '#4A2C1C', frisur: 'igel', b: 0.95, h: 0.98, kiefer: 0.6, kinn: 0.4, alter: 0.2, r: 25, nase: {art: 'knopf', breit: 0.3}}, m: MIENEN.froh, oben: '#D7C49A', unten: '#2B2F3A', k: {h: 850, kopf: 0.21}, x: 620, y: 1640},
};
type Wer = keyof typeof FAM;
const ORDNUNG: Wer[] = ['bruder', 'nichte', 'karl', 'tochter', 'enkel'];
/** Ausgeschnitten: Die Person fehlt im Foto, nur ihr Umriss bleibt. grau = verstorben, bleibt aber Teil des Bildes */
const Fehlt: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) => {
  const id = useUid();
  return <g><filter id={id} x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="a" /><feFlood floodColor="#FFF6E2" /><feComposite in2="a" operator="in" result="rand" /><feFlood floodColor="#D9C49A" /><feComposite in2="SourceAlpha" operator="in" result="loch" /><feMerge><feMergeNode in="rand" /><feMergeNode in="loch" /></feMerge></filter>{k < 1 && <g opacity={1 - k}>{children}</g>}<g opacity={k} filter={`url(#${id})`}>{children}</g></g>;
};
type Stand = {weg?: Partial<Record<Wer, number>>; m?: Partial<Record<Wer, Partial<Miene>>>; dreh?: Partial<Record<Wer, number>>; hand?: Partial<Record<Wer, {l?: P; r?: P; gl?: keyof typeof GRIFFE; gr?: keyof typeof GRIFFE}>>};
const Grau: React.FC<{an: boolean; children: React.ReactNode}> = ({an, children}) => { const id = useUid(); return an ? <g filter={`url(#${id})`} opacity={0.82}><filter id={id}><feColorMatrix type="saturate" values="0" /></filter>{children}</g> : <>{children}</>; };
/** Das Foto, 900 × 1200, Nullpunkt oben links */
const Foto: React.FC<Stand & {children?: React.ReactNode; tot?: boolean}> = ({weg = {}, m = {}, dreh = {}, hand = {}, tot = true, children}) => {
  const id = useUid();
  return <g><clipPath id={id}><rect width={900} height={1200} /></clipPath><g clipPath={`url(#${id})`}>
    <Verlauf id={`${id}h`} stufen={[[0, '#A9C3BC'], [0.55, '#D8D6B8'], [1, '#C2B27E']]} /><rect width={900} height={1200} fill={`url(#${id}h)`} />
    <path d="M0 520Q200 430 420 500T900 440V1200H0Z" fill="#8FA47C" /><path d="M0 640Q300 560 900 650V1200H0Z" fill="#74895F" />
    <g transform="translate(780 470)"><path d="M0 0V-190" stroke="#5B4632" strokeWidth={24} /><path d="M-130 -190Q-150 -330 -10 -350Q140 -340 130 -200Q80 -130 0 -150Q-80 -130 -130 -190Z" fill="#5F7A4F" /></g>
    {ORDNUNG.map((w) => { const g = FAM[w], h = hand[w]; return <Fehlt key={w} k={weg[w] ?? 0}><Grau an={w === 'karl' && tot}><g transform={`translate(${g.x} ${g.y})`}><Figur p={g.p} m={m[w] ?? g.m} dreh={dreh[w] ?? 0} kl={{oben: g.oben, unten: g.unten}} k={g.k} pose={POSEN.steht} zielL={h?.l} zielR={h?.r} griffL={GRIFFE[h?.gl ?? 'greift']} griffR={GRIFFE[h?.gr ?? 'greift']} /></g></Grau></Fehlt>; })}
    {children}
  </g></g>;
};
const Rahmen: React.FC<{x: number; y: number; g: number; b?: number; h?: number; f?: string; children: React.ReactNode}> = ({x, y, g, b = 900, h = 1200, f = '#7A4A28', children}) => <g transform={`translate(${x} ${y}) scale(${g})`}><path d={rund(-54, -30, b + 124, h + 130, 10)} fill="#1C0F0A" opacity={0.3} /><Stil w={5 / g}><Form d={rund(-64, -64, b + 128, h + 128, 12)} f={f} /></Stil><rect x={-26} y={-26} width={b + 52} height={h + 52} fill="#F2E7CE" />{children}<rect width={b} height={h} fill="none" stroke={LINIE} strokeWidth={4 / g} /></g>;

const Tapete: React.FC<{dunkel?: number}> = ({dunkel = 0}) => { const id = useUid(); return <g><pattern id={id} width={180} height={180} patternUnits="userSpaceOnUse"><rect width={180} height={180} fill="#C98A3C" /><circle cx={90} cy={90} r={74} fill="#D79C4C" /><circle cx={90} cy={90} r={46} fill="#B9722E" /><circle cx={90} cy={90} r={20} fill="#E0AE62" /></pattern><rect width={1080} height={1920} fill={`url(#${id})`} />{dunkel > 0 && <rect width={1080} height={1920} fill="#0E1626" opacity={dunkel} />}</g>; };
const Fisch: React.FC<{x: number; y: number; g?: number; r?: number; m?: 'staunt' | 'ruhig'}> = ({x, y, g = 1, r = 0, m = 'ruhig'}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${g})`}><Form d="M-70 0Q-150 -74 -168 -50Q-150 -6 -170 46Q-150 66 -70 14Z" f="#E8792E" /><Form d="M-20 -56Q20 -112 66 -66Z" f="#E8792E" /><Form d="M-92 0Q-40 -78 44 -66Q110 -48 112 0Q104 56 40 66Q-44 74 -92 0Z" f="#F2933C" glanz="M-30 -44Q10 -56 40 -50" /><path d="M20 -58Q-6 0 22 58" fill="none" stroke="#C9601E" strokeWidth={5} /><circle cx={66} cy={-14} r={22} fill="white" stroke={LINIE} strokeWidth={4} /><circle cx={m === 'staunt' ? 68 : 74} cy={-12} r={10} fill={LINIE} />{m === 'staunt' ? <ellipse cx={106} cy={20} rx={7} ry={10} fill={LINIE} /> : <path d="M92 24q10 2 14 -6" stroke={LINIE} strokeWidth={5} fill="none" strokeLinecap="round" />}<path d="M-10 12q26 26 -14 36" fill="#E8792E" stroke={LINIE} strokeWidth={5} /></g>;
const Aquarium: React.FC<{x: number; y: number; g?: number; fisch: React.ReactNode; vorn?: React.ReactNode}> = ({x, y, g = 1, fisch, vorn}) => <g transform={`translate(${x} ${y}) scale(${g})`}>
  <rect x={0} y={0} width={620} height={400} fill="#BFE3E0" opacity={0.55} /><rect x={0} y={56} width={620} height={344} fill="#3E9AA0" opacity={0.78} /><path d="M0 56H620" stroke="#D8F4F0" strokeWidth={8} /><path d="M0 362Q120 330 260 356T620 344V400H0Z" fill="#D9BE84" />
  <Strang teile={[['M80 360Q50 280 92 220T76 120', 20], ['M130 364Q160 300 124 240', 18]]} f="#4E8B4B" /><Form d="M440 356V276Q440 246 470 246H540Q568 246 568 276V356Z" f="#A9A7A0" /><path d="M478 356V306Q504 280 530 306V356Z" fill="#33413F" />
  {fisch}{[0, 1, 2].map((i) => <circle key={i} cx={392 + i * 9} cy={190 - i * 46} r={9 - i * 2} fill="none" stroke="#E4FAF7" strokeWidth={4} />)}<path d="M40 84V300" stroke="white" strokeWidth={14} opacity={0.35} strokeLinecap="round" />
  <rect x={0} y={0} width={620} height={400} fill="none" stroke={LINIE} strokeWidth={9} /><Form d={rund(-14, -34, 648, 44, 8)} f="#3A3230" /><Form d={rund(-14, 392, 648, 30, 6)} f="#3A3230" />{vorn}</g>;
const Kommode: React.FC<{y: number}> = ({y}) => <g><Form d={rund(-40, y, 1160, 54, 8)} f="#7E4B26" /><Form d={`M-20 ${y + 54}H1100V1920H-20Z`} f="#6B3D1E" /><path d={`M350 ${y + 54}V1920M730 ${y + 54}V1920`} stroke={LINIE} strokeWidth={6} /></g>;

// ─── Die Folge ─────────────────────────────────────────────────────────────────────────────────────────────
const A1: React.FC = () => <Bild f="#C98A3C"><Tapete />
  <Rahmen x={318} y={250} g={0.5}><Foto tot /></Rahmen><path d="M300 300L420 214L446 246L300 352Z" fill="#1B1716" />
  <Kommode y={1330} /><Aquarium x={70} y={940} g={0.92} fisch={<Fisch x={270} y={210} g={1.1} m="staunt" />} />
  <Band d="M850 1262C850 1190 990 1200 980 1270C970 1360 800 1330 800 1420C800 1520 1000 1500 990 1600C980 1700 560 1610 420 1690C280 1770 300 1860 120 1960" b={58} />
  <Bund x={850} y={1130} g={0.95} r={10} />
</Bild>;
const Gross: React.FC<{children: React.ReactNode}> = ({children}) => <g><Tapete /><Rahmen x={66} y={262} g={1.054}>{children}</Rahmen></g>;
const A2: React.FC = () => <Bild f="#C98A3C"><Gross><Foto m={{tochter: MIENEN.erschrocken, enkel: {...MIENEN.ruhig, blick: [-0.9, 0.1]}, bruder: {...MIENEN.skeptisch, blick: [0.8, 0.6]}, nichte: {...MIENEN.ruhig, blick: [-0.8, 0.6]}, karl: MIENEN.ruhig}} hand={{tochter: {l: [-190, -640], r: [60, -625], gl: 'offen'}}}>
  <Band d="M455 720C450 800 540 850 500 930C470 1000 420 930 392 985" b={40} /><Bund x={388} y={972} g={0.8} r={8} /></Foto></Gross></Bild>;
const A3: React.FC = () => <Bild f="#C98A3C"><Gross><Foto weg={{tochter: 1}} m={{enkel: MIENEN.erschrocken, bruder: {...MIENEN.skeptisch, blick: [0.9, 0.7]}, nichte: {...MIENEN.sorge, blick: [-0.7, 0.8]}, karl: MIENEN.ruhig}} hand={{enkel: {l: [-60, -610], r: [185, -640], gr: 'offen'}}}>
  <Band d="M455 760C470 850 400 880 330 930C240 1000 240 1130 370 1130C480 1130 470 1000 540 990" b={40} /><Stempel x={270} y={985} /><Bund x={545} y={975} g={0.8} r={-6} /></Foto></Gross></Bild>;
const A4: React.FC = () => <Bild f="#C98A3C"><Gross><Foto weg={{tochter: 1, enkel: 1, bruder: 1, nichte: 1}} m={{karl: MIENEN.sorge}}>
  <Band d="M455 720C470 860 330 880 250 960C190 1050 320 1130 450 1080C560 1040 720 1110 760 1000C800 880 560 900 420 850C300 800 60 830 90 690C120 560 330 640 450 640C600 640 640 560 790 610C880 660 870 760 800 800" b={34} />
  <Stempel x={290} y={1010} g={0.8} /><Stempel x={640} y={1075} r={8} g={0.8} /><Stempel x={150} y={720} r={-6} g={0.72} /><Stempel x={745} y={690} r={11} g={0.72} /><Bund x={800} y={830} g={0.66} r={-10} /></Foto></Gross></Bild>;
const Leer: React.FC<{n: number}> = ({n}) => <g><rect width={900} height={1200} fill="#A8A58A" /><rect y={760} width={900} height={440} fill="#7E8367" />{new Array(n).fill(0).map((_, i) => { const x = 900 * ((i + 0.5) / n), b = Math.min(150, 340 / n), y = 480 + (i % 2) * 90; return <path key={i} d={`M${x - b * 1.7} 1200V${y + b * 2.3}Q${x - b * 1.6} ${y + b * 1.35} ${x - b * 0.4} ${y + b * 1.1}A${b} ${b * 1.15} 0 1 1 ${x + b * 0.4} ${y + b * 1.1}Q${x + b * 1.6} ${y + b * 1.35} ${x + b * 1.7} ${y + b * 2.3}V1200Z`} fill="#D9C49A" stroke="#FFF6E2" strokeWidth={12} />; })}</g>;
const Wand: React.FC = () => <g><Rahmen x={330} y={520} g={0.42}><Foto weg={{tochter: 1, enkel: 1, bruder: 1, nichte: 1}} m={{karl: MIENEN.sorge}} /></Rahmen>{([[70, 300, 0.2, 2], [390, 190, 0.18, 1], [660, 240, 0.2, 3], [900, 440, 0.2, 2], [60, 680, 0.2, 1], [820, 800, 0.24, 2], [90, 1040, 0.19, 3]] as const).map(([x, y, g, n], i) => <Rahmen key={i} x={x} y={y} g={g} f={i % 2 ? '#4E3A2A' : '#8A6A3A'}><Leer n={n} /></Rahmen>)}</g>;
const A5: React.FC = () => { const id = useUid(), kegel = 'M700 1500L470 60Q760 -30 1120 130L1130 690Z'; return <Bild f="#1A1A22"><Tapete /><Wand /><Kommode y={1330} />
  <rect width={1080} height={1920} fill="#0B1220" opacity={0.86} />
  <clipPath id={id}><path d={kegel} /></clipPath><g clipPath={`url(#${id})`}><Tapete /><Wand /><rect width={1080} height={1920} fill="#FFE7A8" opacity={0.14} /></g><Lichtkegel von={[720, 1490]} a={[470, 60]} b={[1130, 640]} o={0.35} breite={40} />
  <Band d="M330 1290C360 1230 250 1220 220 1300C190 1400 420 1400 380 1500C340 1620 140 1560 120 1700C110 1800 200 1840 180 1960" b={44} /><Bund x={335} y={1170} g={0.62} r={14} />
  <g transform="translate(770 1690) rotate(-112) scale(2.1)"><Stil w={3}><Hand haut="#C99672" g={GRIFFE.greift} haelt={<g transform="translate(20 0)"><Form d={rund(-30, -22, 100, 44, 8)} f="#39424C" /><Form d="M66 -24L104 -40V40L66 24Z" f="#59646F" /></g>} /><Form d="M-260 -46H-18V46H-260Z" f="#2B3348" /><Form d="M-36 -40H-8V40H-36Z" f="#EDEDE6" /></Stil></g>
</Bild>; };
const BEAMT: Person = {haut: '#D9A680', haar: '#51473F', frisur: 'seite', b: 0.98, h: 1.04, kiefer: 0.6, kinn: 0.25, alter: 0.6, brille: 'rund', nase: {art: 'voll', lang: 0.7, breit: 0.6}, augen: 'mandel'};
const Amt: React.FC = () => <g><rect width={1080} height={1920} fill="#B7C4B8" /><path d="M0 1010H1080" stroke="#94A598" strokeWidth={10} /><rect y={1015} width={1080} height={905} fill="#9DAF9F" />{[0, 1, 2, 3].map((r) => [0, 1, 2].map((s) => <g key={`${r}${s}`} transform={`translate(${36 + s * 118} ${240 + r * 190})`}><Form d={rund(0, 0, 108, 180, 5)} f="#7F9386" /><rect x={24} y={34} width={60} height={26} fill="#E9E5D3" /><path d="M34 100H74" stroke={LINIE} strokeWidth={9} strokeLinecap="round" /></g>))}
  <Form d={rund(690, 250, 320, 104, 10)} f={AMT} /><Text x={850} y={320} g={48} f="#EFF3E6" eng={0}>Das Land</Text></g>;
const Tisch: React.FC<{y: number}> = ({y}) => <g><Form d={`M-20 ${y}H1100V${y + 150}H-20Z`} f="#C7B08A" /><Form d={`M-20 ${y + 150}H1100V1940H-20Z`} f="#A88F68" /></g>;
/** Stempelhalter: „JA“ hängt da, am zweiten Haken ist nur noch der helle Fleck */
const Halter: React.FC<{x: number; y: number}> = ({x, y}) => { const Griffel = 'M-24 40Q-34 90 -20 128H-58V176H58V128H20Q34 90 24 40Q0 10 -24 40Z'; return <g transform={`translate(${x} ${y})`}><Form d={rund(-190, 356, 380, 34, 10)} f="#5A4632" /><Form d={rund(-14, 0, 28, 360, 6)} f="#5A4632" /><Form d={rund(-180, 0, 360, 30, 10)} f="#5A4632" />
  <g transform="translate(-112 26)"><Form d={Griffel} f="#8C3A2E" /><Form d={rund(-58, 128, 116, 48, 4)} f="#D8CBB0" /><Text x={0} y={165} g={38} f={LINIE} eng={0}>JA</Text></g>
  <g transform="translate(112 26)"><path d={Griffel} fill="none" stroke="#EFF3E6" strokeWidth={7} strokeDasharray="16 13" /><Text x={0} y={165} g={34} f="#EFF3E6" eng={0}>NEIN</Text><path d="M0 -4V22Q0 38 16 34" fill="none" stroke={LINIE} strokeWidth={8} strokeLinecap="round" /></g></g>; };
const A6: React.FC = () => <Bild f="#B7C4B8"><Amt /><g transform="translate(470 1760)"><Figur p={BEAMT} m={mische(MIENEN.erschrocken, {...MIENEN.sorge, blick: [0.9, 0.25]} as Miene, 0.6)} dreh={0.35} kl={{oben: '#E9E3D2', unten: '#2D3440', vorn: <Form d="M-15 -330H15L22 -120L0 -92L-22 -120Z" f="#7C3B34" />}} k={{h: 1180, kopf: 0.2, bauch: 0.14}} pose={POSEN.steht} zielL={[-210, -470]} zielR={[400, -800]} griffL={GRIFFE.flach} griffR={GRIFFE.zeigt} drehR={48} /></g>
  <Tisch y={1330} /><g transform="translate(12 134) scale(0.9)"><Halter x={850} y={938} /></g><Band d="M300 -20C330 120 250 190 330 330C400 460 120 560 90 760C60 980 250 1120 236 1370C240 1450 520 1370 560 1470C560 1540 200 1480 210 1600C220 1700 700 1600 760 1720C800 1800 620 1860 640 1960" b={50} /><Bund x={236} y={1370} g={0.92} r={64} />
</Bild>;
const Tresor: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`}><Form d={rund(0, 0, 400, 430, 22)} f="#5B6E73" /><Form d={rund(34, 34, 332, 362, 14)} f="#6E838A" /><circle cx={200} cy={220} r={84} fill="#46575C" stroke={LINIE} strokeWidth={7} />{[0, 60, 120].map((w) => <path key={w} d="M-74 0H74" transform={`translate(200 220) rotate(${w})`} stroke="#C9D3D3" strokeWidth={17} strokeLinecap="round" />)}<Text x={200} y={96} g={40} f="#EFF3E6" eng={0}>Landeskasse</Text><Form d={rund(40, 430, 60, 34, 4)} f="#3C484B" /><Form d={rund(300, 430, 60, 34, 4)} f="#3C484B" /></g>;
const A7: React.FC = () => { const oben = 210, unten = 1010; return <Bild f="#23403D"><rect width={1080} height={1920} fill="#23403D" /><rect y={1690} width={1080} height={230} fill="#182E2C" />
  <g transform="translate(560 270)"><Form d={rund(0, 60, 400, 330, 8)} f="#D8A35A" /><rect x={28} y={88} width={344} height={274} fill="#F2DDB0" /><Form d={rund(60, 230, 150, 78, 14)} f="#7C8F5E" /><Form d={rund(250, 170, 88, 192, 4)} f="#7E4B26" /><rect x={70} y={120} width={96} height={78} fill="#9CC6CB" stroke={LINIE} strokeWidth={5} /><g transform="rotate(-7 200 60)"><Form d={rund(20, 0, 360, 96, 10)} f="#F6F1E4" /><Text x={200} y={66} g={54} f={LINIE} eng={0}>verkauft</Text></g></g>
  <path d="M555 560C480 600 470 660 392 690" fill="none" stroke="#8FD3A2" strokeWidth={16} strokeDasharray="4 30" strokeLinecap="round" />
  <Band d={`M250 -60V${unten}`} b={250} text={false} /><Band d="M250 0V0" b={1} text={false} />
  {new Array(9).fill(0).map((_, i) => <g key={i} transform={`translate(250 ${oben - 170 + i * 108})`}><Form d={rund(-112, 0, 224, 96, 8)} f="#8FC7A0" /><circle cx={0} cy={48} r={28} fill="#5E9E73" /><Text x={0} y={63} g={42} f="#EAF6EA">€</Text></g>)}
  <path d={`M125 ${unten}l25 -26l25 26l25 -26l25 26l25 -26l25 26l25 -26l25 26l25 -26l25 26`} fill="none" stroke="#23403D" strokeWidth={26} />
  <g transform="translate(320 1300) rotate(13)"><Form d="M-125 -190l25 26l25 -26l25 26l25 -26l25 26l25 -26l25 26l25 -26l25 26l25 -26V300H-125Z" f={ROT} />{['MAHNUNG', 'RATE OFFEN', 'ZINSEN', 'KREDIT'].map((t, i) => <Text key={t} x={0} y={-70 + i * 100} g={34} f="#FFE9DC" eng={0.02} dick={800}>{t}</Text>)}</g>
  <Tresor x={600} y={1000} /><Text x={620} y={770} g={36} f="#A9D9B6" a="start" eng={0} dick={700}>Das Geld aus der</Text><Text x={620} y={816} g={36} f="#A9D9B6" a="start" eng={0} dick={700}>Erbschaft reicht bis hier</Text><path d="M605 800H420L400 990" fill="none" stroke="#A9D9B6" strokeWidth={5} />
  <Text x={60} y={1668} g={30} f="#B5CBC5" a="start" eng={0} dick={600}>Schema. Wie viel übrig bleibt, ist in jedem Fall anders.</Text>
</Bild>; };
const A8: React.FC = () => <Bild f="#B7C4B8"><g transform="translate(-70 -150) scale(1.12)"><Amt /><g transform="translate(700 1800)"><Figur p={BEAMT} m={{...MIENEN.skeptisch, blick: [-0.9, 0.35]} as Miene} dreh={-0.6} kl={{oben: '#E9E3D2', unten: '#2D3440', vorn: <Form d="M-15 -330H15L22 -120L0 -92L-22 -120Z" f="#7C3B34" />}} k={{h: 1180, kopf: 0.2, bauch: 0.14}} pose={{...POSEN.denkt, kopf: -8}} zielR={[-40, -880]} zielL={[-130, -330]} griffR={GRIFFE.zeigt} griffL={GRIFFE.flach} /></g>
  <Tisch y={1390} /><Aquarium x={40} y={1006} g={0.95} fisch={<Fisch x={400} y={190} g={1.2} m="ruhig" />} vorn={<g transform="translate(210 300) rotate(-4)"><Form d={rund(-160, -44, 330, 96, 8)} f="#F6F1E4" /><Text x={5} y={-4} g={32} f={LINIE} eng={0}>Eigentum</Text><Text x={5} y={34} g={32} f={LINIE} eng={0}>des Landes</Text></g>} /><Bund x={905} y={1462} g={0.62} r={70} /></g>
</Bild>;

export const ERBE = [A1, A2, A3, A4, A5, A6, A7, A8];
