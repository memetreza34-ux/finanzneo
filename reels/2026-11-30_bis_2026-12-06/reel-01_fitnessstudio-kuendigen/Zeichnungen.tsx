import React from 'react';
import {random} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {F} from '../../2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/Zeichnungen';

// Neue Motive für „Fitnessstudio: Wie kommst du raus?“ (06.12.2026).
// Selbst gezeichnetes SVG, Nullpunkt = Mitte unten, Kontur F.k mit 6 px, zwei Schattentöne, ein Glanzstrich.

const K = {stroke: F.k, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const c01 = (x: number) => Math.min(1, Math.max(0, x));
/** Sport-Orange für die Tasche (neutral-sympathisch), Studio-Blau für das Studio (weder Bank-Grün noch Verlust-Rot) */
export const S = {h: '#FF9F55', m: '#E2742D', d: '#A64F18', hell: '#FFDDBF'};
export const ST = {h: '#8FB0FF', m: '#5F82D4', d: '#3B5394', hell: '#E3EBFF'};
const ROT = '#FF4D5E';

// ─── Gesicht: laune −1 böse … 1 froh, blick −1…1 ─────────────────────────────────────────────────────────────
const Gesicht: React.FC<{t: number; y: number; laune: number; blick?: number; abstand?: number; gr?: number; seed?: number; muede?: number}> = ({t, y, laune, blick = 0, abstand = 30, gr = 1, seed = 0, muede = 0}) => {
  const zu = (t + seed * 0.7) % 3.4 < 0.12;
  return (
    <g transform={`translate(0 ${y}) scale(${gr})`}>
      {[-1, 1].map((r) => (
        <g key={r} transform={`translate(${r * abstand} 0)`}>
          {zu ? <path d="M-15 2 q15 10 30 0" stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" /> : (
            <g>
              <circle r={18} fill="white" stroke={F.k} strokeWidth={5} />
              <circle cx={blick * 6} cy={2 - laune * 2 + muede * 4} r={8.5} fill={F.k} />
              <circle cx={blick * 6 + 3} cy={-2 + muede * 4} r={3} fill="white" />
              {muede > 0.01 && <path d={`M-19 ${-19 + (1 - muede) * 0} A19 19 0 0 1 19 -19 L19 ${-19 + muede * 20} L-19 ${-19 + muede * 20} Z`} fill={S.m} stroke={F.k} strokeWidth={5} strokeLinejoin="round" />}
            </g>
          )}
          {laune < -0.1 && <path d={`M${-16 * r} ${-26 + laune * 5} L${16 * r} -31`} stroke={F.k} strokeWidth={6} strokeLinecap="round" />}
          {laune > 0.75 && <path d={`M${-12 * r} -30 Q0 -38 ${12 * r} -30`} stroke={F.k} strokeWidth={5} fill="none" strokeLinecap="round" />}
        </g>
      ))}
      <path d={`M-22 ${38 - laune * 5} Q0 ${38 + laune * 20} 22 ${38 - laune * 5}`} stroke={F.k} strokeWidth={7} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Kleine Hantel (ca. 200 breit), Mitte = Mittelpunkt */
export const Hantel: React.FC<{farbe?: string}> = ({farbe = '#5E6B66'}) => (
  <g>
    <rect x={-70} y={-9} width={140} height={18} rx={6} fill="#B7C2BD" {...K} strokeWidth={5} />
    {[-1, 1].map((r) => <g key={r} transform={`translate(${r * 78} 0)`}><rect x={-16} y={-44} width={32} height={88} rx={9} fill={farbe} {...K} strokeWidth={5} /><rect x={r * 18 - 9} y={-30} width={18} height={60} rx={6} fill={farbe} {...K} strokeWidth={5} /><path d="M-8 -34 V-10" stroke="white" strokeWidth={5} strokeLinecap="round" opacity={0.45} /></g>)}
  </g>
);

// ─── Sporttasche mit Gesicht (440 × 300, Griffe bis −390) ────────────────────────────────────────────────────
// laune, blick, staub 0–1 = grau, Staubflocken und Spinnennetz, muede 0–1 = Lider halb zu,
// geh 0–1 = trippelt auf kleinen Füßen, sprung 0–1 = Freudensprung, rente 0–1 = Sonnenhut und Sonnenbrille,
// hantel 0–1 = Reißverschluss offen, Hantel schaut raus. Kettenring sitzt am rechten Griff bei (120, −372)
export const Sporttasche: React.FC<{t: number; laune?: number; blick?: number; staub?: number; muede?: number; geh?: number; sprung?: number; rente?: number; hantel?: number}> = ({t, laune = 0.5, blick = 0, staub = 0, muede = 0, geh = 0, sprung = 0, rente = 0, hantel = 0}) => {
  const p = t * 14, hub = Math.abs(Math.sin(p)) * 12 * geh + Math.sin(c01(sprung) * Math.PI) * 110, kipp = Math.sin(p) * 3 * geh;
  const fuss = (x: number, v: number) => { const s = Math.sin(p + v) * geh; return <ellipse cx={x + s * 18} cy={-8 - Math.max(0, Math.cos(p + v)) * 16 * geh} rx={34} ry={14} fill={F.k} />; };
  return (
    <g transform={`translate(0 ${-hub}) rotate(${kipp})`}>
      {geh > 0.01 || sprung > 0.01 ? <>{fuss(-110, 0)}{fuss(110, Math.PI)}</> : null}
      {/* Griffe */}
      {[-1, 1].map((r) => <path key={r} d={`M${r * 150} -268 Q${r * 150} -392 ${r * 60} -392 Q${r * 30} -392 ${r * 40} -268`} stroke={F.k} strokeWidth={30} fill="none" strokeLinecap="round" />)}
      {[-1, 1].map((r) => <path key={`i${r}`} d={`M${r * 150} -268 Q${r * 150} -392 ${r * 60} -392 Q${r * 30} -392 ${r * 40} -268`} stroke={S.d} strokeWidth={16} fill="none" strokeLinecap="round" />)}
      {/* Körper */}
      <path d="M-220 -40 Q-232 -150 -205 -232 Q-190 -282 -130 -284 H130 Q190 -282 205 -232 Q232 -150 220 -40 Q214 -8 180 -6 H-180 Q-214 -8 -220 -40 Z" fill={S.h} {...K} />
      <path d="M150 -280 Q200 -270 210 -220 Q232 -140 218 -44 Q212 -10 176 -8 H120 Q190 -120 150 -280 Z" fill={S.m} />
      <path d="M-210 -60 Q-160 -20 -100 -12 H-176 Q-212 -14 -216 -46 Z" fill={S.m} opacity={0.6} />
      {/* Seitenteile */}
      {[-1, 1].map((r) => <ellipse key={r} cx={r * 196} cy={-146} rx={26} ry={104} fill={r > 0 ? S.d : S.m} {...K} strokeWidth={5} />)}
      {/* Streifen mit Aufschrift */}
      <path d="M-200 -128 H200 V-82 H-200 Z" fill={S.hell} {...K} strokeWidth={5} />
      <text x={0} y={-92} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} letterSpacing="0.3em" fill={S.d}>SPORT</text>
      {/* Reißverschluss oben, offen bei hantel */}
      {hantel > 0.01 && <g transform={`translate(10 ${-262 - hantel * 60}) rotate(${-8 + Math.sin(t * 3) * 4}) scale(0.9)`}><Hantel /></g>}
      <path d={`M-150 -270 Q0 ${-290 + hantel * 26} 150 -270`} stroke={F.k} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M-146 -270 Q0 ${-290 + hantel * 26} 146 -270`} stroke="#C9D2CE" strokeWidth={5} fill="none" strokeDasharray="6 6" />
      <g transform={`translate(${130 - hantel * 60} -272) rotate(${18 + Math.sin(t * 4) * 10})`}><rect x={-7} y={0} width={14} height={34} rx={5} fill="#C9D2CE" {...K} strokeWidth={4} /></g>
      {/* Glanz */}
      <path d="M-180 -226 Q-170 -258 -130 -262" stroke="white" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.55} />
      {/* Gesicht */}
      <Gesicht t={t} y={-196} laune={laune} blick={blick} abstand={44} gr={0.95} seed={3} muede={muede} />
      {/* Staub */}
      {staub > 0.01 && <g opacity={staub}>
        <path d="M-220 -40 Q-232 -150 -205 -232 Q-190 -282 -130 -284 H130 Q190 -282 205 -232 Q232 -150 220 -40 Q214 -8 180 -6 H-180 Q-214 -8 -220 -40 Z" fill="#8E978F" opacity={0.42} />
        {new Array(14).fill(0).map((_, i) => <circle key={i} cx={-180 + random(`st${i}`) * 360} cy={-270 + random(`sy${i}`) * 50} r={4 + random(`sr${i}`) * 5} fill="#C9CEC8" opacity={0.85} />)}
        <g transform="translate(205 -230)">{[0, 1, 2, 3].map((i) => <path key={i} d={`M0 0 L${-110 * Math.cos(i * 0.5)} ${110 * Math.sin(i * 0.5)}`} stroke="#E3E8E4" strokeWidth={3} opacity={0.8} />)}{[40, 75, 105].map((r) => <path key={r} d={`M${-r} 0 Q${-r * 0.75} ${r * 0.35} ${-r * 0.88} ${r * 0.48} Q${-r * 0.6} ${r * 0.62} ${-r * 0.54} ${r * 0.84}`} stroke="#E3E8E4" strokeWidth={3} fill="none" opacity={0.8} />)}</g>
        {[0, 1, 2].map((i) => { const k = ((t * 0.5 + i / 3) % 1); return <circle key={`f${i}`} cx={-120 + i * 110 + Math.sin(k * 6 + i) * 14} cy={-300 - k * 120} r={6 - k * 3} fill="#C9CEC8" opacity={(1 - k) * 0.8} />; })}
      </g>}
      {/* Rente: Sonnenbrille und Strohhut */}
      {rente > 0.01 && <g opacity={c01(rente * 2)}>
        <g transform={`translate(0 ${-196 + (1 - rente) * -80})`}><rect x={-80} y={-20} width={66} height={38} rx={14} fill={F.k} /><rect x={14} y={-20} width={66} height={38} rx={14} fill={F.k} /><path d="M-14 -6 H14" stroke={F.k} strokeWidth={6} /><path d="M-70 -12 L-50 -12" stroke="white" strokeWidth={5} strokeLinecap="round" opacity={0.6} /></g>
        <g transform={`translate(-40 ${-300 - (1 - rente) * 160}) rotate(-8)`}><ellipse cx={0} cy={0} rx={150} ry={30} fill={F.amberH} {...K} /><path d="M-80 -4 Q-80 -86 0 -88 Q80 -86 80 -4 Z" fill={F.amber} {...K} /><path d="M-80 -18 H80" stroke={ROT} strokeWidth={14} /><path d="M-60 -60 Q-40 -76 -10 -78" stroke="white" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} /></g>
      </g>}
    </g>
  );
};

// ─── Fitnessstudio mit Gesicht im Schild (560 × 660) ─────────────────────────────────────────────────────────
// laune, blick, schild (Text unter dem Gesicht), licht 0–1 = Laufbänder im Fenster laufen und leuchten,
// tuer 0–1 = Tür geht auf, gier 0–1 = reibt sich die Hände (zwei Hände vor dem Schild). Kettenhaken bei (250, −150)
export const Studio: React.FC<{t: number; laune?: number; blick?: number; schild?: string; licht?: number; tuer?: number; gier?: number}> = ({t, laune = 0.6, blick = 0, schild = 'FITNESS', licht = 1, tuer = 0, gier = 0}) => (
  <g>
    {/* Haus */}
    <path d="M-270 0 V-470 H270 V0 Z" fill={ST.h} {...K} />
    <path d="M200 -466 H266 V-4 H170 Q220 -240 200 -466 Z" fill={ST.m} />
    <path d="M-250 -450 V-300" stroke="white" strokeWidth={10} strokeLinecap="round" opacity={0.5} />
    {/* Schild mit Gesicht */}
    <rect x={-230} y={-660} width={460} height={200} rx={22} fill={ST.d} {...K} />
    <rect x={-206} y={-644} width={412} height={118} rx={16} fill={ST.hell} {...K} strokeWidth={5} />
    <Gesicht t={t} y={-600} laune={laune} blick={blick} abstand={56} gr={1.08} seed={5} />
    <g transform="translate(-160 -596) scale(0.36) rotate(-20)"><Hantel farbe={ST.d} /></g>
    <g transform="translate(160 -596) scale(0.36) rotate(20)"><Hantel farbe={ST.d} /></g>
    <text x={0} y={-478} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={schild.length > 9 ? 34 : 42} letterSpacing="0.16em" fill={ST.hell}>{schild}</text>
    {/* großes Fenster mit Laufbändern */}
    <rect x={-240} y={-430} width={330} height={250} rx={14} fill={licht > 0.5 ? '#1D3B6E' : '#0E1E38'} {...K} />
    {[-170, -40].map((x, i) => (
      <g key={x} transform={`translate(${x} -210)`}>
        <path d="M-50 0 H60 L70 -14 H-40 Z" fill="#9AA8C8" stroke={F.k} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M-44 -6 H64`} stroke={F.k} strokeWidth={3} strokeDasharray="8 8" strokeDashoffset={-t * 120 * licht} />
        <path d="M60 -14 L54 -110 H76" stroke={F.k} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x={44} y={-128} width={44} height={22} rx={5} fill={licht > 0.5 ? '#2CF08F' : '#3A4A44'} stroke={F.k} strokeWidth={4} opacity={0.6 + 0.4 * Math.sin(t * 5 + i)} />
      </g>
    ))}
    <path d="M-222 -414 L-180 -414" stroke="white" strokeWidth={8} strokeLinecap="round" opacity={0.35} />
    {/* Tür */}
    <rect x={120} y={-300} width={130} height={300} rx={8} fill={ST.d} {...K} />
    <g transform={`translate(120 0) scale(${1 - tuer * 0.8} 1)`}><rect x={0} y={-300} width={130} height={300} rx={8} fill={ST.m} {...K} /><rect x={18} y={-276} width={94} height={150} rx={6} fill="#1D3B6E" stroke={F.k} strokeWidth={4} /><circle cx={104} cy={-140} r={9} fill={F.amber} stroke={F.k} strokeWidth={4} /></g>
    {/* Kettenhaken */}
    <path d="M270 -150 h26 a14 14 0 1 1 -2 28" stroke={F.k} strokeWidth={16} fill="none" strokeLinecap="round" />
    <path d="M270 -150 h26 a14 14 0 1 1 -2 28" stroke="#B8C4BE" strokeWidth={7} fill="none" strokeLinecap="round" />
    {/* Hände reiben */}
    {gier > 0.01 && [-1, 1].map((r) => <g key={r} transform={`translate(${r * (70 + Math.sin(t * 16) * 12 * gier)} ${-385 + (1 - gier) * 40}) scale(${r} 1)`} opacity={c01(gier * 3)}><path d="M-70 10 Q-60 -40 -10 -40 Q20 -40 20 -10 Q20 20 -20 24 Q-60 30 -70 10 Z" fill={ST.hell} {...K} strokeWidth={5} /><path d="M-6 -40 L10 -62" stroke={F.k} strokeWidth={10} strokeLinecap="round" /></g>)}
  </g>
);

// ─── Kette von (x1, y1) nach (x2, y2) mit n Gliedern ─────────────────────────────────────────────────────────
// durchhang in px, rot 0–1 färbt sie, riss 0–1 = Glied neben der Tasche springt auf, beide Enden fallen ab
export const Kette: React.FC<{x1: number; y1: number; x2: number; y2: number; n: number; durchhang?: number; rot?: number; riss?: number; t?: number}> = ({x1, y1, x2, y2, n, durchhang = 60, rot = 0, riss = 0, t = 0}) => {
  const glieder = Math.max(1, Math.round(n));
  const pt = (u: number) => { const x = x1 + (x2 - x1) * u, y = y1 + (y2 - y1) * u + 4 * durchhang * u * (1 - u) + Math.sin(t * 3 + u * 6) * 3; return [x, y]; };
  const laenge = Math.hypot(x2 - x1, y2 - y1) / glieder;
  const metall = rot > 0.5 ? '#E7A3AB' : '#C3CEC9';
  const fall = c01(riss * 1.6 - 0.4);
  return (
    <g>
      {new Array(glieder).fill(0).map((_, i) => {
        const u = (i + 0.5) / glieder, [x, y] = pt(u), [xa, ya] = pt(Math.max(0, u - 0.01)), [xb, yb] = pt(Math.min(1, u + 0.01));
        const w = (Math.atan2(yb - ya, xb - xa) * 180) / Math.PI, letzt = i === glieder - 1, offen = letzt ? riss : 0;
        const dy = letzt ? 0 : fall * fall * 400 * (1 - u * 0.4), dw = letzt ? 0 : fall * 50;
        const rx = Math.max(18, laenge * 0.62), ry = i % 2 ? 7 : 22;
        return (
          <g key={i} transform={`translate(${x} ${y + dy}) rotate(${w + dw})`} opacity={letzt ? 1 - c01(riss * 2 - 1) : 1}>
            {i % 2 ? <rect x={-rx} y={-ry} width={rx * 2} height={ry * 2} rx={ry} fill={metall} stroke={F.k} strokeWidth={5} /> : <>
              <ellipse rx={rx} ry={ry} fill="none" stroke={F.k} strokeWidth={17} strokeDasharray={offen > 0.05 ? `${(1 - offen * 0.3) * 6.28 * rx} ${offen * 60}` : undefined} />
              <ellipse rx={rx} ry={ry} fill="none" stroke={metall} strokeWidth={7} strokeDasharray={offen > 0.05 ? `${(1 - offen * 0.3) * 6.28 * rx} ${offen * 60}` : undefined} />
              <path d={`M${-rx * 0.5} ${-ry + 4} Q0 ${-ry - 2} ${rx * 0.5} ${-ry + 4}`} stroke="white" strokeWidth={3} fill="none" opacity={0.7} />
            </>}
          </g>
        );
      })}
      {rot > 0.01 && <path d={`M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + 2 * durchhang} ${x2} ${y2}`} stroke={ROT} strokeWidth={46} fill="none" opacity={0.16 * rot} style={{filter: 'blur(8px)'}} />}
    </g>
  );
};

// ─── Mitgliedsvertrag (320 × 420) ─────────────────────────────────────────────────────────────────────────────
// unterschrift 0–1 = Krakel wird geschrieben, stempel 0–1 = Stempel fällt drauf, stempelText, stempelFarbe
export const Vertrag: React.FC<{unterschrift?: number; stempel?: number; stempelText?: string; stempelFarbe?: string; zeile?: string}> = ({unterschrift = 0, stempel = 0, stempelText = '', stempelFarbe = ROT, zeile = 'Laufzeit: 12 Monate'}) => (
  <g>
    <path d="M-160 0 V-420 H110 L160 -370 V0 Z" fill={F.hell} {...K} />
    <path d="M110 -420 V-370 H160" fill="#C9E6D7" {...K} strokeWidth={5} />
    <path d="M120 -360 Q150 -200 128 -6 H156 V-366 Z" fill="#D6EEE2" />
    <text x={-130} y={-360} fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={F.d2}>MITGLIEDS-</text>
    <text x={-130} y={-326} fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={F.d2}>VERTRAG</text>
    <text x={-130} y={-270} fontFamily={FONT.body} fontWeight={800} fontSize={23} fill={F.d3}>{zeile}</text>
    {[-230, -200, -170, -140].map((y, i) => <path key={y} d={`M-130 ${y} H${[110, 80, 120, 60][i]}`} stroke="#9CC5B2" strokeWidth={8} strokeLinecap="round" />)}
    <path d="M-130 -60 H120" stroke={F.d3} strokeWidth={4} />
    {unterschrift > 0.01 && <path d="M-120 -76 C-100 -130 -80 -40 -60 -90 S-20 -120 0 -80 S40 -50 60 -96 S100 -100 116 -84" stroke="#2148B8" strokeWidth={7} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${unterschrift} 1`} />}
    {stempel > 0.01 && <g transform={`translate(10 -190) rotate(-14) scale(${1 + (1 - c01(stempel)) * 1.4})`} opacity={c01(stempel * 2)}>
      <rect x={-140} y={-52} width={280} height={104} rx={14} fill="none" stroke={stempelFarbe} strokeWidth={10} />
      <text y={16} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={stempelText.length > 10 ? 34 : 46} letterSpacing="0.04em" fill={stempelFarbe}>{stempelText}</text>
    </g>}
  </g>
);

// ─── Laptop mit Kündigungsknopf (600 × 440) ──────────────────────────────────────────────────────────────────
// druck 0–1 = Knopf gedrückt, popup 0–1 = Banner „Lieber pausieren?“ schiebt sich davor, verbot 0–1 = rotes Kreuz über dem Banner,
// fertig 0–1 = Bildschirm zeigt „Gekündigt“ mit Haken
export const Laptop: React.FC<{t: number; druck?: number; popup?: number; verbot?: number; fertig?: number}> = ({t, druck = 0, popup = 0, verbot = 0, fertig = 0}) => {
  const pp = c01(popup), vb = c01(verbot);
  return (
    <g>
      {/* Unterteil */}
      <path d="M-320 0 L-280 -50 H280 L320 0 Z" fill="#B7C2BD" {...K} />
      <path d="M-60 -10 H60" stroke={F.k} strokeWidth={6} strokeLinecap="round" opacity={0.5} />
      {/* Deckel */}
      <rect x={-270} y={-440} width={540} height={384} rx={22} fill="#2A3B35" {...K} />
      <rect x={-246} y={-416} width={492} height={336} rx={10} fill="#F2F6F4" />
      <rect x={-246} y={-416} width={492} height={44} fill="#D3DDD8" />
      {[0, 1, 2].map((i) => <circle key={i} cx={-220 + i * 26} cy={-394} r={8} fill={['#FF6B6B', '#FFC25A', '#2CF08F'][i]} />)}
      <rect x={-130} y={-406} width={330} height={24} rx={12} fill="white" stroke="#AFBDB6" strokeWidth={3} />
      {fertig < 0.5 ? (
        <g>
          <text x={0} y={-320} textAnchor="middle" fontFamily={FONT.body} fontWeight={800} fontSize={26} fill="#53625C">Mein Studio · Konto</text>
          <g transform={`translate(0 ${-210 + druck * 6}) scale(${1 - druck * 0.05})`}>
            <rect x={-200} y={-50} width={400} height={100} rx={22} fill={druck > 0.5 ? '#1BBF6E' : '#2CF08F'} stroke={F.k} strokeWidth={6} />
            {druck < 0.5 && <rect x={-200} y={38} width={400} height={14} rx={7} fill="#13995A" opacity={0.6} />}
            <text y={14} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={36} fill={F.k}>Verträge hier kündigen</text>
          </g>
        </g>
      ) : (
        <g opacity={c01((fertig - 0.5) * 3)}>
          <circle cx={0} cy={-250} r={70} fill="#2CF08F" stroke={F.k} strokeWidth={6} />
          <path d="M-32 -250 L-8 -224 L36 -276" stroke={F.k} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x={0} y={-140} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={38} fill={F.d2}>Gekündigt</text>
        </g>
      )}
      {/* Banner „Lieber pausieren?“ */}
      {pp > 0.01 && <g transform={`translate(${(1 - pp) * 560} 0)`}>
        <rect x={-230} y={-360} width={460} height={250} rx={20} fill="#FFF3D6" stroke={F.k} strokeWidth={6} />
        <g transform="translate(-150 -236)"><circle r={50} fill={F.amber} stroke={F.k} strokeWidth={6} /><rect x={-20} y={-24} width={13} height={48} rx={4} fill={F.k} /><rect x={7} y={-24} width={13} height={48} rx={4} fill={F.k} /></g>
        <text x={50} y={-250} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={40} fill={F.br1}>Lieber</text>
        <text x={50} y={-204} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={40} fill={F.br1}>pausieren?</text>
        {vb > 0.01 && <g>
          <path d={`M-210 -340 L${-210 + 420 * c01(vb * 2)} ${-340 + 210 * c01(vb * 2)}`} stroke={ROT} strokeWidth={22} strokeLinecap="round" />
          <path d={`M210 -340 L${210 - 420 * c01(vb * 2 - 1)} ${-340 + 210 * c01(vb * 2 - 1)}`} stroke={ROT} strokeWidth={22} strokeLinecap="round" />
        </g>}
      </g>}
      <path d="M-250 -430 L-200 -430" stroke="white" strokeWidth={6} strokeLinecap="round" opacity={0.3} />
      <rect x={-112} y={-400} width={4} height={14} fill="#53625C" opacity={Math.sin(t * 6) > 0 ? 1 : 0} />
    </g>
  );
};

// ─── Richterhammer mit „BGH“-Band (Länge 330). Nullpunkt = Griffende, schlag 0–1 dreht ihn nach unten ──────────
export const Richterhammer: React.FC<{schlag: number}> = ({schlag}) => (
  <g transform={`rotate(${-70 + schlag * 70})`}>
    <rect x={0} y={-14} width={250} height={28} rx={12} fill={F.br3} {...K} />
    <path d="M14 -6 H230" stroke={F.br4} strokeWidth={6} strokeLinecap="round" opacity={0.8} />
    <g transform="translate(290 0)">
      <rect x={-60} y={-110} width={120} height={220} rx={26} fill={F.br2} {...K} />
      <rect x={-60} y={-40} width={120} height={80} fill={F.amber} {...K} strokeWidth={5} />
      <text x={0} y={14} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill={F.br0} transform="rotate(90)">BGH</text>
      <path d="M-40 -96 V-54" stroke={F.br4} strokeWidth={8} strokeLinecap="round" />
    </g>
  </g>
);

// ─── Liegestuhl (420 × 300) ───────────────────────────────────────────────────────────────────────────────────
export const Liegestuhl: React.FC<{innen?: React.ReactNode}> = ({innen}) => (
  <g>
    <path d="M-170 0 L80 -300 M140 0 L-60 -170" stroke={F.k} strokeWidth={20} strokeLinecap="round" />
    <path d="M-170 0 L80 -300 M140 0 L-60 -170" stroke={F.br3} strokeWidth={9} strokeLinecap="round" />
    <path d="M60 -290 Q-40 -200 -120 -70 L-60 -40 Q10 -170 110 -250 Z" fill="#FF7A6B" {...K} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${70 - i * 55} ${-270 + i * 72} L${110 - i * 55} ${-240 + i * 72}`} stroke="white" strokeWidth={16} opacity={0.8} />)}
    {innen}
  </g>
);

// ─── Hintergrund: Fitness-Meile bei Nacht, Neon-Hanteln flackern (Nullpunkt Boden links) ─────────────────────
export const Fitnessmeile: React.FC<{t: number; breite?: number; licht?: number}> = ({t, breite = 5200, licht = 0.7}) => {
  const n = Math.ceil(breite / 300);
  return (
    <g>
      {new Array(n).fill(0).map((_, i) => {
        const x = i * 300 + random(`fx${i}`) * 40, h = 300 + random(`fh${i}`) * 260, w = 220 + random(`fw${i}`) * 60, zeichen = random(`fz${i}`) > 0.45;
        const an = Math.sin(t * (2 + random(`ff${i}`) * 3) + i) > -0.85 ? 1 : 0.25;
        return (
          <g key={i} transform={`translate(${x} 0)`}>
            <rect x={0} y={-h} width={w} height={h} fill="#0D2C20" />
            {new Array(Math.floor(h / 90)).fill(0).map((_, j) => <rect key={j} x={30 + (j % 2) * 90} y={-h + 50 + j * 80} width={50} height={36} rx={4} fill={random(`fl${i}-${j}`) > 0.55 ? '#2A5A3F' : '#123726'} opacity={0.8} />)}
            {zeichen && <g transform={`translate(${w / 2} ${-h - 40}) scale(0.42)`} opacity={(0.25 + 0.55 * licht) * an}>
              <rect x={-70} y={-9} width={140} height={18} rx={6} fill="none" stroke="#2CF08F" strokeWidth={9} />
              {[-1, 1].map((r) => <rect key={r} x={r * 78 - 16} y={-44} width={32} height={88} rx={9} fill="none" stroke="#2CF08F" strokeWidth={9} />)}
            </g>}
          </g>
        );
      })}
    </g>
  );
};
