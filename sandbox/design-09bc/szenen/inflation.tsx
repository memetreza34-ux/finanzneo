import React from 'react';
import {AbsoluteFill, interpolate, Easing} from 'remotion';
import {Bild, DIN, INTER, FLASCHE, INFLATION, Korn, euro, riss, zufall} from '../gemeinsam';
import becher from '../daten/becher.json';

const W = 1080, H = 1920;
const {frueher, heute} = INFLATION;

/* ───────── 1 Freie Bühne: der Kühlschrank ───────── */
const Flasche: React.FC<{x: number; y: number; h: number; leer?: boolean; tief?: number}> = ({x, y, h, leer, tief = 0}) => leer ? (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx={0} cy={2} rx={h * 0.19} ry={h * 0.035} fill="none" stroke="#7fb6c4" strokeWidth={4} opacity={0.9} />
    <path d={FLASCHE} transform={`scale(${h})`} fill="#ffffff" fillOpacity={0.18} stroke="#5b9fb1" strokeWidth={4 / h} strokeDasharray={`${14 / h} ${11 / h}`} />
  </g>
) : (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx={h * 0.05} cy={4} rx={h * 0.24} ry={h * 0.035} fill="#5b93a3" opacity={0.45} />
    <g transform={`scale(${h})`}>
      <path d={FLASCHE} fill="url(#milch)" />
      <path d="M.06 0L.155 0Q.183 0 .183 -.03L.183 -.54Q.183 -.62 .155 -.67Q.09 -.77 .087 -.86L.087 -.9L.03 -.9L.035 -.8Q.1 -.66 .1 -.55L.1 -.05Q.1 -.01 .06 0Z" fill="#b9d3dc" opacity={0.75} />
      <path d="M-.14 -.08L-.14 -.54Q-.14 -.62 -.105 -.69" fill="none" stroke="#fff" strokeWidth={0.026} strokeLinecap="round" />
      <path d="M-.112 -.905L-.112 -.985Q-.112 -1.01 -.085 -1.01L.085 -1.01Q.112 -1.01 .112 -.985L.112 -.905Z" fill="#e5533d" /><path d="M.03 -.905L.112 -.905L.112 -.985Q.112 -1.01 .085 -1.01L.03 -1.01Z" fill="#b83a2a" />
      <rect x={-0.183} y={-0.42} width={0.366} height={0.2} fill="#2c7da0" /><rect x={0.1} y={-0.42} width={0.083} height={0.2} fill="#1f5f7c" />
      <circle cx={-0.02} cy={-0.32} r={0.055} fill="#fff" />
    </g>
    {tief ? <path d={FLASCHE} transform={`scale(${h})`} fill="#2f7f97" opacity={tief} /> : null}
  </g>
);

export const Kuehlschrank: React.FC = () => {
  const fach = (y: number, menge: number) => <>{[0, 1].map((r) => <g key={r}>{[0, 1, 2, 3, 4].map((c) => { const i = c * 2 + r; return <Flasche key={c} x={192 + c * 158 + (r ? 0 : 40)} y={y - (r ? 0 : 46)} h={r ? 366 : 344} leer={i >= menge} tief={r ? 0 : 0.2} />; })}</g>)}</>;
  const schild = (y: number, t: string, n: number, f: string) => (
    <g><rect x={70} y={y} width={880} height={96} rx={10} fill="#eef7f8" /><rect x={70} y={y + 80} width={880} height={16} rx={8} fill="#a9cbd3" />
      <text x={104} y={y + 64} fontFamily={DIN} fontSize={64} fill="#17404d">{t}</text><text x={916} y={y + 66} textAnchor="end" fontFamily={DIN} fontSize={70} fill={f}>{n} Flaschen</text></g>);
  return (
    <AbsoluteFill style={{background: '#12313c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="milch" x1="-.2" x2=".2" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff" /><stop offset=".6" stopColor="#fdfaf2" /><stop offset="1" stopColor="#dfe9ea" /></linearGradient>
          <radialGradient id="innen" cx=".5" cy=".12" r="1"><stop offset="0" stopColor="#f6ffff" /><stop offset=".55" stopColor="#c3e4ea" /><stop offset="1" stopColor="#7fb9c7" /></radialGradient>
          <linearGradient id="boden" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3c4" stopOpacity=".75" /><stop offset="1" stopColor="#fff3c4" stopOpacity="0" /></linearGradient>
          <linearGradient id="tuer" x1="0" x2="1"><stop offset="0" stopColor="#e9dfc9" /><stop offset="1" stopColor="#b9a988" /></linearGradient>
          <linearGradient id="glasb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#8fc3d0" stopOpacity=".5" /></linearGradient>
        </defs>
        {/* Küche */}
        <rect width={W} height={1690} fill="#16404c" />{Array.from({length: 60}, (_, i) => <rect key={i} x={(i % 6) * 190 - 40} y={Math.floor(i / 6) * 170 - 30} width={182} height={162} fill="#1b4b59" />)}
        <rect y={1690} width={W} height={230} fill="#0e2932" /><path d="M20 1712L990 1712L1080 1920L-60 1920Z" fill="url(#boden)" />
        {/* Gehäuse */}
        <rect x={14} y={96} width={990} height={1616} rx={46} fill="#f1e7d2" /><rect x={14} y={96} width={26} height={1616} rx={13} fill="#fffaf0" />
        <rect x={56} y={140} width={908} height={1530} rx={26} fill="url(#innen)" />
        <path d="M56 166Q56 140 82 140L938 140Q964 140 964 166L920 210L100 210Z" fill="#fff" opacity={0.55} /><path d="M964 166L920 210L920 1640L964 1670Z" fill="#6ea9b8" opacity={0.45} /><path d="M56 166L100 210L100 1640L56 1670Z" fill="#fff" opacity={0.28} />
        <rect x={400} y={150} width={220} height={26} rx={13} fill="#fffef2" />
        {/* Tür */}
        <path d="M1004 110L1080 70L1080 1760L1004 1700Z" fill="url(#tuer)" /><path d="M1030 420L1080 404L1080 520L1030 520Z" fill="#dff0f2" /><path d="M1040 300L1080 290L1080 470L1040 470Z" fill="#d9912f" /><path d="M1030 900L1080 890L1080 1010L1030 1006Z" fill="#dff0f2" /><path d="M1040 760L1080 750L1080 960L1040 960Z" fill="#6f9a48" />
        {/* Fächer */}
        {fach(640, frueher.menge)}<path d="M100 612L920 612L950 656L70 656Z" fill="url(#glasb)" />{schild(652, 'Früher für 10 €', frueher.menge, '#1d6b54')}
        {fach(1236, heute.menge)}<path d="M100 1208L920 1208L950 1252L70 1252Z" fill="url(#glasb)" />{schild(1248, 'Heute für 10 €', heute.menge, '#c23b27')}
        {/* Gemüsefach */}
        <g><ellipse cx={250} cy={1470} rx={86} ry={78} fill="#7ea94b" /><ellipse cx={232} cy={1452} rx={50} ry={44} fill="#95c05c" /><circle cx={390} cy={1492} r={58} fill="#df5a3f" /><circle cx={374} cy={1474} r={18} fill="#f08a70" /><circle cx={496} cy={1498} r={54} fill="#df5a3f" /><path d="M560 1520L770 1440L786 1474L590 1548Z" fill="#ef9a3a" /><path d="M770 1440L850 1396L812 1452L872 1440L786 1474Z" fill="#6f9a48" /></g>
        <rect x={84} y={1452} width={852} height={196} rx={20} fill="#e6f5f7" opacity={0.72} /><rect x={84} y={1452} width={852} height={18} rx={9} fill="#fff" opacity={0.85} /><rect x={420} y={1540} width={180} height={24} rx={12} fill="#8dbdc9" />
      </svg>
      <div style={{position: 'absolute', left: 104, top: 1572, width: 820, textAlign: 'center', font: `600 27px ${INTER}`, color: '#1b4b59'}}>Beispiel: Flasche Milch kostete {euro(frueher.preis)}, jetzt {euro(heute.preis)}</div>
      <Korn id="k1" staerke={0.12} />
    </AbsoluteFill>
  );
};

/* ───────── 2 Druck und Collage: zwei Flaschen fehlen im Papier ───────── */
/** f = Bild der Bewegungsprobe; ohne f das fertige Standbild */
export const Collage: React.FC<{f?: number}> = ({f = 999}) => {
  const raus = (k: number) => {const t = sanft(f, 52 + k * 13, 86 + k * 13); return t;}, menge = 10 - (f > 60 ? 1 : 0) - (f > 73 ? 1 : 0), klebt = interpolate(f, [22, 32], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}), probe = f < 999;
  const fl = (x: number, y: number, h: number, dreh: number, k: number, z = 1) => <div key={k} style={{position: 'absolute', left: x - h / 4, top: y - h, scale: String(z), width: h / 2, height: h, transform: `rotate(${dreh}deg)`, transformOrigin: '50% 90%', filter: 'drop-shadow(5px 7px 1px rgba(20,14,10,.42))'}}><Bild src="flasche-raster.png" style={{width: '100%', height: '100%'}} /></div>;
  // Im Raster-PNG steht die Flasche zwischen 19,8 % und 81 % der Bildhöhe
  const hoehe = 640, fuss = 0.19 * hoehe;
  const loecher = [{x: 942, y: 1296, g: 392 * 0.86 * 0.86}, {x: 858, y: 1484, g: 392}];
  const unten = riss(-30, 872, 1140, 1100, 90, 9, 14, 'o');
  return (
    <AbsoluteFill style={{background: '#d93a25', overflow: 'hidden'}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <filter id="sch" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="-7" stdDeviation="9" floodColor="#2a0d06" floodOpacity=".45" /></filter>
          <pattern id="pkt" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="11" cy="11" r="5" fill="#b52a18" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#pkt)" opacity={0.55} />
        <text x={46} y={360} fontFamily={DIN} fontSize={400} fill="#f7efdc" letterSpacing={-12}>10 €</text>
        <text x={590} y={204} fontFamily={DIN} fontSize={88} fill="#1b1a19">FRÜHER</text><text x={590} y={344} fontFamily={DIN} fontSize={126} fill="#1b1a19" letterSpacing={-3}>{frueher.menge} Flaschen</text>
      </svg>
      {[0, 1, 2, 3, 4].map((c) => fl(186 + c * 180, 720 + fuss - 34, hoehe * 0.86, (zufall(c + 2) - 0.5) * 7, c))}
      {[0, 1, 2, 3, 4].map((c) => fl(118 + c * 182, 850 + fuss, hoehe * 0.86, (zufall(c + 22) - 0.5) * 7, c + 5))}
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs><mask id="loch"><rect width={W} height={H} fill="#fff" />{loecher.map((l, i) => probe && raus(1 - i) <= 0 ? null : <path key={i} d={FLASCHE} transform={`translate(${l.x},${l.y}) rotate(${i ? 3 : -3}) scale(${l.g})`} fill="#000" />)}</mask></defs>
        <g filter="url(#sch)"><path d={unten} fill="#fffaf0" transform="translate(0,-9)" mask="url(#loch)" /></g>
        <path d={unten} fill="#f3ead6" mask="url(#loch)" />
        {loecher.map((l, i) => probe && raus(1 - i) <= 0 ? null : <g key={i} transform={`translate(${l.x},${l.y}) rotate(${i ? 3 : -3})`}><clipPath id={`cl${i}`}><path d={FLASCHE} transform={`scale(${l.g})`} /></clipPath><g clipPath={`url(#cl${i})`}><path d={FLASCHE} transform={`scale(${l.g})`} fill="none" stroke="#3a0d06" strokeOpacity={0.6} strokeWidth={34 / 392} style={{filter: 'blur(7px)'}} /></g></g>)}
        {probe && raus(0) <= 0 ? null : <path d={FLASCHE} transform={`translate(${loecher[1].x},${loecher[1].y}) rotate(3) scale(392)`} fill="none" stroke="#fffaf0" strokeWidth={9 / 392} strokeLinejoin="round" />}
        <text x={46} y={1016} fontFamily={DIN} fontSize={88} fill="#d93a25">HEUTE</text>
        <text x={252} y={1016} fontFamily={DIN} fontSize={88} fill="#1b1a19">für dieselben 10 €</text>
      </svg>
      {[0, 1, 2, 3].map((c) => fl(230 + c * 178, 1296 + fuss, hoehe * 0.86 * 0.86, (zufall(c + 41) - 0.5) * 6, c + 10))}
      {[0, 1, 2, 3].map((c) => fl(150 + c * 178, 1484 + fuss, hoehe, (zufall(c + 61) - 0.5) * 6, c + 15))}
      {probe && raus(0) < 1 ? fl(loecher[1].x + 8 - raus(0) * 120, 1484 + fuss + raus(0) * 1050, hoehe, 3 - raus(0) * 48, 30, 1 + Math.sin(Math.PI * Math.min(raus(0) * 2.4, 1)) * 0.07) : null}
      {probe && raus(1) < 1 ? fl(loecher[0].x + 6 + raus(1) * 90, 1296 + fuss + raus(1) * 1250, hoehe * 0.86 * 0.86, -3 + raus(1) * 40, 31, 1 + Math.sin(Math.PI * Math.min(raus(1) * 2.4, 1)) * 0.07) : null}
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <text x={46} y={1668} fontFamily={DIN} fontSize={168} fill="#1b1a19" letterSpacing={-3}>{menge} Flaschen</text>
        {probe ? null : <text x={640} y={1590} fontFamily={DIN} fontSize={64} fill="#d93a25">2 fehlen</text>}
      </svg>
      {probe ? <svg width={W} height={H} style={{position: 'absolute'}} fontFamily={DIN}>
        {[[frueher.preis, 0, '#1b1a19', 1], [heute.preis, -5, '#d93a25', klebt]].map(([p, d, c, t], i) => Number(t) > 0 ? <g key={i} transform={`translate(866,${1622}) rotate(${Number(d) - (1 - Number(t)) * 16}) scale(${0.8 + (1 - Number(t)) * 0.45})`} opacity={Math.min(1, Number(t) * 3)} style={{filter: `drop-shadow(${3 + (1 - Number(t)) * 26}px ${5 + (1 - Number(t)) * 34}px ${2 + (1 - Number(t)) * 12}px rgba(20,14,10,.42))`}}><path d={riss(-176, -72, 352, 144, 200 + i * 60, 3, 13)} fill="#fffaf0" /><rect x={-160} y={-57} width={320} height={114} fill={String(c)} /><text y={28} textAnchor="middle" fontSize={92} fill="#fffaf0">{euro(Number(p))}</text></g> : null)}
        <text x={730} y={1724} fontFamily={INTER} fontWeight={600} fontSize={25} fill="#4a4238">Beispielpreis je Flasche</text></svg>
        : <div style={{position: 'absolute', left: 640, top: 1612, width: 330, font: `600 25px/1.3 ${INTER}`, color: '#4a4238'}}>Beispiel: Preis je Flasche von {euro(frueher.preis)} auf {euro(heute.preis)}</div>}
      <Korn id="k2" staerke={0.5} />
    </AbsoluteFill>
  );
};

/* ───────── 3 Modellwelt ───────── */
export const Modell: React.FC<{src?: string}> = ({src = 'kasten.png'}) => (
  <AbsoluteFill style={{background: '#2f7f9f'}}>
    <Bild src={src} style={{width: W, height: H}} />
    <div style={{position: 'absolute', left: 60, top: 180, right: 60, display: 'flex', alignItems: 'baseline', gap: 28, color: '#fff', fontFamily: DIN}}><span style={{fontSize: 190, lineHeight: 0.9}}>10</span><span style={{fontSize: 74}}>Flaschen</span></div>
    <div style={{position: 'absolute', left: 60, top: 1530, right: 60, display: 'flex', alignItems: 'baseline', gap: 28, color: '#fff', fontFamily: DIN}}><span style={{fontSize: 190, lineHeight: 0.9}}>8</span><span style={{fontSize: 74}}>Flaschen</span><span style={{marginLeft: 'auto', font: `600 27px/1.35 ${INTER}`, textAlign: 'right'}}>Beispiel: Preis je Flasche<br />von {euro(frueher.preis)} auf {euro(heute.preis)}</span></div>
  </AbsoluteFill>
);

/* ───────── 4 Finanzdokumentation: zwei Kassenbons ───────── */
const Bon: React.FC<{x: number; y: number; dreh: number; menge: number; preis: number; titel: string; id: string}> = ({x, y, dreh, menge, preis, titel, id}) => {
  const zeile = 88, kopf = 232, fuss = 250, b = 468, h = kopf + menge * zeile + fuss;
  let zack = `M0 0`; for (let i = 0; i < b; i += 18) zack += `L${i + 9} 11L${i + 18} 0`; zack += `L${b} ${h}`; for (let i = b; i > 0; i -= 18) zack += `L${i - 9} ${h - 11}L${i - 18} ${h}`; zack += 'Z';
  const m = {fontFamily: 'Menlo, monospace', fill: '#26282c'};
  return (
    <g transform={`translate(${x},${y}) rotate(${dreh})`}>
      <path d={zack} fill="#0b1a20" opacity={0.5} transform="translate(26,30)" style={{filter: 'blur(20px)'}} /><path d={zack} fill="#0b1a20" opacity={0.45} transform="translate(5,7)" style={{filter: 'blur(4px)'}} />
      <defs><linearGradient id={id} x1="0" x2="1" y1="0" y2=".25"><stop offset="0" stopColor="#dfe0dc" /><stop offset=".08" stopColor="#fbfaf5" /><stop offset=".55" stopColor="#fffefa" /><stop offset=".9" stopColor="#eeede7" /><stop offset="1" stopColor="#d2d3cf" /></linearGradient></defs>
      <path d={zack} fill={`url(#${id})`} />
      {[0.34, 0.69].map((q) => <g key={q}><rect x={0} y={h * q} width={b} height={3} fill="#000" opacity={0.07} /><rect x={0} y={h * q + 3} width={b} height={16} fill="#fff" opacity={0.6} /></g>)}
      <text x={b / 2} y={94} textAnchor="middle" fontFamily={DIN} fontSize={72} fill="#26282c">{titel}</text>
      <text x={b / 2} y={134} textAnchor="middle" {...m} fontSize={21}>BEISPIELBON, NACHGESTELLT</text>
      <line x1={30} x2={b - 30} y1={168} y2={168} stroke="#26282c" strokeWidth={3} strokeDasharray="9 7" />
      {Array.from({length: menge}, (_, i) => <g key={i} opacity={0.86 + 0.14 * zufall(i + menge)}><text x={34} y={kopf + i * zeile} {...m} fontSize={35}>1 Milch</text><text x={b - 34} y={kopf + i * zeile} textAnchor="end" {...m} fontSize={35}>{euro(preis).replace(' €', '')}</text></g>)}
      <line x1={30} x2={b - 30} y1={kopf + menge * zeile - 40} y2={kopf + menge * zeile - 40} stroke="#26282c" strokeWidth={3} strokeDasharray="9 7" />
      <path d={`M22 ${kopf + menge * zeile + 8}Q${b / 2} ${kopf + menge * zeile - 6} ${b - 18} ${kopf + menge * zeile + 4}L${b - 24} ${kopf + menge * zeile + 74}Q${b / 2} ${kopf + menge * zeile + 62} 28 ${kopf + menge * zeile + 78}Z`} fill="#ffe03a" opacity={0.85} style={{mixBlendMode: 'multiply'}} />
      <text x={34} y={kopf + menge * zeile + 58} {...m} fontWeight={700} fontSize={42}>SUMME</text><text x={b - 34} y={kopf + menge * zeile + 58} textAnchor="end" {...m} fontWeight={700} fontSize={48}>{euro(menge * preis)}</text>
      <text x={34} y={kopf + menge * zeile + 128} {...m} fontSize={30}>Anzahl</text><text x={b - 34} y={kopf + menge * zeile + 128} textAnchor="end" {...m} fontWeight={700} fontSize={36}>{menge}</text>
    </g>
  );
};
export const Kassenbon: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(118deg,#7f98a0 0%,#5c7680 42%,#33474f 100%)'}}>
    <AbsoluteFill style={{background: 'linear-gradient(112deg, transparent 0 18%, rgba(255,244,214,.34) 18.6% 33%, transparent 33.6% 37%, rgba(255,244,214,.28) 37.6% 52%, transparent 52.6%)', filter: 'blur(9px)'}} />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <Bon id="b1" x={48} y={208} dreh={-1.6} menge={frueher.menge} preis={frueher.preis} titel="FRÜHER" />
      <Bon id="b2" x={556} y={186} dreh={1.5} menge={heute.menge} preis={heute.preis} titel="HEUTE" />
      <g transform="translate(560,1412) rotate(1.5)"><path d="M10 14Q200 34 452 10M22 34Q210 52 440 30" fill="none" stroke="#ffe03a" strokeWidth={7} strokeLinecap="round" /><text x={232} y={126} textAnchor="middle" fontFamily={DIN} fontSize={76} fill="#ffe03a">2 Flaschen weniger</text></g>
    </svg>
    <Korn id="k4" staerke={0.28} />
  </AbsoluteFill>
);

/* ───────── 5 Farbfeld: der Zehner wird geteilt ─────────
   t = 0: beide Säulen 10 Teile · t = 1: rechts nur noch 8 Teile. Höhe immer 10 €. */
export const Farbfeld: React.FC<{t?: number}> = ({t = 1}) => {
  const oben = 330, hoehe = 1290, preis = interpolate(t, [0, 1], [frueher.preis, heute.preis]);
  const teil = (hoehe / INFLATION.geld) * preis;                    // Höhe einer Flasche in €
  const l = hoehe / 10; const blau = ['#1c3f95', '#2450b8'], rot = ['#ff5b3a', '#ff7352'];
  const liegend = (x: number, y: number, g: number, farbe: string) => <path d={FLASCHE} transform={`translate(${x},${y}) rotate(90) scale(${g})`} fill={farbe} />;
  return (
    <AbsoluteFill style={{background: '#f4efe4'}}>
      <svg width={W} height={H}>
        <defs><clipPath id="sr"><rect x={540} y={oben} width={540} height={hoehe} /></clipPath></defs>
        <text x={44} y={230} fontFamily={DIN} fontSize={92} fill="#14234a">10 € in Flaschen Milch</text>
        {Array.from({length: 10}, (_, i) => { const y = oben + hoehe - (i + 1) * l; return <g key={i}><rect x={0} y={y} width={540} height={l + 0.5} fill={blau[i % 2]} />{liegend(44, y + l / 2, 316, '#f4efe4')}<text x={500} y={y + l / 2 + 30} textAnchor="end" fontFamily={DIN} fontSize={84} fill="#f4efe4">{i + 1}</text></g>; })}
        <g clipPath="url(#sr)">{Array.from({length: 10}, (_, i) => { const y = oben + hoehe - (i + 1) * teil; return <g key={i}><rect x={540} y={y} width={540} height={teil + 0.5} fill={rot[i % 2]} />{liegend(584, y + teil / 2, 316, '#f4efe4')}<text x={1040} y={y + teil / 2 + 30} textAnchor="end" fontFamily={DIN} fontSize={84} fill="#2b0d05">{i + 1}</text></g>; })}</g>
        <text x={44} y={oben - 26} fontFamily={DIN} fontSize={56} fill="#1c3f95">früher {euro(frueher.preis)}</text>
        <text x={584} y={oben - 26} fontFamily={DIN} fontSize={56} fill="#e03f1e">{t < 0.02 ? 'früher' : 'heute'} {euro(preis)}</text>
        <text x={44} y={1690} fontFamily={INTER} fontWeight={600} fontSize={27} fill="#14234a">Beispielwerte. Beide Säulen sind gleich hoch: genau 10 €.</text>
      </svg>
    </AbsoluteFill>
  );
};
export const sanft = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});

/* ───────── 6 Hybrid: echter Gegenstand als Messgerät ───────── */
export const Messbecher: React.FC = () => {
  const p = becher as unknown as Record<string, number[]>; const y = (i: number) => p['m' + i][1], xl = 262, dunkel = '#241505';
  return (
    <AbsoluteFill>
      <Bild src="becher.png" style={{width: W, height: H}} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <text x={56} y={250} fontFamily={DIN} fontSize={116} fill={dunkel}>So viel Milch kaufen 10 €</text>
        {Array.from({length: 11}, (_, i) => <g key={i}><line x1={xl - (i % 5 ? 0 : 0)} x2={xl + (i === 10 || i === 8 ? 0 : i % 5 ? 46 : 84)} y1={y(i)} y2={y(i)} stroke={dunkel} strokeWidth={5} />{i && i !== 8 && i !== 10 && i % 2 === 0 ? <text x={xl + 100} y={y(i) + 15} fontFamily={DIN} fontSize={46} fill={dunkel}>{i}</text> : null}</g>)}
        <line x1={xl} x2={xl} y1={y(0)} y2={y(10)} stroke={dunkel} strokeWidth={5} />
        <line x1={40} x2={770} y1={y(10)} y2={y(10)} stroke={dunkel} strokeWidth={5} strokeDasharray="16 12" /><line x1={40} x2={770} y1={y(8)} y2={y(8)} stroke="#c4240f" strokeWidth={8} />
        <g fontFamily={DIN}><text x={40} y={y(10) - 18} fontSize={58} fill={dunkel}>früher</text><text x={40} y={y(10) + 96} fontSize={118} fill={dunkel}>10</text><text x={40} y={y(8) + 62} fontSize={58} fill="#c4240f">heute</text><text x={40} y={y(8) + 176} fontSize={132} fill="#c4240f">8</text></g>
      </svg>
      <div style={{position: 'absolute', left: 56, top: 1652, width: 900, font: `600 27px ${INTER}`, color: dunkel}}>Skala in Flaschen. Beispiel: Preis je Flasche von {euro(frueher.preis)} auf {euro(heute.preis)}</div>
    </AbsoluteFill>
  );
};
