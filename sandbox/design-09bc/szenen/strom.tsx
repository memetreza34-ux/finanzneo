import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Bild, DIN, INTER, Korn, STROM, riss, tsd, zufall} from '../gemeinsam';

const W = 1920, H = 1080;
const halten = STROM.jeStunde * STROM.stunden, {neustart} = STROM;
export const ANNAHME = 'Modellrechnung mit angenommenen Beträgen';

/* ───────── 1 Freie Bühne: die Leitwarte ───────── */
export const Leitwarte: React.FC = () => {
  const turm = (x: number, y: number, s: number, f: string, l: string) => <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-150 0C-104 -130 -92 -210 -104 -330L104 -330C92 -210 104 -130 150 0Z" fill={f} /><path d="M40 0C34 -130 32 -210 36 -330L104 -330C92 -210 104 -130 150 0Z" fill={l} /><ellipse cx={0} cy={-330} rx={104} ry={15} fill="#5d4a63" /></g>;
  const dampf = (x: number, y: number, s: number) => <g fill="#fbe3cf">{[[0, 0, 74], [54, -58, 92], [130, -92, 104], [226, -118, 112], [330, -116, 92], [420, -96, 66], [180, -40, 70], [90, -14, 58]].map(([a, b, r], i) => <circle key={i} cx={x + a * s} cy={y + b * s} r={r * s} />)}<g fill="#e5b9a6" opacity={0.75}>{[[70, 6, 44], [150, -16, 56], [240, -54, 64], [330, -66, 52]].map(([a, b, r], i) => <circle key={i} cx={x + a * s} cy={y + b * s} r={r * s} />)}</g></g>;
  const pult = '#1d2c40';
  return (
    <AbsoluteFill style={{background: '#131d2c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="him" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#33476f" /><stop offset=".5" stopColor="#c8747a" /><stop offset="1" stopColor="#f6b26b" /></linearGradient>
          <linearGradient id="plt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#35506c" /><stop offset="1" stopColor={pult} /></linearGradient>
          <radialGradient id="rotk" cx=".38" cy=".3" r=".8"><stop offset="0" stopColor="#ff8a6d" /><stop offset=".5" stopColor="#e2402a" /><stop offset="1" stopColor="#9d1f12" /></radialGradient>
          <linearGradient id="arm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f08c3a" /><stop offset="1" stopColor="#b4551c" /></linearGradient>
          <linearGradient id="refl" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".2" /><stop offset=".35" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        {/* Fenster mit Werk */}
        <rect x={0} y={0} width={W} height={660} fill="url(#him)" /><circle cx={1500} cy={430} r={86} fill="#ffe2a0" /><circle cx={1500} cy={430} r={170} fill="#ffe2a0" opacity={0.2} />
        <path d="M0 520Q300 470 620 512T1240 500T1920 480L1920 660L0 660Z" fill="#8c566e" /><path d="M0 570Q420 540 900 566T1920 548L1920 660L0 660Z" fill="#5e4060" />
        {dampf(520, 206, 1)}{turm(520, 560, 1.02, '#d8a79b', '#a5727a')}{turm(850, 566, 0.74, '#c08f8f', '#93656f')}{dampf(850, 306, 0.62)}
        <g fill="#4a3550"><rect x={980} y={388} width={150} height={190} /><rect x={1130} y={450} width={120} height={128} /><rect x={1170} y={200} width={30} height={260} /></g><g fill="#e2402a"><rect x={1170} y={214} width={30} height={28} /><rect x={1170} y={274} width={30} height={28} /></g><g fill="#ffcf77">{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={996 + (i % 3) * 44} y={420 + Math.floor(i / 3) * 56} width={26} height={30} />)}</g>
        {/* Fensterrahmen */}
        <path d={`M0 0L${W} 0L${W} 40L0 40Z`} fill="#0f1826" /><rect x={420} y={0} width={22} height={660} fill="#0f1826" /><rect x={1300} y={0} width={22} height={660} fill="#0f1826" /><rect y={40} width={W} height={620} fill="url(#refl)" />
        {/* Anzeige */}
        <g><rect x={1360} y={66} width={500} height={238} rx={16} fill="#0b121d" stroke="#2c405c" strokeWidth={5} /><text x={1390} y={136} fontFamily={DIN} fontSize={54} fill="#9fb6d0">Strompreis an der Börse</text><text x={1390} y={218} fontFamily={DIN} fontSize={88} fill="#ff6a4d">unter null</text><text x={1390} y={276} fontFamily={DIN} fontSize={50} fill="#ffd27a">noch 4 Stunden</text></g>
        {/* Pult */}
        <path d={`M0 640L${W} 640L${W} ${H}L0 ${H}Z`} fill={pult} /><path d={`M-40 700L1960 700L2100 ${H}L-180 ${H}Z`} fill="url(#plt)" /><rect x={-40} y={640} width={2000} height={64} fill="#4b6b8c" /><rect x={-40} y={640} width={2000} height={10} fill="#f6b26b" opacity={0.55} />
        {/* Hebel: weiterlaufen */}
        <g transform="translate(400,770)"><path d="M-70 -34L70 -34L82 150L-82 150Z" fill="#0f1826" /><rect x={-11} y={-20} width={22} height={150} rx={11} fill="#05090f" /><path d="M-15 96L15 96L12 -36L-12 -36Z" fill="#c9d5e0" /><rect x={-66} y={-78} width={132} height={56} rx={28} fill="#3fae7a" /><rect x={-56} y={-72} width={112} height={16} rx={8} fill="#8fe0b5" opacity={0.7} /></g>
        <g transform="translate(520,756)" fontFamily={DIN}><text y={36} fontSize={62} fill="#e9f1f7">Weiterlaufen</text><text y={132} fontSize={106} fill="#63d39c">{tsd(halten)}</text><text y={184} fontSize={46} fill="#9fb6d0">4 Stunden Verlust</text></g>
        {/* Knopf: abschalten */}
        <g transform="translate(1180,862)"><ellipse cx={0} cy={34} rx={132} ry={62} fill="#0c1420" /><ellipse cx={0} cy={20} rx={126} ry={58} fill="#f2c335" /><ellipse cx={0} cy={18} rx={98} ry={44} fill="#0c1420" /><path d="M-88 6L-88 -26A88 40 0 0 1 88 -26L88 6A88 40 0 0 1 -88 6Z" fill="#8f1c10" /><ellipse cx={0} cy={-26} rx={88} ry={40} fill="url(#rotk)" /></g>
        <g transform="translate(1350,756)" fontFamily={DIN}><text y={36} fontSize={62} fill="#e9f1f7">Aus und neu starten</text><text y={132} fontSize={106} fill="#ff7d62">{tsd(neustart)}</text><text y={184} fontSize={46} fill="#9fb6d0">Kosten für den Neustart</text></g>
        {/* Arm im Vordergrund, zögert über dem Knopf */}
        <ellipse cx={1176} cy={838} rx={46} ry={15} fill="#3a0a04" opacity={0.4} />
        <g transform="translate(6,-34)"><path d="M690 1160L838 1160Q900 960 1010 838L930 770Q800 890 690 1160Z" fill="url(#arm)" /><path d="M1010 838L930 770L948 748L1030 818Z" fill="#fff3df" />
          <path d="M948 750Q980 716 1040 708Q1100 702 1134 722Q1178 748 1184 786Q1186 804 1170 804Q1156 804 1148 788Q1134 764 1106 762Q1098 790 1062 806Q1040 818 1028 820Z" fill="#e2a27d" /><path d="M1106 762Q1098 790 1062 806Q1040 818 1028 820L1016 808Q1070 794 1086 760Z" fill="#c07f5e" /><path d="M1040 742Q1072 736 1098 748" stroke="#c07f5e" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
        <text x={40} y={1056} fontFamily={INTER} fontWeight={600} fontSize={24} fill="#9fb6d0">{ANNAHME}</text>
      </svg>
      <Korn id="s1" staerke={0.12} />
    </AbsoluteFill>
  );
};

/* ───────── 2 Druck und Collage: Geldscheine als Dampf ───────── */
export const DampfGeld: React.FC = () => {
  const schein = (x: number, y: number, dreh: number, k: number, farbe: string) => (
    <g key={k} transform={`translate(${x},${y}) rotate(${dreh})`} style={{filter: 'drop-shadow(4px 7px 2px rgba(20,16,10,.4))'}}>
      <path d={riss(-150, -44, 300, 88, k * 40 + 5, 2.4, 12)} fill="#fdf8ea" /><rect x={-138} y={-34} width={276} height={68} fill={farbe} /><rect x={-130} y={-26} width={260} height={52} fill="none" stroke="#fdf8ea" strokeWidth={3} /><text x={0} y={19} textAnchor="middle" fontFamily={DIN} fontSize={54} fill="#fdf8ea">10.000 €</text>
    </g>);
  return (
    <AbsoluteFill style={{background: '#efe5cd', overflow: 'hidden'}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="gelbp" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="10" cy="10" r="4.4" fill="#e39c12" /></pattern><pattern id="blaup" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="10" cy="10" r="4.4" fill="#173450" /></pattern></defs>
        <rect width={960} height={H} fill="#f5b52e" /><rect width={960} height={H} fill="url(#gelbp)" opacity={0.6} />
        <g style={{filter: 'drop-shadow(-6px 0 7px rgba(20,16,10,.45))'}}><path d={riss(948, -40, 1100, 1200, 7, 10, 15, 'l')} fill="#fdf8ea" transform="translate(-9,0)" /><path d={riss(956, -40, 1100, 1200, 7, 10, 15, 'l')} fill="#23486b" /></g><path d={riss(956, -40, 1100, 1200, 7, 10, 15, 'l')} fill="url(#blaup)" opacity={0.6} />
        <path d={riss(-40, 936, 2000, 220, 300, 6, 16, 'o')} fill="#1b1a19" />
      </svg>
      <Bild src="turm-raster.png" style={{position: 'absolute', left: -20, top: 268, width: 860, filter: 'drop-shadow(8px 6px 2px rgba(20,16,10,.4))'}} />
      <Bild src="turm-raster.png" style={{position: 'absolute', left: 950, top: 268, width: 860, filter: 'drop-shadow(8px 6px 2px rgba(10,16,30,.5)) brightness(.62) contrast(1.1)'}} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {Array.from({length: 4}, (_, i) => schein(208 + i * 6 + (zufall(i) - 0.5) * 34, 446 - i * 72, (zufall(i + 9) - 0.5) * 12, i, '#c93a22'))}
        {Array.from({length: 6}, (_, i) => schein(1178 + i * 5 + (zufall(i + 3) - 0.5) * 34, 446 - i * 72, (zufall(i + 19) - 0.5) * 12, i + 10, '#c93a22'))}
        <g fontFamily={DIN}><text x={412} y={176} fontSize={96} fill="#1b1a19">Weiterlaufen</text><text x={408} y={352} fontSize={190} fill="#1b1a19" letterSpacing={-4}>{tsd(halten)}</text><text x={416} y={428} fontSize={58} fill="#1b1a19">4 Stunden Minus</text></g>
        <g fontFamily={DIN}><text x={1400} y={176} fontSize={96} fill="#fdf8ea">Abschalten</text><text x={1396} y={352} fontSize={190} fill="#fdf8ea" letterSpacing={-4}>{tsd(neustart)}</text><text x={1404} y={428} fontSize={58} fill="#fdf8ea">und neu anfahren</text></g>
        <text x={40} y={1036} fontFamily={INTER} fontWeight={600} fontSize={27} fill="#efe5cd">{ANNAHME}. Ein Schein steht für 10.000 €.</text>
      </svg>
      <Korn id="s2" staerke={0.45} />
    </AbsoluteFill>
  );
};

/* ───────── 3 Modellwelt ───────── */
export const ModellStrom: React.FC = () => (
  <AbsoluteFill><Bild src="kraftwerk.png" style={{width: W, height: H}} />
    <svg width={W} height={H} style={{position: 'absolute'}} fontFamily={DIN}>
      <text x={610} y={952} textAnchor="end" fontSize={56} fill="#cfdbe2">4 Stunden weiterlaufen</text><text x={610} y={1044} textAnchor="end" fontSize={112} fill="#fff">{tsd(halten)}</text>
      <text x={1396} y={952} fontSize={56} fill="#cfdbe2">Aus und neu starten</text><text x={1396} y={1044} fontSize={112} fill="#fff">{tsd(neustart)}</text>
      <text x={1880} y={52} textAnchor="end" fontFamily={INTER} fontWeight={600} fontSize={24} fill="#a9bcc8">{ANNAHME}</text><text x={1880} y={86} textAnchor="end" fontFamily={INTER} fontWeight={600} fontSize={24} fill="#a9bcc8">Eine Münze steht für 10.000 €</text>
    </svg>
  </AbsoluteFill>
);

/* ───────── 4 Finanzdokumentation: Ausdruck und Rechenzettel ───────── */
export const Ausdruck: React.FC = () => {
  const px = (h: number) => 96 + h * 42, py = (v: number) => 420 - v * 2.4;
  const kurve = [58, 52, 48, 47, 50, 60, 78, 92, 84, 52, 20, -14, -30, -34, -16, 14, 46, 82, 108, 116, 98, 84, 72, 62, 58];
  const pfad = kurve.map((v, i) => { const x = px(i), y = py(v); if (!i) return `M${x} ${y}`; const k = (n: number) => py(kurve[Math.min(Math.max(n, 0), 24)]); return `C${px(i - 1) + 14} ${k(i - 1) + (k(i) - k(i - 2)) / 6} ${x - 14} ${y - (k(i + 1) - k(i - 1)) / 6} ${x} ${y}`; }).join('');
  const hand = {fontFamily: '"Bradley Hand", "Noteworthy", cursive', fontWeight: 700};
  return (
    <AbsoluteFill style={{background: 'linear-gradient(115deg,#93a9a6 0%,#64807f 45%,#38504f 100%)', overflow: 'hidden'}}>
      <AbsoluteFill style={{background: 'radial-gradient(900px 640px at 34% 28%, rgba(255,232,184,.5), transparent 75%)'}} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="pap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffdf6" /><stop offset="1" stopColor="#e2ddd0" /></linearGradient><clipPath id="neg"><rect x={90} y={420} width={1050} height={200} /></clipPath></defs>
        {/* Ausdruck */}
        <g transform="translate(70,92) rotate(-2.2)">
          <rect x={10} y={16} width={1180} height={790} fill="#000" opacity={0.5} style={{filter: 'blur(18px)'}} /><rect width={1180} height={790} fill="url(#pap)" />
          <text x={60} y={88} fontFamily={DIN} fontSize={64} fill="#1f2a33">Strompreis an der Börse, ein Tag</text>
          {[0, 50, 100].map((v) => <g key={v}><line x1={96} x2={1108} y1={py(v)} y2={py(v)} stroke="#1f2a33" strokeWidth={v ? 1.5 : 4} opacity={v ? 0.35 : 1} /></g>)}<text x={86} y={py(0) + 10} textAnchor="end" fontFamily={DIN} fontSize={38} fill="#1f2a33">0</text><text x={86} y={py(100) + 10} textAnchor="end" fontFamily={DIN} fontSize={34} fill="#1f2a33">hoch</text>
          <path d={`${pfad}L${px(24)} ${py(0)}L${px(0)} ${py(0)}Z`} fill="#d8351f" opacity={0.28} clipPath="url(#neg)" /><path d={pfad} fill="none" stroke="#1f2a33" strokeWidth={7} strokeLinejoin="round" />
          {[0, 6, 12, 18, 24].map((h) => <text key={h} x={px(h)} y={574} textAnchor="middle" fontFamily={DIN} fontSize={38} fill="#1f2a33">{h} Uhr</text>)}
          <path d={`M${px(10.2)} 452C${px(10)} 380 ${px(15.4)} 366 ${px(15.7)} 446C${px(16)} 540 ${px(10.6)} 556 ${px(10.1)} 470C${px(10)} 420 ${px(12)} 388 ${px(14)} 392`} fill="none" stroke="#d8351f" strokeWidth={8} strokeLinecap="round" />
          <text x={px(12.9)} y={654} textAnchor="middle" {...hand} fontSize={64} fill="#d8351f">4 Std. unter null</text>
          <text x={60} y={738} fontFamily={INTER} fontWeight={600} fontSize={25} fill="#4d5a63">Schematischer Verlauf, keine Messwerte. Ausdruck nachgestellt.</text>
        </g>
        {/* Rechenzettel */}
        <g transform="translate(1120,330) rotate(3.2)">
          <rect x={12} y={18} width={690} height={620} fill="#000" opacity={0.55} style={{filter: 'blur(16px)'}} /><path d={riss(0, 0, 690, 620, 55, 3, 14, 'o')} fill="#fbf3c9" />
          {Array.from({length: 9}, (_, i) => <line key={i} x1={0} x2={690} y1={96 + i * 62} y2={96 + i * 62} stroke="#7fa7c4" strokeWidth={2} opacity={0.5} />)}<line x1={70} x2={70} y1={8} y2={620} stroke="#d8351f" strokeWidth={2.5} opacity={0.5} />
          <g {...hand} fill="#1c3a78"><text x={96} y={90} fontSize={52}>weiterlaufen</text><text x={96} y={152} fontSize={46}>4 × 10.000 €</text><text x={96} y={246} fontSize={86} fill="#177245">= 40.000 €</text><text x={96} y={340} fontSize={52}>aus, später wieder an</text><text x={96} y={434} fontSize={86} fill="#d8351f">60.000 €</text></g>
          <path d="M92 262Q280 280 470 256M96 274Q290 292 462 268" stroke="#177245" strokeWidth={6} fill="none" strokeLinecap="round" /><text x={96} y={532} {...hand} fontSize={50} fill="#1c3a78">laufen lassen</text><path d="M30 506L48 530L84 478" stroke="#177245" strokeWidth={9} fill="none" strokeLinecap="round" />
          <text x={96} y={592} fontFamily={INTER} fontWeight={600} fontSize={23} fill="#4d5a63">{ANNAHME}</text>
        </g>
        {/* Stift */}
        <g transform="translate(420,1010) rotate(-6)"><rect x={8} y={16} width={560} height={26} rx={12} fill="#000" opacity={0.5} style={{filter: 'blur(9px)'}} /><rect x={40} width={480} height={30} rx={4} fill="#d8351f" /><rect x={40} width={480} height={9} fill="#ff8a70" opacity={0.7} /><path d="M40 0L-8 15L40 30Z" fill="#ecd2a4" /><path d="M8 10L-8 15L8 20Z" fill="#d8351f" /><rect x={520} width={30} height={30} fill="#c9c9c9" /></g>
      </svg>
      <Korn id="s4" staerke={0.3} />
    </AbsoluteFill>
  );
};

/* ───────── 5 Farbfeld: der Kipppunkt ───────── */
export const Kipppunkt: React.FC<{bis?: number}> = ({bis = 9}) => {
  const x = (h: number) => (h / 9) * W, y = (e: number) => 1000 - (e / 90_000) * 860;
  const k = STROM.kipppunkt, c = (h: number) => STROM.jeStunde * h;
  const da = (h: number) => Math.min(Math.max((bis - h) / 0.35, 0), 1);
  const gelb = '#ffc933', pink = '#e8456b', nacht = '#1a1440', creme = '#fff4df';
  return (
    <AbsoluteFill style={{background: nacht}}>
      <svg width={W} height={H}>
        <defs><clipPath id="zeit"><rect x={0} y={0} width={x(bis)} height={H} /></clipPath></defs>
        <path d={`M0 ${y(neustart)}L${W} ${y(neustart)}L${W} ${H}L0 ${H}Z`} fill="#322879" />
        <g clipPath="url(#zeit)"><path d={`M0 ${y(0)}L${x(k)} ${y(neustart)}L${x(k)} ${H}L0 ${H}Z`} fill={gelb} /><path d={`M${x(k)} ${y(neustart)}L${W} ${y(c(9))}L${W} ${H}L${x(k)} ${H}Z`} fill={pink} /></g>
        <line x1={0} x2={W} y1={y(neustart)} y2={y(neustart)} stroke={creme} strokeWidth={9} />
        <g fontFamily={DIN}>
          <text x={44} y={y(neustart) - 34} fontSize={84} fill={creme}>Aus und neu starten: immer {tsd(neustart)}</text>
          <text x={x(4) + 14} y={y(0) - 120} textAnchor="end" fontSize={96} fill={nacht} opacity={da(4.1)}>Weiterlaufen</text><text x={x(4) + 14} y={y(0) - 34} textAnchor="end" fontSize={62} fill={nacht} opacity={da(4.1)}>kostet jede Stunde {tsd(STROM.jeStunde)}</text>
          {bis >= 4 ? <g opacity={da(4)}><line x1={x(4)} x2={x(4)} y1={y(c(4))} y2={y(neustart)} stroke={gelb} strokeWidth={6} strokeDasharray="6 14" strokeLinecap="round" /><circle cx={x(4)} cy={y(c(4))} r={19} fill={nacht} stroke={creme} strokeWidth={8} /><text x={x(4) - 36} y={y(c(4)) - 20} textAnchor="end" fontSize={76} fill={gelb}>{tsd(c(4))}</text></g> : null}
          {bis >= 8 ? <g opacity={da(8)}><line x1={x(8)} x2={x(8)} y1={y(c(8))} y2={y(neustart)} stroke={nacht} strokeWidth={6} strokeDasharray="6 14" strokeLinecap="round" /><circle cx={x(8)} cy={y(c(8))} r={19} fill={nacht} stroke={creme} strokeWidth={8} /><text x={x(8) - 36} y={y(c(8)) - 20} textAnchor="end" fontSize={76} fill={pink}>{tsd(c(8))}</text></g> : null}
          {bis >= 6 ? <circle cx={x(k)} cy={y(neustart)} r={26} fill={creme} /> : null}
          {bis >= 8.35 ? <text opacity={da(8.35)} x={x(k) + 30} y={y(0) - 34} fontSize={62} fill={nacht}>Ab hier lohnt Abschalten</text> : null}
          {[1, 2, 3, 4, 5, 6, 7, 8].map((h) => <text key={h} x={x(h)} y={1052} textAnchor="middle" fontSize={50} fill={h + 0.1 <= bis ? nacht : creme}>{h} Std.</text>)}
        </g>
        <text x={44} y={58} fontFamily={INTER} fontWeight={600} fontSize={26} fill="#b9b0ea">Kosten bei negativem Börsenpreis. {ANNAHME}</text>
      </svg>
    </AbsoluteFill>
  );
};

/* ───────── 6 Hybrid: die Dampffahne ist die Kostenkurve. Oberkante der Wolken = Kosten, Mündung = 0 € ───────── */
export const Dampfkurve: React.FC<{bis?: number; drift?: number}> = ({bis = 4, drift = 0}) => {
  const tb = 1150, f = tb / 1200, mx = 268, my = 846, tx = mx - 600 * f, ty = my - 175 * f;
  const x0 = 470, x = (h: number) => x0 + h * 164, y = (h: number) => my - h * 92, grenze = y(STROM.kipppunkt);
  const teuer = bis > STROM.kipppunkt + 0.001, tinte = '#0e2b38', rot = '#a9200b', ab = 0.24;
  const anzahl = Math.floor((bis + 1.7) / ab);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#2f8fb3 0%,#86c6d6 60%,#f4e3bd 100%)', overflow: 'hidden'}}>
      <svg width={W} height={H} style={{position: 'absolute'}} fontFamily={DIN}>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((h) => <g key={h} opacity={h <= bis + 0.001 ? 1 : 0.42}><line x1={x(h)} x2={x(h)} y1={h <= bis ? y(h) : my} y2={my + 74} stroke={tinte} strokeWidth={4} /><text x={x(h)} y={my + 130} textAnchor="middle" fontSize={54} fill={tinte}>{h} Std.</text></g>)}
        <line x1={x0 + 40} x2={W} y1={my + 66} y2={my + 66} stroke={tinte} strokeWidth={6} />
      </svg>
      <svg width={W} height={H} style={{position: 'absolute'}}><defs><linearGradient id="df" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".85" /><stop offset="1" stopColor="#fff" stopOpacity=".12" /></linearGradient></defs>{bis > 0.05 ? <path d={`M${x(0)} ${my}L${x(bis)} ${y(bis)}L${x(bis)} ${my + 63}L${x(0)} ${my + 63}Z`} fill="url(#df)" /> : null}</svg>
      {Array.from({length: anzahl + 1}, (_, i) => {
        const h = -1.7 + i * ab + (((bis + 1.7) / ab) % 1) * ab, g = 112 + (h + 1.7) * 20 + zufall(i + 3) * 26;
        const px = h < 0 ? mx + ((h + 1.7) / 1.7) * (x0 - mx) : x(h), ober = h < 0 ? my - 6 : y(h);
        return h > bis - 0.12 ? null : <Bild key={i} src="wolke.png" style={{position: 'absolute', width: g, height: g, left: px - g / 2, top: ober - g * 0.1, transform: `rotate(${zufall(i) * 40 - 20 + drift}deg)`, filter: 'brightness(1.12)'}} />;
      })}
      <Bild src="nurturm.png" style={{position: 'absolute', left: tx, top: ty, width: tb}} />
      <svg width={W} height={H} style={{position: 'absolute'}} fontFamily={DIN}>
        {teuer ? <path d={`M${x(6)} ${grenze}L${x(bis)} ${y(bis)}L${x(bis)} ${grenze}Z`} fill={rot} opacity={0.8} /> : null}
        <line x1={0} x2={W} y1={grenze} y2={grenze} stroke={rot} strokeWidth={9} strokeDasharray="30 16" /><text x={48} y={grenze - 34} fontSize={104} fill="#fff">Neu starten kostet {tsd(neustart)}</text>
        <line x1={x(0)} x2={x(bis)} y1={y(0)} y2={y(bis)} stroke={tinte} strokeWidth={8} /><circle cx={x(bis)} cy={y(bis)} r={19} fill={teuer ? rot : tinte} stroke="#fff" strokeWidth={7} />
        {teuer ? <text x={x(bis) - 60} y={y(bis) - 10} textAnchor="end" fontSize={120} fill="#fff">{tsd(Math.round(bis) * STROM.jeStunde)}</text> : <g fill={tinte}><text x={x(bis) + 150} y={y(bis) + 92} fontSize={150}>{tsd(Math.round(bis) * STROM.jeStunde)}</text><text x={x(bis) + 154} y={y(bis) + 162} fontSize={64}>für {Math.round(bis)} Stunden Betrieb</text></g>}
      </svg>
      <div style={{position: 'absolute', right: 40, bottom: 22, font: `600 25px ${INTER}`, color: tinte}}>{ANNAHME}: {tsd(STROM.jeStunde)} je Stunde</div>
    </AbsoluteFill>
  );
};
