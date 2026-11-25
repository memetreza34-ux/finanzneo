import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, random, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import Z from './timing.json';
import {Bank, BoerseHinten, BoerseVorn, Buendel, F, Filiale, Haus, Karte, Laeufer, Mond, Motte, Muenze, Schild, Schlaefer, Schluessel, Schwein, Server, Stadt, Waage, Zentralbank} from './Zeichnungen';

// SHORT „Wer verdient an deinem Girokonto?“ (24.11.2026), Stil „Mix 2D“ (von Arman freigegeben).
// Alles selbst gezeichnet (./Zeichnungen.tsx). Feste Zonen: Titel 100–260 · Zahl 300–590 · Bühne 610–1340 (Linie = Boden) ·
// Wort 1405–1500 · Quelle 1520 · Zeichen 1570. Fakten: ./quellen.md

export const FPS = 30;
const img = (n: string) => staticFile(`reels/girokonto-zinsen/${n}`);
const snd = (n: string) => staticFile(`kanal/klang/${n}.wav`);
const NACHT = '#05100B', NEON = '#2CF08F', ROT = '#FF4D5E', WEISS = '#F4FFF9';
const BODEN = 1340;
const BUEHNE = 610;

type Wort = {w: string; s: number; e: number; zeile: number};
const WORTE = Z.worte as Wort[];
const ZEILEN = Z.zeilen as {s: number; e: number}[];
const ENDE = ZEILEN[ZEILEN.length - 1].e;
export const SHORT_GIROKONTO_FRAMES = Math.ceil((ENDE + 1.7) * FPS);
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
const weg = (s: number, t0: number, d = 0.25) => interpolate(s, [t0, t0 + d], [0, 1], {...klemm, easing: Easing.in(Easing.cubic)});
const lauf = (s: number, t0: number, t1: number, a: number, b: number, easing = SANFT) => interpolate(s, [t0, t1], [a, b], {...klemm, easing});
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const euro = (n: number) => Math.round(n).toLocaleString('de-DE');
// Zeichentrick-Schwung: kurz übers Ziel, dann ruhig
const schwung = (s: number, t0: number) => { const d = s - t0; if (d <= 0) return 0; return 1 - Math.exp(-9 * d) * Math.cos(15 * d); };
// Motive bewegen sich „auf Zweiern“ (15 Bilder/s), wie von Hand animiert. Kamera bleibt flüssig.
const zweier = (s: number) => Math.floor(s * 15) / 15;

const M = {
  null0: t(0, 'null'), bank: t(1) - 0.2, zwei: t(1, 'zweieinhalb'), frage: t(2) - 0.15, stapel: t(3) - 0.1, zehn: t(3, 'zehntausend'),
  fahrt: t(4) - 0.05, inBank: t(4, 'geld'), nacht: t(4, 'nacht'), ezb: t(4, 'zentralbank'), park: t(4, 'parken'),
  beleg: t(5) - 0.15, zinsen: t(5, 'zinsen'), jahr: t(6) - 0.15, zwei50: t(6, 'zweihundert'), du: t(7) - 0.12, null1: t(7, 'null'),
  klein: t(8) - 0.2, haus: t(9) - 0.2, bio: t(9, 'billionen'), chart: t(10) - 0.25, halb: t(10, 'halbes'), mitdrin: t(10, 'tagesgeld'),
  waage: t(11) - 0.2, ganz: t(11, 'ganz'), nicht: t(11, 'nicht'), kosten: t(12) - 0.2, filialen: t(12, 'filialen'), karten: t(12, 'karten'), technik: t(12, 'technik'),
  kredit: WORTE.filter((x) => x.zeile === 12 && norm(x.w) === 'und')[1].s - 0.12, kreditWort: t(12, 'kredit'), schlaf: t(13) - 0.2, verdient: t(13, 'verdient'), alltag: t(14) - 0.2, monat: t(14, 'monat'),
  rest: t(15) - 0.2, tg: t(15, 'tagesgeld'), zweiP: t(15, 'zwei'), schwein: t(16) - 0.2, zweihundert: t(16, 'zweihundert'),
  schild: t(17) - 0.2, schutz: t(17, 'hunderttausend'), lauf: t(18) - 0.2, nur: t(18, 'nur'), nichtDich: t(18, 'nicht'), dich: t(18, 'dich'),
};
const ABSCHNITTE = [M.klein, M.haus, M.chart, M.waage, M.kosten, M.kredit, M.schlaf, M.alltag, M.rest, M.schwein, M.schild, M.lauf];

// Weltpositionen auf der Linie
const X = {du: 0, bank: 1040, ezb: 2240};

const kamera = (s: number) => {
  let x = X.du, z = 1;
  x = lauf(s, M.bank, M.bank + 0.5, X.du, X.bank);
  if (s >= M.frage) { x = lauf(s, M.frage, M.frage + 0.55, X.bank, (X.du + X.bank) / 2); z = lauf(s, M.frage, M.frage + 0.55, 1, 0.56); }
  if (s >= M.stapel) { x = lauf(s, M.stapel, M.stapel + 0.5, (X.du + X.bank) / 2, X.du); z = lauf(s, M.stapel, M.stapel + 0.5, 0.56, 1); }
  if (s >= M.fahrt + 0.2) x = lauf(s, M.fahrt + 0.2, M.inBank, X.du, X.bank);
  if (s >= M.nacht + 0.05) x = lauf(s, M.nacht + 0.05, M.ezb + 0.15, X.bank, X.ezb);
  return {x, z};
};

// ─── Grund: ruhige Fläche, leise Stadt, Boden ─────────────────────────────────────────────────────────────
const Grund: React.FC<{s: number; rot: number; nacht: number; leer: number}> = ({s, rot, nacht, leer}) => {
  const k = {x: kamera(s).x + ABSCHNITTE.reduce((a, b) => a + lauf(s, b, b + 0.5, 0, 420), 0) + (s > M.lauf ? (s - M.lauf) * 260 * (1 - rein(s, M.nichtDich, 0.4)) : 0)};
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #040C08 0%, ${NACHT} 40%, #0A2A1C 69.8%, #04100A 69.9%, #030A07 100%)`, overflow: 'hidden'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', opacity: 1 - leer * 0.65}}>
        {new Array(26).fill(0).map((_, i) => <circle key={i} cx={random(`sx${i}`) * 1080} cy={360 + random(`sy${i}`) * 560} r={1.5 + random(`sr${i}`) * 2.4} fill={WEISS} opacity={(0.1 + 0.6 * nacht) * (0.5 + 0.5 * Math.sin(s * 2 + i * 1.7))} />)}
        <g transform={`translate(${-400 - k.x * 0.1} ${BODEN})`}><Stadt seed="fern" breite={2900} farbe="#0B2519" hoch={430} licht={nacht * 0.35} /></g>
        <g transform={`translate(${-300 - k.x * 0.22} ${BODEN})`}><Stadt seed="nah" breite={3900} farbe="#0E3122" hoch={250} licht={nacht * 0.8} /></g>
        <g transform={`translate(940 ${mix(980, 760, nacht)})`} opacity={nacht}><Mond /></g>
      </svg>
      {rot > 0 && <AbsoluteFill style={{opacity: rot, background: 'linear-gradient(180deg, transparent 40%, rgba(120,14,30,0.5) 69.8%, rgba(20,2,6,0.7) 69.9%, transparent 100%)'}} />}
    </AbsoluteFill>
  );
};

const Linie: React.FC<{s: number; rot: number}> = ({s, rot}) => {
  const zeig = lauf(s, 0, 0.55, 0, 1, EXPO);
  const farbe = rot > 0.5 ? ROT : s < M.bank ? '#DDEBE4' : NEON;
  const mitte = mix(-120, 1250, c(( s - M.du) / 0.95));
  const ekg = s >= M.du && s < M.null1 + 0.1;
  const pts: string[] = [];
  for (let x = -10; x <= 1090 * zeig; x += 5) {
    const d = (x - mitte) / 34;
    const y = ekg && Math.abs(d) < 3 ? -Math.sin(d * 1.05) * Math.exp(-d * d * 0.5) * 92 : 0;
    pts.push(`${x},${(BODEN + y).toFixed(1)}`);
  }
  const d = 'M' + pts.join('L');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <path d={d} fill="none" stroke={farbe} strokeWidth={26} opacity={0.16} style={{filter: 'blur(10px)'}} />
      <path d={d} fill="none" stroke={farbe} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
const c = (x: number) => Math.min(1, Math.max(0, x));

// ─── Zahl-Zone: immer dieselbe Stelle, immer allein ───────────────────────────────────────────────────────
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

// ─── Bühne ────────────────────────────────────────────────────────────────────────────────────────────────
const Geldboerse: React.FC<{s: number; ab: number; offenAb: number; motteAb?: number; puff?: number}> = ({s, ab, offenAb, motteAb, puff}) => {
  const z = zweier(s);
  const a = schwung(z, ab), o = schwung(z, offenAb);
  const huepf = Math.max(0, 1 - Math.abs(a - 1) * 0) * (1 - c(a));
  const wank = Math.sin(z * 3.1) * 0.8;
  const fl = motteAb === undefined ? -1 : s - motteAb;
  const hoch = c(fl / 0.45), ab2 = Math.max(0, fl - 0.75);
  const mx = fl < 0 ? 0 : Math.sin(fl * 5) * 46 + ab2 * ab2 * 300, my = fl < 0 ? 0 : -170 - (1 - (1 - hoch) * (1 - hoch)) * 262 + Math.sin(fl * 8) * 14 * hoch;
  return (
    <g transform={`translate(0 ${-huepf * 220}) rotate(${wank}) scale(${1 + (1 - a) * 0.12} ${0.72 + 0.28 * a})`}>
      <BoerseHinten offen={c(o * 1) + Math.max(0, o - 1)} />
      {fl >= 0 && fl < 2.4 && <g transform={`translate(${mx} ${my}) rotate(${Math.sin(fl * 4.2 + 1) * 16})`}><Motte schlag={Math.sin(zweier(s) * 34)} s={0.92} /></g>}
      <BoerseVorn offen={o} />
      {puff !== undefined && s > puff && s < puff + 0.8 && new Array(7).fill(0).map((_, i) => {
        const d = c((z - puff) / 0.8), w = -150 + i * 50;
        return <circle key={i} cx={w * (1 + d * 0.3)} cy={-330 - d * (60 + random(`p${i}`) * 70)} r={(8 + random(`q${i}`) * 16) * (0.5 + d * 0.9)} fill="#C9B79A" opacity={Math.min(1, d * 5) * (1 - d) * 0.5} />;
      })}
    </g>
  );
};

const Stapel: React.FC<{s: number}> = ({s}) => {
  const n = 10, z = zweier(s);
  const zus = lauf(s, M.fahrt - 0.05, M.fahrt + 0.22, 0, 1);
  if (zus >= 1) return null;
  return (
    <g>
      {new Array(n).fill(0).map((_, i) => {
        const ab = M.zehn - 0.46 + i * 0.075;
        if (z < ab) return null;
        const f = c((z - ab) / 0.14);
        const land = c((z - ab - 0.14) / 0.2);
        const y = -i * 52 - (1 - f * f) * 700 + zus * i * 52;
        const q = land > 0 && land < 1 ? Math.sin(land * Math.PI) * 0.1 : 0;
        return <g key={i} transform={`translate(0 ${y}) scale(${1 + q} ${1 - q})`}><Buendel i={i} /></g>;
      })}
    </g>
  );
};

const Reise: React.FC<{s: number}> = ({s}) => {
  if (s < M.fahrt + 0.15 || s > M.park + 0.35) return null;
  let x = lauf(s, M.fahrt + 0.2, M.inBank + 0.02, X.du, X.bank);
  let y = 0, g = 1;
  if (s > M.inBank + 0.02 && s < M.nacht + 0.1) g = 1 - rein(s, M.inBank + 0.02, 0.15);
  if (s >= M.nacht + 0.1) { x = lauf(s, M.nacht + 0.1, M.park - 0.06, X.bank, X.ezb); g = rein(s, M.nacht + 0.1, 0.15) * (1 - rein(s, M.park - 0.06, 0.2)); }
  const lauft = (s > M.fahrt + 0.2 && s < M.inBank) || (s > M.nacht + 0.1 && s < M.park - 0.06);
  if (lauft) y = -Math.abs(Math.sin(zweier(s) * 11)) * 44;
  return (
    <g transform={`translate(${x} ${y}) scale(${g * 1.05}) rotate(${lauft ? Math.sin(zweier(s) * 11) * 6 : 0})`}>
      {lauft && [0, 1, 2].map((i) => <path key={i} d={`M${-210 - i * 18} ${-14 - i * 17} h${-70 + i * 12}`} stroke={NEON} strokeWidth={7} strokeLinecap="round" opacity={0.8 - i * 0.2} />)}
      <Buendel i={3} />
    </g>
  );
};

const Welt: React.FC<{s: number}> = ({s}) => {
  const k = kamera(s), z = zweier(s);
  const bankAuf = c((z - M.bank - 0.05) / 0.62), bankLicht = lauf(s, M.zwei - 0.1, M.zwei + 0.25, 0, 1);
  const schluck = s > M.inBank && s < M.inBank + 0.4 ? Math.sin(c((z - M.inBank) / 0.4) * Math.PI) : 0;
  const ezbAuf = c((z - M.nacht - 0.15) / 0.7), ezbLicht = lauf(s, M.ezb + 0.1, M.park + 0.3, 0, 1);
  const park = s > M.park && s < M.park + 0.45 ? Math.sin(c((z - M.park) / 0.45) * Math.PI) : 0;
  const raus = weg(s, M.beleg - 0.12, 0.28);
  const boerseDa = s < M.zehn - 0.4;
  const boerseWeg = weg(s, M.zehn - 0.6, 0.2);
  if (s > M.beleg + 0.25) return null;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', clipPath: `inset(${BUEHNE}px 0 ${1920 - BODEN}px 0)`}}>
      <g transform={`translate(540 ${BODEN + raus * 760}) scale(${k.z}) translate(${-k.x} 0)`}>
        {boerseDa && <g transform={`translate(${X.du} 0) scale(1.5) scale(${1 - boerseWeg} ${1 - boerseWeg})`}><Geldboerse s={s} ab={-0.3} offenAb={t(0, 'bekommst')} puff={M.null0} /></g>}
        <g transform={`translate(${X.du} 0) scale(1.3)`}><Stapel s={s} /></g>
        {s > M.bank && <g transform={`translate(${X.bank} 0) scale(1.13)`}><Bank auf={bankAuf} licht={bankLicht} druck={schluck} t={s} />
          {/* Münzen fliegen bei 2,5 % in die Tür */}
          {[0, 1, 2, 3, 4].map((i) => { const ab = M.zwei - 0.12 + i * 0.11, d = c((z - ab) / 0.42); if (d <= 0 || d >= 1) return null;
            const von = i % 2 ? 430 : -430; return <g key={i} transform={`translate(${mix(von, 0, d)} ${-160 - Math.sin(d * Math.PI) * 210})`}><Muenze r={36} dreh={Math.cos(z * 13 + i)} /></g>; })}</g>}
        {s > M.nacht && <g transform={`translate(${X.ezb} 0) scale(1.06)`}><Zentralbank auf={ezbAuf} licht={ezbLicht} druck={park} /></g>}
        <Reise s={s} />
      </g>
    </svg>
  );
};

// Beleg (deutsch, ecb.europa.eu) steht allein in der Bühne
const Beleg: React.FC<{s: number}> = ({s}) => {
  if (s < M.beleg || s > M.jahr + 0.3) return null;
  const k = rein(s, M.beleg + 0.05, 0.5), r = weg(s, M.jahr, 0.22);
  const B = 960, f = B / 800, H = 380 * f;
  const m = [[462, 238, 298], [22, 278, 736], [22, 318, 252]];
  const p = lauf(s, M.beleg + 0.35, M.zinsen + 0.05, 0, 3, Easing.linear);
  return (
    <div style={{position: 'absolute', left: 60, top: 735, width: B, height: H, translate: `${r * -1100 + (1 - k) * 1100}px 0`, rotate: `${(1 - k) * 4}deg`, scale: String(1 + c((s - M.beleg) / 1.8) * 0.03 - 0.02)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 20, overflow: 'hidden', border: `6px solid ${F.k}`, boxSizing: 'border-box', background: 'white'}}>
        <Img src={img('beleg-ezb-de.png')} style={{width: B, marginLeft: -6, marginTop: -6, display: 'block'}} />
        <div style={{position: 'absolute', right: 0, top: 90 * f, width: 64 * f, height: 60 * f, background: 'white'}} />
        {m.map(([x, y, w], i) => <div key={i} style={{position: 'absolute', left: x * f - 6, top: y * f - 6, width: w * f * c(p - i), height: 37 * f, background: 'rgba(44,240,143,0.5)', mixBlendMode: 'multiply'}} />)}
      </div>
    </div>
  );
};

// 12 Monate: Zinsen wachsen als Münztreppe auf der Linie
const Treppe: React.FC<{s: number}> = ({s}) => {
  if (s < M.jahr || s > M.du + 0.35) return null;
  const z = zweier(s), r = weg(s, M.du - 0.12, 0.24);
  const monate = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  const ab0 = M.jahr + 0.2, bis = M.zwei50 + 0.5, schritt = (bis - ab0) / 12;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <defs><clipPath id="ueberBoden"><rect x={0} y={BUEHNE} width={1080} height={BODEN - BUEHNE} /></clipPath></defs>
      <g clipPath="url(#ueberBoden)">
        {monate.map((_, i) => {
          const a = schwung(z, ab0 + i * schritt);
          const h = (i + 1) * 45 * a * (1 - r);
          if (h < 1) return null;
          const x = 96 + i * 75;
          return (
            <g key={i}>
              <rect x={x} y={BODEN - h} width={60} height={h + 10} rx={9} fill={i === 11 ? NEON : F.h} stroke={F.k} strokeWidth={6} />
              <rect x={x + 40} y={BODEN - h + 4} width={17} height={Math.max(0, h)} rx={4} fill={F.m} />
              <rect x={x + 9} y={BODEN - h + 10} width={8} height={Math.max(0, h - 18)} rx={4} fill={F.mint} opacity={0.85} />
            </g>
          );
        })}
      </g>
      {(() => {
        const p = c((z - ab0) / (12 * schritt)) * 11, i = Math.floor(p), fr = p - i;
        const x = 126 + (i + fr) * 75, y = BODEN - (i + 1 + fr) * 45 - 50 - Math.sin(fr * Math.PI) * 26;
        return s > ab0 && r < 0.4 ? <g transform={`translate(${x} ${y})`}><Muenze r={42} dreh={Math.cos(z * 6)} /></g> : null;
      })()}
      {monate.map((m, i) => <text key={i} x={126 + i * 75} y={BODEN + 48} textAnchor="middle" fontFamily={FONT.body} fontWeight={700} fontSize={28} fill="rgba(244,255,249,0.65)" opacity={rein(s, M.jahr + 0.1, 0.3) * (1 - r)}>{m}</text>)}
    </svg>
  );
};

@@SZENEN@@
// ─── Kopf, Wort, Zeichen ──────────────────────────────────────────────────────────────────────────────────
const Titel: React.FC<{s: number}> = ({s}) => {
  const k = rein(s, -0.5, 0.4), m = rein(s, 0.1, 0.45);
  return (
    <div style={{position: 'absolute', left: 64, top: 100, fontFamily: FONT.body, fontWeight: 900, fontSize: 68, lineHeight: 1.14, letterSpacing: '-0.035em', color: WEISS, opacity: k, translate: `${(1 - k) * -60}px 0`}}>
      Wer verdient an<br />
      <span style={{position: 'relative', display: 'inline-block', padding: '0 16px', marginLeft: -16}}>
        <span style={{position: 'absolute', inset: '2px 0', background: NEON, borderRadius: 10, transformOrigin: 'left', scale: `${m} 1`}} />
        <span style={{position: 'relative', color: m > 0.5 ? '#04140D' : WEISS}}>deinem Girokonto?</span>
      </span>
    </div>
  );
};

const GRUEN = new Set(['zweieinhalb', 'zehntausend', 'zinsen', 'zweihundertfünfzig', 'zentralbank', 'nacht']);
const ERSATZ: Record<string, string> = {zweieinhalb: '2,5 Prozent', zehntausend: '10.000', zweihundertfünfzig: '250'};
type Gruppe = {worte: Wort[]; s: number; e: number};
const GRUPPEN: Gruppe[] = (() => {
  const out: Gruppe[] = [];
  let g: Wort[] = [];
  const zu = () => { if (g.length) out.push({worte: g, s: g[0].s, e: g[g.length - 1].e}); g = []; };
  WORTE.forEach((w, i) => {
    if (g.length && g[0].zeile !== w.zeile) zu();
    if (g.length && [...g, w].reduce((a, x) => a + (ERSATZ[norm(x.w)] ?? x.w).length + 1, 0) > 22) zu();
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
        const farbe = GRUEN.has(n) ? NEON : n === 'null' ? ROT : WEISS;
        return <span key={i} style={{opacity: k, translate: `0 ${(1 - k) * 18}px`, color: farbe}}>{ERSATZ[n] ? ERSATZ[n] + punkt : w.w}</span>;
      })}
    </div>
  );
};

const Zeichen: React.FC<{s: number}> = ({s}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 1570, textAlign: 'center', fontFamily: FONT.body, fontWeight: 800, fontSize: 34, color: 'rgba(244,255,249,0.85)', opacity: rein(s, 0.3, 0.6)}}>finanz<span style={{color: NEON}}>neo</span></div>
);

const Klang: React.FC<{ab: number; n: string; v?: number}> = ({ab, n, v = 0.4}) => <Sequence from={Math.max(0, Math.round(ab * FPS))} durationInFrames={90} layout="none"><Audio src={snd(n)} volume={v} /></Sequence>;

export const MusterMix2D: React.FC = () => {
  const s = useCurrentFrame() / FPS;
  const rot = rein(s, M.du, 0.3);
  const nacht = lauf(s, M.nacht - 0.15, M.nacht + 0.5, 0, 1) * (1 - lauf(s, M.beleg - 0.1, M.beleg + 0.3, 0, 1));
  const leer = rein(s, M.beleg, 0.4);
  const proz = lauf(s, M.zwei - 0.08, M.zwei + 0.4, 0, 2.5, EXPO);
  const gefallen = Math.min(10, Math.max(0, Math.floor((zweier(s) - (M.zehn - 0.46 + 0.14)) / 0.075) + 1));
  const uhr = lauf(s, M.nacht + 0.1, M.park + 0.25, 22, 30, Easing.linear);
  const zins = Math.min(250, Math.max(0, Math.floor(c((zweier(s) - M.jahr - 0.2) / (M.zwei50 + 0.5 - M.jahr - 0.2)) * 12)) * (250 / 12));
  return (
    <AbsoluteFill style={{background: NACHT}}>
      <Grund s={s} rot={rot} nacht={nacht} leer={leer} />
      <Welt s={s} />
      <Treppe s={s} />
      <Schluss s={s} />
      <Linie s={s} rot={rot} />
      <Beleg s={s} />
      <Zahl s={s} ab={M.null0} bis={M.bank} text="0 %" unter="bekommst du" />
      <Zahl s={s} ab={M.zwei - 0.08} bis={M.frage} text={`${proz.toFixed(1).replace('.', ',')} %`} unter="bekommt die Bank" farbe={NEON} />
      <Zahl s={s} ab={M.frage + 0.3} bis={M.stapel} text="0 %" unter="du" links={0} breite={540} groesse={150} farbe={ROT} />
      <Zahl s={s} ab={M.frage + 0.42} bis={M.stapel} text="2,5 %" unter="deine Bank" links={540} breite={540} groesse={150} farbe={NEON} />
      <Zahl s={s} ab={M.zehn - 0.32} bis={M.nacht - 0.14} text={`${euro(gefallen * 1000)} €`} unter={s < M.inBank ? 'auf deinem Konto' : 'bei deiner Bank'} groesse={190} />
      <Zahl s={s} ab={M.nacht + 0.02} bis={M.beleg - 0.05} text={`${String(Math.floor(uhr) % 24).padStart(2, '0')}:${String(Math.floor((uhr % 1) * 60)).padStart(2, '0')}`} unter="über Nacht geparkt" groesse={190} />
      <Zahl s={s} ab={M.beleg + 0.12} bis={M.jahr} text="2,50 %" unter="Einlagenzins der EZB für Banken" farbe={NEON} groesse={190} />
      <Zahl s={s} ab={M.jahr + 0.2} bis={M.du} text={`+${euro(zins)} €`} unter="10.000 € × 2,5 % im Jahr" farbe={NEON} groesse={200} />
      <Zahl s={s} ab={M.null1 - 0.03} bis={99} text="0 €" unter="für dich" farbe={ROT} />
      {leer > 0 && s < M.jahr + 0.1 && <div style={{position: 'absolute', left: 0, right: 0, top: BODEN + 18, textAlign: 'center', fontFamily: FONT.body, fontWeight: 600, fontSize: 25, color: 'rgba(244,255,249,0.55)', opacity: rein(s, M.beleg + 0.3, 0.3)}}>Quelle: EZB, gültig seit 16.09.2026</div>}
      <Titel s={s} />
      <Untertitel s={s} />
      <Zeichen s={s} />
      <Audio src={img('voiceover.wav')} />
      <Audio src={snd('musik')} volume={0.07} loop />
      <Klang ab={0.05} n="pop" v={0.3} /><Klang ab={M.null0} n="minus" v={0.35} />
      <Klang ab={M.bank} n="whoosh" v={0.3} /><Klang ab={M.zwei} n="ding" v={0.3} />
      <Klang ab={M.frage} n="whoosh" v={0.25} /><Klang ab={M.stapel} n="whoosh" v={0.2} />
      {new Array(10).fill(0).map((_, i) => <Klang key={i} ab={M.zehn - 0.32 + i * 0.075} n="tick" v={0.22} />)}
      <Klang ab={M.fahrt + 0.2} n="whoosh" v={0.25} /><Klang ab={M.inBank} n="pop" v={0.4} /><Klang ab={M.park} n="pop" v={0.4} />
      <Klang ab={M.beleg} n="whoosh" v={0.25} /><Klang ab={M.zinsen - 0.2} n="schnipp" v={0.3} />
      {new Array(12).fill(0).map((_, i) => <Klang key={i} ab={M.jahr + 0.2 + i * ((M.zwei50 + 0.5 - M.jahr - 0.2) / 12)} n="tick" v={0.2} />)}
      <Klang ab={M.zwei50 + 0.5} n="ding" v={0.4} /><Klang ab={M.du} n="minus" v={0.35} /><Klang ab={M.null1} n="stempel" v={0.45} />
    </AbsoluteFill>
  );
};
