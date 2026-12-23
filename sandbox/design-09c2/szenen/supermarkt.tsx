import React from 'react';
import {random} from 'remotion';
import {Antlitz, Arm, Bild, Form, Fuss, K, Neon, NEON, ROT, rr, Strang, Txt, WEISS} from '../v2';

// B1: gleiche Aussage wie Short „Inflation“ (38 s): 100 € von 2020 kaufen heute so viel wie damals 79 €.
// Der Schein bleibt gleich groß (Budget konstant), der Regalpreis steigt, der Wagen wird nicht mehr voll.
const O = 690, U = 1345; // Rand und Boden des Wagens
const VOLL = O, HEUTE = U - 0.79 * (U - O); // 79 % der Höhe
const kante = (y: number, r: 1 | -1) => 540 + r * (430 - ((y - O) / (U - O)) * 90);

export const Ware: Record<string, React.ReactNode> = {
  milch: <g><Form d="M-62 0 V-150 L-40 -196 H44 L62 -150 V0Z" f="#F4FBFF" s="#B9CFDC"><rect x={-70} y={-96} width={140} height={60} fill="#3E8ED0" /></Form><path d="M-62 -150 H62 M-40 -196 L-20 -150" stroke={K} strokeWidth={5} /><path d={rr(-34, -218, 70, 24, 6)} fill="#F4FBFF" stroke={K} strokeWidth={6} /><Txt x={0} y={-54} g={34}>Milch</Txt></g>,
  brot: <g><Form d="M-120 0 Q-138 -96 -60 -112 Q20 -132 90 -106 Q142 -84 120 0Z" f="#D9914E" s="#A5612C" glanz="M-84 -78 Q-60 -94 -30 -96" /><path d="M-62 -84 l26 34 M-8 -94 l26 34 M46 -90 l26 34" stroke="#7A421B" strokeWidth={9} strokeLinecap="round" /></g>,
  kaese: <g><Form d="M-100 0 V-52 L84 -112 Q104 -80 100 0Z" f="#FFD063" s="#DB9A2C" /><path d="M-100 -52 L100 -46" stroke={K} strokeWidth={5} /><circle cx={-40} cy={-24} r={12} fill="#DB9A2C" /><circle cx={34} cy={-20} r={15} fill="#DB9A2C" /><circle cx={40} cy={-70} r={10} fill="#DB9A2C" /></g>,
  kaffee: <g><Form d="M-58 0 L-64 -150 Q-60 -168 -44 -168 H44 Q60 -168 64 -150 L58 0Z" f="#8A3E2C" s="#5C2418" glanz="M-42 -138 V-70"><path d="M-70 -120 H70 V-64 H-70Z" fill="#FFE6AE" /></Form><Txt x={0} y={-80} g={31} f={K}>Kaffee</Txt></g>,
  apfel: <g><Form d="M0 -88 Q-24 -104 -48 -86 Q-74 -52 -44 -12 Q-24 6 0 -4 Q24 6 44 -12 Q74 -52 48 -86 Q24 -104 0 -88Z" f="#EF5B52" s="#B32E33" glanz="M-42 -64 Q-46 -46 -38 -34" /><path d="M0 -88 Q2 -108 14 -116" stroke="#5B341C" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M8 -104 q26 -22 42 -4 q-20 18 -42 4Z" fill="#6CC46A" stroke={K} strokeWidth={5} /></g>,
  eier: <g>{[-66, -22, 22, 66].map((x) => <Form key={x} d={`M${x - 24} -46 Q${x - 22} -92 ${x} -92 Q${x + 22} -92 ${x + 24} -46Z`} f="#F6DCC0" s="#D3A884" w={5} />)}<Form d="M-104 0 L-112 -54 Q-88 -34 -66 -54 Q-44 -34 -22 -54 Q0 -34 22 -54 Q44 -34 66 -54 Q88 -34 112 -54 L104 0Z" f="#9FB0A6" s="#6E8076" /></g>,
  flasche: <g><Form d="M-34 0 V-130 Q-34 -156 -16 -170 V-214 H16 V-170 Q34 -156 34 -130 V0Z" f="#F3B63C" s="#C07F1C" glanz="M-20 -120 V-60"><rect x={-40} y={-104} width={80} height={56} fill="#F4FBFF" /></Form><path d={rr(-22, -236, 44, 28, 8)} fill="#3FA66B" stroke={K} strokeWidth={6} /><Txt x={0} y={-68} g={26} f={K}>Öl</Txt></g>,
  nudeln: <g><Form d={rr(-52, -170, 104, 170, 12)} f="#3D6FC4" s="#264B8E" glanz="M-36 -148 V-110"><rect x={-34} y={-96} width={68} height={70} rx={10} fill="#FFE1A0" /></Form><path d="M-24 -84 v46 M-10 -84 v46 M4 -84 v46 M18 -84 v46" stroke="#D99A35" strokeWidth={6} /><Txt x={0} y={-118} g={24}>Pasta</Txt></g>,
  banane: <g><Form d="M-84 -60 Q-60 14 26 6 Q80 0 92 -52 Q60 -30 10 -34 Q-40 -38 -62 -74Z" f="#FFD84D" s="#D9A41F" /><path d="M-84 -60 l22 -14" stroke="#5B341C" strokeWidth={12} strokeLinecap="round" /></g>,
};
/** Platz eines Teils: x, y (Unterkante), Drehung, Größe */
type Platz = [string, number, number, number, number];
const DRIN: Platz[] = [
  ['nudeln', 236, 1056, -9, 1.2], ['kaffee', 372, 1050, 5, 1.2], ['milch', 520, 1100, -5, 1.2], ['flasche', 636, 1090, 6, 1.05], ['nudeln', 770, 1070, 8, 1.28], ['kaffee', 868, 1060, 12, 1.2],
  ['eier', 280, 1110, -5, 1.1], ['brot', 480, 1150, -4, 1.12], ['kaese', 700, 1130, 5, 1.2], ['apfel', 846, 1150, 10, 1.15], ['milch', 250, 1290, -8, 1.05], ['apfel', 384, 1236, -6, 1.15], ['banane', 560, 1206, -8, 1.15], ['flasche', 790, 1330, 9, 1.0],
  ['brot', 390, 1345, 3, 1.2], ['kaese', 640, 1330, -4, 1.15], ['apfel', 566, 1300, 8, 1.1], ['eier', 760, 1350, 3, 0.95], ['apfel', 830, 1260, 14, 1.0]];
const FEHLT: Platz[] = [['kaese', 740, 820, -6, 1.0], ['apfel', 600, 818, 8, 1.1], ['banane', 860, 806, -14, 0.8]];

/** Regalwand in Fluchtperspektive: r = −1 links, 1 rechts */
const Regal: React.FC<{r: 1 | -1}> = ({r}) => {
  const fx = 540, fy = 640, P = (z: number, y: number): [number, number] => [fx + r * 760 * z, fy + (y - fy) * z]; // z 1 = vorn, 0 = Fluchtpunkt
  const boden = [330, 520, 710, 900, 1090], q = (a: [number, number][]) => 'M' + a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
  const farben = ['#D9604F', '#E9A93F', '#4F8FD0', '#62B874', '#C9D7D2', '#9A6FC4', '#E88BA4'];
  return (
    <g>
      <path d={q([P(1.1, 110), P(0.24, 110), P(0.24, 1330), P(1.1, 1330)])} fill="#0F4650" />
      {boden.map((y, b) => (
        <g key={y}>
          {new Array(13).fill(0).map((_, i) => { const z0 = 0.24 + i * 0.066 + 0.004, z1 = z0 + 0.056, h = 96 + random(`h${r}${b}${i}`) * 56, f = farben[Math.floor(random(`f${r}${b}${i}`) * 7)]; return <g key={i} opacity={0.35 + z0 * 0.6}><path d={q([P(z0, y - h), P(z1, y - h), P(z1, y), P(z0, y)])} fill={f} /><path d={q([P(z0, y - h * 0.62), P(z1, y - h * 0.62), P(z1, y - h * 0.3), P(z0, y - h * 0.3)])} fill="rgba(255,255,255,0.4)" /><path d={q([P(z0, y - h), P(z0 + 0.014, y - h), P(z0 + 0.014, y), P(z0, y)])} fill="rgba(0,20,25,0.28)" /></g>; })}
          <path d={q([P(1.1, y), P(0.24, y), P(0.24, y + 34), P(1.1, y + 34)])} fill="#E3EFEA" /><path d={q([P(1.1, y + 26), P(0.24, y + 26), P(0.24, y + 34), P(1.1, y + 34)])} fill="#7FA39C" />
        </g>
      ))}
    </g>
  );
};
const Hunderter: React.FC<{t: number}> = ({t}) => {
  const d = 'M-132 -386 Q-60 -404 8 -390 Q74 -378 134 -394 Q124 -200 136 0 Q70 14 4 2 Q-64 -10 -130 4 Q-122 -190 -132 -386Z', b = Math.sin(t * 2.2) * 3;
  return (
    <g>
      <Arm a={[-112, -150]} e={[-196, -60]} h={[-150, 6]} b={30} f="#6FB56E" s="#4F8F5A" griff="greift" haut="#C4EBC0" hautS="#4F8F5A" gr={0.78} dreh={-14} />
      <Strang t={[['M-52 -6 Q-70 60 -58 112', 24], ['M50 -6 Q74 56 58 112', 24]]} f="#6FB56E" />
      {[-58, 58].map((x) => <Form key={x} d={`M${x - 26} 106 Q${x - 24} 84 ${x + 2} 88 Q${x + 44} 96 ${x + 48} 118 Q${x + 46} 134 ${x + 20} 134 H${x - 16} Q${x - 30} 132 ${x - 26} 106Z`} f="#F4FBFF" s="#B9CFDC" w={6} />)}
      <Form d={d} f="#93D08F" s="#5E9F67" v={[-16, -8]} glanz="M-108 -360 Q-70 -374 -30 -372">
        <path d="M-104 -358 Q0 -376 106 -362 Q98 -190 108 -28 Q0 -14 -102 -26 Q-96 -190 -104 -358Z" fill="none" stroke="#4F8F5A" strokeWidth={5} />
        <path d="M-70 -30 V-120 Q-70 -176 0 -176 Q70 -176 70 -120 V-24 M-46 -28 V-116 Q-44 -150 0 -150 Q44 -150 46 -116 V-22" fill="none" stroke="#6FB56E" strokeWidth={8} />
        <path d="M-96 -52 h26 M-96 -72 h20 M80 -52 h24 M84 -72 h20" stroke="#6FB56E" strokeWidth={7} />
      </Form>
      <Txt x={-6} y={-292} g={86} f={K}>100</Txt><Txt x={96} y={-42} g={40} f={K}>€</Txt>
      <g transform={`translate(2 ${-208 + b * 0.3})`}><Antlitz haut="#93D08F" iris="#2C6E49" r={33} ab={46} my={72} mb={30} blick={[0.75, 0.85]} lid={0.2} braueL={[0.5, 18]} braueR={[0.75, 22]} mund="traurig" /></g>
      <Arm a={[118, -150]} e={[216, -120]} h={[196, -14]} b={30} f="#6FB56E" s="#4F8F5A" griff="greift" haut="#C4EBC0" hautS="#4F8F5A" gr={0.78} dreh={8} />
    </g>
  );
};
export const Supermarkt: React.FC<{t?: number}> = ({t = 1}) => (
  <Bild grund="#0C3A44">
    <defs>
      <radialGradient id="slicht" cx="0.5" cy="0.33" r="0.75"><stop offset="0" stopColor="#D9FFF4" stopOpacity={0.62} /><stop offset="0.4" stopColor="#58B9B4" stopOpacity={0.24} /><stop offset="1" stopColor="#04181C" stopOpacity={0.62} /></radialGradient>
      <linearGradient id="sboden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FC4BD" /><stop offset="1" stopColor="#11454B" /></linearGradient>
      <clipPath id="skorb"><path d={`M${kante(O, -1)} ${O} L${kante(O, 1)} ${O} L${kante(U, 1)} ${U} L${kante(U, -1)} ${U}Z`} /></clipPath>
    </defs>
    {/* Decke, Boden, Gang */}
    <path d="M0 0 H1080 L722 512 H358Z" fill="#0E4550" /><path d="M0 1330 L358 806 H722 L1080 1330 V1920 H0Z" fill="url(#sboden)" />
    {[-2, 2].map((r) => <path key={r} d={`M${540 + r * 150} 0 H${540 + r * 210} L${540 + r * 54} 512 H${540 + r * 38}Z`} fill="#F2FFF9" opacity={0.85} />)}
    <rect x={358} y={512} width={364} height={294} fill="#8FD0C8" /><rect x={380} y={560} width={322} height={246} fill="#C9F2E4" opacity={0.6} />
    <Regal r={-1} /><Regal r={1} />
    <rect width={1080} height={1920} fill="url(#slicht)" />
    {/* Deckenschild: Aussage als Teil des Ladens */}
    <path d="M250 0 V110 M850 0 V110" stroke={K} strokeWidth={9} />
    <Form d={rr(76, 104, 928, 266, 26)} f="#0E5A3F" s="#073524" glanz="M112 132 H330" />
    <Txt x={540} y={176} g={45} w={800} ls="-0.02em">Dein Hunderter von 2020 kauft heute</Txt>
    <Txt x={712} y={318} g={150} f="#FFD063" ls="-0.05em">79 €</Txt><Txt x={712} y={352} g={28} w={700} ls="0">in Preisen von 2020</Txt>
    {/* Regalpreis steigt */}
    <g transform="translate(742 520) rotate(3)">
      <path d="M-60 -154 V-104 M60 -154 V-104" stroke={K} strokeWidth={7} /><Form d={rr(-158, -106, 316, 216, 20)} f="#FFFDF2" s="#D8D2B4" />
      <Txt x={-134} y={-52} g={34} f="#5C6B64" a="start" w={700}>2020</Txt><Txt x={136} y={-50} g={42} f="#5C6B64" a="end">1,00 €</Txt><path d="M8 -64 L140 -66" stroke={ROT} strokeWidth={8} strokeLinecap="round" />
      <Txt x={-134} y={2} g={34} f={K} a="start">heute</Txt><Txt x={136} y={88} g={92} f="#D92C40" a="end" ls="-0.05em">1,26 €</Txt>
    </g>
    {/* Wagen */}
    <ellipse cx={540} cy={1420} rx={430} ry={44} fill="#03181A" opacity={0.6} />
    <path d={`M${kante(O, -1) + 40} ${O - 18} L${kante(O, 1) - 40} ${O - 18} L${kante(U, 1) - 50} ${U - 30} L${kante(U, -1) + 50} ${U - 30}Z`} fill="#062329" opacity={0.86} />
    <g clipPath="url(#skorb)">
      <g opacity={0.55} stroke="#8FB9B4" strokeWidth={4}>{new Array(12).fill(0).map((_, i) => <path key={i} d={`M${160 + i * 70} ${O} L${210 + i * 60} ${U}`} />)}</g>
      <rect x={0} y={HEUTE} width={1080} height={600} fill="#04181C" />
      {DRIN.map(([n, x, y, w, g], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${w}) scale(${g})`}>{Ware[n]}</g>)}
    </g>
    {/* was heute fehlt: nur noch als Umriss */}
    <g opacity={0.95}>{FEHLT.map(([n, x, y, w, g], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${w}) scale(${g})`} style={{filter: 'grayscale(1) brightness(1.5) contrast(0.6)'}} opacity={0.6}>{Ware[n]}</g>)}</g>
    <Neon d={`M${kante(HEUTE, -1)} ${HEUTE} H${kante(HEUTE, 1)}`} w={10} />
    {/* Gitter */}
    <g stroke="#D5E6E2" strokeWidth={9} fill="none" strokeLinecap="round">
      <g stroke={K} strokeWidth={15} opacity={0.75}>{new Array(8).fill(0).map((_, i) => <path key={i} d={`M${kante(O, -1) + i * 122.8} ${O} L${kante(U, -1) + i * 97.1} ${U}`} />)}{[0.36, 0.56, 0.78].map((k) => { const y = O + k * (U - O); return <path key={k} d={`M${kante(y, -1)} ${y} H${kante(y, 1)}`} />; })}</g>
      {new Array(8).fill(0).map((_, i) => <path key={i} d={`M${kante(O, -1) + i * 122.8} ${O} L${kante(U, -1) + i * 97.1} ${U}`} />)}{[0.36, 0.56, 0.78].map((k) => { const y = O + k * (U - O); return <path key={k} d={`M${kante(y, -1)} ${y} H${kante(y, 1)}`} />; })}
    </g>
    {[[-1], [1]].map(([r]) => <g key={r} transform={`translate(${540 + r * 268} 1404)`}><rect x={-10} y={-50} width={20} height={40} fill="#7FA39C" stroke={K} strokeWidth={6} /><circle r={36} fill="#14262A" stroke={K} strokeWidth={7} /><circle r={14} fill="#8FB9B4" /></g>)}
    <Form d={rr(92, O - 30, 896, 46, 22)} f="#FF6A4D" s="#C23A2B" glanz={`M126 ${O - 16} H420`} />
    <Form d={rr(188, U - 14, 704, 34, 16)} f="#C9DAD5" s="#7FA39C" />
    <g transform={`translate(300 ${O - 30}) rotate(-3)`}><Hunderter t={t} /></g>
    {/* Pegelschilder */}
    <g transform={`translate(${kante(HEUTE, 1) - 6} ${HEUTE})`}><Form d="M-22 0 L8 -30 H118 V30 H8Z" f={NEON} s="#17B868" w={6} /><Txt x={62} y={12} g={33} f={K}>heute</Txt></g>
    <g transform={`translate(${kante(VOLL, 1) - 22} ${VOLL - 6})`}><Form d="M-22 0 L8 -30 H118 V30 H8Z" f={WEISS} s="#B9CFC6" w={6} /><Txt x={62} y={12} g={33} f={K}>2020</Txt></g>
    <Fuss wort={<>79 Euro.</>} quelle="Verbraucherpreisindex (2020 = 100), Bundesbank / Destatis · Preisschild: Beispiel" grund="2,22,26" />
  </Bild>
);
