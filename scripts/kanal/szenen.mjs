// Prüft den Bildcode eines Shorts, egal ob klassische oder freie Szene. Reine Funktion, benutzt von short.mjs pruefen.
// Ein Bauteil im Code beweist nicht, dass man es sieht. Hier fallen nur eindeutige Fehler auf, den Rest zeigt die Sichtprüfung am Film (film.mjs).
// fehler = Quellen, Lesbarkeit, Platzhalter. hinweise = Gestaltung: nie ein Stopp (Arman, Phase 09E, 23.12.2026)
import {bauteile, UNKLAR} from './bildcode.mjs';
import {lesen} from './fakten.mjs';
import {imBild, OHNE_QUELLE} from './film.mjs';

/** App-Flächen von TikTok, Reels und Shorts: oben 200, unten ab 1570 */
export const SICHER = {oben: 200, unten: 1570, quelleMin: 22, untertitelMin: 48};
const ZEICHEN = 0.5; // vorsichtig geschätzte Buchstabenbreite im Verhältnis zur Schriftgröße

/** dauer = Länge des Videos in Sekunden, soweit bekannt */
export const pruefeSzene = ({code: roh, quellen = '', alt = false, zeichnungen = true, dauer}) => {
  const fehler = [], hinweise = [], F = (t) => fehler.push(t), H = (t) => hinweise.push(t), code = roh.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:"'`])\/\/.*$/gm, '$1'), d = lesen(quellen);
  const teile = bauteile(code, ['Quelle', 'Untertitel', 'Sprechtext']).map((x) => (x.name === 'Sprechtext' ? {...x, name: 'Untertitel', gruppe: true} : x)), q = teile.filter((x) => x.name === 'Quelle'), u = teile.filter((x) => x.name === 'Untertitel'), kurz = (t) => t.text.replace(/\s+/g, ' ').slice(0, 90);
  const zahl = (t, n, sonst) => (t.werte[n] === undefined ? (t.rest ? null : sonst) : typeof t.werte[n] === 'number' ? t.werte[n] : null); // null = erst beim Rendern bekannt
  if (/PLATZHALTER/.test(roh)) F('PLATZHALTER im Code');
  if (/[\u{1F300}-\u{1FAFF}]/u.test(code)) (alt ? F : H)('Emojis im Bild. Arman mag sie nicht, und jedes Gerät zeichnet sie anders');
  // Quellen: neue Shorts ordnen jede Angabe einer Aussage aus quellen.md zu. Ältere behalten die alte Regel.
  if (alt) { if (q.length < 2) F(`mindestens 2 Quellenangaben im Bild (${q.length})`); }
  else {
    const gezeigt = new Map();
    for (const t of q) {
      const {beleg: ids, text} = t.werte;
      if (typeof ids !== 'string' || !ids.trim()) { F(`Quelle ohne lesbare Zuordnung: ${kurz(t)} → beleg="A1" ergänzen`); continue; }
      for (const id of ids.split(/[\s,]+/).filter(Boolean)) {
        const a = d.belege.find((x) => x.id === id); if (!a) { F(`Quelle nennt ${id}, das steht nicht in quellen.md`); continue; }
        if (a.status !== 'geprüft') F(`Quelle zeigt ${id}, die Aussage ist aber „${a.status || 'ohne Status'}“`);
        gezeigt.set(id, [...(gezeigt.get(id) ?? []), t]); const name = d.quellen.find((x) => new RegExp(`^${x.id}(?!\\d)`).test(a.felder.Quelle ?? ''))?.name ?? '', worte = name.match(/[A-Za-zÄÖÜäöüß]{4,}/g) ?? [];
        if (typeof text === 'string' && worte.length && !worte.some((w) => text.toLowerCase().includes(w.toLowerCase()))) H(`${id}: im Bild steht „${text}“, die Quelle heißt „${name}“. Gleiche Stelle?`);
      }
      if (text !== UNKLAR && !(text === undefined && t.rest) && !String(text ?? '').trim()) F('Quelle ohne Text');
    }
    const fehlt = d.belege.filter((a) => a.status === 'geprüft' && !OHNE_QUELLE.includes(a.typ) && !gezeigt.has(a.id)).map((a) => a.id);
    if (fehlt.length) F(`Quelle im Bild fehlt für ${fehlt.join(', ')}. Eine Angabe darf mehrere tragen: beleg="A1 A2". Zweige, die nie laufen, zählen nicht`);
    for (const [id, ts] of gezeigt) {
      const z = imBild(d.belege.find((x) => x.id === id).felder['Im Bild']), fest = ts.map((t) => [zahl(t, 'ab'), zahl(t, 'bis')]);
      if (z && fest.every(([a, b]) => a != null && b != null && (z[0] >= b || z[1] <= a))) F(`${id}: laut quellen.md bei ${z.join('–')} s im Bild, laut Code bei ${fest.map((x) => x.join('–')).join(', ')} s`);
    }
  }
  // Lesbarkeit: gilt für feste Werte im Code. Berechnete Werte lassen sich nur ansehen.
  for (const t of teile) {
    const n = t.name, istQ = n === 'Quelle', min = istQ ? SICHER.quelleMin : SICHER.untertitelMin, g = zahl(t, 'g', istQ ? 25 : t.gruppe ? 62 : 74), y = zahl(t, 'y', istQ ? 1522 : 1408), li = zahl(t, 'links', 0), re = zahl(t, 'rechts', 0), {farbe, text, s} = t.werte;
    if ([y, g, li, re].includes(null)) H(`${n}: Lage oder Größe wird berechnet, am Film ansehen`);
    if (g !== null && g < min) F(`${n} zu klein: ${g} px, mindestens ${min}`);
    if (typeof s === 'number') F(`${n}: Zeit steht fest (s={${s}}), sie muss mitlaufen: ${kurz(t)}`);
    if (typeof farbe === 'string' && /^transparent$|,\s*0*(?:\.0+)?\s*\)$/.test(farbe.trim()) && (farbe.trim() === 'transparent' || /^(?:rgba|hsla)/.test(farbe.trim()))) F(`${n} ist durchsichtig (${farbe})`);
    let zeilen = t.gruppe && zahl(t, 'zeilen', 1) !== 1 ? 2 : 1;
    if (istQ && ![g, li, re].includes(null)) {
      const breite = 1080 - li - re, wort = typeof text === 'string' ? Math.max(0, ...text.split(/\s+/).map((w) => w.length)) * g * ZEICHEN : 1;
      if (li < 0 || re < 0 || breite < wort || breite <= 0) F(`Quelle liegt außerhalb des Bildes oder passt nicht hinein (links ${li}, rechts ${re}, Breite ${breite})`); else if (typeof text === 'string') zeilen = Math.max(1, Math.ceil((text.length * g * ZEICHEN) / breite));
    }
    if (y !== null && (y < SICHER.oben || y + (g ?? (istQ ? 25 : 74)) * (istQ ? 1.3 : 1.2) * zeilen > SICHER.unten)) F(`${n} liegt unter den App-Knöpfen (y ${y}, erlaubt ${SICHER.oben} bis ${SICHER.unten})`);
  }
  for (const t of q) { const a = zahl(t, 'ab'), b = zahl(t, 'bis'); if (a != null && b != null && b - a < 1.5) F(`Quelle nur ${(b - a).toFixed(1)} s zu sehen, mindestens 1,5`); if (a != null && dauer && a > dauer - 1.5) F(`Quelle erscheint bei ${a} s, also nach dem Ende oder zu knapp davor (Video ${dauer.toFixed(1)} s)`); }
  if (!u.length) F('Untertitel fehlen (oder stehen in einem Zweig, der nie läuft)');
  for (const t of u) if (Array.isArray(t.werte.worte) || t.werte.worte === null || (t.werte.worte === undefined && !t.rest)) F('Untertitel ohne Wörter');
  // Ab hier nur Gestaltung
  if (!/<Beleg\b/.test(code)) H('Kein echter Beleg im Bild. Würde ein Ausschnitt der Quelle die Aussage stärken?');
  if (!zeichnungen) H('Keine eigene Zeichnungen.tsx. Hat dieser Short ein eigenes Motiv?');
  if (/<Grund\b[^>]*art="stadt"/.test(code)) H('Hintergrund ist die alte Nachtstadt. Passt sie zu dieser Geschichte?');
  return {fehler, hinweise};
};
