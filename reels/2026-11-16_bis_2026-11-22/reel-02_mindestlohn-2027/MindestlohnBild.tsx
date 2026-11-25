import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import beleg from '../../../public/arsenal/belege/minijob-grenze-sgb4-zu.json';

// SHORT MINDESTLOHN 2027 im Bild-Stil (Muster: reel-01_nvidia-ruecktritt/NvidiaBild.tsx), 20.11.2026.
// Stimme: FinanzNeo-Kanalstimme (Qwen3-TTS), Zeiten: Whisper (05-projektdateien/whisper.json). Fakten: ./quellen.md.

const AUDIO = staticFile('arsenal/audio/mindestlohn-2027.wav');
const bild = (n: string) => staticFile(`arsenal/bilder/${n}`);

// Untertitel = Skript-Schreibweise, Zeiten aus Whisper (s = erstes Wort, e = letztes Wort)
const UT: {text: string; s: number; e: number}[] = [
  {text: 'Ab Januar steigt der Mindestlohn:', s: 0, e: 1.46},
  {text: 'auf 14,60 € pro Stunde.', s: 1.76, e: 3.32},
  {text: 'Heute sind es 13,90 €.', s: 3.76, e: 5.5},
  {text: 'Also 70 Cent mehr,', s: 5.88, e: 7.06},
  {text: 'rund 5 Prozent.', s: 7.36, e: 8.08},
  {text: 'Bei 40 Stunden pro Woche', s: 8.58, e: 9.72},
  {text: 'sind das gut 120 € mehr', s: 9.72, e: 11.68},
  {text: 'im Monat, brutto.', s: 11.68, e: 12.62},
  {text: 'Auch die Minijob-Grenze steigt:', s: 13.12, e: 14.54},
  {text: 'von 603 auf 633 €', s: 14.54, e: 17.68},
  {text: 'im Monat.', s: 17.68, e: 18.3},
  {text: 'Denn das Gesetz koppelt sie', s: 18.62, e: 19.9},
  {text: 'an den Mindestlohn:', s: 19.9, e: 20.82},
  {text: 'zehn Stunden pro Woche.', s: 21.3, e: 22.26},
  {text: 'Folge FinanzNeo', s: 22.64, e: 23.7},
  {text: 'für mehr Geld-News.', s: 23.7, e: 24.58},
];
export const MINDESTLOHN_BILD_FRAMES = Math.ceil((24.58 + 1.4) * 30);

const GRUEN = '#22C55E', WEISS = '#F3F4F6', GRAU = '#9CA3AF';
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ein = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], cl);
const feder = (t: number, a: number) => (t < a ? 0 : spring({frame: (t - a) * 30, fps: 30, config: {damping: 18, stiffness: 120}}));
const zahl = (v: number, n = 2) => v.toLocaleString('de-DE', {minimumFractionDigits: n, maximumFractionDigits: n});
const zaehl = (t: number, a: number, d: number, von: number, bis: number) =>
  interpolate(t, [a, a + d], [von, bis], {...cl, easing: Easing.out(Easing.cubic)});
const UNTERTITEL_Y = 1270;

// Szenenwechsel kurz vor dem ersten Wort des Satzes
const S = [0, 3.62, 8.44, 12.98, 18.48, 22.5, 1e6];

export const MindestlohnBild: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const szene = (k: number, inhalt: () => React.ReactNode) => {
    const o = (k === 0 ? 1 : ein(t, S[k], 0.3)) * (1 - ein(t, S[k + 1], 0.3));
    return o > 0 ? <AbsoluteFill key={k} style={{opacity: o}}>{inhalt()}</AbsoluteFill> : null;
  };

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Audio src={AUDIO} />

      {/* 1 · Cover/Hook: Arbeitsplatz + Titel ab Frame 0, Lohn springt bei „14“ auf 14,60 € */}
      {szene(0, () => (
        <>
          <Foto src={bild('mindestlohn-cover.jpg')} zoom={interpolate(t, [0, S[1]], [1.14, 1.04], cl)} hell={0.62} />
          <Bildnachweis text="Foto: Triplec85 · CC BY-SA 4.0" />
          <Verlauf />
          <div style={{position: 'absolute', left: 70, right: 70, top: 300, fontFamily: FONT.title, fontSize: 132, lineHeight: 0.95, color: WEISS,
            textShadow: '0 6px 30px rgba(0,0,0,0.8)'}}>
            Mindestlohn<br /><span style={{color: GRUEN}}>ab Januar</span>
          </div>
          <LohnSchild t={t} ab={1.8} wert={zaehl(t, 1.9, 0.7, 13.9, 14.6)} unter="pro Stunde · ab 1.1.2027" />
        </>
      ))}

      {/* 2 · 13,90 € → 14,60 €: zwei Balken, Differenz +70 Cent, rund +5 % */}
      {szene(1, () => (
        <Dunkel>
          <LohnBalken t={t} ab={S[1] + 0.1} cent={5.88} prozent={7.36} />
        </Dunkel>
      ))}

      {/* 3 · Vollzeit: +121 € brutto im Monat (Lohnzettel) */}
      {szene(2, () => (
        <>
          <Foto src={bild('mindestlohn-geld.jpg')} zoom={interpolate(t, [S[2], S[3]], [1.04, 1.16], cl)} hell={0.6} pos="27% 50%" />
          <Bildnachweis text="Foto: Santeri Viinamäki · CC BY-SA 4.0" />
          <Verlauf />
          <Rechnung t={t} ab={8.6} plusAb={10.1} />
        </>
      ))}

      {/* 4 · Minijob-Grenze 603 € → 633 € */}
      {szene(3, () => (
        <>
          <Foto src={bild('mindestlohn-minijob.jpg')} zoom={interpolate(t, [S[3], S[4]], [1.0, 1.08], cl)} hell={0.7} pos="37% 40%" origin="40% 0%" />
          <Bildnachweis text="Foto: zoetnet · CC BY 2.0" links />
          <Verlauf />
          <Bauchbinde t={t} ab={13.3} name="Minijob-Grenze" rolle="pro Monat" wert={`${zahl(Math.round(zaehl(t, 15.9, 0.9, 603, 633)), 0)} €`} />
        </>
      ))}

      {/* 5 · Gesetz: § 8 SGB IV, ganze Passage lesbar, Marker läuft mit; darunter die Rechnung für 2027 */}
      {szene(4, () => (
        <>
          <Foto src={bild('mindestlohn-minijob.jpg')} zoom={1.12} hell={0.18} unschaerfe={10} pos="37% 40%" />
          <Beleg t={t} ab={S[4] + 0.15} />
          <Formel t={t} ab={21.3} />
        </>
      ))}

      {/* 6 · Folge FinanzNeo */}
      {szene(5, () => (
        <Dunkel>
          <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', fontFamily: FONT.title, fontSize: 150, color: WEISS, letterSpacing: 4,
            opacity: ein(t, S[5] + 0.2, 0.5)}}>Finanz<span style={{color: GRUEN}}>Neo</span></div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 940, textAlign: 'center', fontFamily: FONT.body, fontWeight: 600, fontSize: 40, color: GRAU,
            opacity: ein(t, S[5] + 0.5, 0.5)}}>Geld-News, kurz erklärt</div>
        </Dunkel>
      ))}

      <Untertitel t={t} />
    </AbsoluteFill>
  );
};

// ── Bausteine ──────────────────────────────────────────────────────────────
const Bildnachweis: React.FC<{text: string; links?: boolean}> = ({text, links}) => (
  <div style={{position: 'absolute', ...(links ? {left: 40} : {right: 40}), top: 150, fontFamily: FONT.body, fontSize: 22, color: 'rgba(255,255,255,0.6)', zIndex: 2}}>{text}</div>
);

const Dunkel: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg, #0B0F0E 0%, #050706 100%)'}}>{children}</AbsoluteFill>
);

const Foto: React.FC<{src: string; zoom: number; hell: number; unschaerfe?: number; pos?: string; origin?: string}> = ({src, zoom, hell, unschaerfe = 0, pos = '50% 50%', origin = '50% 50%'}) => (
  <Img src={src} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${zoom})`, transformOrigin: origin,
    filter: `brightness(${hell})${unschaerfe ? ` blur(${unschaerfe}px)` : ''}`}} />
);

const Verlauf: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 700, background: 'linear-gradient(to top, transparent, rgba(0,0,0,0.6))'}} />
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 1000, background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.88) 55%, #000)'}} />
  </>
);

/** Großes Lohnschild über den Untertiteln: Zahl zählt hoch, kein Deko-Effekt. */
const LohnSchild: React.FC<{t: number; ab: number; wert: number; unter: string}> = ({t, ab, wert, unter}) => {
  const f = feder(t, ab);
  return (
    <div style={{position: 'absolute', left: 70, top: 900, opacity: f, transform: `translateY(${(1 - f) * 40}px)`}}>
      <div style={{fontFamily: FONT.title, fontSize: 220, lineHeight: 1, color: WEISS, fontVariantNumeric: 'tabular-nums', textShadow: '0 6px 30px rgba(0,0,0,0.8)'}}>
        {zahl(wert)} €
      </div>
      <div style={{fontFamily: FONT.body, fontWeight: 600, fontSize: 38, color: GRAU, marginTop: 6}}>{unter}</div>
    </div>
  );
};

/** Zwei Balken 2026 / 2027, Basis 12 €, damit der Unterschied sichtbar, aber ehrlich beschriftet ist. */
const LohnBalken: React.FC<{t: number; ab: number; cent: number; prozent: number}> = ({t, ab, cent, prozent}) => {
  const basis = 0, max = 15;
  const y0 = 1150, hoehe = 540;
  const H = (v: number) => ((v - basis) / (max - basis)) * hoehe;
  const b1 = interpolate(t, [ab, ab + 0.6], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const b2 = interpolate(t, [ab + 0.9, ab + 1.6], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const balken = (x: number, v: number, p: number, farbe: string, jahr: string) => (
    <g>
      <rect x={x} y={y0 - H(v) * p} width={300} height={H(v) * p} rx={14} fill={farbe} />
      <text x={x + 150} y={y0 - H(v) * p - 30} fill={WEISS} fontSize={76} fontFamily={FONT.title} textAnchor="middle" opacity={p}>{zahl(v)} €</text>
      <text x={x + 150} y={y0 + 60} fill={GRAU} fontSize={40} fontWeight={700} fontFamily={FONT.body} textAnchor="middle">{jahr}</text>
    </g>
  );
  const top2 = y0 - H(14.6), top1 = y0 - H(13.9);
  const k = ein(t, cent - 0.1, 0.35), pz = ein(t, prozent - 0.1, 0.35);
  return (
    <>
      <div style={{position: 'absolute', left: 70, top: 300, fontFamily: FONT.body, fontWeight: 700, fontSize: 40, color: GRAU, opacity: ein(t, ab - 0.1, 0.3)}}>
        Gesetzlicher Mindestlohn · brutto pro Stunde
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <line x1={90} y1={y0} x2={990} y2={y0} stroke="rgba(255,255,255,0.25)" strokeWidth={3} />
        {balken(140, 13.9, b1, '#4B5563', '2026')}
        {balken(640, 14.6, b2, GRUEN, 'ab 2027')}
        <g opacity={k}>
          <line x1={470} y1={top1} x2={610} y2={top1} stroke={WEISS} strokeWidth={3} strokeDasharray="10 8" />
          <line x1={470} y1={top2} x2={610} y2={top2} stroke={WEISS} strokeWidth={3} strokeDasharray="10 8" />
          <text x={540} y={460} fill={GRUEN} fontSize={64} fontWeight={800} fontFamily={FONT.body} textAnchor="middle">+70 Cent</text>
          <text x={540} y={520} fill={WEISS} fontSize={44} fontWeight={700} fontFamily={FONT.body} textAnchor="middle" opacity={pz}>≈ +5 %</text>
        </g>
      </svg>
    </>
  );
};

/** Vollzeit-Rechnung: 40 Std./Woche → 173 Std./Monat → +121 € brutto. */
const Rechnung: React.FC<{t: number; ab: number; plusAb: number}> = ({t, ab, plusAb}) => {
  const f = feder(t, ab), g = feder(t, plusAb);
  return (
    <>
      <div style={{position: 'absolute', left: 70, top: 300, opacity: f, transform: `translateY(${(1 - f) * 30}px)`, fontFamily: FONT.body}}>
        <div style={{fontWeight: 700, fontSize: 40, color: GRAU}}>Vollzeit · 40 Std. pro Woche</div>
        <div style={{fontWeight: 600, fontSize: 36, color: GRAU, marginTop: 8}}>≈ 173 Std. im Monat × 0,70 €</div>
      </div>
      <div style={{position: 'absolute', left: 70, top: 900, opacity: g, transform: `translateY(${(1 - g) * 40}px)`}}>
        <div style={{fontFamily: FONT.title, fontSize: 220, lineHeight: 1, color: GRUEN, fontVariantNumeric: 'tabular-nums', textShadow: '0 6px 30px rgba(0,0,0,0.8)'}}>
          +{zahl(Math.round(zaehl(t, plusAb, 0.9, 0, 121)), 0)} €
        </div>
        <div style={{fontFamily: FONT.body, fontWeight: 600, fontSize: 38, color: WEISS, marginTop: 6}}>brutto mehr im Monat</div>
      </div>
    </>
  );
};

/** Bauchbinde mit Wert: Name links, Wert zählt hoch. */
const Bauchbinde: React.FC<{t: number; ab: number; name: string; rolle: string; wert: string}> = ({t, ab, name, rolle, wert}) => {
  const o = ein(t, ab, 0.35);
  return (
    <div style={{position: 'absolute', left: 70, top: 960, opacity: o, transform: `translateX(${(1 - o) * -40}px)`}}>
      <div style={{display: 'flex', alignItems: 'stretch'}}>
        <div style={{width: 10, background: GRUEN, borderRadius: 2}} />
        <div style={{background: 'rgba(10,12,11,0.88)', padding: '16px 30px', display: 'flex', alignItems: 'center', gap: 40}}>
          <div>
            <div style={{fontFamily: FONT.body, fontWeight: 800, fontSize: 48, color: WEISS}}>{name}</div>
            <div style={{fontFamily: FONT.body, fontWeight: 500, fontSize: 32, color: GRAU, marginTop: 2}}>{rolle}</div>
          </div>
          <div style={{fontFamily: FONT.title, fontSize: 120, lineHeight: 1, color: GRUEN, fontVariantNumeric: 'tabular-nums'}}>{wert}</div>
        </div>
      </div>
    </div>
  );
};

/** § 8 Abs. 1a SGB IV als echter Screenshot: ganze Passage lesbar, Marker bei „zehn Wochenstunden zum Mindestlohn“, dann die Formel. */
const MARKER_A = [{x: 0.019, y: 0.2015, w: 0.685, h: 0.1194}];
const Beleg: React.FC<{t: number; ab: number}> = ({t, ab}) => {
  const f = feder(t, ab);
  const breite = 980;
  const h = breite / beleg.seitenverh;
  const pA = interpolate(t, [19.3, 20.8], [0, 1], cl);
  const pB = interpolate(t, [21.3, 22.4], [0, beleg.marker.length], cl);
  const streifen = (ms: {x: number; y: number; w: number; h: number}[], p: number, key: string) =>
    ms.map((m, i) => (
      <div key={key + i} style={{position: 'absolute', left: m.x * breite, top: m.y * h, height: m.h * h, width: m.w * breite * Math.max(0, Math.min(1, p - i)),
        background: 'rgba(34,197,94,0.38)'}} />
    ));
  return (
    <div style={{position: 'absolute', left: 50, top: 300, width: breite, opacity: f, transform: `translateY(${(1 - f) * 40}px)`}}>
      <div style={{fontFamily: FONT.body, fontWeight: 700, fontSize: 30, color: WEISS, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{width: 12, height: 12, borderRadius: 6, background: GRUEN}} />§ 8 Abs. 1a SGB IV · Geringfügigkeitsgrenze
      </div>
      <div style={{position: 'relative', width: breite, height: h, borderRadius: 16, overflow: 'hidden', background: '#FFF', boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
        {streifen(MARKER_A, pA, 'a')}
        {streifen(beleg.marker, pB, 'b')}
        <Img src={staticFile(beleg.bild)} style={{position: 'absolute', inset: 0, width: breite, height: h, mixBlendMode: 'multiply'}} />
      </div>
      <div style={{fontFamily: FONT.body, fontSize: 24, color: GRAU, marginTop: 12}}>gesetze-im-internet.de · abgerufen 20.11.2026</div>
    </div>
  );
};

/** Die Rechnung aus dem Gesetz für 2027, Schritt für Schritt. */
const Formel: React.FC<{t: number; ab: number}> = ({t, ab}) => {
  const a = ein(t, ab, 0.35), b = ein(t, ab + 0.7, 0.35);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', fontFamily: FONT.body, color: WEISS}}>
      <div style={{fontWeight: 700, fontSize: 52, opacity: a, fontVariantNumeric: 'tabular-nums'}}>14,60 € × 130 ÷ 3 = 632,67 €</div>
      <div style={{fontWeight: 800, fontSize: 64, color: GRUEN, marginTop: 14, opacity: b}}>aufgerundet: 633 €</div>
    </div>
  );
};

/** Schlichte Untertitel: weiß, ein Satzstück, keine Hervorhebung, über der Plattform-Leiste. */
const Untertitel: React.FC<{t: number}> = ({t}) => {
  const s = UT.find((g) => t >= g.s - 0.05 && t < g.e + 0.2);
  if (!s) return null;
  return (
    <div style={{position: 'absolute', left: 120, right: 120, top: UNTERTITEL_Y, textAlign: 'center', fontFamily: FONT.body, fontWeight: 700, fontSize: 54, lineHeight: 1.22,
      color: '#FFFFFF', textShadow: '0 2px 14px rgba(0,0,0,0.95), 0 0 4px rgba(0,0,0,0.9)'}}>
      {s.text}
    </div>
  );
};
