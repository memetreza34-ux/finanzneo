import React from 'react';
import {GRIFFE, Griff, Hand, Koerper} from './figur';
import {Form, Stil, Strang, useStil} from './form';
import {Kopf, Miene, Person} from './gesicht';
import {c01, fuss, gelenk, mix, mixP, P, ton} from './rechnen';
import {bandform, strecke, weich} from './verbindung';

// V2-WERKZEUGE: Körper in der vertrauten V2-Zeichnung (große Köpfe, weiche Ärmel, Bündchen), der Gewicht hat. Übersicht: docs/V2-WERKZEUGE.md
// Alles in Bildkoordinaten: wo = Standpunkt, Ziele = Punkte im Bild. Die Handfläche trifft das Ziel, nicht das Handgelenk.
// Rechnen und Zeichnen sind getrennt: leib() gibt Gelenke, <Leib> zeichnet sie.

/** Maße wie KOERPER, aber mit den großen Köpfen und Händen der V2-Welt. Abwandeln ausdrücklich erwünscht */
export const V2_BAU: Koerper = {h: 900, kopf: 0.3, bein: 0.37, schulter: 0.24, huefte: 0.19, bauch: 0.06, arm: 0.082, beinD: 0.092, rund: 0};
/** Haltung. Füße in px neben dem Standpunkt (y negativ = angehoben), Winkel in Grad (positiv = nach rechts) */
export type Haltung = {fL: P; fR: P; /** −1 ganz auf dem linken Fuß … 1 auf dem rechten */ gewicht: number; /** 0 gestreckt … 1 tiefe Knie */ hocke: number; neig: number; /** Krümmung des Rückens */ rund: number; kopf: number; /** Kopf vorgestreckt, Anteil der Kopfgröße */ vor: number; /** Schulter gehoben 0…1 */ hebL: number; hebR: number; /** Ferse gehoben in Grad */ ferseL: number; ferseR: number; /** Hüfte zur Seite, Anteil der Größe */ hx: number};
export const STAND: Haltung = {fL: [-60, 0], fR: [60, 0], gewicht: 0, hocke: 0.06, neig: 0, rund: 0, kopf: 0, vor: 0, hebL: 0, hebR: 0, ferseL: 0, ferseR: 0, hx: 0};
export type ArmZiel = {p: P; /** Winkel der Hand im Bild in Grad. Ohne Angabe folgt sie dem Unterarm */ winkel?: number; /** Ellbogen: 1 oder −1 */ ell?: 1 | -1};
export type Gelenke = {huefte: P; bein: {l: P[]; r: P[]}; ruecken: P[]; hals: P; schulter: {l: P; r: P}; arm: {l: P[]; r: P[]}; hand: {l: Greif; r: Greif}; kopf: P; kopfW: number; /** Schwerpunkt */ schwer: P; oben: number};
export type Greif = {/** Handgelenk */ p: P; winkel: number; /** so viele px fehlt die Handfläche zum Ziel. 0 = Kontakt */ fehlt: number};
const G = Math.PI / 180, plus = (a: P, b: P, k = 1): P => [a[0] + b[0] * k, a[1] + b[1] * k], hoch = (w: number): P => [Math.sin(w * G), -Math.cos(w * G)], quer = (w: number): P => [Math.cos(w * G), Math.sin(w * G)], ab = (a: P, b: P) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const handGr = (k: Koerper) => ((k.kopf * k.h) / 262) * 0.8;
const PALM = 48;
/** Alle Gelenke einer Haltung. Glieder werden nie länger; ist das Ziel zu weit weg, steht der Rest in hand.l.fehlt */
export const leib = (k: Koerper, wo: P, H: Haltung, dreh = 0, zL?: ArmZiel, zR?: ArmZiel): Gelenke => {
  const h = k.h, B = k.bein * h * 0.99, kn = k.beinD * h * 0.5, bl = (B - kn) / 2, F = [plus(wo, H.fL), plus(wo, H.fR)], kF = (i: 0 | 1): P => { const fe = i ? H.ferseR : H.ferseL; return [F[i][0], F[i][1] - kn - Math.sin(fe * G) * kn * 1.9]; }, K2 = [kF(0), kF(1)];
  const g = c01((H.gewicht + 1) / 2), hx = mix(F[0][0], F[1][0], mix(0.12, 0.88, g)) + H.hx * h, hw = k.huefte * h * 0.27 * (1 - 0.35 * Math.abs(dreh));
  // Hüfte so hoch wie gewollt, aber nie höher, als beide Beine reichen
  const sink = H.gewicht * h * 0.009; let hy = wo[1] - kn - bl * 2 * (1 - 0.34 * H.hocke); K2.forEach((q, i) => { const dx = hx + (i ? hw : -hw) - q[0], r = bl * 2 * 0.998; hy = Math.max(hy, q[1] - Math.sqrt(Math.max(0, r * r - dx * dx)) + (i ? sink : -sink)); });
  const hu: P = [hx, hy], hL: P = [hx - hw, hy + sink], hR: P = [hx + hw, hy - sink], s: 1 | -1 = dreh < 0 ? -1 : 1, front = Math.abs(dreh) < 0.3;
  const bein = (a: P, z: P, i: 0 | 1): P[] => { const q = gelenk(a, z, bl, bl, front ? (i ? 1 : -1) : s); return [a, q.g, q.e]; };
  const T = (1 - k.bein - k.kopf * 0.9) * h, n0 = H.neig - H.rund / 2, n1 = H.neig + H.rund / 2, m = plus(hu, hoch(n0), T * 0.5), N = plus(m, hoch(n1), T * 0.5), kipp = n1 - H.gewicht * 3, sw = (k.schulter * h * 0.5 - k.arm * h * 0.36) * (1 - 0.34 * Math.abs(dreh));
  const al = 0.19 * h * (0.6 + 0.4 * (T / (0.36 * h))), gr = handGr(k), arm = (i: 0 | 1, z?: ArmZiel): {p: P[]; g: Greif} => {
    const S0 = plus(plus(plus(N, quer(kipp), (i ? 1 : -1) * sw), hoch(n1), -k.arm * h * 0.62), [0, -1], (i ? H.hebR : H.hebL) * h * 0.035), ell = z?.ell ?? (front ? ((i ? 1 : -1) * (z && z.p[1] < S0[1] - al * 0.35 ? -1 : 1) as 1 | -1) : s === 1 ? -1 : 1), ziel: P = z?.p ?? plus(S0, [(i ? 1 : -1) * h * 0.035 + dreh * h * 0.02, al * 1.98]);
    let wi = z?.winkel ?? (Math.atan2(ziel[1] - S0[1], ziel[0] - S0[0]) / G), S = S0, e: P = S0, q = gelenk(S0, ziel, al, al, ell);
    for (let r = 0; r < 14; r++) { const hg = plus(ziel, quer(wi), -PALM * gr), d = ab(S0, hg), reich = c01((d / (al * 2) - 0.86) / 0.2), hebt = c01((S0[1] - hg[1]) / al) * 0.02 * h; S = plus(plus(S0, [(hg[0] - S0[0]) / (d || 1), (hg[1] - S0[1]) / (d || 1)], reich * h * 0.045), [0, -1], hebt); q = gelenk(S, hg, al, al, ell); e = q.e; if (z?.winkel === undefined) wi = Math.atan2(e[1] - q.g[1], e[0] - q.g[0]) / G; }
    return {p: [S, q.g, e], g: {p: e, winkel: wi, fehlt: ab(plus(e, quer(wi), PALM * gr), ziel)}};
  };
  const L = arm(0, zL), R = arm(1, zR), kw = n1 * 0.4 + H.kopf, ko = plus(plus(N, hoch(kw), k.kopf * h * 0.49), [(H.vor + dreh * 0.05) * k.kopf * h, 0]), bL = bein(hL, K2[0], 0), bR = bein(hR, K2[1], 1);
  const teile: [P, number][] = [[mixP(hu, N, 0.5), 0.46], [ko, 0.12], [L.p[1], 0.05], [R.p[1], 0.05], [bL[1], 0.16], [bR[1], 0.16]];
  return {huefte: hu, bein: {l: bL, r: bR}, ruecken: [hu, m, N], hals: N, schulter: {l: L.p[0], r: R.p[0]}, arm: {l: L.p, r: R.p}, hand: {l: L.g, r: R.g}, kopf: ko, kopfW: kw, schwer: teile.reduce((a, [p, g2]) => plus(a, p, g2), [0, 0] as P), oben: ko[1] - k.kopf * h * 0.5};
};
export type Last = {/** Gewicht im Verhältnis zum Körper, 0,2 = schwerer Karton */ last?: number; /** wo die Last hängt oder der Zug angreift */ an: P; /** waagerechter Zug im Verhältnis zum Körpergewicht, positiv = nach rechts */ zug?: number};
/** Lehnt den Körper so weit gegen Last oder Zug, dass er im Gleichgewicht steht. haelt = false: Mehr geht nicht, die Figur muss einen Schritt machen oder loslassen. k 0…1 = wie weit die Reaktion schon ist */
export const ausgleich = (k: Koerper, wo: P, H: Haltung, dreh: number, {last = 0, an, zug = 0}: Last, wie = 1): {H: Haltung; haelt: boolean} => {
  const g = c01((H.gewicht + 1) / 2), st = wo[0] + mix(H.fL[0], H.fR[0], mix(0.25, 0.75, g)), mit = (q: number): Haltung => ({...H, neig: H.neig + q * 26, hx: H.hx + q * 0.07, kopf: H.kopf - q * 12}), rest = (q: number) => leib(k, wo, mit(q), dreh).schwer[0] - st + last * (an[0] - st) + zug * (wo[1] - an[1]);
  // Ohne Last steht die Figur, wie sie steht. Ausgeglichen wird nur, was Last und Zug dazutun
  const soll = leib(k, wo, H, dreh).schwer[0] - st, f = (q: number) => rest(q) - soll; let a = -1, b = 1; if (f(-1) > 0) b = -1; else if (f(1) < 0) a = 1; else for (let i = 0; i < 26; i++) { const m = (a + b) / 2; if (f(m) > 0) b = m; else a = m; }
  const q = (a + b) / 2; return {H: {...mit(q * wie), hocke: H.hocke + wie * Math.min(0.5, last * 0.9 + Math.abs(zug) * 0.8)}, haelt: Math.abs(q) < 0.999};
};
/** Schritte. weg = Strecke in px (die Figur um genau diesen Weg verschieben, dann rutscht kein Fuß), schritt = Schrittlänge. nach = 1 rechts, −1 links */
export const schreite = (weg: number, schritt: number, H: Haltung = STAND, nach: 1 | -1 = 1, steht = 0): Haltung => {
  const a = fuss(weg, schritt, 0.25, 0.2), b = fuss(weg, schritt, 0.75, 0.2), s = (1 - steht) * nach, f = (q: {x: number; y: number}, r: P): P => [mix(q.x * nach, r[0], steht), mix(q.y, r[1], steht)], fe = (q: {x: number; y: number; steht: boolean}) => (1 - steht) * (q.steht ? c01((-q.x / schritt - 0.22) / 0.28) * 26 : c01(-q.x / schritt + 0.5) * 30);
  return {...H, fL: f(a, H.fL), fR: f(b, H.fR), ferseL: fe(a), ferseR: fe(b), gewicht: mix((b.steht ? 1 : -1) * c01(1 - Math.abs(b.steht ? b.x : a.x) / (schritt * 0.5)) * 0.5, H.gewicht, steht), neig: H.neig + s * 4, hocke: H.hocke + (1 - steht) * 0.08};
};

export type Anzug = {oben: string; unten: string; schuhe?: string; bund?: string; kragen?: string; /** Zeichnung auf dem Rumpf. Nullpunkt = Hüfte, dreht sich mit; y negativ = nach oben */ vorn?: React.ReactNode; /** Saum unter der Hüfte, Anteil der Beinlänge: 0,1 Pulli, 0,5 Mantel */ saum?: number; aermel?: 'lang' | 'kurz'};
/** Ärmel mit runder Kappe an der Schulter */
const aermel = (bahn: P[], br: (t: number) => number) => { const r = br(0) / 2, [a, b] = bahn, l = ab(a, b) || 1, v: P = [(a[0] - b[0]) / l, (a[1] - b[1]) / l], n = [8, 26, 46, 68], z = strecke(bahn), m = 16; const kap = n.map((g): [P, number] => [plus(a, v, r * Math.cos(g * G)), 2 * r * Math.sin(g * G)]), rest = Array.from({length: m + 1}, (_, i): [P, number] => [z.bei(i / m).p, br(i / m)]), alle = [...kap, ...rest]; return bandform(alle.map((q) => q[0]), (t) => alle[Math.round(t * (alle.length - 1))][1]); };
const ecke = (p: P[], r: number): P[] => { const [a, g, e] = p, u = Math.min(r, ab(a, g) * 0.8), v = Math.min(r, ab(g, e) * 0.8), x = mixP(g, a, u / ab(a, g)), y = mixP(g, e, v / ab(g, e)); return [a, mixP(a, x, 0.5), ...Array.from({length: 9}, (_, i) => mixP(mixP(x, g, i / 8), mixP(g, y, i / 8), i / 8)), mixP(y, e, 0.5), e]; };
/** Gebogenes Glied. Die Kontur liegt unter der Fläche, dadurch entsteht in engen Beugen keine Knicklinie */
const Glied: React.FC<{d: string; f: string; licht: P}> = ({d, f, licht}) => { const {kontur, w} = useStil(); return <g>{kontur && <path d={d} fill="none" stroke={kontur} strokeWidth={w * 1.5} strokeLinejoin="round" />}<Form d={d} f={f} licht={licht} kontur={null} /></g>; };
export type LeibProps = {k?: Partial<Koerper>; wo: P; p: Person; kl: Anzug; H?: Partial<Haltung>; m?: Partial<Miene>; /** Rumpf −1…1 */ dreh?: number; /** Kopf −1…1, sonst wie Rumpf */ schaut?: number; zL?: ArmZiel; zR?: ArmZiel; gL?: Griff; gR?: Griff; /** Gegenstand in Bildkoordinaten, liegt zwischen Handfläche und Fingern */ haeltL?: React.ReactNode; haeltR?: React.ReactNode; /** Welcher Arm liegt vor dem Rumpf? Ohne Angabe aus dreh */ vorn?: 'L' | 'R' | 'beide' | 'keiner'; daumenL?: boolean; daumenR?: boolean; hut?: React.ReactNode; wippe?: number; /** Zeichnung zwischen Rumpf und vorderem Arm, z. B. eine Last vor dem Bauch */ zwischen?: React.ReactNode; schatten?: boolean; /** Körper ohne Arme, die Arme folgen dann einzeln mit nur */ ohneArme?: boolean; /** Nur diesen Arm zeichnen: wenn zwischen Körper und Arm noch etwas anderes liegt */ nur?: 'L' | 'R'};
/** Ganze Figur mit Gewicht. schatten = Kontaktschatten unter jedem Fuß, wird schwächer, wenn der Fuß sich hebt */
export const Leib: React.FC<LeibProps> = ({k: kk, wo, p, kl, H: hh, m, dreh = 0, schaut = dreh, zL, zR, gL = GRIFFE.greift, gR = GRIFFE.greift, haeltL, haeltR, vorn, daumenL, daumenR, hut, wippe = 0, zwischen, schatten = true, nur, ohneArme}) => {
  const st = useStil(), k = {...V2_BAU, ...kk}, h = k.h, H = {...STAND, ...hh}, j = leib(k, wo, H, dreh, zL, zR), A = k.arm * h, B = k.beinD * h, gr = handGr(k), hs = (k.kopf * h) / 262, s = dreh < 0 ? -1 : 1, front = Math.abs(dreh) < 0.3, wer = vorn ?? (front ? 'beide' : s > 0 ? 'L' : 'R'), bund = kl.bund ?? ton(kl.oben, 0.25), w = st.w;
  const fuesse = [plus(wo, H.fL), plus(wo, H.fR)];
  const bein = (i: 0 | 1) => { const q = i ? j.bein.r : j.bein.l, e = q[2], F = fuesse[i], fe = i ? H.ferseR : H.ferseL, z = front ? (i ? 1 : -1) : s, fern = !front && (s > 0 ? i === 1 : i === 0), u = fern ? ton(kl.unten, -0.18) : kl.unten, an: P = [e[0], e[1] + B * 0.18]; return <g key={i}><Glied d={bandform(ecke([q[0], q[1], an], B * 0.9), (t) => B * mix(1.2, 0.86, t))} f={u} licht={[-B * 0.16, 0]} /><g transform={`translate(${F[0]} ${F[1]}) scale(${z} 1) rotate(${fe} ${B * 0.98} 0)`}><Form d={`M${-B * 0.56} 0V${-B * 0.5}Q${-B * 0.5} ${-B * 0.66} 0 ${-B * 0.62}Q${B * 0.42} ${-B * 0.6} ${B * 0.6} ${-B * 0.42}Q${B * 1.12} ${-B * 0.36} ${B * 1.1} 0Z`} f={kl.schuhe ?? '#F4FBFF'} licht={[0, -B * 0.14]} w={w * 0.9} /></g></g>; };
  const arm = (i: 0 | 1, davor: boolean) => {
    const q = i ? j.arm.r : j.arm.l, hd = i ? j.hand.r : j.hand.l, hae = i ? haeltR : haeltL, fern = !front && (s > 0 ? i === 1 : i === 0), f = fern && !davor ? ton(kl.oben, -0.13) : kl.oben, bahn = ecke(q, A * 1.25), kurz = kl.aermel === 'kurz', l = strecke(bahn), um = `scale(${1 / gr}) rotate(${-hd.winkel}) translate(${-hd.p[0]} ${-hd.p[1]})`, uw = Math.atan2(q[2][1] - q[1][1], q[2][0] - q[1][0]) / G;
    const br = (t: number) => A * mix(1.16, 0.84, t), daumen = i ? daumenR : daumenL, sp = daumen === undefined ? Math.cos(hd.winkel * G) < 0 : !daumen, armel = kurz ? l.teil(0, 0.42) : bahn;
    return <g key={i}>
      <g transform={`translate(${hd.p[0]} ${hd.p[1]}) rotate(${hd.winkel}) scale(${gr})`}><Stil w={(w * 0.82) / gr}><Hand g={i ? gR : gL} haut={p.haut} spiegel={sp} haelt={hae && <g transform={um}><Stil w={w}>{hae}</Stil></g>} falten={(p.alter ?? 0.3) > 0.7 ? 0.8 : 0} /></Stil></g>
      {kurz && <Glied d={bandform(bahn, (t) => A * mix(0.9, 0.66, t))} f={p.haut} licht={[-A * 0.1, -A * 0.12]} />}
      <Glied d={aermel(armel, kurz ? (t) => A * mix(1.2, 1.24, t) : br)} f={f} licht={[-A * 0.14, -A * 0.17]} />
      {davor && <circle cx={q[0][0] + (i ? -1 : 1) * A * 0.27} cy={q[0][1] + A * 0.08} r={A * 0.56} fill={f} />}
      {!kurz && <g transform={`translate(${q[2][0]} ${q[2][1]}) rotate(${uw})`}><Form d={`M${-A * 0.3} ${-A * 0.5}Q${-A * 0.02} ${-A * 0.56} ${A * 0.22} ${-A * 0.5}V${A * 0.5}Q${-A * 0.02} ${A * 0.56} ${-A * 0.3} ${A * 0.5}Z`} f={fern && !davor ? ton(bund, -0.13) : bund} licht={[0, -A * 0.16]} w={w * 0.9} /></g>}
    </g>;
  };
  // Rumpf: eine Fläche entlang der Wirbelsäule, Schultern gehen mit den Armen mit
  const [hu, mi, ha] = j.ruecken, n = Math.atan2(ha[0] - mi[0], mi[1] - ha[1]) / G, n0 = Math.atan2(mi[0] - hu[0], hu[1] - mi[1]) / G, sa = (kl.saum ?? 0.12) * k.bein * h, hw = k.huefte * h * 0.5 * (1 - 0.16 * Math.abs(dreh)), ba = k.bauch * h * 0.5, vo = front ? 0 : s, q0 = quer(n0), q1 = quer(n), u0 = plus(hu, [0, 1], sa), sL = plus(j.schulter.l, q1, -A * 0.5), sR = plus(j.schulter.r, q1, A * 0.5), oL = plus(j.schulter.l, hoch(n), A * 0.56), oR = plus(j.schulter.r, hoch(n), A * 0.56), hn = k.kopf * h * 0.15, bq = plus(mixP(hu, mi, 0.62), q0, 0);
  const c = (a: P) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`, sw2 = 1 + 0.5 * c01((kl.saum ?? 0.12) - 0.12), dL = plus(u0, q0, -hw * sw2), dR = plus(u0, q0, hw * sw2), wL = plus(bq, q0, -(hw * 0.98 + (vo < 0 ? ba * 1.7 : vo ? 0 : ba))), wR = plus(bq, q0, hw * 0.98 + (vo > 0 ? ba * 1.7 : vo ? 0 : ba));
  const nL = plus(plus(ha, q1, -hn), hoch(n), A * 0.12), nR = plus(plus(ha, q1, hn), hoch(n), A * 0.12), rumpf = `${weich([dL, wL, plus(mixP(wL, sL, 0.55), q0, vo < 0 ? -ba * 0.5 : 0), sL, oL, nL])}L${weich([nR, oR, sR, plus(mixP(wR, sR, 0.55), q0, vo > 0 ? ba * 0.5 : 0), wR, dR]).slice(1)}Q${c(plus(u0, [0, 1], B * 0.14))} ${c(dL)}Z`;
  const nk = mixP(ha, j.kopf, 0.5), kop = (teil: 'haar' | 'gesicht') => <g transform={`translate(${j.kopf[0]} ${j.kopf[1]}) scale(${hs})`}><Stil w={(w * 0.92) / hs}><Kopf p={p} m={m} dreh={schaut} neig={j.kopfW} wippe={wippe} teil={teil} />{teil === 'gesicht' && hut && <g transform={`rotate(${j.kopfW})`}>{hut}</g>}</Stil></g>;
  const hinterL = wer === 'R' || wer === 'keiner', hinterR = wer === 'L' || wer === 'keiner';
  if (nur) return arm(nur === 'L' ? 0 : 1, true);
  return <g>
    {schatten && fuesse.map((f, i) => { const lu = c01(-H[i ? 'fR' : 'fL'][1] / (B * 1.2)); return <ellipse key={i} cx={f[0] + (front ? 0 : s * B * 0.25)} cy={wo[1] + B * 0.04} rx={B * mix(1.15, 0.7, lu)} ry={B * 0.17} fill={st.kontur ?? '#03110B'} opacity={mix(0.34, 0.08, lu)} />; })}
    {kop('haar')}{!ohneArme && hinterL && arm(0, false)}{!ohneArme && hinterR && arm(1, false)}
    {(s > 0 ? [1, 0] : [0, 1]).map((i) => bein(i as 0 | 1))}
    <Strang teile={[[`M${c(plus(ha, hoch(n), -A * 0.3))}L${c(nk)}`, k.kopf * h * 0.25]]} f={ton(p.haut, -0.2)} w={w * 0.9} />
    <Form d={rumpf} f={kl.oben} licht={[-hw * 0.16, -hw * 0.08]}>{kl.vorn && <g transform={`translate(${hu[0]} ${hu[1]}) rotate(${(n + n0) / 2})`}>{kl.vorn}</g>}</Form>
    {kl.kragen && <g transform={`translate(${ha[0]} ${ha[1]}) rotate(${n})`}><Form d={`M${-hn * 1.25} ${-A * 0.12}Q0 ${A * 0.26} ${hn * 1.25} ${-A * 0.12}Q${hn * 1.5} ${A * 0.42} 0 ${A * 0.62}Q${-hn * 1.5} ${A * 0.42} ${-hn * 1.25} ${-A * 0.12}Z`} f={kl.kragen} w={w * 0.9} /></g>}
    {kop('gesicht')}{zwischen}{!ohneArme && !hinterL && arm(0, true)}{!ohneArme && !hinterR && arm(1, true)}
  </g>;
};
/** So weit reicht ein Arm von der Schulter bis zum Handgelenk (px), ohne dass die Schulter mitgeht */
export const armlaenge = (k: Koerper) => 0.19 * k.h * (0.6 + 0.4 * ((1 - k.bein - k.kopf * 0.9) / 0.36)) * 2;
