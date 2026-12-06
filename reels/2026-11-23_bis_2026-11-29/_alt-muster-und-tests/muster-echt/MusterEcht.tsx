import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {CameraMotionBlur} from '@remotion/motion-blur';
import {FONT} from '../../../../src/brand/fonts';
import Z from './timing.json';

// MUSTER „echt + Manim“ (23.11.2026): Prinzip Simplicissimus/PolyMatter – echtes Foto-Objekt als Held, Kamera fährt
// ins Detail, eine Sache auf einmal, zwei Riesen-Wörter, Gleichnis (Briefkasten-Leerung = Verrechnung), Zahlen in Manim.
// Fotos: Wikimedia Commons (siehe ./quellen.md). Ton: erste 5 Sätze des Echtzeit-Shorts.

export const FPS = 30;
const P = 'reels/muster-echt/';
const img = (n: string) => staticFile(`${P}${n}`);
const snd = (n: string) => staticFile(`kanal/klang/${n}.wav`);
const NACHT = '#0B1220';
const AKZENT = '#0D9488';
const GELB = '#FFD23F';

type Wort = {w: string; s: number; e: number; zeile: number};
const WORTE = (Z.worte as Wort[]).filter((w) => w.zeile <= 4);
const ZEILEN = Z.zeilen as {s: number; e: number}[];
export const MUSTER_ECHT_FRAMES = Math.ceil((ZEILEN[4].e + 0.7) * FPS);

const t = (zeile: number, beginn?: string): number => {
  if (!beginn) return ZEILEN[zeile].s;
  const w = WORTE.find((x) => x.zeile === zeile && x.w.toLowerCase().replace(/[^a-zäöüß0-9]/g, '').startsWith(beginn.toLowerCase()));
  if (!w) throw new Error(`Wort „${beginn}“ in Zeile ${zeile} fehlt`);
  return w.s;
};
const klemm = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const EXPO = Easing.bezier(0.16, 1, 0.3, 1);
const SANFT = Easing.bezier(0.65, 0, 0.35, 1);
const rein = (s: number, t0: number, d = 0.45) => interpolate(s, [t0, t0 + d], [0, 1], {...klemm, easing: EXPO});
const lauf = (s: number, t0: number, t1: number, a: number, b: number) => interpolate(s, [t0, t1], [a, b], {...klemm, easing: SANFT});

// Riesen-Wort (eine Sache, zur richtigen Sekunde)
const RiesenWort: React.FC<{s: number; ab: number; text: string; farbe?: string; top?: number}> = ({s, ab, text, farbe = 'white', top = 1180}) => {
  if (s < ab) return null;
  const k = rein(s, ab, 0.35);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, textAlign: 'center', fontFamily: FONT.title, fontSize: 210, lineHeight: 1, color: farbe, letterSpacing: 2,
      WebkitTextStroke: '8px #0B1220', paintOrder: 'stroke fill', textShadow: '0 12px 40px rgba(0,0,0,0.55)', scale: String(interpolate(k, [0, 1], [1.25, 1])), opacity: k}}>{text}</div>
  );
};

// ─── Szenen ───────────────────────────────────────────────────────────────────────────────────────────────
const Ueberweisung: React.FC<{s: number}> = ({s}) => {
  // Formular liegt schräg auf dunklem Grund; Kamera fährt vom ganzen Blatt ins Feld „Betrag“
  const fahrt = lauf(s, 0, t(1) - 0.1, 0, 1);
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #1E293B, ${NACHT} 75%)`}}>
      <AbsoluteFill style={{scale: String(1 + fahrt * 1.25), transformOrigin: '62% 47%'}}>
        <div style={{position: 'absolute', left: -190, top: 560, width: 1460, rotate: '-6deg', boxShadow: '0 40px 90px rgba(0,0,0,0.6)'}}>
          <Img src={img('ueberweisung.jpg')} style={{width: '100%', display: 'block'}} />
        </div>
      </AbsoluteFill>
      <RiesenWort s={s} ab={t(0, 'geschäftstag')} text="BIS MORGEN" />
    </AbsoluteFill>
  );
};

const Stoppuhr: React.FC<{s: number}> = ({s}) => {
  const ab = t(1) - 0.1;
  const k = lauf(s, ab, t(1, 'teurer') - 0.1, 0, 1);
  const ruck = s >= t(1, 'zehn') && s < t(1, 'zehn') + 0.25 ? Math.sin((s - t(1, 'zehn')) * 60) * 6 : 0;
  return (
    <AbsoluteFill style={{background: '#F2F2F0'}}>
      <AbsoluteFill style={{scale: String(1.05 + k * 0.35), rotate: `${k * 8}deg`, translate: `${ruck}px 0`, transformOrigin: '50% 52%'}}>
        <Img src={img('stoppuhr.jpg')} style={{width: 1080, height: 1920, objectFit: 'cover', objectPosition: '50% 50%'}} />
      </AbsoluteFill>
      <RiesenWort s={s} ab={t(1, 'zehn')} text="10 SEK." farbe="#10B981" top={1300} />
    </AbsoluteFill>
  );
};

// Echter Gesetzestext, läuft langsam hoch, roter Pfeil zeigt auf die Stelle (PolyMatter-Prinzip)
const EU_MARKER = [{x: 0.566, y: 0.44, w: 0.41, h: 0.105}, {x: 0.026, y: 0.553, w: 0.948, h: 0.105}, {x: 0.026, y: 0.664, w: 0.948, h: 0.105}, {x: 0.026, y: 0.776, w: 0.155, h: 0.1}];
const Gesetz: React.FC<{s: number}> = ({s}) => {
  const ab = t(1, 'teurer') - 0.15;
  const k = rein(s, ab, 0.5);
  const pfeil = rein(s, ab + 0.7, 0.4);
  const Y = 560 - (s - ab) * 18; // läuft langsam hoch
  const H = 1000 * 345 / 800;
  return (
    <AbsoluteFill style={{background: '#E9ECF1'}}>
      <div style={{position: 'absolute', left: 40, top: Y, width: 1000, opacity: k, scale: String(1.04 - (s - ab) * 0.01), boxShadow: '0 30px 70px rgba(15,23,42,0.25)'}}>
        <div style={{position: 'relative'}}>
          <Img src={img('beleg-eu.png')} style={{width: '100%', display: 'block'}} />
          {EU_MARKER.map((m, i) => {
            const mk = interpolate(s, [ab + 0.35 + i * 0.18, ab + 0.35 + i * 0.18 + 0.25], [0, 1], {...klemm, easing: SANFT});
            return <div key={i} style={{position: 'absolute', left: `${m.x * 100}%`, top: `${m.y * 100}%`, height: `${m.h * 100}%`, width: `${m.w * 100 * mk}%`, background: 'rgba(255,207,64,0.62)', mixBlendMode: 'multiply', borderRadius: 4}} />;
          })}
        </div>
      </div>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
        <path d={`M 640 ${Y + H + 360} Q 860 ${Y + H + 300} ${880 + (1 - pfeil) * 30} ${Y + H + 30 + (1 - pfeil) * 90}`} fill="none" stroke="#E5484D" strokeWidth="14" strokeLinecap="round" opacity={pfeil} />
        <path d={`M ${880 - 30} ${Y + H + 70} L ${880} ${Y + H + 22} L ${880 + 34} ${Y + H + 66}`} fill="none" stroke="#E5484D" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" opacity={pfeil >= 1 ? 1 : 0} />
      </svg>
      <div style={{position: 'absolute', left: 60, top: Y + H + 40, fontFamily: FONT.body, fontWeight: 800, fontSize: 34, color: '#334155', opacity: rein(s, ab + 0.3, 0.4)}}>EU-Verordnung 2024/886, Art. 5b</div>
    </AbsoluteFill>
  );
};

const Manim: React.FC<{s: number}> = () => (
  <AbsoluteFill style={{background: NACHT}}>
    <Sequence from={Math.round((t(2) - 0.05) * FPS)} layout="none">
      <OffthreadVideo src={img('zeitachse.mp4')} muted style={{width: 1080, height: 1920}} />
    </Sequence>
  </AbsoluteFill>
);

const Marke: React.FC<{s: number}> = ({s}) => {
  const ab = t(3) - 0.15;
  const k = rein(s, ab, 0.5);
  return (
    <AbsoluteFill style={{background: AKZENT, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{scale: String(1.15 - (s - ab) * 0.05), display: 'flex', flexDirection: 'column', alignItems: 'center', translate: '0 -120px'}}>
        <div style={{overflow: 'hidden', height: 210}}>
          <div style={{fontFamily: FONT.title, fontSize: 210, lineHeight: '210px', color: 'white', letterSpacing: 6, translate: `0 ${(1 - k) * 210}px`}}>FINANZNEO</div>
        </div>
        <div style={{width: 600 * k, height: 6, background: 'white', marginTop: 10}} />
      </div>
    </AbsoluteFill>
  );
};

// Gleichnis: Briefkasten, Kamera fährt ins Schild „Leerungszeiten“
const Briefkasten: React.FC<{s: number}> = ({s}) => {
  const ab = t(4) - 0.15;
  const fahrt = lauf(s, ab, t(4, 'sammelt') + 0.4, 0, 1);
  const text = rein(s, t(4, 'sammelt') - 0.05, 0.45);
  return (
    <AbsoluteFill style={{background: '#7A3B2E'}}>
      <AbsoluteFill style={{scale: String(1 + fahrt * 1.1), transformOrigin: '51% 50%'}}>
        <Img src={img('briefkasten.jpg')} style={{width: 1080, height: 1920, objectFit: 'cover', objectPosition: '52% 50%'}} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 60, right: 60, top: 1180, padding: '26px 34px', borderRadius: 24, background: 'rgba(11,18,32,0.82)', opacity: text, translate: `0 ${(1 - text) * 30}px`,
        fontFamily: FONT.body, fontWeight: 800, fontSize: 52, lineHeight: 1.2, color: 'white'}}>
        Wie ein Brief: Er wartet auf die <span style={{color: GELB}}>nächste Leerung.</span>
      </div>
    </AbsoluteFill>
  );
};

// ─── Schnittplan (harte Schnitte mit kurzem Zoom-Ruck, wie bei den Vorbildern) ────────────────────────────
const SZENEN: {ab: number; Comp: React.FC<{s: number}>}[] = [
  {ab: 0, Comp: Ueberweisung},
  {ab: t(1) - 0.1, Comp: Stoppuhr},
  {ab: t(1, 'teurer') - 0.15, Comp: Gesetz},
  {ab: t(2) - 0.05, Comp: Manim},
  {ab: t(3) - 0.15, Comp: Marke},
  {ab: t(4) - 0.15, Comp: Briefkasten},
];

// Untertitel: Wortgruppen, weiß mit Schatten, klein und ruhig
const GRUPPEN = (() => {
  const g: Wort[][] = [];
  let cur: Wort[] = [];
  WORTE.forEach((w, i) => {
    cur.push(w);
    const satzende = /[.?!:]$/.test(w.w);
    const pause = WORTE[i + 1] && WORTE[i + 1].s - w.e > 0.25;
    if (cur.length >= 4 || satzende || pause) { g.push(cur); cur = []; }
  });
  if (cur.length) g.push(cur);
  return g;
})();
const Untertitel: React.FC<{s: number}> = ({s}) => {
  const g = [...GRUPPEN].reverse().find((x) => s >= x[0].s - 0.02);
  if (!g || s > g[g.length - 1].e + 0.3) return null;
  return (
    <div style={{position: 'absolute', top: 1500, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{maxWidth: 900, padding: '14px 26px', borderRadius: 18, background: 'rgba(11,18,32,0.78)', textAlign: 'center', fontFamily: FONT.body, fontWeight: 800, fontSize: 54, lineHeight: 1.2, color: 'white'}}>
        {g.filter((w) => s >= w.s - 0.02).map((w, i) => <span key={i} style={{display: 'inline-block', margin: '0 8px'}}>{w.w.replace(/[,]/g, '')}</span>)}
      </div>
    </div>
  );
};

const Bild: React.FC = () => {
  const s = useCurrentFrame() / FPS;
  let i = 0;
  SZENEN.forEach((x, k) => { if (s >= x.ab) i = k; });
  const akt = SZENEN[i];
  const ruck = i > 0 ? interpolate(s - akt.ab, [0, 0.2], [1.08, 1], {...klemm, easing: EXPO}) : 1;
  return <AbsoluteFill style={{scale: String(ruck)}}><akt.Comp s={s} /></AbsoluteFill>;
};

export const MusterEcht: React.FC = () => {
  const s = useCurrentFrame() / FPS;
  const g = [
    {t: t(0, 'geschäftstag'), n: 'stempel', v: 0.35}, {t: t(1) - 0.1, n: 'whoosh', v: 0.35}, {t: t(1, 'zehn'), n: 'tick', v: 0.7},
    {t: t(1, 'teurer') - 0.15, n: 'whoosh', v: 0.3}, {t: t(2) - 0.05, n: 'whoosh', v: 0.3}, {t: t(3) - 0.15, n: 'whoosh', v: 0.35},
    {t: t(4) - 0.15, n: 'whoosh', v: 0.3}, {t: t(4, 'sammelt'), n: 'pop', v: 0.35},
  ];
  return (
    <AbsoluteFill style={{background: NACHT, overflow: 'hidden'}}>
      <CameraMotionBlur shutterAngle={180} samples={5}><Bild /></CameraMotionBlur>
      <Untertitel s={s} />
      <Audio src={img('voiceover.wav')} endAt={Math.round((ZEILEN[4].e + 0.7) * FPS)} />
      <Audio src={snd('musik')} volume={0.06} />
      {g.map((x, k) => (
        <Sequence key={k} from={Math.max(0, Math.round(x.t * FPS))} durationInFrames={30}><Audio src={snd(x.n)} volume={x.v} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
