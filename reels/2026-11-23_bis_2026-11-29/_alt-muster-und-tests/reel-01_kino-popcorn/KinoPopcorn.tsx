import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from '../../../../src/brand/fonts';
import Z from './timing.json';

// FinanzNeo · Format „WARUM?“ · Short 1: Warum Kinos am Ticket Verlust machen (22.11.2026)
// Stil „FinanzNeo Papier“: gezeichnete Szenen (Flow, Figur Neo), Papier-Hintergrund, ein Wort im Takt,
// Zahlen und Grafiken nur in Remotion (keine KI-Schrift). Fakten: ./quellen.md

export const FPS = 30;
const P = 'reels/kino-popcorn/';
const img = (n: string) => staticFile(`${P}${n}`);
const snd = (n: string) => staticFile(`kanal/klang/${n}.wav`);

export const PAPIER = '#FAF6EE';
const TINTE = '#1E1B2E';
const GELB = '#F6B92B';
const ROT = '#E0483E';
const MINT = '#3CC8A0';

type Wort = {w: string; s: number; e: number; zeile: number};
const WORTE = Z.worte as Wort[];
const ZEILEN = Z.zeilen as {s: number; e: number}[];
export const DAUER_S = Z.ende + 0.6;
export const KINO_FRAMES = Math.ceil(DAUER_S * FPS);

// Zeitpunkt eines Wortes in einer Zeile (erstes Wort, das so beginnt)
const t = (zeile: number, beginn?: string): number => {
  if (!beginn) return ZEILEN[zeile].s;
  const w = WORTE.find((x) => x.zeile === zeile && x.w.toLowerCase().replace(/[^a-zäöüß0-9]/g, '').startsWith(beginn.toLowerCase()));
  if (!w) throw new Error(`Wort „${beginn}“ in Zeile ${zeile} fehlt`);
  return w.s;
};

const klemm = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const sp = (f: number, t0: number, damping = 12) => spring({frame: f - Math.round(t0 * FPS), fps: FPS, config: {damping, stiffness: 190, mass: 0.6}});

// ─── Schnittplan: welches Bild wann (Bild-Wechsel alle 1,5–3 s) ────────────────────────────────────────────
type Schnitt = {ab: number; was: string};
const SCHNITTE: Schnitt[] = [
  {ab: 0, was: 'b01'},
  {ab: t(0, 'und'), was: 'b02'},
  {ab: t(1), was: 'b03'},
  {ab: t(1, 'der'), was: 'b04'},
  {ab: t(2), was: 'TICKET'},
  {ab: t(7), was: 'b11'},
  {ab: t(8), was: 'b12'},
  {ab: t(9), was: 'b13'},
  {ab: t(9, 'und'), was: 'b14'},
  {ab: t(10), was: 'BELEG'},
  {ab: t(10, 'gewinn') - 0.15, was: 'b15'},
  {ab: t(11), was: 'b16'},
  {ab: t(12), was: 'b17'},
  {ab: t(12, 'aber'), was: 'SCHLUSS'},
];
const aktiv = (s: number) => {
  let i = 0;
  for (let k = 0; k < SCHNITTE.length; k++) if (s >= SCHNITTE[k].ab) i = k;
  return i;
};

// ─── Bausteine ─────────────────────────────────────────────────────────────────────────────────────────────
const Korn: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'multiply', opacity: 0.16}}>
    <svg width="1080" height="1920">
      <filter id="korn"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.45 0 0 0 0 0.4 0 0 0 0 0.3 0 0 0 0.55 0" /></filter>
      <rect width="1080" height="1920" filter="url(#korn)" />
    </svg>
  </AbsoluteFill>
);

// Bild füllt den Rahmen, fährt langsam heran; beim Schnitt kurzer Zoom-Ruck
const Bild: React.FC<{name: string; lokal: number; dauer: number; fokus?: string; stoss?: number[]}> = ({name, lokal, dauer, fokus = '50% 55%', stoss = []}) => {
  const rein = interpolate(lokal, [0, 0.22], [1.12, 1], {...klemm, easing: Easing.out(Easing.cubic)});
  const drift = interpolate(lokal, [0, Math.max(dauer, 0.5)], [1, 1.07], klemm);
  const ruck = stoss.reduce((acc, ts) => acc + (lokal >= ts && lokal < ts + 0.35 ? 0.05 * Math.sin(((lokal - ts) / 0.35) * Math.PI) : 0), 0);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: PAPIER}}>
      <Img src={img(`${name}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: fokus, scale: String(rein * drift + ruck), transformOrigin: fokus}} />
    </AbsoluteFill>
  );
};

const Stempel: React.FC<{text: string; farbe: string; lokal: number; ab: number; top: number; dreh?: number; gross?: number}> = ({text, farbe, lokal, ab, top, dreh = -8, gross = 120}) => {
  if (lokal < ab) return null;
  const k = spring({frame: Math.round((lokal - ab) * FPS), fps: FPS, config: {damping: 9, stiffness: 260, mass: 0.5}});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT.title, fontSize: gross, color: farbe, border: `10px solid ${farbe}`, borderRadius: 22, padding: '6px 34px 0',
        background: 'rgba(250,246,238,0.92)', rotate: `${dreh}deg`, scale: String(interpolate(k, [0, 1], [2.2, 1])), opacity: Math.min(1, k * 3), letterSpacing: 3}}>
        {text}
      </div>
    </div>
  );
};

const Pille: React.FC<{text: string; lokal: number; ab: number; top: number; farbe?: string; schrift?: string}> = ({text, lokal, ab, top, farbe = GELB, schrift = TINTE}) => {
  if (lokal < ab) return null;
  const k = spring({frame: Math.round((lokal - ab) * FPS), fps: FPS, config: {damping: 11, stiffness: 220, mass: 0.5}});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center'}}>
      <div style={{fontFamily: FONT.title, fontSize: 150, color: schrift, background: farbe, borderRadius: 30, padding: '12px 44px 0', boxShadow: '0 18px 0 rgba(30,27,46,0.9)',
        border: `6px solid ${TINTE}`, scale: String(k), rotate: `${(1 - k) * 12 - 3}deg`}}>{text}</div>
    </div>
  );
};

// ─── Ticket-Zerlegung (Daten: HDF Kinoprofil 2021) ─────────────────────────────────────────────────────────
const POSTEN = [
  {name: 'Staat', zusatz: 'Steuern + Filmabgabe', p: 10, bild: 'b05', farbe: '#5B6B8C', zeile: 2, wort: undefined as string | undefined},
  {name: 'Filmverleih', zusatz: 'fast die Hälfte', p: 45, bild: 'b06', farbe: '#2F4A7A', zeile: 3, wort: undefined},
  {name: 'Miete + Technik', zusatz: 'Saal, Projektor', p: 22, bild: 'b07', farbe: '#8C5BA8', zeile: 4, wort: undefined},
  {name: 'Personal', zusatz: '', p: 17, bild: 'b08', farbe: '#C2577A', zeile: 5, wort: 'personal'},
  {name: 'Werbung', zusatz: '', p: 5, bild: 'b09', farbe: '#E08A3E', zeile: 5, wort: 'werbung'},
  {name: 'Sonstiges', zusatz: 'Strom, Reinigung …', p: 10, bild: 'b10', farbe: '#7A8A3E', zeile: 5, wort: 'sonstiges'},
];

const TicketSzene: React.FC<{s: number}> = ({s}) => {
  const starts = POSTEN.map((x) => t(x.zeile, x.wort));
  let akt = -1;
  starts.forEach((st, i) => { if (s >= st) akt = i; });
  const summeZeit = t(6);
  const summe = s >= summeZeit ? 109 : POSTEN.slice(0, akt + 1).reduce((a, x) => a + x.p, 0);
  const ueber = s >= t(6, 'hundert');
  const BALKEN_B = 760; // 100 % = 760 px, Überlauf ragt sichtbar hinaus
  const zitter = ueber && s < t(6, 'hundert') + 0.5 ? Math.sin(s * 90) * 8 : 0;
  const posten = akt >= 0 ? POSTEN[akt] : null;
  const lokal = akt >= 0 ? s - starts[akt] : 0;
  const k = spring({frame: Math.round(lokal * FPS), fps: FPS, config: {damping: 13, stiffness: 200, mass: 0.6}});

  // verbleibendes Ticket: schrumpft von rechts, sobald Teile abgeschnitten sind
  const rest = Math.max(0, 100 - POSTEN.slice(0, akt + 1).reduce((a, x) => a + x.p, 0));
  const ticketB = interpolate(rest, [0, 100], [0, 900]);
  const tz = s < starts[0] ? interpolate(s - t(2), [0, 0.3], [0, 1], klemm) : 1;

  return (
    <AbsoluteFill style={{background: PAPIER}}>
      {/* Titelzeile */}
      <div style={{position: 'absolute', top: 210, left: 0, right: 0, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, fontSize: 58, color: TINTE}}>
        Wohin gehen deine <span style={{background: GELB, padding: '0 14px', borderRadius: 10}}>10 €</span>?
      </div>
      {/* Ticket (Rest) */}
      <div style={{position: 'absolute', top: 330, left: 90, width: Math.max(ticketB, 0), height: 240, overflow: 'hidden', opacity: tz, translate: `0 ${(1 - tz) * 60}px`}}>
        <div style={{width: 900, height: 240, background: GELB, borderRadius: 26, border: `6px solid ${TINTE}`, boxSizing: 'border-box', position: 'relative'}}>
          <div style={{position: 'absolute', left: 40, top: 34, fontFamily: FONT.title, fontSize: 92, color: TINTE}}>KINO</div>
          <div style={{position: 'absolute', left: 42, top: 134, fontFamily: FONT.body, fontWeight: 700, fontSize: 34, color: TINTE}}>Saal 5 · Reihe 11 · Sitz 2</div>
          <div style={{position: 'absolute', right: 50, top: 60, fontFamily: FONT.title, fontSize: 130, color: TINTE}}>10 €</div>
          <div style={{position: 'absolute', left: 650, top: 0, bottom: 0, borderLeft: `6px dashed ${TINTE}`}} />
        </div>
      </div>
      {/* Balken mit allen Posten */}
      <div style={{position: 'absolute', top: 640, left: 90, width: BALKEN_B, height: 110, borderRadius: 18, border: `5px solid ${TINTE}`, boxSizing: 'border-box', background: '#fff', translate: `${zitter}px 0`}} />
      <div style={{position: 'absolute', top: 640, left: 90, height: 110, display: 'flex', translate: `${zitter}px 0`}}>
        {POSTEN.map((x, i) => {
          if (i > akt) return null;
          const ki = spring({frame: Math.round((s - starts[i]) * FPS), fps: FPS, config: {damping: 14, stiffness: 180, mass: 0.6}});
          const w = (x.p / 100) * BALKEN_B * ki;
          return (
            <div key={x.name} style={{width: w, height: 110, background: x.farbe, borderRight: `4px solid ${PAPIER}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: FONT.title, fontSize: 48, color: 'white', overflow: 'hidden', borderRadius: i === 0 ? '14px 0 0 14px' : 0}}>{x.p >= 10 ? `${x.p}%` : ''}</div>
          );
        })}
      </div>
      {/* 100-%-Linie */}
      <div style={{position: 'absolute', top: 610, left: 90 + BALKEN_B - 3, height: 170, borderLeft: `6px solid ${ROT}`, opacity: akt >= 2 ? 1 : 0}} />
      <div style={{position: 'absolute', top: 784, left: 90 + BALKEN_B - 70, fontFamily: FONT.title, fontSize: 44, color: ROT, opacity: akt >= 2 ? 1 : 0}}>100 %</div>
      {/* Summe */}
      <div style={{position: 'absolute', top: 790, left: 90, fontFamily: FONT.body, fontWeight: 800, fontSize: 44, color: TINTE}}>
        Summe: <span style={{fontFamily: FONT.title, fontSize: 80, color: summe > 100 ? ROT : TINTE}}>{summe} %</span>
      </div>
      {/* Aktueller Posten: Bild + Name + Prozent */}
      {posten && s < summeZeit && (
        <div style={{position: 'absolute', top: 900, left: 0, right: 0, height: 760, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: Math.min(1, k * 2)}}>
          <div style={{width: 640, height: 520, borderRadius: 40, overflow: 'hidden', border: `6px solid ${TINTE}`, boxShadow: '0 16px 0 rgba(30,27,46,0.9)', scale: String(interpolate(k, [0, 1], [0.6, 1])), rotate: `${(1 - k) * -10 + (akt % 2 ? 2 : -2)}deg`, background: PAPIER}}>
            <Img src={img(`${posten.bild}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 55%', scale: String(1.05 + lokal * 0.03)}} />
          </div>
          <div style={{marginTop: 34, display: 'flex', alignItems: 'baseline', gap: 26, translate: `0 ${(1 - k) * 40}px`}}>
            <span style={{fontFamily: FONT.title, fontSize: 130, color: posten.farbe}}>{posten.p} %</span>
            <span style={{fontFamily: FONT.body, fontWeight: 900, fontSize: 62, color: TINTE}}>{posten.name}</span>
          </div>
        </div>
      )}
      {/* Überlauf über 100 % rot schraffiert */}
      {ueber && (
        <div style={{position: 'absolute', top: 632, left: 90 + BALKEN_B, width: 0.09 * BALKEN_B, height: 126, border: `5px solid ${ROT}`, borderRadius: 10, boxSizing: 'border-box',
          background: `repeating-linear-gradient(45deg, ${ROT} 0 10px, rgba(224,72,62,0.25) 10px 20px)`, translate: `${zitter}px 0`, opacity: interpolate(s - t(6, 'hundert'), [0, 0.15], [0, 1], klemm)}} />
      )}
      {/* Ergebnis: 109 % Kosten */}
      {s >= summeZeit && (
        <div style={{position: 'absolute', top: 900, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{fontFamily: FONT.body, fontWeight: 900, fontSize: 56, color: TINTE}}>Kosten pro Ticket:</div>
          <div style={{fontFamily: FONT.title, fontSize: 300, color: ROT, lineHeight: 1.05, scale: String(sp(Math.round(s * FPS), t(6, 'hundert'), 8)), rotate: '-4deg', opacity: ueber ? 1 : 0}}>109 %</div>
        </div>
      )}
      <div style={{position: 'absolute', bottom: 150, left: 0, right: 0, textAlign: 'center', fontFamily: FONT.body, fontWeight: 600, fontSize: 26, color: '#8A8577'}}>Quelle: HDF Kino, Kinoprofil · Durchschnitt aller Kinos</div>
    </AbsoluteFill>
  );
};

// Beleg: ganzer Absatz lesbar, Marker läuft über den Popcorn-Satz
const BelegSzene: React.FC<{lokal: number}> = ({lokal}) => {
  const k = interpolate(lokal, [0, 0.3], [0, 1], {...klemm, easing: Easing.out(Easing.cubic)});
  // Marker läuft Zeile für Zeile über „Erst durch Zusatzeinnahmen … Gewinne erwirtschaften.“ (Koordinaten im 960×672-Bild)
  const ZEILEN_M = [{x: 318, w: 620, y: 516}, {x: 18, w: 905, y: 566}, {x: 18, w: 600, y: 615}];
  const m = interpolate(lokal, [0.35, 1.6], [0, ZEILEN_M.length], klemm);
  return (
    <AbsoluteFill style={{background: '#EDE7DA', alignItems: 'center'}}>
      <div style={{position: 'absolute', top: 235, fontFamily: FONT.body, fontWeight: 900, fontSize: 50, color: TINTE}}>Das sagt der Kinoverband:</div>
      <div style={{position: 'absolute', top: 330, width: 960, height: 672, borderRadius: 18, overflow: 'hidden', boxShadow: '0 30px 70px rgba(30,27,46,0.25)', scale: String(0.94 + 0.06 * k), opacity: k, background: 'white'}}>
        <Img src={img('beleg-gross.png')} style={{position: 'absolute', left: 0, top: 0, width: 960}} />
        {ZEILEN_M.map((z, i) => (
          <div key={i} style={{position: 'absolute', left: z.x, top: z.y, height: 42, width: z.w * Math.max(0, Math.min(1, m - i)), background: 'rgba(246,185,43,0.55)', mixBlendMode: 'multiply', borderRadius: 6}} />
        ))}
      </div>
      <div style={{position: 'absolute', top: 1030, fontFamily: FONT.body, fontWeight: 600, fontSize: 30, color: '#6F6A5E'}}>HDF Kino e. V., Kinoprofil (2021), S. 2</div>
    </AbsoluteFill>
  );
};

// ─── Ein Wort im Takt ──────────────────────────────────────────────────────────────────────────────────────
const SCHLUESSEL = new Set(['verlust', 'zerlegt', 'staat', 'filmverleih', 'hundertneun', 'drauf', 'popcorn', 'gewinn', 'snacks', 'minus']);
const ANZEIGE: Record<string, string> = {zehn: '10', 'fünfundvierzig': '45', 'zweiundzwanzig': '22', 'siebzehn': '17', 'fünf': '5', hundertneun: '109'};
// Anzeige-Liste: Zahl + „Prozent“ wird zu einem Block „45 %“, der stehen bleibt
const roh = (x: string) => x.replace(/[.,:?!]/g, '');
const ANZ = WORTE.map((w, i) => {
  const key = roh(w.w).toLowerCase();
  const naechstes = WORTE[i + 1] ? roh(WORTE[i + 1].w).toLowerCase() : '';
  const vorher = WORTE[i - 1] ? roh(WORTE[i - 1].w).toLowerCase() : '';
  if (naechstes === 'prozent' && ANZEIGE[key]) return {...w, text: `${ANZEIGE[key]} %`, key, pop: w.s};
  if (key === 'prozent' && ANZEIGE[vorher]) return {...w, text: `${ANZEIGE[vorher]} %`, key: vorher, pop: WORTE[i - 1].s};
  return {...w, text: ANZEIGE[key] ?? roh(w.w), key, pop: w.s};
});
const Wortanzeige: React.FC<{s: number}> = ({s}) => {
  const w = [...ANZ].reverse().find((x) => s >= x.s - 0.03);
  if (!w || s > w.e + 0.35) return null;
  const {text, key} = w;
  const hl = SCHLUESSEL.has(key);
  const k = spring({frame: Math.round((s - w.pop) * FPS), fps: FPS, config: {damping: 12, stiffness: 320, mass: 0.4}});
  return (
    <div style={{position: 'absolute', top: 1235, left: 0, right: 0, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
      <div style={{fontFamily: FONT.body, fontWeight: 900, fontSize: hl ? 96 : 84, color: TINTE, background: hl ? GELB : 'rgba(255,255,255,0.95)', padding: '6px 30px', borderRadius: 20,
        border: `5px solid ${TINTE}`, boxShadow: `0 10px 0 ${TINTE}`, scale: String(interpolate(k, [0, 1], [0.7, 1])), letterSpacing: -1}}>{text}</div>
    </div>
  );
};

const Kopfzeile: React.FC = () => (
  <div style={{position: 'absolute', top: 120, left: 60, display: 'flex', alignItems: 'center', gap: 14, fontFamily: FONT.body}}>
    <div style={{background: TINTE, color: PAPIER, fontWeight: 900, fontSize: 30, padding: '8px 18px', borderRadius: 12, letterSpacing: 2}}>WARUM?</div>
    <div style={{fontWeight: 800, fontSize: 30, color: TINTE, background: 'rgba(250,246,238,0.85)', padding: '6px 12px', borderRadius: 10}}>finanz<span style={{color: MINT}}>neo</span></div>
  </div>
);

// ─── Geräusche an den Schnitten und Zahlen ─────────────────────────────────────────────────────────────────
const GERAEUSCHE: {t: number; n: string; v: number}[] = [
  {t: t(0, 'zehn'), n: 'pop', v: 0.5},
  {t: t(0, 'verlust'), n: 'minus', v: 0.45},
  {t: t(1, 'der') - 0.1, n: 'whoosh', v: 0.35},
  {t: t(1, 'zerlegt'), n: 'schnipp', v: 0.7},
  ...POSTEN.map((x) => ({t: t(x.zeile, x.wort), n: 'schnipp', v: 0.6})),
  {t: t(6, 'hundert'), n: 'stempel', v: 0.7},
  {t: t(7, 'drauf'), n: 'minus', v: 0.4},
  {t: t(8) - 0.1, n: 'whoosh', v: 0.3},
  {t: t(9, 'popcorn'), n: 'ding', v: 0.5},
  {t: t(10) - 0.1, n: 'whoosh', v: 0.3},
  {t: t(10, 'gewinn'), n: 'ding', v: 0.45},
  {t: t(11) - 0.1, n: 'whoosh', v: 0.3},
  {t: t(12, 'popcorn'), n: 'pop', v: 0.5},
];

// ─── Hauptkomposition ─────────────────────────────────────────────────────────────────────────────────────
export const KinoPopcorn: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / FPS;
  const i = aktiv(s);
  const sch = SCHNITTE[i];
  const bis = i + 1 < SCHNITTE.length ? SCHNITTE[i + 1].ab : DAUER_S;
  const lokal = s - sch.ab;
  const dauer = bis - sch.ab;

  let szene: React.ReactNode;
  if (sch.was === 'TICKET') szene = <TicketSzene s={s} />;
  else if (sch.was === 'BELEG') szene = <BelegSzene lokal={lokal} />;
  else if (sch.was === 'SCHLUSS') szene = (
    <>
      <Bild name="b17" lokal={s - t(12)} dauer={DAUER_S - t(12)} stoss={[t(12, 'popcorn') - t(12)]} />
      <Stempel text="POPCORN > TICKET" farbe={ROT} lokal={lokal} ab={t(12, 'popcorn') - sch.ab} top={330} dreh={-6} gross={110} />
    </>
  );
  else szene = (
    <>
      <Bild name={sch.was} lokal={lokal} dauer={dauer} fokus={sch.was === 'b13' ? '50% 45%' : '50% 55%'} />
      {sch.was === 'b01' && <Pille text="≈ 10 €" lokal={s} ab={t(0, 'zehn')} top={330} />}
      {sch.was === 'b02' && <Stempel text="VERLUST" farbe={ROT} lokal={s} ab={t(0, 'verlust')} top={330} />}
      {sch.was === 'b11' && <Stempel text="−9 % PRO TICKET" farbe={ROT} lokal={s} ab={t(7, 'drauf')} top={330} gross={96} />}
      {sch.was === 'b15' && <Stempel text="+ GEWINN" farbe={MINT} lokal={s} ab={t(10, 'gewinn')} top={330} dreh={5} />}
    </>
  );

  return (
    <AbsoluteFill style={{background: PAPIER}}>
      {szene}
      <Korn />
      <Kopfzeile />
      {sch.was !== 'TICKET' && <Wortanzeige s={s} />}
      <Audio src={staticFile(`${P}voiceover.wav`)} />
      <Audio src={snd('musik')} volume={0.09} />
      {GERAEUSCHE.map((g, k) => (
        <Sequence key={k} from={Math.max(0, Math.round(g.t * FPS))} durationInFrames={30}>
          <Audio src={snd(g.n)} volume={g.v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

// Cover (Standbild): Neo mit Ticket und Popcorn, Frage-Titel
export const KinoCover: React.FC = () => (
  <AbsoluteFill style={{background: PAPIER}}>
    <Img src={img('b18.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 70%'}} />
    <Korn />
    <div style={{position: 'absolute', top: 170, left: 60, right: 60, fontFamily: FONT.body, fontWeight: 900, fontSize: 104, lineHeight: 1.02, color: TINTE, letterSpacing: -2}}>
      Warum dein <span style={{background: GELB, padding: '0 12px', borderRadius: 14}}>Kinoticket</span> Verlust macht
    </div>
  </AbsoluteFill>
);
