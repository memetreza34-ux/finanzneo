import React from 'react';
import {AMBER, Bild, Figur, Form, Fuss, K, LEUTE, Neon, NEON, rr, Txt, WEISS} from '../v2';

// L1 Langvideo (16:9): Bank aufgeschnitten. Das Neon-Rohr ist der Weg der Zinsen: 4 € kommen rein, 1 € geht zum Sparer, 3 € bleiben im Haus.
const Muenze: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 24}) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="#C98A1E" stroke={K} strokeWidth={5} /><circle cx={-2} cy={-2} r={r * 0.8} fill={AMBER} /><Txt x={-1} y={r * 0.42} g={r * 1.15} f="#8A5A0A">€</Txt></g>;
const Tafel: React.FC<{x: number; y: number; w: number; a: string; b: string; gruen?: boolean}> = ({x, y, w, a, b, gruen}) => <g transform={`translate(${x} ${y})`}><Form d={rr(-w / 2, -62, w, 124, 18)} f={gruen ? NEON : '#FFFDF2'} s={gruen ? '#17B868' : '#D8D2B4'} w={7} /><Txt x={0} y={-20} g={27} f={K} w={700} ls="-0.01em">{a}</Txt><Txt x={0} y={42} g={62} f={K} ls="-0.05em">{b}</Txt></g>;
export const BankSchnitt: React.FC = () => (
  <Bild b={1920} h={1080} grund="#BFE3E6">
    <defs>
      <linearGradient id="b-h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4FA3C4" /><stop offset="0.75" stopColor="#D3EFE6" /></linearGradient>
      <linearGradient id="b-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF1CF" /><stop offset="1" stopColor="#F0C98A" /></linearGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#b-h)" /><circle cx={330} cy={190} r={62} fill="#FFF3C4" /><circle cx={330} cy={190} r={104} fill="#FFF3C4" opacity={0.3} />
    {[[150, 300, 0.9], [520, 150, 0.7], [1500, 170, 1.1]].map(([x, y, g], i) => <path key={i} d="M-130 30 Q-150 -16 -96 -18 Q-74 -64 -20 -46 Q20 -78 58 -34 Q120 -34 122 30Z" fill="white" opacity={0.85} transform={`translate(${x} ${y}) scale(${g})`} />)}
    <path d="M0 640 Q240 520 520 610 T1080 590 T1560 580 T1920 610 V900 H0Z" fill="#8FC9A8" /><path d="M0 700 Q300 620 640 690 T1300 680 T1920 690 V900 H0Z" fill="#5FAE86" />
    <path d="M0 806 H1920 V1080 H0Z" fill="#2F6B52" stroke={K} strokeWidth={9} />
    <Neon d="M830 716 H556 Q512 716 512 676" w={10} />
    {/* Sparerin links mit Baum und Bank */}
    <g transform="translate(118 806)"><path d="M0 0 V-190" stroke={K} strokeWidth={46} /><path d="M0 -4 V-190" stroke="#8A5A34" strokeWidth={32} /><Form d="M-120 -170 Q-180 -260 -100 -320 Q-80 -420 20 -400 Q130 -400 124 -300 Q180 -220 100 -170 Q0 -130 -120 -170Z" f="#5FBF7C" s="#2F8F5A" glanz="M-90 -300 Q-80 -350 -40 -366" w={8} /></g>
    <g transform="translate(330 806)"><path d="M-170 -150 H150 M-170 -110 H150" stroke={K} strokeWidth={34} strokeLinecap="round" /><path d="M-170 -150 H150 M-170 -110 H150" stroke="#C07B47" strokeWidth={22} strokeLinecap="round" /><path d="M-136 -72 V0 M118 -72 V0" stroke={K} strokeWidth={22} /></g>
    <g transform="translate(300 806) scale(0.84)"><Figur p={LEUTE.sophie} oben="#2E8A8A" obenS="#1A5C5F" hose="#33406B" sitzt dreh={0.7} neig={-2} m={{blick: [0.8, 0.3], lid: 0.1, braueL: [0.6, 0], braueR: [0.6, 0], mund: 'froh'}} armL={[[-20, 90], [80, 130]]} armR={[[60, 90], [140, 60]]} griffR="offen" /><path d="M-100 -76 H140" stroke={K} strokeWidth={30} strokeLinecap="round" /><path d="M-100 -76 H140" stroke="#C07B47" strokeWidth={18} strokeLinecap="round" /></g>
    <Muenze x={512} y={604} r={30} />
    <Tafel x={286} y={286} w={280} a="Sparerin bekommt" b="1 €" />
    {/* Bank: Dach, Rahmen, Räume */}
    <Form d="M580 246 L960 84 L1340 246Z" f="#F4E3B4" s="#C9A766" w={10} glanz="M700 214 L930 114" /><circle cx={960} cy={186} r={42} fill="#2C8F64" stroke={K} strokeWidth={7} /><Txt x={960} y={206} g={58}>€</Txt>
    <Form d={rr(596, 240, 728, 566, 8)} f="#F4E3B4" s="#C9A766" w={10} />
    <rect x={632} y={274} width={316} height={218} fill="url(#b-r)" stroke={K} strokeWidth={7} /><rect x={972} y={274} width={316} height={218} fill="#CFE6EE" stroke={K} strokeWidth={7} /><rect x={632} y={516} width={656} height={286} fill="#E4F3E6" stroke={K} strokeWidth={7} />
    {/* Raum 1: Personal */}
    <rect x={656} y={296} width={110} height={84} fill="#7FC4D8" stroke={K} strokeWidth={6} /><path d="M711 296 V380 M656 338 H766" stroke={K} strokeWidth={5} />
    <clipPath id="b-c1"><rect x={632} y={274} width={316} height={218} /></clipPath><g clipPath="url(#b-c1)"><g transform="translate(846 566) scale(0.46)"><Figur p={LEUTE.lena} oben="#FFB83F" obenS="#D07E1E" hose="#33406B" dreh={-0.5} m={{blick: [-0.6, 0.5], lid: 0.2, mund: 'froh'}} armL={[[-60, 70], [-110, 100]]} /></g></g>
    <path d={rr(690, 440, 240, 18, 6)} fill="#96572F" stroke={K} strokeWidth={6} /><rect x={632} y={492} width={316} height={24} fill="#F4E3B4" /><path d="M632 492 H948" stroke={K} strokeWidth={7} /><path d="M708 458 V488 M912 458 V488" stroke={K} strokeWidth={9} /><Form d="M716 436 L728 382 H806 L798 436Z" f="#5E6B73" s="#3A454C" w={6} />
    {/* Raum 2: Puffer für Ausfälle: Eimer unter dem Leck */}
    <path d="M1030 274 q16 26 40 12 q20 30 44 -4" fill="#8FB6C6" stroke={K} strokeWidth={5} />{[0, 1, 2].map((i) => <path key={i} d="M0 -14 q10 16 0 22 q-10 -6 0 -22Z" fill="#4FA3C4" stroke={K} strokeWidth={4} transform={`translate(1074 ${322 + i * 32}) scale(${1.1 - i * 0.12})`} />)}
    <Form d="M1016 418 H1132 L1118 490 H1030Z" f="#E8604F" s="#A83431" w={7} /><path d="M1016 418 Q1074 372 1132 418" fill="none" stroke={K} strokeWidth={6} /><path d="M1022 424 H1126" stroke="#4FA3C4" strokeWidth={9} />
    {[0, 1, 2, 3, 4].map((i) => <g key={i}><ellipse cx={1218 + (i % 2) * 5} cy={476 - i * 21} rx={42} ry={15} fill="#C98A1E" stroke={K} strokeWidth={6} /><ellipse cx={1218 + (i % 2) * 5} cy={470 - i * 21} rx={42} ry={14} fill={AMBER} stroke={K} strokeWidth={5} /></g>)}
    {/* Neon-Rohr: kommt rechts an, wird dünner */}
    <path d="M1452 660 H1130" stroke={NEON} strokeWidth={56} opacity={0.22} strokeLinecap="round" /><path d="M1452 660 H1130" stroke={K} strokeWidth={46} /><path d="M1452 660 H1130" stroke={NEON} strokeWidth={32} /><Neon d="M830 716 H640" w={10} /><Neon d="M1010 604 V500 M905 604 V500" w={13} />
    <path d="M1452 660 H1130" stroke={WEISS} strokeWidth={5} opacity={0.7} strokeDasharray="26 22" />
    {/* Verteiler in der Schalterhalle, mit Gesicht */}
    <Form d="M1128 622 L1176 606 V714 L1128 698Z" f="#C9DAD5" s="#7FA39C" w={7} /><Form d="M836 700 L806 690 V742 L836 732Z" f="#C9DAD5" s="#7FA39C" w={7} /><Form d={rr(824, 600, 312, 176, 30)} f="#4FC892" s="#2C8F64" w={9} glanz="M852 624 H930" /><rect x={858} y={776} width={36} height={26} fill={K} /><rect x={1066} y={776} width={36} height={26} fill={K} />
    <g transform="translate(980 666)"><circle cx={-44} r={24} fill="white" stroke={K} strokeWidth={6} /><circle cx={44} r={24} fill="white" stroke={K} strokeWidth={6} /><circle cx={-36} cy={3} r={11} /><circle cx={52} cy={3} r={11} /><path d="M-34 46 Q0 70 36 44" stroke={K} strokeWidth={8} fill="none" strokeLinecap="round" /></g>
    <g transform="translate(712 802) scale(0.44)"><Figur p={LEUTE.yusuf} oben="#3E5C86" obenS="#22365A" hose="#26304A" dreh={0.6} m={{blick: [0.8, 0], lid: 0.12, mund: 'froh'}} armR={[[70, 60], [130, -20]]} griffR="zeigt" /></g>
    {/* Kreditnehmer rechts: Rohbau, Kran */}
    <g stroke={K} strokeWidth={18} fill="none"><path d="M1836 806 V150 M1640 190 H1900 M1836 150 L1690 190 M1836 150 L1900 190" /></g><g stroke="#FFC25A" strokeWidth={8} fill="none"><path d="M1836 800 V156 M1646 190 H1896 M1834 154 L1692 188" /></g><path d="M1700 196 V312" stroke={K} strokeWidth={5} /><Form d={rr(1650, 312, 100, 46, 6)} f="#C07B47" s="#8A4F28" w={6} />
    <Form d="M1590 806 V520 L1700 430 L1810 520 V806Z" f="#E9A27A" s="#BE6E48" w={9}>{new Array(9).fill(0).map((_, i) => <path key={i} d={`M1580 ${540 + i * 32} H1820`} stroke="#BE6E48" strokeWidth={5} />)}</Form><path d="M1560 540 L1700 420 L1840 540" fill="none" stroke={K} strokeWidth={26} strokeLinejoin="round" /><path d="M1560 540 L1700 420 L1840 540" fill="none" stroke="#C07B47" strokeWidth={13} /><rect x={1640} y={580} width={56} height={62} fill="#3A2216" stroke={K} strokeWidth={6} /><rect x={1722} y={690} width={64} height={116} fill="#3A2216" stroke={K} strokeWidth={6} />
    <g transform="translate(1510 806) scale(0.72)"><Figur p={LEUTE.ben} oben="#E8604F" obenS="#A83431" hose="#33406B" helm={AMBER} dreh={-0.7} m={{blick: [-0.8, 0.2], lid: 0.12, braueL: [0.5, 0], braueR: [0.5, 0], mund: 'lacht'}} armL={[[-50, 80], [-70, 96]]} griffL="offen" armR={[[60, 70], [20, 120]]} /></g>
    {[0, 1, 2, 3].map((i) => <Muenze key={i} x={1420 - i * 62} y={660} r={27} />)}
    <Tafel x={1482} y={236} w={270} a="Hausbauer zahlt" b="4 €" />
    {/* Raumschilder */}
    <g transform="translate(790 256)"><Form d={rr(-140, -24, 280, 50, 14)} f={WEISS} s="#B9CFC6" w={6} /><Txt x={0} y={13} g={29} f={K}>Personal, Filialen</Txt></g>
    <g transform="translate(1130 256)"><Form d={rr(-140, -24, 280, 50, 14)} f={WEISS} s="#B9CFC6" w={6} /><Txt x={0} y={13} g={29} f={K}>Ausfälle, Gewinn</Txt></g>
    <g transform="translate(960 556)"><Form d={rr(-152, -36, 304, 72, 18)} f={NEON} s="#17B868" w={7} /><Txt x={0} y={17} g={46} f={K}>3 € bleiben</Txt></g>
    {/* Vordergrund für Tiefe */}
    {[[40, 1], [150, 0.7], [1880, 1], [1770, 0.65]].map(([x, g], i) => <g key={i} transform={`translate(${x} 900) scale(${g})`}><path d="M0 60 Q-70 -20 -96 -90 Q-30 -60 0 0 Q-14 -90 10 -150 Q36 -80 18 0 Q50 -70 104 -84 Q80 -10 0 60Z" fill="#123F2F" stroke={K} strokeWidth={8} strokeLinejoin="round" /></g>)}
    <Fuss quer wort={<>Die Bank lebt vom <tspan fill={NEON}>Unterschied.</tspan></>} quelle="Modellrechnung: Zinsen pro 100 € und Jahr, stark vereinfacht" grund="6,26,19" />
  </Bild>
);
