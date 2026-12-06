import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, random, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from '../../../../src/brand/fonts';
import Z from './timing.json';

// MUSTER „Mix“ (24.11.2026). Bildwelt: dunkles Grün, Neon-Linie, plastische Motive. Bewegung: eine Bühne, jede Sekunde
// etwas Neues, Zahlen zählen im Moment des Wortes. Mischung: Bild → Schaubild → echter Beleg → Zahl.
// Eigene Idee: EINE Neon-Linie läuft durchs ganze Video und verwandelt sich (Nulllinie → Sprung → Geldweg → Kurs → Nulllinie).
// Fakten: ./quellen.md

export const FPS = 30;
const P = 'reels/muster-mix/';
const img = (n: string) => staticFile(`${P}${n}`);
const snd = (n: string) => staticFile(`kanal/klang/${n}.wav`);

const NACHT = '#040807';
const NEON = '#2CF08F';
const NEON_T = '#0E7A4B';
const ROT = '#FF4D5E';
const WEISS = '#F4FFF9';

type Wort = {w: string; s: number; e: number; zeile: number};
const WORTE = Z.worte as Wort[];
const ZEILEN = Z.zeilen as {s: number; e: number}[];
const ENDE = ZEILEN[ZEILEN.length - 1].e;
export const MUSTER_MIX_FRAMES = Math.ceil((ENDE + 1.6) * FPS);

const norm = (x: string) => x.toLowerCase().replace(/[^a-zäöüß0-9]/g, '');
const t = (zeile: number, beginn?: string): number => {
  if (!beginn) return ZEILEN[zeile].s;
  const w = WORTE.find((x) => x.zeile === zeile && norm(x.w).startsWith(beginn));
  if (!w) throw new Error(`Wort „${beginn}“ in Zeile ${zeile} fehlt`);
  return w.s;
};

const klemm = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const EXPO = Easing.bezier(0.16, 1, 0.3, 1);
const SANFT = Easing.bezier(0.65, 0, 0.35, 1);
const rein = (s: number, t0: number, d = 0.45) => interpolate(s, [t0, t0 + d], [0, 1], {...klemm, easing: EXPO});
const lauf = (s: number, t0: number, t1: number, a: number, b: number, easing = SANFT) => interpolate(s, [t0, t1], [a, b], {...klemm, easing});
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const euro = (n: number) => Math.round(n).toLocaleString('de-DE');

// ─── Schlüsselmomente ─────────────────────────────────────────────────────────────────────────────────────
const M = {
  null0: t(0, 'null'),
  bank: t(1) - 0.12,
  zwei: t(1, 'zweieinhalb'),
  frage: t(2) - 0.1,
  stapel: t(3) - 0.1,
  zehn: t(3, 'zehntausend'),
  fahrt: t(4) - 0.05,
  nacht: t(4, 'nacht'),
  ezb: t(4, 'zentralbank'),
  beleg: t(5) - 0.1,
  zinsen: t(5, 'zinsen'),
  tresor: t(6) - 0.1,
  zwei50: t(6, 'zweihundert'),
  du: t(7) - 0.08,
  null1: t(7, 'null'),
};
const SCHNITTE: {s: number; art: 'links' | 'zoom' | 'hart'}[] = [
  {s: M.bank, art: 'links'}, {s: M.frage, art: 'zoom'}, {s: M.stapel, art: 'links'}, {s: M.tresor, art: 'zoom'}, {s: M.du, art: 'hart'},
];
const TREFFER = [M.null0, M.zwei, M.zehn + 0.75, M.zinsen, M.zwei50 + 0.7, M.null1];

// ─── Kamera: Grundschub, Wackler bei Treffern ─────────────────────────────────────────────────────────────
const wackler = (s: number) => {
  let x = 0, y = 0, z = 0;
  for (const h of TREFFER) {
    const d = s - h;
    if (d < 0 || d > 0.4) continue;
    const a = Math.exp(-d * 11);
    x += Math.sin(d * 70) * 13 * a;
    y += Math.cos(d * 58) * 10 * a;
    z += 0.035 * a;
  }
  return {x, y, z};
};

// ─── Grundfläche ──────────────────────────────────────────────────────────────────────────────────────────
const Grund: React.FC<{s: number; rot: number}> = ({s, rot}) => (
  <AbsoluteFill style={{background: NACHT, overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: -120, opacity: 0.5, translate: `${-(s * 9) % 90}px ${-(s * 14) % 90}px`,
      backgroundImage: 'linear-gradient(rgba(44,240,143,0.07) 2px, transparent 2px), linear-gradient(90deg, rgba(44,240,143,0.07) 2px, transparent 2px)', backgroundSize: '90px 90px'}} />
    <div style={{position: 'absolute', left: -200, right: -200, bottom: -420, height: 1100, opacity: 0.9 - rot * 0.7,
      background: `radial-gradient(ellipse at 50% 60%, rgba(20,160,92,${0.34 + 0.06 * Math.sin(s * 1.7)}), transparent 68%)`}} />
    {rot > 0 && <div style={{position: 'absolute', left: -200, right: -200, bottom: -420, height: 1100, opacity: rot, background: 'radial-gradient(ellipse at 50% 60%, rgba(255,60,80,0.26), transparent 68%)'}} />}
  </AbsoluteFill>
);

const Staub: React.FC<{s: number; farbe?: string; n?: number}> = ({s, farbe = NEON, n = 34}) => (
  <AbsoluteFill style={{mixBlendMode: 'screen'}}>
    {new Array(n).fill(0).map((_, i) => {
      const v = 18 + random(`v${i}`) * 60, g = 2 + random(`g${i}`) * 6;
      const x = random(`x${i}`) * 1080 + Math.sin(s * (0.4 + random(`w${i}`)) + i) * 36;
      const y = (((random(`y${i}`) * 2000 - s * v) % 2000) + 2000) % 2000 - 40;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: g, height: g, borderRadius: g, background: farbe,
        opacity: (0.15 + 0.45 * random(`o${i}`)) * (0.6 + 0.4 * Math.sin(s * 2.2 + i)), filter: `blur(${g > 6 ? 3 : 0.6}px)`}} />;
    })}
  </AbsoluteFill>
);

// Bild läuft an den Rändern ins Dunkel aus, darüber wandert ein Licht
const Motiv: React.FC<{src: string; s: number; ab: number; bis: number; z0?: number; z1?: number; dx?: number; dy?: number; hell?: number; video?: boolean; filter?: string; rand?: string; von?: number; tempo?: number}> = ({src, s, ab, bis, z0 = 1.06, z1 = 1.22, dx = 0, dy = 0, hell = 1, video, filter = '', rand, von = 0, tempo = 1}) => {
  const k = interpolate(s, [ab, bis], [0, 1], klemm);
  const auf = rein(s, ab, 0.6);
  const maske = rand ?? 'radial-gradient(ellipse 78% 52% at 50% 50%, #000 52%, transparent 100%)';
  const stil: React.CSSProperties = {width: 1080, height: 1920, objectFit: 'cover'};
  return (
    <AbsoluteFill style={{WebkitMaskImage: maske, maskImage: maske, filter: `brightness(${hell * mix(0.35, 1, auf)}) contrast(1.06) ${filter}`}}>
      <AbsoluteFill style={{scale: String(mix(z0, z1, k) + (1 - auf) * 0.16), translate: `${dx * (k - 0.5)}px ${dy * (k - 0.5)}px`, rotate: `${(k - 0.5) * 1.4}deg`}}>
        {video ? <OffthreadVideo muted trimBefore={von} playbackRate={tempo} src={img(src)} style={stil} /> : <Img src={img(src)} style={stil} />}
      </AbsoluteFill>
      <AbsoluteFill style={{mixBlendMode: 'screen', opacity: 0.55, background: `linear-gradient(105deg, transparent ${k * 130 - 35}%, rgba(120,255,190,0.28) ${k * 130 - 20}%, transparent ${k * 130 - 4}%)`}} />
    </AbsoluteFill>
  );
};

// ─── DIE LINIE ────────────────────────────────────────────────────────────────────────────────────────────
const N = 220;
type Form = (x: number, s: number) => number;
const flach: Form = (x, s) => 1268 + Math.sin(x * 40 + s * 5) * 1.4;
const stufe = (x: number, a: number, b: number) => { const q = Math.min(1, Math.max(0, (x - a) / (b - a))); return q * q * (3 - 2 * q); };
const sprung: Form = (x, s) => mix(1268, 800, stufe(x, 0.3, 0.72)) + Math.sin(x * 30 + s * 5) * 1.5;
const kluft: Form = (x) => (x < 0.485 ? 1230 : x > 0.515 ? 760 : mix(1230, 760, (x - 0.485) / 0.03));
const tisch: Form = (x, s) => 1330 + Math.sin(x * 18 + s * 3) * 3;
const ertrag: Form = (x) => mix(1300, 760, Math.max(0, (x - 0.06) / 0.94));
const puls = (x: number, mitte: number) => {
  const d = (x - mitte) * 26;
  return Math.abs(d) > 3 ? 0 : -Math.sin(d * 1.05) * Math.exp(-d * d * 0.55) * 330;
};
const nullLinie: Form = (x, s) => 1296 + puls(x, 0.3 + Math.max(0, s - M.du) * 0.5) * interpolate(s, [M.null1 - 0.25, M.null1], [1, 0], klemm);
const FORMEN: {ab: number; f: Form}[] = [
  {ab: 0, f: flach}, {ab: M.bank + 0.1, f: sprung}, {ab: M.frage, f: kluft}, {ab: M.stapel, f: tisch}, {ab: M.tresor + 0.1, f: ertrag}, {ab: M.du, f: nullLinie},
];
const Linie: React.FC<{s: number}> = ({s}) => {
  let i = 0;
  while (i + 1 < FORMEN.length && s >= FORMEN[i + 1].ab) i++;
  const k = i === 0 ? 1 : rein(s, FORMEN[i].ab, 0.5);
  const y = (x: number) => (i === 0 ? FORMEN[0].f(x, s) : mix(FORMEN[i - 1].f(x, s), FORMEN[i].f(x, s), k));
  let zeig = 1;
  if (i === 0) zeig = lauf(s, 0.05, M.null0 + 0.2, 0, 1);
  if (i === 1) zeig = Math.max(0.28, lauf(s, M.bank + 0.15, M.zwei + 0.35, 0.28, 1, EXPO));
  if (i === 4) zeig = lauf(s, M.tresor + 0.25, M.zwei50 + 0.9, 0.06, 1);
  const weg = s > M.fahrt && s < M.tresor ? 1 - rein(s, M.fahrt, 0.25) : s >= M.tresor ? rein(s, M.tresor, 0.3) : 1;
  const rot = i === 5 ? rein(s, M.du, 0.25) : 0;
  const farbe = i === 0 ? '#C9D6D0' : rot > 0.5 ? ROT : NEON;
  const punkte: string[] = [];
  const bis = Math.floor(N * zeig);
  for (let j = 0; j <= bis; j++) punkte.push(`${(j / N) * 1120 - 20},${y(j / N).toFixed(1)}`);
  const kx = (bis / N) * 1120 - 20, ky = y(bis / N);
  const d = 'M' + punkte.join('L');
  const lauflicht = (s * 0.55) % 1;
  return (
    <AbsoluteFill style={{opacity: weg}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <defs><linearGradient id="fl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={farbe} stopOpacity={0.28} /><stop offset="1" stopColor={farbe} stopOpacity={0} /></linearGradient></defs>
        {(i === 1 || i === 4) && <path d={`${d}L${kx},1500L-20,1500Z`} fill="url(#fl)" />}
        <path d={d} fill="none" stroke={farbe} strokeWidth={34} opacity={0.18} style={{filter: 'blur(16px)'}} strokeLinejoin="round" />
        <path d={d} fill="none" stroke={farbe} strokeWidth={14} opacity={0.45} style={{filter: 'blur(5px)'}} strokeLinejoin="round" />
        <path d={d} fill="none" stroke={farbe} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
        <path d={d} fill="none" stroke="white" strokeWidth={2.4} opacity={0.75} strokeLinejoin="round" />
        {zeig < 1 || i === 4 || i === 1 ? <g><circle cx={kx} cy={ky} r={30 + 8 * Math.sin(s * 14)} fill={farbe} opacity={0.22} /><circle cx={kx} cy={ky} r={13} fill="white" /></g>
          : <circle cx={lauflicht * 1120 - 20} cy={y(lauflicht)} r={8} fill="white" opacity={0.95} />}
      </svg>
    </AbsoluteFill>
  );
};

// ─── Riesenzahl ───────────────────────────────────────────────────────────────────────────────────────────
const Zahl: React.FC<{s: number; ab: number; bis?: number; text: string; farbe?: string; top: number; groesse?: number; links?: number; breite?: number; unter?: string; unterAb?: number}> = ({s, ab, bis = 99, text, farbe = WEISS, top, groesse = 300, links = 0, breite = 1080, unter, unterAb}) => {
  if (s < ab || s > bis) return null;
  const k = rein(s, ab, 0.32);
  const raus = interpolate(s, [bis - 0.14, bis], [0, 1], klemm);
  return (
    <div style={{position: 'absolute', left: links, width: breite, top, textAlign: 'center', fontFamily: FONT.body, opacity: k * (1 - raus), scale: String(mix(1.55, 1, k) + raus * 0.2), filter: `blur(${(1 - k) * 16 + raus * 10}px)`}}>
      <div style={{fontWeight: 900, fontSize: groesse, lineHeight: 0.95, letterSpacing: '-0.055em', color: farbe, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap',
        textShadow: `0 0 60px ${farbe === WEISS ? 'rgba(255,255,255,0.35)' : farbe + '99'}, 0 16px 50px rgba(0,0,0,0.85)`}}>{text}</div>
      {unter && <div style={{marginTop: 18, fontWeight: 700, fontSize: 40, color: 'rgba(244,255,249,0.82)', textShadow: '0 4px 24px rgba(0,0,0,0.9)', opacity: rein(s, unterAb ?? ab + 0.2, 0.4)}}>{unter}</div>}
    </div>
  );
};

// ─── Szenen ───────────────────────────────────────────────────────────────────────────────────────────────
const Szene0: React.FC<{s: number}> = ({s}) => (
  <AbsoluteFill>
    <Motiv src="geldboerse.jpg" s={s} ab={-0.6} bis={M.bank + 0.2} z0={1.0} z1={1.24} dy={-60} />
    <Zahl s={s} ab={M.null0} text="0 %" top={470} groesse={340} />
  </AbsoluteFill>
);

const Szene1: React.FC<{s: number}> = ({s}) => {
  const n = lauf(s, M.zwei - 0.05, M.zwei + 0.55, 0, 2.5, EXPO);
  return (
    <AbsoluteFill>
      <Motiv src="bank.jpg" s={s} ab={M.bank} bis={M.frage + 0.2} z0={1.28} z1={1.04} dy={50} />
      <Zahl s={s} ab={M.zwei - 0.05} text={`${n.toFixed(1).replace('.', ',')} %`} farbe={NEON} top={430} groesse={300} />
    </AbsoluteFill>
  );
};

const Szene2: React.FC<{s: number}> = ({s}) => {
  const k = rein(s, M.frage, 0.5);
  const atem = (s - M.frage) * 0.05;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{clipPath: 'polygon(0 0, 54% 0, 46% 100%, 0 100%)', translate: `${(1 - k) * -300}px 0`}}>
        <AbsoluteFill style={{scale: String(1.0 + atem), translate: '-250px 40px', filter: 'saturate(0.25) brightness(0.75)'}}><Img src={img('geldboerse.jpg')} style={{width: 1080, height: 1920, objectFit: 'cover'}} /></AbsoluteFill>
      </AbsoluteFill>
      <AbsoluteFill style={{clipPath: 'polygon(54% 0, 100% 0, 100% 100%, 46% 100%)', translate: `${(1 - k) * 300}px 0`}}>
        <AbsoluteFill style={{scale: String(1.05 + atem), translate: '270px 0'}}><Img src={img('bank.jpg')} style={{width: 1080, height: 1920, objectFit: 'cover'}} /></AbsoluteFill>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(4,8,7,0.95) 0%, transparent 24%, transparent 66%, rgba(4,8,7,1) 88%)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', opacity: k}}><line x1={569} y1={400} x2={mix(569, 524, k)} y2={mix(400, 1370, k)} stroke={WEISS} strokeWidth={5} style={{filter: `drop-shadow(0 0 18px ${NEON})`}} /></svg>
      <Zahl s={s} ab={M.frage + 0.12} text="0 %" farbe={ROT} top={965} groesse={180} links={-10} breite={540} unter="du" />
      <Zahl s={s} ab={M.frage + 0.28} text="2,5 %" farbe={NEON} top={470} groesse={180} links={540} breite={540} unter="deine Bank" />
    </AbsoluteFill>
  );
};

// Eine Welt übereinander: Geldstapel unten → Bank → Zentralbank oben. Die Kamera fährt dem Geld hinterher.
const WEG = (p: number) => ({x: 540 + Math.sin(p * Math.PI * 2.2) * 215 * Math.sin(p * Math.PI), y: mix(4080, 960, p)});
const Welt: React.FC<{s: number}> = ({s}) => {
  const p = lauf(s, M.fahrt, M.ezb + 0.35, 0, 1);
  const kam = mix(3120, 0, p);
  const n = lauf(s, M.zehn, M.zehn + 0.55, 0, 10000, EXPO);
  const tempo = Math.abs(lauf(s + 0.04, M.fahrt, M.ezb + 0.35, 0, 1) - lauf(s - 0.04, M.fahrt, M.ezb + 0.35, 0, 1));
  const q = WEG(p);
  const schritte = 140;
  const pfad = (a: number, b: number) => 'M' + new Array(schritte + 1).fill(0).map((_, i) => { const w = WEG(mix(a, b, i / schritte)); return `${w.x.toFixed(1)},${w.y.toFixed(1)}`; }).join('L');
  const nacht = lauf(s, M.nacht - 0.3, M.nacht + 0.5, 0, 1);
  const bel = rein(s, M.beleg, 0.6);
  const uhr = lauf(s, M.nacht - 0.15, M.ezb + 0.1, 22, 30);
  const std = Math.floor(uhr) % 24, min = Math.floor((uhr % 1) * 60);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: -kam, width: 1080, height: 6000, filter: `blur(${Math.min(7, tempo * 34)}px)`}}>
        <div style={{position: 'absolute', top: 0, width: 1080, height: 1920}}>
          <Motiv src="ezb.jpg" s={s} ab={M.fahrt - 1} bis={M.tresor + 0.3} z0={1.0} z1={1.22} hell={1.25 - bel * 0.8} rand="linear-gradient(180deg, #000 70%, transparent 100%)" />
        </div>
        <div style={{position: 'absolute', top: 1560, width: 1080, height: 1920}}>
          <Motiv src="bank.jpg" s={s} ab={M.fahrt - 1} bis={M.ezb} z0={1.0} z1={1.12} hell={mix(1, 0.62, nacht)} rand="linear-gradient(180deg, transparent 3%, #000 24%, #000 66%, transparent 92%)" />
        </div>
        <div style={{position: 'absolute', top: 3120, width: 1080, height: 1920}}>
          <Motiv src="stapel.jpg" s={s} ab={M.stapel} bis={M.fahrt + 1} z0={1.18} z1={1.02} rand="linear-gradient(180deg, transparent 8%, #000 26%, #000 100%)" />
        </div>
        {s > M.fahrt - 0.1 && (
          <svg width={1080} height={6000} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: 1 - bel}}>
            <path d={pfad(0, 1)} fill="none" stroke="rgba(44,240,143,0.22)" strokeWidth={4} strokeDasharray="4 22" strokeLinecap="round" />
            <path d={pfad(0, Math.max(0.001, p))} fill="none" stroke={NEON} strokeWidth={30} opacity={0.2} style={{filter: 'blur(14px)'}} />
            <path d={pfad(0, Math.max(0.001, p))} fill="none" stroke={NEON} strokeWidth={7} strokeLinecap="round" />
            <path d={pfad(0, Math.max(0.001, p))} fill="none" stroke="white" strokeWidth={2.4} opacity={0.75} />
            <circle cx={q.x} cy={q.y} r={54} fill={NEON} opacity={0.25} />
            <g transform={`translate(${q.x} ${q.y}) rotate(${Math.sin(p * 18) * 12})`}>
              <rect x={-128} y={-46} width={256} height={92} rx={46} fill="#EFFFF6" style={{filter: `drop-shadow(0 0 26px ${NEON})`}} />
              <text x={0} y={19} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={54} letterSpacing={-2} fill="#06251A">10.000 €</text>
            </g>
          </svg>
        )}
      </div>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(4,8,7,0.85) 0%, transparent 22%, transparent 64%, rgba(4,8,7,0.96) 90%)'}} />
      <AbsoluteFill style={{background: 'rgba(2,6,18,0.14)', opacity: nacht * (1 - bel)}} />
      <Zahl s={s} ab={M.zehn} bis={M.fahrt + 0.25} text={`${euro(n)} €`} top={450} groesse={220} />
      {s > M.nacht - 0.2 && s < M.beleg + 0.1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, fontSize: 170, letterSpacing: '-0.04em', color: WEISS, fontVariantNumeric: 'tabular-nums',
          opacity: rein(s, M.nacht - 0.2, 0.25) * (1 - rein(s, M.beleg - 0.1, 0.2)), textShadow: '0 10px 50px rgba(0,0,0,0.9)'}}>{String(std).padStart(2, '0')}:{String(min).padStart(2, '0')}</div>
      )}
      <Beleg s={s} />
    </AbsoluteFill>
  );
};

// Echter Screenshot ecb.europa.eu (24.11.2026). Zeile 16.09.2026: 2,50
const Beleg: React.FC<{s: number}> = ({s}) => {
  const k = rein(s, M.beleg, 0.55);
  if (k === 0) return null;
  const nah = lauf(s, M.zinsen - 0.5, M.zinsen + 0.2, 0, 1);
  const mark = lauf(s, M.zinsen - 0.5, M.zinsen - 0.1, 0, 1, EXPO);
  const kreis = lauf(s, M.zinsen - 0.22, M.zinsen + 0.18, 0, 1);
  return (
    <AbsoluteFill style={{perspective: 1500}}>
      <div style={{position: 'absolute', left: 60, top: 560, width: 960, height: 672, borderRadius: 22, overflow: 'hidden', boxShadow: `0 60px 140px rgba(0,0,0,0.85), 0 0 90px rgba(44,240,143,0.25)`,
        transformOrigin: '50% 60%', transform: `translateY(${(1 - k) * 900}px) rotateX(${mix(38, 5 - nah * 5, k)}deg) rotateY(${mix(-16, -5 + nah * 5, k)}deg) rotateZ(${mix(6, -1.5 + nah * 1.5, k)}deg) scale(${1 + nah * 0.05})`}}>
        <Img src={img('beleg-ezb.png')} style={{width: 960, height: 672, display: 'block'}} />
        <div style={{position: 'absolute', left: 47, top: 468, width: 408 * mark, height: 58, background: 'rgba(44,240,143,0.5)', mixBlendMode: 'multiply'}} />
        <svg width={960} height={672} style={{position: 'absolute', left: 0, top: 0}}>
          <path d="M 446 462 C 380 448 366 516 402 534 C 440 550 486 528 480 490 C 474 462 430 456 396 470" fill="none" stroke="#E11D2E" strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - kreis} />
        </svg>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1275, textAlign: 'center', fontFamily: FONT.body, opacity: rein(s, M.beleg + 0.35, 0.35)}}><div style={{fontWeight: 800, fontSize: 40, color: WEISS}}>Einlagenzins für Banken: <span style={{color: NEON}}>2,50 %</span></div><div style={{fontWeight: 600, fontSize: 25, marginTop: 6, color: 'rgba(244,255,249,0.6)'}}>Quelle: EZB · gültig seit 16.09.2026</div></div>
    </AbsoluteFill>
  );
};

const Szene6: React.FC<{s: number; clip: boolean}> = ({s, clip}) => {
  const n = lauf(s, M.tresor + 0.3, M.zwei50 + 0.75, 0, 250, Easing.out(Easing.quad));
  return (
    <AbsoluteFill>
      {clip ? <Sequence from={Math.round(M.tresor * FPS)} layout="none"><Motiv src="tresor.mp4" video tempo={1.3} hell={1.2} s={s} ab={M.tresor} bis={M.du + 0.2} z0={1.0} z1={1.1} /></Sequence>
        : <Motiv src="tresor.jpg" s={s} ab={M.tresor} bis={M.du + 0.2} z0={1.04} z1={1.3} />}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(4,8,7,0.8) 0%, rgba(4,8,7,0.2) 34%, transparent 60%, rgba(4,8,7,0.97) 84%)'}} />
      <Zahl s={s} ab={M.tresor + 0.25} text={`+${euro(n)} €`} farbe={NEON} top={430} groesse={270} unter="10.000 € × 2,5 % in einem Jahr" unterAb={M.zwei50} />
    </AbsoluteFill>
  );
};

const Szene7: React.FC<{s: number; clip: boolean}> = ({s, clip}) => (
  <AbsoluteFill>
    {clip ? <Sequence from={Math.round(M.du * FPS)} layout="none"><Motiv src="motte.mp4" video von={21} s={s} ab={M.du} bis={ENDE + 1.6} z0={1.0} z1={1.08} filter="saturate(0.85)" /></Sequence>
      : <Motiv src="geldboerse.jpg" s={s} ab={M.du} bis={ENDE + 1.6} z0={1.2} z1={1.06} hell={0.8} filter="saturate(0.6)" />}
    <Zahl s={s} ab={M.null1} text="0 €" farbe={ROT} top={880} groesse={350} />
  </AbsoluteFill>
);

// ─── Kopf, Untertitel, Zeichen ────────────────────────────────────────────────────────────────────────────
const Titel: React.FC<{s: number}> = ({s}) => {
  const k = rein(s, 0.02, 0.4), m = rein(s, 0.3, 0.5);
  const aus = 1 - rein(s, M.du - 0.05, 0.25);
  return (
    <div style={{position: 'absolute', left: 64, top: 170, fontFamily: FONT.body, fontWeight: 900, fontSize: 70, lineHeight: 1.12, letterSpacing: '-0.035em', color: WEISS, opacity: k * aus, translate: `${(1 - k) * -60}px 0`, textShadow: '0 6px 30px rgba(0,0,0,0.9)'}}>
      Wer verdient an<br />
      <span style={{position: 'relative', display: 'inline-block', padding: '0 16px', marginLeft: -16}}>
        <span style={{position: 'absolute', inset: '2px 0', background: NEON, borderRadius: 10, transformOrigin: 'left', scale: `${m} 1`}} />
        <span style={{position: 'relative', color: m > 0.5 ? '#04140D' : WEISS, textShadow: 'none'}}>deinem Girokonto?</span>
      </span>
    </div>
  );
};

const GRUEN = new Set(['zweieinhalb', 'zehntausend', 'zinsen', 'zweihundertfünfzig', 'zentralbank', 'nacht']);
const ROTE = new Set(['null']);
const ERSATZ: Record<string, string> = {zweieinhalb: '2,5 Prozent', zehntausend: '10.000', zweihundertfünfzig: '250', null: 'null'};
type Gruppe = {worte: Wort[]; s: number; e: number};
const GRUPPEN: Gruppe[] = (() => {
  const out: Gruppe[] = [];
  let g: Wort[] = [];
  const zu = () => { if (g.length) out.push({worte: g, s: g[0].s, e: g[g.length - 1].e}); g = []; };
  WORTE.forEach((w, i) => {
    if (g.length && g[0].zeile !== w.zeile) zu();
    g.push(w);
    const zeichen = g.reduce((a, x) => a + x.w.length + 1, 0);
    if (g.length >= 3 || zeichen > 19 || /[.?!,:]$/.test(w.w) || i === WORTE.length - 1) zu();
  });
  return out.map((x, i, a) => ({...x, e: i + 1 < a.length ? Math.min(a[i + 1].s, x.e + 0.25) : x.e + 0.7}));
})();
const Untertitel: React.FC<{s: number}> = ({s}) => {
  const g = GRUPPEN.find((x) => s >= x.s - 0.03 && s < x.e);
  if (!g) return null;
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 1400, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 20px', fontFamily: FONT.body, fontWeight: 900, fontSize: 74, lineHeight: 1.15, letterSpacing: '-0.03em'}}>
      {g.worte.map((w, i) => {
        const k = rein(s, w.s - 0.03, 0.18);
        const n = norm(w.w);
        const farbe = GRUEN.has(n) ? NEON : ROTE.has(n) ? ROT : WEISS;
        const punkt = /[.?!,]$/.exec(w.w)?.[0] ?? '';
        return <span key={i} style={{opacity: k, scale: String(mix(0.75, 1, k)), translate: `0 ${(1 - k) * 22}px`, color: farbe, WebkitTextStroke: '12px rgba(3,8,6,0.92)', paintOrder: 'stroke fill', textShadow: farbe === WEISS ? 'none' : `0 0 40px ${farbe}88`}}>{ERSATZ[n] ? ERSATZ[n] + punkt : w.w}</span>;
      })}
    </div>
  );
};

const Zeichen: React.FC<{s: number}> = ({s}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 1592, display: 'flex', justifyContent: 'center', opacity: rein(s, 0.4, 0.6) * 0.85}}>
    <div style={{padding: '8px 26px', borderRadius: 40, border: '2px solid rgba(44,240,143,0.28)', background: 'rgba(6,18,13,0.75)', fontFamily: FONT.body, fontWeight: 800, fontSize: 30, color: WEISS}}>finanz<span style={{color: NEON}}>neo</span></div>
  </div>
);

// ─── Übergänge ────────────────────────────────────────────────────────────────────────────────────────────
const D = 0.15;
const Akt: React.FC<{s: number; i: number; children: React.ReactNode}> = ({s, i, children}) => {
  const rein_ = i === 0 ? null : SCHNITTE[i - 1], raus_ = SCHNITTE[i] ?? null;
  const ab = rein_ ? rein_.s - (rein_.art === 'hart' ? 0 : D) : -1, bis = raus_ ? raus_.s + (raus_.art === 'hart' ? 0 : D) : 999;
  if (s < ab || s >= bis) return null;
  let x = 0, z = 1, b = 0, o = 1;
  if (rein_ && rein_.art !== 'hart') {
    const k = interpolate(s, [rein_.s - D, rein_.s + D], [0, 1], {...klemm, easing: Easing.out(Easing.cubic)});
    o = Math.min(1, k * 1.6); b += (1 - k) * 22;
    if (rein_.art === 'links') x += (1 - k) * 620; else z *= mix(1.45, 1, k);
  }
  if (raus_ && raus_.art !== 'hart') {
    const k = interpolate(s, [raus_.s - D, raus_.s + D], [0, 1], {...klemm, easing: Easing.in(Easing.cubic)});
    o *= 1 - k; b += k * 22;
    if (raus_.art === 'links') x -= k * 620; else z *= mix(1, 1.9, k);
  }
  return <AbsoluteFill style={{translate: `${x}px 0`, scale: String(z), opacity: o, filter: b > 0.3 ? `blur(${b}px)` : undefined}}>{children}</AbsoluteFill>;
};

const Klang: React.FC<{ab: number; n: string; v?: number}> = ({ab, n, v = 0.4}) => <Sequence from={Math.max(0, Math.round(ab * FPS))} durationInFrames={90} layout="none"><Audio src={snd(n)} volume={v} /></Sequence>;

export const MusterMix: React.FC<{clips?: boolean}> = ({clips = false}) => {
  const f = useCurrentFrame();
  const s = f / FPS;
  const w = wackler(s);
  const rot = rein(s, M.du, 0.3);
  return (
    <AbsoluteFill style={{background: NACHT}}>
      <Grund s={s} rot={rot} />
      <AbsoluteFill style={{translate: `${w.x}px ${w.y}px`, scale: String(1 + w.z)}}>
        <Akt s={s} i={0}><Szene0 s={s} /></Akt>
        <Akt s={s} i={1}><Szene1 s={s} /></Akt>
        <Akt s={s} i={2}><Szene2 s={s} /></Akt>
        <Akt s={s} i={3}><Welt s={s} /></Akt>
        <Akt s={s} i={4}><Szene6 s={s} clip={clips} /></Akt>
        <Akt s={s} i={5}><Szene7 s={s} clip={clips} /></Akt>
        <Linie s={s} />
        <Staub s={s} farbe={rot > 0.5 ? '#FF8A95' : NEON} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 70% at 50% 45%, transparent 55%, rgba(0,0,0,0.55) 100%)'}} />
      <Titel s={s} />
      <Untertitel s={s} />
      <Zeichen s={s} />
      <Audio src={img('voiceover.wav')} />
      <Audio src={snd('musik')} volume={0.07} loop />
      {SCHNITTE.filter((x) => x.art !== 'hart').map((x) => <Klang key={x.s} ab={x.s - 0.2} n="whoosh" v={0.35} />)}
      <Klang ab={M.fahrt} n="whoosh" v={0.3} />
      <Klang ab={M.null0} n="stempel" v={0.35} />
      <Klang ab={M.zwei + 0.45} n="ding" v={0.35} />
      <Klang ab={M.zehn + 0.6} n="pop" v={0.4} />
      <Klang ab={M.beleg} n="whoosh" v={0.3} />
      <Klang ab={M.zinsen} n="schnipp" v={0.35} />
      <Klang ab={M.zwei50 + 0.65} n="ding" v={0.45} />
      <Klang ab={M.du} n="minus" v={0.4} />
      <Klang ab={M.null1} n="stempel" v={0.5} />
    </AbsoluteFill>
  );
};
