import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from '../../../src/brand/fonts';

// MUSTER „wie finanz.lehre, ohne Figur“ (21.11.2026). Arman: echte Bilder, Zahlen, viele Animationen, schnelle Wechsel.
// Bausteine: Reichstag als Strichzeichnung im Hintergrund (Wikimedia, Christian David, CC BY-SA 4.0), echter
// Mindestlohn-Verlauf 2015–2027 (Wikipedia/MiLoV), echter Beleg-Screenshot bundesregierung.de, Daten-Karten wie aus
// einer App, ein Wort im Takt, harte Kamera-Zooms. Ton: erste 13 s des Mindestlohn-Voiceovers. Fakten: ./quellen.md.

const FPS = 30;
const AUDIO = staticFile('arsenal/audio/mindestlohn-2027.wav');
export const LEHRE_MUSTER_FRAMES = Math.ceil(13.2 * FPS);

const GRUEN = '#16A34A';
const GRUEN_D = '#15803D';
const ROT = '#DC2626';
const TINTE = '#0F172A';
const GRAU = '#7B8594';

const klemm = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const auf = (t: number, t0: number, d = 0.3) => interpolate(t, [t0, t0 + d], [0, 1], {...klemm, easing: Easing.out(Easing.cubic)});
const sp = (f: number, t0: number, damping = 13) => spring({frame: f - Math.round(t0 * FPS), fps: FPS, config: {damping, stiffness: 200, mass: 0.6}});
const geld = (n: number) => n.toLocaleString('de-DE', {minimumFractionDigits: 2, maximumFractionDigits: 2});

// Wörter (Whisper-Zeiten; „auch“ → „auf“ korrigiert)
const W: {w: string; s: number; z?: boolean}[] = [
  {w: 'Ab', s: 0}, {w: 'Januar', s: 0.18}, {w: 'steigt', s: 0.54}, {w: 'der', s: 0.78}, {w: 'Mindestlohn', s: 0.9},
  {w: 'auf', s: 1.76}, {w: '14,60 €', s: 1.94, z: true}, {w: 'pro', s: 2.94}, {w: 'Stunde', s: 3.06},
  {w: 'Heute', s: 3.76}, {w: 'sind', s: 4.02}, {w: 'es', s: 4.3}, {w: '13,90 €', s: 4.44, z: true},
  {w: 'also', s: 5.88}, {w: '70 Cent', s: 6.08, z: true}, {w: 'mehr', s: 6.78}, {w: 'rund', s: 7.36}, {w: '5 Prozent', s: 7.5, z: true},
  {w: 'bei', s: 8.58}, {w: '40 Stunden', s: 8.7, z: true}, {w: 'pro Woche', s: 9.24},
  {w: 'sind das', s: 9.72}, {w: 'gut', s: 10.0}, {w: '120 €', s: 10.24, z: true}, {w: 'mehr', s: 11.2},
  {w: 'im Monat', s: 11.68}, {w: 'brutto', s: 12.2},
];
const SPRACHPAUSEN: [number, number][] = [[1.5, 1.76], [3.35, 3.76], [5.45, 5.88], [7.1, 7.36], [8.1, 8.58], [12.65, 13.2]];

// ─── Hintergrund: Reichstag als Strichzeichnung, langsamer Schwenk ──────────────────────────────────────────
const Hintergrund: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #FBFBFC 0%, #F1F3F6 100%)', overflow: 'hidden'}}>
    <Img src={staticFile('illus/reichstag-linien.png')} style={{position: 'absolute', width: 2300, left: -620 - t * 9, top: 760,
      opacity: 0.32, filter: 'contrast(1.2)'}} />
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(251,251,252,0.0) 0%, rgba(251,251,252,0.0) 70%, rgba(241,243,246,0.9) 100%)'}} />
  </AbsoluteFill>
);

const Leiste: React.FC = () => (
  <div style={{position: 'absolute', left: 60, top: 140, width: 960, height: 76, borderRadius: 20, background: 'rgba(255,255,255,0.86)',
    boxShadow: '0 6px 24px rgba(15,23,42,0.07)', display: 'flex', alignItems: 'center', padding: '0 26px', boxSizing: 'border-box', fontFamily: FONT.body}}>
    <div style={{width: 44, height: 44, borderRadius: 12, background: GRUEN, color: 'white', fontFamily: FONT.title, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 3}}>FN</div>
    <div style={{marginLeft: 14, fontWeight: 800, fontSize: 30, color: TINTE}}>finanz<span style={{color: GRUEN}}>neo</span></div>
    <div style={{flex: 1}} />
    <div style={{fontWeight: 900, fontSize: 27, color: TINTE, letterSpacing: 2}}>GELD-NEWS</div>
    <div style={{marginLeft: 16, fontWeight: 600, fontSize: 27, color: GRAU}}>21.11.2026</div>
  </div>
);

// ─── Karte (Glas-Optik wie in einer App) ───────────────────────────────────────────────────────────────────
const Karte: React.FC<{children: React.ReactNode; rein: number; raus?: number; glow?: string; style?: React.CSSProperties}> = ({children, rein, raus = 0, glow, style}) => (
  <div style={{position: 'absolute', left: 60, width: 960, borderRadius: 34, background: 'rgba(255,255,255,0.93)',
    border: '1px solid rgba(15,23,42,0.07)', boxShadow: `0 30px 80px rgba(15,23,42,0.14)${glow ? `, 0 0 120px ${glow}` : ''}`,
    padding: '34px 40px', boxSizing: 'border-box', fontFamily: FONT.body, opacity: Math.min(1, rein * 1.4) * (1 - raus),
    translate: `${raus * -140}px ${(1 - rein) * 90}px`, scale: String(0.9 + 0.1 * rein), ...style}}>
    {children}
  </div>
);

const Kopf: React.FC<{titel: string; unter: string; pille?: React.ReactNode}> = ({titel, unter, pille}) => (
  <div style={{display: 'flex', alignItems: 'flex-start'}}>
    <div>
      <div style={{fontWeight: 800, fontSize: 42, color: TINTE}}>{titel}</div>
      <div style={{fontWeight: 600, fontSize: 26, color: GRAU, marginTop: 4}}>{unter}</div>
    </div>
    <div style={{flex: 1}} />
    {pille}
  </div>
);
const Pille: React.FC<{text: string; farbe?: string; s?: number}> = ({text, farbe = GRUEN, s = 1}) => (
  <div style={{padding: '8px 18px', borderRadius: 12, background: farbe, color: 'white', fontWeight: 900, fontSize: 30, scale: String(s), opacity: Math.min(1, s * 2)}}>{text}</div>
);

// ─── Karte 1: echter Verlauf des Mindestlohns 2015–2027 (Treppe, weil er sprunghaft steigt) ───────────────
const DATEN: [number, number][] = [
  [2015, 8.5], [2017, 8.84], [2019, 9.19], [2020, 9.35], [2021, 9.5], [2021.5, 9.6], [2022, 9.82], [2022.5, 10.45],
  [2022.75, 12.0], [2024, 12.41], [2025, 12.82], [2026, 13.9],
];
const CW = 880, CH = 640, X0 = 2015, X1 = 2027.7, Y0 = 7.5, Y1 = 17;
const px = (j: number) => ((j - X0) / (X1 - X0)) * (CW - 90);
const py = (v: number) => CH - ((v - Y0) / (Y1 - Y0)) * CH;
const treppe = (punkte: [number, number][], ende: number) => {
  let d = `M ${px(punkte[0][0])} ${py(punkte[0][1])}`;
  punkte.forEach(([j, v], i) => {
    if (i > 0) d += ` H ${px(j)} V ${py(v)}`;
  });
  return d + ` H ${px(ende)}`;
};
const PFAD_ALT = treppe(DATEN, 2027);
const LAENGE_ALT = 3000;

const VerlaufKarte: React.FC<{t: number; f: number}> = ({t, f}) => {
  const rein = sp(f, 0.15, 16);
  const zeichnen = interpolate(t, [0.3, 1.75], [0, 1], {...klemm, easing: Easing.inOut(Easing.quad)});
  const neu = auf(t, 1.94, 0.35);
  const neuPop = sp(f, 1.94, 9);
  const altMark = sp(f, 4.44, 10);
  const klammer = auf(t, 6.08, 0.4);
  const proz = sp(f, 7.5, 8);
  const puls = t > 1.94 ? 1 + 0.25 * Math.abs(Math.sin((t - 1.94) * 5)) : 1;
  const raus = auf(t, 8.45, 0.2);
  if (t > 8.75) return null;
  return (
    <Karte rein={rein} raus={raus} glow={t > 1.94 ? 'rgba(22,163,74,0.18)' : undefined} style={{top: 400, height: 920}}>
      <Kopf titel="Mindestlohn seit 2015" unter="€ brutto pro Stunde · Stand 21.11.2026"
        pille={t < 7.5 ? <Pille text="2015 – 2027" farbe="#334155" s={rein} /> : <Pille text="+5,0 %" s={0.6 + 0.4 * proz} />} />
      <svg width={CW} height={CH + 60} style={{position: 'absolute', left: 40, top: 160, overflow: 'visible'}}>
        {[8, 10, 12, 14].map((v) => (
          <g key={v}>
            <line x1={0} x2={CW - 80} y1={py(v)} y2={py(v)} stroke="rgba(15,23,42,0.08)" strokeWidth={2} />
            <text x={CW - 70} y={py(v) + 9} fontFamily={FONT.body} fontWeight={600} fontSize={24} fill={GRAU}>{v},00</text>
          </g>
        ))}
        {[2015, 2019, 2023, 2027].map((j) => (
          <text key={j} x={px(j)} y={CH + 44} textAnchor="middle" fontFamily={FONT.body} fontWeight={600} fontSize={24} fill={GRAU}>{j}</text>
        ))}
        <path d={PFAD_ALT} fill="none" stroke="#334155" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round"
          strokeDasharray={LAENGE_ALT} strokeDashoffset={LAENGE_ALT * (1 - zeichnen)} />
        {/* Sprung 2027 */}
        <path d={`M ${px(2027)} ${py(13.9)} V ${py(13.9 - (13.9 - 14.6) * neu)} H ${px(2027) + (px(2027.6) - px(2027)) * neu}`} fill="none" stroke={GRUEN}
          strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={neu > 0 ? 1 : 0} />
        {neu > 0 && <circle cx={px(2027)} cy={py(14.6)} r={13 * puls} fill={GRUEN} stroke="white" strokeWidth={5} />}
        {/* 0,70-Klammer */}
        {klammer > 0 && (
          <g opacity={klammer}>
            <path d={`M ${px(2027) - 40} ${py(14.6)} h -16 V ${py(13.9)} h 16`} fill="none" stroke={GRUEN} strokeWidth={5} />
            <rect x={px(2027) - 262} y={py(14.25) - 30} width={190} height={60} rx={14} fill={GRUEN} />
            <text x={px(2027) - 167} y={py(14.25) + 13} textAnchor="middle" fontFamily={FONT.title} fontSize={50} fill="white">+0,70 €</text>
          </g>
        )}
        {/* 13,90 heute */}
        {altMark > 0.01 && (
          <g style={{scale: String(altMark), transformOrigin: `${px(2026.3)}px ${py(13.9)}px`}}>
            <circle cx={px(2026.3)} cy={py(13.9)} r={11} fill="#334155" stroke="white" strokeWidth={4} />
            <rect x={px(2026.3) - 203} y={py(13.9) + 150} width={220} height={66} rx={14} fill="#334155" />
            <line x1={px(2026.3)} x2={px(2026.3)} y1={py(13.9) + 12} y2={py(13.9) + 150} stroke="#334155" strokeWidth={4} />
            <text x={px(2026.3) - 93} y={py(13.9) + 196} textAnchor="middle" fontFamily={FONT.title} fontSize={50} fill="white">heute 13,90 €</text>
          </g>
        )}
      </svg>
      {/* Preisschild 14,60 */}
      {neu > 0 && (
        <div style={{position: 'absolute', left: 40 + px(2027) - 300, top: 160 + py(14.6) - 125, padding: '6px 22px', borderRadius: 16, background: GRUEN, color: 'white',
          fontFamily: FONT.title, fontSize: 84, scale: String(neuPop), rotate: `${(1 - neuPop) * -12}deg`, boxShadow: '0 14px 30px rgba(22,163,74,0.35)'}}>14,60 €</div>
      )}
    </Karte>
  );
};

// ─── Beleg: echter Screenshot bundesregierung.de mit Marker ──────────────────────────────────────────────
const Beleg: React.FC<{t: number; f: number}> = ({t, f}) => {
  if (t < 2.85 || t > 3.85) return null;
  const rein = sp(f, 2.9, 11);
  const raus = auf(t, 3.62, 0.18);
  const marker = interpolate(t, [3.05, 3.45], [0, 1], klemm);
  return (
    <div style={{position: 'absolute', left: 90, top: 640, width: 900, rotate: `${-2.5 + (1 - rein) * 6}deg`, scale: String(0.7 + 0.3 * rein),
      opacity: rein * (1 - raus), translate: `0 ${raus * 120}px`}}>
      <div style={{position: 'absolute', left: 0, top: -64, padding: '8px 18px', borderRadius: 12, background: TINTE, color: 'white', fontFamily: FONT.body, fontWeight: 800, fontSize: 28}}>
        bundesregierung.de
      </div>
      <div style={{position: 'relative', borderRadius: 18, overflow: 'hidden', boxShadow: '0 30px 80px rgba(15,23,42,0.35)', border: '4px solid white'}}>
        <Img src={staticFile('arsenal/belege/mindestlohn-breg-1460.png')} style={{width: '100%', display: 'block'}} />
        <MarkerUeber marker={marker} />
      </div>
    </div>
  );
};
// Marker-Rechtecke aus public/arsenal/belege/mindestlohn-breg-1460.json (Anteile 0–1)
const BELEG_MARKER: {x: number; y: number; w: number; h: number}[] = [{x: 0.205, y: 0.285, w: 0.76, h: 0.095}];
const MarkerUeber: React.FC<{marker: number}> = ({marker}) => (
  <>
    {BELEG_MARKER.map((r, i) => {
      const anteil = Math.max(0, Math.min(1, marker * BELEG_MARKER.length - i));
      return <div key={i} style={{position: 'absolute', left: `${r.x * 100}%`, top: `${r.y * 100}%`, width: `${r.w * 100 * anteil}%`, height: `${r.h * 100}%`,
        background: 'rgba(250,204,21,0.45)', mixBlendMode: 'multiply', borderRadius: 4}} />;
    })}
  </>
);

// ─── Karte 2: 40 Stunden pro Woche ───────────────────────────────────────────────────────────────────────
const WochenKarte: React.FC<{t: number; f: number}> = ({t, f}) => {
  if (t < 8.5 || t > 9.95) return null;
  const rein = sp(f, 8.55, 14);
  const raus = auf(t, 9.68, 0.2);
  const tage = ['Mo', 'Di', 'Mi', 'Do', 'Fr'];
  return (
    <Karte rein={rein} raus={raus} style={{top: 420, height: 860}}>
      <Kopf titel="Vollzeit" unter="Rechnung: 40 Std. pro Woche" pille={<Pille text={`${Math.round(40 * auf(t, 8.7, 0.6))} Std.`} farbe="#334155" />} />
      <div style={{display: 'flex', gap: 26, marginTop: 50, justifyContent: 'center'}}>
        {tage.map((d, i) => {
          const fuell = auf(t, 8.72 + i * 0.09, 0.22);
          return (
            <div key={d} style={{textAlign: 'center'}}>
              <div style={{width: 140, height: 460, borderRadius: 22, background: '#EEF1F5', position: 'relative', overflow: 'hidden'}}>
                <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${fuell * 100}%`, background: GRUEN}} />
                <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT.title, fontSize: 58,
                  color: fuell > 0.5 ? 'white' : '#AEB6C1'}}>8 h</div>
              </div>
              <div style={{marginTop: 14, fontWeight: 800, fontSize: 32, color: TINTE}}>{d}</div>
            </div>
          );
        })}
      </div>
      <div style={{textAlign: 'center', marginTop: 26, fontWeight: 700, fontSize: 30, color: GRAU, opacity: auf(t, 9.25, 0.25)}}>
        = 173,33 Std. im Monat
      </div>
    </Karte>
  );
};

// ─── Karte 3: Brutto im Monat ────────────────────────────────────────────────────────────────────────────
const BruttoKarte: React.FC<{t: number; f: number}> = ({t, f}) => {
  if (t < 9.65) return null;
  const rein = sp(f, 9.7, 14);
  const zaehl = interpolate(t, [10.24, 10.9], [2409.33, 2530.67], {...klemm, easing: Easing.out(Easing.cubic)});
  const plus = sp(f, 10.95, 8);
  const stempel = sp(f, 12.2, 7);
  return (
    <Karte rein={rein} glow={t > 10.95 ? 'rgba(22,163,74,0.2)' : undefined} style={{top: 420, height: 860}}>
      <Kopf titel="Bruttolohn im Monat" unter="Vollzeit zum Mindestlohn" pille={<Pille text="Januar 2027" farbe="#334155" />} />
      {[{l: 'bisher · 13,90 €', v: geld(2409.33), farbe: GRAU, strich: auf(t, 10.24, 0.3)}, {l: 'ab Januar · 14,60 €', v: geld(zaehl), farbe: GRUEN_D, strich: 0}].map((r, i) => (
        <div key={i} style={{display: 'flex', alignItems: 'center', marginTop: i === 0 ? 70 : 28, padding: '34px 30px', borderRadius: 20,
          background: i === 1 ? 'rgba(22,163,74,0.09)' : '#F4F6F9'}}>
          <div style={{fontWeight: 700, fontSize: 32, color: TINTE}}>{r.l}</div>
          <div style={{flex: 1}} />
          <div style={{position: 'relative', fontFamily: FONT.title, fontSize: 76, color: r.farbe}}>
            {r.v} €
            {r.strich > 0 && <div style={{position: 'absolute', left: -6, top: '50%', height: 6, width: `${r.strich * 105}%`, background: ROT, borderRadius: 3, rotate: '-4deg'}} />}
          </div>
        </div>
      ))}
      <div style={{display: 'flex', justifyContent: 'center', marginTop: 70}}>
        <div style={{padding: '10px 34px', borderRadius: 20, background: GRUEN, color: 'white', fontFamily: FONT.title, fontSize: 96, scale: String(plus), opacity: Math.min(1, plus * 2),
          boxShadow: '0 18px 40px rgba(22,163,74,0.35)'}}>+121,33 €</div>
      </div>
      {stempel > 0.01 && (
        <div style={{position: 'absolute', right: 46, bottom: 46, padding: '6px 22px', border: `6px solid ${TINTE}`, borderRadius: 14, color: TINTE,
          fontFamily: FONT.title, fontSize: 64, rotate: '-10deg', scale: String(2.2 - 1.2 * stempel), opacity: Math.min(1, stempel * 1.5)}}>BRUTTO</div>
      )}
    </Karte>
  );
};

// ─── Titel oben (wie „S&P 500“ bei finanz.lehre) ────────────────────────────────────────────────────────
const Titel: React.FC<{t: number; f: number}> = ({t, f}) => {
  const texte: [number, string][] = [[0, 'Mindestlohn 2027'], [8.55, 'Was heißt das für dich?']];
  let txt = texte[0];
  texte.forEach((x) => { if (t >= x[0]) txt = x; });
  const pop = sp(f, txt[0] + 0.02, 11);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 262, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, fontSize: 70, color: TINTE,
      letterSpacing: -1, scale: String(0.8 + 0.2 * pop), opacity: pop}}>
      {txt[1]}
    </div>
  );
};

// ─── Ein Wort im Takt (gelb mit dunkler Kontur) ──────────────────────────────────────────────────────────
const Wort: React.FC<{t: number; f: number}> = ({t, f}) => {
  if (SPRACHPAUSEN.some(([a, b]) => t >= a && t < b)) return null;
  let i = -1;
  W.forEach((w, n) => { if (t >= w.s) i = n; });
  if (i < 0) return null;
  const w = W[i];
  const pop = sp(f, w.s, 10);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1550, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, fontSize: w.z ? 66 : 56,
      color: w.z ? '#22C55E' : '#FACC15', WebkitTextStroke: '9px #0F172A', paintOrder: 'stroke fill', letterSpacing: 0.5,
      scale: String(0.7 + 0.3 * pop), textTransform: 'uppercase'}}>
      {w.w}
    </div>
  );
};

// ─── Kamera: harte Zooms auf das, was gerade gesagt wird ───────────────────────────────────────────────
type Shot = {s: number; z: number; ox: number; oy: number};
const SHOTS: Shot[] = [
  {s: 0, z: 1.0, ox: 50, oy: 45}, {s: 0.9, z: 1.06, ox: 50, oy: 45}, {s: 1.94, z: 1.32, ox: 84, oy: 33},
  {s: 2.85, z: 1.0, ox: 50, oy: 45}, {s: 3.76, z: 1.3, ox: 78, oy: 36}, {s: 5.88, z: 1.38, ox: 82, oy: 33},
  {s: 7.36, z: 1.0, ox: 50, oy: 40}, {s: 7.5, z: 1.1, ox: 80, oy: 25}, {s: 8.55, z: 1.0, ox: 50, oy: 45},
  {s: 9.24, z: 1.08, ox: 50, oy: 50}, {s: 9.7, z: 1.0, ox: 50, oy: 45}, {s: 10.95, z: 1.16, ox: 50, oy: 52},
  {s: 12.2, z: 1.12, ox: 80, oy: 55},
];
const kamera = (t: number) => {
  let sh = SHOTS[0];
  SHOTS.forEach((x) => { if (t >= x.s) sh = x; });
  const rein = auf(t, sh.s, 0.16);
  let vor = SHOTS[0];
  SHOTS.forEach((x) => { if (x.s < sh.s) vor = x; });
  const z = vor.z + (sh.z - vor.z) * rein;
  const ox = vor.ox + (sh.ox - vor.ox) * rein;
  const oy = vor.oy + (sh.oy - vor.oy) * rein;
  const drift = 1 + 0.02 * Math.min(1, (t - sh.s) / 1.2);
  const wackel = [1.94, 4.44, 7.5, 10.95, 12.2].reduce((a, s) => a + (t >= s && t < s + 0.22 ? Math.sin((t - s) * 70) * 10 * (1 - (t - s) / 0.22) : 0), 0);
  return {scale: String(z * drift), transformOrigin: `${ox}% ${oy}%`, translate: `${wackel}px ${wackel * 0.6}px`};
};

export const LehreStilMuster: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const ende = interpolate(t, [12.85, 13.2], [0, 1], klemm);
  return (
    <AbsoluteFill style={{background: '#F6F7F9'}}>
      <Audio src={AUDIO} endAt={Math.round(12.9 * FPS)} />
      <Hintergrund t={t} />
      <AbsoluteFill style={kamera(t)}>
        <VerlaufKarte t={t} f={f} />
        <WochenKarte t={t} f={f} />
        <BruttoKarte t={t} f={f} />
        <Beleg t={t} f={f} />
      </AbsoluteFill>
      <Titel t={t} f={f} />
      <Wort t={t} f={f} />
      <Leiste />
      <div style={{position: 'absolute', left: 60, bottom: 250, fontFamily: FONT.body, fontWeight: 600, fontSize: 19, color: '#A3ABB6'}}>
        Daten: MiLoV / Wikipedia · Bild: Reichstag, Christian David, CC BY-SA 4.0
      </div>
      <AbsoluteFill style={{background: '#F6F7F9', opacity: ende}} />
    </AbsoluteFill>
  );
};
