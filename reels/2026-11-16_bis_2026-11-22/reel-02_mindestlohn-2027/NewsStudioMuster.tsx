import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from '../../../src/brand/fonts';

// MUSTER „News-Studio“ (21.11.2026). Nach der Vorbild-Analyse (docs/VORBILD-ANALYSE-SHORTS-2026-11-21.md):
// hell, feste Nachrichten-Leiste oben, Daten-Karten wechseln alle 2–4 s, ein Wort im Takt, harte Kamera-Schnitte.
// Variante A ohne Figur (mit Laufband), Variante B mit eigener FinanzNeo-Reporter-Figur.
// Ton: erste 8 s des Mindestlohn-Voiceovers. Fakten: ./quellen.md.

const FPS = 30;
const AUDIO = staticFile('arsenal/audio/mindestlohn-2027.wav');
export const NEWS_MUSTER_FRAMES = Math.ceil(8.9 * FPS);

const GRUEN = '#16A34A';
const GRUEN_D = '#15803D';
const TINTE = '#111827';
const GRAU = '#8A93A0';

// Wörter (Whisper-Zeiten, Hörfehler „auch“ → „auf“ korrigiert, Zahlen zusammengefasst)
const WOERTER: {w: string; s: number; e: number; zahl?: boolean}[] = [
  {w: 'Ab', s: 0, e: 0.18}, {w: 'Januar', s: 0.18, e: 0.54}, {w: 'steigt', s: 0.54, e: 0.78}, {w: 'der', s: 0.78, e: 0.9},
  {w: 'Mindestlohn', s: 0.9, e: 1.6}, {w: 'auf', s: 1.76, e: 1.94}, {w: '14,60 €', s: 1.94, e: 2.94, zahl: true},
  {w: 'pro', s: 2.94, e: 3.06}, {w: 'Stunde', s: 3.06, e: 3.5}, {w: 'Heute', s: 3.76, e: 4.02}, {w: 'sind', s: 4.02, e: 4.3},
  {w: 'es', s: 4.3, e: 4.44}, {w: '13,90 €', s: 4.44, e: 5.6, zahl: true}, {w: 'also', s: 5.88, e: 6.08},
  {w: '70 Cent', s: 6.08, e: 6.78, zahl: true}, {w: 'mehr', s: 6.78, e: 7.2}, {w: 'rund', s: 7.36, e: 7.5},
  {w: '5 Prozent', s: 7.5, e: 8.6, zahl: true},
];

const T = {karte1: 0.12, zahl: 1.94, stunde: 3.06, karte2: 3.76, alt: 4.44, cent: 6.08, karte3: 7.36, proz: 7.5};

const zahl = (n: number) => n.toFixed(2).replace('.', ',');
const klemm = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const auf = (t: number, t0: number, d = 0.35) => interpolate(t, [t0, t0 + d], [0, 1], {...klemm, easing: Easing.out(Easing.cubic)});
const sprung = (f: number, t0: number) => spring({frame: f - Math.round(t0 * FPS), fps: FPS, config: {damping: 14, stiffness: 180, mass: 0.7}});

// ─── Hintergrund: hell, feines Netz, leichter grüner Schimmer ─────────────────────────────────────────────
const PUNKTE = Array.from({length: 46}, (_, i) => {
  const a = Math.sin(i * 12.9898) * 43758.5453;
  const b = Math.sin(i * 78.233) * 12543.123;
  return {x: (a - Math.floor(a)) * 1080, y: (b - Math.floor(b)) * 1920};
});
const Hintergrund: React.FC<{t: number}> = ({t}) => {
  const dx = Math.sin(t * 0.4) * 14, dy = Math.cos(t * 0.3) * 10;
  const linien: React.ReactNode[] = [];
  PUNKTE.forEach((p, i) => PUNKTE.forEach((q, j) => {
    if (j <= i) return;
    const d = Math.hypot(p.x - q.x, p.y - q.y);
    if (d < 260) linien.push(<line key={`${i}-${j}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="rgba(30,41,59,0.07)" strokeWidth={2} />);
  }));
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #F8F9FB 0%, #EDF1F4 100%)'}}>
      <div style={{position: 'absolute', left: 140, top: 380, width: 800, height: 700, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(22,163,74,0.10), rgba(22,163,74,0))'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', transform: `translate(${dx}px, ${dy}px)`}}>
        {linien}
        {PUNKTE.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={4} fill="rgba(30,41,59,0.10)" />)}
      </svg>
    </AbsoluteFill>
  );
};

// ─── Nachrichten-Leiste oben (fest, nicht in der Kamera) ─────────────────────────────────────────────────
const Leiste: React.FC = () => (
  <div style={{position: 'absolute', left: 72, top: 150, width: 936, height: 84, borderRadius: 22, background: 'rgba(255,255,255,0.92)',
    boxShadow: '0 8px 30px rgba(15,23,42,0.08)', display: 'flex', alignItems: 'center', padding: '0 28px', boxSizing: 'border-box', fontFamily: FONT.body}}>
    <div style={{width: 48, height: 48, borderRadius: 14, background: GRUEN, color: 'white', fontFamily: FONT.title, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 3}}>FN</div>
    <div style={{marginLeft: 16, fontWeight: 800, fontSize: 32, color: TINTE}}>finanz<span style={{color: GRUEN}}>neo</span></div>
    <div style={{flex: 1}} />
    <div style={{display: 'flex', alignItems: 'center', gap: 10, fontWeight: 800, fontSize: 28, color: TINTE, letterSpacing: 1.5}}>
      <span style={{width: 14, height: 14, borderRadius: 7, background: '#DC2626'}} /> NEWS
    </div>
    <div style={{marginLeft: 18, fontWeight: 600, fontSize: 28, color: GRAU}}>21.11.2026</div>
  </div>
);

// ─── Karten ───────────────────────────────────────────────────────────────────────────────────────────────
const Karte: React.FC<{h: number; children: React.ReactNode; rein: number; raus: number}> = ({h, children, rein, raus}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 936, height: h, borderRadius: 36, background: 'rgba(255,255,255,0.9)',
    border: '1px solid rgba(15,23,42,0.06)', boxShadow: '0 24px 70px rgba(15,23,42,0.13)', padding: '40px 48px', boxSizing: 'border-box',
    fontFamily: FONT.body, opacity: rein * (1 - raus),
    transform: `translateY(${(1 - rein) * 70 - raus * 60}px) scale(${0.95 + 0.05 * rein})`}}>
    {children}
  </div>
);

const Kopf: React.FC<{titel: string; unter: string; pille: string; pilleRot?: boolean}> = ({titel, unter, pille, pilleRot}) => (
  <div style={{display: 'flex', alignItems: 'flex-start'}}>
    <div style={{width: 64, height: 64, borderRadius: 18, background: 'rgba(22,163,74,0.12)', color: GRUEN_D, fontWeight: 900, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>€</div>
    <div style={{marginLeft: 20}}>
      <div style={{fontWeight: 800, fontSize: 44, color: TINTE, lineHeight: 1.1}}>{titel}</div>
      <div style={{fontWeight: 600, fontSize: 27, color: GRAU, marginTop: 6}}>{unter}</div>
    </div>
    <div style={{flex: 1}} />
    <div style={{padding: '8px 18px', borderRadius: 14, fontWeight: 800, fontSize: 28,
      background: pilleRot ? 'rgba(220,38,38,0.10)' : 'rgba(22,163,74,0.12)', color: pilleRot ? '#B91C1C' : GRUEN_D}}>{pille}</div>
  </div>
);

const Quelle: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', left: 48, bottom: 30, fontWeight: 600, fontSize: 21, color: '#A3ABB6'}}>{text}</div>
);

const Karten: React.FC<{t: number; f: number; h: number; k: number}> = ({t, f, h, k}) => {
  const k1rein = sprung(f, T.karte1), k1raus = auf(t, T.karte2 - 0.12, 0.2);
  const k2rein = sprung(f, T.karte2), k2raus = auf(t, T.karte3 - 0.12, 0.2);
  const k3rein = sprung(f, T.karte3);
  const zaehl = interpolate(t, [T.zahl, T.zahl + 0.55], [13.9, 14.6], {...klemm, easing: Easing.out(Easing.cubic)});
  const balkenAlt = auf(t, T.alt, 0.5), balkenNeu = auf(t, T.karte2 + 0.15, 0.5);
  const chip = sprung(f, T.cent);
  const proz = interpolate(t, [T.proz, T.proz + 0.45], [0, 5], {...klemm, easing: Easing.out(Easing.cubic)});
  const BREIT = 600;
  return (
    <>
      {t < T.karte2 + 0.1 && (
        <Karte h={h} rein={k1rein} raus={k1raus}>
          <Kopf titel="Mindestlohn" unter="gesetzlich · brutto pro Stunde" pille="ab 1.1.2027" />
          <div style={{marginTop: 40 * k, display: 'flex', alignItems: 'baseline', justifyContent: 'center'}}>
            <span style={{fontFamily: FONT.title, fontSize: 230 * k, lineHeight: 1, color: t < T.zahl ? '#D5DAE0' : GRUEN,
              transform: `scale(${1 + 0.06 * (1 - auf(t, T.zahl, 0.3))})`}}>{t < T.zahl ? '––,–– €' : `${zahl(zaehl)} €`}</span>
          </div>
          <div style={{textAlign: 'center', fontWeight: 700, fontSize: 38 * k, color: GRAU, opacity: auf(t, T.stunde, 0.25), marginTop: 6}}>pro Stunde</div>
          <Quelle text="Quelle: Fünfte Mindestlohnanpassungsverordnung" />
        </Karte>
      )}
      {t >= T.karte2 - 0.1 && t < T.karte3 + 0.1 && (
        <Karte h={h} rein={k2rein} raus={k2raus}>
          <Kopf titel="Vorher · Nachher" unter="Mindestlohn pro Stunde" pille="+0,70 €" />
          {[{j: '2026', w: 13.9, a: balkenAlt, farbe: '#C4CBD4', txt: '#64748B'}, {j: 'ab 2027', w: 14.6, a: balkenNeu, farbe: GRUEN, txt: GRUEN_D}].map((r, i) => (
            <div key={r.j} style={{marginTop: (i === 0 ? 56 : 34) * k, display: 'flex', alignItems: 'center'}}>
              <div style={{width: 180, fontWeight: 800, fontSize: 32 * k, color: TINTE, whiteSpace: 'nowrap'}}>{r.j}</div>
              <div style={{position: 'relative', width: BREIT, height: 74 * k}}>
                <div style={{position: 'absolute', left: 0, top: 0, height: '100%', width: (r.w / 14.6) * BREIT * 0.78 * r.a, borderRadius: 16, background: r.farbe}} />
                <div style={{position: 'absolute', left: (r.w / 14.6) * BREIT * 0.78 * r.a + 18, top: 0, height: '100%', display: 'flex', alignItems: 'center',
                  fontFamily: FONT.title, fontSize: 64 * k, color: r.txt, opacity: r.a, whiteSpace: 'nowrap'}}>{zahl(r.w)} €</div>
              </div>
            </div>
          ))}
          <div style={{position: 'absolute', left: 48, right: 48, bottom: 70, display: 'flex', justifyContent: 'center'}}>
            <div style={{padding: '12px 30px', borderRadius: 20, background: GRUEN, color: 'white', fontFamily: FONT.title, fontSize: 70 * k,
              opacity: chip, transform: `scale(${0.6 + 0.4 * chip})`}}>+0,70 € pro Stunde</div>
          </div>
          <Quelle text="Quelle: MiLoV5 · eigene Rechnung" />
        </Karte>
      )}
      {t >= T.karte3 - 0.1 && (
        <Karte h={h} rein={k3rein} raus={0}>
          <Kopf titel="Erhöhung" unter="zum 1. Januar 2027" pille="▲ Plus" />
          <div style={{marginTop: 34 * k, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24}}>
            <svg width={120 * k} height={150 * k} viewBox="0 0 120 150" style={{opacity: auf(t, T.proz, 0.3)}}>
              <path d="M60 10 L110 75 L78 75 L78 140 L42 140 L42 75 L10 75 Z" fill={GRUEN} />
            </svg>
            <span style={{fontFamily: FONT.title, fontSize: 250 * k, lineHeight: 1, color: GRUEN}}>+{Math.round(proz)} %</span>
          </div>
          <div style={{textAlign: 'center', fontWeight: 700, fontSize: 40 * k, color: TINTE, marginTop: 10}}>13,90 € → 14,60 €</div>
          <Quelle text="eigene Rechnung: 0,70 € ÷ 13,90 € = 5,04 %" />
        </Karte>
      )}
    </>
  );
};

// ─── Ein Wort im Takt ─────────────────────────────────────────────────────────────────────────────────────
const Wort: React.FC<{t: number; f: number; groesse: number}> = ({t, f, groesse}) => {
  const i = WOERTER.findIndex((w, n) => t >= w.s && t < (WOERTER[n + 1] && WOERTER[n + 1].s - w.e < 0.45 ? WOERTER[n + 1].s : w.e + 0.15));
  if (i < 0) return null;
  const w = WOERTER[i];
  const pop = sprung(f, w.s);
  return (
    <div style={{display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT.body, fontWeight: 900, fontSize: groesse, color: w.zahl ? GRUEN_D : TINTE, background: '#FFE36E',
        padding: '4px 18px', borderRadius: 12, transform: `scale(${0.75 + 0.25 * pop}) rotate(${(i % 2 ? 1 : -1) * 1.5}deg)`,
        boxShadow: '0 6px 18px rgba(15,23,42,0.12)'}}>{w.w}</div>
    </div>
  );
};

// ─── Laufband (nur Variante A) ────────────────────────────────────────────────────────────────────────────
const Laufband: React.FC<{t: number}> = ({t}) => {
  const text = 'MINDESTLOHN 14,60 € ▲ +0,70 €   ·   AB 1. JANUAR 2027   ·   MINIJOB-GRENZE 633 € ▲ +30 €   ·   ';
  return (
    <div style={{position: 'absolute', left: 0, top: 1400, width: 1080, height: 74, background: TINTE, overflow: 'hidden', display: 'flex', alignItems: 'center'}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 74, width: 170, background: GRUEN, zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: FONT.title, fontSize: 46, color: 'white'}}>EILMELDUNG</div>
      <div style={{whiteSpace: 'nowrap', fontFamily: FONT.title, fontSize: 46, color: 'white', letterSpacing: 1, transform: `translateX(${200 - t * 150}px)`}}>
        {text}{text}{text}
      </div>
    </div>
  );
};

// ─── FinanzNeo-Reporter (Variante B) ──────────────────────────────────────────────────────────────────────
type Pose = {ell: [number, number]; hand: [number, number]; mimik: 'neutral' | 'staunen' | 'denken' | 'freude'; kopf: number; daumen?: boolean};
const POSEN: Record<string, Pose> = {
  zeigen: {ell: [470, 520], hand: [560, 410], mimik: 'neutral', kopf: 0},
  hoch: {ell: [480, 300], hand: [540, 150], mimik: 'neutral', kopf: -5},
  jubel: {ell: [490, 290], hand: [450, 140], mimik: 'freude', kopf: 4},
  denken: {ell: [460, 540], hand: [352, 336], mimik: 'denken', kopf: 6},
  staunen: {ell: [480, 320], hand: [530, 180], mimik: 'staunen', kopf: -3},
  daumen: {ell: [480, 470], hand: [500, 330], mimik: 'freude', kopf: -4, daumen: true},
};
const POSEN_ZEIT: [number, keyof typeof POSEN][] = [
  [0, 'zeigen'], [0.9, 'hoch'], [1.94, 'jubel'], [3.06, 'zeigen'], [3.76, 'denken'], [4.44, 'staunen'], [5.88, 'hoch'], [6.78, 'zeigen'], [7.5, 'daumen'],
];

const Reporter: React.FC<{t: number; f: number}> = ({t, f}) => {
  let n = 0;
  POSEN_ZEIT.forEach(([s], i) => { if (t >= s) n = i; });
  const [s0, name] = POSEN_ZEIT[n];
  const vor = POSEN[POSEN_ZEIT[Math.max(0, n - 1)][1]], jetzt = POSEN[name];
  const m = n === 0 ? 1 : auf(t, s0, 0.18);
  const mix = (a: number, b: number) => a + (b - a) * m;
  const ell: [number, number] = [mix(vor.ell[0], jetzt.ell[0]), mix(vor.ell[1], jetzt.ell[1])];
  const hand: [number, number] = [mix(vor.hand[0], jetzt.hand[0]), mix(vor.hand[1], jetzt.hand[1])];
  const kopf = mix(vor.kopf, jetzt.kopf);
  const pop = 1 + 0.035 * (1 - auf(t, s0, 0.25));
  const wippen = Math.sin(t * 5) * 4;
  const spricht = WOERTER.some((w) => t >= w.s && t < w.e);
  const mund = spricht ? 10 + 12 * Math.abs(Math.sin(f * 0.9)) : 0;
  const blinzeln = (f % 78) < 3 ? 0.1 : 1;
  const mimik = jetzt.mimik;
  const L = 10;
  const brauenY = mimik === 'staunen' ? -16 : mimik === 'freude' ? -8 : 0;
  return (
    <svg width={600} height={980} viewBox="0 0 600 980" style={{position: 'absolute', left: 240, top: 930, overflow: 'visible',
      transform: `translateY(${wippen}px) scale(${pop})`, transformOrigin: '300px 600px'}}>
      {/* Anzug */}
      <path d="M205 380 Q300 340 395 380 L445 980 L155 980 Z" fill="#1F2A37" stroke="#111" strokeWidth={L} strokeLinejoin="round" />
      <path d="M262 362 L300 470 L338 362 Z" fill="white" stroke="#111" strokeWidth={6} strokeLinejoin="round" />
      <path d="M300 395 L318 420 L306 560 L300 575 L294 560 L282 420 Z" fill={GRUEN} stroke="#111" strokeWidth={5} strokeLinejoin="round" />
      <rect x={338} y={500} width={92} height={40} rx={8} fill="white" stroke="#111" strokeWidth={4} transform="rotate(-6 384 520)" />
      <text x={384} y={528} textAnchor="middle" fontFamily={FONT.title} fontSize={24} fill={TINTE} transform="rotate(-6 384 520)">FINANZNEO</text>
      {/* Mikro-Arm (fest) */}
      <polyline points="212,400 150,560 232,430" fill="none" stroke="#1F2A37" strokeWidth={40} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="212,400 150,560 232,430" fill="none" stroke="#111" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={0.0} />
      <g transform="rotate(-18 238 380)">
        <rect x={226} y={330} width={26} height={90} rx={10} fill="#2B2B2B" stroke="#111" strokeWidth={4} />
        <circle cx={239} cy={322} r={24} fill="#3A3A3A" stroke="#111" strokeWidth={5} />
      </g>
      <circle cx={232} cy={430} r={24} fill="white" stroke="#111" strokeWidth={6} />
      {/* Geste-Arm */}
      <polyline points={`388,400 ${ell[0]},${ell[1]} ${hand[0]},${hand[1]}`} fill="none" stroke="#1F2A37" strokeWidth={40} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={hand[0]} cy={hand[1]} r={25} fill="white" stroke="#111" strokeWidth={6} />
      {jetzt.daumen && m > 0.6 && <rect x={hand[0] - 8} y={hand[1] - 52} width={18} height={36} rx={9} fill="white" stroke="#111" strokeWidth={5} />}
      {/* Kopf */}
      <g transform={`rotate(${kopf} 300 200)`}>
        <circle cx={300} cy={200} r={126} fill="white" stroke="#111" strokeWidth={L} />
        <path d="M190 150 Q215 70 300 66 Q395 70 412 160 Q370 112 300 116 Q236 112 190 150 Z" fill="#2B2118" stroke="#111" strokeWidth={6} strokeLinejoin="round" />
        <ellipse cx={258} cy={200} rx={13} ry={15 * blinzeln} fill="#111" />
        <ellipse cx={342} cy={200} rx={13} ry={15 * blinzeln} fill="#111" />
        <path d={mimik === 'denken' ? 'M236 172 L280 168' : `M236 ${168 + brauenY} Q258 ${158 + brauenY} 280 ${168 + brauenY}`} stroke="#111" strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d={mimik === 'denken' ? 'M320 160 Q342 146 364 158' : `M320 ${168 + brauenY} Q342 ${158 + brauenY} 364 ${168 + brauenY}`} stroke="#111" strokeWidth={7} fill="none" strokeLinecap="round" />
        {mund > 0 || mimik === 'staunen'
          ? <ellipse cx={300} cy={262} rx={mimik === 'freude' ? 34 : 24} ry={Math.max(mund, mimik === 'staunen' ? 18 : 0)} fill="#3B1D1D" stroke="#111" strokeWidth={5} />
          : <path d={mimik === 'freude' ? 'M262 252 Q300 292 338 252' : 'M274 260 Q300 276 326 260'} stroke="#111" strokeWidth={7} fill="none" strokeLinecap="round" />}
      </g>
    </svg>
  );
};

// ─── Kamera: harte Schnitte auf den Wort-Takt ─────────────────────────────────────────────────────────────
type Shot = {s: number; z: number; ox: number; oy: number};
const SHOTS_A: Shot[] = [
  {s: 0, z: 1.0, ox: 50, oy: 40}, {s: 1.94, z: 1.14, ox: 50, oy: 36}, {s: 3.06, z: 1.04, ox: 50, oy: 40},
  {s: 3.76, z: 1.0, ox: 50, oy: 40}, {s: 4.44, z: 1.16, ox: 30, oy: 34}, {s: 5.88, z: 1.08, ox: 50, oy: 44},
  {s: 6.78, z: 1.18, ox: 50, oy: 50}, {s: 7.36, z: 1.0, ox: 50, oy: 40}, {s: 7.9, z: 1.12, ox: 50, oy: 36},
];
const SHOTS_B: Shot[] = [
  {s: 0, z: 1.45, ox: 50, oy: 62}, {s: 0.9, z: 1.0, ox: 50, oy: 40}, {s: 1.94, z: 1.08, ox: 50, oy: 30},
  {s: 3.06, z: 1.45, ox: 50, oy: 62}, {s: 3.76, z: 1.0, ox: 50, oy: 40}, {s: 5.4, z: 1.45, ox: 50, oy: 62},
  {s: 5.88, z: 1.0, ox: 50, oy: 40}, {s: 7.06, z: 1.5, ox: 50, oy: 62}, {s: 7.36, z: 1.0, ox: 50, oy: 40},
];
const aktShot = (t: number, shots: Shot[]) => {
  let sh = shots[0];
  shots.forEach((x) => { if (t >= x.s) sh = x; });
  return sh;
};
const kamera = (t: number, shots: Shot[]) => {
  const sh = aktShot(t, shots);
  const drift = 1 + 0.025 * Math.min(1, (t - sh.s) / 1.5);
  return {transform: `scale(${sh.z * drift})`, transformOrigin: `${sh.ox}% ${sh.oy}%`};
};

const NewsStudio: React.FC<{figur: boolean}> = ({figur}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const ende = interpolate(t, [8.45, 8.9], [0, 1], klemm);
  return (
    <AbsoluteFill style={{background: '#F3F5F8'}}>
      <Audio src={AUDIO} endAt={Math.round(8.4 * FPS)} />
      <Hintergrund t={t} />
      <AbsoluteFill style={kamera(t, figur ? SHOTS_B : SHOTS_A)}>
        {figur ? (
          <>
            <div style={{position: 'absolute', left: 72, top: 280, width: 936, height: 600, opacity: aktShot(t, SHOTS_B).z > 1.3 ? 0 : 1}}><Karten t={t} f={f} h={600} k={1} /></div>
            <Reporter t={t} f={f} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 905}}><Wort t={t} f={f} groesse={50} /></div>
          </>
        ) : (
          <>
            <div style={{position: 'absolute', left: 72, top: 300, width: 936, height: 740}}><Karten t={t} f={f} h={740} k={1.18} /></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 1110}}><Wort t={t} f={f} groesse={72} /></div>
          </>
        )}
      </AbsoluteFill>
      {!figur && <Laufband t={t} />}
      <Leiste />
      <AbsoluteFill style={{background: '#F3F5F8', opacity: ende}} />
    </AbsoluteFill>
  );
};

export const NewsStudioOhneFigur: React.FC = () => <NewsStudio figur={false} />;
export const NewsStudioMitFigur: React.FC = () => <NewsStudio figur />;
