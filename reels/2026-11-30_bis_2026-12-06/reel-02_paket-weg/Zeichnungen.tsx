import React from 'react';
import {interpolateColors, random} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {F} from '../../2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/Zeichnungen';

// Neue Motive für „Paket weg: Wer zahlt?“ (06.12.2026).
// Selbst gezeichnetes SVG, Nullpunkt = Mitte unten, Kontur F.k mit 6 px, zwei Schattentöne, ein Glanzstrich.

const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const misch = (k: number, a: string, b: string) => interpolateColors(c01(k), [0, 1], [a, b]);
/** Karton-Braun für das Paket, Shop-Petrol für den Händler, Wagen-Grau für den Paketdienst (keine echte Marke) */
export const KA = {h: '#E2A866', m: '#C0844A', d: '#8E5A2C', band: '#F3D59B'};
export const SH = {h: '#5FD0C4', m: '#2E9C92', d: '#1B6660', hell: '#D9F7F3'};
export const WG = {h: '#C9D3DC', m: '#9AA9B6', d: '#66778A'};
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

// ─── Paket-Held: Karton mit Gesicht (380 × 300) ───────────────────────────────────────────────────────────────
// laune, blick, schreck 0–1, offen 0–1 = Klappen auf (Kopfhörer schauen raus), geist 0–1 = nur gestrichelter Umriss (weg),
// huepf 0–1 kleiner Hüpfer, etikett = Text auf dem Adressaufkleber
export const Karton: React.FC<{t: number; laune?: number; blick?: number; schreck?: number; offen?: number; geist?: number; huepf?: number; etikett?: string}> = ({t, laune = 0.6, blick = 0, schreck = 0, offen = 0, geist = 0, huepf = 0, etikett = 'AN: DICH'}) => {
  const hub = Math.sin(c01(huepf) * Math.PI) * 70, w = Math.PI * offen * 0.62;
  const voll = 1 - geist;
  return (
    <g transform={`translate(0 ${-hub})`}>
      {geist > 0.01 && <path d="M-190 -300 H190 V0 H-190 Z" fill="none" stroke="#F4FFF9" strokeWidth={6} strokeDasharray="22 18" opacity={geist * 0.75} />}
      <g opacity={voll}>
        {/* Klappen */}
        {offen > 0.01 && [-1, 1].map((r) => <path key={r} d={`M${r * 190} -300 L0 -300 L${r * Math.cos(w) * 20} ${-300 - Math.sin(w) * 120} L${r * (190 + Math.sin(w) * 40)} ${-300 - Math.sin(w) * 110} Z`} fill={KA.m} {...K} />)}
        {offen > 0.2 && <g transform={`translate(0 ${-300 + 40 - offen * 90})`}><Kopfhoerer /></g>}
        <path d="M-190 -300 H190 V-8 Q190 0 182 0 H-182 Q-190 0 -190 -8 Z" fill={KA.h} {...K} />
        <path d="M128 -297 H187 V-4 H150 Q166 -150 128 -297 Z" fill={KA.m} />
        <path d="M-188 -40 H186 V-4 H-188 Z" fill={KA.m} opacity={0.6} />
        {/* Klebeband */}
        {offen < 0.05 && <rect x={-34} y={-303} width={68} height={120} fill={KA.band} {...K} strokeWidth={4} />}
        <path d="M-168 -276 V-190" stroke="white" strokeWidth={9} strokeLinecap="round" opacity={0.45} />
        {/* Adressaufkleber */}
        <g transform="translate(-92 -92)">
          <rect x={-66} y={-36} width={132} height={70} rx={6} fill="#F7F4EC" {...K} strokeWidth={4} />
          <text y={-8} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={20} fill={F.k}>{etikett}</text>
          <path d="M-46 10 H40 M-46 22 H20" stroke="#9AA" strokeWidth={5} strokeLinecap="round" />
        </g>
        {/* Pfeil „oben“ */}
        <path d="M120 -120 V-78 M104 -104 L120 -122 L136 -104" stroke={KA.d} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Gesicht t={t} y={-196} laune={laune} blick={blick} schreck={schreck} abstand={44} gr={0.95} seed={2} />
      </g>
    </g>
  );
};

// ─── Kopfhörer (240 breit, Mitte unten) mit Preisschild ────────────────────────────────────────────────────────
export const Kopfhoerer: React.FC<{preis?: string}> = ({preis}) => (
  <g>
    <path d="M-92 -40 Q-100 -210 0 -214 Q100 -210 92 -40" stroke={F.k} strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d="M-92 -40 Q-100 -210 0 -214 Q100 -210 92 -40" stroke="#3A4250" strokeWidth={16} fill="none" strokeLinecap="round" />
    {[-1, 1].map((r) => <g key={r} transform={`translate(${r * 92} -50)`}>
      <rect x={-34} y={-56} width={68} height={108} rx={30} fill="#55606F" {...K} />
      <rect x={r > 0 ? -34 : 6} y={-44} width={28} height={84} rx={14} fill={GRUEN} {...K} strokeWidth={4} />
      <path d="M-18 -40 V-10" stroke="white" strokeWidth={5} strokeLinecap="round" opacity={0.4} />
    </g>)}
    {preis && <g transform="translate(150 -170) rotate(14)">
      <path d="M-14 -40 L70 -40 L94 0 L70 40 L-14 40 Z" fill={F.amber} {...K} />
      <circle cx={0} cy={0} r={9} fill={F.k} />
      <path d="M-14 0 Q-60 -10 -64 -40" stroke={F.k} strokeWidth={4} fill="none" />
      <text x={44} y={14} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={38} fill={F.k}>{preis}</text>
    </g>}
  </g>
);

// ─── Haustür (Rahmen 360 × 600) mit Fußmatte, Lampe und Schild „Abstellen?“ ────────────────────────────────────
// auf 0–1 Tür geht auf, licht 0–1 Lampe, schild: '' kein Schild, 'nein' = rotes X, 'ja' = grüner Haken (Abstellgenehmigung)
export const Haustuer: React.FC<{t: number; auf?: number; licht?: number; schild?: '' | 'nein' | 'ja'; nummer?: string}> = ({t, auf = 0, licht = 1, schild = '', nummer = '12'}) => (
  <g>
    {/* Mauer */}
    <path d="M-250 -640 H250 V0 H-250 Z" fill="#163F2E" {...K} />
    {new Array(8).fill(0).map((_, i) => <path key={i} d={`M-244 ${-80 * i - 40} H244`} stroke="#0F3022" strokeWidth={5} />)}
    {/* Lampe */}
    <circle cx={-200} cy={-520} r={110} fill="#FFC25A" opacity={0.12 * licht * (0.85 + 0.15 * Math.sin(t * 7))} />
    <rect x={-222} y={-560} width={44} height={60} rx={10} fill={misch(licht, '#5E6B66', '#FFE6AE')} {...K} strokeWidth={5} />
    {/* Türrahmen und Tür */}
    <rect x={-150} y={-580} width={300} height={580} rx={10} fill={F.k} />
    <rect x={-138} y={-568} width={276} height={568} rx={8} fill="#2A1810" />
    <g transform={`translate(-138 0) scale(${1 - auf * 0.8} 1)`}>
      <rect x={0} y={-568} width={276} height={568} rx={8} fill={SH.d} {...K} />
      <rect x={30} y={-530} width={216} height={200} rx={10} fill={SH.m} {...K} strokeWidth={5} />
      <rect x={30} y={-290} width={216} height={240} rx={10} fill={SH.m} {...K} strokeWidth={5} />
      <path d="M52 -510 V-420" stroke="white" strokeWidth={7} strokeLinecap="round" opacity={0.35} />
      <circle cx={236} cy={-300} r={14} fill={F.amber} {...K} strokeWidth={4} />
    </g>
    <g transform="translate(0 -612)"><rect x={-46} y={-26} width={92} height={50} rx={8} fill="#F7F4EC" {...K} strokeWidth={4} /><text y={14} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill={F.k}>{nummer}</text></g>
    {/* Fußmatte */}
    <path d="M-190 0 L-170 -26 H170 L190 0 Z" fill="#7A4A2A" {...K} strokeWidth={5} />
    <path d="M-150 -13 H150" stroke="#A8714A" strokeWidth={5} strokeDasharray="10 10" />
    {/* Schild „Abstellen?“ */}
    {schild !== '' && <g transform="translate(205 -330)">
      <rect x={-70} y={-60} width={140} height={120} rx={12} fill="#F7F4EC" {...K} strokeWidth={5} />
      <text y={-28} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={18} fill={F.k}>ABSTELLEN</text>
      {/* kleines Paket */}
      <rect x={-22} y={-14} width={44} height={34} fill={KA.h} {...K} strokeWidth={3} />
      {schild === 'nein' ? <path d="M-40 -18 L40 52 M40 -18 L-40 52" stroke={ROT} strokeWidth={11} strokeLinecap="round" /> : <path d="M-36 20 L-10 46 L42 -14" stroke="#14A866" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
    </g>}
  </g>
);

// ─── Lieferwagen (680 × 380), Marke frei erfunden: „PAKETDIENST“ ──────────────────────────────────────────────
// rad = Drehwinkel der Räder in Umdrehungen, tuer 0–1 Schiebetür auf, licht 0–1, wackel 0–1 Federn beim Bremsen
export const Lieferwagen: React.FC<{t: number; rad?: number; tuer?: number; licht?: number; wackel?: number; auftrag?: number}> = ({t, rad = 0, tuer = 0, licht = 1, wackel = 0, auftrag = 0}) => {
  const kipp = Math.sin(t * 18) * 2 * wackel;
  const Rad = ({x}: {x: number}) => <g transform={`translate(${x} -58) rotate(${rad * 360})`}><circle r={58} fill={F.k} /><circle r={30} fill="#8C98A4" stroke={F.k} strokeWidth={5} /><path d="M-24 0 H24 M0 -24 V24" stroke={F.k} strokeWidth={6} /></g>;
  return (
    <g>
      <g transform={`rotate(${kipp} 0 -60)`}>
        <path d="M-330 -380 H170 Q200 -380 214 -350 L300 -210 Q330 -200 330 -160 V-70 H-330 Z" fill={WG.h} {...K} />
        <path d="M-330 -120 H330 V-70 H-330 Z" fill={WG.m} {...K} strokeWidth={5} />
        <path d="M180 -350 L262 -220 H180 Z" fill={misch(licht, '#3C5566', '#BFE6FF')} {...K} strokeWidth={5} />
        <path d="M-310 -360 V-280" stroke="white" strokeWidth={9} strokeLinecap="round" opacity={0.55} />
        {/* Schiebetür */}
        <rect x={-40} y={-350} width={200} height={240} rx={8} fill={F.k} />
        <g transform={`translate(${-tuer * 190} 0)`}><rect x={-40} y={-350} width={200} height={240} rx={8} fill={WG.h} {...K} strokeWidth={5} /><path d="M130 -240 H150" stroke={F.k} strokeWidth={8} strokeLinecap="round" /></g>
        {tuer > 0.3 && new Array(3).fill(0).map((_, i) => <rect key={i} x={-20 + i * 56} y={-200 - (i % 2) * 40} width={50} height={42} fill={KA.h} {...K} strokeWidth={4} opacity={c01((tuer - 0.3) * 3)} />)}
        {/* Aufschrift */}
        <g transform="translate(-190 -250)"><rect x={-120} y={-44} width={240} height={88} rx={14} fill="#F7F4EC" {...K} strokeWidth={5} /><text y={-6} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={F.k}>PAKETDIENST</text><rect x={-36} y={10} width={72} height={24} fill={KA.h} {...K} strokeWidth={3} /></g>
        {/* Scheinwerfer */}
        <circle cx={316} cy={-140} r={14} fill={misch(licht, '#888', '#FFF2B8')} {...K} strokeWidth={4} />
        {licht > 0.2 && <path d="M330 -150 L520 -190 L520 -90 Z" fill="#FFF2B8" opacity={0.12 * licht} />}
        {/* Auftragszettel am Faden: „Auftrag vom Shop“ */}
        {auftrag > 0.01 && <g transform={`translate(-200 -380) rotate(${Math.sin(t * 3) * 3} 0 0)`} opacity={auftrag}><path d="M0 0 V-70" stroke={F.k} strokeWidth={6} /><rect x={-90} y={-160} width={180} height={92} rx={10} fill={F.amberH} {...K} strokeWidth={5} /><text y={-122} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={26} fill={F.k}>AUFTRAG</text><text y={-88} textAnchor="middle" fontFamily={FONT.body} fontWeight={800} fontSize={24} fill={F.k}>VOM SHOP</text></g>}
      </g>
      <Rad x={-200} /><Rad x={200} />
    </g>
  );
};

// ─── Online-Shop als Lagerhaus mit Gesicht (600 × 560) ─────────────────────────────────────────────────────────
// laune, blick, tor 0–1 Rolltor auf, schreck 0–1, haken 0–1 = Kästchen „geliefert“ am Schild (0 leer, 1 Haken)
export const Shop: React.FC<{t: number; laune?: number; blick?: number; tor?: number; schreck?: number; geliefert?: number}> = ({t, laune = 0.6, blick = 0, tor = 0, schreck = 0, geliefert = -1}) => (
  <g>
    <path d="M-300 -440 L0 -540 L300 -440 V0 H-300 Z" fill={SH.m} {...K} />
    <path d="M220 -466 L297 -440 V-3 H248 Q268 -230 220 -466 Z" fill={SH.d} />
    <path d="M-276 -420 V-260" stroke="white" strokeWidth={9} strokeLinecap="round" opacity={0.4} />
    {/* Schild ONLINE-SHOP mit Wagen */}
    <g transform="translate(0 -470)">
      <rect x={-190} y={-44} width={380} height={86} rx={14} fill={SH.hell} {...K} strokeWidth={5} />
      <path d="M-160 -18 H-140 L-124 20 H-84 L-74 -8 H-134" stroke={F.k} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={-122} cy={32} r={6} fill={F.k} /><circle cx={-88} cy={32} r={6} fill={F.k} />
      <text x={40} y={14} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={40} fill={F.k}>ONLINE-SHOP</text>
    </g>
    <Gesicht t={t} y={-330} laune={laune} blick={blick} schreck={schreck} abstand={70} gr={1.1} seed={5} />
    {/* Rolltor */}
    <rect x={-190} y={-220} width={380} height={220} fill={F.k} />
    {new Array(3).fill(0).map((_, i) => <rect key={i} x={-150 + i * 100} y={-120} width={80} height={60} fill={KA.h} {...K} strokeWidth={4} opacity={tor > 0.3 ? 1 : 0} />)}
    {tor < 0.97 && <g><rect x={-190} y={-220} width={380} height={220 * (1 - tor)} fill={WG.h} {...K} strokeWidth={5} />{new Array(6).fill(0).map((_, i) => -190 + i * 34 < -220 + 220 * (1 - tor) - 6 ? <path key={i} d={`M-186 ${-190 + i * 34} H186`} stroke={WG.d} strokeWidth={4} /> : null)}</g>}
    <rect x={-200} y={-236} width={400} height={26} rx={6} fill={SH.d} {...K} strokeWidth={5} />
    {/* Liste „geliefert?“ */}
    {geliefert >= 0 && <g transform="translate(250 -260)">
      <rect x={-110} y={-54} width={220} height={108} rx={12} fill="#F7F4EC" {...K} strokeWidth={5} />
      <rect x={-92} y={-20} width={40} height={40} rx={6} fill="white" {...K} strokeWidth={5} />
      {geliefert > 0.5 && <path d="M-86 0 L-74 12 L-56 -14" stroke="#14A866" strokeWidth={8} fill="none" strokeLinecap="round" />}
      <text x={20} y={12} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={26} fill={F.k}>geliefert</text>
    </g>}
  </g>
);

// ─── Risiko-Sack (200 × 190): schwerer Sack mit Aufschrift RISIKO, hängt an einem Gurt ──────────────────────────
export const RisikoSack: React.FC<{t: number; wackel?: number; farbe?: string}> = ({t, wackel = 0, farbe = '#D9CBB0'}) => (
  <g transform={`rotate(${Math.sin(t * 6) * 4 * wackel} 0 -190)`}>
    <path d="M-40 -190 Q0 -236 40 -190" stroke={F.k} strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M-50 -180 Q-110 -150 -96 -40 Q-86 0 0 0 Q86 0 96 -40 Q110 -150 50 -180 Q0 -196 -50 -180 Z" fill={farbe} {...K} />
    <path d="M-50 -180 Q0 -160 50 -180" stroke={F.k} strokeWidth={6} fill="none" />
    <path d="M60 -150 Q84 -90 70 -30 Q40 -10 30 -6 Q80 -40 60 -150 Z" fill="#B3A285" />
    <path d="M-74 -140 Q-86 -100 -80 -70" stroke="white" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.45} />
    <text y={-62} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill={F.k}>RISIKO</text>
    <path d="M-36 -30 H36" stroke={F.k} strokeWidth={6} strokeLinecap="round" opacity={0.35} />
  </g>
);

// ─── Handy mit Sendungsverfolgung oder Mail an den Shop (280 × 520) ───────────────────────────────────────────
// art 'verfolgung': schritt 0–3 Häkchen (Bestellt, Unterwegs, Zugestellt), frage 0–1 rotes „?“ neben „Zugestellt“
// art 'mail': An: Shop, Betreff „Paket nicht angekommen“, senden 0–1 fliegt raus
export const PaketHandy: React.FC<{t: number; art?: 'verfolgung' | 'mail'; schritt?: number; frage?: number; senden?: number}> = ({t, art = 'verfolgung', schritt = 3, frage = 0, senden = 0}) => {
  const zeilen = ['Bestellt', 'Unterwegs', 'Zugestellt'];
  return (
    <g>
      <rect x={-140} y={-520} width={280} height={520} rx={36} fill="#1D2630" {...K} />
      <rect x={-118} y={-490} width={236} height={448} rx={18} fill="#F4F8F6" stroke={F.k} strokeWidth={4} />
      <rect x={-30} y={-512} width={60} height={10} rx={5} fill="#3A4652" />
      {art === 'verfolgung' ? <g>
        <text y={-446} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={26} fill={F.k}>Dein Paket</text>
        <path d="M-86 -390 V-170" stroke="#C9D3DC" strokeWidth={8} />
        {zeilen.map((z, i) => {
          const an = schritt > i + 0.5, y = -390 + i * 110, letzte = i === 2;
          return <g key={z} transform={`translate(-86 ${y})`}>
            <circle r={20} fill={an ? (letzte ? '#14A866' : '#7FB89E') : 'white'} {...K} strokeWidth={4} />
            {an && <path d="M-10 0 L-3 8 L11 -9" stroke="white" strokeWidth={6} fill="none" strokeLinecap="round" />}
            <text x={34} y={9} fontFamily={FONT.body} fontWeight={letzte ? 900 : 800} fontSize={26} fill={an ? F.k : '#9AA'}>{z}</text>
          </g>;
        })}
        {frage > 0.01 && <g transform={`translate(132 -232) scale(${frage})`}><circle r={26} fill={ROT} {...K} strokeWidth={4} /><text y={12} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={36} fill="white">?</text></g>}
        <rect x={-96} y={-120} width={192} height={52} rx={12} fill="#E3EBE7" /><text y={-86} textAnchor="middle" fontFamily={FONT.body} fontWeight={800} fontSize={20} fill="#5A6A63">vor die Haustür</text>
      </g> : <g>
        <text x={-96} y={-440} fontFamily={FONT.body} fontWeight={900} fontSize={24} fill={F.k}>Neue Nachricht</text>
        <text x={-96} y={-392} fontFamily={FONT.body} fontWeight={800} fontSize={22} fill="#5A6A63">An:</text><text x={-50} y={-392} fontFamily={FONT.body} fontWeight={900} fontSize={22} fill={SH.d}>Online-Shop</text>
        <path d="M-96 -376 H96" stroke="#C9D3DC" strokeWidth={4} />
        <text x={-96} y={-340} fontFamily={FONT.body} fontWeight={900} fontSize={21} fill={F.k}>Paket nicht</text><text x={-96} y={-314} fontFamily={FONT.body} fontWeight={900} fontSize={21} fill={F.k}>angekommen</text>
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M-96 ${-270 + i * 30} H${60 - (i % 2) * 50}`} stroke="#C9D3DC" strokeWidth={8} strokeLinecap="round" />)}
        <g transform={`translate(${senden * 260} ${-130 - senden * 260}) rotate(${-senden * 30})`} opacity={1 - c01((senden - 0.7) * 3)}>
          <rect x={-70} y={-32} width={140} height={64} rx={16} fill={GRUEN} {...K} strokeWidth={4} />
          <path d="M-20 -14 L26 0 L-20 14 L-12 0 Z" fill={F.k} />
        </g>
      </g>}
    </g>
  );
};

// ─── Greifhand von links (Arm im dunklen Ärmel), greif 0–1 = Hand schließt sich, Nullpunkt = Fingerspitzen ─────
export const Greifhand: React.FC<{greif?: number}> = ({greif = 0}) => (
  <g>
    <path d="M-900 -30 L-150 -60 Q-110 -62 -110 -20 L-120 30 L-900 40 Z" fill="#1E2A33" {...K} />
    <path d="M-140 -50 Q-70 -70 -30 -40 L-10 -20" stroke={F.k} strokeWidth={6} fill="#E8B58C" />
    <path d="M-150 -50 Q-60 -78 0 -46 Q14 -36 0 -24 L-60 -20 Q-30 0 -6 6 Q8 14 -2 26 Q-60 30 -130 24 Z" fill="#E8B58C" {...K} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${-46 + i * 4} ${-40 + i * 16} q${40 - greif * 34} ${-4 + greif * 10} ${50 - greif * 30} ${greif * 26}`} stroke={F.k} strokeWidth={6} fill="none" strokeLinecap="round" />)}
  </g>
);

// ─── Hecke (420 × 220), aus der die Hand kommt ────────────────────────────────────────────────────────────────
export const Hecke: React.FC<{t: number; raschel?: number}> = ({t, raschel = 0}) => (
  <g transform={`rotate(${Math.sin(t * 30) * 2 * raschel} 0 0)`}>
    {[-150, -60, 40, 130].map((x, i) => <circle key={i} cx={x} cy={-110 - (i % 2) * 40} r={100 - (i % 2) * 10} fill={i % 2 ? '#1F6B45' : '#185A3A'} {...K} />)}
    <path d="M-250 0 H230 V-90 H-250 Z" fill="#185A3A" />
    <path d="M-250 0 H230" stroke={F.k} strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-180 + i * 85 + random(`bh${i}`) * 20} cy={-120 - random(`bv${i}`) * 60} r={8} fill={i % 2 ? ROT : F.amber} opacity={0.6 + 0.3 * Math.sin(t * 3 + i)} />)}
  </g>
);

// ─── Hintergrund: Reihenhäuser im Advent, Sterne in den Fenstern flackern, vor manchen Türen ein Paketstapel ────
export const Adventsgasse: React.FC<{t: number; breite?: number; licht?: number}> = ({t, breite = 5600, licht = 0.7}) => {
  const n = Math.ceil(breite / 260);
  return (
    <g>
      {new Array(n).fill(0).map((_, i) => {
        const x = i * 260, h = 360 + random(`ah${i}`) * 180, b = 240;
        const stern = (cx: number, cy: number, k: number) => <path d={new Array(10).fill(0).map((_, j) => { const r = j % 2 ? 9 : 22, a = (j * Math.PI) / 5 - Math.PI / 2; return `${j ? 'L' : 'M'}${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}`; }).join(' ') + 'Z'} fill="#FFD27A" opacity={(0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 2.4 + k))) * licht} />;
        return (
          <g key={i} transform={`translate(${x} 0)`}>
            <path d={`M0 0 V${-h} L${b / 2} ${-h - 110} L${b} ${-h} V0 Z`} fill={i % 2 ? '#0C2A1D' : '#0E3123'} />
            {[0, 1].map((j) => <g key={j}><rect x={34 + j * 100} y={-h + 50} width={72} height={84} rx={6} fill="#FFC25A" opacity={0.07 * licht} />{random(`as${i}${j}`) > 0.35 && stern(70 + j * 100, -h + 92, i * 1.7 + j)}</g>)}
            <rect x={90} y={-150} width={60} height={150} rx={6} fill="#082015" />
            {random(`ap${i}`) > 0.55 && <g transform="translate(170 0)" opacity={0.55}><rect x={-26} y={-44} width={52} height={44} fill="#3B2A1A" /><rect x={-18} y={-76} width={38} height={32} fill="#3B2A1A" /></g>}
          </g>
        );
      })}
    </g>
  );
};
