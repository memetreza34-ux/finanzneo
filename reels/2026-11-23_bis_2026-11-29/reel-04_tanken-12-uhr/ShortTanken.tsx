import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, interpolateColors, random, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import Z from './timing.json';
import KURVE from './kurve.json';
import {F, Mond, Muenze} from '../reel-03_girokonto-zinsen/Zeichnungen';
import {Auto, Bescheid, Dach, Eisblock, Huegel, Kanister, Lukas, Preismast, R, Schaltkasten, Sonne, Wecker, Windrad, Zapfsaeule} from './Zeichnungen';

// SHORT „Wann ist Tanken am teuersten?“ (25.11.2026), Stil „Mix 2D“ (docs/FINANZNEO-SHORTS-STIL.md).
// Feste Zonen: Titel 100–260 · Zahl 300–590 · Bühne 610–1340 (Linie = Boden) · Wort 1405–1500 · Quelle 1522 · Zeichen 1570.
// Signatur: Die Neon-Linie selbst macht den 12-Uhr-Sprung. Fakten: ./quellen.md

export const FPS = 30;
const img = (n: string) => staticFile(`reels/tanken-12-uhr/${n}`);
const snd = (n: string) => staticFile(`kanal/klang/${n}.wav`);
const NACHT = '#05100B', NEON = '#2CF08F', ROT = '#FF4D5E', WEISS = '#F4FFF9';
const BODEN = 1340, BUEHNE = 610;

type Wort = {w: string; s: number; e: number; zeile: number};
const WORTE = Z.worte as Wort[];
const ZEILEN = Z.zeilen as {s: number; e: number}[];
const ENDE = ZEILEN[ZEILEN.length - 1].e;
export const SHORT_TANKEN_FRAMES = Math.ceil((ENDE + 1.7) * FPS);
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
const c = (x: number) => Math.min(1, Math.max(0, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rein = (s: number, t0: number, d = 0.45) => interpolate(s, [t0, t0 + d], [0, 1], {...klemm, easing: EXPO});
const weg = (s: number, t0: number, d = 0.25) => interpolate(s, [t0, t0 + d], [0, 1], {...klemm, easing: Easing.in(Easing.cubic)});
const lauf = (s: number, t0: number, t1: number, a: number, b: number, easing = SANFT) => interpolate(s, [t0, t1], [a, b], {...klemm, easing});
const schwung = (s: number, t0: number) => { const d = s - t0; if (d <= 0) return 0; return 1 - Math.exp(-9 * d) * Math.cos(15 * d); };
const zweier = (s: number) => Math.floor(s * 15) / 15;
const uhr = (h: number) => `${String(Math.floor(h + 1e-6) % 24).padStart(2, '0')}:${String(Math.floor(((h + 1e-6) % 1) * 60)).padStart(2, '0')}`;

const M = {
  sprung: t(1, 'zwölf') - 0.04, frage: t(2) - 0.15, kasten: t(3) - 0.2, april: t(3, 'april') + 0.15, preisWort: t(3, 'preis'), einmal: t(3, 'einmal'), beleg: t(4) - 0.2, gesetz: t(4, 'gesetz'), senken: t(5) - 0.2, oft: t(5, 'oft'),
  lukas: t(6) - 0.2, schlag: t(6, 'schlag'), amt: t(7), cent: t(7, 'fünfzehn'), kanister: t(8) - 0.2, sieben: t(8, 'sieben'),
  chart: t(9) - 0.2, broeckelt: t(9, 'bröckelt'), eis: t(10) - 0.2, achtzig: t(10, 'achtzig'), weg: t(10, 'weg'),
  mast: t(11) - 0.2, zwei22: t(11, 'zweiundzwanzig'), heute: t(11, 'heute'), zehn: t(11, 'zehn'),
  billig: t(12) - 0.2, eher: t(12, 'eher'), forscher: t(13) - 0.2, marge: t(13, 'marge'), fuenf: t(13, 'fünf'),
  buss: t(14) - 0.2, hundert: t(14, 'hunderttausend'), tipp: t(15) - 0.2, vormittag: t(15, 'vormittag'), vor12: t(15, 'zwölf'),
  abend: t(16) - 0.2, achtzehn: t(16, 'achtzehn'), drei: t(17) - 0.2, dreiCent: t(17, 'drei'), finale: t(18) - 0.2, spaet: t(18, 'spät'), kostet: t(18, 'kostet'), sieben2: t(18, 'sieben'),
};
const ABSCHNITTE = [M.kasten, M.senken, M.lukas, M.kanister, M.chart, M.eis, M.mast, M.billig, M.forscher, M.buss, M.tipp, M.abend, M.drei, M.finale];

// ─── Grund: Hügel, Windräder, Straße ──────────────────────────────────────────────────────────────────────
const Grund: React.FC<{s: number; rot: number; nacht: number; leer: number}> = ({s, rot, nacht, leer}) => {
  const k = ABSCHNITTE.reduce((a, b) => a + lauf(s, b, b + 0.5, 0, 420), 0) + s * 14 + (s > M.finale ? Math.min(s, M.spaet) - M.finale : 0) * 420;
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #040C08 0%, ${NACHT} 40%, #0A2A1C 69.8%, #04100A 69.9%, #030A07 100%)`, overflow: 'hidden'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', opacity: 1 - leer * 0.7}}>
        {new Array(24).fill(0).map((_, i) => <circle key={i} cx={random(`sx${i}`) * 1080} cy={620 + random(`sy${i}`) * 400} r={1.5 + random(`sr${i}`) * 2.4} fill={WEISS} opacity={nacht * 0.6 * (0.5 + 0.5 * Math.sin(s * 2 + i * 1.7))} />)}
        <g transform={`translate(${-300 - k * 0.07} ${BODEN})`}><Huegel seed="h1" farbe="#0A2218" hoch={420} breite={4200} /></g>
        <g transform={`translate(${-k * 0.12} ${BODEN})`}>{new Array(9).fill(0).map((_, i) => <g key={i} transform={`translate(${120 + i * 330 + random(`wr${i}`) * 120} ${-90 - random(`wy${i}`) * 60})`}><Windrad t={s + i * 1.3} farbe="#10352A" h={210 + random(`wh${i}`) * 120} /></g>)}</g>
        <g transform={`translate(${-200 - k * 0.2} ${BODEN})`}><Huegel seed="h2" farbe="#0D2E20" hoch={210} breite={5200} /></g>
        {/* Straßenmarken direkt unter der Linie */}
        {new Array(10).fill(0).map((_, i) => <rect key={i} x={((i * 150 - k * 0.9) % 1500 + 1500) % 1500 - 200} y={BODEN + 26} width={70} height={8} rx={4} fill="rgba(244,255,249,0.10)" />)}
      </svg>
      {rot > 0 && <AbsoluteFill style={{opacity: rot, background: 'linear-gradient(180deg, transparent 40%, rgba(120,14,30,0.5) 69.8%, rgba(20,2,6,0.7) 69.9%, transparent 100%)'}} />}
    </AbsoluteFill>
  );
};

// ─── Die Linie als Preiskurve: hebt im Hook und im Finale ab ──────────────────────────────────────────────
const plateau = (s: number) => {
  const v = schwung(zweier(s), M.sprung), f = lauf(s, M.frage, M.frage + 0.5, 0, 1, EXPO), raus = weg(s, M.kasten - 0.06, 0.2);
  return {cx: mix(540, 792, f), hw: mix(262, 222, f), h: 150 * v * (1 - raus), raus};
};
const STUFE = 596;
const stufe = (s: number) => 330 * schwung(zweier(s), M.spaet - 0.06);
const flanke = (x: number, b = 12) => 1 / (1 + Math.exp(-x / b * 4));
const hebung = (x: number, s: number) => {
  if (s < M.kasten + 0.2) { const p = plateau(s); return p.h * flanke(x - (p.cx - p.hw)) * flanke(p.cx + p.hw - x); }
  if (s > M.finale) return stufe(s) * flanke(x - STUFE) * (0.22 + 0.78 * Math.exp(-Math.max(0, x - STUFE) / 420));
  return 0;
};
const Linie: React.FC<{s: number; rot: number}> = ({s, rot}) => {
  const zeig = 1080 * lauf(s, -0.2, 0.4, 0, 1, EXPO) + 20;
  const farbe = interpolateColors(rot, [0, 1], [NEON, ROT]);
  const pts: string[] = [];
  for (let x = -10; x <= zeig; x += 3) pts.push(`${x},${(BODEN - hebung(x, s)).toFixed(1)}`);
  const d = 'M' + pts.join('L');
  const hoch = s < M.kasten + 0.2 || s > M.finale;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      {hoch && <path d={`${d}L${zeig},${BODEN + 4}L-10,${BODEN + 4}Z`} fill={interpolateColors(rot, [0, 1], ['#0A2A1C', '#3A0F18'])} />}
      {hoch && <path d={`M-10 ${BODEN + 3}H1090`} stroke={farbe} strokeWidth={4} opacity={0.35} />}
      <path d={d} fill="none" stroke={farbe} strokeWidth={26} opacity={0.16} style={{filter: 'blur(10px)'}} />
      <path d={d} fill="none" stroke={farbe} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const Zahl: React.FC<{s: number; ab: number; bis: number; text: string; unter?: string; farbe?: string; links?: number; breite?: number; groesse?: number}> = ({s, ab, bis, text, unter, farbe = WEISS, links = 0, breite = 1080, groesse = 220}) => {
  if (s < ab || s >= bis + 0.14) return null;
  const k = rein(s, ab, 0.3), r = weg(s, bis, 0.13);
  return (
    <div style={{position: 'absolute', left: links, width: breite, top: 300, textAlign: 'center', fontFamily: FONT.body, opacity: k * (1 - r), translate: `0 ${(1 - k) * 60 - r * 40}px`}}>
      <div style={{fontWeight: 900, fontSize: groesse, lineHeight: '200px', letterSpacing: '-0.05em', color: farbe, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'}}>{text}</div>
      {unter && <div style={{fontWeight: 700, fontSize: 40, lineHeight: '52px', marginTop: 32, color: 'rgba(244,255,249,0.72)'}}>{unter}</div>}
    </div>
  );
};

const Szene: React.FC<{s: number; ab: number; bis: number; children: React.ReactNode}> = ({s, ab, bis, children}) => {
  if (s < ab + 0.1 || s > bis + 0.12) return null;
  const k = lauf(s, ab + 0.1, ab + 0.5, 0, 1, EXPO), r = weg(s, bis - 0.12, 0.22);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', clipPath: `inset(${BUEHNE}px 0 ${1920 - BODEN}px 0)`}}>
      <g transform={`translate(${540 + (1 - k) * 1150 - r * 1150} ${BODEN})`}>{children}</g>
    </svg>
  );
};

const hookStunde = (s: number) => s < M.sprung ? lauf(s, 0, M.sprung, 11 + 55 / 60, 11 + 59.9 / 60, Easing.linear) : lauf(s, M.sprung, M.frage, 12, 12 + 5 / 60, Easing.linear);
// Hook: Säule steht auf der Linie, um 12 springt die Linie hoch und die Säule wird rot
const Hook: React.FC<{s: number}> = ({s}) => {
  if (s > M.kasten + 0.2) return null;
  const z = zweier(s), p = plateau(s), b = lauf(s, M.sprung, M.sprung + 0.18, 0, 1);
  const f = rein(s, M.frage, 0.5), g = mix(1.06 + 0.05 * c(s / 3), 0.86, f);
  const an = schwung(z, -0.25), d = z - M.sprung;
  const stauch = d > 0 ? Math.exp(-7 * d) * Math.cos(20 * d) * 0.16 : 0, zitter = d > 0 && d < 0.9 ? Math.sin(z * 70) * 5 * (1 - d / 0.9) : 0;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', clipPath: `inset(${BUEHNE}px 0 ${1920 - BODEN}px 0)`}}>
      {f < 1 && <g transform={`translate(${930 + f * 400} ${BODEN}) scale(${0.62 * an})`}><Wecker t={z} std={hookStunde(s)} klingel={d > -0.45 ? Math.max(0, 1 - Math.max(0, d) * 0.9) : 0} farbe={b} /></g>}
      <g transform={`translate(${p.cx - p.raus * 1150} ${BODEN - p.h})`}>
        {d > 0 && d < 0.9 && [0, 1, 2, 3, 4, 5].map((i) => { const q = c(d / 0.85), w = -150 + i * 60; return <g key={i} transform={`translate(${w * (1 + q * 2.1)} ${-330 - Math.sin(q * Math.PI) * (230 + i * 12) + q * 330})`} opacity={1 - q * q}><Muenze r={30} dreh={Math.cos(z * 12 + i)} /></g>; })}
        <g transform={`translate(${zitter} 0) scale(${g * (1 - stauch)} ${g * (an * (1 + stauch) )})`}><Zapfsaeule t={z} boese={b} blick={d < 0 ? Math.sin(z * 2) : 0} /></g>
      </g>
      {s > M.frage && <g transform={`translate(${280 - (1 - rein(s, M.frage + 0.05, 0.5)) * 620 - p.raus * 1150} ${BODEN}) scale(0.86)`}><Zapfsaeule t={z + 1} blick={0.6} /></g>}
    </svg>
  );
};

const Kasten: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s), d = z - M.einmal;
  return (
    <Szene s={s} ab={M.kasten} bis={M.beleg}>
      <g transform="scale(1.14)"><Schaltkasten schloss={0} fall={1 - c((z - M.april + 0.2) / 0.2) ** 2} rauf={z < M.april - 0.3 ? Math.max(0, Math.sin((z - M.kasten) * 16)) : z > M.preisWort && z < M.preisWort + 0.5 ? 0.25 * Math.abs(Math.sin((z - M.preisWort) * 20)) : 0} runter={0} ruettel={(z > M.april ? Math.sin((z - M.april) * 34) * 12 * Math.exp(-3 * (z - M.april)) : 0) + (z > M.preisWort ? Math.sin((z - M.preisWort) * 30) * 9 * Math.exp(-2.4 * (z - M.preisWort)) : 0) + (d > 0 ? Math.sin(d * 34) * 13 * Math.exp(-2.4 * d) : 0) + Math.sin(z * 3) * 2} /></g>
    </Szene>
  );
};

// Beleg: § 2 KPAnG, ganze Passage lesbar, Marker läuft über den Kern
const BELEG = {w: 960, h: 524, marker: [[390, 422, 520], [26, 465, 624]] as [number, number, number][]};
const Beleg: React.FC<{s: number}> = ({s}) => {
  if (s < M.beleg || s > M.senken + 0.3) return null;
  const k = rein(s, M.beleg + 0.05, 0.5), r = weg(s, M.senken, 0.22);
  const p = lauf(s, M.beleg + 0.4, M.gesetz + 0.1, 0, BELEG.marker.length, Easing.linear);
  return (
    <div style={{position: 'absolute', left: 60, top: 975 - BELEG.h / 2, width: BELEG.w, height: BELEG.h, translate: `${r * -1100 + (1 - k) * 1100}px 0`, rotate: `${(1 - k) * 4}deg`, scale: String(1 + c((s - M.beleg) / 3) * 0.03 - 0.02)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 20, overflow: 'hidden', border: `6px solid ${F.k}`, boxSizing: 'border-box', background: '#EFF0F5'}}>
        <Img src={img('beleg-kpang.png')} style={{width: BELEG.w, marginLeft: -6, marginTop: -6, display: 'block'}} />
        {BELEG.marker.map(([x, y, w], i) => <div key={i} style={{position: 'absolute', left: x - 6, top: y - 6, width: w * c(p - i), height: 42, background: 'rgba(44,240,143,0.5)', mixBlendMode: 'multiply'}} />)}
      </div>
    </div>
  );
};

const Senken: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s), klick = [0, 0.34, 0.68, 1.02, 1.36].map((o) => M.senken + 0.45 + o);
  const druck = klick.reduce((a, k) => Math.max(a, z > k && z < k + 0.2 ? 1 - Math.abs((z - k) / 0.1 - 1) : 0), 0);
  return (
    <Szene s={s} ab={M.senken} bis={M.lukas}>
      <g transform="scale(1.14)"><Schaltkasten schloss={0} rauf={0} runter={druck} ruettel={Math.sin(z * 3) * 2} />
        {klick.map((k, i) => { const q = c((z - k) / 0.6); return q <= 0 || q >= 1 ? null : <path key={i} d="M0 40 L34 -8 H12 V-40 H-12 V-8 H-34 Z" transform={`translate(${118 + (i % 2 ? 60 : -60) * q} ${-560 - 20 * q}) scale(${0.7 + q * 0.4})`} fill={NEON} stroke={F.k} strokeWidth={6} opacity={1 - q} />; })}
      </g>
    </Szene>
  );
};

const LukasSzene: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s), hit = M.schlag + 0.1, d = z - hit;
  const hammer = d < -0.45 ? -1 + 0.04 * Math.sin(z * 6) : d < -0.1 ? mix(-1, -1.35, c((d + 0.45) / 0.35)) : d < 0 ? mix(-1.35, 1, c((d + 0.1) / 0.1)) : 1 - 0.08 * Math.exp(-6 * d) * Math.abs(Math.sin(18 * d));
  const puck = d < 0 ? 0 : d < 0.3 ? 1 - Math.pow(1 - d / 0.3, 2.4) : 1 - Math.abs(Math.sin((d - 0.3) * 7)) * 0.1 * Math.exp(-1.6 * (d - 0.3));
  const glocke = d > 0.28 ? Math.max(0.12 + 0.1 * Math.sin(s * 8), Math.exp(-1.1 * (d - 0.28))) : 0;
  return (
    <Szene s={s} ab={M.lukas} bis={M.kanister}>
      <g transform={`translate(10 0) scale(0.93)`}><Lukas puck={puck} hammer={hammer} glocke={glocke} t={z} /></g>
      {d > 0.28 && [0, 1, 2, 3, 4].map((i) => { const q = ((d - 0.28) * 0.62 + i / 5) % 1; return <g key={i} transform={`translate(${-60 - i * 88 + Math.sin(q * 5 + i) * 18} ${-700 + q * 660})`} opacity={q < 0.85 ? 1 : (1 - q) * 6.5}><Muenze r={34} dreh={Math.cos(z * 9 + i * 1.4)} /></g>; })}
    </Szene>
  );
};

const KanisterSzene: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s), v = lauf(s, M.kanister + 0.3, M.sieben + 0.15, 0, 1, Easing.inOut(Easing.quad));
  const strahl = v > 0.01 && v < 0.98;
  return (
    <Szene s={s} ab={M.kanister} bis={M.chart}>
      {strahl && <path d={`M236 -760 Q${232 + Math.sin(z * 20) * 5} -660 206 -556`} stroke={F.amber} strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.95} />}
      <g transform="scale(1.2)"><Kanister voll={v} t={z} rot={lauf(s, M.sieben - 0.2, M.sieben + 0.3, 0, 1)} /></g>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const q = c((z - M.sieben - i * 0.06) / 0.7); return q <= 0 || q >= 1 ? null : <g key={i} transform={`translate(${(i - 3) * 60 + (i - 3) * 80 * q} ${-560 - Math.sin(q * Math.PI) * 130 + q * 380})`} opacity={1 - q * q}><Muenze r={36} dreh={Math.cos(z * 11 + i)} /></g>; })}
    </Szene>
  );
};

// Echter Tagesverlauf Super E5, 2. Quartal 2026 (Bundeskartellamt, Kraftstoff-News 10.07.2026, S. 13; digitalisiert)
const preis = (h: number) => { const i = Math.min(KURVE.q2_2026.length - 2, Math.max(0, Math.floor(h * 4))), k = h * 4 - i; return mix(KURVE.q2_2026[i], KURVE.q2_2026[i + 1], k); };
const chartStunde = (s: number) => s < M.broeckelt + 0.15 ? lauf(s, M.chart + 0.3, M.broeckelt - 0.12, 6, 12.25, Easing.inOut(Easing.quad)) : lauf(s, M.broeckelt + 0.15, M.eis - 0.25, 12.25, 22, Easing.out(Easing.quad));
const de = (v: number) => v.toFixed(2).replace('.', ',');
const Chart: React.FC<{s: number}> = ({s}) => {
  if (s < M.chart + 0.12 || s > M.eis + 0.12) return null;
  const k = rein(s, M.chart + 0.12, 0.3), r = weg(s, M.eis - 0.12, 0.22);
  const X0 = 130, X1 = 1000, px = (h: number) => X0 + ((h - 6) / 16) * (X1 - X0), py = (v: number) => BODEN - 60 - (v - 2) * 3700;
  const bis = chartStunde(s);
  let d = '';
  for (let h = 6; h <= bis + 1e-6; h += 0.05) d += `${d ? 'L' : 'M'}${px(h).toFixed(1)},${py(preis(h)).toFixed(1)}`;
  const y = py(preis(bis)), puls = 1 + 0.14 * Math.sin(s * 9);
  const gruen = bis < 12, teil = (a: number, b: number) => { let q = ''; for (let h = a; h <= Math.min(b, bis) + 1e-6; h += 0.05) q += `${q ? 'L' : 'M'}${px(h).toFixed(1)},${py(preis(h)).toFixed(1)}`; return q; };
  const text = (x: number, yy: number, tx: string, farbe: string, an: number, anker: 'start' | 'middle' | 'end' = 'middle') => <text x={x} y={yy} textAnchor={anker} fontFamily={FONT.body} fontWeight={900} fontSize={44} fill={farbe} stroke={NACHT} strokeWidth={10} paintOrder="stroke" opacity={an}>{tx}</text>;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', opacity: k, translate: `${-r * 1150}px 0`}}>
      {[2, 2.05, 2.1, 2.15].map((v) => <g key={v}><line x1={X0} x2={X1} y1={py(v)} y2={py(v)} stroke="rgba(244,255,249,0.1)" strokeWidth={2} /><text x={X0 - 18} y={py(v) + 9} textAnchor="end" fontFamily={FONT.body} fontWeight={700} fontSize={26} fill="rgba(244,255,249,0.55)">{de(v)}</text></g>)}
      {[6, 9, 12, 15, 18, 21].map((h) => <text key={h} x={px(h)} y={BODEN + 46} textAnchor="middle" fontFamily={FONT.body} fontWeight={h === 12 || h === 18 ? 900 : 700} fontSize={28} fill={h === 12 || h === 18 ? WEISS : 'rgba(244,255,249,0.6)'}>{h} Uhr</text>)}
      <line x1={px(12)} x2={px(12)} y1={py(2.17)} y2={BODEN} stroke={ROT} strokeWidth={4} strokeDasharray="4 14" strokeLinecap="round" opacity={0.7 * c((bis - 11.5) * 2)} />
      {d && <path d={`${d}L${px(bis)},${BODEN}L${px(6)},${BODEN}Z`} fill={NEON} opacity={0.1} />}
      <path d={d} fill="none" stroke={F.k} strokeWidth={19} strokeLinejoin="round" />
      <path d={teil(6, 12)} fill="none" stroke={NEON} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round" />
      {bis > 12 && <path d={teil(12, 18)} fill="none" stroke={ROT} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round" />}
      {bis > 18 && <path d={teil(18, 22)} fill="none" stroke={NEON} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round" />}
      <circle cx={px(bis)} cy={y} r={17 * puls} fill={gruen || bis > 18 ? NEON : ROT} stroke={F.k} strokeWidth={6} />
    </svg>
  );
};

const EisSzene: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s), q = lauf(s, M.eis + 0.45, M.weg + 0.1, 0, 1, Easing.out(Easing.quad));
  return (
    <Szene s={s} ab={M.eis} bis={M.mast}>
      <g transform={`translate(${mix(-250, 330, q)} ${-620 + Math.pow(q, 2) * 260}) scale(0.78)`}><Sonne t={z} /></g>
      <g transform="translate(-40 0)"><Eisblock rest={1 - 0.78 * q} t={z} /></g>
    </Szene>
  );
};

const mastBlatt = (s: number) => { const a = Math.min(s, M.heute) - M.mast; return a * 13 + lauf(s, M.heute, M.heute + 0.7, 0, 3, Easing.out(Easing.quad)) + Math.max(0, s - M.heute - 0.7) * 0.45; };
const MastSzene: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s), wild = 1 - lauf(s, M.heute, M.heute + 0.5, 0, 1);
  return (
    <Szene s={s} ab={M.mast} bis={M.billig}>
      <g transform="scale(1.08)"><Preismast blatt={mastBlatt(s)} wank={Math.sin(z * 24) * 2.6 * wild + Math.sin(z * 2) * 0.6} /></g>
      {wild > 0.2 && [0, 1, 2, 3].map((i) => { const q = (z * 1.5 + i / 4) % 1, l = i % 2 ? 1 : -1; return <path key={i} d={`M${l * (215 + q * 90)} ${-300 - i * 80} q${l * 26} -22 0 -44 q${-l * 26} -22 0 -44`} stroke={F.amber} strokeWidth={10} fill="none" strokeLinecap="round" opacity={(1 - q) * wild} />; })}
    </Szene>
  );
};

const Billig: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s), d = z - M.eher, n = d > 0 ? Math.sin(d * 13) * Math.exp(-0.9 * d) : 0;
  return (
    <Szene s={s} ab={M.billig} bis={M.forscher}>
      <g transform={`rotate(${n * 7}) scale(1.3)`}><Zapfsaeule t={z} boese={d > 0 ? 0.35 : 0} blick={n * 1.1} /></g>
    </Szene>
  );
};

const Stapel: React.FC<{n: number; s: number; ab: number}> = ({n, s, ab}) => (
  <g>{new Array(n).fill(0).map((_, i) => { const q = c((s - ab - i * 0.13) / 0.16); if (q <= 0) return null; return <g key={i} transform={`translate(${(random(`ms${i}${n}`) - 0.5) * 14} ${-i * 34 - (1 - q * q) * 420})`}><rect x={-72} y={-34} width={144} height={34} rx={15} fill={F.amber} stroke={F.k} strokeWidth={6} /><path d="M-52 -12 H20" stroke={F.amberH} strokeWidth={6} strokeLinecap="round" /><path d="M36 -30 h20 q12 13 0 26 h-20 Z" fill="#D99A35" /></g>; })}</g>
);
const Forscher: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s);
  return (
    <Szene s={s} ab={M.forscher} bis={M.buss}>
      <g transform="translate(0 0) scale(1.08)"><Zapfsaeule t={z} boese={0.15} hut blick={Math.sin(z * 2.2)} /></g>
      <g transform="translate(-360 0)"><Stapel n={11} s={z} ab={M.marge - 0.1} /></g><g transform="translate(380 0)"><Stapel n={14} s={z} ab={M.marge + 0.25} /></g>
    </Szene>
  );
};

const Buss: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s), st = c((z - M.hundert + 0.28) / 0.28), w = lauf(s, M.hundert + 0.35, M.hundert + 0.75, 0, 1);
  const wucht = z > M.hundert && z < M.hundert + 0.3 ? Math.sin((z - M.hundert) * 40) * 8 * (1 - (z - M.hundert) / 0.3) : 0;
  return (
    <Szene s={s} ab={M.buss} bis={M.tipp}>
      <g transform={`translate(-205 ${wucht}) scale(1.06)`}><Bescheid stempel={st} weg={w} /></g>
      <g transform={`translate(${285 + Math.sin(z * 46) * 3} 0) scale(0.92)`}><Zapfsaeule t={z} boese={0} schwitzt blick={-1.1} /></g>
    </Szene>
  );
};

const Tipp: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s), q = lauf(s, M.tipp + 0.35, M.vormittag + 0.25, 0, 1, Easing.out(Easing.cubic)), steht = z > M.vormittag + 0.25;
  return (
    <Szene s={s} ab={M.tipp} bis={M.abend}>
      <g transform="translate(0 -0)"><Dach licht={0} /></g>
      <g transform="translate(176 0) scale(0.82)"><Zapfsaeule t={z} blick={-0.8} /></g>
      <g transform={`translate(${mix(-1000, -168, q)} 0) scale(0.98)`}><Auto t={z} fahrt={steht ? 0 : 1} /></g>
      {steht && <path d={`M40 -200 Q${-20 + Math.sin(z * 4) * 6} -190 -356 -100`} stroke="transparent" fill="none" />}
    </Szene>
  );
};

const Abend: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s), h = lauf(s, M.abend + 0.4, M.achtzehn + 0.2, 12.1, 18, Easing.inOut(Easing.quad));
  return (
    <Szene s={s} ab={M.abend} bis={M.drei}>
      <g transform={`translate(380 ${mix(120, -560, rein(s, M.achtzehn - 0.5, 0.9))}) scale(1)`}><Mond /></g>
      <g transform="translate(-30 0) scale(1.45)"><Wecker t={z} std={h} klingel={z > M.achtzehn + 0.2 ? Math.exp(-2.2 * (z - M.achtzehn - 0.2)) : 0} /></g>
    </Szene>
  );
};

const Drei: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s), q = lauf(s, M.drei + 0.3, M.dreiCent - 0.1, 0, 1, Easing.out(Easing.cubic));
  return (
    <Szene s={s} ab={M.drei} bis={M.finale}>
      <Dach licht={1} />
      <g transform="translate(176 0) scale(0.82)"><Zapfsaeule t={z} blick={-0.8} /></g>
      <g transform={`translate(${mix(-1000, -168, q)} 0) scale(0.98)`}><Auto t={z} fahrt={q < 0.97 ? 1 : 0} licht={Math.max(0.001, 1 - q * 1.02)} /></g>
    </Szene>
  );
};

// Finale: Wecker klingelt, die Linie springt, das Auto steht vor der Preiswand
const Finale: React.FC<{s: number}> = ({s}) => {
  if (s < M.finale) return null;
  const z = zweier(s), d = z - M.spaet;
  const x = lauf(s, M.finale + 0.1, M.spaet + 0.02, -320, STUFE - 246, Easing.inOut(Easing.quad));
  const prall = d > 0 ? Math.exp(-6 * d) * Math.cos(20 * d) : 0;
  const wk = lauf(s, M.finale + 0.1, M.finale + 0.6, 1, 0, EXPO);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', clipPath: `inset(${BUEHNE}px 0 ${1920 - BODEN}px 0)`}}>
      <g transform={`translate(${836 + wk * 700} ${BODEN - hebung(790, s)}) scale(1.02)`}><Wecker t={z} std={lauf(s, M.finale, M.spaet, 11.9, 12.05, Easing.linear)} klingel={d > -0.35 ? Math.max(0.35, Math.exp(-0.7 * Math.max(0, d))) : 0} farbe={lauf(s, M.spaet - 0.1, M.spaet + 0.2, 0, 1)} /></g>
      <g transform={`translate(${x - prall * 26} ${BODEN}) rotate(${d > 0 ? -prall * 4 : 0}) scale(${(1 - Math.max(0, prall) * 0.1) * 0.98} 0.98)`}><Auto t={z} fahrt={d < 0 ? 1.6 : 0} schreck={d > -0.1} /></g>
      {d < 0 && [0, 1, 2].map((i) => <path key={i} d={`M${x - 270 - ((z * 300 + i * 70) % 110)} ${BODEN - 50 - i * 56} h${-80 + i * 14}`} stroke={NEON} strokeWidth={8} strokeLinecap="round" opacity={0.7} />)}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => { const q = c((z - M.sieben2 + 0.1 - i * 0.07) / 1.3); return q <= 0 || q >= 1 ? null : <g key={i} transform={`translate(${mix(330, 60 + i * 80, Math.min(1, q * 1.3))} ${BODEN - 230 - Math.sin(q * Math.PI * 0.8) * (300 + (i % 3) * 50)})`} opacity={1 - Math.pow(q, 4)}><Muenze r={38} dreh={Math.cos(z * 11 + i)} /></g>; })}
    </svg>
  );
};

// ─── Kopf, Wort, Zeichen ──────────────────────────────────────────────────────────────────────────────────
const KAPITEL: {ab: number; a: string; b: string}[] = [
  {ab: -1, a: 'Wann ist Tanken', b: 'am teuersten?'}, {ab: M.kasten, a: 'Warum immer', b: 'um 12 Uhr?'}, {ab: M.chart, a: 'Wann wird es', b: 'wieder billiger?'},
  {ab: M.mast, a: 'Was hat', b: 'sich geändert?'}, {ab: M.billig, a: 'Bringt die', b: 'Regel etwas?'}, {ab: M.buss, a: 'Wer sich nicht', b: 'daran hält'}, {ab: M.tipp, a: 'Die beste Zeit', b: 'zum Tanken'}, {ab: M.finale, a: 'Wann ist Tanken', b: 'am teuersten?'},
];
const Titel: React.FC<{s: number}> = ({s}) => {
  let i = 0;
  while (i + 1 < KAPITEL.length && s >= KAPITEL[i + 1].ab) i++;
  const ab = i === 0 ? -0.5 : KAPITEL[i].ab, k = rein(s, ab, 0.35), m = rein(s, i === 0 ? -0.2 : ab + 0.15, 0.4);
  const r = i + 1 < KAPITEL.length ? weg(s, KAPITEL[i + 1].ab - 0.14, 0.14) : 0;
  return (
    <div style={{position: 'absolute', left: 64, top: 100, fontFamily: FONT.body, fontWeight: 900, fontSize: 68, lineHeight: 1.14, letterSpacing: '-0.035em', color: WEISS, opacity: k * (1 - r), translate: `${(1 - k) * -60}px 0`}}>
      {KAPITEL[i].a}<br />
      <span style={{position: 'relative', display: 'inline-block', padding: '0 16px', marginLeft: -16}}>
        <span style={{position: 'absolute', inset: '2px 0', background: NEON, borderRadius: 10, transformOrigin: 'left', scale: `${m} 1`}} />
        <span style={{position: 'relative', color: m > 0.5 ? '#04140D' : WEISS}}>{KAPITEL[i].b}</span>
      </span>
    </div>
  );
};

const GRUEN = new Set(['günstigsten', 'senken', 'achtzehn', 'achtzig', 'vormittag', 'drei', 'weg', 'bröckelt']);
const ROTE = new Set(['teuersten', 'einmal', 'schlag', 'fünfzehn', 'sieben', 'zweiundzwanzig', 'hunderttausend', 'bußgeld', 'spät', 'fünf', 'sechs']);
const ERSATZ: Record<string, string> = {zwölf: '12', fünfzehn: '15', fünfzig: '50', achtzehn: '18', achtzig: '80', zweiundzwanzig: '22', zehn: '10', hunderttausend: '100.000', sieben: '7', fünf: '5', sechs: '6', drei: '3'};
type Gruppe = {worte: Wort[]; s: number; e: number};
const GRUPPEN: Gruppe[] = (() => {
  const out: Gruppe[] = [];
  let g: Wort[] = [];
  const zu = () => { if (g.length) out.push({worte: g, s: g[0].s, e: g[g.length - 1].e}); g = []; };
  WORTE.forEach((w, i) => {
    if (g.length && g[0].zeile !== w.zeile) zu();
    if (g.length && [...g, w].reduce((a, x) => a + (ERSATZ[norm(x.w)] ?? x.w).length + 1, 0) > 21) zu();
    g.push(w);
    if (g.length >= 3 || /[.?!,:]$/.test(w.w) || i === WORTE.length - 1) zu();
  });
  return out.map((x, i, a) => ({...x, e: i + 1 < a.length ? Math.min(a[i + 1].s - 0.02, x.e + 0.3) : x.e + 0.8}));
})();
const Untertitel: React.FC<{s: number}> = ({s}) => {
  const g = GRUPPEN.find((x) => s >= x.s - 0.03 && s < x.e);
  if (!g) return null;
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: 1408, display: 'flex', whiteSpace: 'nowrap', justifyContent: 'center', gap: 20, fontFamily: FONT.body, fontWeight: 900, fontSize: 74, lineHeight: 1.2, letterSpacing: '-0.03em'}}>
      {g.worte.map((w, i) => {
        const k = rein(s, w.s - 0.03, 0.14), n = norm(w.w), punkt = /[.?!,]$/.exec(w.w)?.[0] ?? '';
        return <span key={i} style={{opacity: k, translate: `0 ${(1 - k) * 18}px`, color: GRUEN.has(n) ? NEON : ROTE.has(n) ? ROT : WEISS}}>{ERSATZ[n] ? ERSATZ[n] + punkt : w.w}</span>;
      })}
    </div>
  );
};
const Zeichen: React.FC<{s: number}> = ({s}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 1570, textAlign: 'center', fontFamily: FONT.body, fontWeight: 800, fontSize: 34, color: 'rgba(244,255,249,0.85)', opacity: rein(s, 0.3, 0.6)}}>finanz<span style={{color: NEON}}>neo</span></div>
);
const Klang: React.FC<{ab: number; n: string; v?: number}> = ({ab, n, v = 0.4}) => <Sequence from={Math.max(0, Math.round(ab * FPS))} durationInFrames={90} layout="none"><Audio src={snd(n)} volume={v} /></Sequence>;
const Quelle: React.FC<{s: number; ab: number; bis: number; text: string}> = ({s, ab, bis, text}) => (s < ab || s > bis + 0.2 ? null :
  <div style={{position: 'absolute', left: 0, right: 0, top: 1522, textAlign: 'center', fontFamily: FONT.body, fontWeight: 600, fontSize: 25, color: 'rgba(244,255,249,0.55)', opacity: rein(s, ab, 0.3) * (1 - weg(s, bis, 0.18))}}>{text}</div>);

export const ShortTanken: React.FC = () => {
  const s = useCurrentFrame() / FPS;
  const rot = Math.max(rein(s, M.sprung, 0.2) * (1 - rein(s, M.kasten - 0.05, 0.35)), rein(s, M.spaet - 0.06, 0.25));
  const nacht = lauf(s, M.achtzehn - 0.4, M.achtzehn + 0.3, 0, 1) * (1 - lauf(s, M.finale - 0.1, M.finale + 0.4, 0, 1));
  const leer = rein(s, M.beleg, 0.4) * (1 - rein(s, M.senken, 0.4)) + rein(s, M.chart, 0.4) * (1 - rein(s, M.eis, 0.4));
  const hookUhr = hookStunde(s);
  const cent = lauf(s, M.schlag + 0.1, M.schlag + 0.4, 0, 15, Easing.out(Easing.quad));
  const tank = lauf(s, M.kanister + 0.3, M.sieben + 0.15, 0, 7.3, Easing.inOut(Easing.quad));
  const eisQ = lauf(s, M.eis + 0.45, M.weg + 0.1, 0, 1, Easing.out(Easing.quad));
  const h22 = Math.round(lauf(s, M.mast + 0.4, M.zwei22 + 0.3, 1, 22, Easing.linear));
  const abendUhr = lauf(s, M.abend + 0.4, M.achtzehn + 0.2, 12.1, 18, Easing.inOut(Easing.quad));
  return (
    <AbsoluteFill style={{background: NACHT}}>
      <Grund s={s} rot={rot} nacht={nacht} leer={leer} />
      {(s < M.kasten + 0.2 || s > M.finale) && <Linie s={s} rot={rot} />}
      <Hook s={s} /><Kasten s={s} /><Senken s={s} /><LukasSzene s={s} /><KanisterSzene s={s} /><EisSzene s={s} /><MastSzene s={s} /><Billig s={s} /><Forscher s={s} /><Buss s={s} />
      <Tipp s={s} /><Abend s={s} /><Drei s={s} /><Finale s={s} />
      <Linie s={s} rot={rot} />
      <Beleg s={s} /><Chart s={s} />
      <Zahl s={s} ab={-0.4} bis={M.frage} text={uhr(hookUhr)} unter={s < M.sprung ? 'am günstigsten' : 'am teuersten'} farbe={s < M.sprung ? NEON : ROT} />
      <Zahl s={s} ab={M.frage + 0.25} bis={M.kasten} text="vor 12" unter="am günstigsten" links={0} breite={560} groesse={128} farbe={NEON} />
      <Zahl s={s} ab={M.frage + 0.37} bis={M.kasten} text="nach 12" unter="am teuersten" links={520} breite={560} groesse={128} farbe={ROT} />
      <Zahl s={s} ab={M.april - 0.05} bis={M.einmal - 0.2} text="April 2026" unter="neues Gesetz" groesse={150} />
      <Zahl s={s} ab={M.einmal - 0.05} bis={M.beleg} text="1×" unter="am Tag erhöhen" farbe={ROT} />
      <Zahl s={s} ab={M.beleg + 0.15} bis={M.senken} text="12:00" unter="Kraftstoffpreisanpassungsgesetz, § 2" />
      <Zahl s={s} ab={M.senken + 0.45} bis={M.lukas} text="beliebig oft" unter="senken ist immer erlaubt" farbe={NEON} groesse={140} />
      <Zahl s={s} ab={M.schlag + 0.1} bis={M.kanister} text={`+${Math.round(cent)} Cent`} unter={s < M.amt ? 'pro Liter, auf einen Schlag' : 'pro Liter im Schnitt, laut Bundeskartellamt'} farbe={ROT} groesse={180} />
      <Zahl s={s} ab={M.kanister + 0.3} bis={M.chart} text={`+${de(tank)} €`} unter="bei 50 Litern Super E10" farbe={ROT} groesse={190} />
      <Zahl s={s} ab={M.chart + 0.3} bis={M.eis} text={`${de(preis(chartStunde(s)))} €`} unter={`um ${uhr(Math.floor(chartStunde(s) * 4) / 4)} Uhr, Super E5 im Schnitt`} farbe={chartStunde(s) >= 12.02 && chartStunde(s) < 18 ? ROT : NEON} groesse={190} />
      <Zahl s={s} ab={M.eis + 0.35} bis={M.mast} text={`+${Math.round(mix(14.5, 3.2, eisQ))} Cent`} unter={`${uhr(Math.floor(mix(12.25, 18, eisQ) * 4) / 4)} Uhr`} farbe={interpolateColors(eisQ, [0, 0.6, 1], [ROT, WEISS, NEON])} groesse={180} />
      <Zahl s={s} ab={M.mast + 0.35} bis={M.heute - 0.02} text={`${h22}×`} unter="Preisänderungen am Tag, 2025" farbe={ROT} />
      <Zahl s={s} ab={M.heute + 0.14} bis={M.billig} text="unter 10×" unter="seit der 12-Uhr-Regel" farbe={NEON} groesse={170} />
      <Zahl s={s} ab={t(12, 'billiger') - 0.05} bis={M.eher - 0.2} text="Billiger?" groesse={150} />
      <Zahl s={s} ab={M.eher - 0.05} bis={M.forscher} text="Eher nicht." farbe={ROT} groesse={150} />
      <Zahl s={s} ab={M.forscher + 0.4} bis={M.marge - 0.14} text="Marge" unter="Preis ohne Steuern minus Großhandel" groesse={170} />
      <Zahl s={s} ab={M.marge + 0.02} bis={M.fuenf - 0.14} text="Marge ↑" unter="bei Benzin, erste Wochen" farbe={ROT} groesse={170} />
      <Zahl s={s} ab={M.fuenf} bis={M.buss} text="+5 bis 6 Cent" unter="Marge bei Benzin, erste Wochen" farbe={ROT} groesse={138} />
      <Zahl s={s} ab={M.buss + 0.4} bis={M.hundert - 0.17} text="Nicht um 12?" unter="Erhöhung zur falschen Zeit" groesse={140} />
      <Zahl s={s} ab={M.hundert - 0.02} bis={M.tipp} text="100.000 €" unter="höchstes Bußgeld" farbe={ROT} groesse={170} />
      <Zahl s={s} ab={M.vormittag - 0.05} bis={M.vor12 - 0.16} text="Vormittag" farbe={NEON} groesse={160} />
      <Zahl s={s} ab={M.vor12 - 0.02} bis={M.abend} text="vor 12" unter="der günstigste Moment" farbe={NEON} groesse={190} />
      <Zahl s={s} ab={M.abend + 0.4} bis={M.drei} text={uhr(Math.floor(abendUhr * 4) / 4)} unter="oder warten" farbe={abendUhr > 17.9 ? NEON : WEISS} />
      <Zahl s={s} ab={M.dreiCent - 0.05} bis={M.finale} text="+3 Cent" unter="statt +15 Cent" farbe={NEON} groesse={180} />
      <Zahl s={s} ab={M.finale + 0.3} bis={M.kostet - 0.02} text={uhr(lauf(s, M.finale, M.spaet, 11 + 55 / 60, 12, Easing.linear) + (s > M.spaet ? 4.2 / 60 : 0))} unter={s < M.spaet ? 'gleich 12' : 'zu spät'} farbe={s < M.spaet ? WEISS : ROT} />
      <Zahl s={s} ab={M.kostet + 0.14} bis={99} text="+7 €" unter={s < ENDE + 0.2 ? 'bei 50 Litern' : 'Folge finanzneo für mehr.'} farbe={ROT} />
      <Quelle s={s} ab={0.4} bis={M.frage} text="Quelle: Bundeskartellamt, Tipps zum Tanken" />
      <Quelle s={s} ab={M.beleg + 0.3} bis={M.senken} text="Quelle: gesetze-im-internet.de · gilt seit 01.04.2026" />
      <Quelle s={s} ab={M.schlag + 0.3} bis={M.kanister} text="Quelle: Bundeskartellamt, 2. Quartal 2026" />
      <Quelle s={s} ab={M.kanister + 0.3} bis={M.chart} text="Quelle: ADAC, Mai 2026" />
      <Quelle s={s} ab={M.chart + 0.4} bis={M.eis} text="Quelle: Bundeskartellamt, 2. Quartal 2026, Skala ab 2,00 €" />
      <Quelle s={s} ab={M.eis + 0.4} bis={M.mast} text="Quelle: Bundeskartellamt, 2. Quartal 2026" />
      <Quelle s={s} ab={M.mast + 0.4} bis={M.billig} text="Quelle: Bundeskartellamt, 2. Quartal 2025 und August 2026" />
      <Quelle s={s} ab={M.forscher + 0.4} bis={M.buss} text="Quelle: ZEW Discussion Paper, 2026" />
      <Quelle s={s} ab={M.hundert} bis={M.tipp} text="Quelle: KPAnG, § 3" />
      <Quelle s={s} ab={M.dreiCent} bis={M.finale} text="Quelle: Bundeskartellamt, 2. Quartal 2026" />
      <Titel s={s} /><Untertitel s={s} /><Zeichen s={s} />
      <Audio src={img('voiceover.wav')} />
      <Audio src={snd('musik')} volume={0.07} loop />
      <Klang ab={0.02} n="pop" v={0.3} />{[0.3, 0.75, 1.2, 1.65].filter((x) => x < M.sprung - 0.15).map((x) => <Klang key={x} ab={x} n="tick" v={0.25} />)}
      <Klang ab={M.sprung} n="stempel" v={0.45} /><Klang ab={M.sprung + 0.03} n="whoosh" v={0.3} /><Klang ab={M.frage} n="whoosh" v={0.25} />
      {ABSCHNITTE.map((a) => <Klang key={a} ab={a} n="whoosh" v={0.22} />)}
      <Klang ab={M.april} n="stempel" v={0.35} /><Klang ab={M.preisWort} n="tick" v={0.3} /><Klang ab={M.einmal} n="schnipp" v={0.35} /><Klang ab={M.beleg} n="whoosh" v={0.22} />{[0, 1, 2, 3, 4].map((i) => <Klang key={i} ab={M.senken + 0.45 + i * 0.34} n="pop" v={0.28} />)}
      <Klang ab={M.schlag + 0.1} n="stempel" v={0.5} /><Klang ab={M.schlag + 0.39} n="ding" v={0.45} /><Klang ab={M.sieben} n="minus" v={0.35} />
      <Klang ab={M.broeckelt - 0.25} n="minus" v={0.28} /><Klang ab={M.weg} n="ding" v={0.3} />
      {new Array(16).fill(0).map((_, i) => <Klang key={i} ab={M.mast + 0.4 + i * 0.12} n="tick" v={0.16} />)}<Klang ab={M.heute + 0.1} n="pop" v={0.35} />
      <Klang ab={M.eher} n="minus" v={0.32} />{new Array(8).fill(0).map((_, i) => <Klang key={i} ab={M.marge + i * 0.15} n="tick" v={0.22} />)}<Klang ab={M.fuenf} n="pop" v={0.35} />
      <Klang ab={M.hundert} n="stempel" v={0.5} /><Klang ab={M.vor12} n="ding" v={0.35} /><Klang ab={M.achtzehn + 0.2} n="ding" v={0.35} /><Klang ab={M.dreiCent} n="pop" v={0.35} />
      <Klang ab={M.spaet - 0.35} n="ding" v={0.35} /><Klang ab={M.spaet} n="stempel" v={0.5} /><Klang ab={M.sieben2} n="minus" v={0.4} />
    </AbsoluteFill>
  );
};

export const CoverTanken: React.FC = () => {
  const y = 190;
  return (
    <AbsoluteFill style={{background: NACHT}}>
      <Grund s={3} rot={0} nacht={0} leer={0} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <path d={`M540 ${BODEN} V${BODEN - y} H1090 V${BODEN} Z`} fill="#3A0F18" />
        <g transform={`translate(270 ${BODEN}) scale(0.98)`}><Zapfsaeule t={1} blick={0.8} /></g>
        <g transform={`translate(800 ${BODEN - y}) scale(0.98)`}><Zapfsaeule t={1.4} boese={1} /></g>
        <path d={`M0 ${BODEN} H540`} stroke={NEON} strokeWidth={11} /><path d={`M540 ${BODEN} V${BODEN - y} H1080`} stroke={ROT} strokeWidth={11} fill="none" strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', left: 70, right: 40, top: 225, fontFamily: FONT.body, fontWeight: 900, fontSize: 122, lineHeight: 1.06, letterSpacing: '-0.045em', color: WEISS}}>Tank nie<br />kurz nach 12.</div>
      <div style={{position: 'absolute', left: 54, top: 503, fontFamily: FONT.body, fontWeight: 900, fontSize: 88, letterSpacing: '-0.045em', background: NEON, color: '#04140D', padding: '4px 24px 10px', borderRadius: 18}}>Das kostet 7 €.</div>
      <div style={{position: 'absolute', left: 30, width: 480, top: BODEN + 34, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, fontSize: 112, letterSpacing: '-0.05em', color: NEON}}>11:59</div>
      <div style={{position: 'absolute', left: 560, width: 480, top: BODEN + 34, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, fontSize: 112, letterSpacing: '-0.05em', color: ROT}}>12:05</div>
      <div style={{position: 'absolute', left: 30, width: 480, top: BODEN + 162, textAlign: 'center', fontFamily: FONT.body, fontWeight: 700, fontSize: 44, color: 'rgba(244,255,249,0.8)'}}>am günstigsten</div>
      <div style={{position: 'absolute', left: 560, width: 480, top: BODEN + 162, textAlign: 'center', fontFamily: FONT.body, fontWeight: 700, fontSize: 44, color: 'rgba(244,255,249,0.8)'}}>+15 Cent pro Liter</div>
    </AbsoluteFill>
  );
};
void R;
