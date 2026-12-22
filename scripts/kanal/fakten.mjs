#!/usr/bin/env node
// Faktenprüfung für Shorts und Langvideos: quellen.md (Belege) gegen Skript, Bildcode und Posting-Texte.
//   node scripts/kanal/fakten.mjs <ordner> [--bild] [--links] [--gesehen "Name"]     Regeln: docs/FAKTEN.md
// Das Werkzeug prüft Form, Rechnung und Widersprüche. Ob eine Quelle stimmt und richtig verstanden wurde, kann es nicht wissen.
import {createHash} from 'node:crypto';
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {basename, dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {findeZahlen, rechne, vergleiche, ZEITEINHEITEN} from './zahlen.mjs';

// Pflichtangaben je Aussagetyp. „wort“: So muss es im Skript erkennbar sein.
export const TYPEN = {
  Tatsache: {pflicht: ['Quelle']},
  Historisch: {pflicht: ['Quelle', 'Gilt']},
  Aktuell: {pflicht: ['Quelle', 'Gilt']},
  Gesetz: {pflicht: ['Quelle', 'Gilt']},
  Rechnung: {pflicht: ['Wert', 'Rechnung']},
  Prognose: {pflicht: ['Quelle', 'Gilt'], wort: /voraussichtlich|prognos|erwarte|rechnen? mit|rechnet|schätz|dürfte|könnte|wahrscheinlich/i},
  Einschätzung: {pflicht: ['Skript'], wort: /\b(?:ich|wir|uns|mein|unser)|finde|meinung|einschätzung|aus unserer sicht/i},
  Hypothese: {pflicht: ['Skript'], wort: /vermut|könnte|möglich|vielleicht|these|womöglich|wahrscheinlich|unklar|denkbar/i},
  Vereinfachung: {pflicht: ['Quelle', 'Grenze']},
  Unbestätigt: {pflicht: []},
};
const STATUS = ['offen', 'geprüft', 'verworfen'], FELDER = ['Wert', 'Größe', 'Quelle', 'Zitat', 'Gilt', 'Annahme', 'Rechnung', 'Grenze', 'Gegenquelle', 'Skript'];
const QUELLENART = ['Gesetz', 'Behörde', 'Zentralbank', 'Statistik', 'Studie', 'Verbraucherschutz', 'Unternehmen', 'Verband', 'Medien', 'Sonstige'];
const LAENDER = ['Baden-Württemberg', 'Bayern', 'Berlin', 'Brandenburg', 'Bremen', 'Hamburg', 'Hessen', 'Mecklenburg-Vorpommern', 'Niedersachsen', 'Nordrhein-Westfalen', 'Rheinland-Pfalz', 'Saarland', 'Sachsen-Anhalt', 'Sachsen', 'Schleswig-Holstein', 'Thüringen'];
const GROESSEN = {Umsatz: /umsatz|umsätze|erlös/i, EBITDA: /ebitda/i, EBIT: /ebit(?!da)|betriebsergebnis|operative[rnms]? (?:gewinn|ergebnis)/i, Gewinn: /(?<!operative[rnms]? )gewinn(?!e? nicht)|überschuss|jahresergebnis/i, Brutto: /brutto/i, Netto: /netto(?!erlös)/i, Durchschnitt: /durchschnitt|im schnitt|im mittel/i, Median: /median/i, Nominal: /nominal/i, Real: /\breal(?:e[rnms]?)?\b|kaufkraft/i};
const GRUPPEN = [['Umsatz', 'EBITDA', 'EBIT', 'Gewinn'], ['Brutto', 'Netto'], ['Durchschnitt', 'Median'], ['Nominal', 'Real']];
const ALT_BIS = '2026-12-21'; // Produktionen bis zu dieser Woche entstanden vor dem Beleg-Format und bleiben, wie sie sind

const laenderIn = (t) => LAENDER.filter((l) => new RegExp(`(?<![A-Za-zÄÖÜäöüß-])${l}(?![a-zäöüß]*-[A-Z])`).test(t));
const jahreIn = (t) => (String(t).match(/(?<![\d.,])(?:19|20)\d\d(?![\d,]|\.\d)/g) ?? []).map(Number);
const datum = (t) => { const m = /(\d{1,2})\.(\d{1,2})\.(\d{4})/.exec(t ?? ''); if (!m) return null; const d = new Date(Date.UTC(+m[3], m[2] - 1, +m[1])); return d.getUTCMonth() === m[2] - 1 && d.getUTCDate() === +m[1] ? d : null; };
const takt = (t) => (/monatlich|(?:pro|im|je|jeden) monat(?!s?vergleich)/i.test(t) ? 'Monat' : /jährlich|(?:pro|im|je|jedes) jahr(?! *\d)/i.test(t) ? 'Jahr' : /täglich|(?:pro|am|je|jeden) tag(?![a-z])/i.test(t) ? 'Tag' : null);
// Zitate aus englischen Berichten: „(englisch) €1,342 mil.“ → deutsche Schreibweise zum Vergleichen
const zitat = (t) => (/^\(englisch\)/.test(t) ? t.replace(/\d[\d,.]*\d/g, (z) => z.replace(/[.,]/g, (x) => (x === ',' ? '.' : ','))).replace(/(\d) euros? and (\d+) cents?/gi, '$1 Euro und $2 Cent') : t);
const zeigt = (z) => z.roh.replace(/\s+/g, ' ');

export const lesen = (text) => {
  const quellen = [], belege = [];
  for (const b of `\n${text}`.split(/\n(?=#{2,3} )/)) {
    const [kopf, ...rest] = b.trim().split('\n'), m = /^### ([QA]\d+)\s*·\s*(.+)$/.exec(kopf); if (!m) continue;
    const felder = {}, satz = [], unbekannt = [];
    for (const z of rest) { const f = /^- ([A-ZÄÖÜ][A-Za-zäöüß ]*):\s*(.*)$/.exec(z); if (f) { if (felder[f[1]] !== undefined) unbekannt.push(`${f[1]} doppelt`); felder[f[1]] = f[2].trim(); if (m[1][0] === 'A' && !FELDER.includes(f[1])) unbekannt.push(f[1]); } else if (z.trim()) satz.push(z.trim()); }
    if (m[1][0] === 'Q') quellen.push({id: m[1], name: m[2], ...felder});
    else { const [typ, ...st] = m[2].split('·').map((x) => x.trim()); belege.push({id: m[1], typ, status: st.join(' '), satz: satz.join(' '), felder, unbekannt}); }
  }
  const ohne = (/^Zahlen ohne Beleg:\s*(.+)$/m.exec(text)?.[1] ?? '').split(';').map((x) => x.trim()).filter((x) => x && x !== '–' && x !== '-');
  return {neu: /^## Kernaussagen/m.test(text), quellen, belege, ohne, sicht: /^Sichtprüfung:\s*(.+)$/m.exec(text)?.[1]?.trim() ?? ''};
};

const werteAus = (t) => String(t ?? '').split(';').map((x) => x.trim()).filter(Boolean).map((x) => { const z = findeZahlen(x)[0]; return z ? {...z, takt: takt(x)} : {roh: x, fehlt: true}; });

/** Sätze des gesprochenen Skripts, mit Abschnittsnummer; dazu die Regel aus dem Kopf */
export const skriptSaetze = (script) => {
  const saetze = [];
  script.trim().split(/\n\s*\n/).forEach((b, a) => { for (const z of b.split('\n').map((x) => x.trim()).filter((x) => x && !x.startsWith('#') && !/^\[.*\]$/.test(x))) for (const s of z.replace(/\|+/g, ' ').replace(/\s+/g, ' ').trim().split(/(?<=[a-zäöüß)“][.?!])\s+(?=[„A-ZÄÖÜ])/)) saetze.push({abschnitt: a, text: s, wo: 'Skript', hart: true}); });
  return {saetze, regel: /^#\s*Regel:\s*(.+)$/m.exec(script)?.[1]?.trim() ?? ''};
};

/** Sichtbare Texte im Bildcode. Große Zahlen und Titel zählen hart, Beschriftungen an Motiven sind Hinweise. */
export const bildTexte = (code) => {
  const c = code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:"'`])\/\/.*$/gm, '$1'), aus = [], weg = [];
  const attr = (tag, n) => new RegExp(`\\s${n}=(?:"([^"]*)"|\\{['"]([^'"]*)['"]\\}|\\{(-?[\\d.]+)\\})`).exec(tag)?.slice(1).find((x) => x !== undefined);
  for (const m of c.matchAll(/<(Zahl|NZ|Zaehler)\b[\s\S]*?\/>/g)) {
    weg.push(m[0]); const t = m[0]; if (t.includes('{...p}')) continue;
    if (m[1] === 'Zaehler') { const z = attr(t, 'ziel'); if (z) aus.push({wo: 'Bild (Zaehler)', hart: true, text: `${attr(t, 'vor') ?? ''}${z.replace('.', ',')}${attr(t, 'nachText') ?? ' €'}`}); else aus.push({wo: 'Bild (Zaehler)', unlesbar: true, text: t.slice(0, 90)}); }
    else if (attr(t, 'text') !== undefined) aus.push({wo: 'Bild (große Zahl)', hart: true, text: `${attr(t, 'text')} · ${attr(t, 'unter') ?? ''}`});
    else aus.push({wo: 'Bild (große Zahl)', unlesbar: true, text: t.replace(/\s+/g, ' ').slice(0, 90)});
  }
  let r = c; for (const w of weg) r = r.replace(w, '');
  for (const m of r.matchAll(/\{ab:[^{}]*?\ba: '([^']*)'(?:, b: '([^']*)')?/g)) aus.push({wo: 'Bild (Titel)', hart: true, text: `${m[1]} ${m[2] ?? ''}`});
  r = r.replace(/\{ab:[^{}]*\}/g, '');
  for (const m of r.matchAll(/"([^"\n]*\d[^"\n]*)"|'([^'\n]*\d[^'\n]*)'|>([^<>{}\n]*\d[^<>{}\n]*)</g)) { const t = m[1] ?? m[2] ?? m[3]; if (/€|\$|Cent|Euro|\d ?% ?[a-zäöü]|Prozent/.test(t) && !/^Rechnung|^Quelle/.test(t)) aus.push({wo: 'Bild (Beschriftung)', hart: false, text: t}); }
  return aus;
};

/** @returns {{fehler: string[], hinweise: string[], alt: boolean}} */
export const pruefe = ({quellen: text, script = '', code, texte = {}, heute = new Date(), karte = false, alt = false}) => {
  const fehler = [], hinweise = [], d = lesen(text), F = (t) => fehler.push(t), H = (t) => hinweise.push(t);
  if (!d.neu) { if (alt) H('quellen.md im alten Format: Belege werden hier nicht einzeln geprüft'); else F('quellen.md hat keinen Abschnitt „## Kernaussagen“ (Format: docs/FAKTEN.md)'); return {fehler, hinweise, alt}; }
  for (const l of [d.quellen, d.belege]) for (const x of new Set(l.map((y) => y.id).filter((y, i, a) => a.indexOf(y) !== i))) F(`${x} gibt es doppelt`);
  if (!d.belege.length) F('Keine einzige Kernaussage eingetragen');

  // 1. Quellen
  const Q = Object.fromEntries(d.quellen.map((q) => [q.id, q]));
  for (const q of d.quellen) {
    if (!/^https?:\/\/[^\s.]+\.\S+$/.test(q.Link ?? '') && !/^Datei .+/.test(q.Link ?? '')) F(`${q.id}: Link fehlt (https://… oder „Datei …“ bei Büchern und eigenen Unterlagen)`);
    if (!QUELLENART.includes(q.Art)) F(`${q.id}: Art „${q.Art ?? ''}“ unbekannt (${QUELLENART.join(', ')})`);
    const g = datum(q.Gelesen); if (!g) F(`${q.id}: „Gelesen: TT.MM.JJJJ“ fehlt oder ist kein Datum`); else if (g > heute) F(`${q.id}: Gelesen-Datum liegt in der Zukunft`);
    if (!q.Stand) F(`${q.id}: „Stand“ fehlt (Datum der Veröffentlichung, Fassung oder „ohne Datum“)`);
    if (!d.belege.some((b) => `${b.felder.Quelle ?? ''} ${b.felder.Gegenquelle ?? ''}`.match(/Q\d+/g)?.includes(q.id))) H(`${q.id} wird von keiner Aussage benutzt`);
  }

  // 2. Aussagen: Form, Zitat, Rechnung
  const werte = {}, kandidaten = [];
  for (const b of d.belege) {
    const f = b.felder, T = TYPEN[b.typ], wo = b.id; b.saetze = new Set();
    if (b.unbekannt.length) F(`${wo}: unbekanntes Feld ${b.unbekannt.join(', ')} (${FELDER.join(', ')})`);
    if (!T) { F(`${wo}: Aussagetyp „${b.typ}“ unbekannt (${Object.keys(TYPEN).join(', ')})`); continue; }
    if (!STATUS.includes(b.status)) F(`${wo}: Prüfstatus „${b.status || 'fehlt'}“ unzulässig (${STATUS.join(', ')})`);
    if (b.typ === 'Unbestätigt' && b.status === 'geprüft') F(`${wo}: unbestätigte Aussage darf nicht „geprüft“ sein`);
    if (!b.satz) F(`${wo}: Die Aussage selbst fehlt (ein Satz unter der Überschrift)`);
    if (b.status === 'verworfen') continue;
    b.werte = werteAus(f.Wert); for (const w of b.werte) if (w.fehlt) F(`${wo}: Im Wert „${w.roh}“ steht keine Zahl`);
    b.werte = b.werte.filter((w) => !w.fehlt);
    for (const p of T.pflicht) if (!f[p] && !(p === 'Skript' && karte)) F(`${wo} (${b.typ}): „${p}“ fehlt`);
    for (const feld of ['Quelle', 'Gegenquelle']) if (f[feld]) {
      const ids = f[feld].match(/Q\d+/g) ?? []; if (!ids.length) F(`${wo}: ${feld} nennt keine Quellen-Nummer (Q1, Fundstelle)`);
      for (const id of ids) if (!Q[id]) F(`${wo}: ${feld} ${id} gibt es nicht`);
      for (const teil of f[feld].split(';')) if (/Q\d+/.test(teil) && teil.replace(/Q\d+/g, '').replace(/[^A-Za-zÄÖÜäöüß0-9§]/g, '').length < 2) F(`${wo}: Fundstelle fehlt bei ${teil.trim()} (Seite, Tabelle, Paragraf oder Abschnitt)`);
    }
    if (f.Größe && !GROESSEN[f.Größe]) F(`${wo}: Größe „${f.Größe}“ unbekannt (${Object.keys(GROESSEN).join(', ')})`);
    if (b.typ === 'Gesetz') { if (f.Quelle && !/§|Art\.|Artikel|Anlage|Anhang/.test(f.Quelle)) F(`${wo}: Gesetz ohne Paragraf oder Artikel`); if (f.Gilt && !/in Kraft|beschlossen|Entwurf|außer Kraft/.test(f.Gilt)) F(`${wo}: „Gilt“ muss den Rechtsstand nennen: in Kraft, beschlossen, Entwurf oder außer Kraft`); }
    if (b.typ === 'Aktuell' && f.Gilt && !jahreIn(f.Gilt).length) F(`${wo}: veränderliche Angabe ohne Stand (Jahr oder Datum in „Gilt“)`);
    if (['Tatsache', 'Historisch', 'Aktuell'].includes(b.typ)) {
      if (jahreIn(`${f.Gilt ?? ''} ${b.satz}`).some((j) => j > heute.getFullYear())) F(`${wo}: liegt in der Zukunft, ist also keine Tatsache (Typ Prognose oder Gesetz)`);
      else if (/prognos|voraussichtlich|erwartet|dürfte|geplant/i.test(`${b.satz} ${f.Zitat ?? ''}`)) H(`${wo}: klingt nach Prognose, ist aber als ${b.typ} eingetragen`);
    }
    if (f.Zitat) for (const w of b.werte) { const zz = findeZahlen(zitat(f.Zitat)), gleich = (z, m) => vergleiche(w, z.wert * m) || vergleiche({...z, wert: z.wert * m, genau: z.genau * m}, w.wert); // Tabellen nennen „Mio. €“ oft nur im Kopf
      if (zz.length && !zz.some((z) => (gleich(z, 1) || (!z.einheit && z.genau < 1e6 && (gleich(z, 1e6) || gleich(z, 1e3)) && /…/.test(f.Zitat))) && (!z.einheit || !w.einheit || z.einheit === w.einheit))) F(`${wo}: Wert „${zeigt(w)}“ steht nicht im eigenen Zitat`); }
    if (b.typ !== 'Rechnung' && b.werte.length && !f.Zitat) H(`${wo}: Zahl ohne Zitat aus der Quelle, ein Ablesefehler fällt so nicht auf`);
    b.werte.forEach((w, i) => { const v = {v: w.wert, e: w.einheit, g: f.Größe ?? null, status: b.status, typ: b.typ, id: b.id}; werte[`${b.id}.${i + 1}`] = v; if (!i) werte[b.id] = v; });
    const eigenes = (f.Quelle?.match(/Q\d+/g) ?? []).map((i) => Q[i]).filter(Boolean);
    if (eigenes.length && eigenes.every((q) => ['Unternehmen', 'Verband'].includes(q.Art)) && !f.Gegenquelle && !f.Größe) H(`${wo}: nur ${eigenes[0].Art} als Quelle (eigenes Interesse). Bei eigenen Geschäftszahlen in Ordnung, sonst unabhängige Stelle suchen`);
    if (eigenes.length && eigenes.every((q) => ['Medien', 'Sonstige'].includes(q.Art))) H(`${wo}: nur aus zweiter Hand (${eigenes.map((q) => q.Art).join(', ')}). Gibt es die Originalquelle?`);
    const alter = eigenes.map((q) => datum(q.Gelesen)).filter(Boolean).map((g) => Math.floor((heute - g) / 864e5));
    if (['Aktuell', 'Gesetz', 'Prognose'].includes(b.typ) && alter.length && Math.min(...alter) > 30) H(`${wo}: vor ${Math.min(...alter)} Tagen gelesen und veränderlich. Gilt es noch?`);
    if (b.typ === 'Unbestätigt' || (b.status === 'offen' && karte)) H(`${wo}: ${b.typ === 'Unbestätigt' ? 'unbestätigt' : 'noch offen'}, nicht verwenden: ${b.satz.slice(0, 80)}`);
  }
  for (const b of d.belege) {
    if (b.status === 'verworfen' || !TYPEN[b.typ]) continue;
    const annahmen = [];
    for (const a of String(b.felder.Annahme ?? '').split(';').map((x) => x.trim()).filter(Boolean)) { const m = /^([a-z]\w*)\s*=\s*(.+)$/.exec(a), z = m && findeZahlen(m[2])[0]; if (!z) F(`${b.id}: Annahme „${a}“ bitte als „name = Zahl Einheit“`); else annahmen.push([m[1], {...z, takt: takt(m[2])}]); }
    kandidaten.push(...(b.werte ?? []).map((w) => ({b, w})), ...annahmen.map(([, w]) => ({b, w, annahme: true})));
    if (b.typ !== 'Rechnung' || !b.felder.Rechnung) continue;
    try {
      const r = rechne(b.felder.Rechnung, {...werte, ...Object.fromEntries(annahmen.map(([n, w]) => [n, {v: w.wert, e: w.einheit}]))}), w = b.werte?.[0]; if (!w) continue;
      if (!vergleiche(w, r.v)) F(`${b.id}: Rechnung ergibt ${r.v.toLocaleString('de-DE', {maximumFractionDigits: 4})}, eingetragen ist ${zeigt(w)}`);
      else if (r.e !== null && r.e !== w.einheit) F(`${b.id}: Rechnung ergibt ${r.e || 'eine Anzahl'}, eingetragen ist ${w.einheit || 'eine Anzahl'}`);
    } catch (e) { F(`${b.id}: ${e.message}`); }
    for (const id of new Set(b.felder.Rechnung.match(/A\d+/g) ?? [])) { const x = d.belege.find((y) => y.id === id); if (x && (x.status !== 'geprüft' || x.typ === 'Unbestätigt') && !karte) F(`${b.id}: rechnet mit ${id}, das nicht geprüft ist`); if (id === b.id) F(`${b.id}: rechnet mit sich selbst`); }
  }
  if (karte) return {fehler, hinweise, alt};

  // 3. Skript, Bild und Posting-Texte gegen die Aussagen
  const {saetze, regel} = skriptSaetze(script), klein = (t) => t.toLowerCase().replace(/[„“"‚‘]/g, '').replace(/\s+/g, ' ').trim();
  for (const b of d.belege) for (const s of String(b.felder.Skript ?? '').split(';').map(klein).filter(Boolean)) {
    const treffer = s === 'regel' ? saetze.filter((x) => klein(x.text).includes(klein(regel).replace(/\.$/, ''))) : saetze.filter((x) => klein(x.text).includes(s));
    if (s === 'regel' && regel) b.regel = true; else if (!treffer.length) F(`${b.id}: „${s}“ steht nicht (mehr) im Skript`);
    treffer.forEach((x) => { b.saetze.add(x); x.belegt = true; });
  }
  if (regel && !d.belege.some((b) => b.regel && b.status === 'geprüft' && b.typ !== 'Unbestätigt')) F('Die Regel des Skripts hat keinen geprüften Beleg („- Skript: Regel“ bei der passenden Aussage)');
  const frei = d.ohne.map((x) => ({roh: x, z: findeZahlen(x)[0], grund: /\(([^)]{3,})\)/.exec(x)?.[1]}));
  for (const x of frei) { if (!x.z || !x.grund) F(`Zahlen ohne Beleg: „${x.roh}“ braucht Zahl und Grund in Klammern`); else H(`ohne Beleg erlaubt: ${x.roh}`); }

  const konflikt = ({b, w}, z, s) => {
    const g = b.felder.Größe;
    if (g) { const gruppe = GRUPPEN.find((x) => x.includes(g)).filter((x) => GROESSEN[x].test(s)); if (gruppe.length && !gruppe.includes(g)) return `ist ${g}, der Text sagt ${gruppe.join('/')}`; }
    const gilt = b.felder.Gilt ?? '', land = laenderIn(s), belegt = laenderIn(`${gilt} ${b.satz}`); if (land.length && belegt.length && !land.some((l) => belegt.includes(l))) return `gilt für ${belegt.join(', ')}, der Text sagt ${land.join(', ')}`;
    const j = [...jahreIn(s), ...findeZahlen(s).filter((x) => !x.einheit && x.wert >= 1900 && x.wert < 2100 && x.wert % 1 === 0).map((x) => x.wert)], bj = jahreIn(`${gilt} ${b.satz}`);
    if (j.length && bj.length && !j.some((x) => bj.includes(x))) return `gilt für ${[...new Set(bj)].join(', ')}, der Text sagt ${[...new Set(j)].join(', ')}`;
    const t = takt(s); if (w.takt && t && w.takt !== t && !new RegExp(w.takt, 'i').test(s)) return `gilt pro ${w.takt}, der Text sagt pro ${t}`;
    return null;
  };
  const zahlPruefen = (z, s) => {
    const jahr = !z.einheit && z.wert >= 1900 && z.wert < 2100 && z.wert % 1 === 0 && !/\./.test(z.roh), melde = s.hart ? F : H, bei = `${s.wo}: „${s.text.slice(0, 90)}“ → ${zeigt(z)}`;
    if (jahr) { if (!d.belege.some((b) => jahreIn(`${b.felder.Gilt ?? ''} ${b.satz} ${b.felder.Annahme ?? ''}`).includes(z.wert))) H(`${bei}: Jahr kommt in keiner Aussage vor`); return; }
    if (z.wert === 0 && !s.hart) return;                            // Startwert einer Anzeige
    if (z.artikel && z.wert === 1 && !['€', '%'].includes(z.einheit)) return;
    if (frei.some((x) => x.z && x.z.wert === z.wert && (!z.einheit || x.z.einheit === z.einheit))) return;
    const zahl = kandidaten.filter((k) => vergleiche(z, k.w.wert)), passend = zahl.filter((k) => !z.einheit || z.einheit === k.w.einheit), stimmig = passend.filter((k) => !konflikt(k, z, s.text)), gut = stimmig.filter((k) => k.b.status === 'geprüft' && k.b.typ !== 'Unbestätigt');
    if (gut.length) { if (s.wo === 'Skript') { s.belegt = true; if (!gut.some((k) => k.b.saetze.has(s))) (gut.find((k) => !TYPEN[k.b.typ].wort) ?? gut[0]).b.saetze.add(s); } if (gut.every((k) => vergleiche(z, k.w.wert) === 'gerundet')) H(`${bei}: gerundet (${gut[0].b.id}: ${zeigt(gut[0].w)}), „rund“ oder „≈“ fehlt`); return; }
    if (!z.einheit && z.wert < 13) return;                          // „zwei Wege“, „drei Dinge“
    const weich = ZEITEINHEITEN.includes(z.einheit) && !passend.length; const sag = weich ? H : melde;
    if (stimmig.length) return sag(`${bei}: ${stimmig[0].b.id} ist ${stimmig[0].b.typ === 'Unbestätigt' ? 'unbestätigt' : 'noch nicht geprüft'}`);
    if (passend.length) return sag(`${bei}: ${passend[0].b.id} ${konflikt(passend[0], z, s.text)}`);
    if (zahl.length) return sag(`${bei}: falsche Einheit, ${zahl[0].b.id} nennt ${zeigt(zahl[0].w)}`);
    const groesse = kandidaten.find((k) => k.w.einheit === z.einheit && [1e3, 1e6, 1e9].some((m) => vergleiche(z, k.w.wert * m) || vergleiche(z, k.w.wert / m)));
    if (groesse) return sag(`${bei}: falsche Größenordnung (Tausend/Mio./Mrd.), ${groesse.b.id} nennt ${zeigt(groesse.w)}`);
    const nah = kandidaten.filter((k) => k.w.einheit === z.einheit && Math.abs(k.w.wert - z.wert) <= 0.15 * Math.abs(k.w.wert))[0];
    sag(`${bei}: ${nah ? `passt nicht zu ${nah.b.id} (${zeigt(nah.w)})` : 'keine Aussage mit dieser Zahl'}`);
  };
  const alle = [...saetze, ...Object.entries(texte).flatMap(([wo, t]) => t.split('\n').filter((z) => z.trim() && !/https?:\/\/|^#\S|PLATZHALTER/.test(z)).map((z) => ({wo, hart: true, text: z}))), ...(code === undefined ? [] : bildTexte(code))];
  for (const s of alle) { if (s.unlesbar) { H(`${s.wo}: Text entsteht erst beim Rendern, bitte ansehen: ${s.text}`); continue; } for (const z of findeZahlen(s.text)) zahlPruefen(z, s); }

  // 4. Muss man der Aussage anhören, was sie ist?
  for (const b of d.belege) {
    if (!b.saetze?.size) continue; const T = TYPEN[b.typ], erster = [...b.saetze][0].text.slice(0, 80);
    if (b.typ === 'Unbestätigt') F(`${b.id}: unbestätigte Aussage steht im Skript („${erster}“)`);
    else if (b.status !== 'geprüft') F(`${b.id}: steht im Skript, ist aber „${b.status}“`);
    if (T.wort) for (const s of b.saetze) if (!T.wort.test(s.text)) F(`${b.id}: ${b.typ} klingt im Skript wie eine Tatsache („${s.text.slice(0, 80)}“)`);
    if (b.typ === 'Gesetz' && /Entwurf|beschlossen/.test(b.felder.Gilt ?? '') && ![...b.saetze].some((s) => /soll|geplant|plant|entwurf|künftig|\bab\b|würde/i.test(s.text))) F(`${b.id}: ${/Entwurf/.test(b.felder.Gilt) ? 'nur ein Entwurf' : 'noch nicht in Kraft'}, klingt im Skript aber wie geltendes Recht („${erster}“)`);
    const land = laenderIn(b.felder.Gilt ?? ''); if (land.length && !laenderIn(saetze.map((s) => s.text).join(' ')).some((l) => land.includes(l))) H(`${b.id}: gilt nur für ${land.join(', ')}, im Skript fällt das Land nicht`);
    if (b.felder.Grenze) H(`${b.id}: Einschränkung im Video erkennbar? ${b.felder.Grenze.slice(0, 110)}`);
  }
  // Das Beispiel muss im selben oder im vorigen Sinnabschnitt angekündigt sein
  const BEISPIEL = /beispiel|\bnimm|\bnehmen wir|angenommen|stell dir|\brechne|gerechnet|\bwenn |\bbei (?:\S+ ){0,3}(?:€|euro\b)/i;
  for (const b of d.belege.filter((x) => x.typ === 'Rechnung' && x.felder.Annahme && x.saetze?.size)) {
    const nah = [...b.saetze].map((s) => s.abschnitt); if (!saetze.some((s) => nah.some((a) => a - s.abschnitt === 0 || a - s.abschnitt === 1) && BEISPIEL.test(s.text))) F(`${b.id}: Modellrechnung ist im Skript nicht als Beispiel erkennbar`);
  }
  const nackt = saetze.filter((s) => !s.belegt && /\b(?:immer|nie|niemals|alle|jede[rmns]?|keine?r?|einzige[rn]?|verboten|erlaubt|muss|müssen|darf|dürfen|meisten|größte[rn]?|teuerste[rn]?|deshalb|weil)\b/i.test(s.text) && !/\?$/.test(s.text));
  if (nackt.length) H(`${nackt.length} starke Sätze ohne zugeordnete Aussage, bitte selbst entscheiden:\n${nackt.slice(0, 8).map((s) => `    · ${s.text.slice(0, 110)}`).join('\n')}${nackt.length > 8 ? '\n    · …' : ''}`);

  // 5. Bild
  if (code !== undefined) {
    for (const m of code.matchAll(/<LinienChart\b[\s\S]*?\/>/g)) { const y = /yVon=\{([^}]+)\}/.exec(m[0])?.[1]; if (!(Number(y) <= 0)) H(`LinienChart beginnt bei ${y ?? '?'} statt null: Wirkt die Änderung dadurch größer? Achse sichtbar?`); }
    const bau = ['Saeulen', 'Stapel', 'Turm', 'Muenzturm', 'Geldflug', 'Punktfeld', 'Beleg', 'LinienChart'].filter((x) => new RegExp(`<${x}\\b`).test(code)); if (bau.length) H(`Maße nicht automatisch prüfbar, bitte ansehen: ${bau.join(', ')}`);
    const soll = pruefsumme(script, code); if (!d.sicht.includes(soll)) F(`Sichtprüfung ${/\[[0-9a-f]{8}\]/.test(d.sicht) ? 'gilt für einen älteren Stand' : 'fehlt'}. Nach dem Ansehen: node scripts/kanal/fakten.mjs <ordner> --gesehen "Name"`);
  }
  return {fehler, hinweise, alt};
};
export const pruefsumme = (script, code) => `[${createHash('sha256').update(`${script}\n${code}`).digest('hex').slice(0, 8)}]`;

/** Steht die Zahl überhaupt auf der verlinkten Seite? Nur Hinweise: PDF, Skriptseiten und Zahlen im falschen Zusammenhang bleiben Handarbeit. */
export const linkHinweise = async (text, hole) => {
  const d = lesen(text), aus = [];
  for (const q of d.quellen) {
    const bs = d.belege.filter((b) => b.status !== 'verworfen' && b.typ !== 'Rechnung' && b.felder.Wert && new RegExp(`${q.id}(?!\\d)`).test(b.felder.Quelle ?? '')); if (!/^http/.test(q.Link ?? '')) continue;
    let s; try { s = await hole(q.Link); } catch (e) { aus.push(`${q.id}: nicht erreichbar (${e.message})`); continue; }
    if (s === null) { if (bs.length) aus.push(`${q.id}: kein lesbarer Text (PDF?), ${bs.map((b) => b.id).join(', ')} von Hand nachsehen`); continue; }
    const zahlen = findeZahlen(s);
    for (const b of bs) for (const w of werteAus(b.felder.Wert)) if (!w.fehlt && !zahlen.some((z) => (Math.abs(z.wert - w.wert) < 1e-9 * Math.max(1, w.wert)) && (!z.einheit || !w.einheit || z.einheit === w.einheit))) aus.push(`${b.id}: „${zeigt(w)}“ steht nicht auf der Seite von ${q.id}. Falsche Zahl oder falscher Link?`);
  }
  return aus;
};
const hole = async (url) => {
  const r = await fetch(url, {signal: AbortSignal.timeout(20000), headers: {'user-agent': 'Mozilla/5.0'}}); if (!r.ok) throw new Error(`HTTP ${r.status}`); if (!/html|text/.test(r.headers.get('content-type') ?? '')) return null;
  const roh = Buffer.from(await r.arrayBuffer()), kopf = `${r.headers.get('content-type')} ${roh.subarray(0, 3000).toString('latin1')}`;
  return new TextDecoder(/iso-8859|latin/i.test(kopf) ? 'latin1' : 'utf-8').decode(roh).replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&euro;/g, '€');
};

export const istAlt = (ordner) => { const m = /(\d{4}-\d\d-\d\d)_/.exec(ordner.replaceAll('\\', '/').split('/').filter((x) => /^\d{4}-\d\d-\d\d_/.test(x))[0] ?? ''); return !!m && m[1] <= ALT_BIS; };
export const ausOrdner = (o, {bild = false} = {}) => {
  const l = (p) => (existsSync(join(o, p)) ? readFileSync(join(o, p), 'utf8') : ''), code = ['Short.tsx', 'Video.tsx', 'Zeichnungen.tsx', 'Cover.tsx'].map(l).filter(Boolean).join('\n');
  return {quellen: l('quellen.md'), script: l('_stimme/1-script/script.txt'), code: bild ? code : undefined, texte: bild ? Object.fromEntries(['titel.txt', 'caption.txt'].map((x) => [x, l(`export/${x}`)]).filter((x) => x[1])) : {}, alt: istAlt(resolve(o))};
};
export const VORLAGE = `## Quellen

### Q1 · Name der Stelle: Titel der Seite
- Link: https://…
- Art: Behörde
- Stand: TT.MM.JJJJ
- Gelesen: TT.MM.JJJJ

## Kernaussagen

### A1 · Tatsache · offen
Die Aussage in einem Satz.
- Wert: 
- Quelle: Q1, Seite oder Abschnitt
- Zitat: 
- Gilt: Deutschland, Jahr
- Skript: Regel

## Freigabe

Zahlen ohne Beleg: –
Sichtprüfung: offen
`;
export const NICHT_BEWIESEN = 'Geprüft sind Form, Rechenweg und Widersprüche. Nicht geprüft: ob die Quelle recht hat, ob sie richtig verstanden wurde, ob etwas Wichtiges fehlt.';
export const bericht = ({fehler, hinweise, alt}) => [...fehler.map((x) => `✗ ${x}`), ...hinweise.map((x) => `⚠ ${x}`), fehler.length ? `\n✗ Fakten: ${fehler.length} offen` : alt && hinweise[0]?.includes('alten Format') ? '\n– Fakten: altes Format, nicht geprüft' : `\n✓ Kein Widerspruch gefunden. ${NICHT_BEWIESEN}`].join('\n');

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), ziel = args[0], an = (x) => args.includes(`--${x}`);
  if (!ziel || !existsSync(ziel)) { console.log('Aufruf: node scripts/kanal/fakten.mjs <ordner oder recherche/Txx.md> [--bild] [--links] [--gesehen "Name"]'); process.exit(1); }
  const karte = ziel.endsWith('.md'), ordner = !karte && basename(resolve(ziel)) === '_stimme' ? dirname(resolve(ziel)) : ziel;
  if (an('gesehen')) {
    const name = args[args.indexOf('--gesehen') + 1], p = join(ordner, 'quellen.md'), x = ausOrdner(ordner, {bild: true}); if (!name || name.startsWith('--') || !x.code || !/^Sichtprüfung:/m.test(x.quellen)) { console.log('✗ Name, Bildcode oder Zeile „Sichtprüfung:“ in quellen.md fehlt'); process.exit(1); }
    writeFileSync(p, x.quellen.replace(/^Sichtprüfung:.*$/m, () => `Sichtprüfung: ${new Date().toLocaleDateString('de-DE', {day: '2-digit', month: '2-digit', year: 'numeric'})} ${name} ${pruefsumme(x.script, x.code)}`)); console.log('✓ Sichtprüfung für diesen Stand eingetragen. Ändert sich Skript oder Bild, gilt sie nicht mehr.');
  }
  const e = karte ? {quellen: readFileSync(ziel, 'utf8'), karte: true} : ausOrdner(ordner, {bild: an('bild') || an('gesehen')}), r = pruefe(e);
  (an('links') ? linkHinweise(e.quellen, hole) : Promise.resolve([])).then((h) => { r.hinweise.push(...h); console.log(bericht(r)); process.exit(r.fehler.length ? 1 : 0); });
}
