// Prüft den Bildcode eines Shorts, egal ob klassische oder freie Szene. Reine Funktion, benutzt von short.mjs pruefen.
// fehler = Quellen, Lesbarkeit, Platzhalter. hinweise = Gestaltung: nie ein Stopp (Arman, Phase 09E, 23.12.2026)
import {lesen} from './fakten.mjs';

/** App-Flächen von TikTok, Reels und Shorts: oben 200, unten ab 1570 */
export const SICHER = {oben: 200, unten: 1570, quelleMin: 22, untertitelMin: 48};
const OHNE_QUELLE = ['Rechnung', 'Einschätzung', 'Hypothese', 'Unbestätigt'];

export const pruefeSzene = ({code: roh, quellen = '', alt = false, zeichnungen = true}) => {
  const fehler = [], hinweise = [], F = (t) => fehler.push(t), H = (t) => hinweise.push(t), code = roh.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:"'`])\/\/.*$/gm, '$1'), d = lesen(quellen);
  const tags = (n) => [...code.matchAll(new RegExp(`<${n}\\b(?:[^>"'{]|"[^"]*"|'[^']*'|\\{(?:[^{}]|\\{[^{}]*\\})*\\})*>`, 'g'))].map((m) => m[0]);
  const attr = (t, n) => { const m = new RegExp(`\\s${n}=(?:"([^"]*)"|\\{['"]([^'"]*)['"]\\}|\\{(-?[\\d.]+)\\}|(\\{))`).exec(t); return !m ? undefined : m[4] ? null : m[1] ?? m[2] ?? m[3]; }; // null = steht da, ist aber nicht lesbar
  const q = tags('Quelle');
  if (/PLATZHALTER/.test(roh)) F('PLATZHALTER im Code');
  if (/[\u{1F300}-\u{1FAFF}]/u.test(code)) F('Emojis im Bild');
  // Quellen: neue Shorts ordnen jede Angabe einer Aussage aus quellen.md zu. Ältere behalten die alte Regel.
  if (alt) { if (q.length < 2) F(`mindestens 2 Quellenangaben im Bild (${q.length})`); }
  else {
    const gezeigt = new Set();
    for (const t of q) {
      const ids = attr(t, 'beleg'), text = attr(t, 'text');
      if (!ids) { F(`Quelle ohne lesbare Zuordnung: ${t.slice(0, 90)} → beleg="A1" ergänzen`); continue; }
      for (const id of ids.split(/[\s,]+/).filter(Boolean)) {
        const a = d.belege.find((x) => x.id === id); if (!a) { F(`Quelle nennt ${id}, das steht nicht in quellen.md`); continue; }
        if (a.status !== 'geprüft') F(`Quelle zeigt ${id}, die Aussage ist aber „${a.status || 'ohne Status'}“`);
        gezeigt.add(id); const name = d.quellen.find((x) => (a.felder.Quelle ?? '').startsWith(x.id))?.name ?? '', worte = name.match(/[A-Za-zÄÖÜäöüß]{4,}/g) ?? [];
        if (text && worte.length && !worte.some((w) => text.toLowerCase().includes(w.toLowerCase()))) H(`${id}: im Bild steht „${text}“, die Quelle heißt „${name}“. Gleiche Stelle?`);
      }
      if (text !== null && !text?.trim()) F('Quelle ohne Text');
    }
    const fehlt = d.belege.filter((a) => a.status === 'geprüft' && !OHNE_QUELLE.includes(a.typ) && !gezeigt.has(a.id)).map((a) => a.id);
    if (fehlt.length) F(`Quelle im Bild fehlt für ${fehlt.join(', ')}. Eine Angabe darf mehrere tragen: beleg="A1 A2"`);
  }
  // Lesbarkeit: gilt für feste Werte im Code. Berechnete Werte lassen sich nur ansehen.
  for (const [n, min, hoehe] of [['Quelle', SICHER.quelleMin, 1.3], ['Untertitel', SICHER.untertitelMin, 1.2]]) for (const t of tags(n)) {
    const y = attr(t, 'y'), g = attr(t, 'g');
    if (y === null || g === null) H(`${n}: Lage oder Größe wird berechnet, auf dem Handy ansehen`);
    if (g != null && +g < min) F(`${n} zu klein: ${g} px, mindestens ${min}`);
    if (y != null && (+y < SICHER.oben || +y + (g ?? (n === 'Quelle' ? 25 : 74)) * hoehe > SICHER.unten)) F(`${n} liegt unter den App-Knöpfen (y ${y}, erlaubt ${SICHER.oben} bis ${SICHER.unten})`);
  }
  for (const t of q) { const a = attr(t, 'ab'), b = attr(t, 'bis'); if (a != null && b != null && +b - +a < 1.5) F(`Quelle nur ${(+b - +a).toFixed(1)} s zu sehen, mindestens 1,5`); }
  if (!/<Untertitel\b/.test(code)) F('Untertitel fehlen');
  // Ab hier nur Gestaltung
  if (!/<Beleg\b/.test(code)) H('Kein echter Beleg im Bild. Würde ein Ausschnitt der Quelle die Aussage stärken?');
  if (!zeichnungen) H('Keine eigene Zeichnungen.tsx. Hat dieser Short ein eigenes Motiv?');
  if (/<Grund\b[^>]*art="stadt"/.test(code)) H('Hintergrund ist die alte Nachtstadt. Passt sie zu dieser Geschichte?');
  return {fehler, hinweise};
};
