import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from '../../../src/brand/fonts';

// SHORT MINDESTLOHN 2027 · Stil „Eine Leinwand“ (Arman, 20.11.2026). Der Bild-Diashow-Short (MindestlohnBild.tsx)
// sprach nicht an; gewählt wurde eine durchgehende Leinwand wie bei den Vorbildern: Eine Gehaltsabrechnung bleibt
// die ganze Zeit stehen und verändert sich live zum Gesprochenen. Schluss = abdunkeln + große Zahl.
// Stimme: Kanalstimme (Qwen3-TTS), Zeiten: Whisper (05-projektdateien/whisper.json). Fakten: ./quellen.md.

const AUDIO = staticFile('arsenal/audio/mindestlohn-2027.wav');
export const MINDESTLOHN_LEINWAND_FRAMES = Math.ceil((24.58 + 1.6) * 30);

export const UT: {text: string; s: number; e: number}[] = [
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

// Wortzeiten (Whisper) → Ereignisse auf der Leinwand
const T = {
  lohn: 0.9, neu: 1.94, alt: 4.44, cent: 6.08, proz: 7.5,
  stunden: 8.7, brutto: 10.24,
  minijob: 13.4, von: 15.0, auf: 16.14,
  koppelt: 19.24, zehn: 21.3,
  schluss: 22.5,
};

const GRUEN = '#16A34A', GRUEN_HELL = '#22C55E', WEISS = '#F3F4F6', GRAU = '#9CA3AF', ROT = '#DC2626';
const TINTE = '#111827', TINTE2 = '#6B7280', LINIE = '#E5E7EB';
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ein = (t: number, a: number, d = 0.3) => interpolate(t, [a, a + d], [0, 1], cl);
const weich = (t: number, a: number, d: number) => interpolate(t, [a, a + d], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
const feder = (t: number, a: number) => (t < a ? 0 : spring({frame: (t - a) * 30, fps: 30, config: {damping: 16, stiffness: 140}}));
const zaehl = (t: number, a: number, von: number, bis: number, d = 0.8) => interpolate(t, [a, a + d], [von, bis], {...cl, easing: Easing.out(Easing.cubic)});
const zahl = (v: number, n = 2) => v.toLocaleString('de-DE', {minimumFractionDigits: n, maximumFractionDigits: n});
const mix = (a: number, b: number, p: number) => a + (b - a) * p;

const PAPIER_TOP = 470;

export const MindestlohnLeinwand: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const zoom = 1;
  const schluss = weich(t, T.schluss, 0.5);
  const formel = weich(t, T.koppelt - 0.6, 0.5);

  return (
    <AbsoluteFill style={{background: 'radial-gradient(120% 80% at 50% 40%, #1A211E 0%, #070908 70%)'}}>
      <Audio src={AUDIO} />

      {/* Kopfzone: erst die Hook-Frage (= Cover), ab „Gesetz“ die Rechnung aus § 8 SGB IV */}
      <div style={{position: 'absolute', left: 60, right: 40, top: 165, fontFamily: FONT.title, fontSize: 112, lineHeight: 0.98, color: WEISS,
        opacity: 1 - formel, transform: `translateY(${-30 * formel}px)`}}>
        Wie viel mehr Lohn<br />gibt es <span style={{color: GRUEN_HELL}}>ab Januar?</span>
      </div>
      <Formel t={t} o={formel * (1 - schluss)} />

      {/* Die eine Leinwand */}
      <div style={{position: 'absolute', left: 72, top: PAPIER_TOP, width: 936, transformOrigin: '50% 30%', transform: `scale(${zoom})`,
        opacity: 1 - 0.96 * schluss, filter: `blur(${8 * schluss}px)`}}>
        <Abrechnung t={t} />
      </div>

      {/* Schluss: abdunkeln + große Zahl */}
      <Schluss t={t} />

      <Untertitel t={t} />
    </AbsoluteFill>
  );
};

/** Eine Zeile der Abrechnung. aktiv = grüne Markierung, frisch = noch nicht angefasst (leise). */
const Zeile: React.FC<{label: string; unter: string; hoehe: number; mark: number; leise: number; children: React.ReactNode}> = ({label, unter, hoehe, mark, leise, children}) => (
  <div style={{position: 'relative', height: hoehe, borderTop: `2px solid ${LINIE}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 44px', overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: '8px 16px', borderRadius: 12, background: `rgba(34,197,94,${0.16 * mark})`}} />
    <div style={{position: 'relative', opacity: mix(1, 0.45, leise)}}>
      <div style={{fontFamily: FONT.body, fontWeight: 700, fontSize: 38, color: TINTE}}>{label}</div>
      <div style={{fontFamily: FONT.body, fontWeight: 500, fontSize: 26, color: TINTE2, marginTop: 2}}>{unter}</div>
    </div>
    <div style={{position: 'relative', opacity: mix(1, 0.45, leise)}}>{children}</div>
  </div>
);

/** Alter Wert (wird rot durchgestrichen) + neuer Wert (zählt hoch) + Etiketten darunter. */
const Wechsel: React.FC<{t: number; alt: string; neu: string; ab: number; gross: number; etiketten?: {text: string; ab: number}[]; etikettAus?: number; altPuls?: number}> = ({
  t, alt, neu, ab, gross, etiketten = [], etikettAus = 1e6, altPuls = 0,
}) => {
  const f = feder(t, ab);
  const strich = weich(t, ab + 0.15, 0.4);
  const eAus = 1 - weich(t, etikettAus, 0.4);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 * eAus}}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 22}}>
        <div style={{position: 'relative', fontFamily: FONT.body, fontWeight: 600, fontSize: 40, color: TINTE2, opacity: 1 - 0.3 * strich, transform: `scale(${1 + 0.18 * altPuls})`, padding: '2px 10px', borderRadius: 8,
          background: `rgba(220,38,38,${0.14 * altPuls})`, boxShadow: `0 0 0 ${3 * altPuls}px rgba(220,38,38,${0.55 * altPuls})`}}>
          {alt}
          <div style={{position: 'absolute', left: -4, top: '52%', height: 4, width: `${strich * 108}%`, background: ROT, borderRadius: 2}} />
        </div>
        {f > 0.01 ? (
          <div style={{fontFamily: FONT.title, fontSize: gross, lineHeight: 1, color: GRUEN, opacity: f, transform: `translateY(${(1 - f) * 24}px)`}}>{neu}</div>
        ) : null}
      </div>
      {etiketten.length && eAus > 0 ? (
        <div style={{display: 'flex', gap: 12, height: 52 * eAus, opacity: eAus}}>
          {etiketten.map((e) => (t >= e.ab - 0.05 ? <Etikett key={e.text} o={feder(t, e.ab)} text={e.text} /> : null))}
        </div>
      ) : null}
    </div>
  );
};

const Etikett: React.FC<{o: number; text: string}> = ({o, text}) => (
  <div style={{opacity: Math.min(1, o), transform: `scale(${0.8 + 0.2 * Math.min(1, o)})`, transformOrigin: '100% 50%', background: GRUEN, color: '#FFF',
    fontFamily: FONT.body, fontWeight: 800, fontSize: 34, padding: '6px 18px', borderRadius: 10, whiteSpace: 'nowrap'}}>{text}</div>
);

const Abrechnung: React.FC<{t: number}> = ({t}) => {
  // Zeilenhöhen: die gerade besprochene Zeile ist hoch (Platz für Etiketten), erledigte werden wieder flach
  const hLohn = mix(230, 150, weich(t, T.stunden - 0.3, 0.5));
  const hBrutto = mix(112, 210, weich(t, T.brutto - 0.6, 0.4)) - 80 * weich(t, T.minijob - 0.4, 0.5);
  const hMini = mix(112, 210, weich(t, T.minijob - 0.3, 0.5));

  // Markierungen (eine Zeile nach der anderen; bei „koppelt“ Mindestlohn + Minijob zusammen)
  const kopp = ein(t, T.koppelt - 0.1, 0.4);
  const mLohn = Math.max(ein(t, T.lohn, 0.5) * (1 - ein(t, T.stunden - 0.2, 0.4)), kopp);
  const mStd = ein(t, T.stunden - 0.1, 0.4) * (1 - ein(t, T.brutto - 0.4, 0.4));
  const mBrutto = ein(t, T.brutto - 0.4, 0.4) * (1 - ein(t, T.minijob - 0.3, 0.4));
  const mMini = Math.max(ein(t, T.minijob - 0.1, 0.4), kopp);

  const brutto = zaehl(t, T.brutto, 2409.33, 2530.67, 0.9);
  const plus = zaehl(t, T.brutto + 0.4, 0, 121.33, 0.8);
  const mini = Math.round(zaehl(t, T.auf, 603, 633, 0.8));

  return (
    <div style={{position: 'relative', background: '#FBFBF8', borderRadius: 22, boxShadow: '0 50px 120px rgba(0,0,0,0.65)', overflow: 'hidden', fontVariantNumeric: 'tabular-nums'}}>
      <div style={{padding: '40px 44px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
        <div>
          <div style={{fontFamily: FONT.body, fontWeight: 800, fontSize: 44, color: TINTE, letterSpacing: 0.5}}>Entgeltabrechnung</div>
          <div style={{fontFamily: FONT.body, fontWeight: 500, fontSize: 27, color: TINTE2, marginTop: 6}}>Vollzeit · 40 Std. pro Woche · Mindestlohn</div>
        </div>
        <div style={{fontFamily: FONT.body, fontWeight: 700, fontSize: 30, color: TINTE2}}>Januar 2027</div>
      </div>

      <Zeile label="Stundenlohn" unter="gesetzlicher Mindestlohn" hoehe={hLohn} mark={mLohn} leise={0}>
        <Wechsel t={t} alt="13,90 €" neu={`${zahl(zaehl(t, T.neu, 13.9, 14.6, 0.7))} €`} ab={T.neu} gross={mix(112, 84, weich(t, T.stunden - 0.3, 0.5))}
          altPuls={ein(t, T.alt - 0.1, 0.25) * (1 - ein(t, T.alt + 1.0, 0.4))}
          etiketten={[{text: '+0,70 €', ab: T.cent - 0.05}, {text: '+5 %', ab: T.proz - 0.1}]} etikettAus={T.stunden - 0.3} />
      </Zeile>

      <Zeile label="Arbeitsstunden" unter="40 Std. × 13 Wochen ÷ 3 Monate" hoehe={112} mark={mStd} leise={1 - ein(t, T.stunden - 0.1, 0.4)}>
        <div style={{fontFamily: FONT.body, fontWeight: 700, fontSize: 40, color: TINTE, transform: `scale(${1 + 0.12 * mStd})`, transformOrigin: '100% 50%'}}>173,33 Std.</div>
      </Zeile>

      <Zeile label="Bruttolohn" unter="im Monat" hoehe={hBrutto} mark={mBrutto} leise={1 - ein(t, T.brutto - 0.4, 0.4)}>
        {t < T.brutto - 0.1 ? (
          <div style={{fontFamily: FONT.body, fontWeight: 800, fontSize: 44, color: TINTE}}>2.409,33 €</div>
        ) : (
          <Wechsel t={t} alt="2.409,33 €" neu={`${zahl(brutto)} €`} ab={T.brutto} gross={mix(84, 66, weich(t, T.minijob - 0.4, 0.5))}
            etiketten={[{text: `+${zahl(plus)} € brutto`, ab: T.brutto + 0.4}]} etikettAus={T.minijob - 0.4} />
        )}
      </Zeile>

      <Zeile label="Minijob-Grenze" unter="pro Monat" hoehe={hMini} mark={mMini} leise={1 - ein(t, T.minijob - 0.1, 0.4)}>
        {t < T.auf - 0.1 ? (
          <div style={{fontFamily: FONT.body, fontWeight: 700, fontSize: 40, color: TINTE, transform: `scale(${1 + 0.15 * ein(t, T.von - 0.1, 0.25) * (1 - ein(t, T.von + 0.8, 0.3))})`,
            transformOrigin: '100% 50%'}}>603 €</div>
        ) : (
          <Wechsel t={t} alt="603 €" neu={`${mini} €`} ab={T.auf} gross={96} etiketten={[{text: '+30 €', ab: T.auf + 0.5}]} />
        )}
      </Zeile>

      {/* Kopplung: grüne Klammer am rechten Rand von Stundenlohn zu Minijob-Grenze */}
      <Klammer t={t} von={162 + hLohn / 2} bis={162 + hLohn + 112 + hBrutto + hMini / 2} />
    </div>
  );
};

const Klammer: React.FC<{t: number; von: number; bis: number}> = ({t, von, bis}) => {
  const p = weich(t, T.koppelt, 0.8);
  if (p <= 0) return null;
  const x = 920;
  const y = mix(von, bis, p);
  return (
    <svg width={936} height={bis + 40} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <path d={`M${x - 12},${von} L${x},${von} L${x},${y}${p > 0.98 ? ` L${x - 12},${bis}` : ''}`} fill="none" stroke={GRUEN} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={x} cy={von} r={8} fill={GRUEN} />
      <circle cx={x} cy={y} r={8} fill={GRUEN} />
    </svg>
  );
};

/** Rechnung aus § 8 Abs. 1a SGB IV in der Kopfzone. */
const Formel: React.FC<{t: number; o: number}> = ({t, o}) => {
  if (o <= 0) return null;
  const r = ein(t, T.zehn - 0.1, 0.35);
  return (
    <div style={{position: 'absolute', left: 60, right: 40, top: 160, opacity: o}}>
      <div style={{fontFamily: FONT.body, fontWeight: 700, fontSize: 32, color: GRAU}}>§ 8 SGB IV · 10 Std. pro Woche zum Mindestlohn</div>
      <div style={{fontFamily: FONT.title, fontSize: 104, lineHeight: 1.05, color: WEISS, marginTop: 14, fontVariantNumeric: 'tabular-nums'}}>
        14,60 € × 130 ÷ 3 <span style={{color: GRUEN_HELL, opacity: r}}>= 633 €</span>
      </div>
      <div style={{fontFamily: FONT.body, fontWeight: 600, fontSize: 28, color: GRAU, marginTop: 4, opacity: r}}>130 = 10 Std. × 13 Wochen · Ergebnis 632,67 € wird aufgerundet</div>
    </div>
  );
};

const Schluss: React.FC<{t: number}> = ({t}) => {
  const a = feder(t, T.schluss + 0.2);
  const b = ein(t, T.schluss + 0.7, 0.4);
  if (a <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center'}}>
      <div style={{fontFamily: FONT.title, fontSize: 300, lineHeight: 1, color: GRUEN_HELL, opacity: a, transform: `scale(${0.85 + 0.15 * a})`, textShadow: '0 10px 50px rgba(0,0,0,0.8)'}}>+121 €</div>
      <div style={{fontFamily: FONT.body, fontWeight: 700, fontSize: 44, color: WEISS, marginTop: 6, opacity: a}}>mehr Lohn im Monat · ab Januar</div>
      <div style={{fontFamily: FONT.title, fontSize: 90, color: WEISS, letterSpacing: 3, marginTop: 90, opacity: b}}>Finanz<span style={{color: GRUEN_HELL}}>Neo</span></div>
    </div>
  );
};

const Untertitel: React.FC<{t: number}> = ({t}) => {
  const s = UT.find((g) => t >= g.s - 0.05 && t < g.e + 0.2);
  if (!s) return null;
  return (
    <div style={{position: 'absolute', left: 100, right: 100, top: 1290, textAlign: 'center', fontFamily: FONT.body, fontWeight: 700, fontSize: 54, lineHeight: 1.22,
      color: '#FFFFFF', textShadow: '0 2px 14px rgba(0,0,0,0.95), 0 0 4px rgba(0,0,0,0.9)'}}>
      {s.text}
    </div>
  );
};
