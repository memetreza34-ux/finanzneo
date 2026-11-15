import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile} from 'remotion';
import {evolvePath, getLength, getPointAtLength, getTangentAtLength} from '@remotion/paths';
import {FONT} from '../fonts';

// ════════════════════════════════════════════════════════════════════════════
//  FINANZNEO-ARSENAL (14.11.2026) — eigenes Design für Erklär- und News-Shorts ohne Moderator
//  Grundlage: Analyse Finanzbär, finanz.lehre, Finanzfluss (docs/FINANZNEO-ARSENAL.md).
//  Bühne dunkel (Arman: „Schwarz empfehlen“) + Kopfzeile wie Börsennews, Infografik-Zone Y 360–1260,
//  ein Wort im Takt, Logo + Quelle unten. Alle Bausteine sind zeitgesteuert: t = aktuelle Sekunde,
//  ab = Startsekunde. Nichts wackelt ohne Grund; Auftritte federn kurz, Zahlen zählen, Linien zeichnen sich.
// ════════════════════════════════════════════════════════════════════════════

export const A = {
  bg: '#070908', karte: '#0F1512', karteRand: '#1E2A24', ink: '#FFFFFF', grau: '#9AA5A0', grauDunkel: '#56615B',
  gruen: '#22C55E', gruenDunkel: '#0F2A1F', gruenText: '#04140C', rot: '#F25C54', gold: '#F5B70A', blau: '#4EA8F2',
  weissKarte: '#F6F7F6', body: FONT.body, titel: FONT.title,
} as const;
export type Ton = 'gruen' | 'rot' | 'weiss' | 'gold' | 'grau' | 'blau';
const TON: Record<Ton, string> = {gruen: A.gruen, rot: A.rot, weiss: A.ink, gold: A.gold, grau: A.grau, blau: A.blau};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
/** 0→1 ab Sekunde `ab`. */
export const auf = (t: number, ab: number, dauer = 0.35) =>
  Number.isFinite(ab) ? interpolate(t, [ab, ab + dauer], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}) : 0;
/** Feder 0→1(+) für Auftritte. */
export const feder = (t: number, ab: number) => (t < ab ? 0 : spring({frame: (t - ab) * 30, fps: 30, config: {damping: 14, stiffness: 180, mass: 0.6}}));
/** sichtbar zwischen ab und bis (mit Aus-Blende). */
export const fenster = (t: number, ab: number, bis = Infinity, aus = 0.25) => auf(t, ab) * (1 - auf(t, bis, aus));
export const zahlDE = (v: number, nachkomma = 0) => v.toLocaleString('de-DE', {minimumFractionDigits: nachkomma, maximumFractionDigits: nachkomma});

// ── Bühne ────────────────────────────────────────────────────────────────────
export const Buehne: React.FC<{
  rubrik?: string; datum?: string; quelle?: string; dim?: number; children: React.ReactNode; ueber?: React.ReactNode; fuss?: boolean;
}> = ({rubrik = 'ERKLÄRT', datum, quelle, dim = 1, children, ueber, fuss = true}) => (
  <AbsoluteFill style={{background: A.bg, fontFamily: A.body, overflow: 'hidden'}}>
    <AbsoluteFill style={{background: 'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px) 0 0/72px 72px, linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px) 0 0/72px 72px'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 34% at 50% 100%, rgba(34,197,94,0.22), rgba(34,197,94,0) 70%)'}} />
    {/* Kopfzeile */}
    <div style={{position: 'absolute', left: 56, right: 56, top: 118, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: A.titel, fontSize: 44, letterSpacing: 1}}>
      <span style={{color: A.ink}}>FINANZNEO <span style={{color: A.gruen}}>· {rubrik}</span></span>
      {datum ? <span style={{color: A.gruen}}>{datum}</span> : null}
    </div>
    <div style={{position: 'absolute', left: 56, right: 56, top: 176, height: 3, background: 'rgba(255,255,255,0.85)'}} />
    <div style={{position: 'absolute', left: 56, width: 240, top: 176, height: 3, background: A.gruen}} />
    <AbsoluteFill style={{opacity: dim}}>{children}</AbsoluteFill>
    {ueber}
    {/* Fuß */}
    {fuss ? <div style={{position: 'absolute', left: '50%', transform: 'translateX(-50%)', top: 1600, display: 'flex', gap: 14, alignItems: 'center', fontWeight: 800, fontSize: 38,
      color: A.ink, background: '#111714', border: '2px solid #1F2A24', borderRadius: 22, padding: '10px 26px'}}>
      <i style={{width: 44, height: 44, borderRadius: '50%', background: A.gruen, display: 'inline-block'}} />FinanzNeo
    </div> : null}
    {quelle && fuss ? <div style={{position: 'absolute', left: 100, right: 100, top: 1690, textAlign: 'center', fontSize: 21, color: A.grauDunkel, fontWeight: 500}}>{quelle}</div> : null}
  </AbsoluteFill>
);

/** Abschnitts-Titel oben in der Infografik-Zone. [Klammern] = grün hinterlegt. */
export const Titel: React.FC<{t: number; ab: number; bis?: number; text: string; y?: number; size?: number; ton?: Ton}> = ({t, ab, bis, text, y = 250, size = 84, ton = 'weiss'}) => {
  const o = fenster(t, ab, bis);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: 56, right: 56, top: y, textAlign: 'center', fontFamily: A.titel, fontSize: size, lineHeight: 1.02, color: TON[ton], letterSpacing: 1,
      opacity: o, transform: `translateY(${(1 - o) * 16}px)`}}>
      {text.split(/(\[[^\]]+\])/).map((s, i) => s.startsWith('[')
        ? <span key={i} style={{background: A.gruen, color: A.gruenText, borderRadius: 10, padding: '0 12px'}}>{s.slice(1, -1)}</span>
        : <span key={i}>{s}</span>)}
    </div>
  );
};

/** Ein Wort im Takt (finanz.lehre), groß, schmal, schräg. */
export type Wort = {t: string; s: number; e: number};
const STOP = new Set(['der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einer', 'und', 'oder', 'aber', 'dann', 'du', 'dir', 'dein', 'deine', 'er', 'sie', 'es',
  'ist', 'sind', 'hat', 'hast', 'haben', 'war', 'wird', 'im', 'in', 'an', 'am', 'auf', 'mit', 'von', 'vom', 'zu', 'zum', 'bei', 'aus', 'als', 'so', 'auch', 'noch', 'nur', 'wie',
  'was', 'wenn', 'sich', 'seit', 'bis', 'für', 'also', 'doch', 'da', 'um', 'man', 'dass', 'ja', 'mal',
  // Auto-QA 15.11.2026: Füllwörter, die im Nvidia-Short groß im Takt standen
  'rund', 'viele', 'sogar', 'lang', 'jetzt', 'dahin', 'bleibt', 'mag', 'gar', 'trifft', 'eben', 'schon', 'sehr', 'mehr']);
const norm = (w: string) => w.toLowerCase().replace(/[^\p{L}\d]/gu, '');
export const WortImTakt: React.FC<{t: number; woerter: Wort[]; bis?: number; y?: number}> = ({t, woerter, bis = Infinity, y = 1360}) => {
  if (t >= bis) return null;
  const g = woerter.filter((w) => w.s <= t && !STOP.has(norm(w.t)));
  const a = g[g.length - 1];
  if (!a || t - a.e > 1.0) return null;
  const o = auf(t, a.s, 0.1);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: A.titel, fontSize: 130, color: A.ink, letterSpacing: 2, whiteSpace: 'nowrap',
      opacity: o, transform: `skewX(-8deg) scale(${0.94 + 0.06 * o})`}}>{a.t.replace(/[.,?!:„“"]+$/, '').replace(/^[„“"]+/, '').toUpperCase()}</div>
  );
};

/** Zeitachse aus Skript schätzen (bis echte Wortzeiten da sind). */
export const schaetzeWoerter = (text: string, tempo = 1): Wort[] => {
  let t = 0.25;
  return text.split(/\s+/).filter(Boolean).map((w) => {
    const d = (0.14 + 0.034 * Math.max(2, norm(w).length) + (/^\d/.test(w) ? 0.2 : 0)) * tempo;
    const r = {t: w, s: t, e: t + d};
    t += d + (/[.?!:]$/.test(w) ? 0.3 : /,$/.test(w) ? 0.13 : 0) * tempo;
    return r;
  });
};
export const cueVon = (w: Wort[]) => (wort: string, n = 0) => {
  const tr = w.filter((x) => norm(x.t) === norm(wort));
  if (!tr[n]) throw new Error(`Cue fehlt: ${wort} #${n}`);
  return tr[n].s;
};

// ── Chips, Zahlen, Karten ────────────────────────────────────────────────────
/** Wert-Schild (finanz.lehre): farbige Pille mit Zahl. */
export const Chip: React.FC<{t: number; ab: number; bis?: number; x: number; y: number; text: string; ton?: Ton; size?: number}> = ({t, ab, bis, x, y, text, ton = 'rot', size = 46}) => {
  const f = feder(t, ab) * (1 - auf(t, bis ?? Infinity));
  if (f <= 0) return null;
  const hell = ton === 'weiss' || ton === 'gold';
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${f})`, background: TON[ton], color: hell ? A.bg : ton === 'gruen' ? A.gruenText : '#FFF',
      fontFamily: A.titel, fontSize: size, padding: '2px 18px', borderRadius: 10, whiteSpace: 'nowrap', boxShadow: `0 0 26px ${TON[ton]}55`}}>{text}</div>
  );
};

/** Große Zahl, zählt hoch (Finanzbär-Schluss / finanz.lehre-Goldzahl). */
export const HeroZahl: React.FC<{t: number; ab: number; bis?: number; von?: number; bis_wert: number; vor?: string; nach?: string; nachkomma?: number; y?: number; size?: number; ton?: Ton; zeile?: string; zaehlDauer?: number}> = ({
  t, ab, bis, von = 0, bis_wert, vor = '', nach = '', nachkomma = 0, y = 560, size = 220, ton = 'gruen', zeile, zaehlDauer = 1,
}) => {
  const o = fenster(t, ab, bis);
  if (o <= 0) return null;
  const k = interpolate(t, [ab, ab + zaehlDauer], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const v = von + (bis_wert - von) * k;
  return (
    <>
      {zeile ? <div style={{position: 'absolute', left: 60, right: 60, top: y - 70, textAlign: 'center', fontFamily: A.titel, fontSize: 52, color: A.grau, opacity: o}}>{zeile}</div> : null}
      <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontWeight: 900, fontSize: size, letterSpacing: -8, color: TON[ton], opacity: o, whiteSpace: 'nowrap',
        textShadow: `0 0 50px ${TON[ton]}66`, transform: `scale(${0.9 + 0.1 * o})`}}>{vor}{zahlDE(v, nachkomma)}{nach}</div>
    </>
  );
};

/** Kachel (Finanzfluss): weiße Karte mit Icon oder Wortmarke + Wert darunter. */
export const Kachel: React.FC<{t: number; ab: number; bis?: number; x: number; y: number; icon?: IconName; marke?: {text: string; farbe: string}; titel?: string; wert?: string; wertTon?: Ton; breite?: number}> = ({
  t, ab, bis, x, y, icon, marke, titel, wert, wertTon = 'weiss', breite = 230,
}) => {
  const f = feder(t, ab) * (1 - auf(t, bis ?? Infinity));
  if (f <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: breite, transform: `translate(-50%, -50%) scale(${f})`, textAlign: 'center'}}>
      <div style={{height: breite * 0.82, borderRadius: 22, background: A.weissKarte, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 16px 40px rgba(0,0,0,0.5)'}}>
        {icon ? <IconSvg name={icon} size={breite * 0.55} /> : null}
        {marke ? <span style={{fontFamily: A.body, fontWeight: 900, fontSize: breite * 0.17, color: marke.farbe, letterSpacing: 1}}>{marke.text}</span> : null}
      </div>
      {titel ? <div style={{marginTop: 10, fontFamily: A.titel, fontSize: 34, color: A.grau}}>{titel}</div> : null}
      {wert ? <div style={{fontFamily: A.titel, fontSize: 52, color: TON[wertTon]}}>{wert}</div> : null}
    </div>
  );
};

/** Pfeil zwischen zwei Punkten, zeichnet sich. */
export const Pfeil: React.FC<{t: number; ab: number; bis?: number; d: string; ton?: Ton; breite?: number; dauer?: number; leuchten?: boolean; gestrichelt?: boolean}> = ({
  t, ab, bis, d, ton = 'weiss', breite = 6, dauer = 0.5, leuchten, gestrichelt,
}) => {
  const p = interpolate(t, [ab, ab + dauer], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)}) * (1 - auf(t, bis ?? Infinity) * 0.999);
  if (p <= 0) return null;
  const len = getLength(d);
  const evo = evolvePath(p, d);
  const pt = getPointAtLength(d, len * p) ?? {x: 0, y: 0};
  const tg = getTangentAtLength(d, Math.max(0.01, len * p - 0.5)) ?? {x: 1, y: 0};
  const w = Math.atan2(tg.y, tg.x);
  const s = breite * 3.2;
  const ecke = (dw: number) => `${pt.x - s * Math.cos(w + dw)},${pt.y - s * Math.sin(w + dw)}`;
  const c = TON[ton];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: 1 - auf(t, bis ?? Infinity)}}>
      <g style={{filter: leuchten ? `drop-shadow(0 0 12px ${c})` : undefined}}>
        <path d={d} stroke={c} strokeWidth={breite} fill="none" strokeLinecap="round" strokeDasharray={gestrichelt ? `${breite * 2.4} ${breite * 2.4}` : evo.strokeDasharray}
          strokeDashoffset={gestrichelt ? 0 : evo.strokeDashoffset} opacity={gestrichelt ? Math.min(1, p * 2) : 1} />
        {p > 0.2 ? <polygon points={`${pt.x},${pt.y} ${ecke(0.45)} ${ecke(-0.45)}`} fill={c} /> : null}
      </g>
    </svg>
  );
};

// ── Charts ───────────────────────────────────────────────────────────────────
/** Linien-Chart mit echten Daten, zeichnet sich bis `fortschritt`. Marken = senkrechte Ereignislinien. */
export const LinienChart: React.FC<{
  t: number; ab: number; bis?: number; daten: number[]; fortschritt: number; min: number; max: number; x0?: number; x1?: number; y0?: number; y1?: number;
  ton?: Ton; achse?: {wert: number; text: string}[]; labels?: {i: number; text: string}[]; marken?: {i: number; ab: number; ton?: Ton; text?: string}[]; endSchild?: {klein: string; wert: string};
  zweite?: {daten: number[]; ton: Ton};
}> = ({t, ab, bis, daten, fortschritt, min, max, x0 = 130, x1 = 880, y0 = 1180, y1 = 640, ton = 'gruen', achse = [], labels = [], marken = [], endSchild, zweite}) => {
  const o = fenster(t, ab, bis);
  if (o <= 0) return null;
  const n = daten.length - 1;
  const px = (i: number) => x0 + ((x1 - x0) * i) / n;
  const py = (v: number) => y0 - ((y0 - y1) * (v - min)) / (max - min);
  const bisI = Math.max(0, Math.min(n, fortschritt * n));
  const wert = (arr: number[], i: number) => {const a = Math.floor(i); const b = Math.min(n, a + 1); return arr[a] + (arr[b] - arr[a]) * (i - a);};
  const pts = (arr: number[]) => {const p: string[] = []; for (let i = 0; i <= Math.floor(bisI); i++) p.push(`${px(i)},${py(arr[i])}`); p.push(`${px(bisI)},${py(wert(arr, bisI))}`); return p.join(' ');};
  const c = TON[ton];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {achse.map((a) => (
          <g key={a.text}><line x1={x0} x2={x1} y1={py(a.wert)} y2={py(a.wert)} stroke="rgba(255,255,255,0.08)" strokeWidth={2} />
            <text x={x0 - 4} y={py(a.wert) - 10} fill={A.grauDunkel} fontSize={24} fontWeight={600} fontFamily={A.body}>{a.text}</text></g>
        ))}
        <line x1={x0} x2={x1} y1={y0} y2={y0} stroke="rgba(255,255,255,0.25)" strokeWidth={2.5} />
        {labels.map((l) => <text key={l.text} x={px(l.i) - 24} y={y0 + 40} fill={A.grauDunkel} fontSize={24} fontWeight={600} fontFamily={A.body}>{l.text}</text>)}
        {marken.filter((m) => t >= m.ab).map((m) => (
          <line key={m.i} x1={px(m.i)} x2={px(m.i)} y1={y1 - 30} y2={y0} stroke={TON[m.ton ?? 'weiss']} strokeWidth={3} strokeDasharray="10 10" opacity={0.7 * auf(t, m.ab)} />
        ))}
        {zweite ? <polyline points={pts(zweite.daten)} stroke={TON[zweite.ton]} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.8} /> : null}
        <polyline points={pts(daten)} stroke={c} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 12px ${c})`}} />
        <circle cx={px(bisI)} cy={py(wert(daten, bisI))} r={14} fill={c} />
      </svg>
      {marken.filter((m) => t >= m.ab && m.text).map((m) => (
        <div key={`t${m.i}`} style={{position: 'absolute', left: px(m.i), top: y1 - 70, transform: 'translateX(-50%)', opacity: auf(t, m.ab), background: m.ton === 'rot' ? A.rot : '#FFF',
          color: m.ton === 'rot' ? '#FFF' : A.bg, fontFamily: A.titel, fontSize: 28, padding: '2px 12px', borderRadius: 8, whiteSpace: 'nowrap'}}>{m.text}</div>
      ))}
      {endSchild ? (
        <div style={{position: 'absolute', left: Math.min(px(bisI) + 24, 820), top: py(wert(daten, bisI)) - 45, borderRadius: 14, padding: '8px 18px', background: A.karte, border: `2.5px solid ${c}`, whiteSpace: 'nowrap'}}>
          <div style={{fontSize: 22, fontWeight: 600, color: c}}>{endSchild.klein}</div>
          <div style={{fontSize: 42, fontWeight: 800, color: A.ink, letterSpacing: -1}}>{endSchild.wert}</div>
        </div>
      ) : null}
    </div>
  );
};

/** Balken-Vergleich mit Werten (finanz.lehre „Was am Ende bleibt“). */
export const Balken: React.FC<{t: number; ab: number; bis?: number; werte: {label: string; wert: number; text: string; ton?: Ton; ab?: number}[]; max: number; y0?: number; hoehe?: number}> = ({
  t, ab, bis, werte, max, y0 = 1180, hoehe = 520,
}) => {
  const o = fenster(t, ab, bis);
  if (o <= 0) return null;
  const n = werte.length;
  const breite = Math.min(220, 760 / n - 40);
  const gap = (900 - n * breite) / (n + 1);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: 90, right: 90, top: y0, height: 3, background: 'rgba(255,255,255,0.25)'}} />
      {werte.map((w, i) => {
        const k = interpolate(t, [w.ab ?? ab, (w.ab ?? ab) + 0.7], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
        const h = (hoehe * w.wert * k) / max;
        const x = 90 + gap + i * (breite + gap);
        const c = TON[w.ton ?? 'gruen'];
        return (
          <React.Fragment key={w.label}>
            <div style={{position: 'absolute', left: x, top: y0 - h, width: breite, height: h, borderRadius: '14px 14px 0 0', background: c, boxShadow: `0 0 30px ${c}44`}} />
            <div style={{position: 'absolute', left: x - 20, width: breite + 40, top: y0 - h - 62, textAlign: 'center', fontFamily: A.titel, fontSize: 50, color: A.ink, opacity: k}}>{w.text}</div>
            <div style={{position: 'absolute', left: x - 30, width: breite + 60, top: y0 + 14, textAlign: 'center', fontFamily: A.titel, fontSize: 30, color: A.grau}}>{w.label}</div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** Tacho (Fear & Greed, Risiko, Stimmung). wert 0–100. */
export const Tacho: React.FC<{t: number; ab: number; bis?: number; wert: number; von?: number; titel?: string; links?: string; rechts?: string; y?: number}> = ({
  t, ab, bis, wert, von = 50, titel, links = 'ANGST', rechts = 'GIER', y = 820,
}) => {
  const o = fenster(t, ab, bis);
  if (o <= 0) return null;
  const v = interpolate(t, [ab + 0.3, ab + 1.3], [von, wert], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const R = 300, cx = 540;
  const seg = ['#E53935', '#F57C00', '#C9CFCB', '#7CCB4E', '#1E9E4A'];
  const bogen = (a0: number, a1: number) => {
    const p = (a: number) => `${cx + R * Math.cos(Math.PI * (1 - a))},${y - R * Math.sin(Math.PI * (1 - a))}`;
    return `M ${p(a0)} A ${R} ${R} 0 0 1 ${p(a1)}`;
  };
  const w = Math.PI * (1 - v / 100);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      {titel ? <div style={{position: 'absolute', left: 0, right: 0, top: y - R - 110, textAlign: 'center', fontFamily: A.titel, fontSize: 52, color: A.ink}}>{titel}</div> : null}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {seg.map((c, i) => <path key={c} d={bogen(i / 5 + 0.005, (i + 1) / 5 - 0.005)} stroke={c} strokeWidth={70} fill="none" />)}
        <line x1={cx} y1={y} x2={cx + (R - 60) * Math.cos(w)} y2={y - (R - 60) * Math.sin(w)} stroke={A.ink} strokeWidth={14} strokeLinecap="round" />
        <circle cx={cx} cy={y} r={26} fill={A.ink} />
      </svg>
      <div style={{position: 'absolute', left: cx - R - 40, top: y + 30, fontFamily: A.titel, fontSize: 30, color: '#E53935'}}>{links}</div>
      <div style={{position: 'absolute', left: cx + R - 20, top: y + 30, fontFamily: A.titel, fontSize: 30, color: '#1E9E4A'}}>{rechts}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: y + 40, textAlign: 'center', fontFamily: A.titel, fontSize: 130, color: v < 40 ? A.rot : v > 60 ? A.gruen : A.ink}}>{Math.round(v)}</div>
    </div>
  );
};

/** Zeitstrahl mit Stationen (Jahre, Phasen). */
export const Zeitstrahl: React.FC<{t: number; ab: number; bis?: number; stationen: {pos: number; oben: string; unten?: string; ab: number; ton?: Ton}[]; y?: number; x0?: number; x1?: number}> = ({
  t, ab, bis, stationen, y = 860, x0 = 130, x1 = 950,
}) => {
  const o = fenster(t, ab, bis);
  if (o <= 0) return null;
  const letzte = Math.max(...stationen.filter((s) => t >= s.ab).map((s) => s.pos), 0);
  const lauf = interpolate(t, [ab, ab + 0.6], [0, 1], clamp) * letzte;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <div style={{position: 'absolute', left: x0, top: y - 8, width: x1 - x0, height: 16, borderRadius: 8, background: '#1C2520'}} />
      <div style={{position: 'absolute', left: x0, top: y - 8, width: (x1 - x0) * lauf, height: 16, borderRadius: 8, background: A.gruen, boxShadow: `0 0 20px ${A.gruen}88`}} />
      {stationen.map((s) => {
        const f = feder(t, s.ab);
        const x = x0 + (x1 - x0) * s.pos;
        return (
          <React.Fragment key={s.oben}>
            <div style={{position: 'absolute', left: x - 20, top: y - 20, width: 40, height: 40, borderRadius: '50%', background: TON[s.ton ?? 'gruen'], border: `6px solid ${A.bg}`, transform: `scale(${f})`}} />
            <div style={{position: 'absolute', left: x - 160, width: 320, top: y - 110, textAlign: 'center', fontFamily: A.titel, fontSize: 56, color: A.ink, opacity: auf(t, s.ab)}}>{s.oben}</div>
            {s.unten ? <div style={{position: 'absolute', left: x - 160, width: 320, top: y + 40, textAlign: 'center', fontFamily: A.titel, fontSize: 32, color: A.grau, opacity: auf(t, s.ab)}}>{s.unten}</div> : null}
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ── Schaubild / Mindmap ──────────────────────────────────────────────────────
export type Knoten = {id: string; x: number; y: number; text: string; unter?: string; icon?: IconName; marke?: {text: string; farbe: string}; ab: number; ton?: Ton; r?: number};
export type Kante = {von: string; nach: string; ab: number; text?: string; ton?: Ton; bogen?: number};
/** Wachsendes Schaubild (finanz.lehre „KI-Geldkreis“) bzw. Mindmap. fokus = ids, die hell bleiben (Rest grau). */
export const Schaubild: React.FC<{t: number; ab: number; bis?: number; knoten: Knoten[]; kanten: Kante[]; fokus?: {ab: number; ids: string[]}}> = ({t, ab, bis, knoten, kanten, fokus}) => {
  const o = fenster(t, ab, bis);
  if (o <= 0) return null;
  const K = Object.fromEntries(knoten.map((k) => [k.id, k]));
  const aktivFokus = fokus && t >= fokus.ab ? fokus.ids : null;
  const hell = (id: string) => (!aktivFokus || aktivFokus.includes(id) ? 1 : 0.22);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      {kanten.map((k) => {
        const a = K[k.von], b = K[k.nach];
        const ra = (a.r ?? 90) + 14, rb = (b.r ?? 90) + 22;
        const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy);
        const sx = a.x + (dx / L) * ra, sy = a.y + (dy / L) * ra, ex = b.x - (dx / L) * rb, ey = b.y - (dy / L) * rb;
        const bo = k.bogen ?? 0;
        const mx = (sx + ex) / 2 - (dy / L) * bo, my = (sy + ey) / 2 + (dx / L) * bo;
        const d = `M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`;
        const f = aktivFokus ? Math.min(hell(k.von), hell(k.nach)) : 1;
        return (
          <div key={`${k.von}-${k.nach}`} style={{position: 'absolute', inset: 0, opacity: f}}>
            <Pfeil t={t} ab={k.ab} d={d} ton={k.ton ?? 'weiss'} breite={5} leuchten={k.ton === 'gruen' || k.ton === 'rot'} />
            {k.text ? <Chip t={t} ab={k.ab + 0.35} x={mx * 0.5 + (sx + ex) / 4} y={my * 0.5 + (sy + ey) / 4} text={k.text} ton={k.ton === 'gruen' ? 'gruen' : k.ton === 'rot' ? 'rot' : 'weiss'} size={30} /> : null}
          </div>
        );
      })}
      {knoten.map((k) => {
        const f = feder(t, k.ab);
        if (f <= 0) return null;
        const r = k.r ?? 90;
        return (
          <div key={k.id} style={{position: 'absolute', left: k.x, top: k.y, transform: `translate(-50%, -50%) scale(${f})`, opacity: hell(k.id), textAlign: 'center'}}>
            <div style={{width: 2 * r, height: 2 * r, margin: '0 auto', borderRadius: '50%', background: k.marke ? A.weissKarte : A.karte, border: `5px solid ${TON[k.ton ?? 'weiss']}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: k.ton && k.ton !== 'weiss' ? `0 0 30px ${TON[k.ton]}55` : '0 12px 30px rgba(0,0,0,0.5)'}}>
              {k.icon ? <IconSvg name={k.icon} size={r * 1.15} /> : null}
              {k.marke ? <span style={{fontFamily: A.body, fontWeight: 900, fontSize: r * 0.36, color: k.marke.farbe}}>{k.marke.text}</span> : null}
              {!k.icon && !k.marke ? <span style={{fontFamily: A.titel, fontSize: r * 0.7, color: A.ink}}>{k.text}</span> : null}
            </div>
            {k.icon || k.marke ? <div style={{marginTop: 8, fontFamily: A.titel, fontSize: 38, color: A.ink, whiteSpace: 'nowrap'}}>{k.text}</div> : null}
            {k.unter ? <div style={{fontFamily: A.body, fontWeight: 700, fontSize: 22, color: A.grau, letterSpacing: 1, whiteSpace: 'nowrap'}}>{k.unter}</div> : null}
          </div>
        );
      })}
    </div>
  );
};

// ── Belege, Bilder, Personen ─────────────────────────────────────────────────
/** Screenshot-Beleg (aus scripts/arsenal-screenshot.mjs) mit grünem Marker über markierte Bereiche (Anteile 0–1 des Bildes). */
export const Beleg: React.FC<{t: number; ab: number; bis?: number; bild: string; x?: number; y: number; breite: number; seitenverh: number; marker?: {x: number; y: number; w: number; h: number; ab: number}[]; quelle: string}> = ({
  t, ab, bis, bild, x, y, breite, seitenverh, marker = [], quelle,
}) => {
  const o = fenster(t, ab, bis);
  if (o <= 0) return null;
  const h = breite / seitenverh;
  return (
    <div style={{position: 'absolute', left: x ?? (1080 - breite) / 2, top: y, width: breite, opacity: o, transform: `translateY(${(1 - o) * 20}px)`}}>
      <div style={{position: 'relative', width: breite, height: h, borderRadius: 14, overflow: 'hidden', background: '#FFF', boxShadow: `0 0 0 3px ${A.gruen}, 0 20px 60px rgba(0,0,0,0.6)`}}>
        <Img src={staticFile(bild)} style={{position: 'absolute', inset: 0, width: breite, height: h}} />
        {marker.map((m, i) => (
          <div key={i} style={{position: 'absolute', left: m.x * breite, top: m.y * h, height: m.h * h, width: m.w * breite * interpolate(t, [m.ab, m.ab + 0.6], [0, 1], clamp),
            background: 'rgba(34,197,94,0.42)', mixBlendMode: 'multiply'}} />
        ))}
      </div>
      <div style={{marginTop: 10, fontSize: 22, fontWeight: 600, color: A.grauDunkel}}>{quelle}</div>
    </div>
  );
};

/** Beleg mit Lupe: erst die ganze Stelle, dann Zoom auf die markierte Zeile und langsames Mitlesen von links nach rechts (Regel: Zeile ≥ 48 px lesbar). */
export const BelegLupe: React.FC<{
  t: number; ab: number; bis?: number; bild: string; seitenverh: number; y: number; breite?: number; hoehe: number;
  marker: {x: number; y: number; w: number; h: number}[]; zeile: number; zoomAb: number; lesen?: number; faktor?: number; quelle: string;
}> = ({t, ab, bis, bild, seitenverh, y, breite = 1000, hoehe, marker, zeile, zoomAb, lesen = 2.2, faktor = 2.2, quelle}) => {
  const o = fenster(t, ab, bis);
  if (o <= 0) return null;
  const h = breite / seitenverh;
  const m = marker[zeile];
  const p = interpolate(t, [zoomAb, zoomAb + 0.6], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const z = 1 + (faktor - 1) * p;
  // Blickpunkt wandert auf der Zeile von links nach rechts (Mitlesen)
  const fx = interpolate(t, [zoomAb + 0.3, zoomAb + 0.3 + lesen], [m.x + 0.22 / faktor, m.x + m.w - 0.22 / faktor], clamp);
  const fy = m.y + m.h / 2;
  const tx = p * (breite / 2 - fx * breite * z);
  const ty = (1 - p) * ((hoehe - h) / 2) + p * (hoehe / 2 - fy * h * z);
  return (
    <div style={{position: 'absolute', left: (1080 - breite) / 2, top: y, width: breite, opacity: o, transform: `translateY(${(1 - o) * 20}px)`}}>
      <div style={{position: 'relative', width: breite, height: hoehe, borderRadius: 18, overflow: 'hidden', background: '#FFF', boxShadow: `0 0 0 3px ${A.gruen}, 0 20px 60px rgba(0,0,0,0.6)`}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: breite, height: h, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${z})`}}>
          <Img src={staticFile(bild)} style={{position: 'absolute', inset: 0, width: breite, height: h}} />
          {marker.map((mk, i) => (
            <div key={i} style={{position: 'absolute', left: mk.x * breite, top: mk.y * h, height: mk.h * h, width: mk.w * breite * interpolate(t, [zoomAb - 0.4, zoomAb + 0.2], [0, 1], clamp),
              background: 'rgba(34,197,94,0.42)', mixBlendMode: 'multiply'}} />
          ))}
        </div>
      </div>
      <div style={{marginTop: 12, fontSize: 26, fontWeight: 600, color: A.grauDunkel}}>{quelle}</div>
    </div>
  );
};

/** Bild-Karte (Foto/Grafik aus dem Netz, nur mit Lizenz) mit Bildnachweis. */
export const BildKarte: React.FC<{t: number; ab: number; bis?: number; bild: string; y: number; breite: number; hoehe: number; nachweis: string; titel?: string; zoom?: boolean}> = ({
  t, ab, bis, bild, y, breite, hoehe, nachweis, titel, zoom = true,
}) => {
  const o = fenster(t, ab, bis);
  if (o <= 0) return null;
  const z = zoom ? interpolate(t, [ab, ab + 6], [1, 1.08], clamp) : 1;
  return (
    <div style={{position: 'absolute', left: (1080 - breite) / 2, top: y, width: breite, opacity: o}}>
      <div style={{width: breite, height: hoehe, borderRadius: 18, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.6)', border: `2px solid ${A.karteRand}`}}>
        <Img src={staticFile(bild)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`}} />
      </div>
      {titel ? <div style={{marginTop: 12, fontFamily: A.titel, fontSize: 40, color: A.ink}}>{titel}</div> : null}
      <div style={{marginTop: 4, fontSize: 20, color: A.grauDunkel}}>{nachweis}</div>
    </div>
  );
};

/** Namenskarte (Person ohne Foto: Initialen; mit Foto nur bei Lizenz). */
export const Person: React.FC<{t: number; ab: number; bis?: number; x: number; y: number; name: string; rolle: string; ton?: Ton; grau?: boolean; bild?: string}> = ({
  t, ab, bis, x, y, name, rolle, ton = 'weiss', grau, bild,
}) => {
  const f = feder(t, ab) * (1 - auf(t, bis ?? Infinity));
  if (f <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${f})`, textAlign: 'center', opacity: grau ? 0.35 : 1}}>
      <div style={{width: 210, height: 210, margin: '0 auto', borderRadius: 26, border: `5px solid ${TON[ton]}`, background: A.karte, overflow: 'hidden', display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontFamily: A.titel, fontSize: 110, color: A.ink, boxShadow: ton !== 'weiss' ? `0 0 30px ${TON[ton]}55` : 'none'}}>
        {bild ? <Img src={staticFile(bild)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /> : name.split(' ').map((w) => w[0]).join('')}
      </div>
      <div style={{fontFamily: A.titel, fontSize: 44, color: A.ink, marginTop: 12}}>{name}</div>
      <div style={{fontWeight: 700, fontSize: 24, color: A.grau, letterSpacing: 2}}>{rolle}</div>
    </div>
  );
};

/** Vergleich zwei Spalten mit Häkchen/Kreuz (finanz.lehre Ehepartner/Kinder, Finanzfluss YES/NO). */
export const Vergleich: React.FC<{t: number; ab: number; bis?: number; links: {titel: string; zeilen: {text: string; gut: boolean; ab: number}[]}; rechts: {titel: string; zeilen: {text: string; gut: boolean; ab: number}[]}; y?: number}> = ({
  t, ab, bis, links, rechts, y = 520,
}) => {
  const o = fenster(t, ab, bis);
  if (o <= 0) return null;
  const Spalte = ({s, x}: {s: typeof links; x: number}) => (
    <div style={{position: 'absolute', left: x, top: y, width: 440, minHeight: 560, borderRadius: 24, background: A.karte, border: `2px solid ${A.karteRand}`, padding: '28px 26px'}}>
      <div style={{fontFamily: A.titel, fontSize: 52, color: A.ink, textAlign: 'center', marginBottom: 18}}>{s.titel}</div>
      {s.zeilen.map((z) => (
        <div key={z.text} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 18, opacity: auf(t, z.ab), transform: `translateX(${(1 - auf(t, z.ab)) * 20}px)`}}>
          <IconSvg name={z.gut ? 'haken' : 'kreuz'} size={52} />
          <span style={{fontSize: 34, fontWeight: 700, color: A.ink}}>{z.text}</span>
        </div>
      ))}
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Spalte s={links} x={80} />
      <Spalte s={rechts} x={560} />
    </div>
  );
};

/** Nummerierte Schritte (Anleitung). */
export const Schritte: React.FC<{t: number; ab: number; bis?: number; schritte: {text: string; ab: number; zusatz?: string}[]; y?: number}> = ({t, ab, bis, schritte, y = 540}) => {
  const o = fenster(t, ab, bis);
  if (o <= 0) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      {schritte.map((s, i) => {
        const a = auf(t, s.ab);
        return (
          <div key={s.text} style={{position: 'absolute', left: 90, right: 90, top: y + i * 150, height: 124, borderRadius: 22, background: A.karte, border: `2px solid ${a > 0.9 ? A.gruen : A.karteRand}`,
            display: 'flex', alignItems: 'center', gap: 26, padding: '0 30px', opacity: a, transform: `translateX(${(1 - a) * 30}px)`}}>
            <span style={{width: 70, height: 70, borderRadius: '50%', background: A.gruenDunkel, border: `3px solid ${A.gruen}`, color: A.gruen, fontFamily: A.titel, fontSize: 46,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>{i + 1}</span>
            <span style={{fontSize: 40, fontWeight: 800, color: A.ink}}>{s.text}{s.zusatz ? <span style={{color: A.gruen}}> · {s.zusatz}</span> : null}</span>
          </div>
        );
      })}
    </div>
  );
};

/** Folgen-Karte (CTA): springt von „+ FOLGEN“ auf „GEFOLGT“. */
export const FolgenKarte: React.FC<{t: number; ab: number; y?: number}> = ({t, ab, y = 640}) => {
  const f = feder(t, ab);
  if (f <= 0) return null;
  const gefolgt = t > ab + 1.1;
  return (
    <div style={{position: 'absolute', left: 540, top: y, transform: `translate(-50%, -50%) scale(${f})`, width: 640, height: 190, borderRadius: 24, background: A.karte,
      border: `3px solid ${A.gruen}`, display: 'flex', alignItems: 'center', gap: 30, padding: '0 34px', boxShadow: `0 0 50px ${A.gruen}33`}}>
      <div style={{width: 120, height: 120, borderRadius: '50%', background: A.gruen, flex: 'none'}} />
      <div>
        <div style={{fontWeight: 900, fontSize: 52, color: A.ink}}>finanzneo</div>
        <div style={{marginTop: 8, display: 'inline-block', padding: '6px 26px', borderRadius: 999, background: gefolgt ? '#2A332E' : A.gruen, color: gefolgt ? A.grau : A.gruenText,
          fontFamily: A.titel, fontSize: 38}}>{gefolgt ? 'GEFOLGT ✓' : '+ FOLGEN'}</div>
      </div>
    </div>
  );
};

/** Schluss (Finanzbär): alles abdunkeln (über Buehne dim), Zeile + riesige Zahl. */
export const SchlussZahl: React.FC<{t: number; ab: number; zeile: string; zahl: string; ton?: Ton; unter?: string; size?: number}> = ({t, ab, zeile, zahl, ton = 'gruen', unter, size = 230}) => {
  const o = auf(t, ab + 0.1, 0.45);
  if (o <= 0) return null;
  return (
    <>
      <div style={{position: 'absolute', left: 60, right: 60, top: 600, textAlign: 'center', fontSize: 46, fontWeight: 700, color: A.ink, opacity: o}}>{zeile}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 670 + (230 - size) / 2, textAlign: 'center', fontSize: size, fontWeight: 900, letterSpacing: -8, color: TON[ton],
        textShadow: `0 0 50px ${TON[ton]}73`, opacity: o, transform: `scale(${0.92 + 0.08 * o})`, whiteSpace: 'nowrap'}}>{zahl}</div>
      {unter ? <div style={{position: 'absolute', left: 90, right: 90, top: 980, textAlign: 'center', fontSize: 42, fontWeight: 700, color: A.grau, opacity: auf(t, ab + 0.7)}}>{unter}</div> : null}
    </>
  );
};

// ── Icons: flach, dicke schwarze Kontur, eigene Zeichnung (keine fremden Assets) ──
export type IconName = 'lupe' | 'frage' | 'runter' | 'hoch' | 'chip' | 'bank' | 'haus' | 'geld' | 'muenzen' | 'uhr' | 'warn' | 'haken' | 'kreuz' | 'schloss' |
  'kalender' | 'globus' | 'person' | 'korb' | 'staat' | 'blitz' | 'kerze';
const K = '#111';
const ICON: Record<IconName, React.ReactNode> = {
  lupe: (<><circle cx="42" cy="42" r="28" fill="#7CD3F7" stroke={K} strokeWidth="7" /><path d="M30 34a14 14 0 0 1 14-10" stroke="#FFF" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M63 63 L88 88" stroke={K} strokeWidth="16" strokeLinecap="round" /><path d="M63 63 L88 88" stroke="#D9443B" strokeWidth="8" strokeLinecap="round" /></>),
  frage: (<><path d="M30 34c0-14 10-22 22-22s22 8 22 20c0 16-20 16-20 32" fill="none" stroke={K} strokeWidth="18" strokeLinecap="round" />
    <path d="M30 34c0-14 10-22 22-22s22 8 22 20c0 16-20 16-20 32" fill="none" stroke="#F5C518" strokeWidth="9" strokeLinecap="round" /><circle cx="54" cy="84" r="9" fill="#F5C518" stroke={K} strokeWidth="5" /></>),
  runter: (<><path d="M12 22 L40 50 L56 36 L84 70" fill="none" stroke={K} strokeWidth="18" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M12 22 L40 50 L56 36 L84 70" fill="none" stroke="#E53935" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" /><path d="M62 80 L92 80 L92 50 Z" fill="#E53935" stroke={K} strokeWidth="6" strokeLinejoin="round" /></>),
  hoch: (<><path d="M12 78 L40 50 L56 64 L84 30" fill="none" stroke={K} strokeWidth="18" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M12 78 L40 50 L56 64 L84 30" fill="none" stroke="#2BB24C" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" /><path d="M62 20 L92 20 L92 50 Z" fill="#2BB24C" stroke={K} strokeWidth="6" strokeLinejoin="round" /></>),
  chip: (<><rect x="24" y="24" width="52" height="52" rx="8" fill="#3BB54A" stroke={K} strokeWidth="7" /><rect x="38" y="38" width="24" height="24" rx="4" fill="#1D1D1D" />
    {[32, 44, 56, 68].map((v) => <path key={v} d={`M${v} 24 V12 M${v} 76 V88 M24 ${v} H12 M76 ${v} H88`} stroke={K} strokeWidth="6" strokeLinecap="round" />)}</>),
  bank: (<><path d="M8 38 L50 12 L92 38 Z" fill="#E9EEF2" stroke={K} strokeWidth="6" strokeLinejoin="round" />
    {[22, 40, 60, 78].map((v) => <rect key={v} x={v - 5} y="42" width="10" height="34" fill="#E9EEF2" stroke={K} strokeWidth="5" />)}<rect x="8" y="78" width="84" height="12" rx="2" fill="#C9D3DA" stroke={K} strokeWidth="6" /></>),
  haus: (<><path d="M12 48 L50 14 L88 48" fill="none" stroke={K} strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" /><rect x="22" y="44" width="56" height="44" fill="#F7D774" stroke={K} strokeWidth="6" />
    <rect x="42" y="62" width="16" height="26" fill="#C0392B" stroke={K} strokeWidth="5" /></>),
  geld: (<><rect x="8" y="26" width="84" height="48" rx="8" fill="#7DCB79" stroke={K} strokeWidth="6" /><circle cx="50" cy="50" r="13" fill="#B9E6B1" stroke={K} strokeWidth="5" />
    <path d="M50 42 V58" stroke={K} strokeWidth="5" strokeLinecap="round" /></>),
  muenzen: (<>{[70, 56, 42].map((yy) => <ellipse key={yy} cx="42" cy={yy} rx="28" ry="10" fill="#F5C518" stroke={K} strokeWidth="5" />)}<circle cx="70" cy="40" r="20" fill="#F5C518" stroke={K} strokeWidth="6" />
    <text x="70" y="49" textAnchor="middle" fontSize="26" fontWeight="900" fill={K}>€</text></>),
  uhr: (<><circle cx="50" cy="50" r="38" fill="#FFF" stroke={K} strokeWidth="7" /><path d="M50 26 V50 L66 60" stroke={K} strokeWidth="7" fill="none" strokeLinecap="round" /></>),
  warn: (<><path d="M50 10 L92 86 H8 Z" fill="#F5C518" stroke={K} strokeWidth="7" strokeLinejoin="round" /><path d="M50 36 V60" stroke={K} strokeWidth="9" strokeLinecap="round" /><circle cx="50" cy="73" r="5" fill={K} /></>),
  haken: (<><circle cx="50" cy="50" r="40" fill="#2BB24C" stroke={K} strokeWidth="6" /><path d="M30 52 L44 66 L72 36" stroke="#FFF" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" /></>),
  kreuz: (<><circle cx="50" cy="50" r="40" fill="#E53935" stroke={K} strokeWidth="6" /><path d="M34 34 L66 66 M66 34 L34 66" stroke="#FFF" strokeWidth="10" strokeLinecap="round" /></>),
  schloss: (<><path d="M32 46 V32 a18 18 0 0 1 36 0 V46" fill="none" stroke={K} strokeWidth="8" /><rect x="20" y="44" width="60" height="44" rx="8" fill="#F5C518" stroke={K} strokeWidth="6" />
    <circle cx="50" cy="64" r="6" fill={K} /></>),
  kalender: (<><rect x="12" y="20" width="76" height="68" rx="8" fill="#FFF" stroke={K} strokeWidth="6" /><rect x="12" y="20" width="76" height="20" rx="6" fill="#E53935" stroke={K} strokeWidth="6" />
    <path d="M30 12 V28 M70 12 V28" stroke={K} strokeWidth="7" strokeLinecap="round" />{[54, 72].map((yy) => [30, 50, 70].map((xx) => <rect key={`${xx}${yy}`} x={xx - 6} y={yy - 6} width="12" height="10" rx="2" fill="#C9D3DA" />))}</>),
  globus: (<><circle cx="50" cy="50" r="38" fill="#7CD3F7" stroke={K} strokeWidth="6" /><path d="M30 30 q12 6 8 18 q-6 8 4 16 M62 22 q-4 12 8 16 q10 4 6 18" fill="#7DCB79" stroke={K} strokeWidth="4" /></>),
  person: (<><circle cx="50" cy="34" r="18" fill="#F2C9A0" stroke={K} strokeWidth="6" /><path d="M16 90 q0-30 34-30 q34 0 34 30 Z" fill="#4EA8F2" stroke={K} strokeWidth="6" strokeLinejoin="round" /></>),
  korb: (<><path d="M14 40 H86 L76 86 H24 Z" fill="#E0A85A" stroke={K} strokeWidth="6" strokeLinejoin="round" /><path d="M30 40 L40 14 M70 40 L60 14" stroke={K} strokeWidth="6" strokeLinecap="round" />
    {[[34, 30, '#E53935'], [50, 26, '#4EA8F2'], [66, 30, '#2BB24C']].map(([x, yy, c]) => <rect key={String(c)} x={Number(x) - 7} y={Number(yy)} width="14" height="14" fill={String(c)} stroke={K} strokeWidth="4" />)}</>),
  staat: (<><path d="M14 36 L50 14 L86 36 Z" fill="#E9EEF2" stroke={K} strokeWidth="6" strokeLinejoin="round" /><rect x="18" y="38" width="64" height="40" fill="#E9EEF2" stroke={K} strokeWidth="6" />
    <path d="M50 4 V14" stroke={K} strokeWidth="4" /><rect x="50" y="4" width="16" height="10" fill="#F5C518" stroke={K} strokeWidth="3" /><rect x="10" y="78" width="80" height="12" fill="#C9D3DA" stroke={K} strokeWidth="6" /></>),
  blitz: (<path d="M56 6 L22 56 H46 L38 94 L78 40 H54 Z" fill="#F5C518" stroke={K} strokeWidth="6" strokeLinejoin="round" />),
  kerze: (<><path d="M30 20 V80 M70 30 V90" stroke={K} strokeWidth="5" /><rect x="20" y="32" width="20" height="36" fill="#2BB24C" stroke={K} strokeWidth="5" /><rect x="60" y="44" width="20" height="34" fill="#E53935" stroke={K} strokeWidth="5" /></>),
};
export const ICON_NAMEN = Object.keys(ICON) as IconName[];
export const IconSvg: React.FC<{name: IconName; size: number}> = ({name, size}) => (
  <svg viewBox="0 0 100 100" width={size} height={size} style={{overflow: 'visible'}}>{ICON[name]}</svg>
);
/** Icon frei platziert mit Auftritt. */
export const Icon: React.FC<{t: number; ab: number; bis?: number; name: IconName; x: number; y: number; size?: number}> = ({t, ab, bis, name, x, y, size = 220}) => {
  const f = feder(t, ab) * (1 - auf(t, bis ?? Infinity));
  if (f <= 0) return null;
  return <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, transform: `scale(${f}) rotate(${(1 - Math.min(1, f)) * -12}deg)`}}><IconSvg name={name} size={size} /></div>;
};

// ════════════════════════════════════════════════════════════════════════════
//  STORY-KARTE (14.11.2026, Arman: „man hat keinen Durchblick“)
//  Der ganze Short liegt auf EINER großen Karte aus Tafeln (je 1080 × 1250, Weltkoordinaten).
//  Eine Kamera fährt von Tafel zu Tafel (kurzer Zoom-Dip = man sieht, wo man ist),
//  am Ende zoomt sie ganz raus: Überblick über die ganze Geschichte.
// ════════════════════════════════════════════════════════════════════════════
export const TAFEL = {w: 1080, h: 1250, abstandX: 300, abstandY: 760, zoom: 0.92, fokusY: 636} as const;
export type TafelPos = {spalte: number; zeile: number};
export const tafelXY = (p: TafelPos) => ({x: p.spalte * (TAFEL.w + TAFEL.abstandX), y: p.zeile * (TAFEL.h + TAFEL.abstandY)});

/** Kamera-Stationen: ab Sekunde `ab` auf Tafel `tafel` (oder Überblick über alle). */
export type Station = {ab: number; tafel?: TafelPos; ueberblick?: {spalten: number; zeilen: number}};
const kameraZiel = (s: Station) => {
  if (s.ueberblick) {
    const bw = s.ueberblick.spalten * TAFEL.w + (s.ueberblick.spalten - 1) * TAFEL.abstandX;
    const bh = s.ueberblick.zeilen * TAFEL.h + (s.ueberblick.zeilen - 1) * TAFEL.abstandY;
    const z = Math.min(1000 / bw, 1050 / bh);
    return {cx: bw / 2, cy: bh / 2, z};
  }
  const {x, y} = tafelXY(s.tafel!);
  return {cx: x + TAFEL.w / 2, cy: y + TAFEL.fokusY, z: TAFEL.zoom};
};
/** Kamerafahrt: Bewegung dauert `fahrt` s, mit Zoom-Dip auf `dip` in der Mitte; Unschärfe nach Tempo. */
export const Kamera: React.FC<{t: number; stationen: Station[]; fahrt?: number; dip?: number; children: React.ReactNode}> = ({t, stationen, fahrt = 0.75, dip = 0.62, children}) => {
  let i = 0;
  for (let k = 0; k < stationen.length; k++) if (t >= stationen[k].ab) i = k;
  const ziel = kameraZiel(stationen[i]);
  const vorher = i > 0 ? kameraZiel(stationen[i - 1]) : ziel;
  const p = i > 0 ? interpolate(t, [stationen[i].ab, stationen[i].ab + fahrt], [0, 1], {...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1)}) : 1;
  const cx = vorher.cx + (ziel.cx - vorher.cx) * p;
  const cy = vorher.cy + (ziel.cy - vorher.cy) * p;
  const zBasis = vorher.z + (ziel.z - vorher.z) * p;
  const istDip = !stationen[i].ueberblick && i > 0 && !stationen[i - 1].ueberblick;
  const z = istDip ? zBasis * (1 - (1 - dip) * Math.sin(Math.PI * p)) : zBasis;
  const tempo = i > 0 && p < 1 ? Math.sin(Math.PI * p) : 0;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${540 - cx * z}px, ${775 - cy * z}px) scale(${z})`,
        filter: tempo > 0.05 ? `blur(${(tempo * 3).toFixed(2)}px)` : undefined}}>
        {children}
      </div>
    </AbsoluteFill>
  );
};

/** Eine Tafel der Story-Karte. Kinder benutzen dieselben Koordinaten wie ein normaler Bildschirm (1080 breit, Inhalt Y 230–1230). */
export const Tafel: React.FC<{pos: TafelPos; nr: number; label: string; aktiv: boolean; children: React.ReactNode}> = ({pos, nr, label, aktiv, children}) => {
  const {x, y} = tafelXY(pos);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: TAFEL.w, height: TAFEL.h, borderRadius: 48, background: 'rgba(16,24,20,0.72)',
      border: `4px solid ${aktiv ? 'rgba(34,197,94,0.55)' : 'rgba(255,255,255,0.08)'}`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 44, top: 120, fontFamily: A.titel, fontSize: 64, color: aktiv ? A.gruen : A.grauDunkel, letterSpacing: 2}}>
        {String(nr).padStart(2, '0')} · {label}
      </div>
      <div style={{position: 'absolute', left: 0, top: -30, width: 1080, height: 1300}}>{children}</div>
    </div>
  );
};

/** Verbindungspfeil zwischen zwei Tafeln (Story-Pfad), zeichnet sich, wenn die Kamera weiterfährt. */
export const TafelPfad: React.FC<{t: number; ab: number; von: TafelPos; nach: TafelPos}> = ({t, ab, von, nach}) => {
  const a = tafelXY(von), b = tafelXY(nach);
  const horizontal = von.zeile === nach.zeile;
  const rechts = nach.spalte > von.spalte;
  const sx = horizontal ? (rechts ? a.x + TAFEL.w : a.x) : a.x + TAFEL.w / 2;
  const sy = horizontal ? a.y + TAFEL.h / 2 : a.y + TAFEL.h;
  const ex = horizontal ? (rechts ? b.x : b.x + TAFEL.w) : b.x + TAFEL.w / 2;
  const ey = horizontal ? b.y + TAFEL.h / 2 : b.y;
  const p = interpolate(t, [ab - 0.1, ab + 0.5], [0, 1], clamp);
  if (p <= 0) return null;
  const mx = sx + (ex - sx) * p, my = sy + (ey - sy) * p;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <line x1={sx} y1={sy} x2={mx} y2={my} stroke={A.gruen} strokeWidth={14} strokeLinecap="round" style={{filter: `drop-shadow(0 0 16px ${A.gruen})`}} />
      <circle cx={mx} cy={my} r={20} fill={A.gruen} />
    </svg>
  );
};
