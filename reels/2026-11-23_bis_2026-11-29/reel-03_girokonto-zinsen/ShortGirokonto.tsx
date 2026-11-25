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

// Eine Szene fährt von rechts auf die Linie und nach links wieder hinaus. Nie zwei gleichzeitig in der Mitte.
const Szene: React.FC<{s: number; ab: number; bis: number; children: React.ReactNode}> = ({s, ab, bis, children}) => {
  if (s < ab + 0.1 || s > bis + 0.12) return null;
  const k = lauf(s, ab + 0.1, ab + 0.5, 0, 1, EXPO), r = weg(s, bis - 0.12, 0.22);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', clipPath: `inset(${BUEHNE}px 0 ${1920 - BODEN}px 0)`}}>
      <g transform={`translate(${540 + (1 - k) * 1150 - r * 1150} ${BODEN})`}>{children}</g>
    </svg>
  );
};
const Auf: React.FC<{s: number; ab: number; x?: number; g?: number; children: React.ReactNode}> = ({s, ab, x = 0, g = 1, children}) => {
  const a = schwung(zweier(s), ab);
  if (a <= 0.01) return null;
  return <g transform={`translate(${x} 0) scale(${g * (1 + (1 - a) * 0.25)} ${g * a})`}>{children}</g>;
};

// Null: leere Geldbörse mit Motte
const Null: React.FC<{s: number}> = ({s}) => {
  if (s < M.du + 0.14 || s > M.klein + 0.3) return null;
  const r = weg(s, M.klein - 0.1, 0.22);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', clipPath: `inset(${BUEHNE}px 0 ${1920 - BODEN}px 0)`}}>
      <g transform={`translate(${540 - r * 1150} ${BODEN}) scale(1.32)`}><Geldboerse s={s} ab={M.du + 0.14} offenAb={M.null1 - 0.12} motteAb={M.null1 - 0.05} puff={M.null1} /></g>
    </svg>
  );
};

// „Kleingeld“: eine Münze rollt durchs Bild
const Kleingeld: React.FC<{s: number}> = ({s}) => {
  if (s < M.klein || s > M.haus + 0.2) return null;
  const d = c((s - M.klein - 0.05) / (M.haus - M.klein + 0.1));
  const x = mix(-180, 1260, 0.5 + 0.5 * Math.sign(d - 0.5) * Math.pow(Math.abs(d - 0.5) * 2, 1.35));
  const R = 190;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', clipPath: `inset(${BUEHNE}px 0 ${1920 - BODEN}px 0)`}}>
      <g transform={`translate(${x} ${BODEN - R}) rotate(${(x / R) * 57.3})`}><Muenze r={R - 4} /></g>
    </svg>
  );
};

// Haushalte: Straße fährt vorbei, aus jedem Haus steigen Münzen
const Haushalte: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s);
  return (
    <Szene s={s} ab={M.haus} bis={M.chart}>
      <g transform={`translate(${-(s - M.haus) * 120} 0)`}>
        {new Array(9).fill(0).map((_, i) => {
          const x = -420 + i * 270;
          return (
            <g key={i} transform={`translate(${x} 0) scale(1.28)`}>
              {[0, 1, 2].map((j) => { const p = ((z - M.haus) * 0.75 + j / 3 + random(`hm${i}`)) % 1; if (z < M.haus + 0.35) return null; return <g key={j} transform={`translate(${45 + Math.sin(p * 6 + i) * 10} ${-[190, 240, 170, 215][i % 4] - 90 - p * 190})`} opacity={p < 0.75 ? 1 : (1 - p) * 4}><Muenze r={24} dreh={Math.cos(z * 9 + i + j)} /></g>; })}
              <Haus art={i % 4} auf={c((z - M.haus - 0.05 - i * 0.06) / 0.4)} licht={c((s - M.haus - 0.5) * 1.2)} />
            </g>
          );
        })}
      </g>
    </Szene>
  );
};

// Echter Chart: EZB-Einlagenzins gegen Durchschnittszins der Haushalte (Bundesbank SUD101)
const EZB_STUFEN: [number, number][] = [[2022.565, 0], [2022.704, 0.75], [2022.838, 1.5], [2022.972, 2], [2023.107, 2.5], [2023.222, 3], [2023.356, 3.25], [2023.47, 3.5], [2023.586, 3.75], [2023.72, 4], [2024.448, 3.75], [2024.716, 3.5], [2024.811, 3.25], [2024.964, 3], [2025.098, 2.75], [2025.194, 2.5], [2025.31, 2.25], [2025.444, 2], [2026.46, 2.25], [2026.708, 2.5]];
const HAUSHALT = [0.0, 0.01, 0.01, 0.02, 0.07, 0.09, 0.12, 0.17, 0.22, 0.3, 0.34, 0.41, 0.51, 0.55, 0.56, 0.59, 0.6, 0.62, 0.58, 0.6, 0.6, 0.6, 0.59, 0.58, 0.58, 0.57, 0.56, 0.54, 0.56, 0.56, 0.52, 0.52, 0.5, 0.51, 0.47, 0.43, 0.43, 0.44, 0.43, 0.43, 0.44, 0.43, 0.45, 0.47, 0.48, 0.48, 0.51, 0.5, 0.51, 0.52]; // 2022-08 … 2026-09
const Chart: React.FC<{s: number}> = ({s}) => {
  if (s < M.chart + 0.12 || s > M.waage + 0.12) return null;
  const k = rein(s, M.chart + 0.12, 0.3), r = weg(s, M.waage - 0.12, 0.22);
  const X0 = 96, X1 = 800, J0 = 2022.56, J1 = 2026.75;
  const px = (j: number) => X0 + ((j - J0) / (J1 - J0)) * (X1 - X0), py = (v: number) => BODEN - v * 150;
  const bis = lauf(s, M.chart + 0.35, M.halb + 0.5, J0, J1, Easing.inOut(Easing.quad));
  const hp: [number, number][] = HAUSHALT.map((v, i) => [2022 + (7 + i + 1) / 12 - 0.04, v] as [number, number]).filter(([j]) => j <= bis);
  let ezb = 'M' + px(J0) + ',' + py(0), ve = 0;
  for (const [j, v] of EZB_STUFEN) { if (j > bis) break; ezb += `H${px(j).toFixed(1)}V${py(v).toFixed(1)}`; ve = v; }
  ezb += `H${px(bis).toFixed(1)}`;
  const vh = hp.length ? hp[hp.length - 1][1] : 0;
  const hl = 'M' + px(J0) + ',' + py(0) + hp.map(([j, v]) => `L${px(j).toFixed(1)},${py(v).toFixed(1)}`).join('');
  const flaeche = ezb + [...hp].reverse().map(([j, v]) => `L${px(j).toFixed(1)},${py(v).toFixed(1)}`).join('') + 'Z';
  const de = (v: number) => v.toFixed(2).replace('.', ',');
  const puls = 1 + 0.12 * Math.sin(s * 8);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', opacity: k, translate: `${-r * 1150}px 0`}}>
      {[1, 2, 3, 4].map((v) => <g key={v}><line x1={X0} x2={X1} y1={py(v)} y2={py(v)} stroke="rgba(244,255,249,0.1)" strokeWidth={2} /><text x={X0 - 16} y={py(v) + 9} textAnchor="end" fontFamily={FONT.body} fontWeight={700} fontSize={26} fill="rgba(244,255,249,0.55)">{v}</text></g>)}
      {[2023, 2024, 2025, 2026].map((j) => <text key={j} x={px(j)} y={BODEN + 46} textAnchor="middle" fontFamily={FONT.body} fontWeight={700} fontSize={26} fill="rgba(244,255,249,0.6)">{j}</text>)}
      <path d={flaeche} fill={NEON} opacity={0.12} />
      <path d={ezb} fill="none" stroke={F.k} strokeWidth={17} strokeLinejoin="round" /><path d={ezb} fill="none" stroke={NEON} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
      <path d={hl} fill="none" stroke={F.k} strokeWidth={17} strokeLinejoin="round" /><path d={hl} fill="none" stroke={ROT} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={px(bis)} cy={py(ve)} r={15 * puls} fill={NEON} stroke={F.k} strokeWidth={6} />
      <circle cx={px(bis)} cy={py(vh)} r={15 * puls} fill={ROT} stroke={F.k} strokeWidth={6} />
      <g fontFamily={FONT.body} transform={`translate(${px(bis) + 30} 0)`} opacity={c((ve - vh - 0.55) * 2.2)}>
        <text y={py(ve) - 2} fontWeight={900} fontSize={46} fill={NEON}>{de(ve)} %</text><text y={py(ve) + 34} fontWeight={700} fontSize={27} fill="rgba(244,255,249,0.75)">Bank bei EZB</text>
        <text y={py(vh) - 2} fontWeight={900} fontSize={46} fill={ROT}>{de(vh)} %</text><text y={py(vh) + 34} fontWeight={700} fontSize={27} fill="rgba(244,255,249,0.75)">Haushalte</text>
      </g>
    </svg>
  );
};

const WaageSzene: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s);
  const d = z - M.nicht;
  const kipp = d < 0 ? -0.8 + 0.06 * Math.sin(z * 5) : -0.15 - 0.65 * Math.exp(-3.2 * d) * Math.cos(9 * d);
  return (
    <Szene s={s} ab={M.waage} bis={M.kosten}>
      <g transform="scale(1.16)"><Waage kipp={kipp}
        links={<g><g transform="translate(-38 -32)"><Muenze r={38} /></g><g transform="translate(38 -32)"><Muenze r={38} /></g><g transform="translate(0 -92)"><Muenze r={38} /></g></g>}
        rechts={d > -0.05 ? <g transform={`translate(0 ${-Math.max(0, 1 - (d + 0.05) / 0.16) * 300}) scale(0.5)`}><Filiale /></g> : null} /></g>
    </Szene>
  );
};

const Kosten: React.FC<{s: number}> = ({s}) => (
  <Szene s={s} ab={M.kosten} bis={M.kredit}>
    <Auf s={s} ab={M.kosten + 0.3} x={-325} g={1.08}><Filiale /></Auf>
    <Auf s={s} ab={M.karten - 0.05} x={20} g={1.02}><Karte /></Auf>
    <Auf s={s} ab={M.technik - 0.05} x={340} g={1.2}><Server t={s} /></Auf>
  </Szene>
);

const Kredit: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s);
  const d = c((z - M.kreditWort + 0.25) / 0.45);
  return (
    <Szene s={s} ab={M.kredit} bis={M.schlaf}>
      <g transform="translate(-290 0) scale(0.66)"><Bank auf={1} licht={1} t={s} druck={d > 0 && d < 0.4 ? Math.sin(d * 7.8) * 0.8 : 0} /></g>
      <g transform="translate(300 0) scale(1.75)"><Haus art={2} auf={c((z - M.kredit - 0.3) / 0.4)} licht={c((d - 0.8) * 5)} /></g>
      {d > 0 && d < 1 && <g transform={`translate(${mix(-290, 300, d)} ${-120 - Math.sin(d * Math.PI) * 330}) rotate(${d * 360}) scale(0.62)`}><g transform="translate(0 26)"><Buendel i={2} /></g></g>}
    </Szene>
  );
};

const Schlaf: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s);
  return (
    <Szene s={s} ab={M.schlaf} bis={M.alltag}>
      <g transform="translate(-60 0) scale(1.38)"><Schlaefer t={z} /></g>
      {[0, 1, 2].map((i) => { const p = ((z - M.schlaf) * 0.55 + i / 3) % 1; return <text key={i} x={250 + p * 150 + Math.sin(p * 7) * 18} y={-330 - p * 330} fontFamily={FONT.body} fontWeight={900} fontSize={60 + p * 70} fill={F.mint} stroke={F.k} strokeWidth={7} paintOrder="stroke" opacity={p < 0.12 ? p * 8 : 1 - Math.max(0, p - 0.65) / 0.35}>z</text>; })}
      {[0, 1, 2, 3, 4].map((i) => { const p = c((z - M.verdient - i * 0.22) / 0.6); return p <= 0 || p >= 1 ? null : <g key={i} transform={`translate(${mix(150, 660, p)} ${-120 - Math.abs(Math.sin(p * 9)) * 150 * (1 - p * 0.5) + 70})`}><Muenze r={46} dreh={Math.cos(z * 12 + i)} /></g>; })}
    </Szene>
  );
};

// Alltag: 2 von 10 Bündeln springen in die Geldbörse
const sprungBahn = (p: number, x0: number, y0: number, x1: number, y1: number, h: number) => ({x: mix(x0, x1, p), y: mix(y0, y1, p) - Math.sin(p * Math.PI) * h});
const Alltag: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s);
  const p = (i: number) => c((z - M.monat + 0.3 - i * 0.2) / 0.42);
  return (
    <Szene s={s} ab={M.alltag} bis={M.rest}>
      <g transform="translate(-250 0) scale(0.92)"><BoerseHinten offen={1} /></g>
      {[9, 8].map((i, n) => { const q = p(n); if (q >= 1) return null; const b = sprungBahn(q, 270, -i * 52, -250, -190, 190); return <g key={i} transform={`translate(${b.x} ${b.y}) scale(${mix(0.98, 0.8, q)}) rotate(${-q * 180 + (q > 0.5 ? 180 : 0)})`}><Buendel i={i} /></g>; })}
      <g transform={`translate(-250 0) scale(${0.92 * (1 + 0.03 * Math.sin(c(p(0)) * Math.PI))} 0.92)`}><BoerseVorn offen={1} /></g>
      {new Array(8).fill(0).map((_, i) => <g key={i} transform={`translate(270 ${-i * 52}) scale(0.98)`}><Buendel i={i} /></g>)}
    </Szene>
  );
};

// Rest: 8 Bündel springen ins Sparschwein
const Rest: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s);
  const p = (i: number) => c((z - M.tg + 0.35 - i * 0.12) / 0.36);
  const schluck = new Array(8).fill(0).reduce((a: number, _, i) => { const d = z - (M.tg - 0.35 + i * 0.12 + 0.36); return Math.max(a, d > 0 && d < 0.14 ? 1 - d / 0.14 : 0); }, 0) as number;
  return (
    <Szene s={s} ab={M.rest} bis={M.schwein}>
      {new Array(8).fill(0).map((_, k) => { const i = 7 - k, q = p(k); if (q >= 1) return null; const b = sprungBahn(q, -300, -i * 52, 190, -360, 210); return <g key={i} transform={`translate(${b.x} ${b.y}) scale(${mix(0.98, 0.32, q)})`}><Buendel i={i} /></g>; })}
      <g transform="translate(190 0) scale(1.16)"><Schwein huepf={schluck} zwinkern={s > M.zweiP ? 1 : 0} /></g>
    </Szene>
  );
};

const SchweinAllein: React.FC<{s: number}> = ({s}) => {
  const z = zweier(s);
  let h = 0;
  return (
    <Szene s={s} ab={M.schwein} bis={M.schild}>
      {new Array(8).fill(0).map((_, i) => { const ab = M.zweihundert - 0.35 + i * 0.13, d = c((z - ab) / 0.34); if (z - ab > 0.34 && z - ab < 0.46) h = 1; return d <= 0 || d >= 1 ? null : <g key={i} transform={`translate(${Math.sin(i * 2) * 26 * (1 - d)} ${mix(-720, -420, d * d)})`}><Muenze r={44} dreh={Math.cos(z * 10 + i)} /></g>; })}
      <g transform="scale(1.42)"><Schwein huepf={h} zwinkern={s > M.zweihundert + 0.5 ? 1 : 0} /></g>
    </Szene>
  );
};

const SchildSzene: React.FC<{s: number}> = ({s}) => {
  const a = schwung(zweier(s), M.schild + 0.1);
  return (
    <Szene s={s} ab={M.schild} bis={M.lauf}>
      <g transform={`translate(0 ${-30 - Math.sin(zweier(s) * 2.4) * 8}) scale(${1.62 * (0.8 + 0.2 * a)})`}><Schild haken={lauf(s, M.schutz - 0.05, M.schutz + 0.35, 0, 1)} /></g>
    </Szene>
  );
};

const Finale: React.FC<{s: number}> = ({s}) => {
  if (s < M.lauf) return null;
  const z = zweier(s);
  const k = rein(s, M.lauf, 0.45);
  const b = lauf(s, M.nur - 0.1, M.nichtDich + 0.05, 0, 1, EXPO);
  const p = c((z - M.nichtDich - 0.05) / 0.34);
  const drin = z > M.nichtDich + 0.39;
  const gulp = drin ? Math.exp(-5 * (z - M.nichtDich - 0.39)) * Math.sin((z - M.nichtDich - 0.39) * 16 + 1.57) : 0;
  const mitte = drin ? rein(s, M.nichtDich + 0.45, 0.5) : 0;
  const bx = mix(mix(1250, 215, b), 0, mitte), lx = mix(-30, -340, b);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', clipPath: `inset(${BUEHNE}px 0 ${1920 - BODEN}px 0)`}}>
      <g transform={`translate(540 ${BODEN})`}>
        <g transform={`translate(${bx} 0) scale(${mix(0.84, 1.13, mitte)})`}><Bank auf={1} licht={drin ? 1 : 0.25} druck={gulp} t={s} /></g>
        {!drin && <g transform={`translate(${mix(lx - (1 - k) * 900, bx, p)} ${-Math.sin(p * Math.PI) * 150 - p * 70}) scale(${mix(1.18, 0.25, p)})`}>
          <Laeufer t={p > 0 ? 0.4 : z} />
          {p === 0 && [0, 1, 2].map((i) => <path key={i} d={`M${-200 - ((z * 300 + i * 70) % 130)} ${-40 - i * 52} h${-80 + i * 14}`} stroke={NEON} strokeWidth={8} strokeLinecap="round" opacity={0.7} />)}
        </g>}
        {drin && [0, 1, 2, 3, 4, 5].map((i) => { const d = c((z - M.nichtDich - 0.42 - i * 0.05) / 0.7); return d <= 0 || d >= 1 ? null : <g key={i} transform={`translate(${bx + (i - 2.5) * 130 * d} ${-380 - Math.sin(d * Math.PI) * 200 + d * 120})`} opacity={1 - d * d}><Muenze r={34} dreh={Math.cos(z * 11 + i)} /></g>; })}
      </g>
    </svg>
  );
};

// ─── Kopf, Wort, Zeichen ──────────────────────────────────────────────────────────────────────────────────
const KAPITEL: {ab: number; a: string; b: string}[] = [
  {ab: -1, a: 'Wer verdient an', b: 'deinem Girokonto?'}, {ab: M.klein, a: 'Wie viel Geld', b: 'liegt da herum?'}, {ab: M.waage, a: 'Ist das', b: 'Abzocke?'},
  {ab: M.alltag, a: 'Was du', b: 'tun kannst'}, {ab: M.lauf, a: 'Wer verdient an', b: 'deinem Girokonto?'},
];
const Titel: React.FC<{s: number}> = ({s}) => {
  let i = 0;
  while (i + 1 < KAPITEL.length && s >= KAPITEL[i + 1].ab) i++;
  const ab = i === 0 ? -0.5 : KAPITEL[i].ab, k = rein(s, ab, 0.35), m = rein(s, i === 0 ? 0.1 : ab + 0.15, 0.4);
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

const GRUEN = new Set(['zweieinhalb', 'zehntausend', 'zinsen', 'zweihundertfünfzig', 'zentralbank', 'nacht', 'billionen', 'zwei', 'tagesgeld', 'zweihundert', 'hunderttausend', 'geschützt', 'kredit', 'arbeitet']);
const ROTE = new Set(['null', 'halbes', 'abzocke', 'liegen', 'nicht']);
const ERSATZ: Record<string, string> = {zweieinhalb: '2,5 Prozent', zehntausend: '10.000', zweihundertfünfzig: '250', zweihundert: '200', hunderttausend: '100.000'};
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
        const farbe = GRUEN.has(n) ? NEON : ROTE.has(n) && (n !== 'liegen' || w.zeile === 13) && (n !== 'nicht' || w.zeile === 18) ? ROT : WEISS;
        return <span key={i} style={{opacity: k, translate: `0 ${(1 - k) * 18}px`, color: farbe}}>{ERSATZ[n] ? ERSATZ[n] + punkt : w.w}</span>;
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

export const ShortGirokonto: React.FC = () => {
  const s = useCurrentFrame() / FPS;
  const rot = Math.max(rein(s, M.du, 0.3) * (1 - rein(s, M.klein, 0.4)), rein(s, M.nichtDich, 0.35));
  const nacht = lauf(s, M.nacht - 0.15, M.nacht + 0.5, 0, 1) * (1 - lauf(s, M.beleg - 0.1, M.beleg + 0.3, 0, 1));
  const leer = rein(s, M.beleg, 0.4) * (1 - rein(s, M.jahr, 0.4)) + rein(s, M.chart, 0.4) * (1 - rein(s, M.waage, 0.4));
  const proz = lauf(s, M.zwei - 0.08, M.zwei + 0.4, 0, 2.5, EXPO);
  const gefallen = Math.min(10, Math.max(0, Math.floor((zweier(s) - (M.zehn - 0.46 + 0.14)) / 0.075) + 1));
  const uhr = lauf(s, M.nacht + 0.1, M.park + 0.25, 22, 30, Easing.linear);
  const zins = Math.min(250, Math.max(0, Math.floor(c((zweier(s) - M.jahr - 0.2) / (M.zwei50 + 0.5 - M.jahr - 0.2)) * 12)) * (250 / 12));
  const mrd = lauf(s, M.haus + 0.4, M.bio + 0.3, 0, 1931, EXPO);
  const tgz = lauf(s, M.zweihundert - 0.2, M.zweihundert + 0.9, 0, 200, Easing.out(Easing.quad));
  return (
    <AbsoluteFill style={{background: NACHT}}>
      <Grund s={s} rot={rot} nacht={nacht} leer={leer} />
      <Welt s={s} /><Treppe s={s} /><Null s={s} /><Kleingeld s={s} /><Haushalte s={s} /><WaageSzene s={s} /><Kosten s={s} /><Kredit s={s} />
      <Schlaf s={s} /><Alltag s={s} /><Rest s={s} /><SchweinAllein s={s} /><SchildSzene s={s} /><Finale s={s} />
      <Linie s={s} rot={rot} />
      <Beleg s={s} /><Chart s={s} />
      <Zahl s={s} ab={M.null0} bis={M.bank} text="0 %" unter="bekommst du" />
      <Zahl s={s} ab={M.zwei - 0.08} bis={M.frage} text={`${proz.toFixed(1).replace('.', ',')} %`} unter="bekommt die Bank bei der EZB" farbe={NEON} />
      <Zahl s={s} ab={M.frage + 0.3} bis={M.stapel} text="0 %" unter="du" links={0} breite={540} groesse={150} farbe={ROT} />
      <Zahl s={s} ab={M.frage + 0.42} bis={M.stapel} text="2,5 %" unter="deine Bank" links={540} breite={540} groesse={150} farbe={NEON} />
      <Zahl s={s} ab={M.zehn - 0.32} bis={M.nacht - 0.14} text={`${euro(gefallen * 1000)} €`} unter={s < M.inBank ? 'auf deinem Konto' : 'bei deiner Bank'} groesse={190} />
      <Zahl s={s} ab={M.nacht + 0.02} bis={M.beleg - 0.05} text={`${String(Math.floor(uhr) % 24).padStart(2, '0')}:${String(Math.floor((uhr % 1) * 60)).padStart(2, '0')}`} unter="über Nacht geparkt" groesse={190} />
      <Zahl s={s} ab={M.beleg + 0.12} bis={M.jahr} text="2,50 %" unter="Einlagenzins der EZB für Banken" farbe={NEON} groesse={190} />
      <Zahl s={s} ab={M.jahr + 0.2} bis={M.du} text={`+${euro(zins)} €`} unter="10.000 € × 2,5 % im Jahr" farbe={NEON} groesse={200} />
      <Zahl s={s} ab={M.null1 - 0.03} bis={M.klein} text="0 €" unter="für dich" farbe={ROT} />
      <Zahl s={s} ab={M.haus + 0.4} bis={M.chart} text={`${euro(mrd)} Mrd. €`} unter="täglich verfügbar, private Haushalte" farbe={NEON} groesse={138} />
      <Zahl s={s} ab={M.halb - 0.1} bis={M.waage} text="0,52 %" unter={s < M.mitdrin - 0.1 ? 'im Schnitt für dein Geld' : 'Tagesgeld schon mit drin'} farbe={ROT} groesse={190} />
      <Zahl s={s} ab={M.nicht - 0.05} bis={M.kosten} text="Nicht ganz." groesse={140} />
      <Zahl s={s} ab={M.kosten + 0.45} bis={M.kredit} text="Kosten" unter="zahlt die Bank davon" groesse={150} />
      <Zahl s={s} ab={M.kreditWort - 0.35} bis={M.schlaf} text="Kredite" unter="vieles verleiht sie weiter" farbe={NEON} groesse={150} />
      <Zahl s={s} ab={M.verdient - 0.05} bis={M.alltag - 0.1} text="+2,5 %" unter="für die Bank, pro Jahr" farbe={NEON} groesse={190} />
      <Zahl s={s} ab={M.alltag + 0.3} bis={M.rest} text="Girokonto" unter="nur, was du im Monat brauchst" groesse={150} />
      <Zahl s={s} ab={M.rest + 0.3} bis={M.zweiP - 0.2} text="Tagesgeld" unter="für den Rest" farbe={NEON} groesse={150} />
      <Zahl s={s} ab={M.zweiP - 0.04} bis={M.schwein} text="2,1 %" unter="im Schnitt, November 2026" farbe={NEON} />
      <Zahl s={s} ab={M.zweihundert - 0.25} bis={M.schild} text={`+${euro(tgz)} €`} unter="rund, pro Jahr, vor Steuern" farbe={NEON} groesse={200} />
      <Zahl s={s} ab={M.schutz - 0.1} bis={M.lauf} text="100.000 €" unter="geschützt, pro Kunde und Bank" farbe={NEON} groesse={170} />
      <Zahl s={s} ab={M.nichtDich + 0.35} bis={99} text="Nicht für dich." unter="Folge finanzneo für mehr." farbe={ROT} groesse={124} />
      <Quelle s={s} ab={M.zwei} bis={M.frage} text="Quelle: EZB, Einlagenzins seit 16.09.2026" />
      <Quelle s={s} ab={M.beleg + 0.3} bis={M.jahr} text="Quelle: ecb.europa.eu · Zinssatz seit 16.09.2026" />
      <Quelle s={s} ab={M.haus + 0.4} bis={M.chart} text="Quelle: Deutsche Bundesbank, September 2026" />
      <Quelle s={s} ab={M.chart + 0.4} bis={M.waage} text="Quellen: EZB, Deutsche Bundesbank (SUD101)" />
      <Quelle s={s} ab={M.zweiP} bis={M.schwein} text="Quelle: Tagesgeldindex, tagesgeldvergleich.net, 01.11.2026" />
      <Quelle s={s} ab={M.schutz} bis={M.lauf} text="Gesetzliche Einlagensicherung" />
      <Titel s={s} /><Untertitel s={s} /><Zeichen s={s} />
      <Audio src={img('voiceover.wav')} />
      <Audio src={snd('musik')} volume={0.07} loop />
      <Klang ab={0.05} n="pop" v={0.3} /><Klang ab={M.null0} n="minus" v={0.35} /><Klang ab={M.bank} n="whoosh" v={0.3} /><Klang ab={M.zwei} n="ding" v={0.3} />
      <Klang ab={M.frage} n="whoosh" v={0.25} /><Klang ab={M.stapel} n="whoosh" v={0.2} />
      {new Array(10).fill(0).map((_, i) => <Klang key={i} ab={M.zehn - 0.32 + i * 0.075} n="tick" v={0.2} />)}
      <Klang ab={M.fahrt + 0.2} n="whoosh" v={0.25} /><Klang ab={M.inBank} n="pop" v={0.4} /><Klang ab={M.park} n="pop" v={0.4} /><Klang ab={M.beleg} n="whoosh" v={0.25} />
      {new Array(12).fill(0).map((_, i) => <Klang key={i} ab={M.jahr + 0.2 + i * ((M.zwei50 + 0.5 - M.jahr - 0.2) / 12)} n="tick" v={0.18} />)}
      <Klang ab={M.zwei50 + 0.5} n="ding" v={0.4} /><Klang ab={M.du} n="minus" v={0.35} /><Klang ab={M.null1} n="stempel" v={0.45} />
      {ABSCHNITTE.map((a) => <Klang key={a} ab={a} n="whoosh" v={0.22} />)}
      <Klang ab={M.halb} n="minus" v={0.3} /><Klang ab={M.nicht + 0.05} n="pop" v={0.35} />
      <Klang ab={M.kosten + 0.3} n="pop" v={0.35} /><Klang ab={M.karten} n="pop" v={0.35} /><Klang ab={M.technik} n="pop" v={0.35} /><Klang ab={M.kreditWort + 0.15} n="pop" v={0.35} />
      <Klang ab={M.monat + 0.1} n="pop" v={0.35} />{new Array(8).fill(0).map((_, i) => <Klang key={i} ab={M.tg + i * 0.12} n="tick" v={0.22} />)}
      <Klang ab={M.zweiP} n="ding" v={0.35} />{new Array(8).fill(0).map((_, i) => <Klang key={i} ab={M.zweihundert + i * 0.13} n="tick" v={0.2} />)}
      <Klang ab={M.schutz + 0.1} n="schnipp" v={0.35} /><Klang ab={M.nichtDich + 0.38} n="stempel" v={0.45} />
    </AbsoluteFill>
  );
};

export const CoverGirokonto: React.FC = () => (
  <AbsoluteFill style={{background: NACHT}}>
    <Grund s={3} rot={0} nacht={0} leer={0} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform={`translate(285 ${BODEN}) scale(0.86)`}><BoerseHinten offen={1} /><g transform="translate(40 -452) rotate(14)"><Motte schlag={0.85} s={1.05} /></g><BoerseVorn offen={1} /></g>
      <g transform={`translate(800 ${BODEN}) scale(0.7)`}><Bank auf={1} licht={1} t={0} /></g>
      {[[640, 800], [800, 745], [960, 800]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><Muenze r={46} dreh={[0.8, 1, 0.55][i]} /></g>)}
      <path d={`M0 ${BODEN}H1080`} stroke={NEON} strokeWidth={11} />
    </svg>
    <div style={{position: 'absolute', left: 70, right: 40, top: 250, fontFamily: FONT.body, fontWeight: 900, fontSize: 122, lineHeight: 1.06, letterSpacing: '-0.045em', color: WEISS}}>Dein Geld<br />arbeitet.</div>
    <div style={{position: 'absolute', left: 54, top: 528, fontFamily: FONT.body, fontWeight: 900, fontSize: 96, letterSpacing: '-0.045em', background: NEON, color: '#04140D', padding: '2px 24px 10px', borderRadius: 18}}>Nur nicht für dich.</div>
    <div style={{position: 'absolute', left: 45, width: 480, top: BODEN + 24, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, fontSize: 120, letterSpacing: '-0.05em', color: ROT}}>0 %</div>
    <div style={{position: 'absolute', left: 560, width: 480, top: BODEN + 24, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, fontSize: 120, letterSpacing: '-0.05em', color: NEON}}>2,5 %</div>
    <div style={{position: 'absolute', left: 45, width: 480, top: BODEN + 162, textAlign: 'center', fontFamily: FONT.body, fontWeight: 700, fontSize: 44, color: 'rgba(244,255,249,0.8)'}}>du</div>
    <div style={{position: 'absolute', left: 560, width: 480, top: BODEN + 162, textAlign: 'center', fontFamily: FONT.body, fontWeight: 700, fontSize: 44, color: 'rgba(244,255,249,0.8)'}}>deine Bank</div>
  </AbsoluteFill>
);
