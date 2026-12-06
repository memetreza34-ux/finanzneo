import React from 'react';
import {random} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {F} from '../reel-03_girokonto-zinsen/Zeichnungen';

// Neue Motive für „Überweisung: 1 Tag oder 10 Sekunden?“ (Neufassung im Mix-2D-Stil, 29.11.2026).
// Selbst gezeichnetes SVG, Nullpunkt = Mitte unten, Kontur F.k mit 6 px, zwei Schattentöne, ein Glanzstrich.

const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const ROT = '#FF4D5E', ROT_D = '#C2283B';
export const B = {h: '#F4F8F2', m: '#D6E4DA', d: '#A9C2B3'}; // Brief-Papier

// ─── Augen mit Stimmung: laune −1 traurig … 1 froh, zu 0–1 (schläft) ─────────────────────────────────────
const Augen: React.FC<{t: number; x?: number; y: number; laune?: number; blick?: number; abstand?: number; gr?: number; zu?: number; mund?: boolean}> = ({t, x = 0, y, laune = 0.6, blick = 0, abstand = 34, gr = 1, zu = 0, mund = true}) => {
  const blinz = (t + x * 0.013) % 3.3 < 0.11;
  return (
    <g transform={`translate(${x} ${y}) scale(${gr})`}>
      {[-1, 1].map((r) => (
        <g key={r} transform={`translate(${r * abstand} 0)`}>
          {blinz || zu > 0.5 ? <path d="M-15 2 q15 11 30 0" stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" /> : <g><circle r={18} fill="white" stroke={F.k} strokeWidth={5} /><circle cx={blick * 7} cy={2 - laune * 2} r={9} fill={F.k} /><circle cx={blick * 7 + 3} cy={-2} r={3.5} fill="white" /></g>}
          {laune < -0.1 && zu < 0.5 && <path d={`M${-17 * r} ${-30 + laune * 6} L${15 * r} -26`} stroke={F.k} strokeWidth={6} strokeLinecap="round" />}
        </g>
      ))}
      {mund && (zu > 0.5 ? <ellipse cx={0} cy={34} rx={9} ry={7 + Math.sin(t * 2.2) * 2} fill={F.k} /> : <path d={`M-22 ${34 - laune * 5} Q0 ${34 + laune * 20} 22 ${34 - laune * 5}`} stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" />)}
    </g>
  );
};

/** Zzz über einem schlafenden Motiv (Nullpunkt = Startpunkt der Zs) */
export const Zzz: React.FC<{t: number}> = ({t}) => (
  <g>{[0, 1, 2].map((i) => { const p = (t * 0.6 + i / 3) % 1; return <text key={i} x={p * 70} y={-p * 150} fontFamily={FONT.body} fontWeight={900} fontSize={34 + p * 34} fill={F.mint} opacity={Math.sin(p * Math.PI)} stroke={F.k} strokeWidth={5} paintOrder="stroke">z</text>; })}</g>
);

// ─── Brief mit Gesicht = die Überweisung (260 × 230). betrag auf der Briefmarke, laune, blick,
//     duese 0–1 = Raketen-Düse hinten links (Echtzeit), lauf = Beinchen laufen, rot = Brief erschrickt ─────
export const Brief: React.FC<{t: number; betrag?: string; laune?: number; blick?: number; duese?: number; lauf?: number; zu?: number}> = ({t, betrag = '50 €', laune = 0.7, blick = 0, duese = 0, lauf = 0, zu = 0}) => {
  const p = t * 16, hop = lauf > 0 ? Math.abs(Math.sin(p)) * 14 * lauf : 0, at = Math.sin(t * 2.6) * 3;
  const bein = (r: number) => { const w = Math.sin(p + (r > 0 ? Math.PI : 0)) * 26 * lauf; return <path d={`M${r * 50} -62 L${r * 50 + w} -6 l${r * 22} 0`} stroke={F.k} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />; };
  const flamme = 60 + Math.sin(t * 40) * 14 + Math.sin(t * 23) * 8;
  return (
    <g transform={`translate(0 ${-hop - Math.max(0, at)})`}>
      {duese > 0.01 && <g transform={`translate(-128 -128) scale(${duese})`}>
        {[0, 1, 2].map((i) => <path key={i} d={`M${-90 - i * 40 - (t * 600 + i * 70) % 120} ${-40 + i * 40} h${-80 - i * 30}`} stroke={F.mint} strokeWidth={8} strokeLinecap="round" opacity={0.6} />)}
        <path d={`M-30 -26 Q${-30 - flamme} 0 -30 26 Z`} fill={F.amber} {...K} strokeWidth={5} />
        <path d={`M-30 -12 Q${-30 - flamme * 0.55} 0 -30 12 Z`} fill={F.amberH} />
        <rect x={-38} y={-36} width={58} height={72} rx={14} fill={F.m} {...K} /><path d="M-26 -24 V22" stroke={F.mint} strokeWidth={6} strokeLinecap="round" />
      </g>}
      {lauf > 0.01 && <>{bein(-1)}{bein(1)}</>}
      <rect x={-130} y={-230} width={260} height={172} rx={16} fill={B.h} {...K} />
      <path d="M90 -224 H114 Q124 -224 124 -214 V-68 Q124 -62 118 -62 H92 Z" fill={B.m} />
      <path d="M-124 -222 L0 -136 L124 -222" fill="none" stroke={B.d} strokeWidth={10} strokeLinejoin="round" />
      <path d="M-124 -222 L0 -136 L124 -222" fill="none" stroke={F.k} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-108 -200 L-70 -174" stroke="white" strokeWidth={8} strokeLinecap="round" />
      {/* Briefmarke mit Betrag */}
      <g transform="translate(70 -110) rotate(6)"><rect x={-50} y={-30} width={100} height={60} rx={6} fill={F.amber} {...K} strokeWidth={5} strokeDasharray="7 5" /><text y={14} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill={F.k}>{betrag}</text></g>
      <Augen t={t} x={-36} y={-112} laune={laune} blick={blick} abstand={30} gr={0.9} zu={zu} />
    </g>
  );
};

// ─── Sammelbus der Bank (880 × 470). briefe 0–12 sitzen in den Fenstern, rad = Raddrehung (Strecke),
//     schlaf 0–1 (Augen zu, Licht aus, Zzz), anzeige = Text im Zielschild, laune ──────────────────────────
export const Bus: React.FC<{t: number; briefe?: number; rad?: number; schlaf?: number; anzeige?: string; laune?: number; rot?: number}> = ({t, briefe = 0, rad = 0, schlaf = 0, anzeige = 'BANK', laune = 0.5, rot = 0}) => {
  const wipp = schlaf > 0.5 ? 0 : Math.sin(t * 9 + rad * 0.05) * 2 * Math.min(1, Math.abs(rad) > 0 ? 1 : 0);
  const fenster = [0, 1, 2, 3, 4];
  const radG = (x: number) => (
    <g transform={`translate(${x} -62) rotate(${rad * 2})`}>
      <circle r={62} fill={F.k} /><circle r={34} fill={F.d3} stroke={F.k} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d="M0 -10 V-30" transform={`rotate(${i * 72})`} stroke={F.mint} strokeWidth={7} strokeLinecap="round" />)}
    </g>
  );
  return (
    <g>
      <g transform={`translate(0 ${wipp})`}>
        {/* Karosserie */}
        <path d="M-430 -96 V-410 Q-430 -446 -394 -446 H330 Q392 -446 414 -390 L436 -250 V-96 Q436 -80 420 -80 H-414 Q-430 -80 -430 -96 Z" fill={rot > 0.5 ? '#E06C77' : F.h} {...K} />
        <path d="M-430 -170 H436 V-96 Q436 -80 420 -80 H-414 Q-430 -80 -430 -96 Z" fill={rot > 0.5 ? ROT_D : F.m} />
        <path d="M-430 -170 H436" stroke={F.k} strokeWidth={6} />
        <path d="M-400 -420 H300" stroke={F.mint} strokeWidth={9} strokeLinecap="round" opacity={0.9} />
        {/* Fenster mit Briefen */}
        {fenster.map((i) => {
          const x = -400 + i * 140, hell = 1 - schlaf * 0.85;
          return (
            <g key={i} transform={`translate(${x} -380)`}>
              <rect width={118} height={150} rx={14} fill={F.d1} {...K} />
              <rect x={6} y={6} width={106} height={138} rx={10} fill={F.amber} opacity={0.22 * hell} />
              {[0, 1].map((j) => {
                const n = i * 2 + j;
                if (n >= briefe) return null;
                const sp = c01(briefe - n);
                return <g key={j} transform={`translate(${32 + j * 54} ${120 - sp * 20}) scale(${0.32 * sp})`}><rect x={-80} y={-130} width={160} height={110} rx={12} fill={B.h} {...K} strokeWidth={9} /><path d="M-76 -126 L0 -74 L76 -126" fill="none" stroke={F.k} strokeWidth={9} /><circle cx={-22} cy={-64} r={9} fill={F.k} /><circle cx={22} cy={-64} r={9} fill={F.k} /></g>;
              })}
              <path d="M14 18 L40 18" stroke="white" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
            </g>
          );
        })}
        {/* Frontscheibe mit Gesicht */}
        <path d="M312 -380 H372 Q394 -380 400 -360 L420 -236 Q422 -220 406 -220 H312 Z" fill={F.hell} {...K} />
        <Augen t={t} x={364} y={-312} laune={laune} abstand={22} gr={0.85} zu={schlaf} mund={false} />
        <path d={`M346 ${-250 - laune * 4} Q366 ${-250 + laune * 12} 386 ${-250 - laune * 4}`} stroke={F.k} strokeWidth={6} fill="none" strokeLinecap="round" />
        {/* Zielschild */}
        <g transform="translate(-40 -470)">
          <rect x={-150} y={-44} width={300} height={66} rx={10} fill={F.k} stroke={F.k} strokeWidth={6} />
          <text y={2} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={40} fill={schlaf > 0.5 ? '#3B5A4A' : F.amber} letterSpacing="0.04em">{anzeige}</text>
          <path d="M-80 22 V32 M80 22 V32" stroke={F.k} strokeWidth={8} />
        </g>
        {/* Scheinwerfer + Lichtkegel */}
        <circle cx={420} cy={-130} r={18} fill={schlaf > 0.5 ? F.d3 : F.amberH} {...K} strokeWidth={5} />
        {schlaf < 0.5 && <path d="M436 -130 L640 -190 L640 -70 Z" fill={F.amber} opacity={0.12} />}
        <rect x={-446} y={-140} width={28} height={36} rx={6} fill={ROT} {...K} strokeWidth={4} />
        {/* Tür */}
        <path d="M268 -380 V-110" stroke={F.k} strokeWidth={5} opacity={0.5} />
      </g>
      {radG(-270)}{radG(270)}
      {schlaf > 0.5 && <g transform="translate(400 -420)"><Zzz t={t} /></g>}
    </g>
  );
};
const c01 = (x: number) => Math.min(1, Math.max(0, x));

// ─── Stoppuhr (340 × 420). sek 0–10 = verstrichene Sekunden, eine Runde = 10 s ───────────────────────────
export const Stoppuhr: React.FC<{sek: number; farbe?: string}> = ({sek, farbe = '#2CF08F'}) => {
  const k = c01(sek / 10), a = k * Math.PI * 2, R = 128;
  const bogen = k >= 0.999 ? `M0 ${-R} A${R} ${R} 0 1 1 -0.01 ${-R} Z` : `M0 0 L0 ${-R} A${R} ${R} 0 ${k > 0.5 ? 1 : 0} 1 ${Math.sin(a) * R} ${-Math.cos(a) * R} Z`;
  return (
    <g transform="translate(0 -180)">
      <rect x={-26} y={-212} width={52} height={40} rx={8} fill={F.m} {...K} />
      <rect x={-46} y={-232} width={92} height={28} rx={10} fill={F.h} {...K} />
      <path d="M118 -126 l34 -34" stroke={F.k} strokeWidth={22} strokeLinecap="round" /><path d="M118 -126 l34 -34" stroke={F.m} strokeWidth={10} strokeLinecap="round" />
      <circle r={170} fill={F.h} {...K} />
      <path d="M120 -110 A170 170 0 0 1 120 110 L100 96 A146 146 0 0 0 100 -96 Z" fill={F.m} />
      <circle r={146} fill={F.hell} {...K} />
      <path d={bogen} fill={farbe} opacity={0.35} />
      {new Array(10).fill(0).map((_, i) => <path key={i} d={`M0 ${-R + 2} V${-R + 24}`} transform={`rotate(${i * 36})`} stroke={F.k} strokeWidth={7} strokeLinecap="round" />)}
      <path d={`M0 0 L${Math.sin(a) * 112} ${-Math.cos(a) * 112}`} stroke={ROT} strokeWidth={9} strokeLinecap="round" />
      <circle r={14} fill={F.k} />
      <text y={84} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={54} fill={F.k}>{Math.floor(sek + 1e-6)} s</text>
      <path d="M-104 -70 A124 124 0 0 1 -40 -118" stroke="white" strokeWidth={9} fill="none" strokeLinecap="round" />
    </g>
  );
};

// ─── Angel mit Haken von oben (Phishing). haken = y des Hakens (negativ, über dem Boden), schwing ───────
export const Angel: React.FC<{t: number; haken: number; schwing?: number; text?: string}> = ({t, haken, schwing = 1, text = 'DRINGEND!'}) => {
  const w = Math.sin(t * 2.4) * 8 * schwing;
  return (
    <g transform={`rotate(${w} 0 -760)`}>
      <path d={`M0 -760 V${haken - 70}`} stroke={F.mint} strokeWidth={4} />
      <g transform={`translate(0 ${haken - 70})`}>
        <path d="M0 0 V70 Q0 110 36 110 Q70 110 70 76 L56 86" fill="none" stroke={F.k} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0 0 V70 Q0 110 36 110 Q70 110 70 76 L56 86" fill="none" stroke="#C9D6CF" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-2 16 V60" stroke="white" strokeWidth={4} strokeLinecap="round" />
        <g transform="translate(-20 40) rotate(-8)"><rect x={-200} y={-34} width={190} height={62} rx={10} fill={ROT} {...K} strokeWidth={5} /><text x={-105} y={10} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill="white">{text}</text><circle cx={-16} cy={-4} r={7} fill={F.k} /></g>
      </g>
    </g>
  );
};

// ─── Puzzle aus zwei Teilen: NAME links, IBAN rechts. zu 0–1 schiebt zusammen, passt = runde Nase sitzt;
//     sonst eckige Lücke, beide werden rot ──────────────────────────────────────────────────────────────
export const Puzzle: React.FC<{zu: number; passt: boolean; name?: string; iban?: string}> = ({zu, passt, name = 'NAME', iban = 'IBAN'}) => {
  const fertig = zu > 0.98, farbe = fertig ? (passt ? ['#4FC892', '#2C8F64'] : [ROT, ROT_D]) : [F.hell, '#BFE5D2'];
  const off = (1 - zu) * 90 + (fertig && !passt ? 26 : 0);
  const nase = 'M0 -260 V-210 Q46 -230 46 -180 Q46 -130 0 -150 V-80';
  const loch = passt ? nase : 'M0 -260 V-218 H44 V-142 H0 V-80';
  return (
    <g transform="translate(0 -30)">
      <g transform={`translate(${-off} 0)`}>
        <path d={`M-300 -260 H0 ${nase.replace('M0 -260 ', '')} V0 H-300 Z`} fill={farbe[0]} {...K} />
        <path d="M-300 -60 H0 V0 H-300 Z" fill={farbe[1]} opacity={0.6} />
        <path d="M-276 -236 H-160" stroke="white" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
        <text x={-150} y={-112} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={66} fill={F.k}>{name}</text>
      </g>
      <g transform={`translate(${off} 0)`}>
        <path d={`${loch} V0 H300 V-260 Z`} fill={farbe[0]} {...K} />
        <path d="M0 -60 H300 V0 H0 Z" fill={farbe[1]} opacity={0.6} />
        <text x={170} y={-112} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={66} fill={F.k}>{iban}</text>
      </g>
      {fertig && <g transform="translate(0 -330)">{passt
        ? <path d="M-40 0 L-10 30 L46 -34" stroke="#2CF08F" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        : <path d="M-34 -34 L34 34 M34 -34 L-34 34" stroke={ROT} strokeWidth={22} strokeLinecap="round" />}</g>}
    </g>
  );
};

// ─── Handy mit Namens-Warnung (340 × 600). tipp 0–1 = Finger drückt „Abbrechen“, wackel = Handy zittert ──
export const WarnHandy: React.FC<{t: number; tipp?: number; wackel?: number; auf?: number}> = ({t, tipp = 0, wackel = 0, auf = 1}) => {
  const z = Math.sin(t * 50) * 5 * wackel;
  return (
    <g transform={`rotate(${z} 0 -300)`}>
      <rect x={-170} y={-600} width={340} height={600} rx={46} fill={F.d2} {...K} />
      <rect x={-148} y={-572} width={296} height={540} rx={30} fill={F.hell} stroke={F.k} strokeWidth={5} />
      <rect x={-40} y={-562} width={80} height={14} rx={7} fill={F.d2} />
      <g opacity={auf}>
        <path d="M0 -520 L64 -408 H-64 Z" fill={ROT} {...K} strokeWidth={6} />
        <text y={-424} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={66} fill="white">!</text>
        <text y={-342} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={38} fill={F.k}>Name passt</text>
        <text y={-298} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={38} fill={F.k}>nicht zur IBAN</text>
        <rect x={-120} y={-238} width={240} height={70} rx={35} fill={'#2C8F64'} {...K} strokeWidth={5} transform={`translate(0 ${tipp * 4})`} />
        <text y={-191} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill="white">Abbrechen</text>
        <rect x={-120} y={-150} width={240} height={62} rx={31} fill="none" stroke="#9FB5AA" strokeWidth={4} />
        <text y={-109} textAnchor="middle" fontFamily={FONT.body} fontWeight={700} fontSize={28} fill="#7C9488">Trotzdem senden</text>
      </g>
      {tipp > 0.01 && <g transform={`translate(${70 + (1 - tipp) * 260} ${-196 + (1 - tipp) * 230}) rotate(-40)`}>
        <rect x={-28} y={0} width={56} height={320} rx={26} fill="#F3C9A0" {...K} />
        <path d="M-18 40 Q0 60 18 40" stroke="#D49D6E" strokeWidth={5} fill="none" />
        <path d="M-14 30 V220" stroke="#FFE3C7" strokeWidth={8} strokeLinecap="round" />
      </g>}
    </g>
  );
};

// ─── Hintergrund: Straße bei Nacht mit Haltestellen, Laternen und Bahnhofsuhren (Nullpunkt Boden links) ──
export const Haltestellen: React.FC<{t: number; breite?: number; licht?: number}> = ({t, breite = 5200, licht = 0.7}) => {
  const n = Math.ceil(breite / 260);
  return (
    <g>
      {new Array(n).fill(0).map((_, i) => {
        const x = i * 260 + random(`hx${i}`) * 40, h = 260 + random(`hh${i}`) * 260, b = 200 + random(`hb${i}`) * 50;
        return (
          <g key={i} transform={`translate(${x} 0)`}>
            <rect x={0} y={-h} width={b} height={h} fill="#0C291D" />
            {new Array(Math.floor(h / 90)).fill(0).map((_, j) => new Array(3).fill(0).map((__, k) => <rect key={`${j}${k}`} x={24 + k * ((b - 48) / 3)} y={-h + 34 + j * 90} width={(b - 80) / 3} height={44} rx={5} fill="#FFC25A" opacity={(random(`hw${i}${j}${k}`) > 0.55 ? 0.15 : 0.035) * licht} />))}
          </g>
        );
      })}
      {/* Laternen und Haltestellen-Schilder */}
      {new Array(Math.ceil(breite / 520)).fill(0).map((_, i) => (
        <g key={i} transform={`translate(${i * 520 + 130} 0)`}>
          <path d="M0 0 V-300 Q0 -330 30 -330 H52" stroke="#16432F" strokeWidth={10} fill="none" />
          <circle cx={56} cy={-318} r={12} fill="#FFC25A" opacity={0.5 * licht + 0.1 * Math.sin(t * 2 + i)} />
          <path d="M56 -306 L10 0 H102 Z" fill="#FFC25A" opacity={0.035 * licht} />
          {i % 2 === 0 && <g transform="translate(250 0)"><path d="M0 0 V-210" stroke="#16432F" strokeWidth={8} /><circle cy={-228} r={30} fill="#103A29" stroke="#1E5A41" strokeWidth={5} /><text y={-216} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill="#2A7552">H</text></g>}
        </g>
      ))}
      {/* große Bahnhofsuhren, Zeiger laufen leise */}
      {new Array(Math.ceil(breite / 1300)).fill(0).map((_, i) => (
        <g key={i} transform={`translate(${i * 1300 + 640} -520)`}>
          <path d="M0 60 V520" stroke="#123526" strokeWidth={14} />
          <circle r={64} fill="#0E3022" stroke="#1E5A41" strokeWidth={8} />
          {new Array(12).fill(0).map((_, k) => <path key={k} d="M0 -50 V-40" transform={`rotate(${k * 30})`} stroke="#2A7552" strokeWidth={5} />)}
          <path d="M0 0 V-42" transform={`rotate(${t * 36 + i * 90})`} stroke="#3C8F68" strokeWidth={5} strokeLinecap="round" />
          <path d="M0 0 V-28" transform={`rotate(${t * 3 + i * 40})`} stroke="#3C8F68" strokeWidth={7} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};

/** Wochenleiste Mo–So. arbeit = grüne Tage, schlaf 0–1 färbt Sa/So rot, aktiv = hervorgehobener Tag (0–6, −1 keiner) */
export const Woche: React.FC<{zeig: number; schlaf?: number; aktiv?: number}> = ({zeig, schlaf = 0, aktiv = -1}) => (
  <g transform="translate(0 -40)">
    {['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((d, i) => {
      const k = c01(zeig * 7 - i), we = i > 4;
      return (
        <g key={d} transform={`translate(${(i - 3) * 132} 0) scale(${k}) translate(0 ${aktiv === i ? -16 : 0})`}>
          <rect x={-58} y={-120} width={116} height={120} rx={18} fill={we ? (schlaf > 0.5 ? ROT : F.d3) : F.h} {...K} />
          <path d="M-58 -40 H58" stroke={F.k} strokeWidth={4} opacity={0.25} />
          <text y={-52} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={46} fill={F.k}>{d}</text>
          {!we && <path d="M-16 -18 l10 10 l22 -22" stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          {we && schlaf > 0.5 && <path d="M-14 -26 l28 20 M14 -26 l-28 20" stroke={F.k} strokeWidth={7} strokeLinecap="round" />}
        </g>
      );
    })}
  </g>
);
