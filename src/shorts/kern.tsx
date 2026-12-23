import React from 'react';
import {AbsoluteFill, Audio, Easing, getInputProps, Img, interpolate, interpolateColors, random, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from '../brand/fonts';
import {Huegel, Stadt, Windrad} from './motive';
import {musikPegel} from './ton';

// GEMEINSAMER KERN ALLER FINANZNEO-SHORTS (Stil „Mix 2D“). Anleitung: docs/SHORTS-ANLEITUNG.md
// Hier steht, was in jedem Short gleich ist. Pro Short neu sind nur Motive, Szenen, Kapitel, Chart und Texte.
// Feste Zonen (1080 × 1920): Titel 100–260 · Zahl 300–590 · Bühne 610–1340 · Wort 1405–1500 · Quelle 1522 · Zeichen 1570

export const FPS = 30;
export const BODEN = 1340, BUEHNE = 610;
export const FARBE = {nacht: '#05100B', neon: '#2CF08F', rot: '#FF4D5E', weiss: '#F4FFF9', grau: 'rgba(244,255,249,0.72)'};

// ─── Zeit und Bewegung ────────────────────────────────────────────────────────────────────────────────────
const klemm = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
export const EXPO = Easing.bezier(0.16, 1, 0.3, 1);
export const SANFT = Easing.bezier(0.65, 0, 0.35, 1);
export const c = (x: number) => Math.min(1, Math.max(0, x));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** 0→1 ab t0, kommt schnell an */
export const rein = (s: number, t0: number, d = 0.45) => interpolate(s, [t0, t0 + d], [0, 1], {...klemm, easing: EXPO});
/** 0→1 ab t0, beschleunigt (für Abgänge) */
export const weg = (s: number, t0: number, d = 0.25) => interpolate(s, [t0, t0 + d], [0, 1], {...klemm, easing: Easing.in(Easing.cubic)});
/** Wert von a nach b zwischen t0 und t1 */
export const lauf = (s: number, t0: number, t1: number, a: number, b: number, easing: (x: number) => number = SANFT) => interpolate(s, [t0, t1], [a, b], {...klemm, easing});
/** Zeichentrick-Schwung: kurz übers Ziel, dann ruhig */
export const schwung = (s: number, t0: number) => { const d = s - t0; return d <= 0 ? 0 : 1 - Math.exp(-9 * d) * Math.cos(15 * d); };
/** Bewegung „glatt“ (Standard seit 29.11.2026): alles mit 30 Bildern/s, Szenen fahren sanfter ein und aus. Aus = alter Stil auf Zweiern.
 *  Einschalten pro Short: BEWEGUNG.glatt = true, oder beim Rendern --props='{"glatt":true}' */
export const BEWEGUNG = {glatt: true}; // Standard seit 29.11.2026 (Armans Vergleich A/B: B). Alter Zeichentrick-Takt: glatt: false
let ausProps: boolean | undefined;
const glatt = () => { if (ausProps === undefined) { try { ausProps = (getInputProps() as {glatt?: boolean})?.glatt === true; } catch { ausProps = false; } } return BEWEGUNG.glatt || ausProps; };
const GLEIT_EIN = Easing.bezier(0.25, 0.8, 0.35, 1), GLEIT_AUS = Easing.bezier(0.5, 0, 0.75, 0.5);
/** Motive „auf Zweiern“ (15 Bilder/s). Für alles Gezeichnete benutzen, nie für Kamera und Text */
export const zweier = (s: number) => (glatt() ? s : Math.floor(s * 15) / 15);
export const zahlDe = (n: number, nach = 0) => n.toLocaleString('de-DE', {minimumFractionDigits: nach, maximumFractionDigits: nach});
export const uhrzeit = (h: number) => `${String(Math.floor(h + 1e-6) % 24).padStart(2, '0')}:${String(Math.floor(((h + 1e-6) % 1) * 60)).padStart(2, '0')}`;

export type Wort = {w: string; s: number; e: number; zeile: number};
export type Timing = {worte: Wort[]; zeilen: {s: number; e: number}[]; ende: number};
export const norm = (x: string) => x.toLowerCase().replace(/[^a-zäöüß0-9]/g, '');
/** Zugriff auf die echten Sprechzeiten: t(zeile) oder t(zeile, 'wortanfang'). Zeile = Zeile in 1-script/script.txt ab 0 */
export const zeiten = (Z: Timing) => {
  const t = (zeile: number, beginn?: string): number => {
    if (!Z.zeilen[zeile]) throw new Error(`Zeile ${zeile} gibt es nicht (nur 0–${Z.zeilen.length - 1})`);
    if (!beginn) return Z.zeilen[zeile].s;
    const w = Z.worte.find((x) => x.zeile === zeile && norm(x.w).startsWith(beginn));
    if (!w) throw new Error(`Wort „${beginn}“ fehlt in Zeile ${zeile}: ${Z.worte.filter((x) => x.zeile === zeile).map((x) => x.w).join(' ')}`);
    return w.s;
  };
  const ende = Z.zeilen[Z.zeilen.length - 1].e;
  return {t, ende, frames: Math.ceil((ende + 1.7) * FPS)};
};

// ─── Grund und Linie ──────────────────────────────────────────────────────────────────────────────────────
export type GrundArt = 'stadt' | 'huegel' | 'leer';
/** Leiser Hintergrund. abschnitte = Szenenstarts (schieben die Landschaft weiter), eigen = eigenes Motiv (Nullpunkt Boden links) */
export const Grund: React.FC<{s: number; art?: GrundArt; abschnitte?: number[]; rot?: number; nacht?: number; leer?: number; eigen?: React.ReactNode}> = ({s, art = 'stadt', abschnitte = [], rot = 0, nacht = 0, leer = 0, eigen}) => {
  const k = abschnitte.reduce((a, b) => a + lauf(s, b, b + 0.5, 0, 420), 0) + s * 14;
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #040C08 0%, ${FARBE.nacht} 40%, #0A2A1C 69.8%, #04100A 69.9%, #030A07 100%)`, overflow: 'hidden'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', opacity: 1 - leer * 0.7}}>
        {new Array(24).fill(0).map((_, i) => <circle key={i} cx={random(`sx${i}`) * 1080} cy={620 + random(`sy${i}`) * 400} r={1.5 + random(`sr${i}`) * 2.4} fill={FARBE.weiss} opacity={(0.08 + 0.55 * nacht) * (0.5 + 0.5 * Math.sin(s * 2 + i * 1.7))} />)}
        {art === 'stadt' && <><g transform={`translate(${-300 - k * 0.1} ${BODEN})`}><Stadt seed="fern" breite={4400} farbe="#0B2519" hoch={430} licht={nacht * 0.35} /></g><g transform={`translate(${-200 - k * 0.22} ${BODEN})`}><Stadt seed="nah" breite={6400} farbe="#0E3122" hoch={250} licht={nacht * 0.8} /></g></>}
        {art === 'huegel' && <><g transform={`translate(${-300 - k * 0.07} ${BODEN})`}><Huegel seed="h1" farbe="#0A2218" hoch={420} breite={4200} /></g><g transform={`translate(${-k * 0.12} ${BODEN})`}>{new Array(9).fill(0).map((_, i) => <g key={i} transform={`translate(${120 + i * 330 + random(`wr${i}`) * 120} ${-90 - random(`wy${i}`) * 60})`}><Windrad t={s + i * 1.3} farbe="#10352A" h={210 + random(`wh${i}`) * 120} /></g>)}</g><g transform={`translate(${-200 - k * 0.2} ${BODEN})`}><Huegel seed="h2" farbe="#0D2E20" hoch={210} breite={5200} /></g></>}
        {eigen && <g transform={`translate(${-k * 0.15} ${BODEN})`}>{eigen}</g>}
      </svg>
      {rot > 0 && <AbsoluteFill style={{opacity: rot, background: 'linear-gradient(180deg, transparent 40%, rgba(120,14,30,0.5) 69.8%, rgba(20,2,6,0.7) 69.9%, transparent 100%)'}} />}
    </AbsoluteFill>
  );
};
/** Neon-Linie = Boden. hebung(x) hebt sie an (Preiskurve, Sprung, EKG), rot 0–1 färbt sie */
export const Linie: React.FC<{s: number; rot?: number; hebung?: (x: number) => number; fuellen?: boolean}> = ({s, rot = 0, hebung = () => 0, fuellen}) => {
  const zeig = 1080 * lauf(s, -0.2, 0.4, 0, 1, EXPO) + 20, farbe = interpolateColors(rot, [0, 1], [FARBE.neon, FARBE.rot]);
  const pts: string[] = [];
  for (let x = -10; x <= zeig; x += 3) pts.push(`${x},${(BODEN - hebung(x)).toFixed(1)}`);
  const d = 'M' + pts.join('L');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      {fuellen && <path d={`${d}L${zeig},${BODEN + 4}L-10,${BODEN + 4}Z`} fill={interpolateColors(rot, [0, 1], ['#0A2A1C', '#3A0F18'])} />}
      <path d={d} fill="none" stroke={farbe} strokeWidth={26} opacity={0.16} style={{filter: 'blur(10px)'}} />
      <path d={d} fill="none" stroke={farbe} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

// ─── Bühne ────────────────────────────────────────────────────────────────────────────────────────────────
/** Szene fährt rechts ein (ab) und links aus (bis). Kinder stehen auf der Linie, Nullpunkt = Mitte unten, Platz ±500 × 730 */
export const Szene: React.FC<{s: number; ab: number; bis: number; children: React.ReactNode}> = ({s, ab, bis, children}) => {
  if (s < ab + (glatt() ? 0.05 : 0.1) || s > bis + 0.12) return null;
  const g = glatt(), k = ab <= 0 ? 1 : g ? lauf(s, ab + 0.05, ab + 0.6, 0, 1, GLEIT_EIN) : lauf(s, ab + 0.1, ab + 0.5, 0, 1, EXPO), r = g ? lauf(s, bis - 0.18, bis + 0.12, 0, 1, GLEIT_AUS) : weg(s, bis - 0.12, 0.22);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', clipPath: `inset(${BUEHNE}px 0 ${1920 - BODEN}px 0)`}}>
      <g transform={`translate(${540 + (1 - k) * 1150 - r * 1150} ${BODEN})`}>{children}</g>
    </svg>
  );
};
/** Motiv wächst mit Schwung aus dem Boden */
export const Auf: React.FC<{s: number; ab: number; x?: number; g?: number; children: React.ReactNode}> = ({s, ab, x = 0, g = 1, children}) => {
  const a = schwung(zweier(s), ab);
  return a <= 0.01 ? null : <g transform={`translate(${x} 0) scale(${g * (1 + (1 - a) * 0.25)} ${g * a})`}>{children}</g>;
};
/** Echter Beleg. bild = Datei in public/reels/<slug>/, w × h = Anzeigegröße (w höchstens 960), marker = [x, y, breite] in Anzeige-Pixeln */
export const Beleg: React.FC<{s: number; ab: number; bis: number; bild: string; h: number; w?: number; marker?: [number, number, number][]; markerAb?: number; markerBis?: number; markerHoehe?: number; grund?: string}> = ({s, ab, bis, bild, h, w = 960, marker = [], markerAb = ab + 0.4, markerBis = bis - 0.4, markerHoehe = 42, grund = 'white'}) => {
  if (s < ab || s > bis + 0.3) return null;
  const k = glatt() ? lauf(s, ab + 0.05, ab + 0.6, 0, 1, GLEIT_EIN) : rein(s, ab + 0.05, 0.5), r = glatt() ? lauf(s, bis, bis + 0.3, 0, 1, GLEIT_AUS) : weg(s, bis, 0.22), p = lauf(s, markerAb, markerBis, 0, marker.length, Easing.linear);
  return (
    <div style={{position: 'absolute', left: (1080 - w) / 2, top: 975 - h / 2, width: w, height: h, translate: `${r * -1100 + (1 - k) * 1100}px 0`, rotate: `${(1 - k) * 4}deg`, scale: String(1 + c((s - ab) / 3) * 0.03 - 0.02)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 20, overflow: 'hidden', border: '6px solid #03110B', boxSizing: 'border-box', background: grund}}>
        <Img src={staticFile(bild)} style={{width: w, marginLeft: -6, marginTop: -6, display: 'block'}} />
        {marker.map(([x, y, b], i) => <div key={i} style={{position: 'absolute', left: x - 6, top: y - 6, width: b * c(p - i), height: markerHoehe, background: 'rgba(44,240,143,0.5)', mixBlendMode: 'multiply'}} />)}
      </div>
    </div>
  );
};
/** Echter Daten-Chart. punkte = [x, y][], xTicks = [x, Text][], bisX = bis wohin gezeichnet wird, farbe je Abschnitt */
export const LinienChart: React.FC<{s: number; ab: number; bis: number; punkte: [number, number][]; bisX: number; yVon: number; yBis: number; yTicks: number[]; yText?: (v: number) => string; xTicks: [number, string][]; farbe?: (x: number) => string}> = ({s, ab, bis, punkte, bisX, yVon, yBis, yTicks, yText = (v) => zahlDe(v, 2), xTicks, farbe = () => FARBE.neon}) => {
  if (s < ab + 0.12 || s > bis + 0.12) return null;
  const k = rein(s, ab + 0.12, 0.3), r = weg(s, bis - 0.12, 0.22), X0 = 130, X1 = 1000, a = punkte[0][0], b = punkte[punkte.length - 1][0];
  const px = (x: number) => X0 + ((x - a) / (b - a)) * (X1 - X0), py = (y: number) => BODEN - 60 - ((y - yVon) / (yBis - yVon)) * 600;
  const wert = (x: number) => { const i = Math.max(1, punkte.findIndex((p) => p[0] >= x)); const [x0, y0] = punkte[i - 1], [x1, y1] = punkte[i] ?? punkte[punkte.length - 1]; return x1 === x0 ? y1 : mix(y0, y1, c((x - x0) / (x1 - x0))); };
  const da = [...punkte.filter((p) => p[0] < bisX), [bisX, wert(bisX)] as [number, number]];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', opacity: k, translate: `${-r * 1150}px 0`}}>
      {yTicks.map((v) => <g key={v}><line x1={X0} x2={X1} y1={py(v)} y2={py(v)} stroke="rgba(244,255,249,0.1)" strokeWidth={2} /><text x={X0 - 18} y={py(v) + 9} textAnchor="end" fontFamily={FONT.body} fontWeight={700} fontSize={26} fill="rgba(244,255,249,0.55)">{yText(v)}</text></g>)}
      {xTicks.map(([x, tx]) => <text key={x} x={px(x)} y={BODEN + 46} textAnchor="middle" fontFamily={FONT.body} fontWeight={700} fontSize={28} fill="rgba(244,255,249,0.65)">{tx}</text>)}
      <path d={`M${da.map(([x, y]) => `${px(x)},${py(y)}`).join('L')}L${px(bisX)},${BODEN}L${px(a)},${BODEN}Z`} fill={FARBE.neon} opacity={0.1} />
      <path d={`M${da.map(([x, y]) => `${px(x)},${py(y)}`).join('L')}`} fill="none" stroke="#03110B" strokeWidth={19} strokeLinejoin="round" />
      {da.slice(1).map(([x, y], i) => <path key={i} d={`M${px(da[i][0])},${py(da[i][1])}L${px(x)},${py(y)}`} stroke={farbe((da[i][0] + x) / 2)} strokeWidth={11} strokeLinecap="round" />)}
      <circle cx={px(bisX)} cy={py(wert(bisX))} r={17 * (1 + 0.14 * Math.sin(s * 9))} fill={farbe(bisX)} stroke="#03110B" strokeWidth={6} />
    </svg>
  );
};

// ─── Text-Zonen ───────────────────────────────────────────────────────────────────────────────────────────
/** Die eine große Zahl. Nie zwei gleichzeitig, außer als Vergleich links/rechts (links, breite setzen) */
export const Zahl: React.FC<{s: number; ab: number; bis: number; text: string; unter?: string; farbe?: string; links?: number; breite?: number; groesse?: number}> = ({s, ab, bis, text, unter, farbe = FARBE.weiss, links = 0, breite = 1080, groesse = 220}) => {
  if (s < ab || s >= bis + 0.14) return null;
  const k = rein(s, ab, 0.3), r = weg(s, bis, 0.13), gr = Math.min(groesse, (breite * 0.94) / Math.max(1, text.length * 0.6));
  return (
    <div style={{position: 'absolute', left: links, width: breite, top: 300, textAlign: 'center', fontFamily: FONT.body, opacity: k * (1 - r), translate: `0 ${(1 - k) * 60 - r * 40}px`}}>
      <div style={{fontWeight: 900, fontSize: gr, lineHeight: '200px', letterSpacing: '-0.05em', color: farbe, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'}}>{text}</div>
      {unter && <div style={{fontWeight: 700, fontSize: 40, lineHeight: '52px', marginTop: 32, color: FARBE.grau}}>{unter}</div>}
    </div>
  );
};
export type Kapitel = {ab: number; a: string; b: string};
/** Kapitel-Titel, zweite Zeile grün hinterlegt. Je Zeile höchstens 18 Zeichen */
export const Titel: React.FC<{s: number; kapitel: Kapitel[]}> = ({s, kapitel}) => {
  let i = 0;
  while (i + 1 < kapitel.length && s >= kapitel[i + 1].ab) i++;
  const ab = i === 0 ? -0.5 : kapitel[i].ab, k = rein(s, ab, 0.35), m = rein(s, i === 0 ? -0.2 : ab + 0.15, 0.4), r = i + 1 < kapitel.length ? weg(s, kapitel[i + 1].ab - 0.14, 0.14) : 0;
  return (
    <div style={{position: 'absolute', left: 64, top: 100, fontFamily: FONT.body, fontWeight: 900, fontSize: 68, lineHeight: 1.14, letterSpacing: '-0.035em', color: FARBE.weiss, opacity: k * (1 - r), translate: `${(1 - k) * -60}px 0`, whiteSpace: 'nowrap'}}>
      {kapitel[i].a}<br />
      <span style={{position: 'relative', display: 'inline-block', padding: '0 16px', marginLeft: -16}}>
        <span style={{position: 'absolute', inset: '2px 0', background: FARBE.neon, borderRadius: 10, transformOrigin: 'left', scale: `${m} 1`}} />
        <span style={{position: 'relative', color: m > 0.5 ? '#04140D' : FARBE.weiss}}>{kapitel[i].b}</span>
      </span>
    </div>
  );
};
const gruppen = (worte: Wort[], ersatz: Record<string, string>) => {
  const out: {worte: Wort[]; s: number; e: number}[] = [];
  let g: Wort[] = [];
  const zu = () => { if (g.length) out.push({worte: g, s: g[0].s, e: g[g.length - 1].e}); g = []; };
  worte.forEach((w, i) => {
    if (g.length && g[0].zeile !== w.zeile) zu();
    if (g.length && [...g, w].reduce((a, x) => a + (ersatz[norm(x.w)] ?? x.w).length + 1, 0) > 21) zu();
    g.push(w);
    if (g.length >= 3 || /[.?!,:]$/.test(w.w) || i === worte.length - 1) zu();
  });
  return out.map((x, i, a) => ({...x, e: i + 1 < a.length ? Math.min(a[i + 1].s - 0.02, x.e + 0.3) : x.e + 0.8}));
};
/** 1–3 Wörter im Takt. gruen/rot = Schlüsselwörter klein geschrieben, ersatz = {fünfzehn: '15'} */
export const Untertitel: React.FC<{s: number; worte: Wort[]; gruen?: string[]; rot?: string[]; ersatz?: Record<string, string>; /** freie Lage und Farbe, ohne Angabe wie immer */ y?: number; g?: number; farbe?: string; akzent?: string; warn?: string; schatten?: string}> = ({s, worte, gruen = [], rot = [], ersatz = {}, y = 1408, g: gr = 74, farbe = FARBE.weiss, akzent = FARBE.neon, warn = FARBE.rot, schatten}) => {
  const alle = React.useMemo(() => gruppen(worte, ersatz), [worte, ersatz]);
  const g = alle.find((x) => s >= x.s - 0.03 && s < x.e);
  if (!g) return null;
  const laenge = g.worte.reduce((a, x) => a + (ersatz[norm(x.w)] ?? x.w).length + 1, 0);
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: y, textShadow: schatten, display: 'flex', whiteSpace: 'nowrap', justifyContent: 'center', gap: 20, fontFamily: FONT.body, fontWeight: 900, fontSize: Math.min(gr, 1650 / laenge), lineHeight: 1.2, letterSpacing: '-0.03em'}}>
      {g.worte.map((w, i) => {
        const k = rein(s, w.s - 0.03, 0.14), n = norm(w.w), punkt = /[.?!,]$/.exec(w.w)?.[0] ?? '';
        return <span key={i} style={{opacity: k, translate: `0 ${(1 - k) * 18}px`, color: gruen.includes(n) ? akzent : rot.includes(n) ? warn : farbe}}>{ersatz[n] ? ersatz[n] + punkt : w.w}</span>;
      })}
    </div>
  );
};
export const Zeichen: React.FC<{s: number}> = ({s}) => <div style={{position: 'absolute', left: 0, right: 0, top: 1570, textAlign: 'center', fontFamily: FONT.body, fontWeight: 800, fontSize: 34, color: 'rgba(244,255,249,0.85)', opacity: rein(s, 0.3, 0.6)}}>finanz<span style={{color: FARBE.neon}}>neo</span></div>;
/** Quelle klein unten. Jede Zahl und jeder Beleg braucht eine */
/** beleg = Aussagen aus quellen.md, die diese Angabe trägt, z. B. „A1 A3“ (wird von „pruefen“ gelesen). Lage, Größe und Farbe frei, ohne Angabe wie immer */
export const Quelle: React.FC<{s: number; ab: number; bis: number; text: string; beleg?: string; y?: number; g?: number; farbe?: string; links?: number; rechts?: number; lage?: 'left' | 'center' | 'right'}> = ({s, ab, bis, text, y = 1522, g = 25, farbe = 'rgba(244,255,249,0.55)', links = 0, rechts = 0, lage = 'center'}) => (s < ab || s > bis + 0.2 ? null : <div style={{position: 'absolute', left: links, right: rechts, top: y, textAlign: lage, fontFamily: FONT.body, fontWeight: 600, fontSize: g, color: farbe, opacity: rein(s, ab, 0.3) * (1 - weg(s, bis, 0.18))}}>{text}</div>);

// ─── Ton ──────────────────────────────────────────────────────────────────────────────────────────────────
export type KlangName = 'tick' | 'pop' | 'whoosh' | 'ding' | 'minus' | 'stempel' | 'schnipp';
/** Geräusch auf ein Bild-Ereignis. Lautstärken: tick 0,16–0,22 · pop/whoosh 0,22–0,30 · ding 0,30–0,40 · stempel 0,45–0,50 */
export const Klang: React.FC<{ab: number; n: KlangName; v?: number}> = ({ab, n, v = 0.3}) => <Sequence from={Math.max(0, Math.round(ab * FPS))} durationInFrames={90} layout="none"><Audio src={staticFile(`kanal/klang/${n}.wav`)} volume={v} /></Sequence>;
/** Stimme plus Musik, die unter der Sprache leiser wird. ordner = reels/<slug> unter public/ */
// musik: eigene Datei pro Short (scripts/kanal/musik.py), sonst die Kanal-Unterlage; pegel hebt die Musik an (1 = normal)
export const Tonspur: React.FC<{ordner: string; worte: Wort[]; musik?: string; pegel?: number}> = ({ordner, worte, musik, pegel = 1}) => <><Audio src={staticFile(`${ordner}/voiceover.wav`)} /><Audio src={staticFile(musik ?? 'kanal/klang/musik.wav')} loop volume={(f) => musikPegel(f / FPS, worte) * pegel} /></>;
export const useSekunde = () => useCurrentFrame() / FPS;
