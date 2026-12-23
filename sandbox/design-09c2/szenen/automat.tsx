import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {Antlitz, Arm, Bild, c01, feder, Form, Fuss, K, Kopf, lauf, LEUTE, Miene, mix, Neon, ROT, rr, Txt, WEISS} from '../v2';

// B2: gleiche Aussage wie Short „Geld abheben“: Der fremde Automat gibt dir dein Geld und will pro Abhebung 1,95–6 € dazu.
// Die Gebühr steht von Anfang an auf dem Schirm (sie muss vorher angezeigt werden) und wird mit der offenen Hand nur betont. t steuert auch die Bewegungsprobe C1.
const FL = {h: '#B9B4D6', m: '#8C86B4', d: '#5E5888', dd: '#37325C'};
const Fuenfziger: React.FC<{g?: number}> = ({g = 1}) => (
  <g transform={`scale(${g})`}><Form d="M-128 -62 Q-60 -74 0 -64 Q66 -54 130 -66 Q126 0 132 60 Q64 72 2 62 Q-64 54 -126 66 Q-122 0 -128 -62Z" f="#FFD9A0" s="#E39A4C" glanz="M-108 -48 Q-70 -56 -40 -52"><path d="M-106 -44 Q0 -54 108 -46 Q106 0 110 42 Q0 50 -104 44Z" fill="none" stroke="#E39A4C" strokeWidth={5} /><path d="M-84 34 V-6 Q-84 -30 -58 -30 Q-32 -30 -32 -6 V34 M-70 34 V-2 Q-68 -16 -58 -16 Q-48 -16 -46 -2 V34" fill="none" stroke="#C97A34" strokeWidth={6} /></Form><Txt x={42} y={26} g={76} f="#5B2E12">50</Txt></g>
);
const Gasse: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect width={1080} height={1920} fill="url(#a-himmel)" />
    {/* Häuserschlucht mit Fluchtpunkt links hinter Lena */}
    <path d="M0 0 H150 L300 560 V1010 L0 1240Z" fill="#1A1440" /><path d="M1080 0 H560 L430 560 V1010 L1080 1300Z" fill="#241B52" />
    {[[36, 190, 58, 120], [36, 430, 62, 130], [36, 690, 66, 140], [150, 330, 44, 100], [152, 560, 46, 104], [156, 780, 48, 108], [236, 480, 28, 74], [238, 640, 28, 76]].map(([x, y, w, h], i) => <path key={i} d={`M${x} ${y} l${w} ${w * 0.55} v${h} l${-w} ${w * -0.1}Z`} fill={random(`fe${i}`) > 0.45 ? '#FFB45E' : '#2E2664'} opacity={0.75} />)}
    <path d="M300 560 H430 V1010 H300Z" fill="#4B2F86" /><circle cx={366} cy={790} r={300} fill="url(#a-pink)" />
    {/* Leuchtschild in der Gasse */}
    <g transform="translate(214 300) skewY(12)"><Form d={rr(-86, -46, 172, 92, 16)} f="#2A1F5E" s="#19123F" k={K} /><Txt x={0} y={17} g={48} f="#FF8FC7">€ 24h</Txt><path d={rr(-74, -34, 148, 68, 10)} fill="none" stroke="#FF8FC7" strokeWidth={5} opacity={0.8 + 0.2 * Math.sin(t * 9)} /></g>
    <path d="M0 1240 L300 1010 H430 L1080 1300 V1920 H0Z" fill="#160F38" />
    {[[320, 1040, 90], [260, 1100, 170], [180, 1180, 280], [380, 1150, 160]].map(([x, y, w], i) => <ellipse key={i} cx={x + 40} cy={y} rx={w * 0.5} ry={w * 0.05} fill={i % 2 ? '#FF7AC0' : '#FFB45E'} opacity={0.26} />)}
    {/* Regen */}
    {new Array(54).fill(0).map((_, i) => { const x = random(`rx${i}`) * 1180, y = (random(`ry${i}`) * 1500 + t * 1500) % 1500 - 60, l = 30 + random(`rl${i}`) * 46; return <path key={i} d={`M${x} ${y} l${-l * 0.16} ${l}`} stroke="#BFB4FF" strokeWidth={2.6} opacity={0.12 + random(`ro${i}`) * 0.22} strokeLinecap="round" />; })}
  </g>
);
export type Stand = {raus?: number; schein: number; nimmt: number; hand: number; finger: number; blick: [number, number]; miene: Miene; amiene: Miene; gebuehr: number; neig: number};
export const Buehne: React.FC<{t: number; z: Stand; kam?: string; wort?: React.ReactNode; quelle?: string}> = ({t, z, kam, wort, quelle}) => {
  // Schein: kommt aus dem Schlitz (Automatenhand hält ihn), Lena greift zu und zieht ihn zu sich
  const raus = z.raus ?? 1;
  const sx = mix(800, 452, z.schein) - z.nimmt * 40, sy = mix(1052, 1004, z.schein) + z.nimmt * 8, atem = Math.sin(t * 2.4) * 3;
  const hx = mix(690, 508, z.hand), hy = mix(850, 676, z.hand);
  return (
    <Bild grund="#160F38">
      <defs>
        <linearGradient id="a-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120C33" /><stop offset="0.45" stopColor="#3B2475" /><stop offset="0.62" stopColor="#7A3E96" /></linearGradient>
        <linearGradient id="a-schirm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0F4A38" /><stop offset="1" stopColor="#06261C" /></linearGradient>
        <linearGradient id="a-tief"><stop offset="0" stopColor="#0B0820" stopOpacity={0} /><stop offset="0.3" stopColor="#0B0820" /></linearGradient>
        <radialGradient id="a-pink"><stop offset="0" stopColor="#FFB0D8" stopOpacity={0.75} /><stop offset="0.4" stopColor="#FF7AC0" stopOpacity={0.3} /><stop offset="1" stopColor="#FF7AC0" stopOpacity={0} /></radialGradient>
        <radialGradient id="a-licht" cx="0.62" cy="0.42" r="0.6"><stop offset="0" stopColor="#8FFFD0" stopOpacity={0.3} /><stop offset="1" stopColor="#8FFFD0" stopOpacity={0} /></radialGradient>
      </defs>
      <g transform={kam}>
        <Gasse t={t} /><rect width={1080} height={1920} fill="url(#a-licht)" />
        {/* Lena: Oberkörper hinter ihrem Arm */}
        <g transform={`translate(0 ${atem})`}>
          <Form d="M-60 1920 Q-70 1010 60 930 Q150 880 262 890 Q392 910 414 1040 Q440 1330 428 1920Z" f="#FFB83F" s="#D07E1E" v={[-26, -12]} glanz="M52 978 Q92 944 140 928"><path d="M212 900 V1920 M150 1130 H40 M150 1130 V1240" stroke="#8E4F10" strokeWidth={7} fill="none" /><path d="M330 1920 Q372 1300 330 1040" stroke="#D07E1E" strokeWidth={10} fill="none" /></Form>
          <Form d="M150 912 Q170 850 164 800 H262 Q258 850 286 904 Q220 964 150 912Z" f="#D08F66" s="#B27550" />
          <Form d="M112 930 Q104 872 156 862 Q222 922 290 860 Q344 880 322 940 Q220 1010 112 930Z" f="#FFCB66" s="#D07E1E" />
          <g transform={`translate(${222 + z.neig * 1.2} 700) rotate(${z.neig})`}><Kopf p={LEUTE.lena} dreh={0.72} m={{...z.miene, blick: z.blick}} wippe={Math.sin(t * 2.4) * 2 - z.neig * 0.8} /></g>
        </g>
        {/* zweite Hand kommt seitlich hinter dem Automaten hervor: offen, will die Gebühr */}
        {z.hand > 0.02 && <Arm a={[790, 860]} e={[mix(700, 560, z.hand), 850]} h={[hx, hy]} b={46} f={FL.h} s={FL.m} bund={FL.d} griff="offen" haut="#F1EEFF" hautS="#8C86B4" gr={1.06} dreh={-34 + z.finger * 7} />}
        {/* Automat, angeschnitten und zur Kamera gekippt */}
        <ellipse cx={850} cy={1420} rx={360} ry={60} fill="#0A0620" opacity={0.7} />
        <Form d="M606 1920 L578 170 Q576 108 636 104 L1180 60 V1920Z" f={FL.h} s={FL.m} w={10} v={[14, -10]} glanz="M612 190 V640" />
        <Form d="M622 146 L1130 108 V436 L620 446Z" f={FL.d} s={FL.dd} w={8} />
        <Form d={rr(650, 172, 470, 210, 30)} f="#F1EEFF" s="#C6C0E6" v={[10, -8]} w={8} />
        <g transform="translate(864 246)"><Antlitz {...z.amiene} haut="#F1EEFF" iris="#6A5FB0" r={44} ab={78} my={92} mb={46} /></g>
        <Txt x={866} y={428} g={36} f="#F1EEFF" ls="0.1em">FREMDE BANK</Txt>
        {/* Bildschirm */}
        <Form d={rr(640, 474, 520, 288, 24)} f="#241F42" s="#17132E" w={8} /><rect x={664} y={498} width={480} height={240} rx={12} fill="url(#a-schirm)" />
        <Txt x={690} y={556} g={38} a="start" w={700} f="#A5F3CF">Auszahlung</Txt><Txt x={690} y={600} g={0} a="start">.</Txt>
        <Txt x={1056} y={556} g={46} a="end" f={WEISS}>50 €</Txt>
        <Txt x={690} y={640} g={34} a="start" w={700} f="#A5F3CF" o={1 - z.gebuehr}>+ Gebühr</Txt><Txt x={690} y={690} g={40} a="start" f={WEISS} o={1 - z.gebuehr}>1,95–6 €</Txt>
        <g opacity={z.gebuehr}><rect x={676} y={580} width={404} height={140} rx={14} fill={ROT} /><Txt x={698} y={630} g={38} a="start" w={800}>+ Gebühr</Txt><Txt x={698} y={702} g={68 + (1 - z.gebuehr) * 20} a="start" ls="-0.04em">1,95–6 €</Txt></g>
        <path d="M676 512 H740" stroke="white" strokeWidth={7} strokeLinecap="round" opacity={0.35} />
        {/* Tasten und Schlitz */}
        <Form d={rr(640, 796, 210, 74, 16)} f="#D9465A" s="#A32B3E" w={7} /><Txt x={745} y={844} g={34}>Abbrechen</Txt>
        <Form d={rr(872, 796, 210, 74, 16)} f="#4FC892" s="#2C8F64" w={7} /><Txt x={977} y={844} g={34} f={K}>Bestätigen</Txt>
        {new Array(9).fill(0).map((_, i) => <Form key={i} d={rr(872 + (i % 3) * 72, 1096 + Math.floor(i / 3) * 62, 58, 46, 10)} f="#F1EEFF" s="#B9B1DC" w={5} />)}
        <Form d={rr(606, 930, 480, 128, 22)} f={FL.d} s={FL.dd} w={8} /><rect x={630} y={972} width={420} height={48} rx={18} fill="#0B0820" />
        <Neon d="M640 962 H1040" w={7} o={0.6 + 0.4 * z.schein} />
        {/* Automatenhand reicht den Schein */}
        <g transform={`translate(${sx} ${sy}) rotate(${mix(0, -6, z.schein) - z.nimmt * 5}) translate(0 ${-68 * (1 - raus)}) scale(1 ${raus})`}>{raus > 0.02 && <Fuenfziger g={1.08} />}</g>
        {z.nimmt < 0.98 && z.schein > 0.01 && <Arm a={[1010, 996]} e={[mix(1000, 720, z.schein), 996]} h={[mix(950, 592, z.schein) + z.nimmt * 60, mix(998, sy - 2, c01(z.schein * 3))]} b={32} f={FL.h} s={FL.m} bund={FL.d} griff="greift" haut="#F1EEFF" hautS="#8C86B4" gr={0.8} />}
        <path d="M770 976 H1040 V1016 H770Z" fill="url(#a-tief)" />
        {/* Lenas Arm davor */}
        <Arm a={[44, 1040]} e={[70, 1300]} h={[mix(250, 330, c01(z.schein * 1.2)) - z.nimmt * 26, sy + mix(120, 22, c01(z.schein * 1.2))]} b={92} f="#FFB83F" s="#D07E1E" bund="#FFCB66" griff="greift" dreh={10} gr={1.12} schulter />
      </g>
      <Fuss wort={wort ?? <>1,95 bis <tspan fill={ROT}>6 Euro.</tspan></>} quelle={quelle ?? 'Stiftung Warentest, 08.04.2024 · fremder Automat, Girocard, pro Abhebung'} grund="14,8,38" />
    </Bild>
  );
};
const RUHE: Miene = {lid: 0.1, braueL: [0.1, 0], braueR: [0.1, 0], mund: 'froh'};
export const Automat: React.FC = () => <Buehne t={0.8} z={{schein: 1, nimmt: 0.15, hand: 1, finger: 0, blick: [0.9, -0.1], neig: -3, gebuehr: 1, miene: {lid: 0.04, braueL: [1.0, 4], braueR: [0.1, -14], mund: 'schief'}, amiene: {lid: 0.36, lidU: 0.25, blick: [-0.9, 0.35], braueL: [0.5, -10], braueR: [0.2, -4], mund: 'froh'}}} />;
export const AutomatClip: React.FC = () => {
  const t = useCurrentFrame() / 30, raus = feder(t, 0.3, 12, 11), schein = feder(t, 0.72, 7, 8), nimmt = lauf(t, 1.5, 1.85), hand = feder(t, 2.15, 11, 6.5), geb = lauf(t, 2.25, 2.5);
  const b1 = lauf(t, 0.5, 0.75), b2 = lauf(t, 2.4, 2.6), b3 = lauf(t, 3.45, 3.6), blinz = [0.35, 1.95, 3.42].some((x) => t > x && t < x + 0.1);
  const blick: [number, number] = [mix(mix(0.7, 0.75, b1), 0.9, b2) - b3 * 0.75, mix(mix(-0.5, 0.95, b1), -0.1, b2) + b3 * 0.1];
  const froh = t > 0.9 && t < 2.42, stutzt = t >= 2.42;
  const miene: Miene = stutzt ? {lid: blinz ? 1 : mix(0, 0.34, b3), braueL: [1.1, 4], braueR: [mix(0.9, -0.1, b3), mix(0, -16, b3)], mund: t < 3.15 ? 'oh' : 'schief'} : {...RUHE, lid: blinz ? 1 : froh ? 0.06 : 0.14, lidU: froh ? 0.22 : 0, braueL: [froh ? 0.7 : 0.1, 0], braueR: [froh ? 0.7 : 0.1, 0], mund: froh ? 'lacht' : 'froh'};
  const ab = t > 2.0 && t < 2.1;
  const amiene: Miene = {lid: ab ? 1 : mix(0.12, 0.38, b2), lidU: b2 * 0.26, blick: [-0.9, mix(0.8, 0.35, b2)], braueL: [mix(0.1, 0.6, b2) + (t > 3.7 && t < 4.3 ? 0.35 * Math.abs(Math.sin((t - 3.7) * 10.5)) : 0), -10 * b2], braueR: [0.2, -4 * b2], mund: 'froh'};
  const f = 1 + lauf(t, 2.1, 3.0) * 0.05;
  return <Buehne t={t} wort={t < 1.3 ? 'Dein Geld kommt.' : t < 2.3 ? '50 Euro.' : undefined} quelle={t < 2.3 ? '' : undefined} kam={`translate(${540 * (1 - f)} ${700 * (1 - f)}) scale(${f})`} z={{raus, schein, nimmt, hand, finger: t > 3 ? Math.sin((t - 3) * 13) : 0, blick, miene, amiene, gebuehr: geb, neig: mix(0, 3, b1) - b2 * 6}} />;
};
