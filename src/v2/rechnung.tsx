import React from 'react';
import {useStil, useUid} from './form';
import {c01, mix} from './rechnen';

// V2-WERKZEUGE: Lebende Rechnung. Beträge sind immer ganze Cent, damit Bild und Zahl nie auseinanderlaufen. Übersicht: docs/V2-WERKZEUGE.md
// Kein Tabellenblatt: Die Funktionen liefern den Stand zum Zeitpunkt t, die Szene macht daraus Stapel, Körbe, Häuser oder Schrift.
export const cent = (euro: number) => Math.round(euro * 100);
/** Cent → „1.234,50 €“. Echtes Minuszeichen. nachkomma: auto lässt ,00 weg */
export const euro = (ct: number, {nachkomma = 'auto', zeichen = true, plus = false}: {nachkomma?: 'auto' | 0 | 2; zeichen?: boolean; plus?: boolean} = {}) => { const n = nachkomma === 'auto' ? (ct % 100 === 0 ? 0 : 2) : nachkomma, z = (Math.abs(ct) / 100).toLocaleString('de-DE', {minimumFractionDigits: n, maximumFractionDigits: n}); return `${ct < 0 ? '−' : plus && ct > 0 ? '+' : ''}${z}${zeichen ? '\u00A0€' : ''}`; };

// ─── Buchungen ────────────────────────────────────────────────────────────────────────────────────────────
/** Geld verlässt „von“ bei t und kommt nach dauer Sekunden bei „nach“ an. stueck = in so vielen gleichen Teilen (Scheine, Münzen), sonst fließend */
export type Buchung = {t: number; dauer: number; von: string; nach: string; betrag: number; stueck?: number};
export type Stand = {konten: Record<string, number>; unterwegs: number; /** laufende Buchungen, k 0…1. wo = Weg 0…1 jedes Stücks, das gerade unterwegs ist: genau diese Stücke zeichnen */ laufend: {i: number; k: number; b: Buchung; wo: number[]}[]};
/** Kontostände zum Zeitpunkt t. Es geht nie Geld verloren: Summe aller Konten + unterwegs bleibt immer gleich.
 *  weg = Anteil der dauer, den ein Stück unterwegs ist. minus = Konten, die unter null dürfen (Dispo, Staat, „außen“), sonst Fehler */
export const buche = (anfang: Record<string, number>, buchungen: Buchung[], t: number, {weg = 0.5, minus = [] as string[]} = {}): Stand => {
  const konten = {...anfang}; let unterwegs = 0; const laufend: Stand['laufend'] = [];
  const w = Math.min(1, Math.max(0, weg));
  for (const [i, b] of buchungen.entries()) {
    if (!Number.isInteger(b.betrag) || b.betrag < 0) throw new Error('buche(): Beträge sind ganze Cent ab 0, die Richtung steht in von und nach');
    if (!(b.von in anfang) || !(b.nach in anfang)) throw new Error(`buche(): Konto „${b.von in anfang ? b.nach : b.von}“ fehlt im Anfangsstand`);
    const k = b.dauer > 0 ? c01((t - b.t) / b.dauer) : t >= b.t ? 1 : 0; if (k <= 0) continue;
    // Stücke: Stück j startet bei (j + 1) / n der Abgabezeit und ist w lang unterwegs. Zeichnung und Kontostand kommen aus derselben Rechnung
    const n = b.stueck ?? 0, wo = n ? Array.from({length: n}, (_, j) => { const ab = ((j + 1) / n) * (1 - w); return w > 0 ? (k - ab) / w : k >= ab ? 1 : -1; }) : [], stand = (teile: number) => Math.round((b.betrag * teile) / n), glatt = (q: number) => Math.round(b.betrag * c01(q));
    const raus = k >= 1 ? b.betrag : n ? stand(wo.filter((q) => q >= 0).length) : w >= 1 ? b.betrag : glatt(k / (1 - w)), da = k >= 1 ? b.betrag : n ? stand(wo.filter((q) => q >= 1).length) : w >= 1 ? 0 : glatt((k - w) / (1 - w));
    konten[b.von] -= raus; konten[b.nach] += da; unterwegs += raus - da; if (k < 1) laufend.push({i, k, b, wo: n ? wo.filter((q) => q >= 0 && q < 1) : [k]});
  }
  for (const [n, v] of Object.entries(konten)) if (v < 0 && anfang[n] >= 0 && !minus.includes(n)) throw new Error(`buche(): „${n}“ fällt bei ${t} s auf ${euro(v)}. Absicht? Dann in minus eintragen`);
  return {konten, unterwegs, laufend};
};

// ─── Posten ───────────────────────────────────────────────────────────────────────────────────────────────
export type Posten = {text: string; ct: number; /** erscheint */ ab: number; /** wird gestrichen */ bis?: number; h?: number};
export type Zeile = Posten & {i: number; /** 0…1 da */ k: number; /** Lage von oben, rückt nach, wenn etwas dazukommt oder geht */ y: number; gebucht: boolean};
/** Liste, die wächst und schrumpft. Ein Posten zählt genau dann zur Summe, wenn er fertig dasteht, und nicht mehr, sobald er gestrichen wird. */
export const posten = (liste: Posten[], t: number, {h = 80, dauer = 0.5}: {h?: number; dauer?: number} = {}) => {
  const s = (k: number) => k * k * (3 - 2 * k), auf = (x: Posten) => c01((t - x.ab) / dauer), ab = (x: Posten) => (x.bis === undefined ? 0 : c01((t - x.bis) / dauer)), gilt = (x: Posten, z: number) => z >= x.ab + dauer && (x.bis === undefined || z < x.bis);
  let y = 0; const zeilen: Zeile[] = []; liste.forEach((x, i) => { const k = s(auf(x)) * (1 - s(ab(x))); if (k > 0) { zeilen.push({...x, i, k, y, gebucht: gilt(x, t)}); y += (x.h ?? h) * k; } });
  const summe = (z: number) => liste.reduce((a, x) => a + (gilt(x, z) ? x.ct : 0), 0), wechsel = Math.max(-Infinity, ...liste.flatMap((x) => [x.ab + dauer, x.bis ?? Infinity]).filter((z) => z <= t));
  return {zeilen, hoehe: y, summe: summe(t), /** Summe vor der letzten Änderung und wann sie war, für <Ziffern> */ vorher: Number.isFinite(wechsel) ? summe(wechsel - 1e-6) : summe(t), seit: Number.isFinite(wechsel) ? t - wechsel : Infinity};
};

// ─── Schrift ──────────────────────────────────────────────────────────────────────────────────────────────
const BREIT = (z: string) => (/[0-9]/.test(z) ? 0.65 : /[.,:]/.test(z) ? 0.3 : /\s/.test(z) ? 0.24 : /[−+€]/.test(z) ? 0.68 : /[MW%]/.test(z) ? 0.92 : 0.6);
/** Zahl, deren Stellen einzeln weiterdrehen wie ein Zählwerk. Ziffern stehen fest untereinander, nichts wackelt. alt → neu mit k 0…1; bei 0 und 1 steht exakt der Text.
 *  Für Werte, die sich jedes Bild ändern, alt weglassen. a = Ausrichtung, breite = eigene Breite je Zeichen in em (bei anderer Schrift) */
export const Ziffern: React.FC<{x: number; y: number; g: number; f?: string; neu: string; alt?: string; k?: number; a?: 'start' | 'middle' | 'end'; dick?: number; schrift?: string; breite?: (z: string) => number; hoch?: boolean}> = ({x, y, g, f = 'white', neu, alt = neu, k = 1, a = 'middle', dick = 900, schrift, breite = BREIT, hoch = true}) => {
  const id = useUid(), st = useStil(), q = c01(k), n = Math.max(alt.length, neu.length), A = alt.padStart(n, '\u2007'), B = neu.padStart(n, '\u2007'), leer = (z: string) => z === '\u2007', w = (z: string) => (leer(z) ? 0 : breite(z)), spalten = Array.from({length: n}, (_, i) => mix(w(A[i]), w(B[i]), q) * g), ganz = spalten.reduce((s, v) => s + v, 0); let cx = x - (a === 'middle' ? ganz / 2 : a === 'end' ? ganz : 0);
  return <g fontFamily={schrift ?? st.schrift} fontWeight={dick} fontSize={g} fill={f} textAnchor="middle" style={{fontVariantNumeric: 'tabular-nums'}}><clipPath id={id}><rect x={x - ganz * 1.2 - g} y={y - g * 0.86} width={ganz * 2.4 + g * 2} height={g * 1.1} /></clipPath><g clipPath={`url(#${id})`}>{spalten.map((b, i) => { const m = cx + b / 2; cx += b; if (A[i] === B[i] || q >= 1 || q <= 0) { const z = q <= 0 ? A[i] : B[i]; return leer(z) ? null : <text key={i} x={m} y={y}>{z}</text>; } const d = Math.min(1, Math.max(0, q * 1.5 - ((n - 1 - i) / Math.max(1, n - 1)) * 0.5)), s = d * d * (3 - 2 * d), r = hoch ? -1 : 1; return <g key={i}>{!leer(A[i]) && <text x={m} y={y + r * s * g * 1.1}>{A[i]}</text>}{!leer(B[i]) && <text x={m} y={y - r * (1 - s) * g * 1.1}>{B[i]}</text>}</g>; })}</g></g>;
};
