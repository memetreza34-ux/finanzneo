import React from 'react';
import {random} from 'remotion';
import {Arm, Bild, Form, Fuss, K, LEUTE, Neon, NEON, rr, Txt, WEISS} from '../v2';

// N1 Aktie: Froschperspektive am Morgen. 20 × 50 = genau 1.000 Fenster, eines leuchtet. Modell: Firma mit 1.000 Aktien.
const VX = 640, VY = -300, YB = 1340, L = 40, R = 860, KT = 0.33;
const k = (v: number) => 1 / (1 + (1 / KT - 1) * (v / 50)); // Perspektive: v = Reihe von unten
const P = (u: number, v: number): [number, number] => { const q = k(v); return [VX + (L + (u / 20) * (R - L) - VX) * q, VY + (YB - VY) * q]; };
const poly = (a: [number, number][]) => 'M' + a.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const S = (x: number, v: number): [number, number] => { const q = k(v); return [VX + (x - VX) * q, VY + (YB - VY) * q]; };
export const DEIN: [number, number] = [12, 14];
export const Aktie: React.FC = () => {
  const [fx, fy] = P(DEIN[0] + 0.5, DEIN[1] + 0.5);
  return (
    <Bild grund="#F2A17C">
      <defs>
        <linearGradient id="k-h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#35558F" /><stop offset="0.35" stopColor="#8E86B8" /><stop offset="0.55" stopColor="#F2A17C" /><stop offset="0.72" stopColor="#FFD79A" /></linearGradient>
        <linearGradient id="k-f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2E7C80" /><stop offset="1" stopColor="#174A55" /></linearGradient>
        <radialGradient id="k-g"><stop offset="0" stopColor={NEON} stopOpacity={0.8} /><stop offset="1" stopColor={NEON} stopOpacity={0} /></radialGradient>
        <radialGradient id="k-s"><stop offset="0" stopColor="#FFF3C9" /><stop offset="0.25" stopColor="#FFE09A" stopOpacity={0.8} /><stop offset="1" stopColor="#FFC27A" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#k-h)" /><circle cx={985} cy={930} r={420} fill="url(#k-s)" />
      {[[210, 640, 1.2], [930, 330, 1], [120, 860, 0.8]].map(([x, y, g], i) => <g key={i} transform={`translate(${x} ${y}) scale(${g})`}><path d="M-130 30 Q-150 -16 -96 -18 Q-74 -64 -20 -46 Q20 -78 58 -34 Q120 -34 122 30Z" fill="#FFE3CF" opacity={0.85} /><path d="M-130 30 Q-150 -16 -96 -18 Q-70 10 0 4 Q70 0 122 30Z" fill="#E9A89A" opacity={0.45} /></g>)}
      {/* Nachbarhäuser mit demselben Fluchtpunkt */}
      <path d={poly([S(-520, 0), S(-90, 0), S(-90, 22), S(-520, 22)])} fill="#4B4A7E" /><path d={poly([S(-90, 0), S(-20, 0), S(-20, 22), S(-90, 22)])} fill="#34345F" />
      {new Array(40).fill(0).map((_, i) => { const u = i % 5, v = Math.floor(i / 5) * 2.6 + 0.6; return <path key={i} d={poly([S(-330 + u * 48, v), S(-300 + u * 48, v), S(-300 + u * 48, v + 1.5), S(-330 + u * 48, v + 1.5)])} fill={random(`n${i}`) > 0.6 ? '#FFD28A' : '#6A69A0'} opacity={0.8} />; })}
      <path d={poly([S(1190, 0), S(1900, 0), S(1900, 15), S(1190, 15)])} fill="#6B4F7C" /><path d={poly([S(1130, 0), S(1190, 0), S(1190, 15), S(1130, 15)])} fill="#4D3862" />
      {/* Hochhaus */}
      <path d={poly([S(R, 0), S(1060, 0), S(1060, 50), S(R, 50)])} fill="#0E3540" stroke={K} strokeWidth={8} strokeLinejoin="round" />
      {new Array(50).fill(0).map((_, v) => <path key={v} d={poly([S(R + 22, v + 0.2), S(1040, v + 0.2), S(1040, v + 0.72), S(R + 22, v + 0.72)])} fill="#1F5B63" opacity={0.7} />)}
      <path d={poly([P(0, 0), P(20, 0), P(20, 50), P(0, 50)])} fill="url(#k-f)" stroke={K} strokeWidth={9} strokeLinejoin="round" />
      {new Array(1000).fill(0).map((_, i) => { const u = i % 20, v = Math.floor(i / 20), dein = u === DEIN[0] && v === DEIN[1], z = random(`w${i}`), son = Math.max(0, 1 - Math.abs(u - v * 0.42 - 2) / 5); return <path key={i} d={poly([P(u + 0.14, v + 0.16), P(u + 0.86, v + 0.16), P(u + 0.86, v + 0.84), P(u + 0.14, v + 0.84)])} fill={dein ? '#D8FFE9' : z > 0.93 ? '#FFD28A' : son > 0.2 ? '#BFE6DC' : '#79B9B8'} opacity={dein ? 1 : 0.34 + son * 0.5 + (z > 0.93 ? 0.4 : 0) + z * 0.14} />; })}
      <path d={poly([P(-0.3, 50), P(20.3, 50), P(20.3, 51.6), P(-0.3, 51.6)])} fill="#F4FFF9" stroke={K} strokeWidth={7} />
      {/* dein Fenster */}
      <circle cx={fx} cy={fy} r={150} fill="url(#k-g)" /><path d={poly([P(DEIN[0], DEIN[1]), P(DEIN[0] + 1, DEIN[1]), P(DEIN[0] + 1, DEIN[1] + 1), P(DEIN[0], DEIN[1] + 1)])} fill="#D8FFE9" stroke={NEON} strokeWidth={10} strokeLinejoin="round" />
      <Neon d={`M${fx + 24} ${fy + 10} Q900 ${fy + 40} 800 1010`} w={9} />
      {/* Aussage im Himmel */}
      <Txt x={56} y={318} g={250} f={WEISS} a="start" ls="-0.06em">1</Txt><Txt x={64} y={396} g={58} a="start">von 1.000</Txt><Txt x={64} y={446} g={33} a="start" w={700} ls="-0.01em">= 0,1 % der Firma</Txt>
      {/* Ben von hinten: wir schauen ihm über die Schulter */}
      <Form d="M-40 1920 Q-60 1330 90 1262 Q190 1226 330 1226 Q500 1230 580 1300 Q660 1400 650 1920Z" f="#E8604F" s="#A83431" w={10} v={[-34, -8]} glanz="M92 1330 Q130 1296 180 1284"><path d="M120 1920 V1360 Q124 1310 170 1290 M520 1920 V1370 Q520 1310 480 1284" stroke="#7E2227" strokeWidth={34} fill="none" /></Form>
      <Form d="M256 1260 L262 1160 H400 L408 1260 Q330 1300 256 1260Z" f={LEUTE.ben.haut} s={LEUTE.ben.hautS} />
      <Form d="M222 1276 Q226 1222 270 1226 Q330 1262 394 1226 Q440 1222 442 1276 Q330 1330 222 1276Z" f="#FF8672" s="#A83431" />
      <Form d="M196 1066 q-40 -10 -38 30 q6 40 46 32Z" f={LEUTE.ben.haut} s={LEUTE.ben.hautS} /><Form d="M466 1066 q40 -10 38 30 q-6 40 -46 32Z" f={LEUTE.ben.haut} s={LEUTE.ben.hautS} />
      {[[206, 1010], [196, 1080], [226, 1140], [280, 1176], [340, 1184], [400, 1170], [446, 1130], [468, 1070], [458, 1000], [418, 950], [362, 922], [300, 924], [246, 956]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={44} fill="#2A1C16" stroke={K} strokeWidth={9} />)}
      <circle cx={332} cy={1052} r={134} fill="#2A1C16" />
      {new Array(17).fill(0).map((_, i) => <path key={i} d={`M${236 + (i % 5) * 46 + (Math.floor(i / 5) % 2) * 18} ${964 + Math.floor(i / 5) * 56} q16 -20 34 -4`} stroke="#5E4334" strokeWidth={9} fill="none" strokeLinecap="round" />)}
      {/* Aktie in der Hand */}
      <g transform="translate(786 1096) rotate(7)">
        <Form d={rr(-150, -108, 300, 214, 14)} f="#FFF6DC" s="#D9C48E" w={8} glanz="M-126 -92 H-60"><path d={rr(-134, -92, 268, 182, 8)} fill="none" stroke="#2C8F64" strokeWidth={6} strokeDasharray="14 8" /></Form>
        <Txt x={0} y={-34} g={46} f="#1A5A40" ls="0.04em">AKTIE</Txt><Txt x={-14} y={16} g={26} f="#1A5A40" w={700} ls="0">Muster AG</Txt><path d="M-108 44 H20 M-108 64 H-20" stroke="#B9A46C" strokeWidth={7} strokeLinecap="round" />
        <circle cx={94} cy={48} r={30} fill={NEON} stroke={K} strokeWidth={6} /><Txt x={94} y={62} g={38} f={K}>1</Txt>
      </g>
      <Arm a={[548, 1392]} e={[668, 1400]} h={[690, 1196]} b={92} f="#E8604F" s="#A83431" bund="#FF8672" griff="greift" haut={LEUTE.ben.haut} hautS={LEUTE.ben.hautS} gr={1.1} dreh={16} schulter />
      <Fuss wort={<><tspan fill={NEON}>Ein Stück</tspan> der Firma.</>} quelle="Modell: Firma mit 1.000 gleichen Aktien · ein Fenster = eine Aktie" grund="24,14,34" />
    </Bild>
  );
};
