// Ton rechnen: wann ein Klang beginnt, wie laut die Musik ist, wo Stille liegt. Welcher Klang passt und ob überhaupt einer nötig ist, entscheidet das Video.
import {musikPegel} from '../shorts/ton';
export type Wort = {s: number; e: number};
export type Einsatz = {n: string; ab: number; v: number; rate?: number};
const weich = (k: number) => { const x = Math.min(1, Math.max(0, k)); return x * x * (3 - 2 * x); };
/** Gemessene Eigenschaften der Bestandsklänge. spitze = Sekunden bis zur lautesten Stelle, handy = Verlust in dB ohne Töne unter 300 Hz (grobe Näherung für kleine Lautsprecher) */
export const KLANG: Record<string, {spitze: number; handy: number}> = {tick: {spitze: 0.001, handy: 0}, pop: {spitze: 0.002, handy: 0}, ding: {spitze: 0.004, handy: 0}, stempel: {spitze: 0.002, handy: -11.5}, minus: {spitze: 0.005, handy: -15.7}, schnipp: {spitze: 0.07, handy: 0}, whoosh: {spitze: 0.257, handy: 0}};
/** Startzeit, damit die lauteste Stelle auf dem Bildmoment liegt. Ein whoosh muss 0,26 s vorher beginnen. rate = Abspieltempo */
export const einsatz = (n: string, moment: number, v: number, rate = 1): Einsatz => ({n, ab: Math.max(0, moment - (KLANG[n]?.spitze ?? 0) / rate), v, rate});
/** Reihe gleicher Ereignisse (Münzen, Häkchen, Steine): kleine, immer gleiche Abweichungen in Tonhöhe und Pegel, damit nicht derselbe Klang mehrmals kommt */
export const reihe = (n: string, momente: number[], v: number, {streuung = 0.06, laut = 1.5, steigt = 0}: {streuung?: number; laut?: number; steigt?: number} = {}): Einsatz[] =>
  momente.map((m, i) => { const z = (k: number) => { const x = Math.sin((i + 1) * k) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; }; return einsatz(n, m, v * 10 ** ((z(12.9898) * laut) / 20), (1 + z(78.233) * streuung) * (1 + steigt * i)); });
/** Musik nur dort, wo ein Feld steht. Sonst ist sie aus. Leere Liste = keine Musik */
export type Feld = {von: number; bis: number; unter?: number; frei?: number; ein?: number; aus?: number};
export const musikVerlauf = (s: number, worte: Wort[], felder: Feld[]) => Math.max(0, ...felder.map(({von, bis, unter = 0.045, frei = 0.13, ein = 0.6, aus = 0.6}) => (s < von || s > bis ? 0 : weich((s - von) / ein) * weich((bis - s) / aus) * musikPegel(s, worte, unter, frei))));
/** Faktor für bewusste Stille: 1 = normal, 0 = still. Auf Musik und Atmosphäre anwenden, die Stimme bleibt */
export const stille = (s: number, von: number, bis: number, rampe = 0.12) => (s <= von - rampe || s >= bis + rampe ? 1 : s < von ? 1 - weich((s - von + rampe) / rampe) : s > bis ? weich((s - bis) / rampe) : 0);
/** Nächste Sprechlücke zum Bildmoment, in die ein Klang der angegebenen Länge passt. Nie vor dem Filmanfang. null = keine in der Nähe, dann leiser, kürzer oder weglassen */
export const luecke = (moment: number, worte: Wort[], laenge: number, weite = 0.4): number | null => {
  const frei = [{s: 0, e: worte[0]?.s ?? Infinity}, ...worte.map((w, i) => ({s: w.e, e: worte[i + 1]?.s ?? Infinity}))].filter((l) => l.e - l.s >= laenge && l.e > l.s).map((l) => Math.min(l.e - laenge, Math.max(l.s, moment))).filter((x) => Math.abs(x - moment) <= weite);
  return frei.length ? frei.reduce((a, b) => (Math.abs(b - moment) < Math.abs(a - moment) ? b : a)) : null;
};
/** Geräusche der Sprache unterordnen. Ein Geräusch, dessen lauteste Stelle in ein Wort fällt, wird leiser; folgen zwei zu dicht, bleibt das lautere.
 *  anfang = so viele Sekunden ab dem ersten Wort gilt zusätzlich: leiser, damit der erste Satz sofort zu verstehen ist. wichtig = Namen, die nie wegfallen. Anlass: In den sieben Shorts der Woche 04.01.2027 lagen 27 bis 37 Geräusche je Minute, im VW-Short deckten sie den ersten Satz zu */
export const unterSprache = (e: Einsatz[], worte: Wort[], {db = -7, abstand = 0.5, anfang = 1.5, wichtig = []}: {db?: number; abstand?: number; anfang?: number; wichtig?: string[]} = {}): Einsatz[] => {
  const moment = (x: Einsatz) => x.ab + (KLANG[x.n]?.spitze ?? 0) / (x.rate ?? 1), start = worte[0]?.s ?? Infinity, bleibt: Einsatz[] = [];
  for (const x of [...e].sort((a, b) => moment(a) - moment(b))) { const v = bleibt[bleibt.length - 1]; if (!v || moment(x) - moment(v) >= abstand || wichtig.includes(x.n)) bleibt.push(x); else if (x.v > v.v && !wichtig.includes(v.n)) bleibt[bleibt.length - 1] = x; }
  return bleibt.map((x) => { const m = moment(x), auf = worte.some((w) => m >= w.s - 0.04 && m < w.e + 0.02), vorn = m >= start - 0.1 && m < start + anfang; return auf || vorn ? {...x, v: x.v * 10 ** (((auf ? db : 0) + (vorn ? -4 : 0)) / 20)} : x; });
};
/** Überblick zum Gegenhören, kein Urteil: Dichte, häufigster Klang, Klänge, die das Handy kaum wiedergibt.
 *  aufSprache zählt nur, ob die lauteste Stelle in ein Wort fällt, nicht wie lange der Klang die Stimme überlappt. 0 heißt also nicht: Sprache ungestört */
export const tonblick = (e: Einsatz[], worte: Wort[], dauer: number) => {
  const zahl = new Map<string, number>(); for (const x of e) zahl.set(x.n, (zahl.get(x.n) ?? 0) + 1);
  const oft = [...zahl].sort((a, b) => b[1] - a[1])[0], moment = (x: Einsatz) => x.ab + (KLANG[x.n]?.spitze ?? 0) / (x.rate ?? 1);
  return {jeMinute: dauer > 0 ? (e.length / dauer) * 60 : 0, haeufigster: oft ? {n: oft[0], anteil: oft[1] / e.length} : null, aufSprache: e.filter((x) => worte.some((w) => moment(x) >= w.s && moment(x) < w.e)).length, handyLeise: [...zahl.keys()].filter((n) => (KLANG[n]?.handy ?? 0) < -9)};
};
