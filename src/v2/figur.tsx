import React from 'react';
import {Form, Stil, Strang, useStil} from './form';
import {Kopf, Miene, Person, Profil} from './gesicht';
import {fuss, gelenk, mix, P, ton} from './rechnen';

// V2-WERKZEUGE: Hände und Körper mit echten Gelenken. Hände erreichen Gegenstände (zielL/zielR), Glieder behalten ihre Länge. Übersicht: docs/V2-WERKZEUGE.md

/** Stufenlose Hand. beug = Zeige- bis kleiner Finger 0 gestreckt … 1 eingerollt, daumen 0 abgespreizt … 1 angelegt, spreiz = Fächer, zange 0…1 = Zeigefinger zum Daumen */
export type Griff = {beug: [number, number, number, number]; daumen: number; spreiz: number; zange: number};
/** Startpunkte zum Mischen (mische aus gesicht.tsx), keine vollständige Liste */
export const GRIFFE: Record<string, Griff> = {
  offen: {beug: [0.05, 0, 0.05, 0.1], daumen: 0, spreiz: 1, zange: 0}, flach: {beug: [0, 0, 0, 0], daumen: 0.7, spreiz: 0.15, zange: 0}, greift: {beug: [0.55, 0.55, 0.58, 0.62], daumen: 0.8, spreiz: 0.1, zange: 0}, faust: {beug: [1, 1, 1, 1], daumen: 1, spreiz: 0, zange: 0},
  zeigt: {beug: [0, 0.95, 1, 1], daumen: 0.9, spreiz: 0, zange: 0}, pinzette: {beug: [0.2, 0.3, 0.45, 0.6], daumen: 0.35, spreiz: 0.5, zange: 1}, daumen: {beug: [1, 1, 1, 1], daumen: -0.5, spreiz: 0, zange: 0},
};
/** Hand, Nullpunkt = Handgelenk, Finger zeigen nach +x, Daumen oben (spiegel = unten). haelt = Gegenstand zwischen Handfläche und Fingern */
export const Hand: React.FC<{g?: Griff; haut: string; spiegel?: boolean; lang?: number; dick?: number; naegel?: string; falten?: number; haelt?: React.ReactNode}> = ({g = GRIFFE.offen, haut, spiegel, lang = 1, dick = 1, naegel, falten = 0, haelt}) => {
  const S = ton(haut, -0.26), r = (w: number) => (w * Math.PI) / 180, L = [56, 64, 60, 46], F = L.map((l, i) => {
    const k = g.beug[i], y = (-24 + i * 16) * dick, a = r((i - 1.5) * 9 * g.spreiz + (i === 0 ? g.zange * -6 : 0)), a2 = a + r(i === 0 ? g.zange * -46 : k * 10), l1 = l * lang * 0.56 * (1 - 0.3 * k), l2 = l * lang * 0.56 * (1 - 0.92 * k), b: P = [40, y], m: P = [b[0] + Math.cos(a) * l1, b[1] + Math.sin(a) * l1], e: P = [m[0] + Math.cos(a2) * l2, m[1] + Math.sin(a2) * l2];
    return {d: `M${b}Q${m} ${e}`, e, w: a2, k, i, y};
  });
  const da = r(mix(-72, 4, g.daumen)), dw = da + r(g.zange * 14 + (1 - Math.max(0, g.daumen)) * 16), t0: P = [6, -20 * dick], t1: P = [t0[0] + Math.cos(da) * 26 * lang, t0[1] - 6 + Math.sin(da) * 26 * lang], t2: P = [t1[0] + Math.cos(dw) * 22 * lang, t1[1] + Math.sin(dw) * 22 * lang], faust = g.daumen > 0.85 && g.beug[0] > 0.8;
  const daumen = <Strang teile={[[faust ? `M12 ${-20 * dick}Q46 ${-26 * dick} 64 ${2 * dick}` : `M${t0}Q${t1} ${t2}`, 23 * dick]]} f={haut} />;
  return (
    <g transform={spiegel ? 'scale(1 -1)' : undefined}>
      {!faust && daumen}
      <Strang teile={[[`M-2 0H34`, 66 * dick]]} f={haut} />{haelt && <g transform={spiegel ? 'scale(1 -1)' : undefined}>{haelt}</g>}
      <Strang teile={F.map((f): [string, number] => [f.d, 18.5 * dick])} f={haut} /><path d={`M2 0H40`} stroke={haut} strokeWidth={haelt ? 0 : 64 * dick} strokeLinecap="round" />
      <path d={F.slice(0, 3).map((f) => `M52 ${f.y + 8 * dick}h${10 + 14 * (1 - f.k)}`).join('')} stroke={S} strokeWidth={3.6} strokeLinecap="round" />
      {falten > 0 && <path d="M8 -12q10 6 20 0M4 8q14 6 26 0" stroke={S} strokeWidth={3} fill="none" opacity={falten} />}
      {naegel && F.filter((f) => f.k < 0.5).map((f) => <ellipse key={f.i} cx={f.e[0]} cy={f.e[1]} rx={8} ry={5.6} transform={`rotate(${(f.w * 180) / Math.PI} ${f.e[0]} ${f.e[1]})`} fill={naegel} />)}
      {faust && daumen}
    </g>
  );
};

/** Maße als Anteil der Körpergröße h (px). Kopf 0,24 = Zeichentrick, 0,14 = natürlich */
export type Koerper = {h: number; kopf: number; bein: number; schulter: number; huefte: number; bauch: number; arm: number; beinD: number; rund: number; /** Handgröße im Verhältnis zum Kopf, ohne Angabe 0,8 */ hand?: number; /** sichtbarer Hals, Anteil der Größe */ hals?: number; /** Länge von Ober- und Unterarm, ohne Angabe 0,19 */ armL?: number};
export const KOERPER: Koerper = {h: 520, kopf: 0.2, bein: 0.46, schulter: 0.21, huefte: 0.16, bauch: 0.1, arm: 0.075, beinD: 0.092, rund: 0};
export type Kleidung = {oben: string; unten: string; schuhe?: string; /** rock, mantel und kleid haben eine Länge 0 Hüfte … 1 Boden */ art?: 'hose' | 'rock' | 'mantel' | 'kleid'; lang?: number; aermel?: 'lang' | 'kurz'; muster?: React.ReactNode; vorn?: React.ReactNode};
/** Pose als Zahlen (Anteile der Größe, Nullpunkt Boden). Dadurch lassen sich zwei Posen mischen und eigene leicht schreiben */
export type Pose = {huefte: P; neig: number; kopf: number; handL: P; handR: P; fussL: P; fussR: P; knieL: number; knieR: number; ellL: number; ellR: number};
const STEHT: Pose = {huefte: [0, -0.47], neig: 0, kopf: 0, handL: [-0.17, -0.44], handR: [0.17, -0.44], fussL: [-0.07, 0], fussR: [0.07, 0], knieL: -1, knieR: 1, ellL: -1, ellR: 1};
export const POSEN: Record<string, Pose> = {
  steht: STEHT, zeigt: {...STEHT, handR: [0.42, -0.74], kopf: 4}, traegt: {...STEHT, handL: [0.08, -0.56], handR: [0.2, -0.54], neig: -5, ellR: -1}, jubelt: {...STEHT, handL: [-0.26, -1.08], handR: [0.26, -1.08], ellL: 1, ellR: -1, kopf: -6},
  denkt: {...STEHT, handR: [0.06, -0.8], handL: [0.12, -0.55], kopf: 8}, sitzt: {...STEHT, huefte: [0, -0.26], fussL: [0.2, 0], fussR: [0.28, 0], knieL: 1, ellR: -1, handL: [0.2, -0.32], handR: [0.24, -0.33]}, gebeugt: {...STEHT, huefte: [-0.05, -0.42], neig: 48, kopf: -24, handL: [0.3, -0.32], handR: [0.34, -0.28], knieL: 1, ellR: -1},
};
/** Gehen, Schleichen, Rennen. weg = Strecke in px, schritt = Schrittlänge in px. Die Figur im Video um genau „weg“ verschieben, dann rutscht kein Fuß. duck 0…1 = unter etwas hindurch */
export const gang = (weg: number, schritt: number, h: number, duck = 0): Pose => {
  const a = fuss(weg, schritt), b = fuss(weg, schritt, 0.5), s = Math.sin((weg / schritt) * Math.PI), g = Math.min(1, schritt / (h * 0.42));
  return {...STEHT, huefte: [-0.02 - duck * 0.06, -0.462 + g * 0.028 * Math.abs(s) + duck * 0.09], neig: 3 + g * 5 + duck * 58, kopf: -duck * 34, fussL: [b.x / h, b.y / h], fussR: [a.x / h, a.y / h], knieL: 1, knieR: 1, ellL: -1, ellR: -1, handL: [mix(-0.02 + 0.15 * g * Math.cos((weg / schritt) * Math.PI), 0.2, duck), mix(-0.47, -0.3, duck)], handR: [mix(-0.02 - 0.15 * g * Math.cos((weg / schritt) * Math.PI), 0.26, duck), mix(-0.47, -0.26, duck)]};
};
/** Scheitelhöhe einer Pose in px: passt die Figur unter eine Decke? */
export const scheitel = (k: Koerper, p: Pose) => { const t = 1 - k.bein - k.kopf * 0.92, n = (p.neig * Math.PI) / 180, q = ((p.neig * 0.45 + p.kopf) * Math.PI) / 180; return k.h * ((-p.huefte[1] * k.bein) / 0.46 + Math.cos(n) * t + Math.max(0.55, Math.cos(q)) * k.kopf * 0.98); };
/** Ganze Figur. Nullpunkt = Boden, Höhe etwa k.h. seite = Profil nach rechts (spiegeln mit scale(-1 1)). zielL/zielR = Punkt in px, den die Hand erreichen soll */
export const Figur: React.FC<{p: Person; kl: Kleidung; k?: Partial<Koerper>; pose?: Pose; m?: Partial<Miene>; dreh?: number; seite?: boolean; zielL?: P; zielR?: P; griffL?: Griff; griffR?: Griff; drehL?: number; drehR?: number; haeltL?: React.ReactNode; haeltR?: React.ReactNode; /** Gegenstand bleibt waagerecht, egal wie die Hand steht */ gerade?: boolean; kopf?: React.ReactNode; hut?: React.ReactNode}> = ({p, kl, k: kk, pose = STEHT, m, dreh = 0, seite, zielL, zielR, griffL = GRIFFE.greift, griffR = GRIFFE.greift, drehL = 0, drehR = 0, haeltL, haeltR, gerade, kopf, hut}) => {
  const st = useStil(), k = {...KOERPER, ...kk}, h = k.h, w = st.w, px = ([x, y]: P): P => [x * h, y * h], H: P = [pose.huefte[0] * h, (pose.huefte[1] * h * k.bein) / 0.46], T = (1 - k.bein - k.kopf * 0.92) * h, n = (pose.neig * Math.PI) / 180, dreht = (x: number, y: number): P => [H[0] + x * Math.cos(n) - y * Math.sin(n), H[1] + x * Math.sin(n) + y * Math.cos(n)];
  const sw = (k.schulter * h) / 2, hw = (k.huefte * h) / 2, SW = seite ? sw * 0.62 : sw, HW = seite ? hw * 0.8 : hw, bau = k.bauch * h * 0.35, A = k.arm * h, B = k.beinD * h, al = 0.185 * h, bl = (k.bein * h - B * 0.4) / 2, hs = (k.kopf * h) / 262;
  const aermel = kl.aermel ?? 'lang', art = kl.art ?? 'hose', schuh = kl.schuhe ?? '#2B2522', nackt = art === 'rock' || art === 'kleid';
  const bein = (s: -1 | 1, F: P, kn: number, f: string) => { const hp: P = [H[0] + (seite ? 0 : s * hw * 0.52), H[1] - 4], z = px(F), {g, e} = gelenk(hp, [z[0], z[1] - B * 0.42], bl, bl, (kn >= 0 ? 1 : -1)), q = seite || kn * s < 0 ? 1 : s; return <g key={s}><Strang ende="butt" teile={[[`M${hp}L${g}L${e[0]} ${e[1] + B * 0.06}`, B]]} f={f} /><Form d={`M${e[0] - q * B * 0.6} ${e[1] + B * 0.42}V${e[1] - B * 0.02}Q${e[0]} ${e[1] - B * 0.12} ${e[0] + q * B * 0.52} ${e[1] - B * 0.04}Q${e[0] + q * B * 1.2} ${e[1] + B * 0.04} ${e[0] + q * B * 1.22} ${e[1] + B * 0.42}Z`} f={schuh} w={w * 0.8} /></g>; };
  const arm = (s: -1 | 1, ziel: P, ell: number, G: Griff, dr: number, hae: React.ReactNode, f: string) => {
    const S = dreht(seite ? 0 : s * (SW - A * 0.42), -T + A * 0.55), {g, e} = gelenk(S, ziel, al, al * 0.95, (ell >= 0 ? 1 : -1)), wi = Math.atan2(e[1] - g[1], e[0] - g[0]), gr = (k.kopf * 0.34 * h) / 62 * 0.62 + (A / 40) * 0.24, kurz: P = [mix(S[0], g[0], 0.72), mix(S[1], g[1], 0.72)];
    return <g key={s}><g transform={`translate(${e[0]} ${e[1]}) rotate(${(wi * 180) / Math.PI + dr}) scale(${gr})`}><Stil w={(w * 0.72) / gr}><Hand g={G} haut={p.haut} haelt={hae && gerade ? <g transform={`translate(34 0) rotate(${-(wi * 180) / Math.PI - dr})`}>{hae}</g> : hae} spiegel={!seite && s < 0} falten={(p.alter ?? 0.3) > 0.7 ? 0.8 : 0} /></Stil></g><Strang teile={[[`M${S}L${g}L${e}`, A]]} f={aermel === 'kurz' ? p.haut : f} ende="round" />{aermel === 'kurz' && <Strang teile={[[`M${S}L${kurz}`, A * 1.24]]} f={f} />}</g>;
  };
  const TX = `M${-HW} ${B * 0.4}C${-HW * 1.02 - (seite ? 0 : bau)} ${-T * 0.35} ${-SW * 1.06} ${-T * 0.62} ${-SW} ${-T + A * 0.5}Q${-SW * 0.9} ${-T - 2} ${-SW * 0.3} ${-T - A * 0.18}H${SW * 0.3}Q${SW * 0.9} ${-T - 2} ${SW} ${-T + A * 0.5}C${SW * 1.06} ${-T * 0.62} ${HW * 1.02 + bau * (seite ? 2.4 : 1)} ${-T * 0.35} ${HW} ${B * 0.4}Z`;
  const lang = (kl.lang ?? 0.45) * k.bein * h, weit = HW * (art === 'mantel' ? 1.15 : 1.5), far = (c: string) => ton(c, -0.22), hd = pose.neig * 0.45 + pose.kopf, N = dreht(0, -T), hp: P = [N[0] + Math.sin((hd * Math.PI) / 180) * k.kopf * h * 0.5 + (seite ? k.kopf * h * 0.05 : 0), N[1] - Math.cos((hd * Math.PI) / 180) * k.kopf * h * 0.47];
  const kopfG = (n: React.ReactNode) => <g transform={`translate(${hp[0]} ${hp[1]}) scale(${hs})`}><Stil w={(w * 0.8) / hs} licht={[-18, -9]}>{n}</Stil></g>;
  const zL = zielL ?? px(pose.handL), zR = zielR ?? px(pose.handR), aL = arm(-1, zL, pose.ellL, griffL, drehL, haeltL, seite ? far(kl.oben) : kl.oben), aR = arm(1, zR, pose.ellR, griffR, drehR, haeltR, kl.oben);
  return (
    <Stil licht={[-A * 0.2, -A * 0.12]}>
      {!seite && !kopf && kopfG(<Kopf p={p} dreh={dreh} neig={hd} teil="haar" />)}{seite && aL}
      {bein(-1, pose.fussL, pose.knieL, nackt ? (seite ? far(p.haut) : p.haut) : seite ? far(kl.unten) : kl.unten)}{bein(1, pose.fussR, pose.knieR, nackt ? p.haut : kl.unten)}
      {art !== 'hose' && <Form d={`M${H[0] - HW} ${H[1] - 4}L${H[0] - weit} ${Math.min(0, H[1] + lang)}Q${H[0]} ${Math.min(6, H[1] + lang + 10)} ${H[0] + weit} ${Math.min(0, H[1] + lang)}L${H[0] + HW} ${H[1] - 4}Z`} f={art === 'rock' ? kl.unten : kl.oben} />}
      <Strang teile={[[`M${dreht(0, -T + 6)}L${mix(N[0], hp[0], 0.6)} ${mix(N[1], hp[1], 0.6)}`, k.kopf * h * 0.3]]} f={ton(p.haut, -0.16)} />
      <g transform={`translate(${H[0]} ${H[1]}) rotate(${pose.neig})`}><Form d={TX} f={kl.oben}>{kl.muster}</Form>{kl.vorn}</g>
      {kopfG(<>{kopf ?? (seite ? <Profil p={p} m={m} neig={hd} /> : <Kopf p={p} m={m} dreh={dreh} neig={hd} teil="gesicht" />)}{hut && <g transform={`rotate(${hd})`}>{hut}</g>}</>)}
      {!seite && aL}{aR}
    </Stil>
  );
};
