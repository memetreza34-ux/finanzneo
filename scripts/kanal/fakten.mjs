#!/usr/bin/env node
// Faktenprüfung für Shorts und Langvideos: quellen.md (Belege) gegen Skript, Bildcode und Posting-Texte.
//   node scripts/kanal/fakten.mjs <ordner> [--bild] [--links] [--sicht] [--gesehen "Name"]     Regeln: docs/FAKTEN.md
// Das Werkzeug prüft Form, Rechnung und Widersprüche. Ob eine Quelle stimmt und richtig verstanden wurde, kann es nicht wissen.
import {createHash} from 'node:crypto';
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {basename, dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {filmAus, filmmarke, juenger, OHNE_QUELLE, pruefeZeiten, sichtbilder, sichtbilderFehlen, slugAus} from './film.mjs';
import {medienOrdner, pruefeMedien} from './medien.mjs';
import {sichtstand} from './sichtstand.mjs';
import {findeZahlen, gespiegelt, rechne, vergleiche, ZEITEINHEITEN} from './zahlen.mjs';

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
const STATUS = ['offen', 'geprüft', 'verworfen'], FELDER = ['Wert', 'Größe', 'Quelle', 'Zitat', 'Gilt', 'Annahme', 'Rechnung', 'Grenze', 'Gegenquelle', 'Skript', 'Im Bild'];
const QUELLENART = ['Gesetz', 'Behörde', 'Zentralbank', 'Statistik', 'Studie', 'Verbraucherschutz', 'Unternehmen', 'Verband', 'Medien', 'Sonstige'];
const LAENDER = ['Baden-Württemberg', 'Bayern', 'Berlin', 'Brandenburg', 'Bremen', 'Hamburg', 'Hessen', 'Mecklenburg-Vorpommern', 'Niedersachsen', 'Nordrhein-Westfalen', 'Rheinland-Pfalz', 'Saarland', 'Sachsen-Anhalt', 'Sachsen', 'Schleswig-Holstein', 'Thüringen'];
const GROESSEN = {Umsatz: /umsatz|umsätze|erlös/i, EBITDA: /ebitda/i, EBIT: /ebit(?!da)|betriebsergebnis|operative[rnms]? (?:gewinn|ergebnis)/i, Gewinn: /(?<!operative[rnms]? )gewinn(?!e? nicht)|überschuss|jahresergebnis/i, Brutto: /brutto/i, Netto: /netto(?!erlös)/i, Verlust: /verlust|fehlbetrag|defizit/i, Durchschnitt: /durchschnitt|im schnitt|im mittel/i, Median: /median/i, Nominal: /nominal/i, Real: /\breal(?:e[rnms]?)?\b|kaufkraft/i};
const GRUPPEN = [['Umsatz', 'EBITDA', 'EBIT', 'Gewinn', 'Verlust'], ['Brutto', 'Netto'], ['Durchschnitt', 'Median'], ['Nominal', 'Real']];
const ALT_BIS = '2026-12-21'; // Produktionen bis zu dieser Woche entstanden vor dem Beleg-Format und bleiben, wie sie sind

const laenderIn = (t) => LAENDER.filter((l) => new RegExp(`(?<![A-Za-zÄÖÜäöüß-])${l}(?![a-zäöüß]*-[A-Z])`).test(t));
const jahreIn = (t) => (String(t).match(/(?<![\d.,])(?:19|20)\d\d(?![\d,]|\.\d)/g) ?? []).map(Number);
const datum = (t) => { const m = /(\d{1,2})\.(\d{1,2})\.(\d{4})/.exec(t ?? ''); if (!m) return null; const d = new Date(Date.UTC(+m[3], m[2] - 1, +m[1])); return d.getUTCMonth() === m[2] - 1 && d.getUTCDate() === +m[1] ? d : null; };
const takt = (t) => (/monatlich|(?:pro|im|je|jeden) monat(?!s?vergleich)/i.test(t) ? 'Monat' : /jährlich|(?:pro|im|je|jedes) jahr(?! *\d)/i.test(t) ? 'Jahr' : /täglich|(?:pro|am|je|jeden) tag(?![a-z])/i.test(t) ? 'Tag' : null);
// Zitate aus englischen Berichten: „(englisch) €1,342 mil.“ → deutsche Schreibweise zum Vergleichen
const zitat = (t) => (/^\(englisch\)/.test(t) ? t.replace(/\d[\d,.]*\d/g, (z) => z.replace(/[.,]/g, (x) => (x === ',' ? '.' : ','))).replace(/(\d) euros? and (\d+) cents?/gi, '$1 Euro und $2 Cent')
  .replace(/\b(?:more than|over|above)\b/gi, 'über').replace(/\b(?:less than|under|below)\b/gi, 'unter').replace(/\bat least\b/gi, 'mindestens').replace(/\b(?:up to|at most)\b/gi, 'höchstens').replace(/\b(?:around|about|approximately)\b/gi, 'rund').replace(/[€$]\s?(?=\d)/g, '') : t);
const zeigt = (z) => `${z.vor ?? ''}${z.roh}`.replace(/\s+/g, ' ').trim();
// Wörter, die ein Minus ausdrücken können, ohne dass ein Minuszeichen dasteht
const AB = /verlust|fehlbetrag|defizit|\bminus\b|negativ|rote[nrs]? zahlen|verlor|verlier|\bloss|\bsank|sink(?:t|en)|gesunken|\bfiel|gefallen|fällt|rückgang|schrumpf|gekürzt|einbruch|reduzier|niedriger|weniger(?! als)|billiger|günstiger|schulden|überz[io]g|überziehung|dispo|rabatt|nachlass|abzug|gesenkt|senk(?:t|en)/i, AUF = /gewinn|überschuss|\bplus\b|stieg|steig|gewachsen|wächst|wuchs|zugelegt|erhöh|höher|zuwachs|teurer/i;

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

const werteAus = (t) => String(t ?? '').split(';').map((x) => x.trim()).filter(Boolean).flatMap((x) => { const zz = findeZahlen(x), z = zz[0]; return !z ? [{roh: x, fehlt: true}] : (z.bereich && zz[1]?.bereich ? zz.slice(0, 2) : [z]).map((y) => ({...y, takt: takt(x)})); });

/** Sätze des gesprochenen Skripts, mit Abschnittsnummer; dazu die Kernaussage aus dem Kopf (früher „Regel“) */
export const skriptSaetze = (script) => {
  const saetze = [];
  script.trim().split(/\n\s*\n/).forEach((b, a) => { for (const z of b.split('\n').map((x) => x.trim()).filter((x) => x && !x.startsWith('#') && !/^\[.*\]$/.test(x))) for (const s of z.replace(/\|+/g, ' ').replace(/\s+/g, ' ').trim().split(/(?<=[a-zäöüß)“][.?!])\s+(?=[„A-ZÄÖÜ])/)) saetze.push({abschnitt: a, text: s, wo: 'Skript', hart: true}); });
  return {saetze, regel: /^#\s*(?:Kernaussage|Regel):\s*(.+)$/m.exec(script)?.[1]?.trim() ?? ''};
};

/** Sichtbare Texte im Bildcode. Große Zahlen und Titel zählen hart, Beschriftungen an Motiven sind Hinweise. */
export const bildTexte = (code) => {
  const c = code.replace(/&minus;|&#8722;|\\u2212/g, '−').replace(/&ndash;|\\u2013/g, '–').replace(/&nbsp;/g, ' ').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:"'`])\/\/.*$/gm, '$1'), aus = [], weg = [];
  const attr = (tag, n) => new RegExp(`\\s${n}=(?:"([^"]*)"|\\{['"]([^'"]*)['"]\\}|\\{(-?[\\d.]+)\\})`).exec(tag)?.slice(1).find((x) => x !== undefined);
  for (const m of c.matchAll(/<(Zahl|NZ|Zaehler)\b[\s\S]*?\/>/g)) {
    weg.push(m[0]); const t = m[0]; if (t.includes('{...p}')) continue;
    if (m[1] === 'Zaehler') { const z = attr(t, 'ziel'), n = /\snach=/.test(t) ? attr(t, 'nach') : 0; if (z !== undefined && n !== undefined && !/\s(?:vor|nachText)=\{[^'"]/.test(t)) aus.push({wo: 'Bild (Zaehler)', hart: true, text: `${attr(t, 'vor') ?? ''}${Number(z).toLocaleString('de-DE', {minimumFractionDigits: +n, maximumFractionDigits: +n}).replace('-', '−')}${attr(t, 'nachText') ?? ' €'}`}); else aus.push({wo: 'Bild (Zaehler)', unlesbar: true, text: t.slice(0, 90)}); }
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
export const pruefe = ({quellen: text, script = '', code, stand = '', film, zeilen, luecken = [], texte = {}, heute = new Date(), karte = false, alt = false}) => {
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
    if (f.Zitat && b.werte.length) {
      // Nur eine Richtung: Das Zitat muss den Wert hergeben. Umgekehrt würde „100“ auch „über 100“ belegen.
      const zz = findeZahlen(zitat(f.Zitat)), mal = (z, m) => ({...z, wert: z.wert * m, genau: z.genau * m}); if (!zz.length) H(`${wo}: Im Zitat steht keine Zahl, der Wert ist damit nicht belegt`);
      // Tabellen nennen „Mio. €“ oft nur im Kopf: mit „…“ im Zitat zählt die Zahl auch als Tausend oder Million
      const stufen = (z) => [z, ...(!z.einheit && z.genau < 1e6 && /…/.test(f.Zitat) ? [mal(z, 1e6), mal(z, 1e3)] : [])], einheit = (z, w) => !z.einheit || !w.einheit || z.einheit === w.einheit;
      for (const w of zz.length ? b.werte : []) {
        const treffer = zz.filter((z) => einheit(z, w)).flatMap(stufen).map((z) => vergleiche(w, z)).filter((x) => x && x !== 'weit'); if (treffer.length) { if (treffer.every((x) => x === 'grenze' || x === 'mehrdeutig')) H(`${wo}: Das Zitat nennt bei ${zeigt(w)} eine Grenze („höchstens“, „mindestens“, „über“), der Wert lässt sie weg`); continue; }
        const gegen = zz.find((z) => einheit(z, w) && stufen(z).some((x) => vergleiche(gespiegelt(w), x)));
        if (!gegen) F(`${wo}: Wert „${zeigt(w)}“ steht nicht im eigenen Zitat`);
        else if (gegen.unklar || AB.test(`${f.Größe ?? ''} ${gegen.wert > 0 ? f.Zitat : b.satz}`)) H(`${wo}: Vorzeichen von „${zeigt(w)}“ und Zitat verschieden, bitte selbst entscheiden, ob beides dasselbe meint`);
        else F(`${wo}: Vorzeichen von „${zeigt(w)}“ passt nicht zum Zitat („${zeigt(gegen)}“)`);
      }
    }
    if (b.typ !== 'Rechnung' && b.werte.length && !f.Zitat) H(`${wo}: Zahl ohne Zitat aus der Quelle, ein Ablesefehler fällt so nicht auf`);
    b.werte.forEach((w, i) => { const v = {v: w.wert, e: w.einheit, g: f.Größe ?? null, takt: w.takt, status: b.status, typ: b.typ, id: b.id}; werte[`${b.id}.${i + 1}`] = v; if (!i) werte[b.id] = v; });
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
      const r = rechne(b.felder.Rechnung, {...werte, ...Object.fromEntries(annahmen.map(([n, w]) => [n, {v: w.wert, e: w.einheit, takt: w.takt}]))}), w = b.werte?.[0]; if (!w) continue;
      const passt = vergleiche(w, r.v); if (passt === 'weit') H(`${b.id}: „${zeigt(w)}“ ist mathematisch richtig, das Ergebnis ${r.v.toLocaleString('de-DE', {maximumFractionDigits: 4})} liegt aber weit entfernt`);
      if (!passt) F(`${b.id}: Rechnung ergibt ${r.v.toLocaleString('de-DE', {maximumFractionDigits: 4})}, eingetragen ist ${zeigt(w)}`);
      else if (r.e !== null && r.e !== w.einheit) F(`${b.id}: Rechnung ergibt ${r.e || 'eine Anzahl'}, eingetragen ist ${w.einheit || 'eine Anzahl'}`);
    } catch (e) { F(`${b.id}: ${e.message}`); }
    for (const id of new Set(b.felder.Rechnung.match(/A\d+/g) ?? [])) { const x = d.belege.find((y) => y.id === id); if (x && (x.status !== 'geprüft' || x.typ === 'Unbestätigt') && !karte) F(`${b.id}: rechnet mit ${id}, das nicht geprüft ist`); if (id === b.id) F(`${b.id}: rechnet mit sich selbst`); }
  }
  if (karte) return {fehler, hinweise, alt};

  // 3. Skript, Bild und Posting-Texte gegen die Aussagen
  const {saetze, regel} = skriptSaetze(script), klein = (t) => t.toLowerCase().replace(/[„“"‚‘]/g, '').replace(/\s+/g, ' ').trim();
  for (const b of d.belege) for (const s of String(b.felder.Skript ?? '').split(';').map(klein).filter(Boolean)) {
    const kern = s === 'regel' || s === 'kernaussage', treffer = kern ? saetze.filter((x) => klein(x.text).includes(klein(regel).replace(/\.$/, ''))) : saetze.filter((x) => klein(x.text).includes(s));
    if (kern && regel) b.regel = true; else if (!treffer.length) F(`${b.id}: „${s}“ steht nicht (mehr) im Skript`);
    treffer.forEach((x) => { b.saetze.add(x); x.belegt = true; });
  }
  if (regel && !d.belege.some((b) => b.regel && b.status === 'geprüft' && b.typ !== 'Unbestätigt')) F('Die Kernaussage des Skripts hat keinen geprüften Beleg („- Skript: Kernaussage“ bei der passenden Aussage)');
  // Die Kernaussage darf frei formuliert sein. Dann soll aber feststehen, welcher Satz sie sagt.
  else if (regel && !d.belege.some((b) => b.regel && b.saetze.size)) H('Kernaussage: Welcher Satz sagt sie? Stück des Satzes ergänzen: „- Skript: Kernaussage; <Satzstück>“. Stehen alle Bedingungen mit drin?');
  const frei = d.ohne.map((x) => ({roh: x, z: findeZahlen(x)[0], grund: /\(([^)]{3,})\)/.exec(x)?.[1]}));
  for (const x of frei) { if (!x.z || !x.grund) F(`Zahlen ohne Beleg: „${x.roh}“ braucht Zahl und Grund in Klammern`); else H(`ohne Beleg erlaubt: ${x.roh}`); }

  const konflikt = ({b, w}, z, s) => {
    const g = b.felder.Größe;
    if (g) { const gruppe = GRUPPEN.find((x) => x.includes(g)).filter((x) => GROESSEN[x].test(s) && !(x === 'Verlust' && w.wert < 0) && !(g === 'Verlust' && z.wert < 0)); if (gruppe.length && !gruppe.includes(g)) return `ist ${g}, der Text sagt ${gruppe.join('/')}`; }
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
    if (!z.wert && !z.einheit) return;                              // „unter null“ nennt keinen Betrag
    if (frei.some((x) => x.z && x.z.wert === z.wert && (!z.einheit || x.z.einheit === z.einheit))) return;
    const wie = (k) => vergleiche(z, k.w), zahl = kandidaten.filter((k) => ![null, 'weit'].includes(wie(k))), belege = (k) => { if (s.wo === 'Skript') { s.belegt = true; k.b.saetze.add(s); } };
    const geprueft = (k) => k.b.status === 'geprüft' && k.b.typ !== 'Unbestätigt', passend = zahl.filter((k) => !z.einheit || z.einheit === k.w.einheit), stimmig = passend.filter((k) => !konflikt(k, z, s.text)), gut = stimmig.filter(geprueft);
    if (gut.length) { if (s.wo === 'Skript') { s.belegt = true; if (!gut.some((k) => k.b.saetze.has(s))) (gut.find((k) => !TYPEN[k.b.typ].wort) ?? gut[0]).b.saetze.add(s); }
      const arten = gut.map(wie), k = gut[0], nennt = `${k.b.id}: ${zeigt(k.w)}`;
      if (!arten.includes('gleich')) H(arten.includes('gerundet') ? `${bei}: gerundet (${nennt}), „rund“ oder „≈“ fehlt` : arten.includes('grenze') ? `${bei}: ${k.b.id} nennt eine Grenze (${zeigt(k.w)}), hier fehlt „höchstens“ oder „mindestens“` : `${bei}: „über“ hat hier zwei Bedeutungen. Gemeint ist genau ${nennt}, nicht mehr?`);
      const text = `${k.b.satz} ${k.b.felder.Zitat ?? ''}`; if (z.wert > 0 && k.w.wert > 0 && gut.length === 1 && ((AB.test(s.text) && !AUF.test(s.text) && AUF.test(text) && !AB.test(text)) || (AUF.test(s.text) && !AB.test(s.text) && AB.test(text) && !AUF.test(text)))) H(`${bei}: Richtung prüfen, ${k.b.id} klingt nach ${AUF.test(text) ? 'plus oder Anstieg' : 'minus oder Rückgang'}, der Text nach dem Gegenteil`);
      return;
    }
    const anders = kandidaten.filter((k) => geprueft(k) && k.w.wert && z.einheit === k.w.einheit && ![null, 'weit'].includes(vergleiche(gespiegelt(z), k.w)) && !konflikt(k, z, s.text));
    if (anders.length) {
      const k = anders[0], wortMinus = z.wert > 0 ? AB.test(s.text) : AB.test(`${k.b.satz} ${k.b.felder.Zitat ?? ''} ${k.b.felder.Größe ?? ''} ${k.b.felder.Annahme ?? ''} ${s.text.replace(z.vor, '')}`);
      if (!wortMinus && !z.unklar && !k.w.unklar) return melde(`${bei}: falsches Vorzeichen, ${k.b.id} nennt ${zeigt(k.w)}. Ist ein Rückgang, Verlust oder Kontostand im Minus gemeint, muss die Aussage das sagen`);
      belege(k); return H(`${bei}: Vorzeichen verschieden (${k.b.id}: ${zeigt(k.w)}). Meinen beide dasselbe, zum Beispiel „21 Mio. Verlust“ und „−21 Mio.“? Bitte selbst entscheiden`);
    }
    if (!z.einheit && Math.abs(z.wert) < 13) return;                          // „zwei Wege“, „drei Dinge“
    const weich = ZEITEINHEITEN.includes(z.einheit) && !passend.length; const sag = weich ? H : melde;
    if (stimmig.length) return sag(`${bei}: ${stimmig[0].b.id} ist ${stimmig[0].b.typ === 'Unbestätigt' ? 'unbestätigt' : 'noch nicht geprüft'}`);
    if (passend.length) return sag(`${bei}: ${passend[0].b.id} ${konflikt(passend[0], z, s.text)}`);
    if (zahl.length) return sag(`${bei}: falsche Einheit, ${zahl[0].b.id} nennt ${zeigt(zahl[0].w)}`);
    const groesse = kandidaten.find((k) => k.w.einheit === z.einheit && [1e3, 1e6, 1e9].some((m) => [m, 1 / m].some((f) => ![null, 'weit'].includes(vergleiche(z, {...k.w, wert: k.w.wert * f, genau: k.w.genau * f})))));
    if (groesse) return sag(`${bei}: falsche Größenordnung (Tausend/Mio./Mrd.), ${groesse.b.id} nennt ${zeigt(groesse.w)}`);
    const weit = z.einheit ? kandidaten.filter((k) => geprueft(k) && k.w.einheit === z.einheit && wie(k) === 'weit' && !konflikt(k, z, s.text)) : [], fest = weit.find((k) => k.b.saetze.has(s));
    if (fest) return H(`${bei}: mathematisch richtig, aber weit weg von ${fest.b.id} (${zeigt(fest.w)}). Täuscht das?`);
    const nah = kandidaten.filter((k) => k.w.einheit === z.einheit && Math.abs(k.w.wert - z.wert) <= 0.15 * Math.abs(k.w.wert))[0];
    sag(`${bei}: ${nah ? `passt nicht zu ${nah.b.id} (${zeigt(nah.w)})` : weit.length ? `mathematisch richtig zu ${weit[0].b.id} (${zeigt(weit[0].w)}), aber weit entfernt. Näher formulieren oder die Aussage mit „- Skript: …“ zuordnen` : 'keine Aussage mit dieser Zahl'}`);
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
    for (const l of luecken) H(`Sichtprüfung deckt nicht alles ab: ${l}`);
    const soll = pruefsumme(script, code, stand); if (!d.sicht.includes(soll)) F(`Sichtprüfung ${/\[[0-9a-f]{8}\]/.test(d.sicht) ? 'gilt für einen älteren Stand' : 'fehlt'}. Nach dem Ansehen: node scripts/kanal/fakten.mjs <ordner> --gesehen "Name"`);
    // Code allein beweist kein Bild: Der Eintrag gilt für genau die MP4, die angesehen wurde, mit der Zeit jeder Quelle
    if (film?.fehler) F(`Sichtprüfung am Film nicht möglich: ${film.fehler}. Erst rendern`);
    else if (film) { const z = pruefeZeiten({belege: d.belege, dauer: film.dauer, script, zeilen}); z.fehler.forEach(F); z.hinweise.forEach(H); if (!d.sicht.includes(filmmarke(film, text))) F(/Film \[/.test(d.sicht) ? 'Sichtprüfung gilt für einen anderen Film oder andere „Im Bild“-Zeiten' : 'Sichtprüfung nennt keinen Film. Ablauf: docs/FAKTEN.md'); }
  }
  return {fehler, hinweise, alt};
};
/** stand: Fingerabdruck aller Dateien, die das Bild bestimmen (sichtstand.mjs) */
export const pruefsumme = (script, code, stand = '') => `[${createHash('sha256').update(`${script}\n${code}\n${stand}`).digest('hex').slice(0, 8)}]`;

/** Steht die Zahl überhaupt auf der verlinkten Seite? Nur Hinweise: PDF, Skriptseiten und Zahlen im falschen Zusammenhang bleiben Handarbeit. */
export const linkHinweise = async (text, hole) => {
  const d = lesen(text), aus = [];
  for (const q of d.quellen) {
    const bs = d.belege.filter((b) => b.status !== 'verworfen' && b.typ !== 'Rechnung' && b.felder.Wert && new RegExp(`${q.id}(?!\\d)`).test(b.felder.Quelle ?? '')); if (!/^http/.test(q.Link ?? '')) continue;
    let s; try { s = await hole(q.Link); } catch (e) { aus.push(`${q.id}: nicht erreichbar (${e.message})`); continue; }
    if (s === null) { if (bs.length) aus.push(`${q.id}: kein lesbarer Text (PDF?), ${bs.map((b) => b.id).join(', ')} von Hand nachsehen`); continue; }
    const zahlen = findeZahlen(s);
    for (const b of bs) for (const w of werteAus(b.felder.Wert)) {
      const da = (wert) => zahlen.some((z) => Math.abs(z.wert - wert) < 1e-9 * Math.max(1, Math.abs(wert)) && (!z.einheit || !w.einheit || z.einheit === w.einheit));
      if (!w.fehlt && !da(w.wert)) aus.push(da(-w.wert) ? `${b.id}: „${zeigt(w)}“ steht auf der Seite von ${q.id} nur mit anderem Vorzeichen` : `${b.id}: „${zeigt(w)}“ steht nicht auf der Seite von ${q.id}. Falsche Zahl oder falscher Link?`);
    }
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
  const l = (p) => (existsSync(join(o, p)) ? readFileSync(join(o, p), 'utf8') : ''), basis = {quellen: l('quellen.md'), script: l('_stimme/1-script/script.txt'), texte: {}, alt: istAlt(resolve(o))}; if (!bild) return basis;
  // Zahlen lesen wir in allen eigenen Szenendateien, den Fingerabdruck bilden wir über alles Importierte
  const s = sichtstand(o, ['Short.tsx', 'Video.tsx', 'Zeichnungen.tsx', 'Cover.tsx']), code = s.dateien.filter((d) => d.eigen && /\.[jt]sx?$/.test(d.name)).map((d) => readFileSync(d.pfad, 'utf8')).join('\n');
  const daten = s.dateien.filter((d) => d.eigen && d.name.endsWith('.json') && !d.name.endsWith('/timing.json')).map((d) => basename(d.name)), fremd = s.dateien.filter((d) => !d.eigen && /^(?:reels|youtube)\//.test(d.name) && /\.[jt]sx?$/.test(d.name)).map((d) => d.name);
  const luecken = [s.fehlend.length && `nicht gefunden: ${s.fehlend.join(', ')}`, s.dynamisch.length && `Dateiname entsteht erst beim Rendern in ${s.dynamisch.join(', ')}`, daten.length && `Zahlen in ${daten.join(', ')} mit der Quelle vergleichen (Änderungen werden erkannt, Inhalte nicht geprüft)`, fremd.length && `Beschriftungen aus ${fremd.join(', ')} nicht gelesen`].filter(Boolean);
  const zeit = l('timing.json') && JSON.parse(l('timing.json')); // nur neue Produktionen brauchen die Prüfung am Film
  return {...basis, code, film: basis.alt ? undefined : filmAus(o), zeilen: zeit?.zeilen, woerter: zeit?.worte?.length ?? 0, ende: zeit?.ende, stand: s.stand, luecken, umfang: s.dateien.length, dateien: s.dateien.map((d) => d.pfad), texte: Object.fromEntries(['titel.txt', 'caption.txt'].map((x) => [x, l(`export/${x}`)]).filter((x) => x[1]))};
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
- Skript: Kernaussage

## Medienrechte

Nur eigene Zeichnungen, keine Fotos oder Clips.

## Freigabe

Zahlen ohne Beleg: –
Sichtprüfung: offen
`;
export const NICHT_BEWIESEN = 'Geprüft sind Form, Rechenweg und Widersprüche. Nicht geprüft: ob die Quelle recht hat, ob sie richtig verstanden wurde, ob etwas Wichtiges fehlt.';
export const bericht = ({fehler, hinweise, alt}) => [...fehler.map((x) => `✗ ${x}`), ...hinweise.map((x) => `⚠ ${x}`), fehler.length ? `\n✗ Fakten: ${fehler.length} offen` : alt && hinweise[0]?.includes('alten Format') ? '\n– Fakten: altes Format, nicht geprüft' : `\n✓ Kein Widerspruch gefunden. ${NICHT_BEWIESEN}`].join('\n');

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), ziel = args[0], an = (x) => args.includes(`--${x}`);
  if (!ziel || !existsSync(ziel)) { console.log('Aufruf: node scripts/kanal/fakten.mjs <ordner oder recherche/Txx.md> [--bild] [--links] [--sicht] [--gesehen "Name"]'); process.exit(1); }
  const karte = ziel.endsWith('.md'), ordner = !karte && basename(resolve(ziel)) === '_stimme' ? dirname(resolve(ziel)) : ziel;
  const zeigbar = (x) => lesen(x.quellen).belege.filter((b) => b.status === 'geprüft' && !OHNE_QUELLE.includes(b.typ)), stopp = (t) => { console.log(`✗ ${t}`); process.exit(1); };
  const filmBereit = (x) => { if (x.film.fehler) stopp(`${x.film.fehler}. Erst rendern`); const j = juenger(x.film, x.dateien); if (j.length) stopp(`Der Film ist älter als ${j.slice(0, 4).map((y) => basename(y)).join(', ')}. Neu rendern, dann ansehen`); const z = pruefeZeiten({belege: zeigbar(x), dauer: x.film.dauer}).fehler; if (z.length) stopp(z.join('\n✗ ')); };
  if (an('sicht')) { const x = ausOrdner(ordner, {bild: true}); if (x.alt || !x.code) stopp(x.alt ? 'Ältere Produktion, bleibt wie sie ist' : 'Kein Bildcode gefunden'); filmBereit(x); console.log(`✓ Bilder aus dem fertigen Film: ${sichtbilder(ordner, x.film, zeigbar(x))}/\n  Jedes öffnen: Ist die Quelle zu sehen, lesbar, unverdeckt und passt sie zur Aussage? Stimmen Untertitel? Danach --gesehen "Name"`); process.exit(0); }
  if (an('gesehen')) {
    const name = args[args.indexOf('--gesehen') + 1], p = join(ordner, 'quellen.md'), x = ausOrdner(ordner, {bild: true}); if (!name || name.startsWith('--') || !x.code || !/^Sichtprüfung:/m.test(x.quellen)) { console.log('✗ Name, Bildcode oder Zeile „Sichtprüfung:“ in quellen.md fehlt'); process.exit(1); }
    if (!x.alt) { filmBereit(x); const f = sichtbilderFehlen(ordner, x.film, zeigbar(x)); if (f.length) stopp(`Bilder zum Ansehen fehlen (${f.length}). Erst: node scripts/kanal/fakten.mjs ${ordner} --sicht`); }
    writeFileSync(p, x.quellen.replace(/^Sichtprüfung:.*$/m, () => `Sichtprüfung: ${new Date().toLocaleDateString('de-DE', {day: '2-digit', month: '2-digit', year: 'numeric'})} ${name} ${pruefsumme(x.script, x.code, x.stand)}${x.film ? ` ${filmmarke(x.film, x.quellen)}` : ''}`)); console.log(`✓ Sichtprüfung eingetragen für Skript und ${x.umfang} Dateien (Szenen, Bauteile, Daten, Grafiken). Ändert sich eine davon, gilt sie nicht mehr.\n  Nicht erfasst: npm-Pakete und erst beim Rendern gebildete Dateinamen.${x.film ? ' Gilt nur für diese MP4 und diesen Stand von quellen.md.' : ''}`);
  }
  const e = karte ? {quellen: readFileSync(ziel, 'utf8'), karte: true} : ausOrdner(ordner, {bild: an('bild') || an('gesehen')}), r = pruefe(e);
  // Fotos und Clips: gilt für Shorts und Langvideos, ältere Produktionen bleiben, wie sie sind
  if (e.code !== undefined && !e.alt) { const slug = slugAus(ordner), m = pruefeMedien({dateien: ['reels', 'youtube'].flatMap((x) => medienOrdner(join('public', x, slug))), code: e.code, quellen: e.quellen, texte: Object.values(e.texte).join('\n')}); r.fehler.push(...m.fehler); r.hinweise.push(...m.hinweise); }
  (an('links') ? linkHinweise(e.quellen, hole) : Promise.resolve([])).then((h) => { r.hinweise.push(...h); console.log(bericht(r)); process.exit(r.fehler.length ? 1 : 0); });
}
