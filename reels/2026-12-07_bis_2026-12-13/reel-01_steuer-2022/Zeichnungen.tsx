import React from 'react';
import {random} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {F} from '../../2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/Zeichnungen';

// Neue Motive für „Steuererklärung 2022: nur noch bis Silvester“ (07.12.2026).
// Selbst gezeichnetes SVG, Nullpunkt = Mitte unten, Kontur F.k mit 6 px, zwei Schattentöne, ein Glanzstrich.

const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const c01 = (x: number) => Math.min(1, Math.max(0, x));
/** Formular-Blau, Amts-Grau (Finanzamt), Büro-Orange (Arbeitgeber), Briefkasten-Blaugrau (keine echte Marke) */
export const FO = {papier: '#F7F4EC', schatten: '#DCD6C6', blau: '#4C8DDB', blauD: '#2D5E9E'};
export const AM = {h: '#C7CFDE', m: '#97A3BC', d: '#5F6B87', dach: '#3B4A6B'};
export const AG = {h: '#F0B866', m: '#D08E3E', d: '#94602A'};
const ROT = '#FF4D5E', GRUEN = '#2CF08F';

// ─── Gesicht: laune −1 traurig … 1 froh, blick −1…1 ───────────────────────────────────────────────────────────
const Gesicht: React.FC<{t: number; y: number; laune: number; blick?: number; abstand?: number; gr?: number; seed?: number; schreck?: number}> = ({t, y, laune, blick = 0, abstand = 40, gr = 1, seed = 0, schreck = 0}) => {
  const zu = (t + seed * 0.9) % 3.3 < 0.12 && schreck < 0.3;
  return (
    <g transform={`translate(0 ${y}) scale(${gr})`}>
      {[-1, 1].map((r) => (
        <g key={r} transform={`translate(${r * abstand} 0)`}>
          {zu ? <path d="M-17 2 q17 11 34 0" stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" /> : (
            <g><circle r={20 + schreck * 6} fill="white" stroke={F.k} strokeWidth={5} /><circle cx={blick * 7} cy={2 - laune * 2} r={9.5 - schreck * 3} fill={F.k} /><circle cx={blick * 7 + 3.5} cy={-2} r={3.2} fill="white" /></g>
          )}
          {laune < -0.1 && <path d={`M${-18 * r} ${-30 - (-laune) * 4} L${16 * r} ${-34 + (-laune) * 6}`} stroke={F.k} strokeWidth={6} strokeLinecap="round" />}
        </g>
      ))}
      {schreck > 0.3 ? <ellipse cx={0} cy={42} rx={14} ry={18} fill={F.k} /> : <path d={`M-24 ${40 - laune * 5} Q0 ${40 + laune * 22} 24 ${40 - laune * 5}`} stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" />}
    </g>
  );
};

// ─── Held: Steuererklärung als Blatt mit Gesicht (300 × 400) ─────────────────────────────────────────────────
// jahr = große Zahl im Kopf, staub 0–1 = grau und Spinnennetz (lag nie bearbeitet), haken 0–1 = Felder werden ausgefüllt,
// huepf 0–1 kleiner Hüpfer, wink 0–1 = Ecke knickt um (winkt)
export const Formular: React.FC<{t: number; jahr?: string; laune?: number; blick?: number; schreck?: number; staub?: number; haken?: number; huepf?: number}> = ({t, jahr = '2022', laune = 0.5, blick = 0, schreck = 0, staub = 0, haken = 0, huepf = 0}) => {
  const hub = Math.sin(c01(huepf) * Math.PI) * 60, at = Math.sin(t * 2.2) * 3;
  return (
    <g transform={`translate(0 ${-hub - Math.max(0, at)})`}>
      {/* Füße */}
      <path d="M-60 -6 h-30 M60 -6 h30" stroke={F.k} strokeWidth={10} strokeLinecap="round" />
      <path d="M-60 -40 V-6 M60 -40 V-6" stroke={F.k} strokeWidth={9} strokeLinecap="round" />
      {/* Blatt mit Eselsohr */}
      <path d="M-150 -420 H100 L150 -370 V-40 H-150 Z" fill={FO.papier} {...K} />
      <path d="M100 -420 V-370 H150" fill={FO.schatten} {...K} strokeWidth={5} />
      <path d="M112 -366 H146 V-44 H120 Q134 -200 112 -366 Z" fill={FO.schatten} opacity={0.8} />
      {/* Kopf */}
      <path d="M-146 -416 H96 V-330 H-146 Z" fill={FO.blau} />
      <text x={-130} y={-388} fontFamily={FONT.body} fontWeight={900} fontSize={19} fill="white">STEUERERKLÄRUNG</text>
      <text x={-130} y={-344} fontFamily={FONT.body} fontWeight={900} fontSize={44} fill="white">{jahr}</text>
      <path d="M-150 -330 H100" stroke={F.k} strokeWidth={5} />
      {/* Felder */}
      {[0, 1, 2].map((i) => {
        const y = -150 + i * 34, voll = c01(haken * 3 - i);
        return <g key={i}>
          <rect x={-124} y={y - 20} width={26} height={26} rx={4} fill="white" stroke={F.k} strokeWidth={4} />
          {voll > 0.01 && <path d={`M-120 ${y - 8} L-112 ${y} L-${100 + 0 * voll} ${y - 18}`} stroke="#14A866" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={voll} />}
          <path d={`M-84 ${y - 6} H${-84 + 180 * (0.6 + 0.4 * voll)}`} stroke={voll > 0.5 ? FO.blauD : '#B9B3A3'} strokeWidth={6} strokeLinecap="round" />
        </g>;
      })}
      <path d="M-132 -310 V-200" stroke="white" strokeWidth={9} strokeLinecap="round" opacity={0.6} />
      <Gesicht t={t} y={-250} laune={laune} blick={blick} schreck={schreck} abstand={42} gr={0.9} seed={1} />
      {/* Staub und Spinnennetz */}
      {staub > 0.01 && <g opacity={staub}>
        <path d="M-150 -420 H100 L150 -370 V-40 H-150 Z" fill="#8C8A80" opacity={0.35} />
        <g transform="translate(-150 -420)" stroke="#E9E6DC" strokeWidth={3} fill="none">
          <path d="M0 0 L90 0 M0 0 L0 90 M0 0 L70 60 M0 0 L35 80 M0 0 L82 28" />
          <path d="M28 0 Q24 18 0 26 M55 0 Q50 36 0 52 M84 0 Q76 54 0 80" />
        </g>
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-120 + random(`st${i}`) * 240} cy={-400 + ((t * 30 + i * 80) % 360)} r={4} fill="#D9D4C4" opacity={0.7} />)}
      </g>}
    </g>
  );
};

// ─── Finanzamt (680 × 600): Amtsgebäude mit Giebel, Säulen, Gesicht im Giebel, Tresorfenster mit deinem Geld ─────────────
// geld 0–1 = Münzstapel im Tresor wächst, gitter 0–1 = Gitter fällt vor den Tresor (Frist vorbei), tuer 0–1 = Tresortür offen
export const Finanzamt: React.FC<{t: number; laune?: number; blick?: number; schreck?: number; geld?: number; gitter?: number; tuer?: number}> = ({t, laune = 0.2, blick = 0, schreck = 0, geld = 0.6, gitter = 0, tuer = 0}) => {
  const stapel = Math.round(c01(geld) * 7);
  return (
    <g>
      {/* Stufen */}
      <path d="M-340 0 V-30 H340 V0 Z" fill={AM.m} {...K} />
      <path d="M-310 -30 V-58 H310 V-30 Z" fill={AM.h} {...K} />
      {/* Körper */}
      <path d="M-290 -58 V-430 H290 V-58 Z" fill={AM.h} {...K} />
      <path d="M232 -426 H286 V-62 H250 Q270 -250 232 -426 Z" fill={AM.m} />
      {/* Säulen */}
      {[-240, -170, 170, 240].map((x) => <g key={x}><rect x={x - 20} y={-410} width={40} height={352} fill="#E3E8F1" {...K} strokeWidth={5} /><path d={`M${x - 8} -400 V-70`} stroke={AM.m} strokeWidth={5} /></g>)}
      {/* Giebel */}
      <path d="M-330 -430 L0 -600 L330 -430 Z" fill={AM.dach} {...K} />
      <path d="M-270 -446 L0 -578 L270 -446 Z" fill="#4E6089" />
      <Gesicht t={t} y={-500} laune={laune} blick={blick} schreck={schreck} abstand={44} gr={0.85} seed={3} />
      {/* Schild */}
      <g transform="translate(0 -398)"><rect x={-150} y={-30} width={300} height={56} rx={8} fill="#F7F4EC" {...K} strokeWidth={5} /><text y={12} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill={F.k} letterSpacing="0.06em">FINANZAMT</text></g>
      {/* Tresor */}
      <g transform="translate(0 -60)">
        <rect x={-130} y={-290} width={260} height={290} rx={14} fill="#2B3346" {...K} />
        {/* Münzstapel */}
        <g transform="translate(0 -20)">
          {new Array(stapel).fill(0).map((_, i) => <g key={i} transform={`translate(${(i % 2) * 6 - 3} ${-i * 26})`}><ellipse cx={0} cy={0} rx={70} ry={16} fill="#C98A1E" {...K} strokeWidth={4} /><ellipse cx={0} cy={-8} rx={70} ry={16} fill={F.amber} {...K} strokeWidth={4} /></g>)}
          {stapel > 0 && <g transform={`translate(0 ${-stapel * 26 - 40})`}><rect x={-86} y={-22} width={172} height={40} rx={8} fill={GRUEN} {...K} strokeWidth={4} /><text y={10} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={24} fill={F.k}>DEIN GELD</text></g>}
        </g>
        {/* Tresortür */}
        {tuer < 0.99 && <g transform={`translate(-130 0) scale(${1 - tuer * 0.85} 1)`}>
          <rect x={0} y={-290} width={260} height={290} rx={14} fill="#7E8AA6" {...K} />
          <circle cx={130} cy={-150} r={56} fill="#A9B3C9" {...K} />
          {[0, 1, 2, 3].map((i) => <path key={i} d="M130 -150 L130 -196" transform={`rotate(${i * 90 + t * 20} 130 -150)`} stroke={F.k} strokeWidth={8} strokeLinecap="round" />)}
          <path d="M20 -270 V-30" stroke="white" strokeWidth={8} strokeLinecap="round" opacity={0.35} />
        </g>}
        {/* Gitter */}
        {gitter > 0.01 && <g>
          {[-104, -52, 0, 52, 104].map((x) => <rect key={x} x={x - 9} y={-300} width={18} height={300 * c01(gitter)} fill="#3A3F4C" {...K} strokeWidth={4} />)}
          <rect x={-136} y={-300 + 300 * c01(gitter) - 22} width={272} height={22} fill="#3A3F4C" {...K} strokeWidth={4} />
          {gitter > 0.9 && <g transform="translate(96 -120)"><rect x={-30} y={-22} width={60} height={50} rx={8} fill={ROT} {...K} strokeWidth={4} /><path d="M-18 -22 V-40 Q0 -62 18 -40 V-22" stroke={F.k} strokeWidth={7} fill="none" /></g>}
        </g>}
      </g>
    </g>
  );
};

// ─── Arbeitgeber (380 × 640): Bürohaus mit Gesicht in den oberen Fenstern ──────────────────────────────────────
// frage 0–1 = Fragezeichen-Blase (kennt deine Fahrten nicht)
export const Buero: React.FC<{t: number; laune?: number; blick?: number; frage?: number}> = ({t, laune = 0.4, blick = 0, frage = 0}) => (
  <g>
    <path d="M-190 0 V-600 H190 V0 Z" fill={AG.h} {...K} />
    <path d="M140 -596 H186 V-4 H156 Q174 -300 140 -596 Z" fill={AG.m} />
    <path d="M-200 -600 H200 V-640 H-200 Z" fill={AG.d} {...K} />
    <g transform="translate(0 -560)"><rect x={-150} y={-26} width={300} height={50} rx={8} fill="#F7F4EC" {...K} strokeWidth={5} /><text y={12} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={F.k} letterSpacing="0.04em">ARBEITGEBER</text></g>
    <Gesicht t={t} y={-440} laune={laune} blick={blick} abstand={48} gr={0.9} seed={5} />
    {[0, 1, 2].map((r) => [-1, 0, 1].map((cc) => <rect key={`${r}${cc}`} x={cc * 110 - 40} y={-350 + r * 80} width={80} height={56} rx={6} fill={(r + cc + Math.floor(t * 0.4)) % 3 ? '#FFE6AE' : '#9C7440'} {...K} strokeWidth={4} />))}
    <rect x={-50} y={-110} width={100} height={110} rx={8} fill={AG.d} {...K} />
    <path d="M-170 -580 V-120" stroke="white" strokeWidth={9} strokeLinecap="round" opacity={0.35} />
    {frage > 0.01 && <g transform={`translate(150 -640) scale(${c01(frage)})`}>
      <circle r={52} fill="white" {...K} /><path d="M-30 40 L-46 70 L-4 48" fill="white" {...K} strokeWidth={5} />
      <text y={22} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={68} fill={F.k}>?</text>
    </g>}
  </g>
);

// ─── Briefkasten (220 × 360), neutral blaugrau, Brief rutscht hinein (einwurf 0–1) ───────────────────────────────
export const Briefkasten: React.FC<{t: number; einwurf?: number; schrift?: string}> = ({t, einwurf = 0, schrift = 'BRIEFE'}) => {
  const e = c01(einwurf);
  return (
    <g>
      <rect x={-18} y={-150} width={36} height={150} fill="#3B4A6B" {...K} />
      {e > 0.01 && e < 0.98 && <g transform={`translate(0 ${-310 + e * 60})`}><rect x={-70} y={-60 + e * 40} width={140} height={84} rx={6} fill={FO.papier} {...K} strokeWidth={4} /><path d="M-66 -56 L0 -14 L66 -56" fill="none" stroke={F.k} strokeWidth={4} /></g>}
      <path d="M-110 -150 V-330 Q-110 -380 -60 -380 H60 Q110 -380 110 -330 V-150 Z" fill="#5A79A8" {...K} />
      <path d="M70 -374 Q104 -366 106 -330 V-154 H80 Q96 -260 70 -374 Z" fill="#3F5D8C" />
      <rect x={-80} y={-322} width={160} height={22} rx={10} fill={F.k} />
      <text y={-230} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill="white" letterSpacing="0.06em">{schrift}</text>
      <path d="M-94 -320 V-180" stroke="white" strokeWidth={8} strokeLinecap="round" opacity={0.35} />
    </g>
  );
};

// ─── Laptop (560 × 400) mit Bildschirm: titel, knopf; fortschritt 0–1 = Balken, fertig 0–1 = grüner Haken ───────────
export const SteuerLaptop: React.FC<{t: number; titel?: string; knopf?: string; fortschritt?: number; fertig?: number; uhr?: string}> = ({t, titel = 'Elster', knopf = 'Absenden', fortschritt = 0, fertig = 0, uhr}) => (
  <g>
    <path d="M-290 0 L-250 -40 H250 L290 0 Z" fill="#9AA6B8" {...K} />
    <rect x={-240} y={-400} width={480} height={360} rx={18} fill="#2B3346" {...K} />
    <rect x={-216} y={-376} width={432} height={312} rx={8} fill="#F4F7FB" />
    <rect x={-216} y={-376} width={432} height={58} rx={8} fill={FO.blau} />
    <text x={-196} y={-336} fontFamily={FONT.body} fontWeight={900} fontSize={30} fill="white">{titel}</text>
    {uhr && <text x={196} y={-336} textAnchor="end" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={F.amberH}>{uhr}</text>}
    {[0, 1, 2].map((i) => <path key={i} d={`M-190 ${-282 + i * 34} H${80 - i * 60}`} stroke="#B9C2D0" strokeWidth={12} strokeLinecap="round" />)}
    <rect x={-190} y={-180} width={380} height={26} rx={13} fill="#DCE2EB" stroke={F.k} strokeWidth={4} />
    <rect x={-190} y={-180} width={380 * c01(fortschritt)} height={26} rx={13} fill={GRUEN} />
    <g transform="translate(0 -106)"><rect x={-110} y={-30} width={220} height={60} rx={30} fill={fertig > 0.5 ? '#14A866' : FO.blau} {...K} strokeWidth={5} /><text y={11} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={28} fill="white">{fertig > 0.5 ? 'Gesendet' : knopf}</text></g>
    {fertig > 0.01 && <g transform={`translate(160 -250) scale(${c01(fertig)})`}><circle r={46} fill="#14A866" {...K} strokeWidth={5} /><path d="M-22 0 L-6 18 L24 -18" stroke="white" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
    <path d="M-224 -388 L-200 -364" stroke="white" strokeWidth={6} opacity={0.3} />
  </g>
);

// ─── Feuerwerk-Stern: k 0–1 = aufblühen und verglühen ──────────────────────────────────────────────────────────
export const Feuerwerk: React.FC<{k: number; farbe?: string; r?: number}> = ({k, farbe = F.amber, r = 130}) => {
  if (k <= 0.01 || k >= 0.99) return null;
  const a = c01(k * 1.6), o = 1 - c01((k - 0.5) * 2);
  return <g opacity={o}>{new Array(14).fill(0).map((_, i) => { const w = (i / 14) * Math.PI * 2; return <g key={i}><path d={`M${Math.cos(w) * r * a * 0.35} ${Math.sin(w) * r * a * 0.35} L${Math.cos(w) * r * a} ${Math.sin(w) * r * a + k * 20}`} stroke={farbe} strokeWidth={7} strokeLinecap="round" /><circle cx={Math.cos(w) * r * a} cy={Math.sin(w) * r * a + k * 20} r={6} fill="white" /></g>; })}</g>;
};

// ─── Hintergrund: Altstadt in der Silvesternacht mit Rathausturm und Uhr, ab und zu ein Feuerwerk über den Dächern ─────
// uhr = Minuten vor Mitternacht für die Turmuhr (z. B. 5), feuer 0–1 wie viel Feuerwerk
export const Silvesterstadt: React.FC<{t: number; breite?: number; uhr?: number; feuer?: number}> = ({t, breite = 5600, uhr = 15, feuer = 0.4}) => {
  const n = Math.ceil(breite / 240);
  const turmX = 1240;
  const min = 60 - uhr, wm = (min / 60) * 360, ws = (min / 60) * 30 + 330;
  return (
    <g>
      {new Array(6).fill(0).map((_, i) => {
        const p = (t * 0.27 + i * 0.37) % 1.6, x = (random(`fx${i}`) * breite * 0.6) + 200, y = -760 - random(`fy${i}`) * 260;
        return <g key={`f${i}`} transform={`translate(${x} ${y})`} opacity={feuer * 0.55}><Feuerwerk k={p} farbe={[F.amber, '#7FD8FF', '#FF8FA0', F.mint][i % 4]} r={90 + random(`fr${i}`) * 70} /></g>;
      })}
      {new Array(n).fill(0).map((_, i) => {
        const x = i * 240, h = 300 + random(`sh${i}`) * 200, b = 220;
        return (
          <g key={i} transform={`translate(${x} 0)`}>
            <path d={`M0 0 V${-h} H${b * 0.2} L${b / 2} ${-h - 90} L${b * 0.8} ${-h} H${b} V0 Z`} fill={i % 2 ? '#0C2A1D' : '#0E3123'} />
            {[0, 1].map((j) => <rect key={j} x={36 + j * 90} y={-h + 50} width={56} height={70} rx={6} fill="#FFC25A" opacity={random(`sw${i}${j}`) > 0.4 ? 0.13 : 0.04} />)}
          </g>
        );
      })}
      {/* Rathausturm mit Uhr */}
      <g transform={`translate(${turmX} 0)`}>
        <path d="M-90 0 V-760 H90 V0 Z" fill="#0B2519" />
        <path d="M-110 -760 L0 -920 L110 -760 Z" fill="#0A2117" />
        <circle cx={0} cy={-660} r={64} fill="#1E4A36" />
        <circle cx={0} cy={-660} r={54} fill="#FFE6AE" opacity={0.22} />
        <path d={`M0 -660 L${Math.sin((ws * Math.PI) / 180) * 30} ${-660 - Math.cos((ws * Math.PI) / 180) * 30}`} stroke="#FFE6AE" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
        <path d={`M0 -660 L${Math.sin((wm * Math.PI) / 180) * 46} ${-660 - Math.cos((wm * Math.PI) / 180) * 46}`} stroke="#FFE6AE" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
      </g>
    </g>
  );
};
