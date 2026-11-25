import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, Solid, staticFile, useCurrentFrame} from 'remotion';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {CameraMotionBlur} from '@remotion/motion-blur';
import {Circle, CrossedOff, Underline} from '@remotion/rough-notation';
import {FONT} from '../../../src/brand/fonts';
import Z from './timing.json';

// SHORT „Überweisung: 1 Tag oder 10 Sekunden?“ (23.11.2026) – Look v6 hell (Prinzip finanz.lehre/Finanzbär-YouTube,
// Symbole wie Finanzfluss), Erzählweise Hood Informatik, ohne Avatar, Remotion-Effekte (Bewegungsunschärfe,
// rough-notation, 3D-Handy, Filmkorn). Render nur mit --gl=angle. Fakten: ./quellen.md

export const FPS = 30;
const P = 'reels/echtzeit/';
const img = (n: string) => staticFile(`${P}${n}`);
const snd = (n: string) => staticFile(`kanal/klang/${n}.wav`);

const NACHT = '#0A1330';
const GOLD = '#E8B54A';
const ROT = '#E5484D';
const ORANGE = '#D97706';
const GRUEN = '#059669';
const MINT = '#2DD4BF';
const TEXT = '#0F172A';
const GRAU = '#64748B';
const AKZENT = '#0D9488';
const GOLD_D = '#B7791F';
const HELL = '#F3F5F8';

type Wort = {w: string; s: number; e: number; zeile: number};
const WORTE = Z.worte as Wort[];
const ZEILEN = Z.zeilen as {s: number; e: number}[];
export const ECHTZEIT_FRAMES = Math.ceil((Z.ende + 1.0) * FPS);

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
const raus = (s: number, t0: number, d = 0.22) => interpolate(s, [t0, t0 + d], [0, 1], {...klemm, easing: Easing.in(Easing.cubic)});
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const lauf = (s: number, t0: number, t1: number, a: number, b: number) => interpolate(s, [t0, t1], [a, b], {...klemm, easing: SANFT});

// ─── Grundfläche, Leiste, Korn ────────────────────────────────────────────────────────────────────────────
const Hintergrund: React.FC<{s: number}> = ({s}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, #FBFCFD 0%, ${HELL} 100%)`}}>
    <AbsoluteFill style={{background: `radial-gradient(circle at ${78 + Math.sin(s * 0.5) * 3}% 18%, rgba(45,212,191,0.16), rgba(45,212,191,0) 40%), radial-gradient(circle at ${18 - Math.sin(s * 0.4) * 3}% 82%, rgba(96,165,250,0.12), rgba(96,165,250,0) 42%)`}} />
    <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity: 0.5}}>
      <defs><pattern id="punkte" width="36" height="36" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#CBD5E1" /></pattern></defs>
      <rect width="1080" height="1920" fill="url(#punkte)" />
    </svg>
  </AbsoluteFill>
);

const Leiste: React.FC<{s: number}> = ({s}) => {
  const gruss = rein(s, t(3, 'finanzneo') - 0.1, 0.25) * (1 - rein(s, t(3, 'finanzneo') + 0.5, 0.5));
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 70, height: 84, borderRadius: 22, background: 'rgba(255,255,255,0.82)', border: '1px solid rgba(15,23,42,0.06)',
      boxShadow: `0 8px 30px rgba(15,23,42,0.08), 0 0 ${gruss * 40}px rgba(13,148,136,${gruss * 0.5})`, display: 'flex', alignItems: 'center', padding: '0 24px', fontFamily: FONT.body,
      opacity: rein(s, 0, 0.4), translate: `0 ${(1 - rein(s, 0, 0.5)) * -30}px`, scale: String(1 + gruss * 0.04)}}>
      <div style={{width: 48, height: 48, borderRadius: 14, background: AKZENT, color: 'white', fontWeight: 900, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', rotate: `${gruss * 360}deg`}}>FN</div>
      <div style={{marginLeft: 14, fontWeight: 800, fontSize: 32, color: TEXT}}>finanz<span style={{color: AKZENT}}>neo</span></div>
      <div style={{flex: 1}} />
      <div style={{fontWeight: 900, fontSize: 26, letterSpacing: 3, color: TEXT}}>GELD ERKLÄRT</div>
      <div style={{marginLeft: 14, fontWeight: 600, fontSize: 26, color: GRAU}}>23.11.2026</div>
    </div>
  );
};

const Korn: React.FC<{frame: number}> = ({frame}) => (
  <AbsoluteFill style={{mixBlendMode: 'overlay', opacity: 0.05, pointerEvents: 'none'}}>
    <Solid width={1080} height={1920} color="#808080" effects={[fractalNoise({scale: 2.2, complexity: 3, contrast: 1.6, evolution: frame * 0.9, seed: 7})]} />
  </AbsoluteFill>
);

// ─── Bausteine ────────────────────────────────────────────────────────────────────────────────────────────
const Karte: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{background: 'rgba(255,255,255,0.92)', borderRadius: 36, border: '1px solid rgba(15,23,42,0.07)', boxShadow: '0 24px 60px rgba(15,23,42,0.12)', fontFamily: FONT.body, ...style}}>{children}</div>
);
const Pille: React.FC<{x: number; y: number; text: string; farbe: string; k: number; rechts?: boolean; gross?: boolean}> = ({x, y, text, farbe, k, rechts, gross}) => (
  <div style={{position: 'absolute', top: y, left: rechts ? undefined : x, right: rechts ? 1080 - x : undefined, opacity: k, translate: `${(1 - k) * (rechts ? 20 : -20)}px 0`,
    padding: gross ? '12px 28px' : '8px 20px', borderRadius: 40, background: farbe, color: 'white', fontFamily: FONT.body, fontWeight: 800, fontSize: gross ? 38 : 30, boxShadow: '0 8px 20px rgba(15,23,42,0.12)', whiteSpace: 'nowrap'}}>{text}</div>
);
const Chip: React.FC<{x: number; y: number; text: string; gold?: boolean; scale?: number; opacity?: number}> = ({x, y, text, gold, scale = 1, opacity = 1}) => (
  <div style={{position: 'absolute', left: x - 85, top: y - 38, width: 170, height: 76, borderRadius: 38, background: gold ? `linear-gradient(180deg, #F6CF72, ${GOLD})` : '#FFFFFF', border: gold ? 'none' : '2px solid #E2E8F0', color: NACHT, fontFamily: FONT.body, fontWeight: 900,
    fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: gold ? `0 10px 24px rgba(15,23,42,0.18), 0 0 30px ${GOLD}55` : '0 10px 24px rgba(15,23,42,0.12)', scale: String(scale), opacity}}>{text}</div>
);
const SymHandy: React.FC = () => (
  <g>
    <rect x="-44" y="-70" width="88" height="140" rx="18" fill="#1E293B" />
    <rect x="-36" y="-58" width="72" height="112" rx="10" fill="url(#bildschirm)" />
    <rect x="-14" y="-66" width="28" height="6" rx="3" fill="#334155" />
    <text x="0" y="6" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="22" fill="#0F172A">250 €</text>
  </g>
);
const SymBank: React.FC<{c: string}> = ({c}) => (
  <g>
    <ellipse cx="0" cy="78" rx="96" ry="10" fill="rgba(15,23,42,0.12)" />
    <path d="M-92 -26 L0 -86 L92 -26 Z" fill={c} />
    <rect x="-84" y="-26" width="168" height="14" fill={c} opacity="0.85" />
    {[-60, -20, 20, 60].map((x) => <rect key={x} x={x - 11} y="-10" width="22" height="64" rx="4" fill={c} opacity="0.75" />)}
    <rect x="-96" y="54" width="192" height="20" rx="6" fill={c} />
    <circle cx="0" cy="-48" r="13" fill="white" opacity="0.9" />
  </g>
);
const SymUhr: React.FC<{c: string; w: number; r?: number}> = ({c, w, r = 40}) => (
  <g>
    <circle r={r} fill="white" stroke={c} strokeWidth={r / 5} />
    <rect x={-r / 5} y={-r * 1.4} width={r / 2.5} height={r * 0.3} rx="3" fill={c} />
    <path d={`M0 0 L0 ${-r * 0.85} A${r * 0.85} ${r * 0.85} 0 ${w % (2 * Math.PI) > Math.PI ? 1 : 0} 1 ${Math.sin(w) * r * 0.85} ${-Math.cos(w) * r * 0.85} Z`} fill={c} opacity="0.25" />
    <line x1="0" y1="0" x2={Math.sin(w) * r * 0.7} y2={-Math.cos(w) * r * 0.7} stroke={c} strokeWidth={r / 6.5} strokeLinecap="round" />
    <circle r={r / 8} fill={c} />
  </g>
);
const Defs: React.FC = () => (
  <defs>
    <filter id="leuchten"><feGaussianBlur stdDeviation="6" /></filter>
    <linearGradient id="bildschirm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E6FFFA" /><stop offset="1" stopColor="#FFFFFF" /></linearGradient>
  </defs>
);

// ─── Szene 1: Einstieg – zwei große Karten ────────────────────────────────────────────────────────────────
const Einstieg: React.FC<{s: number}> = ({s}) => {
  const k1 = rein(s, t(0) + 0.02, 0.55);
  const k2 = rein(s, t(1) - 0.05, 0.55);
  const blatt = s >= t(0, 'geschäftstag') ? 1 : 0; // Kalender blättert genau einen Geschäftstag weiter
  const uhr = lauf(s, t(1, 'zehn'), t(1, 'zehn') + 1.0, 0, 1);
  const fertig = uhr >= 1;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 60, right: 60, top: 220, translate: `${(1 - k1) * -900}px 0`}}>
        <Karte style={{padding: '34px 40px', display: 'flex', alignItems: 'center', gap: 34}}>
          <svg width="190" height="190" viewBox="0 0 190 190">
            <rect x="10" y="22" width="170" height="160" rx="22" fill="white" stroke="#E2E8F0" strokeWidth="4" />
            <rect x="10" y="22" width="170" height="48" rx="22" fill={ORANGE} />
            <rect x="10" y="50" width="170" height="20" fill={ORANGE} />
            <rect x="52" y="8" width="12" height="34" rx="6" fill={TEXT} /><rect x="126" y="8" width="12" height="34" rx="6" fill={TEXT} />
            <text x="95" y="150" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="78" fill={TEXT}>{blatt ? 'Di' : 'Mo'}</text>
          </svg>
          <div>
            <div style={{fontWeight: 800, fontSize: 32, letterSpacing: 3, color: GRAU}}>NORMAL</div>
            <div style={{fontFamily: FONT.title, fontSize: 150, lineHeight: 0.95, color: ORANGE}}>BIS 1 TAG</div>
          </div>
        </Karte>
      </div>
      {s >= t(1) - 0.05 && (
        <div style={{position: 'absolute', left: 60, right: 60, top: 560, translate: `${(1 - k2) * 900}px 0`}}>
          <Karte style={{padding: '34px 40px', display: 'flex', alignItems: 'center', gap: 34}}>
            <svg width="190" height="190" viewBox="-95 -95 190 190">
              <circle r="78" fill="white" stroke="#E2E8F0" strokeWidth="10" />
              <circle r="78" fill="none" stroke={GRUEN} strokeWidth="10" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - uhr} transform="rotate(-90)" />
              {fertig ? <path d="M-34 2 L-10 26 L36 -24" fill="none" stroke={GRUEN} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - rein(s, t(1, 'zehn') + 1.0, 0.3)} />
                : <text x="0" y="26" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="72" fill={TEXT}>{Math.max(0, Math.ceil(10 - uhr * 10))}</text>}
            </svg>
            <div>
              <div style={{fontWeight: 800, fontSize: 32, letterSpacing: 3, color: GRAU}}>ECHTZEIT</div>
              <div style={{fontFamily: FONT.title, fontSize: 150, lineHeight: 0.95, color: GRUEN}}>10 SEK.</div>
            </div>
          </Karte>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ─── Szene 2: Beleg EU (groß, lange stehen) ───────────────────────────────────────────────────────────────
const EU_MARKER = [{x: 0.566, y: 0.44, w: 0.41, h: 0.105}, {x: 0.026, y: 0.553, w: 0.948, h: 0.105}, {x: 0.026, y: 0.664, w: 0.948, h: 0.105}, {x: 0.026, y: 0.776, w: 0.155, h: 0.1}];
const Beleg: React.FC<{s: number; ab: number}> = ({s, ab}) => {
  const a = rein(s, ab, 0.6);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 60, top: 250, fontFamily: FONT.body, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: AKZENT, opacity: rein(s, ab + 0.2, 0.4)}}>DAS STEHT IM GESETZ</div>
      <div style={{position: 'absolute', left: 40, top: 320, width: 1000, perspective: 1400}}>
        <div style={{rotate: `x ${mix(48, 0, a)}deg`, transformOrigin: '50% 0%', translate: `0 ${(1 - a) * -120}px`, opacity: Math.min(1, a * 2)}}>
          <div style={{background: '#FBFBF8', borderRadius: 12, padding: '20px 20px 14px', boxShadow: `0 ${mix(60, 24, a)}px ${mix(100, 60, a)}px rgba(15,23,42,${mix(0.08, 0.2, a)})`, border: '1px solid rgba(15,23,42,0.08)'}}>
            <div style={{position: 'relative'}}>
              <Img src={img('beleg-eu.png')} style={{width: '100%', display: 'block'}} />
              {EU_MARKER.map((m, i) => {
                const k = interpolate(s, [ab + 0.5 + i * 0.25, ab + 0.5 + i * 0.25 + 0.35], [0, 1], {...klemm, easing: SANFT});
                return <div key={i} style={{position: 'absolute', left: `${m.x * 100}%`, top: `${m.y * 100}%`, height: `${m.h * 100}%`, width: `${m.w * 100 * k}%`,
                  background: 'rgba(255,207,64,0.62)', mixBlendMode: 'multiply', borderRadius: '3px 8px 4px 9px'}} />;
              })}
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, fontFamily: FONT.body, fontWeight: 700, fontSize: 26, color: '#4B5263'}}>
              <div style={{width: 6, height: 26, background: GOLD, borderRadius: 3}} />EU-Verordnung 2024/886, Art. 5b
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── Szene 3: Frage + Gruß – die beiden Karten kommen klein zurück, „BIS 1 TAG“ wird eingekreist ─────────
const Frage: React.FC<{s: number}> = ({s}) => {
  const ab = t(3) - 0.05;
  const k = rein(s, ab, 0.5);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 60, right: 60, top: 300, display: 'flex', gap: 30, translate: `0 ${(1 - k) * 80}px`, opacity: k}}>
        <Karte style={{flex: 1, padding: '30px 20px', textAlign: 'center'}}>
          <div style={{fontWeight: 800, fontSize: 28, letterSpacing: 3, color: GRAU}}>NORMAL</div>
          <div style={{fontFamily: FONT.title, fontSize: 110, color: ORANGE, lineHeight: 1, display: 'inline-block', marginTop: 8}}>
            <Circle color={ROT} strokeWidth={5} seed={4} progress={lauf(s, t(3) + 0.15, t(3) + 0.65, 0, 1)}>BIS 1 TAG</Circle>
          </div>
        </Karte>
        <Karte style={{flex: 1, padding: '30px 20px', textAlign: 'center'}}>
          <div style={{fontWeight: 800, fontSize: 28, letterSpacing: 3, color: GRAU}}>ECHTZEIT</div>
          <div style={{fontFamily: FONT.title, fontSize: 110, color: GRUEN, lineHeight: 1, marginTop: 8}}>10 SEK.</div>
        </Karte>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', fontFamily: FONT.title, fontSize: 380, color: TEXT, opacity: rein(s, t(3) + 0.2, 0.3) * 0.9,
        scale: String(mix(0.6, 1, rein(s, t(3) + 0.2, 0.5))), rotate: `${Math.sin(s * 3) * 3}deg`}}>?</div>
    </AbsoluteFill>
  );
};

// ─── Szene 4: Sammeln → Paket → Clearing → Wochenende ────────────────────────────────────────────────────
const Sammeln: React.FC<{s: number}> = ({s}) => {
  const a = t(4);
  const bank = t(4, 'bank');
  const nicht = t(4, 'nicht');
  const sammelt = t(4, 'sammelt');
  const paket = t(5, 'paketen');
  const bb = t(5, 'bundesbank');
  const mehrmals = t(5, 'mehrmals');
  const arbeitstage = t(5, 'bankarbeitstagen');
  const woche = t(6) - 0.15;
  const auf = (t0: number, d = 0.45) => rein(s, t0, d);
  // Paket wandert nach unten zur Verrechnung
  const paketY = lauf(s, paket, paket + 0.9, 0, 300);
  const muenzeY = s < sammelt - 0.3 ? lauf(s, bank, bank + 0.8, 440, 715) : lauf(s, sammelt - 0.3, sammelt + 0.2, 715, 1060);
  const andere = [{v: '19 €', x: 330, von: -1}, {v: '1.200 €', x: 750, von: 1}, {v: '75 €', x: 330, von: -1, y: 1150}, {v: '9,99 €', x: 750, von: 1, y: 1150}];
  const linie = auf(a + 0.15, 0.6);
  const ausblenden = raus(s, woche, 0.35);
  const punkte = s > a + 0.6 && s < nicht + 0.2 ? [0, 1, 2, 3].map((i) => 420 + (((s - a) * 260 + i * 85) % 340)) : [];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{scale: String(mix(1.08, 0.8, lauf(s, paket - 0.2, paket + 0.6, 0, 1))), transformOrigin: '50% 30%', opacity: 1 - ausblenden, translate: `0 ${ausblenden * -200}px`}}>
        <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
          <Defs />
          <g transform="translate(540 340)" opacity={auf(a, 0.4)}><SymHandy /></g>
          <line x1="540" y1="420" x2="540" y2="760" stroke={AKZENT} strokeWidth="4" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - linie} />
          {linie > 0 && linie < 1 && <circle cx="540" cy={420 + 340 * linie} r="10" fill={AKZENT} filter="url(#leuchten)" />}
          {punkte.map((y, i) => <circle key={i} cx="540" cy={y} r="5" fill={AKZENT} opacity={0.7} />)}
          <g transform="translate(540 860)" opacity={auf(a + 0.3, 0.4)}><SymBank c={GOLD_D} /></g>
          <g transform="translate(720 800)" opacity={auf(nicht, 0.35)}><SymUhr c={ROT} w={Math.max(0, s - nicht) * 6} /></g>
          <line x1="540" y1="1220" x2="540" y2={1220 + 260 * auf(paket, 0.6)} stroke={AKZENT} strokeWidth="4" strokeDasharray="10 12" />
          <g transform="translate(540 1600)" opacity={auf(bb - 0.3, 0.4)}><SymBank c={AKZENT} /></g>
        </svg>
        <Pille x={610} y={316} text="Du" farbe={TEXT} k={auf(a + 0.1, 0.4)} />
        <Pille x={430} y={840} text="Deine Bank" farbe={GOLD_D} k={auf(a + 0.4, 0.4)} rechts />
        <Pille x={785} y={776} text="wartet" farbe={ROT} k={auf(nicht + 0.1, 0.4)} />
        <Pille x={420} y={1580} text="Verrechnung" farbe={AKZENT} k={auf(bb - 0.3, 0.4)} rechts />
        <Pille x={660} y={1580} text="z. B. Bundesbank" farbe={TEXT} k={auf(bb, 0.4)} />
        <Pille x={660} y={1670} text="mehrmals täglich" farbe={GRAU} k={auf(mehrmals, 0.4)} />
        <Pille x={420} y={1670} text="nur Mo–Fr" farbe={ROT} k={auf(arbeitstage, 0.4)} rechts />
        {/* Paket mit allen Aufträgen */}
        <div style={{position: 'absolute', left: 220, top: 1000, width: 640, height: 210, borderRadius: 22, border: `4px dashed ${GOLD_D}`, background: 'rgba(255,255,255,0.75)',
          opacity: auf(sammelt - 0.5, 0.4), translate: `0 ${paketY}px`, scale: String(1 - paketY / 1500)}}>
          {s >= paket - 0.1 && <div style={{position: 'absolute', top: -24, left: 24, padding: '2px 14px', borderRadius: 10, background: GOLD_D, color: 'white', fontFamily: FONT.body, fontWeight: 800, fontSize: 26, opacity: auf(paket - 0.1, 0.3)}}>Paket</div>}
        </div>
        {s >= bank && <Chip x={540} y={muenzeY + paketY * (s > sammelt ? 1 : 0)} text="250 €" gold />}
        {andere.map((o, i) => {
          const t0 = sammelt - 0.35 + i * 0.12;
          if (s < t0) return null;
          const k = rein(s, t0, 0.5);
          return <Chip key={i} x={interpolate(k, [0, 1], [o.von < 0 ? -150 : 1230, o.x])} y={(o.y ?? 1060) + paketY} text={o.v} scale={0.85} />;
        })}
      </AbsoluteFill>
      {s >= woche && <Woche s={s} ab={woche} />}
    </AbsoluteFill>
  );
};

// Wochenleiste: Freitagabend → Sa/So geschlossen → Montag Geld da
const Woche: React.FC<{s: number; ab: number}> = ({s, ab}) => {
  const tage = ['Fr', 'Sa', 'So', 'Mo'];
  const fr = t(6, 'freitagabend');
  const mo = t(6, 'montag');
  const muenzeX = lauf(s, fr + 0.4, mo, 0, 3);
  return (
    <AbsoluteFill style={{opacity: rein(s, ab, 0.4)}}>
      <div style={{position: 'absolute', left: 60, top: 330, fontFamily: FONT.body, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: AKZENT}}>NORMALE ÜBERWEISUNG</div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 400, display: 'flex', gap: 18}}>
        {tage.map((d, i) => {
          const zu = i === 1 || i === 2;
          const da = i === 3 && s >= mo;
          const k = rein(s, ab + i * 0.1, 0.45);
          return (
            <Karte key={d} style={{flex: 1, height: 360, padding: '24px 0', textAlign: 'center', opacity: k, translate: `0 ${(1 - k) * 40}px`, background: zu ? '#E9EDF2' : da ? '#ECFDF5' : 'rgba(255,255,255,0.92)', border: da ? `3px solid ${GRUEN}` : undefined}}>
              <div style={{fontWeight: 900, fontSize: 64, color: zu ? '#94A3B8' : TEXT}}>{d}</div>
              <div style={{fontWeight: 700, fontSize: 26, color: zu ? '#94A3B8' : GRAU, marginTop: 10}}>{i === 0 ? 'abends' : zu ? 'geschlossen' : da ? 'Geld da' : ''}</div>
              {zu && <svg width="70" height="80" viewBox="0 0 70 80" style={{marginTop: 30, opacity: rein(s, fr + 0.3 + i * 0.25, 0.3)}}><rect x="8" y="34" width="54" height="40" rx="8" fill="#94A3B8" /><path d="M20 34 V24 a15 15 0 0 1 30 0 V34" fill="none" stroke="#94A3B8" strokeWidth="8" /></svg>}
              {da && <svg width="90" height="90" viewBox="-45 -45 90 90" style={{marginTop: 24}}><circle r="38" fill={GRUEN} /><path d="M-18 2 L-4 16 L20 -12" fill="none" stroke="white" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </Karte>
          );
        })}
      </div>
      <Chip x={60 + 112 + muenzeX * 248} y={860} text="250 €" gold />
      <div style={{position: 'absolute', left: 60 + 112, width: 3 * 248 * (muenzeX / 3), top: 858, height: 4, background: `linear-gradient(90deg, ${GOLD}, ${GOLD}00)`}} />
    </AbsoluteFill>
  );
};

// ─── Szene 5: Echtzeit-Weg ────────────────────────────────────────────────────────────────────────────────
const EchtzeitWeg: React.FC<{s: number}> = ({s}) => {
  const a = t(7);
  const einzeln = t(8, 'einzeln');
  const ezb = t(8, 'europäischen');
  const uhr = t(8, 'rund');
  const sonntag = t(8, 'sonntags');
  const auf = (t0: number, d = 0.45) => rein(s, t0, d);
  const fahrt = lauf(s, einzeln - 0.1, einzeln + 1.0, 0, 1);
  const muenzeY = fahrt < 0.5 ? mix(440, 900, fahrt * 2) : mix(900, 1300, (fahrt - 0.5) * 2);
  const linie = auf(a + 0.1, 0.6);
  return (
    <AbsoluteFill>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
        <Defs />
        <g transform="translate(540 340)" opacity={auf(a, 0.4)}><SymHandy /></g>
        <line x1="540" y1="420" x2="540" y2="1220" stroke={GRUEN} strokeWidth="6" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - linie} />
        {/* EZB-System als Knoten */}
        <g transform="translate(540 880)" opacity={auf(ezb - 0.2, 0.4)}>
          <circle r="86" fill="white" stroke={GRUEN} strokeWidth="8" />
          <text x="0" y="-6" textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="44" fill={TEXT}>TIPS</text>
          <text x="0" y="32" textAnchor="middle" fontFamily="Inter" fontWeight="700" fontSize="24" fill={GRAU}>Eurosystem</text>
        </g>
        <g transform="translate(540 1310)" opacity={auf(a + 0.2, 0.4)}><SymBank c={GRUEN} /></g>
        <g transform="translate(800 560)" opacity={auf(einzeln, 0.35)}><SymUhr c={GRUEN} w={fahrt * Math.PI * 2} r={46} /></g>
      </svg>
      <Pille x={610} y={316} text="Du" farbe={TEXT} k={auf(a + 0.1, 0.4)} />
      <Pille x={420} y={1290} text="Bank von Lisa" farbe={GRUEN} k={auf(a + 0.3, 0.4)} rechts />
      <Pille x={440} y={760} text="Europäische Zentralbank" farbe={TEXT} k={auf(ezb, 0.4)} rechts />
      <Pille x={860} y={530} text="< 10 s" farbe={GRUEN} k={auf(einzeln + 0.2, 0.4)} />
      <Pille x={70} y={560} text="24/7" farbe={AKZENT} k={auf(uhr, 0.4)} gross />
      <Pille x={70} y={660} text="auch sonntags" farbe={AKZENT} k={auf(sonntag, 0.4)} gross />
      {s >= einzeln - 0.1 && <Chip x={540} y={muenzeY} text="250 €" gold />}
      {fahrt >= 1 && <div style={{position: 'absolute', left: 640, top: 1240, opacity: rein(s, einzeln + 1.0, 0.3)}}><svg width="80" height="80" viewBox="-40 -40 80 80"><circle r="34" fill={GRUEN} /><path d="M-15 1 L-3 13 L17 -10" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></svg></div>}
    </AbsoluteFill>
  );
};

// ─── Szene 6: Der Haken (Wortspiel) ───────────────────────────────────────────────────────────────────────
const Haken: React.FC<{s: number}> = ({s}) => {
  const ab = t(9, 'haken') - 0.35;
  const fall = lauf(s, ab, ab + 0.5, -700, 0);
  const schwing = Math.sin((s - ab) * 5) * 10 * Math.exp(-Math.max(0, s - ab - 0.5) * 1.5);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', fontFamily: FONT.title, fontSize: 150, color: TEXT, opacity: rein(s, t(9), 0.3)}}>KLINGT PERFEKT?</div>
      {s >= ab && (
        <div style={{position: 'absolute', left: 540 - 120, top: 0, width: 240, height: 1300, transformOrigin: '50% 0%', rotate: `${schwing}deg`, translate: `0 ${fall}px`}}>
          <svg width="240" height="1300" viewBox="0 0 240 1300">
            <line x1="120" y1="0" x2="120" y2="900" stroke={GRAU} strokeWidth="4" />
            <path d="M120 900 L120 1080 A70 70 0 1 1 50 1010 L50 990" fill="none" stroke={TEXT} strokeWidth="22" strokeLinecap="round" />
            <path d="M50 990 L30 1030 M50 990 L72 1022" stroke={TEXT} strokeWidth="18" strokeLinecap="round" />
            <circle cx="120" cy="900" r="16" fill="none" stroke={TEXT} strokeWidth="8" />
          </svg>
        </div>
      )}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1180, textAlign: 'center', opacity: rein(s, t(9, 'haken') + 0.1, 0.3)}}>
        <span style={{fontFamily: FONT.title, fontSize: 120, color: ROT}}>DER HAKEN</span>
      </div>
    </AbsoluteFill>
  );
};

// ─── Szene 7: Weg ist weg ─────────────────────────────────────────────────────────────────────────────────
const WegIstWeg: React.FC<{s: number}> = ({s}) => {
  const ab = t(10);
  const weg = t(10, 'weg');
  const zurueck = t(10, 'zurück');
  const betrug = t(10, 'betrüger');
  const flug = lauf(s, weg - 0.1, weg + 0.5, 0, 1);
  return (
    <AbsoluteFill>
      <Chip x={mix(540, 1400, flug)} y={mix(600, 380, flug)} text="250 €" gold scale={1.6} />
      {flug > 0 && flug < 1 && <div style={{position: 'absolute', left: 300, top: 590, width: 700 * flug, height: 6, background: `linear-gradient(90deg, ${GOLD}00, ${GOLD})`}} />}
      <div style={{position: 'absolute', left: 0, right: 0, top: 820, display: 'flex', justifyContent: 'center', opacity: rein(s, zurueck - 0.3, 0.4)}}>
        <Karte style={{padding: '26px 56px', display: 'flex', alignItems: 'center', gap: 20}}>
          <svg width="64" height="64" viewBox="0 0 64 64"><path d="M22 16 L8 30 L22 44" fill="none" stroke={TEXT} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /><path d="M8 30 H40 a16 16 0 0 1 0 32 H30" fill="none" stroke={TEXT} strokeWidth="7" strokeLinecap="round" /></svg>
          <span style={{fontWeight: 900, fontSize: 64, color: TEXT}}>
            <CrossedOff color={ROT} strokeWidth={6} seed={2} progress={lauf(s, zurueck, zurueck + 0.5, 0, 1)}>Zurückholen</CrossedOff>
          </span>
        </Karte>
      </div>
      <Pille x={250} y={1080} text="⚠ Darauf setzen Betrüger" farbe={ROT} k={rein(s, betrug - 0.2, 0.4)} gross />
      <div style={{position: 'absolute', left: 0, right: 0, top: 240, textAlign: 'center', fontFamily: FONT.title, fontSize: 110, color: TEXT, opacity: rein(s, ab, 0.3)}}>IN 10 SEK. WEG</div>
    </AbsoluteFill>
  );
};

// ─── Szene 8: Empfängerüberprüfung im Handy ───────────────────────────────────────────────────────────────
const Pruefung: React.FC<{s: number}> = ({s}) => {
  const ab = t(11) - 0.1;
  const a = rein(s, ab, 0.7);
  const warn = t(12, 'warnung');
  const weg = t(12, 'wegklicken');
  const name = t(11, 'name');
  const schweben = Math.sin(s * 1.3) * 2;
  return (
    <AbsoluteFill>
      <Pille x={150} y={230} text="Pflicht seit 9. Oktober 2025" farbe={AKZENT} k={rein(s, t(11, 'oktober'), 0.4)} gross />
      <div style={{position: 'absolute', left: 290, top: 330, width: 500, height: 1000, perspective: 1600, translate: `0 ${(1 - a) * 1200}px`}}>
        <div style={{position: 'absolute', inset: 0, rotate: `y ${mix(-30, -6, a) + schweben}deg`, transformStyle: 'preserve-3d'}}>
          <div style={{position: 'absolute', inset: 0, rotate: `x ${mix(18, 4, a)}deg`, borderRadius: 70, background: 'linear-gradient(135deg, #2A3045, #0E111C 60%)', boxShadow: '0 40px 70px rgba(15,23,42,0.28)', padding: 16}}>
            <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 56, overflow: 'hidden', background: '#F6F7FA', fontFamily: FONT.body, color: '#121826', padding: '80px 34px 0', boxSizing: 'border-box'}}>
              <div style={{position: 'absolute', top: 16, left: '50%', marginLeft: -66, width: 132, height: 34, borderRadius: 20, background: '#111522'}} />
              <div style={{fontSize: 26, fontWeight: 700, color: '#6B7385'}}>Überweisung</div>
              <div style={{marginTop: 22, fontSize: 22, color: '#6B7385', fontWeight: 600}}>Empfänger</div>
              <div style={{fontSize: 36, fontWeight: 800, display: 'inline-block'}}>
                <Circle color={ROT} strokeWidth={4} seed={6} progress={lauf(s, name, name + 0.4, 0, 1)}>Lisa Müller</Circle>
              </div>
              <div style={{marginTop: 18, fontSize: 22, color: '#6B7385', fontWeight: 600}}>IBAN</div>
              <div style={{fontSize: 28, fontWeight: 700, letterSpacing: 1}}>DE12 3456 7890 …</div>
              <div style={{marginTop: 30, padding: '18px 20px', borderRadius: 18, background: '#FEF2F2', border: `2px solid ${ROT}`, opacity: rein(s, warn - 0.3, 0.3), translate: `0 ${(1 - rein(s, warn - 0.3, 0.4)) * 20}px`}}>
                <div style={{fontSize: 30, fontWeight: 900, color: ROT}}>⚠ Name passt nicht</div>
                <div style={{fontSize: 24, fontWeight: 600, color: '#7F1D1D', marginTop: 6}}>Der Name gehört nicht zu dieser IBAN.</div>
              </div>
              <div style={{marginTop: 34, opacity: rein(s, warn, 0.3)}}>
                <div style={{padding: '20px 0', borderRadius: 18, background: TEXT, color: 'white', textAlign: 'center', fontSize: 30, fontWeight: 800}}>Abbrechen</div>
                <div style={{marginTop: 14, padding: '18px 0', textAlign: 'center', fontSize: 28, fontWeight: 700, color: '#6B7385'}}>
                  <CrossedOff color={ROT} strokeWidth={5} seed={8} progress={lauf(s, weg - 0.1, weg + 0.4, 0, 1)}>Trotzdem senden</CrossedOff>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── Szene 9: Schluss – Rückgriff auf den Anfang ──────────────────────────────────────────────────────────
const Schluss: React.FC<{s: number}> = ({s}) => {
  const ab = t(13) - 0.1;
  const k = rein(s, ab, 0.5);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 60, right: 60, top: 330, display: 'flex', gap: 30, opacity: k, translate: `0 ${(1 - k) * 60}px`}}>
        <Karte style={{flex: 1, padding: '30px 20px', textAlign: 'center'}}>
          <div style={{fontWeight: 800, fontSize: 28, letterSpacing: 3, color: GRAU}}>NORMAL</div>
          <div style={{fontFamily: FONT.title, fontSize: 110, color: ORANGE, lineHeight: 1, marginTop: 8}}>BIS 1 TAG</div>
        </Karte>
        <Karte style={{flex: 1, padding: '30px 20px', textAlign: 'center', border: `3px solid ${GRUEN}`}}>
          <div style={{fontWeight: 800, fontSize: 28, letterSpacing: 3, color: GRAU}}>ECHTZEIT</div>
          <div style={{fontFamily: FONT.title, fontSize: 110, color: GRUEN, lineHeight: 1, marginTop: 8}}>10 SEK.</div>
        </Karte>
      </div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 660, textAlign: 'center', fontFamily: FONT.body, fontWeight: 800, fontSize: 60, color: TEXT, lineHeight: 1.2, opacity: rein(s, t(13, 'luxus') - 0.2, 0.4)}}>
        Kein <span style={{display: 'inline-block'}}><CrossedOff color={ROT} strokeWidth={5} seed={11} progress={lauf(s, t(13, 'luxus'), t(13, 'luxus') + 0.4, 0, 1)}>Luxus</CrossedOff></span>,<br />
        nur ein <span style={{color: GRUEN, display: 'inline-block'}}><Underline color={GRUEN} strokeWidth={6} seed={12} progress={lauf(s, t(13, 'schnellerer'), t(13, 'schnellerer') + 0.5, 0, 1)}>schnellerer Weg</Underline></span>.
      </div>
    </AbsoluteFill>
  );
};

// ─── Untertitel ───────────────────────────────────────────────────────────────────────────────────────────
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
const BETONT = /\d|echtzeit|geschäftstag|sekunden|sammelt|finanzneo|teurer|bundesbank|montag|sonntags|haken|betrüger|warnung|iban/i;
const Untertitel: React.FC<{s: number; top: number}> = ({s, top}) => {
  const g = [...GRUPPEN].reverse().find((x) => s >= x[0].s - 0.02);
  if (!g || s > g[g.length - 1].e + 0.3) return null;
  return (
    <div style={{position: 'absolute', top, left: 60, right: 60, textAlign: 'center', fontFamily: FONT.body, fontWeight: 800, fontSize: 62, lineHeight: 1.15, color: TEXT,
      textShadow: '0 0 18px rgba(255,255,255,0.95), 0 0 6px rgba(255,255,255,0.9)', letterSpacing: -0.5}}>
      {g.filter((w) => s >= w.s - 0.02).map((w, i) => (
        <span key={i} style={{display: 'inline-block', margin: '0 9px', color: BETONT.test(w.w) ? AKZENT : TEXT, opacity: rein(s, w.s - 0.02, 0.12), translate: `0 ${(1 - rein(s, w.s - 0.02, 0.18)) * 8}px`}}>{w.w.replace(/[,]/g, '')}</span>
      ))}
    </div>
  );
};

// ─── Szenenplan + Übergänge ───────────────────────────────────────────────────────────────────────────────
type Szene = {ab: number; Comp: React.FC<{s: number}>; ueber?: 'wisch' | 'blende'; untertitelUnten?: boolean};
const SZENEN: Szene[] = [
  {ab: 0, Comp: Einstieg},
  {ab: t(1, 'teurer') - 0.15, Comp: ({s}) => <Beleg s={s} ab={t(1, 'teurer') - 0.1} />, ueber: 'blende'},
  {ab: t(3) - 0.1, Comp: Frage, ueber: 'blende'},
  {ab: t(4) - 0.15, Comp: Sammeln, ueber: 'wisch', untertitelUnten: true},
  {ab: t(7) - 0.15, Comp: EchtzeitWeg, ueber: 'wisch'},
  {ab: t(9) - 0.1, Comp: Haken, ueber: 'wisch'},
  {ab: t(10) - 0.1, Comp: WegIstWeg, ueber: 'blende'},
  {ab: t(11) - 0.15, Comp: Pruefung, ueber: 'wisch'},
  {ab: t(13) - 0.15, Comp: Schluss, ueber: 'blende'},
];
const UE = 0.35; // Übergangsdauer

const szeneBei = (s: number) => { let i = 0; SZENEN.forEach((x, k) => { if (s >= x.ab) i = k; }); return i; };
const Szenen: React.FC = () => {
  const s = useCurrentFrame() / FPS;
  const i = szeneBei(s);
  const akt = SZENEN[i];
  const vor = i > 0 ? SZENEN[i - 1] : null;
  const p = vor ? lauf(s, akt.ab, akt.ab + UE, 0, 1) : 1;
  const wisch = akt.ueber === 'wisch';
  return (
    <AbsoluteFill>
      {vor && p < 1 && (
        <AbsoluteFill style={{translate: wisch ? `${-p * 1080}px 0` : undefined, opacity: wisch ? 1 : 1 - p}}><vor.Comp s={s} /></AbsoluteFill>
      )}
      <AbsoluteFill style={{translate: wisch ? `${(1 - p) * 1080}px 0` : `0 ${(1 - p) * 40}px`, opacity: wisch ? 1 : p}}>
        {/* langsame Kamerafahrt je Szene: Bild steht nie ganz still */}
        <AbsoluteFill style={{scale: String(1 + (s - akt.ab) * 0.012), translate: `${Math.sin((s - akt.ab) * 0.6) * 6}px 0`, transformOrigin: '50% 40%'}}><akt.Comp s={s} /></AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const ShortEchtzeit: React.FC = () => {
  const frame = useCurrentFrame();
  const s = frame / FPS;
  const g = [
    {t: t(0), n: 'whoosh', v: 0.3}, {t: t(1) - 0.05, n: 'whoosh', v: 0.3}, {t: t(1, 'zehn') + 1.0, n: 'ding', v: 0.4},
    {t: t(1, 'teurer') - 0.1, n: 'pop', v: 0.3}, {t: t(3) + 0.15, n: 'schnipp', v: 0.35}, {t: t(3, 'finanzneo') - 0.1, n: 'tick', v: 0.7},
    {t: t(4) - 0.15, n: 'whoosh', v: 0.4}, {t: t(4, 'nicht'), n: 'tick', v: 0.6}, {t: t(5, 'paketen'), n: 'whoosh', v: 0.25},
    {t: t(6) - 0.15, n: 'whoosh', v: 0.3}, {t: t(6, 'montag'), n: 'ding', v: 0.35},
    {t: t(7) - 0.15, n: 'whoosh', v: 0.4}, {t: t(8, 'einzeln') + 0.9, n: 'ding', v: 0.4},
    {t: t(9) - 0.1, n: 'whoosh', v: 0.35}, {t: t(9, 'haken') - 0.35, n: 'whoosh', v: 0.3}, {t: t(9, 'haken') + 0.1, n: 'stempel', v: 0.45},
    {t: t(10, 'weg') - 0.1, n: 'whoosh', v: 0.45}, {t: t(10, 'zurück'), n: 'schnipp', v: 0.4}, {t: t(10, 'betrüger') - 0.2, n: 'minus', v: 0.3},
    {t: t(11) - 0.15, n: 'whoosh', v: 0.35}, {t: t(12, 'warnung') - 0.3, n: 'minus', v: 0.35}, {t: t(12, 'wegklicken') - 0.1, n: 'schnipp', v: 0.4},
    {t: t(13) - 0.15, n: 'whoosh', v: 0.3}, {t: t(13, 'nächsten'), n: 'ding', v: 0.35},
  ];
  return (
    <AbsoluteFill style={{background: HELL, overflow: 'hidden'}}>
      <Hintergrund s={s} />
      <CameraMotionBlur shutterAngle={200} samples={6}><Szenen /></CameraMotionBlur>
      <Leiste s={s} />
      <Korn frame={frame} />
      <Untertitel s={s} top={SZENEN[szeneBei(s)].untertitelUnten ? 1560 : 1420} />
      <Audio src={img('voiceover.wav')} />
      <Audio src={snd('musik')} volume={0.06} />
      {g.map((x, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(x.t * FPS))} durationInFrames={30}><Audio src={snd(x.n)} volume={x.v} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};

// ─── Cover (Standbild) ────────────────────────────────────────────────────────────────────────────────────
export const CoverEchtzeit: React.FC = () => (
  <AbsoluteFill style={{background: HELL}}>
    <Hintergrund s={0} />
    <div style={{position: 'absolute', left: 60, right: 60, top: 230, fontFamily: FONT.body, fontWeight: 900, fontSize: 104, lineHeight: 1.0, color: TEXT, letterSpacing: -2}}>
      Warum wartet deine Überweisung <span style={{color: ORANGE, whiteSpace: 'nowrap'}}>1 Tag?</span>
    </div>
    <div style={{position: 'absolute', left: 60, right: 60, top: 720, display: 'flex', gap: 30}}>
      <Karte style={{flex: 1, padding: '40px 20px', textAlign: 'center'}}>
        <div style={{fontWeight: 800, fontSize: 32, letterSpacing: 3, color: GRAU}}>NORMAL</div>
        <div style={{fontFamily: FONT.title, fontSize: 140, color: ORANGE, lineHeight: 1, marginTop: 10}}>1 TAG</div>
      </Karte>
      <Karte style={{flex: 1, padding: '40px 20px', textAlign: 'center', border: `4px solid ${GRUEN}`}}>
        <div style={{fontWeight: 800, fontSize: 32, letterSpacing: 3, color: GRAU}}>ECHTZEIT</div>
        <div style={{fontFamily: FONT.title, fontSize: 140, color: GRUEN, lineHeight: 1, marginTop: 10}}>10 SEK.</div>
      </Karte>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1060, textAlign: 'center', fontFamily: FONT.title, fontSize: 300, color: TEXT, opacity: 0.9}}>?</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1460, display: 'flex', justifyContent: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '12px 26px 12px 14px', borderRadius: 40, background: 'white', boxShadow: '0 8px 30px rgba(15,23,42,0.1)', fontFamily: FONT.body}}>
        <div style={{width: 52, height: 52, borderRadius: 16, background: AKZENT, color: 'white', fontWeight: 900, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>FN</div>
        <div style={{fontWeight: 800, fontSize: 36, color: TEXT}}>finanz<span style={{color: AKZENT}}>neo</span></div>
      </div>
    </div>
  </AbsoluteFill>
);
