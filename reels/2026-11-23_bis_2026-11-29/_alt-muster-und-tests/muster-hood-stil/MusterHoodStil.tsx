import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, Solid, staticFile, useCurrentFrame} from 'remotion';
import {fractalNoise} from '@remotion/effects/fractal-noise';
import {CameraMotionBlur} from '@remotion/motion-blur';
import {Circle, Underline} from '@remotion/rough-notation';
import {FONT} from '../../../../src/brand/fonts';
import Z from './timing.json';

// MUSTER v6 (23.11.2026): HELL (finanz.lehre/Finanzbär-YouTube-Prinzip): heller Grund, Sendungsleiste, Glas-Karten.
// davor v5: Bildwelt nach Finanzbär-Prinzip (fast schwarz, Mint-Leuchten, Titel oben links, Logo-Pille), kein Foto.
// davor v4 – ohne Avatar, Remotion voll ausgenutzt:
// echte Objektiv-Unschärfe mit Bokeh (lensBlur) + Schärfeziehen beim Senderlogo, Handy in 3D-Perspektive mit
// Lichtreflex, Bewegungsunschärfe (CameraMotionBlur), handgezeichnete Kreise/Unterstreichungen (rough-notation),
// rollende Countdown-Ziffern, Belege fallen wie Papier, Filmkorn (fractalNoise), Lichtpunkte im Schaubild.
// Render nur mit --gl=angle (WebGL). Fakten: ./quellen.md

export const FPS = 30;
const P = 'reels/muster-hood/';
const img = (n: string) => staticFile(`${P}${n}`);
const snd = (n: string) => staticFile(`kanal/klang/${n}.wav`);

const NACHT = '#0A1330';
const GOLD = '#E8B54A';
const LINIE = '#7FD6C8';
const ROT = '#E5484D';
const WEISS = '#F4F6FB';
const ORANGE = '#D97706';
const GRUEN = '#059669';
const MINT = '#2DD4BF';
const SCHWARZ = '#07090C';
const TEXT = '#0F172A';
const AKZENT = '#0D9488';
const GOLD_D = '#B7791F';
const HELL = '#F3F5F8';

type Wort = {w: string; s: number; e: number; zeile: number};
const WORTE = Z.worte as Wort[];
const ZEILEN = Z.zeilen as {s: number; e: number}[];
export const MUSTER_HOOD_FRAMES = Math.ceil((Z.ende + 0.9) * FPS);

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

// ─── Grundfläche: fast schwarz, sanftes Mint-Leuchten von unten (Prinzip Finanzbär, eigene Farbe) ─────────
const Hintergrund: React.FC<{s: number}> = ({s}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, #FBFCFD 0%, ${HELL} 100%)`}}>
    <AbsoluteFill style={{background: `radial-gradient(circle at ${78 + Math.sin(s * 0.5) * 3}% 18%, rgba(45,212,191,0.16), rgba(45,212,191,0) 40%), radial-gradient(circle at ${18 - Math.sin(s * 0.4) * 3}% 82%, rgba(96,165,250,0.12), rgba(96,165,250,0) 42%)`}} />
    <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity: 0.5}}>
      <defs><pattern id="punkte" width="36" height="36" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#CBD5E1" /></pattern></defs>
      <rect width="1080" height="1920" fill="url(#punkte)" />
    </svg>
  </AbsoluteFill>
);

// Sendungsleiste oben (Glas)
const Leiste: React.FC<{s: number}> = ({s}) => (
  <div style={{position: 'absolute', left: 50, right: 50, top: 70, height: 84, borderRadius: 22, background: 'rgba(255,255,255,0.78)', border: '1px solid rgba(15,23,42,0.06)',
    boxShadow: '0 8px 30px rgba(15,23,42,0.08)', display: 'flex', alignItems: 'center', padding: '0 24px', fontFamily: FONT.body, opacity: rein(s, 0, 0.4), translate: `0 ${(1 - rein(s, 0, 0.5)) * -30}px`}}>
    <div style={{width: 48, height: 48, borderRadius: 14, background: AKZENT, color: 'white', fontWeight: 900, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>FN</div>
    <div style={{marginLeft: 14, fontWeight: 800, fontSize: 32, color: TEXT}}>finanz<span style={{color: AKZENT}}>neo</span></div>
    <div style={{flex: 1}} />
    <div style={{fontWeight: 900, fontSize: 26, letterSpacing: 3, color: TEXT}}>GELD ERKLÄRT</div>
    <div style={{marginLeft: 14, fontWeight: 600, fontSize: 26, color: '#64748B'}}>23.11.2026</div>
  </div>
);

// Fester Titel oben links (wie eine Sendung), verschwindet beim Senderlogo
const Kopf: React.FC<{s: number}> = ({s}) => {
  const k = rein(s, 0, 0.5) * (1 - raus(s, t(4) - 0.3, 0.25));
  if (k <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 64, top: 200, width: 950, fontFamily: FONT.body, opacity: k, translate: `0 ${(1 - rein(s, 0, 0.5)) * 20}px`}}>
      <div style={{fontWeight: 800, fontSize: 64, lineHeight: 1.08, color: TEXT, letterSpacing: -1}}>Überweisung:<br />1 Tag oder 10 Sekunden?</div>
      <div style={{marginTop: 14, fontWeight: 800, fontSize: 26, letterSpacing: 4, color: AKZENT}}>GLEICHES GELD · GLEICHER PREIS</div>
    </div>
  );
};

// Logo-Pille unten (Wiedererkennung)
const LogoPille: React.FC<{s: number}> = ({s}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 1650, display: 'flex', justifyContent: 'center', opacity: rein(s, 0.2, 0.5) * 0.9}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '10px 22px 10px 12px', borderRadius: 40, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', fontFamily: FONT.body}}>
      <div style={{width: 40, height: 40, borderRadius: 20, background: MINT, color: SCHWARZ, fontWeight: 900, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>FN</div>
      <div style={{fontWeight: 800, fontSize: 28, color: WEISS}}>finanz<span style={{color: MINT}}>neo</span></div>
    </div>
  </div>
);

// Filmkorn über allem (sehr dezent, bewegt sich)
const Korn: React.FC<{frame: number}> = ({frame}) => (
  <AbsoluteFill style={{mixBlendMode: 'overlay', opacity: 0.05, pointerEvents: 'none'}}>
    <Solid width={1080} height={1920} color="#808080" effects={[fractalNoise({scale: 2.2, complexity: 3, contrast: 1.6, evolution: frame * 0.9, seed: 7})]} />
  </AbsoluteFill>
);

// ─── Handy in 3D (eigener Nachbau, keine echte Bank) ──────────────────────────────────────────────────────
const Handy: React.FC<{s: number; x: number; y: number; sc: number; wisch: number; rotY: number; rotX: number; kreis?: boolean}> = ({s, x, y, sc, wisch, rotY, rotX, kreis}) => {
  const glanz = ((s * 0.35) % 1.6) - 0.3; // Lichtreflex wandert über den Bildschirm
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 440, height: 900, scale: String(sc), transformOrigin: '50% 50%', perspective: 1600}}>
      <div style={{position: 'absolute', inset: 0, rotate: `y ${rotY}deg`, transformStyle: 'preserve-3d'}}>
        <div style={{position: 'absolute', inset: 0, rotate: `x ${rotX}deg`, borderRadius: 64, background: 'linear-gradient(135deg, #2A3045, #0E111C 60%)', boxShadow: `${-rotY * 2}px 40px 70px rgba(15,23,42,0.28)`, padding: 14}}>
          <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 52, overflow: 'hidden', background: '#F6F7FA', fontFamily: FONT.body, color: '#121826'}}>
            <div style={{position: 'absolute', top: 14, left: '50%', marginLeft: -60, width: 120, height: 32, borderRadius: 20, background: '#111522', zIndex: 3}} />
            <div style={{position: 'absolute', top: 0, bottom: 0, left: 0, display: 'flex', width: 824, translate: `${-wisch * 412}px 0`}}>
              <Bildschirm s={s} art="normal" />
              <Bildschirm s={s} art="echtzeit" kreis={kreis} />
            </div>
            <div style={{position: 'absolute', inset: 0, background: `linear-gradient(115deg, transparent ${glanz * 100 - 12}%, rgba(255,255,255,0.35) ${glanz * 100}%, transparent ${glanz * 100 + 12}%)`, pointerEvents: 'none'}} />
          </div>
        </div>
      </div>
    </div>
  );
};

// Rollende Ziffern 10 … 0
const Rolle: React.FC<{wert: number}> = ({wert}) => (
  <span style={{display: 'inline-block', height: 40, overflow: 'hidden', verticalAlign: 'bottom'}}>
    <span style={{display: 'flex', flexDirection: 'column', translate: `0 ${-(10 - wert) * 40}px`}}>
      {Array.from({length: 11}, (_, i) => <span key={i} style={{height: 40, lineHeight: '40px', textAlign: 'right', minWidth: 40}}>{10 - i}</span>)}
    </span>
  </span>
);

const Bildschirm: React.FC<{s: number; art: 'normal' | 'echtzeit'; kreis?: boolean}> = ({s, art, kreis}) => {
  const normal = art === 'normal';
  const fortschritt = normal ? interpolate(s, [t(0, 'darf'), t(1)], [0.05, 0.22], klemm) : interpolate(s, [t(1, 'zehn'), t(1, 'zehn') + 1.0], [0, 1], {...klemm, easing: SANFT});
  const fertig = !normal && fortschritt >= 1;
  return (
    <div style={{width: 412, height: '100%', padding: '70px 30px 0', boxSizing: 'border-box', position: 'relative'}}>
      <div style={{fontSize: 22, fontWeight: 700, color: '#6B7385'}}>{normal ? 'Überweisung' : 'Echtzeitüberweisung'}</div>
      <div style={{fontSize: 30, fontWeight: 800, marginTop: 4}}>an Lisa M.</div>
      <div style={{fontSize: 74, fontWeight: 900, marginTop: 26, letterSpacing: -2}}>250,00 €</div>
      <div style={{marginTop: 30, height: 1, background: '#E2E5EC'}} />
      <div style={{marginTop: 26, fontSize: 22, color: '#6B7385', fontWeight: 600}}>{normal ? 'Ankunft' : 'Status'}</div>
      <div style={{fontSize: 30, fontWeight: 800, marginTop: 6, height: 40, color: normal ? '#B45309' : fertig ? '#047857' : '#121826'}}>
        {normal ? 'nächster Geschäftstag' : fertig ? 'Angekommen' : <>noch <Rolle wert={10 - fortschritt * 10} /> s</>}
      </div>
      <div style={{marginTop: 18, height: 12, borderRadius: 6, background: '#E2E5EC', overflow: 'hidden'}}>
        <div style={{width: `${fortschritt * 100}%`, height: '100%', background: normal ? ORANGE : GRUEN, borderRadius: 6}} />
      </div>
      {!normal && (
        <div style={{position: 'relative', marginTop: 34, opacity: rein(s, t(2, 'kosten'), 0.3)}}>
          <div style={{fontSize: 22, color: '#6B7385', fontWeight: 600}}>Entgelt</div>
          <div style={{fontSize: 28, fontWeight: 800, marginTop: 10, display: 'inline-block'}}>
            {kreis ? (
              <Circle color={ROT} strokeWidth={4} seed={3} progress={interpolate(s, [t(2, 'mehr') - 0.1, t(2, 'mehr') + 0.4], [0, 1], klemm)}>wie normale Überweisung</Circle>
            ) : 'wie normale Überweisung'}
          </div>
        </div>
      )}
      {fertig && (
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 90, display: 'flex', justifyContent: 'center'}}>
          <svg width="150" height="150" viewBox="0 0 150 150">
            <circle cx="75" cy="75" r="64" fill={GRUEN} opacity={rein(s, t(1, 'zehn') + 1.0, 0.3)} />
            <path d="M44 78 L66 98 L108 54" fill="none" stroke="white" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round"
              strokeDasharray="110" strokeDashoffset={110 * (1 - rein(s, t(1, 'zehn') + 1.1, 0.35))} />
          </svg>
        </div>
      )}
    </div>
  );
};

// ─── Handy-Bühne: Mitte → Vergleich normal | Echtzeit → raus ──────────────────────────────────────────────
const HandyBuehne: React.FC<{s: number}> = ({s}) => {
  const a = rein(s, t(0) + 0.05, 0.7);
  const vgl = rein(s, t(3) - 0.1, 0.7);
  const weg = raus(s, t(4) - 0.25, 0.3);
  if (weg >= 1) return null;
  const wisch = rein(s, t(1, 'echtzeit') - 0.1, 0.45);
  const schweben = Math.sin(s * 1.3) * 2.2;
  const hx = mix(320, 575, vgl), hy = mix(470, 560, vgl), hsc = mix(1.0, 0.86, vgl);
  const nx = mix(-460, 125, vgl);
  // Kippt beim Reinkommen aus dem Raum, schwebt dann leicht; beim Echtzeit-Wechsel kleiner Dreh
  const rotY = mix(-38, -9, a) + schweben + Math.sin(wisch * Math.PI) * 10 + vgl * -4;
  const rotX = mix(22, 5, a);
  const label = (x: number, farbe: string, titel: string, wert: string, k: number, s0: number) => (
    <div style={{position: 'absolute', left: x, top: 395, width: 380, textAlign: 'center', fontFamily: FONT.body, opacity: k, translate: `0 ${(1 - k) * 20}px`}}>
      <div style={{fontWeight: 800, fontSize: 32, color: TEXT, letterSpacing: 2}}>{titel}</div>
      <div style={{fontFamily: FONT.title, fontSize: 92, color: farbe, lineHeight: 1.05, display: 'inline-block'}}>
        <Underline color={farbe} strokeWidth={5} seed={9} progress={interpolate(s, [s0, s0 + 0.5], [0, 1], klemm)}>{wert}</Underline>
      </div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, translate: `0 ${weg * 1500}px`}}>
      {vgl > 0 && <Handy s={s} x={nx} y={560} sc={0.86} wisch={0} rotY={mix(30, 9, vgl) - schweben} rotX={5} />}
      <div style={{position: 'absolute', inset: 0, translate: `0 ${(1 - a) * 1300}px`}}>
        <Handy s={s} x={hx} y={hy} sc={hsc} wisch={wisch} rotY={rotY} rotX={rotX} kreis />
      </div>
      {vgl > 0 && label(124, '#D97706', 'NORMAL', 'BIS 1 TAG', rein(s, t(3) + 0.25, 0.4), t(3) + 0.45)}
      {vgl > 0 && label(574, '#059669', 'ECHTZEIT', '10 SEK.', rein(s, t(3) + 0.45, 0.4), t(3) + 0.65)}
    </div>
  );
};

// ─── Beleg: fällt wie ein Blatt Papier ins Bild, Marker zieht Zeile für Zeile ─────────────────────────────
const Beleg: React.FC<{s: number; ab: number; bis: number; bild: string; quelle: string; marker: {x: number; y: number; w: number; h: number}[]}> = ({s, ab, bis, bild, quelle, marker}) => {
  const a = rein(s, ab, 0.6);
  const r = raus(s, bis, 0.3);
  if (s < ab || r >= 1) return null;
  return (
    <div style={{position: 'absolute', left: 50, top: 185, width: 980, perspective: 1400}}>
      <div style={{rotate: `x ${mix(48, 0, a) - r * 30}deg`, transformOrigin: '50% 0%', translate: `0 ${(1 - a) * -120 - r * 500}px`, opacity: Math.min(1, a * 2) * (1 - r)}}>
        <div style={{background: '#FBFBF8', borderRadius: 10, padding: '18px 18px 12px', boxShadow: `0 ${mix(60, 20, a)}px ${mix(100, 50, a)}px rgba(15,23,42,${mix(0.08, 0.2, a)})`, border: '1px solid rgba(15,23,42,0.08)'}}>
          <div style={{position: 'relative'}}>
            <Img src={img(bild)} style={{width: '100%', display: 'block'}} />
            {marker.map((m, i) => {
              const k = interpolate(s, [ab + 0.45 + i * 0.22, ab + 0.45 + i * 0.22 + 0.3], [0, 1], {...klemm, easing: SANFT});
              return <div key={i} style={{position: 'absolute', left: `${m.x * 100}%`, top: `${m.y * 100}%`, height: `${m.h * 100}%`, width: `${m.w * 100 * k}%`,
                background: 'rgba(255,207,64,0.62)', mixBlendMode: 'multiply', borderRadius: '3px 8px 4px 9px'}} />;
            })}
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 8, fontFamily: FONT.body, fontWeight: 700, fontSize: 24, color: '#4B5263'}}>
            <div style={{width: 6, height: 24, background: GOLD, borderRadius: 3}} />{quelle}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Senderlogo: Schärfeziehen im Hintergrund, Glanz-Streifen über dem Schriftzug ─────────────────────────
const Senderlogo: React.FC<{s: number}> = ({s}) => {
  const ab = t(4) - 0.05;
  const r = raus(s, t(5) - 0.3, 0.25);
  if (s < ab || r >= 1) return null;
  const linie = rein(s, ab, 0.6);
  const text = rein(s, ab + 0.15, 0.6);
  const unter = rein(s, ab + 0.45, 0.5);
  const glanz = interpolate(s, [ab + 0.5, ab + 1.3], [130, -30], klemm);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: 1 - r}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 22% at 50% 42%, rgba(45,212,191,0.18), rgba(45,212,191,0) 100%)', opacity: linie}} />
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', translate: '0 -120px'}}>
        <div style={{width: 660 * linie, height: 5, background: `linear-gradient(90deg, transparent, ${MINT}, transparent)`}} />
        <div style={{overflow: 'hidden', height: 196, marginTop: 14}}>
          <div style={{translate: `0 ${(1 - text) * 196}px`, fontFamily: FONT.title, fontSize: 184, lineHeight: '196px', letterSpacing: mix(16, 6, text),
            backgroundImage: `linear-gradient(110deg, ${TEXT} ${glanz - 12}%, ${AKZENT} ${glanz}%, ${TEXT} ${glanz + 12}%)`, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent',
            filter: 'drop-shadow(0 8px 20px rgba(15,23,42,0.12))'}}>FINANZNEO</div>
        </div>
        <div style={{overflow: 'hidden', height: 56, marginTop: 6}}>
          <div style={{translate: `0 ${(1 - unter) * 52}px`, fontFamily: FONT.body, fontWeight: 700, fontSize: 38, color: 'white', background: AKZENT, padding: '2px 18px', borderRadius: 8}}>Geld verstehen, Schritt für Schritt</div>
        </div>
        <div style={{width: 660 * linie, height: 5, background: `linear-gradient(90deg, transparent, ${MINT}, transparent)`, marginTop: 18}} />
      </div>
    </AbsoluteFill>
  );
};

// ─── Schaubild ────────────────────────────────────────────────────────────────────────────────────────────
// Gefüllte, weich schattierte Symbole (Prinzip Finanzfluss, eigene Farben)
const SymHandy: React.FC<{c: string}> = () => (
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
const SymUhr: React.FC<{c: string; w: number}> = ({c, w}) => (
  <g>
    <circle r="40" fill="white" stroke={c} strokeWidth="8" />
    <rect x="-8" y="-56" width="16" height="12" rx="3" fill={c} />
    <path d={`M0 0 L0 -34 A34 34 0 ${w % (2 * Math.PI) > Math.PI ? 1 : 0} 1 ${Math.sin(w) * 34} ${-Math.cos(w) * 34} Z`} fill={c} opacity="0.25" />
    <line x1="0" y1="0" x2={Math.sin(w) * 28} y2={-Math.cos(w) * 28} stroke={c} strokeWidth="6" strokeLinecap="round" />
    <circle r="5" fill={c} />
  </g>
);
const Pille: React.FC<{x: number; y: number; text: string; farbe: string; k: number; rechts?: boolean}> = ({x, y, text, farbe, k, rechts}) => (
  <div style={{position: 'absolute', top: y, left: rechts ? undefined : x, right: rechts ? 1080 - x : undefined, opacity: k, translate: `${(1 - k) * (rechts ? 20 : -20)}px 0`,
    padding: '8px 20px', borderRadius: 30, background: farbe, color: 'white', fontFamily: FONT.body, fontWeight: 800, fontSize: 30, boxShadow: '0 8px 20px rgba(15,23,42,0.12)', whiteSpace: 'nowrap'}}>{text}</div>
);
const Chip: React.FC<{x: number; y: number; text: string; gold?: boolean; scale?: number}> = ({x, y, text, gold, scale = 1}) => (
  <div style={{position: 'absolute', left: x - 85, top: y - 38, width: 170, height: 76, borderRadius: 38, background: gold ? `linear-gradient(180deg, #F6CF72, ${GOLD})` : '#FFFFFF', border: gold ? 'none' : '2px solid #E2E8F0', color: NACHT, fontFamily: FONT.body, fontWeight: 900,
    fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: gold ? `0 10px 24px rgba(15,23,42,0.18), 0 0 30px ${GOLD}55` : '0 10px 24px rgba(15,23,42,0.12)', scale: String(scale)}}>{text}</div>
);

const Schaubild: React.FC<{s: number}> = ({s}) => {
  const a = t(5);
  const bank = t(5, 'bank');
  const nicht = t(5, 'nicht');
  const sammelt = t(6);
  const auf = (t0: number, d = 0.45) => rein(s, t0, d);
  const muenzeY = s < sammelt - 0.3 ? interpolate(s, [bank, bank + 0.8], [440, 715], {...klemm, easing: SANFT}) : interpolate(s, [sammelt - 0.3, sammelt + 0.2], [715, 1060], {...klemm, easing: SANFT});
  const andere = [{v: '19 €', x: 330, von: -1}, {v: '1.200 €', x: 750, von: 1}, {v: '75 €', x: 330, von: -1, y: 1150}, {v: '9,99 €', x: 750, von: 1, y: 1150}];
  const linie = auf(a + 0.2, 0.6);
  // Lichtpunkte fließen von „Du“ zur Bank, sobald die Linie steht (bis die Bank wartet)
  const punkte = s > a + 0.6 && s < nicht + 0.2 ? [0, 1, 2, 3].map((i) => 420 + (((s - a) * 260 + i * 85) % 340)) : [];
  return (
    <AbsoluteFill style={{background: HELL}}>
      <Hintergrund s={s} />
      <AbsoluteFill style={{scale: String(1.1 + (s - a) * 0.008), transformOrigin: '50% 36%'}}>
        <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
          <defs><filter id="leuchten"><feGaussianBlur stdDeviation="6" /></filter><linearGradient id="bildschirm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E6FFFA" /><stop offset="1" stopColor="#FFFFFF" /></linearGradient></defs>
          <g transform="translate(540 340)" opacity={auf(a, 0.4)}><SymHandy c={TEXT} /></g>
          <line x1="540" y1="420" x2="540" y2="760" stroke={AKZENT} strokeWidth="4" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - linie} />
          {linie > 0 && linie < 1 && <circle cx="540" cy={420 + 340 * linie} r="10" fill={AKZENT} filter="url(#leuchten)" />}
          {punkte.map((y, i) => <circle key={i} cx="540" cy={y} r="5" fill={AKZENT} opacity={0.7} />)}
          <g transform="translate(540 860)" opacity={auf(t(5, 'normalen'), 0.4)}><SymBank c={GOLD_D} /></g>
          <line x1="540" y1="950" x2="540" y2="1230" stroke={AKZENT} strokeOpacity="0.4" strokeWidth="4" strokeDasharray="10 14" opacity={auf(t(5, 'schickt'), 0.4)} />
          <g transform="translate(540 1310)" opacity={auf(t(5, 'schickt'), 0.4) * 0.5}><SymBank c="#64748B" /></g>
          <g transform="translate(720 800)" opacity={auf(nicht, 0.35)}><SymUhr c={ROT} w={Math.max(0, s - nicht) * 6} /></g>
          <rect x="220" y="1000" width="640" height="210" rx="22" fill="rgba(255,255,255,0.75)" stroke={GOLD_D} strokeWidth="4" strokeDasharray="12 10" opacity={auf(sammelt - 0.5, 0.4)} />
        </svg>
        <Pille x={610} y={316} text="Du" farbe={TEXT} k={auf(a + 0.1, 0.4)} />
        <Pille x={430} y={840} text="Deine Bank" farbe={GOLD_D} k={auf(t(5, 'normalen') + 0.1, 0.4)} rechts />
        <Pille x={785} y={776} text="wartet" farbe={ROT} k={auf(nicht + 0.1, 0.4)} />
        <Pille x={430} y={1290} text="Bank von Lisa" farbe="#64748B" k={auf(t(5, 'schickt'), 0.4)} rechts />
        {s >= bank && <Chip x={540} y={muenzeY} text="250 €" gold />}
        {andere.map((o, i) => {
          const t0 = sammelt - 0.35 + i * 0.12;
          if (s < t0) return null;
          const k = rein(s, t0, 0.5);
          return <Chip key={i} x={interpolate(k, [0, 1], [o.von < 0 ? -150 : 1230, o.x])} y={o.y ?? 1060} text={o.v} scale={0.85} />;
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ─── Untertitel: Wortgruppen, ruhig eingeblendet ──────────────────────────────────────────────────────────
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
const BETONT = /\d|echtzeit|geschäftstag|sekunden|sammelt|finanzneo|kosten|mehr\b/i;
const Untertitel: React.FC<{s: number; top: number}> = ({s, top}) => {
  const g = [...GRUPPEN].reverse().find((x) => s >= x[0].s - 0.02);
  if (!g || s > g[g.length - 1].e + 0.3) return null;
  return (
    <div style={{position: 'absolute', top, left: 60, right: 60, textAlign: 'center', fontFamily: FONT.body, fontWeight: 800, fontSize: 64, lineHeight: 1.15, color: TEXT,
      textShadow: '0 0 18px rgba(255,255,255,0.95), 0 0 6px rgba(255,255,255,0.9)', letterSpacing: -0.5}}>
      {g.filter((w) => s >= w.s - 0.02).map((w, i) => (
        <span key={i} style={{display: 'inline-block', margin: '0 9px', color: BETONT.test(w.w) ? AKZENT : TEXT, opacity: rein(s, w.s - 0.02, 0.12), translate: `0 ${(1 - rein(s, w.s - 0.02, 0.18)) * 8}px`}}>{w.w.replace(/[,]/g, '')}</span>
      ))}
    </div>
  );
};

const BGB_MARKER = [{x: 0.605, y: 0.2, w: 0.36, h: 0.16}, {x: 0.02, y: 0.365, w: 0.92, h: 0.16}, {x: 0.02, y: 0.53, w: 0.15, h: 0.16}];
const EU_MARKER = [{x: 0.566, y: 0.44, w: 0.41, h: 0.105}, {x: 0.026, y: 0.553, w: 0.948, h: 0.105}, {x: 0.026, y: 0.664, w: 0.948, h: 0.105}, {x: 0.026, y: 0.776, w: 0.155, h: 0.1}];

// Vordergrund (Handy, Belege, Logo) – bekommt die Bewegungsunschärfe
const Vordergrund: React.FC = () => {
  const s = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill>
      <HandyBuehne s={s} />
      <Beleg s={s} ab={t(0, 'geschäftstag') - 0.2} bis={t(1, 'echtzeit') + 0.4} bild="beleg-bgb.png" quelle="§ 675s Abs. 1 BGB" marker={BGB_MARKER} />
      <Beleg s={s} ab={t(2, 'kosten') - 0.2} bis={t(3) - 0.2} bild="beleg-eu.png" quelle="EU-Verordnung 2024/886, Art. 5b" marker={EU_MARKER} />
      <Senderlogo s={s} />
    </AbsoluteFill>
  );
};

export const MusterHoodStil: React.FC = () => {
  const frame = useCurrentFrame();
  const s = frame / FPS;
  const wisch = interpolate(s, [t(5) - 0.25, t(5) + 0.15], [0, 1], {...klemm, easing: SANFT});
  const imLogo = s >= t(4) - 0.05 && s < t(5) - 0.2;
  const g = [
    {t: t(0) + 0.05, n: 'whoosh', v: 0.3}, {t: t(0, 'geschäftstag') - 0.15, n: 'whoosh', v: 0.2},
    {t: t(1, 'echtzeit') - 0.1, n: 'whoosh', v: 0.3}, {t: t(1, 'zehn') + 1.0, n: 'ding', v: 0.4},
    {t: t(2, 'kosten') - 0.15, n: 'whoosh', v: 0.2}, {t: t(2, 'mehr'), n: 'schnipp', v: 0.35},
    {t: t(3) - 0.1, n: 'whoosh', v: 0.3}, {t: t(4) - 0.05, n: 'stempel', v: 0.35},
    {t: t(5) - 0.25, n: 'whoosh', v: 0.45}, {t: t(5, 'nicht'), n: 'tick', v: 0.7}, {t: t(6) - 0.35, n: 'pop', v: 0.3},
  ];
  return (
    <AbsoluteFill style={{background: HELL, overflow: 'hidden'}}>
      {wisch < 1 && (
        <AbsoluteFill style={{translate: `${-wisch * 1080}px 0`}}>
          <Hintergrund s={s} />
          <Kopf s={s} />
          <CameraMotionBlur shutterAngle={200} samples={6}><Vordergrund /></CameraMotionBlur>
        </AbsoluteFill>
      )}
      {wisch > 0 && (
        <AbsoluteFill style={{translate: `${(1 - wisch) * 1080}px 0`}}><Schaubild s={s} /></AbsoluteFill>
      )}
      {wisch > 0 && wisch < 1 && <AbsoluteFill style={{backdropFilter: `blur(${Math.sin(wisch * Math.PI) * 14}px)`}} />}
      {wisch < 0.5 && !imLogo && <Leiste s={s} />}
      <Korn frame={frame} />
      {!imLogo && <Untertitel s={s} top={wisch > 0.5 ? 1530 : 1410} />}
      <Audio src={img('voiceover.wav')} />
      <Audio src={snd('musik')} volume={0.06} />
      {g.map((x, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(x.t * FPS))} durationInFrames={30}><Audio src={snd(x.n)} volume={x.v} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
