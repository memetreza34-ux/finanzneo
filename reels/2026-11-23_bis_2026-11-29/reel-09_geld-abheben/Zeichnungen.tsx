import React from 'react';
import {random} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {F} from '../reel-03_girokonto-zinsen/Zeichnungen';

// Neue Motive für „Geld abheben: Warum kostet das Geld?“ (29.11.2026).
// Selbst gezeichnetes SVG, Nullpunkt = Mitte unten, Kontur F.k mit 6 px, zwei Schattentöne, ein Glanzstrich.

const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const c01 = (x: number) => Math.min(1, Math.max(0, x));
/** Fremder Automat: kühles Grau-Violett, damit er nicht nach „deiner“ grünen Bank aussieht */
export const A = {h: '#B9B4D6', m: '#8C86B4', d: '#5E5888', hell: '#E8E6F7', rot: '#FF4D5E', rotD: '#B8283A'};

// ─── Augen mit Mund: laune −1 böse … 1 froh, blick −1…1 ───────────────────────────────────────────────────
const Gesicht: React.FC<{t: number; y: number; laune: number; blick?: number; abstand?: number; gr?: number; seed?: number}> = ({t, y, laune, blick = 0, abstand = 30, gr = 1, seed = 0}) => {
  const zu = (t + seed * 0.7) % 3.6 < 0.12;
  return (
    <g transform={`translate(0 ${y}) scale(${gr})`}>
      {[-1, 1].map((r) => (
        <g key={r} transform={`translate(${r * abstand} 0)`}>
          {zu ? <path d="M-15 2 q15 10 30 0" stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" /> : <g><circle r={18} fill="white" stroke={F.k} strokeWidth={5} /><circle cx={blick * 6} cy={2 - laune * 2} r={8.5} fill={F.k} /><circle cx={blick * 6 + 3} cy={-2} r={3} fill="white" /></g>}
          {laune < -0.1 && <path d={`M${-16 * r} ${-26 + laune * 5} L${16 * r} -31`} stroke={F.k} strokeWidth={6} strokeLinecap="round" />}
          {laune > 0.75 && <path d={`M${-12 * r} -30 Q0 -38 ${12 * r} -30`} stroke={F.k} strokeWidth={5} fill="none" strokeLinecap="round" />}
        </g>
      ))}
      <path d={`M-22 ${38 - laune * 5} Q0 ${38 + laune * 20} 22 ${38 - laune * 5}`} stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Ein einzelner Geldschein (120 × 60), Mitte = Mittelpunkt */
export const Schein: React.FC<{wert?: string}> = ({wert = '50'}) => (
  <g>
    <rect x={-60} y={-30} width={120} height={60} rx={6} fill={F.amberH} {...K} strokeWidth={5} />
    <rect x={-54} y={-24} width={108} height={48} rx={4} fill="none" stroke={F.amber} strokeWidth={4} />
    <circle cx={-30} cy={0} r={13} fill={F.amber} />
    <text x={22} y={11} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={F.br1}>{wert}</text>
  </g>
);

// ─── Karten-Held: deine Bankkarte mit Gesicht und Beinen (300 × 330) ─────────────────────────────────────────
// geh = Laufen (Beine), laune, blick, kreuz 0–1 = Beine überkreuzt (muss dringend), arm 0–1 = Arm hebt sich (zeigt/drückt),
// scheine 0–1 = hält ein Scheinbündel, tuete = Einkaufstüte in der Hand, sprung 0–1 = kleiner Freudensprung
export const KartenHeld: React.FC<{t: number; laune?: number; blick?: number; geh?: number; kreuz?: number; arm?: number; scheine?: number; tuete?: boolean; sprung?: number}> = ({t, laune = 0.6, blick = 0, geh = 0, kreuz = 0, arm = 0, scheine = 0, tuete = false, sprung = 0}) => {
  const p = t * 13, hub = Math.abs(Math.sin(p)) * 10 * geh + Math.sin(sprung * Math.PI) * 90 + Math.sin(t * 22) * 3 * kreuz;
  const bein = (v: number, x: number) => {
    const s = Math.sin(p + v) * geh, cc = Math.cos(p + v) * geh, kx = kreuz * (x < 0 ? 36 : -36);
    return <path d={`M${x} -112 Q${x + s * 24 + kx * 0.5} -60 ${x + s * 46 + kx} ${-6 - Math.max(0, cc) * 28} h${x < 0 ? -22 : 22}`} stroke={F.k} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
  };
  const armW = -20 - arm * 110;
  return (
    <g transform={`translate(0 ${-hub})`}>
      {bein(0, -48)}{bein(Math.PI, 48)}
      {/* linker Arm, hält Scheine oder Tüte */}
      <path d={`M-132 -200 Q-176 -170 -170 ${-128 + scheine * -20}`} stroke={F.k} strokeWidth={14} fill="none" strokeLinecap="round" />
      {tuete && <g transform="translate(-172 -118)"><path d="M-40 0 H40 L34 96 H-34 Z" fill={F.hell} {...K} /><path d="M-22 0 Q-22 -34 0 -34 Q22 -34 22 0" stroke={F.k} strokeWidth={7} fill="none" /><rect x={-30} y={30} width={60} height={16} rx={6} fill={F.amber} /><path d="M-26 8 V84" stroke="white" strokeWidth={6} opacity={0.7} strokeLinecap="round" /></g>}
      {scheine > 0.01 && <g transform={`translate(-176 ${-150}) rotate(-14) scale(${scheine})`}><g transform="translate(6 -14) rotate(-10)"><Schein /></g><g transform="translate(-4 -4) rotate(6)"><Schein /></g><Schein /></g>}
      {/* rechter Arm: hebt sich zum Zeigen/Drücken */}
      <path d={`M132 -200 Q${172 + arm * 30} ${-190 + armW * 0.3} ${176 + arm * 54} ${-150 + armW}`} stroke={F.k} strokeWidth={14} fill="none" strokeLinecap="round" />
      <circle cx={176 + arm * 54} cy={-150 + armW} r={13} fill={F.hell} stroke={F.k} strokeWidth={5} />
      {/* Kartenkörper */}
      <rect x={-150} y={-292} width={300} height={186} rx={24} fill={F.h} {...K} />
      <path d="M150 -268 V-130 Q150 -106 126 -106 H40 Q120 -150 150 -268 Z" fill={F.m} />
      <rect x={-146} y={-256} width={292} height={28} fill={F.d3} />
      <rect x={-118} y={-212} width={58} height={44} rx={9} fill={F.amber} {...K} strokeWidth={5} />
      <path d="M-118 -190 H-60 M-89 -212 V-168" stroke="#D99A35" strokeWidth={4} />
      <path d="M-128 -278 H40" stroke={F.mint} strokeWidth={6} strokeLinecap="round" opacity={0.8} />
      <path d="M-120 -128 H-20 M-4 -128 H40" stroke={F.d3} strokeWidth={8} strokeLinecap="round" opacity={0.6} />
      <Gesicht t={t} y={-192} laune={laune} blick={blick} abstand={28} gr={0.9} seed={1} />
    </g>
  );
};

// ─── Fremder Geldautomat mit Gesicht (380 × 640) ────────────────────────────────────────────────────────────
// schild = Text oben, anzeige = Text auf dem Bildschirm (\n trennt Zeilen), anzeigeFarbe, laune, blick,
// hand 0–1 = Hand mit offener Handfläche fährt seitlich aus („will Geld“), geld 0–1 = Scheine kommen unten raus,
// karte 0–1 = Karte steckt im Schlitz, knopfA / knopfB 0–1 = „Abbrechen“ / „Bestätigen“ leuchten, weg 0–1 = Licht aus (Automat verschwindet)
export const Geldautomat: React.FC<{t: number; schild?: string; anzeige?: string; anzeigeFarbe?: string; laune?: number; blick?: number; hand?: number; geld?: number; karte?: number; knopfA?: number; knopfB?: number; aus?: number}> = ({t, schild = 'FREMDE BANK', anzeige = '', anzeigeFarbe = F.mint, laune = 0.5, blick = 0, hand = 0, geld = 0, karte = 0, knopfA = 0, knopfB = 0, aus = 0}) => {
  const zeilen = anzeige.split('\n');
  const flimmer = 0.92 + 0.08 * Math.sin(t * 11);
  return (
    <g>
      {/* Hand mit offener Handfläche auf einem Scherenarm */}
      {hand > 0.01 && <g transform={`translate(${190 + hand * 150} -330)`}>
        <path d={`M${-hand * 150} 0 ${new Array(4).fill(0).map((_, i) => `L${-hand * 150 + (i + 0.5) * hand * 37.5} ${i % 2 ? 14 : -14}`).join(' ')} L0 0`} stroke={F.k} strokeWidth={12} fill="none" strokeLinejoin="round" />
        <path d={`M${-hand * 150} 0 ${new Array(4).fill(0).map((_, i) => `L${-hand * 150 + (i + 0.5) * hand * 37.5} ${i % 2 ? 14 : -14}`).join(' ')} L0 0`} stroke={A.m} strokeWidth={5} fill="none" strokeLinejoin="round" />
        <g transform={`rotate(${-10 + Math.sin(t * 6) * 8}) scale(1.45)`}>
          <path d="M0 -30 Q-6 -58 10 -60 L14 -70 Q20 -84 30 -70 L32 -78 Q40 -92 50 -76 L52 -80 Q62 -92 68 -74 L66 -40 Q86 -54 92 -40 Q78 -14 60 0 Q30 20 6 8 Q-6 -6 0 -30 Z" fill={F.hell} {...K} strokeWidth={5} />
          <path d="M20 -30 Q36 -20 50 -30" stroke={F.k} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
        </g>
      </g>}
      {/* Gehäuse */}
      <path d="M-190 -8 V-560 Q-190 -600 -150 -600 H150 Q190 -600 190 -560 V-8 Q190 0 182 0 H-182 Q-190 0 -190 -8 Z" fill={A.h} {...K} />
      <path d="M140 -596 Q184 -592 184 -556 V-6 H136 Q156 -300 140 -596 Z" fill={A.m} />
      <path d="M-168 -540 V-380" stroke="white" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
      {/* Schild oben mit Gesicht */}
      <rect x={-170} y={-590} width={340} height={160} rx={18} fill={A.d} {...K} />
      <rect x={-150} y={-578} width={300} height={98} rx={14} fill={A.hell} {...K} strokeWidth={5} />
      <Gesicht t={t} y={-540} laune={laune} blick={blick} abstand={50} gr={0.78} seed={2} />
      <text x={0} y={-445} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={schild.length > 11 ? 28 : 34} letterSpacing="0.06em" fill={A.hell}>{schild}</text>
      {/* Bildschirm */}
      <rect x={-150} y={-420} width={300} height={170} rx={14} fill={F.d1} {...K} />
      <rect x={-140} y={-410} width={280} height={150} rx={10} fill={F.d2} opacity={(1 - aus) * flimmer} />
      {zeilen.map((z, i) => <text key={i} x={0} y={-335 + (i - (zeilen.length - 1) / 2) * 44} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={zeilen.length > 1 ? 36 : 42} fill={anzeigeFarbe} opacity={1 - aus}>{z}</text>)}
      <path d="M-128 -398 L-90 -398" stroke="white" strokeWidth={6} strokeLinecap="round" opacity={0.25} />
      {/* zwei Knöpfe */}
      <rect x={-150} y={-236} width={142} height={46} rx={10} fill={knopfA > 0.5 ? A.rot : A.rotD} {...K} strokeWidth={5} />
      <text x={-79} y={-204} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={21} fill="white">Abbrechen</text>
      <rect x={8} y={-236} width={142} height={46} rx={10} fill={knopfB > 0.5 ? '#2CF08F' : F.m} {...K} strokeWidth={5} />
      <text x={79} y={-204} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={21} fill={F.k}>Bestätigen</text>
      {knopfA > 0.01 && <rect x={-156} y={-242} width={154} height={58} rx={13} fill="none" stroke={A.rot} strokeWidth={6} opacity={0.5 * knopfA} />}
      {knopfB > 0.01 && <rect x={2} y={-242} width={154} height={58} rx={13} fill="none" stroke="#2CF08F" strokeWidth={6} opacity={0.6 * knopfB} />}
      {/* Kartenschlitz */}
      <rect x={-120} y={-168} width={100} height={18} rx={9} fill={F.k} />
      {karte > 0.01 && <g transform={`translate(-70 ${-158 - (1 - karte) * 70})`}><rect x={-44} y={-60} width={88} height={60} rx={8} fill={F.h} {...K} strokeWidth={4} /><rect x={-30} y={-46} width={22} height={16} rx={3} fill={F.amber} /></g>}
      {/* Tastenfeld */}
      {new Array(9).fill(0).map((_, i) => <rect key={i} x={22 + (i % 3) * 42} y={-176 + Math.floor(i / 3) * 30} width={32} height={22} rx={5} fill={A.hell} stroke={F.k} strokeWidth={3} />)}
      {/* Geldausgabe */}
      <rect x={-130} y={-74} width={260} height={30} rx={10} fill={F.k} />
      {geld > 0.01 && <g>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${(i - 1) * 18} ${-60 + geld * 50 + i * 4}) rotate(${(i - 1) * 5})`}><g transform={`translate(0 ${-30 + 30 * c01(geld)})`}><Schein /></g></g>)}</g>}
      {aus > 0.01 && <path d="M-190 -8 V-560 Q-190 -600 -150 -600 H150 Q190 -600 190 -560 V-8 Z" fill={F.k} opacity={aus * 0.45} />}
    </g>
  );
};

// ─── Geldtransporter (540 × 280): fährt (t dreht Räder), tuer 0–1 = Hecktür auf, bündel 0–1 = Bündel fliegen raus ──
export const Geldtransporter: React.FC<{t: number; tuer?: number; licht?: number}> = ({t, tuer = 0, licht = 1}) => {
  const rad = (x: number) => <g transform={`translate(${x} -46) rotate(${t * 400})`}><circle r={46} fill={F.k} /><circle r={26} fill="#9AA6A0" stroke={F.k} strokeWidth={5} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 0 L${Math.cos(i * 1.256) * 22} ${Math.sin(i * 1.256) * 22}`} stroke={F.k} strokeWidth={5} />)}</g>;
  return (
    <g transform={`translate(0 ${-Math.abs(Math.sin(t * 18)) * 3})`}>
      {/* Kasten */}
      <path d="M-270 -60 V-260 Q-270 -276 -254 -276 H120 Q136 -276 136 -260 V-60 Z" fill="#9AA6A0" {...K} />
      <path d="M100 -272 Q132 -270 132 -240 V-64 H92 Q108 -170 100 -272 Z" fill="#76837D" />
      <path d="M-250 -250 H90" stroke="white" strokeWidth={8} strokeLinecap="round" opacity={0.55} />
      <rect x={-230} y={-214} width={300} height={70} rx={10} fill={F.d2} {...K} strokeWidth={5} />
      <text x={-80} y={-166} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={40} letterSpacing="0.14em" fill={F.amber}>GELD</text>
      {[-230, -180, 20, 70].map((x) => <circle key={x} cx={x} cy={-110} r={6} fill="#5D6A64" />)}
      {/* Hecktür links */}
      <g transform={`translate(-270 -60) scale(${1 - tuer * 0.85} 1)`}><rect x={0} y={-200} width={20} height={200} fill="#76837D" stroke={F.k} strokeWidth={4} /></g>
      {/* Führerhaus */}
      <path d="M136 -60 V-226 H210 Q240 -226 252 -196 L282 -120 Q290 -100 290 -80 V-60 Z" fill="#9AA6A0" {...K} />
      <path d="M156 -206 H206 Q224 -206 232 -186 L254 -130 H156 Z" fill={F.d1} {...K} strokeWidth={5} />
      <path d="M170 -192 L190 -150" stroke="white" strokeWidth={6} strokeLinecap="round" opacity={0.35} />
      <rect x={270} y={-104} width={22} height={18} rx={5} fill={F.amberH} opacity={licht} stroke={F.k} strokeWidth={4} />
      <rect x={-286} y={-76} width={590} height={22} rx={10} fill="#5D6A64" {...K} strokeWidth={5} />
      {rad(-170)}{rad(190)}
    </g>
  );
};

// ─── Raststätten-WC mit Drehkreuz (420 × 470): tuer 0–1, dreh = Drehkreuz-Winkel 0–1, muenze 0–1 = Münze fällt ein ──
export const RastWC: React.FC<{t: number; tuer?: number; dreh?: number; muenze?: number}> = ({t, tuer = 0, dreh = 0, muenze = 0}) => (
  <g>
    {/* Häuschen */}
    <path d="M-170 -6 V-330 H130 V-6 Z" fill="#C9D3CF" {...K} />
    <path d="M100 -326 H126 V-10 H96 Q110 -170 100 -326 Z" fill="#9AA6A0" />
    <path d="M-196 -320 L-20 -420 L156 -320 Z" fill={F.d3} {...K} />
    <path d="M-10 -404 L120 -330" stroke={F.h} strokeWidth={6} strokeLinecap="round" opacity={0.7} />
    {/* Schild WC */}
    <rect x={-104} y={-310} width={150} height={74} rx={12} fill="#1F6FD1" {...K} strokeWidth={5} />
    <text x={-29} y={-257} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={52} fill="white">WC</text>
    {/* Tür */}
    <rect x={-110} y={-214} width={150} height={208} rx={6} fill={F.k} />
    <g transform={`translate(-110 0) scale(${1 - tuer * 0.8} 1)`}><rect x={0} y={-214} width={150} height={208} rx={6} fill={F.br3} {...K} strokeWidth={5} /><circle cx={126} cy={-104} r={8} fill={F.amber} stroke={F.k} strokeWidth={4} /></g>
    <path d="M-150 -300 V-30" stroke="white" strokeWidth={8} strokeLinecap="round" opacity={0.5} />
    {/* Drehkreuz mit Münzschlitz */}
    <g transform="translate(140 0)">
      <rect x={-14} y={-170} width={58} height={170} rx={8} fill="#76837D" {...K} strokeWidth={5} />
      <rect x={-4} y={-150} width={38} height={44} rx={6} fill={F.d1} stroke={F.k} strokeWidth={4} />
      <rect x={10} y={-144} width={10} height={30} rx={4} fill={F.amber} />
      {[0, 1, 2].map((i) => { const w = (dreh * 120 + i * 120) * Math.PI / 180; return <path key={i} d={`M15 -96 L${15 + Math.cos(w) * 80} ${-96 + Math.sin(w) * 22}`} stroke={F.k} strokeWidth={12} strokeLinecap="round" />; })}
      {[0, 1, 2].map((i) => { const w = (dreh * 120 + i * 120) * Math.PI / 180; return <path key={i} d={`M15 -96 L${15 + Math.cos(w) * 80} ${-96 + Math.sin(w) * 22}`} stroke="#C9D3CF" strokeWidth={5} strokeLinecap="round" />; })}
      {muenze > 0.01 && muenze < 0.99 && <g transform={`translate(15 ${-260 + muenze * 130}) scale(0.6)`}><ellipse rx={30 * Math.abs(Math.cos(t * 10))} ry={30} fill={F.amber} {...K} strokeWidth={5} /></g>}
    </g>
  </g>
);

// ─── Hintergrund: Bankenstraße bei Nacht. Häuser mit Automaten-Leuchtschildern, die nach und nach ausgehen ───
// Nullpunkt = Boden links. aus 0–1 = Anteil der Schilder, die aus sind (zufällige Reihenfolge)
export const Bankenstrasse: React.FC<{t: number; breite?: number; licht?: number; aus?: number}> = ({t, breite = 5600, licht = 0.7, aus = 0}) => {
  const n = Math.ceil(breite / 300);
  return (
    <g>
      {new Array(n).fill(0).map((_, i) => {
        const x = i * 300 + random(`bx${i}`) * 40, h = 300 + random(`bh${i}`) * 260, w = 230 + random(`bw${i}`) * 50;
        const an = random(`ba${i}`) >= aus, schild = random(`bs${i}`) > 0.35;
        return (
          <g key={i} transform={`translate(${x} 0)`}>
            <rect x={0} y={-h} width={w} height={h} fill="#0D2E20" />
            <rect x={0} y={-h} width={w} height={16} fill="#113A29" />
            {new Array(Math.floor((h - 150) / 80)).fill(0).map((_, r) => [0, 1, 2].map((s) => <rect key={`${r}-${s}`} x={24 + s * ((w - 60) / 3)} y={-h + 40 + r * 80} width={(w - 90) / 3} height={42} rx={4} fill={random(`bf${i}-${r}-${s}`) < licht * 0.5 ? '#3F6F55' : '#0A2419'} opacity={0.9} />))}
            {schild && <g transform={`translate(${w / 2} -150)`} opacity={an ? 1 : 0.35}>
              <rect x={-58} y={-34} width={116} height={52} rx={10} fill={an ? '#1D5A40' : '#0A2419'} stroke="#03110B" strokeWidth={4} />
              <text y={4} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={an ? `rgba(165,243,207,${0.8 + 0.2 * Math.sin(t * 3 + i)})` : '#2A4A3B'}>€ 24h</text>
            </g>}
            <rect x={w / 2 - 40} y={-96} width={80} height={96} rx={4} fill={an || !schild ? '#123B2A' : '#081A12'} />
          </g>
        );
      })}
    </g>
  );
};
