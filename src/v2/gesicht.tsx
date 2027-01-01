import React from 'react';
import {Form, rund, useStil, useUid} from './form';
import {c01, mix, P, ton} from './rechnen';

// V2-WERKZEUGE: Gesichter. Alles stufenlos einstellbar, damit kein Gesicht dem nächsten gleicht. Übersicht: docs/V2-WERKZEUGE.md
// <Antlitz> geht auch ohne Kopf auf Gegenstände. Ein Gesicht ist nie Pflicht.

/** Stufenlose Miene. bogen −1 traurig … 1 froh, auf 0 zu … 1 offen, lid 0 weit offen … 1 zu, braue = [Höhe, Neigung in Grad] */
export type Miene = {blick: P; lid: number; lidU: number; braueL: P; braueR: P; bogen: number; auf: number; breit: number; schief: number; zaehne: number};
export const RUHE: Miene = {blick: [0, 0], lid: 0.16, lidU: 0, braueL: [0, 0], braueR: [0, 0], bogen: 0.15, auf: 0, breit: 1, schief: 0, zaehne: 0};
/** Startpunkte zum Abwandeln und Mischen, keine vollständige Liste */
export const MIENEN: Record<string, Miene> = {
  ruhig: RUHE, froh: {...RUHE, bogen: 0.8, lidU: 0.2}, lacht: {...RUHE, bogen: 0.9, auf: 0.7, zaehne: 1, lidU: 0.35, braueL: [0.3, 0], braueR: [0.3, 0]},
  skeptisch: {...RUHE, bogen: -0.1, schief: 0.6, lid: 0.42, braueL: [-0.2, 10], braueR: [0.8, -8], breit: 0.8}, erschrocken: {...RUHE, lid: 0, bogen: -0.15, auf: 0.8, breit: 0.5, braueL: [0.9, -12], braueR: [0.9, -12]},
  sorge: {...RUHE, bogen: -0.6, lid: 0.25, braueL: [0.3, -20], braueR: [0.3, -20], breit: 0.75}, wut: {...RUHE, bogen: -0.5, lid: 0.35, lidU: 0.2, braueL: [-0.5, 22], braueR: [-0.5, 22], zaehne: 1, auf: 0.25}, muede: {...RUHE, bogen: -0.1, lid: 0.62, braueL: [-0.1, -6], braueR: [-0.1, -6]},
};
/** Leise Mimik für erwachsene Gesichter: klein, oft ungleich auf beiden Seiten. Wirkt am besten, wenn der Blick etwas im Bild trifft (blickAuf) */
export const LEISE: Record<string, Miene> = {
  aufmerksam: {...RUHE, lid: 0.04, bogen: 0.2, schief: 0.08, braueL: [0.3, -3], braueR: [0.5, -5]}, freundlich: {...RUHE, bogen: 0.78, lid: 0.12, lidU: 0.3, schief: 0.08, breit: 1.12, braueL: [0.25, -3], braueR: [0.25, -3]}, zweifelt: {...RUHE, bogen: -0.3, schief: 0.5, lid: 0.26, breit: 0.8, blick: [0.35, 0], braueL: [-0.4, 14], braueR: [0.95, -9]},
  ueberrascht: {...RUHE, lid: -0.14, bogen: 0, auf: 0.5, breit: 0.56, braueL: [1, -7], braueR: [1.1, -7]}, bedrueckt: {...RUHE, bogen: -0.68, lid: 0.3, blick: [-0.15, 0.6], braueL: [0.35, -24], braueR: [0.3, -24], breit: 0.8}, konzentriert: {...RUHE, bogen: -0.08, lid: 0.2, lidU: 0.3, breit: 0.68, braueL: [-0.5, 15], braueR: [-0.45, 15]},
  erleichtert: {...RUHE, bogen: 0.7, auf: 0.14, lid: 0.34, lidU: 0.2, braueL: [0.6, -14], braueR: [0.6, -14], breit: 0.95}, verschmitzt: {...RUHE, bogen: 0.55, schief: -0.6, lid: 0.18, lidU: 0.3, blick: [-0.45, 0], braueL: [0.75, -6], braueR: [-0.15, 8]},
  begeistert: {...RUHE, bogen: 0.9, auf: 0.55, zaehne: 1, lid: 0, lidU: 0.22, breit: 1.1, braueL: [0.7, -5], braueR: [0.7, -5]}, erklaert: {...RUHE, bogen: 0.3, auf: 0.3, zaehne: 0.6, lid: 0.05, breit: 0.85, braueL: [0.3, -4], braueR: [0.65, -6]}, genervt: {...RUHE, bogen: -0.42, schief: -0.2, lid: 0.42, blick: [0.7, -0.25], breit: 0.85, braueL: [-0.2, 5], braueR: [-0.1, 5]},
};
/** Gesichtsformen als Maße, zum Mischen und Abwandeln: {...FORMEN.herz, haut: …}. Keine Typen mit festem Charakter */
export const FORMEN: Record<'oval' | 'rund' | 'kantig' | 'herz' | 'lang' | 'birne' | 'schmal', Partial<Person>> = {
  oval: {b: 0.94, h: 1.04, kiefer: 0.45, kinn: 0.4, wangen: 0.2, stirn: 0.1}, rund: {b: 1.06, h: 0.92, kiefer: 0.72, kinn: 0.05, wangen: 1, stirn: 0.2, ab: 47, nase: {lang: 0.2, breit: 0.5}}, kantig: {b: 1, h: 1.02, kiefer: 0.98, kinn: -0.25, wangen: 0, stirn: 0.5, nase: {lang: 0.6, breit: 0.55}, brauen: 1.35, ab: 44},
  herz: {b: 0.98, h: 1, kiefer: 0.18, kinn: 0.75, wangen: 0.7, stirn: 0.35, ab: 48, nase: {lang: 0.25, breit: 0.2}}, lang: {b: 0.84, h: 1.14, kiefer: 0.55, kinn: 0.3, wangen: 0, stirn: 0.25, ab: 42, nase: {lang: 0.95, breit: 0.35}, mundY: 80}, birne: {b: 0.98, h: 0.98, kiefer: 1.12, kinn: 0, wangen: 0.9, stirn: -0.35, nase: {lang: 0.4, breit: 0.8}, brauen: 0.8}, schmal: {b: 0.82, h: 1.02, kiefer: 0.3, kinn: 0.65, wangen: 0.35, stirn: 0, ab: 41, nase: {lang: 0.55, breit: 0.1}, brauen: 0.75},
};
/** Eine kräftige Miene abschwächen: 0 = ruhig … 1 = voll */
export const gedaempft = (m: Partial<Miene>, k = 0.5): Miene => mische(RUHE, {...RUHE, ...m}, k);
/** Kopf und Augen zu einem Punkt im Bild drehen. kopfH = Kopfhöhe in px. Die Augen gehen weiter als der Kopf, wie bei echten Menschen */
export const blickAuf = (kopf: P, ziel: P, kopfH: number): {blick: P; dreh: number; neig: number} => { const dx = (ziel[0] - kopf[0]) / kopfH, dy = (ziel[1] - kopf[1]) / kopfH, l = Math.hypot(dx, dy) || 1, k = Math.min(1, l / 1.2); return {blick: [(dx / l) * k, (dy / l) * k], dreh: (dx / l) * k * 0.6, neig: (dx / l) * (dy / l) * k * 9}; };
type Zahlen = number | Zahlen[] | {[k: string]: Zahlen};
/** Zwei Mienen, Griffe oder Posen mischen: so bewegt sich ein Ausdruck, statt umzuspringen */
export const mische = <T,>(a: T, b: T, k: number): T => {
  const m = (x: Zahlen, y: Zahlen): Zahlen => (typeof x === 'number' && typeof y === 'number' ? mix(x, y, k) : Array.isArray(x) && Array.isArray(y) ? x.map((v, i) => m(v, y[i])) : typeof x === 'object' && typeof y === 'object' && x && y ? Object.fromEntries(Object.entries({...x, ...y}).map(([n]) => { const [u, v] = [(x as Record<string, Zahlen>)[n], (y as Record<string, Zahlen>)[n]]; return [n, u === undefined ? v : v === undefined ? u : m(u, v)]; })) : k < 0.5 ? x : y);
  return m(a as Zahlen, b as Zahlen) as T;
};

/** voll = V2-Auge mit Lid, mandel = kleiner und erwachsener, punkt = nur Pupille, ruhig = erwachsen gezeichnet: kleines Auge, Iris halb unter dem Lid */
export type AugenArt = 'voll' | 'mandel' | 'punkt' | 'ruhig';
export const Auge: React.FC<{art?: AugenArt; r?: number; blick?: P; lid?: number; lidU?: number; iris?: string; haut: string; strich?: string; /** nur ruhig: −1 linkes, 1 rechtes Auge */ seite?: 1 | -1}> = ({art = 'voll', r = 28, blick = [0, 0], lid = 0.12, lidU = 0, iris = '#4A6B5A', haut, strich, seite = 1}) => {
  const id = useUid(), k = strich ?? useStil().kontur ?? '#1A1512', h = art === 'mandel' ? r * 0.62 : r * 1.1, x = blick[0] * r * 0.42, y = blick[1] * h * 0.36;
  if (art === 'ruhig') {
    const H = r * 0.66, l: P = [-r, H * 0.3], q: P = [r, -H * 0.02], cu = mix(-H * 2.95, H * 1.1, lid), cl = H * 1.95 - lidU * H * 1.6, oben = `M${l}Q${-r * 0.05} ${cu} ${q}`, S = ton(haut, -0.4), zu = lid > 0.8;
    return <g transform={`scale(${seite} 1)`}>
      {!zu && <><clipPath id={id}><path d={`${oben}Q${r * 0.05} ${cl} ${l}Z`} /></clipPath><path d={`${oben}Q${r * 0.05} ${cl} ${l}Z`} fill="#FBF6EE" /><g clipPath={`url(#${id})`}><g transform={`translate(${blick[0] * seite * r * 0.4} ${-H * 0.1 + blick[1] * H * 0.5})`}><circle r={r * 0.6} fill={ton(iris, -0.35)} /><circle r={r * 0.51} cy={r * 0.06} fill={ton(iris, 0.08)} /><circle r={r * 0.3} fill="#14100E" /><circle cx={r * 0.21 * seite} cy={-r * 0.22} r={r * 0.17} fill="white" /><circle cx={-r * 0.2 * seite} cy={r * 0.24} r={r * 0.08} fill="white" opacity={0.7} /></g><path d={`${oben}V${-H * 3}H${-r}Z`} transform={`translate(0 ${H * 0.26})`} fill="#1A1512" opacity={0.13} /></g><path d={`M${-r * 0.5} ${mix(H * 0.3, cl, 0.5) - H * 0.02}Q${r * 0.1} ${mix(H * 0.3, cl, 0.62)} ${r * 0.8} ${H * 0.34}`} stroke={S} strokeWidth={r * 0.12} fill="none" strokeLinecap="round" opacity={0.7} /></>}
      <path d={zu ? `M${-r} ${H * 0.3}Q0 ${H * 1.15} ${r} ${H * 0.1}` : `${oben}l${r * 0.16} ${-r * 0.1}`} stroke={k} strokeWidth={r * 0.27} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${-r * 0.72} ${cu * 0.5 - H * 0.12}Q${0} ${cu * 0.62 - H * 0.95} ${r * 0.98} ${cu * 0.34 - H * 0.35}`} stroke={S} strokeWidth={r * 0.11} fill="none" strokeLinecap="round" opacity={0.6 * c01(1 - lid * 1.6)} />
    </g>;
  }
  if (lid > 0.93) return <path d={`M${-r} 2Q0 ${h * 0.55} ${r} 2`} stroke={k} strokeWidth={r * 0.24} fill="none" strokeLinecap="round" />;
  if (art === 'punkt') return <ellipse cx={blick[0] * r * 0.3} cy={blick[1] * r * 0.3} rx={r * 0.3} ry={r * 0.44 * (1 - lid * 0.8)} fill={k} />;
  const u = art === 'mandel' ? `M${-r} ${h * 0.12}Q${-r * 0.3} ${-h * 1.25} ${r * 0.35} ${-h * 0.85}Q${r * 0.8} ${-h * 0.6} ${r} ${h * 0.05}Q${r * 0.2} ${h * 1.05} ${-r} ${h * 0.12}Z` : `M${-r} 0A${r} ${h} 0 1 1 ${r} 0A${r} ${h} 0 1 1 ${-r} 0Z`, p = art === 'mandel' ? h * 0.78 : r * 0.56;
  return (
    <g>
      <clipPath id={id}><path d={u} /></clipPath><path d={u} fill="#FFFDF8" />
      <g clipPath={`url(#${id})`}>
        <circle cx={x} cy={y} r={p} fill={iris} /><circle cx={x} cy={y} r={p * 0.58} fill={ton(k.startsWith('#') ? k : '#1A1512', -0.2)} /><circle cx={x + p * 0.34} cy={y - p * 0.38} r={p * 0.28} fill="white" />
        <path d={`M${-r - 4} ${-h * 1.4}H${r + 4}V${h * (-1.1 + lid * 2.2)}Q0 ${h * (-1.42 + lid * 2.5)} ${-r - 4} ${h * (-1.1 + lid * 2.2)}Z`} fill={haut} stroke={k} strokeWidth={r * 0.17} />
        {lidU > 0 && <path d={`M${-r - 4} ${h * 1.4}H${r + 4}V${h * (1.1 - lidU)}Q0 ${h * (0.9 - lidU * 1.3)} ${-r - 4} ${h * (1.1 - lidU)}Z`} fill={haut} stroke={k} strokeWidth={r * 0.12} />}
      </g>
      <path d={u} fill="none" stroke={k} strokeWidth={r * (art === 'mandel' ? 0.13 : 0.19)} />
    </g>
  );
};
/** Mund aus stufenlosen Werten, Mitte 0,0, halbe Breite b */
export const Mund: React.FC<Pick<Miene, 'bogen' | 'auf' | 'breit' | 'schief' | 'zaehne'> & {b?: number; strich?: string; lippe?: string}> = ({bogen, auf, breit, schief, zaehne, b = 34, strich, lippe}) => {
  const id = useUid(), k = strich ?? useStil().kontur ?? '#1A1512', w = b * breit, yl = -bogen * b * 0.3 + schief * b * 0.28, yr = -bogen * b * 0.3 - schief * b * 0.28, m = bogen * b * 0.55, o = m - auf * b * 0.55, u = m + auf * b * 1.15;
  const oben = `M${-w} ${yl}Q0 ${auf > 0.05 ? o : m} ${w} ${yr}`, ganz = `${oben}Q${w * 0.82} ${u} 0 ${u}Q${-w * 0.82} ${u} ${-w} ${yl}Z`, s = {fill: 'none', stroke: k, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  if (auf <= 0.05) return <g>{lippe && <path d={`M${-w * 0.8} ${yl}Q0 ${m + b * 0.42} ${w * 0.8} ${yr}Q0 ${m - b * 0.16} ${-w * 0.8} ${yl}Z`} fill={lippe} />}<path d={oben} {...s} strokeWidth={b * 0.18} /></g>;
  return <g><clipPath id={id}><path d={ganz} /></clipPath><path d={ganz} fill="#4E141D" /><g clipPath={`url(#${id})`}>{auf > 0.35 && <ellipse cx={0} cy={u} rx={w * 0.6} ry={b * 0.34} fill="#E8707C" />}{zaehne > 0 && <path d={`${oben}V${yr + b * 0.3 * zaehne}Q0 ${o + b * 0.34 * zaehne} ${-w} ${yl + b * 0.3 * zaehne}Z`} fill="#FFFDF8" />}</g><path d={ganz} {...s} stroke={lippe ?? k} strokeWidth={b * 0.16} /></g>;
};
export type AntlitzMass = {augen?: AugenArt; r?: number; ab?: number; mundY?: number; mundB?: number; iris?: string; brauen?: number};
/** Augen, Brauen, Mund. Nullpunkt = Mitte zwischen den Augen */
export const Antlitz: React.FC<AntlitzMass & {m?: Partial<Miene>; haut: string; braue?: string; lippe?: string; strich?: string}> = ({m, augen = 'voll', r = 28, ab = 46, mundY = 74, mundB = 32, iris, brauen = 1, haut, braue, lippe, strich}) => {
  const x = {...RUHE, ...m}, k = useStil().kontur ?? '#1A1512', h = augen === 'voll' ? 1.55 : augen === 'ruhig' ? 1.58 : 1.15, fein = augen === 'ruhig';
  return <g>{([[-1, x.braueL], [1, x.braueR]] as const).map(([z, [hh, n]]) => <g key={z} transform={`translate(${z * ab} 0)`}><Auge art={augen} r={r} blick={x.blick} lid={x.lid} lidU={x.lidU} iris={iris} haut={haut} strich={strich} seite={z} />{brauen > 0 && fein && <path d={`M${-z * r * 1.15} ${r * 0.12}Q${-z * r * 0.1} ${-r * 0.66} ${z * r * 1.34} ${r * 0.06}Q${-z * r * 0.1} ${-r * (0.66 - 0.44 * brauen)} ${-z * r * 1.1} ${r * (0.12 + 0.36 * brauen)}Z`} transform={`translate(0 ${-r * h - hh * r * 0.8}) rotate(${-n * z})`} fill={braue ?? k} stroke={braue ?? k} strokeWidth={1.5} strokeLinejoin="round" />}{brauen > 0 && !fein && <path d={`M${-r * 0.95} 0Q0 ${-r * 0.42} ${r * 0.95} 0`} transform={`translate(0 ${-r * h - hh * r * 0.7}) rotate(${-n * z})`} stroke={braue ?? k} strokeWidth={r * 0.32 * brauen} fill="none" strokeLinecap="round" />}</g>)}<g transform={`translate(0 ${mundY})`}><Mund {...x} b={mundB} strich={strich} lippe={lippe} /></g></g>;
};

export type Frisur = 'kurz' | 'seite' | 'igel' | 'bob' | 'lang' | 'locken' | 'zopf' | 'dutt' | 'kranz' | 'glatt' | 'tuch' | 'keine' | /* ab 21C */ 'scheitel' | 'wellen' | 'rasiert';
/** Ein Mensch aus Maßen. Alles außer Haut und Haar ist freiwillig. Eigene Haare oder Hüte: hinten/vorn am <Kopf> */
export type Person = AntlitzMass & {
  /** Erwachsen gezeichnet (Phase 21C): ruhige Augen, geformte Nase, Wangen- und Kinnschatten, Haarsträhnen. Gilt auch für den Körper in <Leib>. Ohne Angabe bleibt die bisherige Zeichnung */ fein?: boolean;
  haut: string; haar: string; frisur?: Frisur; /** Breite, Höhe (1 = Normalkopf) */ b?: number; h?: number; /** 0 schmal … 1 breit */ kiefer?: number; /** 0 rund … 1 spitz, unter 0 breit und eckig */ kinn?: number; wangen?: number; /** −1 schmaler, 1 breiter, eckiger Oberkopf */ stirn?: number;
  /** 0 Kind … 0,3 jung … 1 sehr alt */ alter?: number; nase?: {lang?: number; breit?: number; art?: 'strich' | 'knopf' | 'voll'}; ohr?: number; bart?: 'voll' | 'schnurr' | 'kinn' | 'stoppeln'; brille?: 'rund' | 'eckig' | 'halb'; brilleF?: string; tuch?: string; sprossen?: boolean; ring?: string; lippe?: string;
};
export const schaedel = ({b = 1, h = 1, kiefer = 0.5, kinn = 0.3, wangen = 0.3, stirn = 0}: Pick<Person, 'b' | 'h' | 'kiefer' | 'kinn' | 'wangen' | 'stirn'>) => {
  const W = 112 * b, o = -132 * h, u = 130 * h, j = W * (0.42 + 0.5 * kiefer), c = mix(64, 20, kinn) * b, w = W + wangen * 12, jy = u * 0.6, st = W * (0.62 + 0.2 * stirn), so = o * (0.78 + 0.1 * stirn);
  return `M${-W} ${-28 * h}C${-W * 1.05} ${so} ${-st} ${o} 0 ${o}C${st} ${o} ${W * 1.05} ${so} ${W} ${-28 * h}C${w} ${28 * h} ${mix(w, j, 0.45)} ${jy * 0.62} ${j} ${jy}C${j * 0.82} ${u * 0.86} ${c * 1.25} ${u} 0 ${u}C${-c * 1.25} ${u} ${-j * 0.82} ${u * 0.86} ${-j} ${jy}C${-mix(w, j, 0.45)} ${jy * 0.62} ${-w} ${28 * h} ${-W} ${-28 * h}Z`;
};
const LOCKEN: [number, number, number][] = [[-100, -36, 40], [-104, -84, 44], [-66, -130, 46], [-10, -150, 48], [48, -140, 46], [94, -98, 44], [104, -44, 38]];
const hinten = (p: Person, x: number, wippe: number): React.ReactNode => {
  const f = p.haar;
  switch (p.frisur) {
    case 'zopf': return <g transform={`translate(${-x * 2.8 - 10} -40) rotate(${x * 0.7 + wippe})`}><Form d="M-34 -20Q-96 40 -74 130Q-66 196 -92 236Q-30 226 -14 160Q6 80 30 10Z" f={f} /></g>;
    case 'locken': return <g>{LOCKEN.map(([a, b, r], i) => <Form key={i} d={`M${a - r} ${b}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`} f={f} />)}</g>;
    case 'lang': return <Form d={`M-128 -30Q-140 90 -${118 + wippe} 206Q-40 232 0 214Q40 232 ${118 - wippe} 206Q140 90 128 -30Q100 -150 0 -150Q-100 -150 -128 -30Z`} f={ton(f, -0.18)} />;
    case 'bob': return <Form d="M-130 -30Q-150 60 -122 112Q-60 128 0 116Q60 128 122 112Q150 60 130 -30Q100 -150 0 -150Q-100 -150 -130 -30Z" f={ton(f, -0.18)} />;
    case 'dutt': return <Form d={`M${-x - 46} -176a46 44 0 1 1 92 0a46 44 0 1 1 -92 0Z`} f={f} />;
    case 'tuch': return <Form d="M-134 -20Q-140 90 -96 150Q-60 210 0 216Q60 210 96 150Q140 90 134 -20Q104 -160 0 -160Q-104 -160 -134 -20Z" f={ton(p.tuch ?? '#4B6B8A', -0.12)} />;
    case 'wellen': return <Form d={`M-124 -30Q-160 20 -134 66Q-156 104 -${122 + wippe} 150Q-84 178 -50 156Q0 176 50 156Q84 178 ${122 - wippe} 150Q156 104 134 66Q160 20 124 -30Q100 -152 0 -152Q-100 -152 -124 -30Z`} f={ton(f, -0.2)} />;
    default: return null;
  }
};
const vorn = (p: Person, x: number): React.ReactNode => {
  const f = p.haar;
  switch (p.frisur) {
    case 'seite': return <Form d="M-120 -6Q-134 -90 -84 -132Q-20 -176 60 -150Q130 -126 120 -2Q108 -50 88 -72Q10 -56 -60 -92Q-104 -64 -120 -6Z" f={f} />;
    case 'kurz': return <Form d={`M-119 -14Q-128 -96 -78 -132Q0 -164 78 -132Q128 -96 119 -14Q108 -40 100 -70Q${40 + x} -92 ${x} -88Q${-50 + x} -92 -100 -70Q-108 -40 -119 -14Z`} f={f} />;
    case 'igel': return <Form d="M-116 -30L-130 -84L-100 -92L-104 -134L-66 -126L-52 -166L-18 -140L8 -174L34 -140L72 -160L78 -122L112 -122L104 -86L130 -76L116 -30Q104 -66 84 -82Q0 -106 -84 -82Q-104 -66 -116 -30Z" f={f} />;
    case 'bob': return <Form d={`M-126 40Q-142 -150 0 -154Q142 -150 126 40Q118 -20 104 -62Q0 -40 -104 -62Q-118 -20 -126 40Z`} f={f} />;
    case 'lang': return <Form d={`M-126 60Q-142 -152 0 -154Q142 -152 126 60Q116 -30 ${x} -104Q-116 -30 -126 60Z`} f={f} />;
    case 'zopf': case 'dutt': return <Form d={`M-118 0Q-134 -148 0 -154Q134 -148 118 0Q104 -52 ${70 + x * 0.6} -84Q${20 + x} -62 -40 -76Q-92 -68 -118 0Z`} f={f} />;
    case 'glatt': return <Form d="M-116 -20Q-128 -150 0 -146Q128 -150 116 -20Q112 -70 84 -98Q0 -118 -84 -98Q-112 -70 -116 -20Z" f={f} />;
    case 'locken': return <g>{([[-80, -98, 32], [-36, -114, 34], [12, -118, 34], [58, -106, 32], [90, -78, 26]] as const).map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill={f} />)}</g>;
    case 'scheitel': return <Form d={`M-116 2Q-128 -40 -120 -84Q-96 -140 -30 -152Q66 -166 108 -108Q128 -66 116 2Q108 -14 104 -44Q92 -76 62 -88Q-14 -70 ${-58 + x * 0.4} -112Q-84 -96 -98 -58Q-106 -20 -116 2Z`} f={f} />;
    case 'wellen': return <Form d={`M-122 66Q-146 30 -126 -20Q-134 -150 ${-20 + x * 0.3} -156Q132 -156 126 -20Q146 30 122 66Q112 30 110 -14Q96 -62 ${-26 + x * 0.5} -112Q-62 -58 -106 -30Q-112 24 -122 66Z`} f={f} />;
    case 'rasiert': return <Form d={`M-112 -18Q-122 -136 0 -138Q122 -136 112 -18Q104 -52 84 -78Q${44 + x * 0.5} -92 ${x * 0.5} -90Q${-44 + x * 0.5} -92 -84 -78Q-104 -52 -112 -18Z`} f={ton(f, 0.12)} kontur={null} />;
    case 'kranz': return <g><Form d="M-98 -62Q-132 -30 -124 34Q-108 34 -100 -4Z" f={f} /><Form d="M98 -62Q132 -30 124 34Q108 34 100 -4Z" f={f} /></g>;
    case 'tuch': return <Form d={`M-128 20Q-140 -152 0 -156Q140 -152 128 20Q118 110 0 152Q-118 110 -128 20ZM-94 -10Q-90 70 0 118Q90 70 94 -10Q88 -92 0 -96Q-88 -92 -94 -10Z`} f={p.tuch ?? '#4B6B8A'} />;
    default: return null;
  }
};
/** Strähnen und ein Glanz, damit Haar nicht wie ein Helm aussieht */
const Straehnen: React.FC<{p: Person; x: number}> = ({p, x}) => { const S = ton(p.haar, -0.34), L = ton(p.haar, 0.2), o = p.frisur; if (!o || o === 'keine' || o === 'tuch' || o === 'kranz' || o === 'rasiert' || o === 'glatt' || o === 'locken' || o === 'igel') return null; const sx = -58 + x * 0.4, d = o === 'scheitel' || o === 'seite' ? [`M${sx + 8} -118Q10 -116 66 -98`, `M${sx + 22} -130Q30 -138 92 -92`, `M${sx - 8} -116Q-92 -96 -104 -52`] : [`M${x * 0.5 - 16} -118Q-76 -96 -102 -38`, `M${x * 0.5 - 6} -132Q-66 -124 -104 -72`, `M${x * 0.5 + 8} -122Q70 -104 102 -42`, `M${x * 0.5 + 14} -134Q74 -126 106 -76`]; return <g fill="none" strokeLinecap="round"><path d={d.join('')} stroke={S} strokeWidth={4} opacity={0.6} /><path d="M-62 -134Q-20 -150 26 -147" stroke={L} strokeWidth={8} opacity={0.55} /></g>; };
const Falten: React.FC<{a: number; f: string; w?: number}> = ({a, f, w = 5}) => { const o = c01((a - 0.4) * 1.6); return o <= 0 ? null : <g stroke={f} strokeWidth={w} fill="none" strokeLinecap="round" opacity={o}><path d="M-52 -84Q0 -92 52 -84M-40 -68Q0 -74 40 -68" /><path d="M-70 34q22 12 40 2M70 34q-22 12 -40 2" /><path d="M-40 48Q-58 66 -54 92M40 48Q58 66 54 92" /></g>; };
/** Kopf von vorn bis Dreiviertel. dreh −1…1 = Blick nach links/rechts, neig in Grad. Nullpunkt = Gesichtsmitte, etwa 260 hoch */
export const Kopf: React.FC<{p: Person; m?: Partial<Miene>; dreh?: number; neig?: number; wippe?: number; hinten?: React.ReactNode; vorn?: React.ReactNode; /** haar = nur das Haar hinter Kopf und Körper, gesicht = alles davor; ohne Angabe beides */ teil?: 'haar' | 'gesicht'}> = ({p, m, dreh = 0, neig = 0, wippe = 0, teil, ...slot}) => {
  const {b = 1, h = 1, alter = 0.3, nase = {}, ohr = 1} = p, kont = useStil().kontur, x = dreh * 34, S = ton(p.haut, -0.24), kind = c01(1 - alter / 0.3), d = schaedel(p), ey = 4 + kind * 22, W = 112 * b, na = {lang: 0.4, breit: 0.4, art: 'strich' as const, ...nase}, nl = 16 + na.lang * 34, nb = 14 + na.breit * 24, z = dreh >= 0 ? 1 : -1, fein = p.fein, T = ton(p.haut, -0.13);
  const haar = (n: React.ReactNode) => <g transform={`scale(${b} ${h})`}>{n}</g>, tuch = p.frisur === 'tuch';
  if (teil === 'haar') return <g transform={`rotate(${neig})`}>{slot.hinten}{haar(hinten(p, x, wippe))}</g>;
  return (
    <g transform={`rotate(${neig})`}>
      {!teil && slot.hinten}{!teil && haar(hinten(p, x, wippe))}
      {!tuch && ohr > 0 && ([-1, 1] as const).map((s) => (s * dreh > 0.6 || p.frisur === 'lang' || p.frisur === 'bob' || p.frisur === 'wellen' ? null : <g key={s} transform={`translate(${s * (W - 4) - x * 0.3} 14) scale(${s * ohr} ${ohr})`}><Form d="M-4 -30Q34 -42 34 -6Q30 34 -2 34Z" f={p.haut} />{fein && <path d="M6 -22Q24 -24 23 -4Q20 8 8 10M10 -8Q2 0 9 16" stroke={S} strokeWidth={4} fill="none" strokeLinecap="round" />}{p.ring && <circle cx={16} cy={42} r={9} fill={p.ring} stroke={kont ?? 'none'} strokeWidth={3} />}</g>))}
      <Form d={d} f={p.haut} s={S} licht={[-18, -9]}>
        {fein && <g fill={T}>{/* Schatten von Haar, Wange und Kinn formen den Kopf */}<path d={`M${-W - 8} ${-64 * h}Q0 ${-104 * h} ${W + 8} ${-64 * h}V${-52 * h}Q0 ${-84 * h} ${-W - 8} ${-52 * h}Z`} opacity={!p.frisur || p.frisur === 'keine' || p.frisur === 'kranz' || p.frisur === 'rasiert' ? 0 : 0.8} /><path d={`M${W + 8} ${18}Q${x + 74 * b} 40 ${x + 62 * b} ${78 * h}Q${x + 50 * b} ${104 * h} ${x + 22 * b} ${140 * h}H${W + 8}Z`} opacity={0.75} /><path d={`M${-W - 8} ${34}Q${x - 82 * b} 50 ${x - 66 * b} ${84 * h}Q${-W * 0.86} ${84 * h} ${-W - 8} ${60 * h}Z`} opacity={0.4} /></g>}
        {alter < 0.8 && <g fill="#FF6B5E" opacity={fein ? 0.1 + kind * 0.14 : 0.2 + kind * 0.12}><ellipse cx={x - 66 * b} cy={56} rx={24} ry={15} /><ellipse cx={x + 66 * b} cy={56} rx={24} ry={15} /></g>}
        {fein && p.bart === 'stoppeln' && <path d={`M${-W - 10} 6Q${-W * 0.74} 74 ${x - 36} 62Q${x} 50 ${x + 36} 62Q${W * 0.74} 74 ${W + 10} 6V${150 * h}H${-W - 10}Z`} fill={ton(p.haar, -0.3)} opacity={0.16} />}
        {!fein && p.bart === 'stoppeln' && <path d={`M${-W} 40Q0 ${50 * h} ${W} 40V${140 * h}H${-W}Z`} fill={p.haar} opacity={0.22} />}
        {p.bart === 'voll' && <path d={`M${-W - 10} -10Q${-W * 0.72} 62 ${x - 40} 52Q${x} 44 ${x + 40} 52Q${W * 0.72} 62 ${W + 10} -10V${150 * h}H${-W - 10}Z`} fill={p.haar} />}
        {p.sprossen && <g fill={S}>{[-62, -46, -30, 30, 46, 62].map((q, i) => <circle key={q} cx={x + q} cy={40 + (i % 2) * 12} r={4.5} />)}</g>}
      </Form>
      <g transform={`translate(${x} ${ey})`}>
        <Falten a={alter} f={S} w={fein ? 3.4 : 5} />
        <Antlitz m={m} haut={p.haut} iris={p.iris} braue={p.frisur === 'keine' || tuch ? '#2A1E18' : ton(p.haar, -0.25)} augen={p.augen ?? (fein ? 'ruhig' : undefined)} r={p.r ?? (fein ? 23 + kind * 5 : 27 + kind * 5)} ab={(p.ab ?? (fein ? 45 : 46)) * Math.sqrt(b)} mundY={(p.mundY ?? (fein ? 76 : 78)) * h - kind * 8} mundB={p.mundB ?? (fein ? 31 : 32)} brauen={p.brauen ?? 1} lippe={p.lippe ?? (fein && p.bart === 'voll' ? ton(p.haut, -0.18) : undefined)} />
        {fein && <g strokeLinecap="round"><path d={`M${dreh * 8 + z * 5} -4Q${dreh * 16 + z * (nb * 0.5)} ${nl * 0.5} ${dreh * 20 + z * nb * 0.92} ${nl + 2}Q${dreh * 20 + z * nb * 0.4} ${nl + 11} ${dreh * 20} ${nl + 8}Q${dreh * 14 + z * 3} ${nl * 0.5} ${dreh * 8 + z * 5} -4Z`} fill={S} opacity={0.55} /><path d={`M${dreh * 20 - nb * 0.86} ${nl}Q${dreh * 20 - nb * 0.6} ${nl + 9} ${dreh * 20 - nb * 0.2} ${nl + 7}Q${dreh * 20} ${nl + 12} ${dreh * 20 + nb * 0.2} ${nl + 7}Q${dreh * 20 + nb * 0.6} ${nl + 9} ${dreh * 20 + nb * 0.86} ${nl}`} stroke={ton(p.haut, -0.46)} strokeWidth={4.4} fill="none" /><path d={`M${-15 + dreh * 4} ${(p.mundY ?? 76) * h + 19}Q${dreh * 4} ${(p.mundY ?? 76) * h + 25} ${15 + dreh * 4} ${(p.mundY ?? 76) * h + 19}`} stroke={S} strokeWidth={5} fill="none" opacity={m?.auf ? 0 : 0.6} /></g>}
        {!fein && na.art === 'strich' && <path d={`M${dreh * 8} ${30 - nl * 0.6}q${z * nb} ${nl * 0.7} 0 ${nl * 0.8}`} stroke={S} strokeWidth={8} fill="none" strokeLinecap="round" />}
        {!fein && na.art === 'knopf' && <Form d={`M${dreh * 10 - nb * 0.7} 32a${nb * 0.7} ${nb * 0.56} 0 1 1 ${nb * 1.4} 0a${nb * 0.7} ${nb * 0.56} 0 1 1 ${-nb * 1.4} 0Z`} f={ton(p.haut, -0.06)} s={S} w={5} />}
        {!fein && na.art === 'voll' && <Form d={`M${dreh * 12 - 7} ${-6}Q${dreh * 18 - nb * 0.5} ${nl * 0.5} ${dreh * 18 - nb} ${nl}Q${dreh * 22} ${nl + 20} ${dreh * 18 + nb} ${nl}Q${dreh * 18 + nb * 0.5} ${nl * 0.5} ${dreh * 12 + 7} -6Z`} f={ton(p.haut, 0.04)} s={S} kontur={null} />}
        {(p.bart === 'schnurr' || p.bart === 'voll') && <Form d={`M0 ${56 * h}Q-24 ${44 * h} -58 ${66 * h}Q-40 ${84 * h} 0 ${70 * h}Q40 ${84 * h} 58 ${66 * h}Q24 ${44 * h} 0 ${56 * h}Z`} f={p.haar} w={4} />}
        {p.bart === 'kinn' && <Form d={`M-22 ${104 * h - ey}Q0 ${96 * h - ey} 22 ${104 * h - ey}Q18 ${150 * h - ey} 0 ${152 * h - ey}Q-18 ${150 * h - ey} -22 ${104 * h - ey}Z`} f={p.haar} w={4} />}
        {p.brille && <g fill="rgba(210,240,255,0.16)" stroke={p.brilleF ?? kont ?? '#1A1512'} strokeWidth={7}>{([-1, 1] as const).map((s) => <path key={s} d={p.brille === 'rund' ? `M${s * 49 - 38} 0a38 38 0 1 1 76 0a38 38 0 1 1 -76 0Z` : p.brille === 'halb' ? `M${s * 49 - 38} 10H${s * 49 + 38}Q${s * 49 + 34} 46 ${s * 49} 46Q${s * 49 - 34} 46 ${s * 49 - 38} 10Z` : rund(s * 49 - 39, -34, 78, 66, 16)} />)}<path d={p.brille === 'halb' ? 'M-11 12Q0 4 11 12' : 'M-10 -6Q0 -14 10 -6'} fill="none" /></g>}
      </g>
      {haar(vorn(p, x))}{fein && haar(<Straehnen p={p} x={x} />)}{slot.vorn}
    </g>
  );
};
/** Kopf im Profil, schaut nach rechts. Dieselbe Person, gleiche Größe */
export const Profil: React.FC<{p: Person; m?: Partial<Miene>; neig?: number; vorn?: React.ReactNode}> = ({p, m, neig = 0, vorn: slot}) => {
  const x = {...RUHE, ...m}, k = useStil().kontur ?? '#1A1512', {b = 1, h = 1, kinn = 0.3, kiefer = 0.5, alter = 0.3, nase = {}} = p, n = 14 + (nase.lang ?? 0.4) * 44, S = ton(p.haut, -0.24), c = 74 + kinn * 26, auf = x.auf * 16, tuch = p.frisur === 'tuch', f = p.haar;
  const d = `M-50 84Q-122 50 -116 -36Q-108 -134 0 -134Q78 -134 88 -62Q84 -44 90 -28L${90 + n} 14Q${90 + n} 28 86 28L92 42Q96 50 88 54L${84 - auf * 0.4} ${56 + auf * 0.2}L88 ${62 + auf}Q92 ${72 + auf} 82 ${76 + auf}Q${c + 14} ${100 + auf} ${c - 14} ${116 + auf}Q24 ${122 + kiefer * 8} -4 98Q-22 84 -50 84Z`;
  return (
    <g transform={`rotate(${neig}) scale(${b} ${h})`}>
      {p.frisur === 'lang' && <Form d="M-126 -30Q-150 80 -120 200Q-60 220 -30 180Q-30 60 -20 -20Z" f={ton(f, -0.18)} />}{p.frisur === 'bob' && <Form d="M-124 -30Q-150 60 -110 110Q-50 120 -10 90Q-10 20 -20 -20Z" f={ton(f, -0.18)} />}{p.frisur === 'zopf' && <Form d="M-96 -70Q-190 -40 -170 70Q-160 120 -186 150Q-120 140 -112 70Q-110 10 -76 -20Z" f={f} />}{p.frisur === 'dutt' && <Form d="M-170 -90a42 42 0 1 1 84 0a42 42 0 1 1 -84 0Z" f={f} />}
      <Form d={d} f={p.haut} s={S} licht={[12, -8]}>{(p.bart === 'voll' || p.bart === 'stoppeln') && <path d="M-20 10Q10 60 60 40L110 60V140H-10Z" fill={f} opacity={p.bart === 'voll' ? 1 : 0.22} />}</Form>
      {p.bart === 'schnurr' && <Form d="M94 30Q60 32 48 52Q78 54 96 44Z" f={f} w={4} />}
      <g transform="translate(58 -20)">{x.lid > 0.9 ? <path d="M-14 2q12 8 26 0" stroke={k} strokeWidth={6} fill="none" strokeLinecap="round" /> : <><path d="M-16 6Q0 -18 20 -8L16 12Q0 16 -16 6Z" fill="#FFFDF8" stroke={k} strokeWidth={4} /><circle cx={8 + x.blick[0] * 5} cy={0 + x.blick[1] * 6} r={8} fill={k} /></>}<path d="M-18 0Q2 -9 26 0" transform={`translate(0 ${-24 - x.braueR[0] * 14}) rotate(${x.braueR[1]})`} stroke={tuch ? '#2A1E18' : ton(f, -0.25)} strokeWidth={8} fill="none" strokeLinecap="round" /></g>
      <path d={`M88 ${55}Q${70 - x.bogen * 4} ${56 + auf * 0.3} ${58 - x.bogen * 4} ${56 - x.bogen * 14}`} stroke={k} strokeWidth={6} fill="none" strokeLinecap="round" />
      {alter > 0.55 && <path d="M40 34Q48 50 42 68M20 -22l-14 -8M20 -10l-16 2" stroke={S} strokeWidth={5} fill="none" strokeLinecap="round" />}
      {!tuch && <Form d="M-22 -24Q8 -34 6 2Q2 26 -20 22Z" f={p.haut} s={S} w={5} />}
      {p.brille && <g fill="rgba(210,240,255,0.16)" stroke={p.brilleF ?? k} strokeWidth={6}><path d={rund(34, -44, 48, 48, 16)} /><path d="M34 -24H-16" fill="none" /></g>}
      {tuch ? <Form d="M88 -62Q80 -152 -10 -152Q-130 -146 -128 -30Q-126 60 -100 150Q-30 170 40 128Q10 100 20 40Q36 -40 88 -62Z" f={p.tuch ?? '#4B6B8A'} /> : p.frisur === 'kranz' ? <Form d="M-16 -34Q-60 -56 -112 -52Q-126 10 -78 46Q-40 40 -28 14Z" f={f} /> : p.frisur && p.frisur !== 'keine' && <Form d={p.frisur === 'locken' ? 'M84 -70Q104 -120 56 -140Q40 -176 -8 -160Q-60 -182 -88 -138Q-140 -120 -130 -62Q-150 -10 -108 24Q-70 50 -46 20Q-20 0 -14 -40Q40 -40 84 -70Z' : p.frisur === 'igel' ? 'M88 -70L108 -112L66 -120L60 -162L16 -140L-20 -168L-48 -136L-96 -142L-96 -98L-132 -80L-112 -48L-126 -8L-78 34Q-40 30 -24 -36Q30 -50 88 -70Z' : 'M88 -64Q100 -148 -6 -154Q-128 -146 -128 -40Q-126 20 -80 48Q-34 46 -26 -34Q36 -40 88 -64Z'} f={f} />}
      {slot}
    </g>
  );
};
