import React from 'react';
import {random} from 'remotion';
import {AMBER, Arm, Bild, Form, Fuss, K, Kopf, LEUTE, ROT, rr, Txt, WEISS} from '../v2';

// N2 Skandal: Blick AUS dem Tresor heraus, der Prüfer leuchtet hinein und findet nur leere Regale. Wirecard, Juni 2020 (Sinnbild).
const CX = 560, CY = 690;
export const Tresor: React.FC = () => (
  <Bild grund="#070C16">
    <defs>
      <radialGradient id="t-r" cx="0.5" cy="0.42" r="0.7"><stop offset="0" stopColor="#FFF5D2" /><stop offset="0.55" stopColor="#F2C57E" /><stop offset="1" stopColor="#B06F3C" /></radialGradient>
      <radialGradient id="t-w" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r={900}><stop offset="0.38" stopColor="#4A6788" /><stop offset="0.7" stopColor="#1B2C46" /><stop offset="1" stopColor="#090F1D" /></radialGradient>
      <linearGradient id="t-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE9B0" stopOpacity={0.85} /><stop offset="1" stopColor="#FFE9B0" stopOpacity={0.05} /></linearGradient>
      <linearGradient id="t-b" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#FFFBE0" stopOpacity={0.95} /><stop offset="1" stopColor="#FFF1B0" stopOpacity={0} /></linearGradient>
      <linearGradient id="t-m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#B9CBD9" /><stop offset="0.5" stopColor="#5F7890" /><stop offset="1" stopColor="#26374E" /></linearGradient>
      <clipPath id="t-c"><circle cx={CX} cy={CY} r={352} /></clipPath>
    </defs>
    <rect width={1080} height={1920} fill="url(#t-w)" />
    {/* Wände: leere Regale in Flucht */}
    {[-1, 1].map((r) => [-330, -80, 170, 420].map((y, i) => {
      const x0 = CX + r * 372, x1 = CX + r * 760, y0 = CY + y * 0.62, y1 = CY + y * 1.34;
      return <g key={`${r}${i}`}><path d={`M${x0} ${y0} L${x1} ${y1} V${y1 + 46} L${x0} ${y0 + 20}Z`} fill="#8AA3BA" stroke={K} strokeWidth={6} /><path d={`M${x0} ${y0 + 20} L${x1} ${y1 + 46} V${y1 + 84} L${x0} ${y0 + 34}Z`} fill="#050A14" opacity={0.7} />
        <path d={`M${x0 + r * 110} ${y0 + 34 + (y1 - y0) * 0.31} l${r * 96} ${(y1 - y0) * 0.27} v30 l${-r * 96} ${-(y1 - y0) * 0.27 - 4}Z`} fill={i === 1 ? '#FFE6AE' : '#D7E2EA'} stroke={K} strokeWidth={5} /></g>;
    }))}
    {[-1, 1].map((r) => [400, 540].map((x) => <path key={`${r}${x}`} d={`M${CX + r * x} ${CY - (x === 400 ? 330 : 520)} V${CY + (x === 400 ? 400 : 700)}`} stroke="#0A1220" strokeWidth={x === 400 ? 14 : 26} opacity={0.9} />))}
    <g transform={`translate(${CX} ${CY}) scale(0.84) translate(${-CX} ${-CY})`}>
    <circle cx={CX} cy={CY} r={478} fill="#0B1424" stroke={K} strokeWidth={8} /><circle cx={CX} cy={CY} r={460} fill="url(#t-m)" stroke={K} strokeWidth={6} /><circle cx={CX} cy={CY} r={398} fill="#23354C" stroke={K} strokeWidth={8} /><circle cx={CX} cy={CY} r={378} fill="url(#t-m)" stroke={K} strokeWidth={5} />
    {new Array(16).fill(0).map((_, i) => { const a = (i / 16) * Math.PI * 2 + 0.2; return <g key={i} transform={`translate(${CX + Math.cos(a) * 429} ${CY + Math.sin(a) * 429})`}><circle r={17} fill="#D3DEE6" stroke={K} strokeWidth={6} /><path d="M-8 -6 A11 11 0 0 1 6 -8" stroke="white" strokeWidth={4} fill="none" /></g>; })}
    <g clipPath="url(#t-c)">
      <rect x={200} y={330} width={720} height={720} fill="url(#t-r)" />
      <path d={`M200 ${CY + 190} L450 ${CY + 60} H670 L920 ${CY + 190} V1060 H200Z`} fill="#8C5230" /><path d={`M450 ${CY + 60} V${CY - 200} H670 V${CY + 60}`} fill="#FFF9E2" stroke="#C78B4E" strokeWidth={6} />
      <path d={`M700 ${CY - 170} l130 -66 v230 l-130 -34Z`} fill="#D9A25E" stroke="#8C5230" strokeWidth={6} /><path d={`M722 ${CY - 152} l86 -44 v140 l-86 -20Z`} fill="#7FB0B8" />
    </g>
    <circle cx={CX} cy={CY} r={352} fill="none" stroke={K} strokeWidth={11} /><path d={`M${CX - 330} ${CY - 90} A342 342 0 0 1 ${CX - 60} ${CY - 336}`} stroke="#FFF8DC" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} />
    </g>
    {/* Licht fällt auf den Boden herein */}
    <path d={`M${CX - 250} ${CY + 330} L${CX - 560} 1500 H${CX + 520} L${CX + 250} ${CY + 330}Z`} fill="url(#t-l)" />
    {/* Prüfer */}
    <g transform={`translate(${CX - 10} 0)`}>
      
      <Form d="M-214 1920 Q-220 860 -112 800 Q-50 776 0 776 Q50 776 112 800 Q220 860 214 1920Z" f="#3E5C86" s="#22365A" v={[14, -14]} w={9}><path d="M-54 770 L0 900 L54 770Z" fill={WEISS} /><path d="M-54 770 L0 900 L-60 960 L-104 800Z M54 770 L0 900 L60 960 L104 800Z" fill="#2B426A" stroke={K} strokeWidth={6} /><path d="M0 960 V1900" stroke="#1B2C4C" strokeWidth={8} /><circle cy={1030} r={13} fill="#FFC25A" stroke={K} strokeWidth={5} /><circle cy={1180} r={13} fill="#FFC25A" stroke={K} strokeWidth={5} /><path d="M-13 812 H13 L20 880 L0 906 L-20 880Z" fill={ROT} stroke={K} strokeWidth={5} /></Form>
      <Form d="M-34 790 V730 H34 V790 Q0 818 -34 790Z" f={LEUTE.yusuf.hautS} s="#7A4A2E" w={7} />
      <g transform="translate(0 624) rotate(4) scale(0.98)"><Kopf p={LEUTE.yusuf} dreh={-0.35} m={{blick: [-0.75, 0.55], lid: 0, braueL: [1.3, 8], braueR: [1.5, 6], mund: 'oh'}} /></g>
      {/* Taschenlampe */}
      <path d="M-262 912 L-700 640 V1230 L-262 976Z" fill="url(#t-b)" opacity={0.75} />
      <Arm a={[-150, 880]} e={[-250, 1070]} h={[-158, 962]} b={66} f="#3E5C86" s="#22365A" bund={WEISS} griff="greift" haut={LEUTE.yusuf.haut} hautS={LEUTE.yusuf.hautS} gr={0.86} dreh={40} schulter />
      <g transform="translate(-196 950) rotate(8)"><Form d="M-66 -38 L-20 -26 H92 V26 H-20 L-66 38Z" f="#FFC25A" s="#C97A1E" w={7} /><ellipse cx={-66} rx={12} ry={38} fill="#FFFBE0" stroke={K} strokeWidth={6} /></g>
      <g transform="translate(-158 962) rotate(-60) scale(0.86)"><path d="M20 -26 L54 -24 M22 -8 L60 -6 M22 10 L58 12" stroke={K} strokeWidth={30} strokeLinecap="round" /><path d="M20 -26 L54 -24 M22 -8 L60 -6 M22 10 L58 12" stroke={LEUTE.yusuf.haut} strokeWidth={18} strokeLinecap="round" /></g>
      <Arm a={[172, 900]} e={[380, 1010]} h={[322, 1130]} b={70} f="#3E5C86" s="#22365A" bund={WEISS} griff="greift" haut={LEUTE.yusuf.haut} hautS={LEUTE.yusuf.hautS} gr={0.86} schulter />
      {/* Klemmbrett, Finger greifen um die Kante */}
      <g transform="translate(168 1010) rotate(8)"><Form d={rr(-138, -178, 276, 330, 18)} f="#A5683B" s="#6B3A1F" w={9} /><Form d={rr(-114, -146, 228, 276, 8)} f="#FFFDF2" s="#D8D2B4" w={6} /><path d={rr(-46, -202, 92, 46, 12)} fill="#B9CBD9" stroke={K} strokeWidth={7} />
        <Txt x={0} y={-92} g={30} f="#5C6B64" w={700} ls="0">laut Firma</Txt><Txt x={0} y={-10} g={90} f={K} ls="-0.05em">1,9</Txt><Txt x={0} y={36} g={36} f={K}>Mrd. €</Txt><path d={rr(-88, 62, 40, 40, 6)} fill="none" stroke={K} strokeWidth={7} /><path d="M-32 84 H84" stroke="#B9B28E" strokeWidth={8} strokeLinecap="round" />{[0, 1, 2].map((q) => <g key={q}><path d={`M136 ${70 + q * 26} H104`} stroke={K} strokeWidth={30} strokeLinecap="round" /><path d={`M136 ${70 + q * 26} H104`} stroke={LEUTE.yusuf.haut} strokeWidth={18} strokeLinecap="round" /></g>)}</g>
    </g>
    {/* Motte aus der Geldbörse kehrt zurück */}
    <g transform="translate(212 1072) rotate(-18)"><path d="M0 0 Q-70 -70 -84 -8 Q-60 30 0 6 Q60 30 84 -8 Q70 -70 0 0Z" fill="#E7D2A6" stroke={K} strokeWidth={7} strokeLinejoin="round" /><path d="M0 -20 V22" stroke={K} strokeWidth={30} strokeLinecap="round" /><path d="M0 -20 V22" stroke="#A9824E" strokeWidth={20} strokeLinecap="round" /><path d="M-4 -30 q-12 -26 -26 -26 M4 -30 q12 -26 26 -26" stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={-8} cy={-20} r={7} fill="white" stroke={K} strokeWidth={3} /><circle cx={8} cy={-20} r={7} fill="white" stroke={K} strokeWidth={3} /><circle cx={-6} cy={-19} r={3} /><circle cx={6} cy={-19} r={3} /><path d="M-66 -14 q16 -14 30 0 M66 -14 q-16 -14 -30 0" stroke="#B08A56" strokeWidth={6} fill="none" /></g>
    {/* Spinnennetz vorn, Staub */}
    <g stroke="#DCE8F2" strokeWidth={4} fill="none" opacity={0.75}>{[0, 18, 38, 60, 84].map((g) => { const a = ((180 - g) * Math.PI) / 180; return <path key={g} d={`M1080 0 L${1080 + Math.cos(a) * 330} ${Math.sin(a) * 330}`} />; })}{[90, 160, 230, 300].map((r) => <path key={r} d={[0, 18, 38, 60, 84].map((g, i) => { const a = ((180 - g) * Math.PI) / 180, x = 1080 + Math.cos(a) * r, y = Math.sin(a) * r; if (!i) return `M${x} ${y}`; const b = ((180 - (g + [0, 0, 18, 38, 60][i]) / 2) * Math.PI) / 180; return `Q${1080 + Math.cos(b) * r * 0.88} ${Math.sin(b) * r * 0.88} ${x} ${y}`; }).join(' ')} />)}<path d="M930 190 V300" /></g>
    <g transform="translate(930 316)"><path d="M-10 0 q-34 -24 -40 6 M-10 6 q-34 0 -36 28 M10 0 q34 -24 40 6 M10 6 q34 0 36 28" stroke={K} strokeWidth={7} fill="none" strokeLinecap="round" /><circle r={24} fill="#3A2C52" stroke={K} strokeWidth={6} /><circle cx={-8} cy={-2} r={7} fill="white" /><circle cx={9} cy={-2} r={7} fill="white" /><circle cx={-9} cy={0} r={3.4} /><circle cx={8} cy={0} r={3.4} /></g>
    {new Array(34).fill(0).map((_, i) => <circle key={i} cx={random(`sx${i}`) * 700} cy={640 + random(`sy${i}`) * 700} r={2 + random(`sr${i}`) * 4} fill="#FFF4C8" opacity={0.2 + random(`so${i}`) * 0.5} />)}
    {/* Schild am Tresorrand */}
    <g transform="translate(56 128)"><Form d={rr(0, 0, 520, 112, 18)} f="#F4E3B4" s="#B99650" w={8} glanz="M26 16 H140" /><Txt x={258} y={72} g={49} f={K}>Wirecard, Juni 2020</Txt></g>
    <Fuss wort={<><tspan fill={AMBER}>1,9 Milliarden</tspan> fehlen.</>} quelle="Quelle: bpb.de, Wirecard-Skandal · Sinnbild: Es ging um Treuhandkonten" grund="5,9,18" />
  </Bild>
);
