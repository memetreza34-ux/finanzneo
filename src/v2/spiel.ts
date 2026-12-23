import {GRIFFE, Griff} from './figur';
import {mische} from './gesicht';
import {c01, mix, P} from './rechnen';

// V2-WERKZEUGE: Zeitverlauf von Handlungen. Reaktion, Ausholen, Übergabe, Fallen, Stapeln. Nur Zahlen, kein Aussehen. Übersicht: docs/V2-WERKZEUGE.md
const w = (k: number) => { const q = c01(k); return q * q * (3 - 2 * q); };
/** 0→1 ab t0 in d Sekunden, weich */
export const auf = (t: number, t0: number, d = 0.5) => w((t - t0) / d);
/** Bewegung mit Ausholen und Überschwingen: geht erst um „aus“ zurück, dann um „ueber“ zu weit, dann ans Ziel. Beides 0 = auf() */
export const schwung = (t: number, t0: number, d = 0.6, {aus = 0.08, ueber = 0.06}: {aus?: number; ueber?: number} = {}) => {
  const k = (t - t0) / d, st: P[] = [[0, 0], ...(aus ? [[0.24, -aus] as P] : []), ...(ueber ? [[0.78, 1 + ueber] as P] : []), [1, 1]];
  if (k <= 0) return 0; if (k >= 1) return 1; const i = st.findIndex((s) => s[0] > k), [a, b] = [st[i - 1], st[i]]; return mix(a[1], b[1], w((k - a[0]) / (b[0] - a[0])));
};
/** Jemand bemerkt etwas: erst die Augen, dann der Kopf, dann der Rumpf, zuletzt der Arm. Jeder Wert läuft 0→1. blinzeln 0…1 liegt auf der Kopfdrehung. tempo > 1 = schreckhafter */
export const reaktion = (t: number, t0: number, tempo = 1) => { const d = (t - t0) * tempo; return {auge: auf(d, 0, 0.12), kopf: schwung(d, 0.1, 0.42, {aus: 0, ueber: 0.05}), rumpf: auf(d, 0.24, 0.5), arm: schwung(d, 0.36, 0.55), blinzeln: d > 0.12 && d < 0.3 ? Math.sin(((d - 0.12) / 0.18) * Math.PI) : 0}; };
export type Uebergabe = {/** Hand, die nimmt: geht vor dem Kontakt auf, schließt sich am Kontakt */ nimmt: Griff; /** Hand, die gibt: öffnet sich erst beim Loslassen */ gibt: Griff; wer: 'gibt' | 'beide' | 'nimmt'; /** 0 = noch beim Geber … 1 = ganz beim Nehmer, für den Ort des Gegenstands */ k: number};
/** Übergabe ohne Moment, in dem niemand hält. kontakt = nehmende Hand liegt an, los = gebende lässt los */
export const uebergabe = (t: number, {kontakt, los, fest = GRIFFE.greift, weit = GRIFFE.offen}: {kontakt: number; los: number; fest?: Griff; weit?: Griff}): Uebergabe => {
  if (los < kontakt + 0.1) throw new Error('uebergabe(): los muss mindestens 0,1 s nach kontakt liegen, sonst schwebt der Gegenstand');
  const locker = mische(fest, weit, 0.35);
  return {nimmt: t < kontakt ? mische(locker, weit, auf(t, kontakt - 0.45, 0.3)) : mische(weit, fest, auf(t, kontakt, 0.1)), gibt: t < los ? fest : mische(mische(fest, weit, auf(t, los, 0.14)), locker, auf(t, los + 0.3, 0.4)), wer: t < kontakt + 0.1 ? 'gibt' : t < los ? 'beide' : 'nimmt', k: auf(t, kontakt, los - kontakt)};
};
/** Fällt aus hoehe px, prallt und bleibt liegen. hoch = Abstand über der Ruhelage (nie unter 0), stauch 0…1 = Eindrücken beim Aufprall. prall 0 = nasser Sack … 0,6 = Ball */
export const faellt = (t: number, {ab = 0, hoehe, g = 4200, prall = 0.22}: {ab?: number; hoehe: number; g?: number; prall?: number}) => {
  let d = t - ab; const T = Math.sqrt((2 * hoehe) / g); if (d <= 0) return {hoch: hoehe, liegt: false, stauch: 0, aufprall: ab + T}; if (d < T) return {hoch: hoehe - (g * d * d) / 2, liegt: false, stauch: 0, aufprall: ab + T};
  d -= T; const stauch = Math.exp(-11 * d) * Math.cos(d * 26); let v = g * T * prall; while (v > 40) { const D = (2 * v) / g; if (d < D) return {hoch: v * d - (g * d * d) / 2, liegt: false, stauch, aufprall: ab + T}; d -= D; v *= prall; } return {hoch: 0, liegt: true, stauch, aufprall: ab + T};
};
export type Lage = {/** Mitte der Unterkante */ p: P; /** Grad */ winkel: number};
/** Dinge aufeinander: Jedes steht auf der Oberkante des vorigen, auch wenn der Stapel sich biegt. winkel(i) = Neigung von Ding i in Grad, rutsch(i) = Versatz auf der Fläche in px */
export const stapel = (hoehen: number[], fussP: P, winkel: (i: number) => number = () => 0, rutsch: (i: number) => number = () => 0): Lage[] => { let p = fussP, v = 0; return hoehen.map((h, i) => { const a = (v * Math.PI) / 180, q: P = [p[0] + Math.cos(a) * rutsch(i), p[1] + Math.sin(a) * rutsch(i)], n = winkel(i), r = (n * Math.PI) / 180; p = [q[0] + Math.sin(r) * h, q[1] - Math.cos(r) * h]; v = n; return {p: q, winkel: n}; }); };
