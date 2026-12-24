import type {P} from './rechnen';

// V2-WERKZEUGE: Ehrliche Daten. Achsen, Zeit, Lücken, Rundung und Veränderung als reine Rechnung, ohne festes Aussehen. Übersicht: docs/V2-WERKZEUGE.md
// Die Szene zeichnet daraus eine Linie, eine Landebahn oder Kinositze. Bild und Zahl kommen immer aus demselben Aufruf.

// ─── Schreiben und Runden ─────────────────────────────────────────────────────────────────────────────────
/** Kaufmännisch runden, auch bei 1,005 oder −2,5. Null hat nie ein Minus */
export const runde = (wert: number, stellen = 0) => { if (!Number.isFinite(wert)) throw new Error('runde(): keine Zahl'); const [m, e = '0'] = String(Math.abs(wert)).split('e'), [n, f = '0'] = String(Math.round(Number(`${m}e${Number(e) + stellen}`))).split('e'); return Math.sign(wert) * Number(`${n}e${Number(f) - stellen}`) || 0; };
export type Einheit = '%' | 'Prozentpunkte' | '€' | '$' | 'Mio. €' | 'Mrd. €' | '';
/** Deutsche Zahl mit echtem Minus und festem Leerzeichen. gerundet = true heißt: Der wahre Wert ist ein anderer, im Text „rund“ sagen */
export const schreibe = (wert: number, einheit: Einheit = '', {stellen = 0, plus = false}: {stellen?: number; plus?: boolean} = {}) => { const r = runde(wert, stellen), z = Math.abs(r).toLocaleString('de-DE', {minimumFractionDigits: stellen, maximumFractionDigits: stellen}); return {text: `${r < 0 ? '−' : plus && r > 0 ? '+' : ''}${z}${einheit ? `\u00A0${einheit}` : ''}`, wert: r, gerundet: Math.abs(r - wert) > 1e-9 * Math.max(1, Math.abs(wert))}; };
/** Runden einzelne Teile so, dass sie nicht mehr zur Summe passen? differenz ≠ 0 im Bild nennen („Rundungsdifferenz“) oder mit verteile() ganze Einheiten vergeben */
export const rundungsprobe = (teile: number[], stellen = 0) => { const einzeln = teile.map((t) => runde(t, stellen)), summe = runde(teile.reduce((a, b) => a + b, 0), stellen); return {einzeln, summe, differenz: runde(einzeln.reduce((a, b) => a + b, 0) - summe, stellen)}; };

// ─── Veränderung ──────────────────────────────────────────────────────────────────────────────────────────
/** Von alt nach neu. prozent bezieht sich immer auf alt (nur sinnvoll über null). noetig = Anstieg in Prozent, der einen Verlust wieder ausgleicht: 0 ohne Verlust, null bei Totalverlust, denn von null führt kein Prozentsatz zurück */
export const veraenderung = (alt: number, neu: number) => { if (!(alt > 0) || !Number.isFinite(neu)) throw new Error('veraenderung(): Prozent brauchen einen Ausgangswert über null'); return {absolut: neu - alt, prozent: (neu / alt - 1) * 100, faktor: neu / alt, noetig: neu >= alt ? 0 : neu > 0 ? (alt / neu - 1) * 100 : null}; };
/** Zwei Prozentsätze vergleichen: 3 % → 2 % sind −1 Prozentpunkt, aber −33 %. text nennt immer Prozentpunkte */
export const satzwechsel = (alt: number, neu: number, stellen = 1) => { const p = neu - alt, s = schreibe(p, '', {stellen, plus: true}); return {punkte: p, prozent: alt > 0 ? (neu / alt - 1) * 100 : null, text: `${s.text}\u00A0${Math.abs(s.wert) === 1 ? 'Prozentpunkt' : 'Prozentpunkte'}`}; };
/** Treppe vom Anfang zum Ende (Umsatz → Kosten → Gewinn). Prüft, dass die Schritte wirklich beim Ende ankommen */
export const bruecke = (anfang: number, schritte: number[], ende: number, toleranz = 0.051) => { let s = anfang; const st = schritte.map((d) => { const von = s; s += d; return {von, bis: s, d}; }); if (Math.abs(s - ende) > toleranz) throw new Error(`bruecke(): Schritte ergeben ${runde(s, 2)}, nicht ${ende}`); return st; };

// ─── Wertachse ────────────────────────────────────────────────────────────────────────────────────────────
export type Achse = {/** Wert → Pixel */ p: (w: number) => number; /** Pixellänge ab null. Wirft bei einem Ausschnitt, denn Balken und Flächen ohne Nullpunkt lügen */ laenge: (w: number) => number; marken: {wert: number; p: number}[]; von: number; bis: number; /** Null ist nicht sichtbar: im Bild kennzeichnen */ ausschnitt: boolean};
/** Achse mit glatten Marken (1, 2, 2,5, 5 × 10ⁿ). Beginnt bei null, außer ausschnitt wird ausdrücklich erlaubt. Negative Werte ziehen die Achse unter null */
export const achse = (werte: number[], pixel: P, {ausschnitt = false, teile = 4, bis, von}: {ausschnitt?: boolean; teile?: number; von?: number; bis?: number} = {}): Achse => {
  if (!werte.length || werte.some((w) => !Number.isFinite(w))) throw new Error('achse(): Werte fehlen oder sind keine Zahlen');
  let a = von ?? Math.min(...werte, ...(ausschnitt ? [] : [0])), b = bis ?? Math.max(...werte, ...(ausschnitt ? [] : [0])); if (a === b) b = a + 1;
  if (!ausschnitt && (a > 0 || b < 0)) throw new Error('achse(): ohne Nullpunkt nur mit ausschnitt: true');
  const roh = (b - a) / teile, z = 10 ** Math.floor(Math.log10(roh)), s = [1, 2, 2.5, 5, 10].find((f) => f * z >= roh * (1 - 1e-9))! * z;
  if (von === undefined) a = Math.floor(a / s + 1e-9) * s; if (bis === undefined) b = Math.ceil(b / s - 1e-9) * s;
  if (werte.some((w) => w < a - 1e-9 || w > b + 1e-9)) throw new Error('achse(): Wert liegt außerhalb der Achse');
  const p = (w: number) => pixel[0] + ((w - a) / (b - a)) * (pixel[1] - pixel[0]), los = Math.ceil(a / s - 1e-9), aus = a > 0 || b < 0;
  return {p, laenge: (w) => { if (aus) throw new Error('laenge(): Balken und Flächen brauchen eine Achse ab null'); return Math.abs(p(w) - p(0)); }, marken: Array.from({length: Math.floor(b / s + 1e-9) - los + 1}, (_, i) => { const wert = Number(((los + i) * s).toPrecision(12)); return {wert, p: p(wert)}; }), von: a, bis: b, ausschnitt: aus};
};

// ─── Zeit ─────────────────────────────────────────────────────────────────────────────────────────────────
const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
/** „2026“, „2026-10“ oder „2026-10-06“ → Tage seit 1970. Monate und Jahre zählen ab ihrem ersten Tag. Ungültiges wie 2026-02-30 wirft */
export const tag = (d: string) => { const m = /^(\d{4})(?:-(\d\d))?(?:-(\d\d))?$/.exec(d); if (!m) throw new Error(`tag(): „${d}“ ist kein Datum`); const j = Number(m[1]), mo = Number(m[2] ?? 1), t = Number(m[3] ?? 1), u = new Date(Date.UTC(j, mo - 1, t)); if (u.getUTCMonth() !== mo - 1 || u.getUTCDate() !== t) throw new Error(`tag(): „${d}“ gibt es nicht`); return u.getTime() / 864e5; };
/** Tage → „6. Oktober 2026“, „06.10.2026“, „Oktober 2026“ oder „2026“ */
export const datum = (tage: number, art: 'lang' | 'kurz' | 'monat' | 'jahr' = 'lang') => { const u = new Date(Math.floor(tage + 1e-9) * 864e5), t = u.getUTCDate(), m = u.getUTCMonth(), j = u.getUTCFullYear(), z = (n: number) => String(n).padStart(2, '0'); return art === 'jahr' ? `${j}` : art === 'monat' ? `${MONATE[m]} ${j}` : art === 'kurz' ? `${z(t)}.${z(m + 1)}.${j}` : `${t}. ${MONATE[m]} ${j}`; };
/** Zeitachse mit echten Abständen: Ein Schaltjahr ist länger, eine Pause bleibt sichtbar. grenzen() liefert die Anfänge von Monaten oder Jahren im Bereich */
export const zeitachse = (von: string, bis: string, pixel: P) => { const a = tag(von), b = tag(bis); if (!(b > a)) throw new Error('zeitachse(): Ende liegt nicht nach dem Anfang'); const x = (d: string | number) => pixel[0] + (((typeof d === 'string' ? tag(d) : d) - a) / (b - a)) * (pixel[1] - pixel[0]);
  return {x, von: a, bis: b, /** Pixel → Tag */ tagBei: (px: number) => a + ((px - pixel[0]) / (pixel[1] - pixel[0])) * (b - a), grenzen: (art: 'jahr' | 'monat', jeder = 1) => { const aus: {tag: number; x: number; name: string}[] = [], u = new Date(a * 864e5); for (let i = 0; ; i++) { const t = Date.UTC(u.getUTCFullYear() + (art === 'jahr' ? i : 0), art === 'jahr' ? 0 : u.getUTCMonth() + i, 1) / 864e5; if (t > b) return aus; if (t >= a && i % jeder === 0) aus.push({tag: t, x: x(t), name: datum(t, art)}); } }}; };

// ─── Reihen mit Lücken ────────────────────────────────────────────────────────────────────────────────────
export type Messung = {datum: string; tag: number; wert: number};
/** Rohdaten prüfen: aufsteigend, keine doppelten Tage. null = kein Wert vorhanden und bleibt eine Lücke, wird nie zu 0 oder geraten.
 *  luecke = so viele Tage ohne Wert gelten schon als Unterbrechung (Tageskurse 5, Monatswerte 32) */
export const zeitreihe = (roh: (readonly [string, number | null])[], {luecke = Infinity}: {luecke?: number} = {}) => {
  const stuecke: Messung[][] = [[]]; let vor = -Infinity, letzter = -Infinity;
  for (const [d, w] of roh) { const t = tag(d); if (t <= vor) throw new Error(`zeitreihe(): ${d} ist doppelt oder nicht der Reihe nach`); vor = t; if (w === null) { if (stuecke[stuecke.length - 1].length) stuecke.push([]); continue; } if (!Number.isFinite(w)) throw new Error(`zeitreihe(): ${d} hat keinen gültigen Wert`); if (t - letzter > luecke && stuecke[stuecke.length - 1].length) stuecke.push([]); stuecke[stuecke.length - 1].push({datum: d, tag: t, wert: w}); letzter = t; }
  const s = stuecke.filter((x) => x.length), alle = s.flat(); if (!alle.length) throw new Error('zeitreihe(): keine Werte');
  return {stuecke: s, alle, werte: alle.map((m) => m.wert), hoch: alle.reduce((a, m) => (m.wert > a.wert ? m : a)), tief: alle.reduce((a, m) => (m.wert < a.wert ? m : a)), /** Alles auf 100 am Basistag, Lücken bleiben Lücken. Vergleicht die Entwicklung jeder Reihe in ihrer eigenen Währung. Was ein Anleger in Euro verdient hätte, zeigt das nicht (Wechselkurs fehlt) */ index: (basis: string) => { const b = alle.find((m) => m.datum === basis); if (!b || !(b.wert > 0)) throw new Error(`index(): am ${basis} gibt es keinen Wert über null`); const st = s.map((q) => q.map((m) => ({...m, wert: (m.wert / b.wert) * 100}))); return {stuecke: st, alle: st.flat()}; }};
};
/** Reihe bis zu einem Tag zeichnen. linien = ein Stück je zusammenhängendem Abschnitt. stand = letzter echter Wert, messpunkt = sein Ort im Bild: Marker, Datum und Zahl gehören dorthin.
 *  spitze läuft zwischen zwei Messungen weich weiter und ist dort kein Messwert. raste = Linie endet am letzten echten Wert, dann ist spitze = messpunkt. inLuecke = hier gibt es gerade keinen Wert */
export const verlauf = (reihe: Pick<ReturnType<typeof zeitreihe>, 'stuecke'>, bis: number, sx: (tag: number) => number, sy: (wert: number) => number, {raste = false}: {raste?: boolean} = {}) => {
  const linien: P[][] = [], punkt = (m: Messung): P => [sx(m.tag), sy(m.wert)]; let stand: Messung | null = null, spitze: P | null = null, inLuecke = true;
  for (const s of reihe.stuecke) { if (s[0].tag > bis) break; const l: P[] = []; inLuecke = false;
    for (let i = 0; i < s.length; i++) { const m = s[i]; if (m.tag <= bis) { l.push(punkt(m)); stand = m; continue; } if (raste) break; const v = s[i - 1], k = (bis - v.tag) / (m.tag - v.tag), a = punkt(v), b = punkt(m); l.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); break; }
    spitze = l[l.length - 1]; linien.push(l); if (s[s.length - 1].tag < bis) inLuecke = true; }
  return {linien, stand, messpunkt: stand && punkt(stand), spitze, inLuecke};
};
