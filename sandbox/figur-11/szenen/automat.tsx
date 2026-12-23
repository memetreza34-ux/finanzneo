import React from 'react';
import {random} from 'remotion';
import {GRIFFE} from '../../../src/v2/figur';
import {mische, MIENEN, RUHE} from '../../../src/v2/gesicht';
import {ausgleich, Leib, STAND, V2_BAU} from '../../../src/v2/leib';
import {c01, P} from '../../../src/v2/rechnen';
import {auf, reaktion, schwung, uebergabe} from '../../../src/v2/spiel';
import {useT} from '../kern';
import {LENA} from './koerper';
import {Antlitz, Arm, Bild, feder, Form, Fuss, K, lauf, Miene, mix, Neon, ROT, rr, Txt, WEISS} from '../../design-09c2/v2';

// Bühne unverändert aus Phase 09C2 (S2/C1). Neu ist nur, was Lena, Schein und Automatenhand tun: Der Automat hält fest, Lena muss ziehen, er lässt los.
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
type Stand = {hand: number; finger: number; amiene: Miene; gebuehr: number};
const Buehne: React.FC<{t: number; z: Stand; lena: React.ReactNode; schein: React.ReactNode; davor?: React.ReactNode; kam?: string; wort?: React.ReactNode; quelle?: string}> = ({t, z, lena, schein, davor, kam, wort, quelle}) => {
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
        {lena}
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
        <Neon d="M640 962 H1040" w={7} o={1} />
        {schein}
        <path d="M770 976 H1040 V1016 H770Z" fill="url(#a-tief)" />
        {davor}
      </g>
      <Fuss wort={wort ?? <>1,95 bis <tspan fill={ROT}>6 Euro.</tspan></>} quelle={quelle ?? 'Stiftung Warentest, 08.04.2024 · fremder Automat, Girocard, pro Abhebung'} grund="14,8,38" />
    </Bild>
  );
};

const K_LENA = {...V2_BAU, h: 1330, kopf: 0.205, bein: 0.42, schulter: 0.27, huefte: 0.23, arm: 0.068, bauch: 0.05};
export const Automat: React.FC = () => {
  const t = useT(), KONTAKT = 1.15, LOS = 2.35;
  // Zug: Lena zieht zweimal, beim zweiten Mal fester. Der Schein gibt nur ein paar Pixel nach, dann lässt der Automat los
  const ruck = auf(t, 1.4, 0.25) * 0.55 - auf(t, 1.72, 0.16) * 0.35 + auf(t, 1.9, 0.3) * 0.8, frei = schwung(t, LOS, 0.6, {aus: 0, ueber: 0.32}), zug = ruck * (1 - auf(t, LOS, 0.1));
  const raus = feder(t, 0.25, 8, 8), griff: P = [mix(690, 590, raus) - zug * 26 - frei * 170, 1000 - frei * 70 - zug * 4], w = -zug * 3 - frei * 9, u = uebergabe(t, {kontakt: KONTAKT, los: LOS, fest: GRIFFE.pinzette});
  const arm = schwung(t, 0.55, KONTAKT - 0.55, {aus: 0.05, ueber: 0}), ziel: P = t < KONTAKT ? [mix(300, griff[0], arm), mix(1190, griff[1], arm) + Math.sin(arm * Math.PI) * 30] : griff;
  const r1 = reaktion(t, 0.4), r2 = reaktion(t, 2.75, 1.1), wo: P = [205, 1900], H0 = {...STAND, fL: [-90, 0] as P, fR: [90, 0] as P, gewicht: 0.35 * arm - 0.5 * frei, rund: 5 * arm - 6 * zug, neig: 4 * arm * (1 - frei) - frei * 5 + Math.sin(t * 2.2) * 0.4};
  const {H} = ausgleich(K_LENA, wo, H0, 0.6, {an: griff, zug: 0.075 * zug}), blinz = Math.max(r1.blinzeln, r2.blinzeln, t > 4.2 && t < 4.32 ? 1 : 0);
  let m = mische({...MIENEN.froh, blick: [0.9, -0.3] as P}, {...MIENEN.lacht, blick: [0.75, 0.85] as P}, r1.auge); m = mische(m, {...MIENEN.wut, zaehne: 1, auf: 0.3, bogen: -0.25, blick: [0.9, 0.7] as P}, c01(ruck * 1.4)); m = mische(m, {...MIENEN.froh, blick: [0.6, 0.8] as P}, auf(t, LOS + 0.05, 0.25)); m = mische(m, {...RUHE, blick: [0.95, -0.15] as P, lid: 0.02, braueL: [1, -4] as P, braueR: [1, -4] as P, auf: 0.5, breit: 0.5}, r2.auge); m = mische(m, {...MIENEN.skeptisch, blick: [0.95, -0.2] as P}, auf(t, 3.6, 0.35));
  m = {...m, lid: Math.max(m.lid, blinz)};
  const hand = feder(t, 2.7, 10, 7), geb = lauf(t, 2.75, 3), ab = t > 1.3 && t < LOS;
  const Schein = <g transform={`translate(${griff[0]} ${griff[1]}) rotate(${w}) translate(112 0) scale(${1 + zug * 0.05} ${1 - zug * 0.05})`}><Fuenfziger g={1.08} /></g>;
  const autoX = griff[0] + 226 * Math.cos(w * 0.017) - 2, weg = auf(t, LOS + 0.12, 0.4);
  return <Buehne t={t} z={{hand, finger: t > 3.5 ? Math.sin((t - 3.5) * 13) : 0, gebuehr: geb, amiene: {lid: mix(ab ? 0.3 : 0.12, 0.38, geb), lidU: geb * 0.26 + (ab ? 0.2 : 0), blick: [-0.9, ab ? 0.9 : mix(0.7, 0.3, geb)], braueL: [mix(0.1, 0.6, geb), -10 * geb], braueR: [0.2, -4 * geb], mund: ab ? 'zaehne' : 'froh'}}}
    kam={`translate(${zug * -3} 0)`} wort={t < 1.35 ? 'Dein Geld kommt.' : t < LOS ? 'Aber es hängt fest.' : t < 2.95 ? 'Endlich.' : <>Macht <tspan fill={ROT}>1,95 bis 6 Euro.</tspan></>} quelle={t < 2.95 ? '' : 'Stiftung Warentest, 08.04.2024 · fremder Automat, Girocard, pro Abhebung'}
    lena={<><Leib nur="R" p={LENA} wo={wo} k={K_LENA} dreh={0.6} H={H} kl={{oben: '#DB9A2E', unten: '#3B3560', bund: '#E3B04E'}} /><Leib p={LENA} wo={wo} k={K_LENA} dreh={0.6} schaut={mix(0.62, 0.8, r1.kopf) - 0.12 * r2.kopf} H={{...H, kopf: H.kopf + 7 * r1.kopf * (1 - frei) - 6 * r2.kopf, hebL: zug * 0.9 + 0.3 * arm, vor: 0.05 * arm * (1 - zug)}} m={m} kl={{oben: '#FFB83F', unten: '#3B3560', bund: '#FFCB66', kragen: '#FFCB66', saum: 0.5, vorn: <path d="M40 -540V260" stroke="#B56A14" strokeWidth={7} />}} ohneArme wippe={-zug * 8 + frei * 6} schatten={false} /></>}
    schein={<>{t < LOS + 0.6 && raus > 0.02 && Schein}</>}
    davor={<><Leib p={LENA} wo={wo} k={K_LENA} dreh={0.6} H={{...H, hebL: zug * 0.9 + 0.3 * arm}} kl={{oben: '#FFB83F', unten: '#3B3560', bund: '#FFCB66'}} nur="L" zL={{p: ziel, winkel: mix(20, -4, arm) + w}} gL={u.nimmt} haeltL={t > KONTAKT - 0.1 && raus > 0.02 ? Schein : undefined} schatten={false} />{weg < 1 && raus > 0.05 && <Arm a={[1010, 996]} e={[mix(880, 990, weg), 998]} h={[mix(autoX, 960, weg), mix(griff[1] - 12 - 40 * Math.sin(-w * 0.017), 998, weg)]} b={32} f={FL.h} s={FL.m} bund={FL.d} griff={t < LOS ? 'greift' : 'offen'} haut="#F1EEFF" hautS="#8C86B4" gr={0.8} />}<path d="M770 976 H1040 V1016 H770Z" fill="url(#a-tief)" /></>} />;
};
