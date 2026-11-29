import React from 'react';
import {interpolateColors, random} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {F} from '../reel-03_girokonto-zinsen/Zeichnungen';
import {R} from '../reel-04_tanken-12-uhr/Zeichnungen';

// Neue Motive für „Geschenk umtauschen? Im Laden kein Recht darauf“ (29.11.2026).
// Selbst gezeichnetes SVG, Nullpunkt = Mitte unten, Kontur F.k mit 6 px, zwei Schattentöne, ein Glanzstrich.

const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const misch = (k: number, a: string, b: string) => interpolateColors(c01(k), [0, 1], [a, b]);
export const P = {h: '#B98CFF', m: '#8A5BD9', d: '#5B3596', hell: '#E7DAFF'}; // Pulli-Lila: neutral, weder gut noch schlecht

// ─── Augen mit Stimmung: laune −1 traurig … 1 froh, blick −1…1 ─────────────────────────────────────────────
const Gesicht: React.FC<{t: number; x?: number; y: number; laune: number; blick?: number; abstand?: number; gr?: number; mund?: boolean; farbe?: string}> = ({t, x = 0, y, laune, blick = 0, abstand = 46, gr = 1, mund = true, farbe = F.k}) => {
  const zu = (t + x * 0.01) % 3.1 < 0.12;
  return (
    <g transform={`translate(${x} ${y}) scale(${gr})`}>
      {[-1, 1].map((r) => (
        <g key={r} transform={`translate(${r * abstand} 0)`}>
          {zu ? <path d="M-18 2 q18 12 36 0" stroke={farbe} strokeWidth={8} fill="none" strokeLinecap="round" /> : <g><circle r={22} fill="white" stroke={farbe} strokeWidth={5} /><circle cx={blick * 8} cy={3 - laune * 2} r={11} fill={farbe} /><circle cx={blick * 8 + 4} cy={-2} r={4} fill="white" /></g>}
          <path d={`M${-20 * r - 2} ${-34 + Math.min(0, laune) * -8 * (r > 0 ? 1 : 1)} L${20 * r - 2} ${-34 - Math.min(0, laune) * 10}`} transform={`scale(${r} 1)`} stroke={farbe} strokeWidth={7} strokeLinecap="round" opacity={laune < -0.1 ? 1 : 0} />
        </g>
      ))}
      {mund && <path d={`M-28 ${44 - laune * 6} Q0 ${44 + laune * 26} 28 ${44 - laune * 6}`} stroke={farbe} strokeWidth={8} fill="none" strokeLinecap="round" />}
    </g>
  );
};

// ─── Pulli mit Gesicht (420 × 400). laune −1…1, winke 0–1 (rechter Ärmel), loch 0–1, geist = nur gestrichelte Umrisslinie ──
export const Pulli: React.FC<{t: number; laune?: number; winke?: number; loch?: number; blick?: number; geist?: boolean; farbe?: {h: string; m: string; d: string; hell: string}}> = ({t, laune = 0.6, winke = 0, loch = 0, blick = 0, geist, farbe = P}) => {
  const atem = Math.sin(t * 2.4) * 4;
  const aermel = (r: number) => {
    const w = r > 0 ? winke * (-120 + Math.sin(t * 11) * 18) : 0;
    return (
      <g key={r} transform={`translate(${r * 138} -352) rotate(${r * (-4 + atem * 0.5) + w * (r > 0 ? 1 : 0)})`}>
        <path d={`M${r * -10} -14 L${r * 96} 238 L${r * 30} 262 L${r * -30} 96 Z`} fill={geist ? 'none' : farbe.h} {...K} strokeDasharray={geist ? '18 14' : undefined} stroke={geist ? 'rgba(244,255,249,0.55)' : F.k} />
        {!geist && <><path d={`M${r * 40} 110 L${r * 86} 236 L${r * 50} 250 Z`} fill={farbe.m} /><rect x={r > 0 ? 22 : -100} y={232} width={78} height={42} rx={12} transform={`rotate(${r * -22} ${r * 62} 252)`} fill={farbe.d} {...K} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${r * (34 + i * 16)} 240 l${r * -2} 28`} transform={`rotate(${r * -22} ${r * 62} 252)`} stroke={farbe.m} strokeWidth={4} />)}</>}
      </g>
    );
  };
  if (geist) return <g>{aermel(-1)}{aermel(1)}<path d="M-150 -360 Q0 -400 150 -360 L160 0 H-160 Z" fill="none" stroke="rgba(244,255,249,0.55)" strokeWidth={6} strokeDasharray="18 14" /></g>;
  return (
    <g transform={`translate(0 ${-Math.max(0, atem)}) `}>
      {aermel(-1)}{aermel(1)}
      <path d="M-150 -360 Q0 -400 150 -360 L160 -40 H-160 Z" fill={farbe.h} {...K} />
      <path d="M96 -372 Q130 -368 150 -360 L160 -40 H112 Q132 -200 96 -372 Z" fill={farbe.m} />
      <path d="M-128 -330 Q-136 -250 -132 -170" stroke={farbe.hell} strokeWidth={10} fill="none" strokeLinecap="round" />
      {/* Bündchen unten und Kragen */}
      <rect x={-162} y={-46} width={324} height={46} rx={12} fill={farbe.d} {...K} />
      {new Array(13).fill(0).map((_, i) => <path key={i} d={`M${-138 + i * 23} -38 v30`} stroke={farbe.m} strokeWidth={5} strokeLinecap="round" />)}
      <path d="M-62 -380 Q0 -330 62 -380" fill="none" stroke={F.k} strokeWidth={30} strokeLinecap="round" /><path d="M-62 -380 Q0 -330 62 -380" fill="none" stroke={farbe.d} strokeWidth={18} strokeLinecap="round" />
      {/* Strickmuster: Zickzack und Sterne */}
      <path d={`M-150 -150 ${new Array(12).fill(0).map((_, i) => `L${-150 + (i + 0.5) * 25} ${i % 2 ? -150 : -126} L${-150 + (i + 1) * 25} -150`).join(' ')}`} fill="none" stroke={F.amber} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-154 -104 H154" stroke={farbe.hell} strokeWidth={7} strokeDasharray="12 13" />
      {[-90, 0, 90].map((x) => <path key={x} d={`M${x} -84 l8 14 l14 2 l-10 10 l3 15 l-15 -8 l-15 8 l3 -15 l-10 -10 l14 -2 Z`} fill={F.amberH} stroke={F.k} strokeWidth={3} strokeLinejoin="round" />)}
      <Gesicht t={t} y={-250} laune={laune} blick={blick} />
      {loch > 0.01 && <g transform="translate(70 -120)"><path d={`M${-36 * loch} 0 Q${-30 * loch} ${-28 * loch} 0 ${-30 * loch} Q${34 * loch} ${-26 * loch} ${38 * loch} 0 Q${30 * loch} ${26 * loch} 0 ${30 * loch} Q${-32 * loch} ${24 * loch} ${-36 * loch} 0 Z`} fill={F.d1} {...K} strokeWidth={5} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${Math.cos(i * 1.3) * 34 * loch} ${Math.sin(i * 1.3) * 28 * loch} l${Math.cos(i * 1.3) * 16 * loch} ${Math.sin(i * 1.3) * 14 * loch}`} stroke={farbe.d} strokeWidth={5} strokeLinecap="round" />)}</g>}
    </g>
  );
};

// ─── Paket mit Gesicht (320 × 300). offen 0–1 (Deckelklappen), laune, pfeil = Rücksende-Aufkleber ────────────
export const Paket: React.FC<{t: number; offen?: number; laune?: number; pfeil?: boolean}> = ({t, offen = 0, laune = 0.7, pfeil = true}) => {
  const kl = offen * 125;
  return (
    <g>
      {[-1, 1].map((r) => <path key={r} d={`M0 -236 L${r * 150} -236 L${r * (150 + Math.sin((kl * Math.PI) / 180) * 70)} ${-236 - Math.cos((kl * Math.PI) / 180) * 0 - Math.sin((kl * Math.PI) / 180) * 80} L${r * Math.sin((kl * Math.PI) / 180) * 40} ${-236 - Math.sin((kl * Math.PI) / 180) * 80} Z`} fill={F.br3} {...K} opacity={offen > 0.02 ? 1 : 0} />)}
      <path d="M-160 -236 H160 V-8 Q160 0 152 0 H-152 Q-160 0 -160 -8 Z" fill={F.br3} {...K} />
      <path d="M110 -233 H157 V-6 H124 Q136 -120 110 -233 Z" fill={F.br2} />
      <path d="M-140 -210 V-120" stroke={F.br4} strokeWidth={10} strokeLinecap="round" />
      {offen < 0.02 && <rect x={-28} y={-240} width={56} height={92} fill={F.amberH} opacity={0.85} {...K} strokeWidth={4} />}
      {pfeil && <g transform="translate(-92 -66)"><rect x={-44} y={-34} width={88} height={64} rx={8} fill={F.hell} {...K} strokeWidth={4} /><path d="M22 4 H-16 M-4 -10 L-20 4 L-4 18" stroke={F.m} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
      <Gesicht t={t} x={40} y={-126} laune={laune} abstand={38} gr={0.85} />
    </g>
  );
};

// ─── Laden (640 × 600). tuer 0–1, schild = Text am Türschild, rot 0–1, licht 0–1 ───────────────────────────
export const Laden: React.FC<{t: number; tuer?: number; schild?: string; rot?: number; licht?: number; pulli?: boolean}> = ({t, tuer = 0, schild = 'OFFEN', rot = 0, licht = 1, pulli = true}) => {
  const pendel = Math.sin(t * 4) * 6 * (1 - rot) + Math.sin(t * 30) * 10 * Math.max(0, rot - 0.6) * Math.exp(-((t * 10) % 10));
  return (
    <g>
      <path d="M-300 -470 H300 V0 H-300 Z" fill={F.d3} {...K} />
      <path d="M240 -467 H297 V-3 H262 Q276 -240 240 -467 Z" fill={F.d2} />
      <path d="M-280 -440 V-300" stroke={F.m} strokeWidth={9} strokeLinecap="round" />
      {/* Markise gestreift */}
      <path d="M-330 -470 L-300 -560 H300 L330 -470 Z" fill={F.hell} {...K} />
      {new Array(8).fill(0).map((_, i) => <path key={i} d={`M${-330 + i * 82.5} -470 L${-300 + i * 75} -560 H${-262 + i * 75} L${-289 + i * 82.5} -470 Z`} fill={misch(rot, F.h, R.m)} />)}
      <path d="M-330 -470 L-300 -560 H300 L330 -470 Z" fill="none" {...K} />
      <path d={`M-330 -470 ${new Array(8).fill(0).map((_, i) => `Q${-330 + (i + 0.5) * 82.5} -428 ${-330 + (i + 1) * 82.5} -470`).join(' ')}`} fill={misch(rot, F.h, R.m)} {...K} />
      {/* Schaufenster mit Pulli-Puppe */}
      <rect x={-262} y={-390} width={300} height={300} rx={10} fill={misch(licht, F.d1, '#FFE6AE')} {...K} />
      <path d="M-240 -370 L-150 -370 L-240 -280 Z" fill="white" opacity={0.25} />
      {pulli && <g transform="translate(-112 -100) scale(0.5)"><Pulli t={t + 1} laune={0.4} /></g>}
      <rect x={-262} y={-104} width={300} height={22} fill={F.d2} {...K} strokeWidth={4} />
      {/* Tür */}
      <rect x={72} y={-400} width={196} height={400} rx={8} fill={F.d1} {...K} />
      <g transform={`translate(72 0) scale(${1 - tuer * 0.75} 1)`}><rect x={0} y={-400} width={196} height={400} rx={8} fill={F.m} {...K} /><rect x={22} y={-370} width={152} height={170} rx={8} fill={misch(licht, F.d2, '#FFE6AE')} {...K} strokeWidth={5} /><circle cx={170} cy={-190} r={12} fill={F.amber} {...K} strokeWidth={4} /></g>
      {/* Türschild am Faden */}
      <g transform={`translate(${170 - tuer * 110} -330) rotate(${pendel})`} opacity={1 - tuer}>
        <path d="M-40 -60 L0 -92 L40 -60" stroke={F.k} strokeWidth={5} fill="none" />
        <rect x={-150} y={-66} width={300} height={92} rx={12} fill={misch(rot, F.hell, R.h)} {...K} strokeWidth={6} />
        <text y={-6} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={schild.length > 10 ? 34 : 44} fill={F.k}>{schild}</text>
      </g>
    </g>
  );
};

// ─── Kasse mit Bon (420 × 420 + Bon). bon 0–1 Länge, schrift 0–1 handschriftlicher Vermerk, schub 0–1 ───────
export const Kasse: React.FC<{t: number; bon?: number; schrift?: number; schub?: number; laune?: number}> = ({t, bon = 0, schrift = 0, schub = 0, laune = 0.5}) => {
  const lang = bon * 330;
  return (
    <g>
      {/* Bon kommt oben heraus */}
      <g transform={`translate(-50 -330)`}>
        <path d={`M-110 0 V${-lang} ${new Array(10).fill(0).map((_, i) => `L${-110 + (i + 0.5) * 22} ${-lang - 10} L${-110 + (i + 1) * 22} ${-lang}`).join(' ')} V0 Z`} fill="#FBFFF9" {...K} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-86} y={-lang + 26 + i * 28} width={i === 3 ? 90 : 172 - (i % 2) * 50} height={10} rx={5} fill="#B8C9C0" opacity={lang > 40 + i * 28 ? 1 : 0} />)}
        <clipPath id="umtauschSchrift"><rect x={-110} y={-lang + 130} width={220 * schrift} height={170} /></clipPath>
        <g clipPath="url(#umtauschSchrift)" opacity={lang > 250 ? 1 : 0}>
          <text x={-96} y={-lang + 186} fontFamily="'Marker Felt', 'Comic Sans MS', cursive" fontWeight={700} fontSize={44} fill="#1F6FD1" transform={`rotate(-6 -96 ${-lang + 186})`}>Umtausch</text>
          <path d={`M-86 ${-lang + 236} l20 20 l40 -44`} stroke="#1F6FD1" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x={-12} y={-lang + 252} fontFamily="'Marker Felt', 'Comic Sans MS', cursive" fontWeight={700} fontSize={44} fill="#1F6FD1">ok</text>
        </g>
      </g>
      {/* Gehäuse */}
      <path d="M-200 -330 H200 L184 0 H-184 Z" fill={F.h} {...K} />
      <path d="M150 -327 H197 L182 -3 H134 Q160 -160 150 -327 Z" fill={F.m} />
      <path d="M-176 -300 L-170 -200" stroke={F.mint} strokeWidth={10} strokeLinecap="round" />
      <rect x={-150} y={-345} width={180} height={30} rx={8} fill={F.d2} {...K} strokeWidth={5} />
      {/* Bildschirm mit Gesicht */}
      <g transform="translate(110 -380)"><path d="M-14 50 V-10" stroke={F.k} strokeWidth={16} /><rect x={-90} y={-120} width={180} height={120} rx={16} fill={F.d1} {...K} /><Gesicht t={t} y={-66} laune={laune} abstand={34} gr={0.7} farbe={F.mint} /></g>
      {/* Tasten */}
      {new Array(12).fill(0).map((_, i) => <rect key={i} x={-150 + (i % 4) * 56} y={-280 + Math.floor(i / 4) * 44} width={44} height={32} rx={7} fill={i === 11 ? F.amber : F.hell} {...K} strokeWidth={4} />)}
      {/* Schublade */}
      <g transform={`translate(${schub * 40} ${schub * 30})`}><rect x={-180} y={-120} width={360} height={90} rx={10} fill={F.d3} {...K} /><rect x={-40} y={-84} width={80} height={16} rx={8} fill={F.amber} {...K} strokeWidth={4} /></g>
    </g>
  );
};

// ─── Handschlag (760 × 330). druck 0–1 (Hände kommen zusammen), t für das Schütteln ─────────────────────────
export const Handschlag: React.FC<{t: number; druck: number; schuettel?: number}> = ({t, druck, schuettel = 0}) => {
  const dx = (1 - druck) * 260, dy = Math.sin(t * 16) * 26 * schuettel;
  const haut = '#F2C9A0', hautS = '#D9A57A';
  return (
    <g transform={`translate(0 ${-200 + dy})`}>
      {/* linker Arm, Ärmel grün */}
      <g transform={`translate(${-dx} 0)`}>
        <path d="M-520 -60 L-150 -60 L-150 60 L-520 60 Z" fill={F.h} {...K} /><path d="M-520 30 L-150 30 V58 H-520 Z" fill={F.m} /><rect x={-190} y={-74} width={60} height={148} rx={14} fill={F.d3} {...K} />
        <path d="M-132 -52 H30 Q66 -52 66 -20 Q66 10 30 10 H-40 V52 H-132 Z" fill={haut} {...K} /><path d="M-130 30 H-40 V50 H-130 Z" fill={hautS} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${-20 + i * 26} -50 V8`} stroke={hautS} strokeWidth={5} strokeLinecap="round" />)}
      </g>
      {/* rechter Arm, Ärmel lila (Kundin), Daumen oben */}
      <g transform={`translate(${dx} 0)`}>
        <path d="M520 -60 L150 -60 L150 60 L520 60 Z" fill={P.h} {...K} /><path d="M520 30 L150 30 V58 H520 Z" fill={P.m} /><rect x={130} y={-74} width={60} height={148} rx={14} fill={P.d} {...K} />
        <path d="M132 -40 H-60 Q-92 -40 -92 -6 Q-92 28 -60 28 H40 V56 H132 Z" fill={haut} {...K} /><path d="M40 36 H130 V54 H40 Z" fill={hautS} />
        <path d="M60 -40 Q20 -84 -36 -76 Q-62 -72 -52 -54 Q-40 -40 0 -42" fill={haut} {...K} />
        {[0, 1].map((i) => <path key={i} d={`M${-62 + i * 30} -34 V22`} stroke={hautS} strokeWidth={5} strokeLinecap="round" />)}
      </g>
      {druck > 0.95 && [0, 1, 2].map((i) => <path key={i} d={`M${-40 + i * 40} -110 l${(i - 1) * 14} -40`} stroke={F.amber} strokeWidth={9} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 20 + i)} />)}
    </g>
  );
};

// ─── Kleiderschrank (560 × 680). tuer 0–1, pullis = Anzahl Freunde innen, t ───────────────────────────────
export const Schrank: React.FC<{t: number; tuer: number; pullis?: number; geld?: number; innen?: React.ReactNode}> = ({t, tuer, pullis = 4, geld = 0, innen}) => {
  const farben = [{h: '#FF9A6B', m: '#D9683A', d: '#9A3F1E', hell: '#FFD9C4'}, {h: '#6BC6FF', m: '#3A93D9', d: '#1E5A9A', hell: '#CDEBFF'}, {h: F.amber, m: '#D99A35', d: '#9A6A1E', hell: F.amberH}, {h: '#FF8FC8', m: '#D95C9C', d: '#9A2F66', hell: '#FFD6EC'}];
  return (
    <g>
      <rect x={-270} y={-660} width={540} height={640} rx={14} fill={F.br2} {...K} />
      <rect x={-240} y={-630} width={480} height={580} rx={8} fill={F.br0} {...K} strokeWidth={5} />
      <path d="M-230 -580 H230" stroke={F.br3} strokeWidth={10} strokeLinecap="round" />
      {/* Freunde auf Bügeln */}
      {new Array(pullis).fill(0).map((_, i) => {
        const x = -135 + i * (270 / Math.max(1, pullis - 1)), sw = Math.sin(t * 2 + i * 1.7) * 3;
        return <g key={i} transform={`translate(${x} -330) rotate(${sw} 0 -250)`}><path d="M0 -250 V-276 q0 -14 12 -14" stroke={F.mint} strokeWidth={5} fill="none" /><g transform="scale(0.45)"><Pulli t={t + i * 0.7} laune={-0.3 + random(`p${i}`) * 0.4} blick={Math.sin(t + i) * 0.8} farbe={farben[i % 4]} /></g></g>;
      })}
      {innen}
      {geld > 0.01 && <g transform={`translate(0 -40) scale(${geld * 1.8})`}><rect x={-110} y={-46} width={220} height={46} rx={6} fill={F.m} {...K} /><rect x={-28} y={-46} width={56} height={46} fill={F.hell} {...K} strokeWidth={4} /><text y={-12} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={F.d3}>50</text></g>}
      {/* Türen schwingen nach außen (Breite schrumpft) */}
      {[-1, 1].map((r) => {
        const b = 240 * (1 - tuer * 0.86);
        return <g key={r}><path d={r < 0 ? `M-240 -630 H${-240 + b} V-50 H-240 Z` : `M240 -630 H${240 - b} V-50 H240 Z`} fill={F.br3} {...K} />
          <path d={r < 0 ? `M-224 -600 H${-240 + b * 0.92} V-360 H-224 Z` : `M224 -600 H${240 - b * 0.92} V-360 H224 Z`} fill={F.br2} opacity={0.6} />
          <circle cx={r * (240 - b + 24)} cy={-340} r={11} fill={F.amber} {...K} strokeWidth={4} opacity={tuer < 0.5 ? 1 : 0} /></g>;
      })}
      <rect x={-286} y={-24} width={572} height={24} rx={6} fill={F.br1} {...K} />
      <path d="M-250 -640 V-500" stroke={F.br4} strokeWidth={9} strokeLinecap="round" opacity={1 - tuer} />
    </g>
  );
};

// ─── Abreißkalender (320 × 380). tag = angezeigter Tag (Zahl), blatt 0–1 Umblättern, monat ──────────────────
export const Kalender: React.FC<{tag: number; blatt?: number; monat?: string; rot?: boolean}> = ({tag, blatt = 0, monat = 'TAG', rot}) => (
  <g>
    <rect x={-160} y={-380} width={320} height={380} rx={20} fill={F.hell} {...K} />
    <path d="M110 -377 H140 Q157 -377 157 -360 V-20 Q157 -3 140 -3 H120 Q140 -200 110 -377 Z" fill="#C9E6D7" />
    <path d="M-160 -296 V-360 Q-160 -380 -140 -380 H140 Q160 -380 160 -360 V-296 Z" fill={rot ? R.m : F.m} {...K} />
    {[-80, 80].map((x) => <rect key={x} x={x - 9} y={-404} width={18} height={50} rx={9} fill={F.d3} {...K} strokeWidth={4} />)}
    <text y={-322} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={38} fill={F.hell}>{monat}</text>
    <text y={-80} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={190} fill={rot ? R.m : F.d3} letterSpacing="-6">{Math.round(tag)}</text>
    {blatt > 0.01 && blatt < 0.99 && <path d={`M-156 -292 H156 V${-292 + 288 * (1 - blatt)} Q0 ${-292 + 288 * (1 - blatt) + 40} -156 ${-292 + 288 * (1 - blatt)} Z`} fill="#F7FFFB" {...K} strokeWidth={4} />}
  </g>
);

// ─── Gutschein (420 × 220) mit Schleife ─────────────────────────────────────────────────────────────────────
export const Gutschein: React.FC<{t: number}> = ({t}) => (
  <g transform={`translate(0 -20) rotate(${Math.sin(t * 2) * 2} 0 -100)`}>
    <path d="M-210 -200 H210 V-150 A22 22 0 0 0 210 -106 V0 H-210 V-106 A22 22 0 0 0 -210 -150 Z" fill={F.amberH} {...K} />
    <path d="M150 -197 H207 V-150 Q190 -128 207 -106 V-3 H170 Q186 -100 150 -197 Z" fill="#F2CF86" />
    <path d="M-120 -194 V-6" stroke={F.k} strokeWidth={5} strokeDasharray="12 10" />
    <path d="M-210 -100 H-120" stroke={R.m} strokeWidth={16} /><path d="M-165 -200 V0" stroke={R.m} strokeWidth={16} />
    <path d="M-165 -100 q-40 -40 -50 -10 q-6 22 50 10 q40 -40 50 -10 q6 22 -50 10 Z" fill={R.h} {...K} strokeWidth={4} />
    <text x={44} y={-112} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={44} fill={F.k}>GUTSCHEIN</text>
    <path d="M-60 -70 H150" stroke="#C7A562" strokeWidth={8} strokeLinecap="round" /><path d="M-60 -40 H90" stroke="#C7A562" strokeWidth={8} strokeLinecap="round" />
  </g>
);

// ─── Handy mit Pulli auf dem Bildschirm (300 × 520). tipp 0–1 Finger drückt aufs Glas ───────────────────────
export const Handy: React.FC<{t: number; tipp: number}> = ({t, tipp}) => {
  const fy = mix(-560, -330, tipp), welle = (t * 3) % 1;
  return (
    <g>
      <rect x={-150} y={-540} width={300} height={540} rx={42} fill={F.d1} {...K} strokeWidth={7} />
      <rect x={-124} y={-500} width={248} height={460} rx={22} fill="#0F3A2A" {...K} strokeWidth={4} />
      <rect x={-40} y={-526} width={80} height={14} rx={7} fill={F.k} />
      <g transform="translate(0 -150) scale(0.42)"><Pulli t={t} laune={0.5} /></g>
      <rect x={-100} y={-120} width={200} height={40} rx={20} fill="#2CF08F" {...K} strokeWidth={4} /><text y={-91} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={24} fill={F.k}>Bestellen</text>
      <path d="M-106 -486 L-20 -486 L-106 -400 Z" fill="white" opacity={0.18} />
      {tipp > 0.9 && <circle cx={10} cy={-300} r={30 + welle * 60} fill="none" stroke={F.mint} strokeWidth={5} opacity={1 - welle} />}
      {/* Finger von oben, bleibt am Glas */}
      <g transform={`translate(10 ${fy})`}><path d="M-34 -400 V-30 Q-34 6 0 6 Q34 6 34 -30 V-400 Z" fill="#F2C9A0" {...K} /><path d="M-20 -40 Q-20 -14 0 -12 Q20 -14 20 -40 Q0 -30 -20 -40 Z" fill="#FFE7D6" /><path d="M14 -380 V-60" stroke="#D9A57A" strokeWidth={8} strokeLinecap="round" /></g>
    </g>
  );
};

// ─── Hintergrund: Einkaufsstraße mit Lichterketten (Nullpunkt Boden links), für <Grund eigen> ──────────────
export const Einkaufsstrasse: React.FC<{t: number; breite?: number; licht?: number}> = ({t, breite = 5200, licht = 0.7}) => {
  const n = Math.ceil(breite / 300);
  return (
    <g>
      {new Array(n).fill(0).map((_, i) => {
        const x = i * 300 + random(`ex${i}`) * 30, h = 330 + random(`eh${i}`) * 220, b = 250 + random(`eb${i}`) * 40;
        return (
          <g key={i} transform={`translate(${x} 0)`}>
            <path d={`M0 0 V${-h} ${random(`ed${i}`) > 0.5 ? `L${b / 2} ${-h - 70}` : `h0`} L${b} ${-h} V0 Z`} fill="#0D2C20" />
            {new Array(3).fill(0).map((_, j) => <rect key={j} x={30 + j * ((b - 60) / 3)} y={-h + 60} width={(b - 90) / 3} height={56} rx={6} fill="#FFC25A" opacity={(random(`ew${i}${j}`) > 0.45 ? 0.16 : 0.04) * licht} />)}
            <rect x={24} y={-170} width={b - 48} height={130} rx={8} fill="#FFC25A" opacity={0.13 * licht} />
            <path d={`M10 -190 h${b - 20}`} stroke="#14402E" strokeWidth={14} />
          </g>
        );
      })}
      {/* Lichterkette zwischen den Häusern */}
      {new Array(n).fill(0).map((_, i) => <g key={i} transform={`translate(${i * 300} -420)`}>
        <path d="M0 0 Q150 70 300 0" stroke="#1C4A36" strokeWidth={3} fill="none" />
        {[0.15, 0.32, 0.5, 0.68, 0.85].map((k, j) => <circle key={j} cx={k * 300} cy={70 * 4 * k * (1 - k) * 0.5 + 2} r={6} fill={j % 2 ? '#FFC25A' : '#2CF08F'} opacity={(0.35 + 0.45 * Math.sin(t * 3 + i * 2 + j * 1.3)) * licht} />)}
      </g>)}
    </g>
  );
};

/** Leise Schneeflocken über der Bühne (eigene Ebene, Bildschirm-Koordinaten) */
export const Schnee: React.FC<{t: number; dichte?: number}> = ({t, dichte = 1}) => (
  <g>{new Array(Math.round(38 * dichte)).fill(0).map((_, i) => { const v = 40 + random(`sv${i}`) * 50, y = ((random(`sy${i}`) * 1400 + t * v) % 1400) + 120, x = random(`sx${i}`) * 1080 + Math.sin(t * 1.3 + i) * 18; return <circle key={i} cx={x} cy={y} r={2 + random(`sr${i}`) * 3.5} fill="#F4FFF9" opacity={0.18 + random(`so${i}`) * 0.25} />; })}</g>
);
