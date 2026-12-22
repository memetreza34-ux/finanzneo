#!/usr/bin/env node
// Übersicht und Doppelungs-Hinweise für THEMEN-REGISTER.md.   node scripts/kanal/themen.mjs uebersicht | aehnlich "Titel" | pruefen
// Bewertet keine Themen: Ob eine Idee gut ist, entscheidet die Themenprüfung in THEMEN-REGISTER.md.
import {existsSync, readFileSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {pruefe} from './fakten.mjs';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const FORMATE = ['Short', 'Langvideo'], STATUS = /^(Idee|vorrecherchiert|verworfen|in Produktion \(Nr\. \d+\))$/;
const zellen = (z) => z.trim().replace(/^\||\|$/g, '').split('|').map((x) => x.trim());
const abschnitt = (text, titel) => (`\n${text}`.split(/\n(?=## )/).find((b) => b.startsWith(`## ${titel}`)) ?? '');

export const lesen = (text) => {
  const register = abschnitt(text, 'Register').split('\n').filter((z) => /^\| *\d+ *\|/.test(z)).map((z) => { const [nr, datum, format, titel, , , status, ordner] = zellen(z); return {nr: Number(nr), datum, format, titel, status, ordner}; });
  const welten = abschnitt(text, 'Register').split('\n').filter((z) => /^\| *[1-6] [A-ZÄÖÜ]/.test(z)).map((z) => { const [welt, nummern] = zellen(z); return {welt, nummern: (nummern.match(/\d+/g) ?? []).map(Number)}; });
  let welt = ''; const ideen = [];
  for (const z of abschnitt(text, 'Ideenvorrat').split('\n')) {
    if (z.startsWith('### ')) welt = z.slice(4).trim();
    if (/^\| *T\d+ *\|/.test(z)) { const s = zellen(z), [id, titel, frage, perspektive, bild, format, aufwand, quellen, status] = s; ideen.push({id, titel, frage, perspektive, bild, format, aufwand, quellen, status, welt, spalten: s.length, leer: s.some((x) => !x)}); }
  }
  const karten = Object.fromEntries(abschnitt(text, 'Vorrecherche').split(/\n(?=### )/).filter((b) => /^### T\d+/.test(b)).map((b) => [/T\d+/.exec(b)[0], b]));
  const kurz = abschnitt(text, 'Kurzideen').split('\n').filter((z) => z.startsWith('|')).map((z) => zellen(z)[1]).filter((x) => x && x !== 'Idee' && !/^-+$/.test(x));
  return {register, welten, ideen, karten, kurz};
};

// Nur die echte Registertabelle zählt: Ideen und Karten in derselben Datei sind keine Registerzeile.
export const imRegister = (text, slug) => lesen(text).register.some((r) => String(r.ordner).replace(/\/+$/, '').split('/').pop().replace(/^(reel-\d+|\d{4}-\d\d-\d\d)_/, '') === slug);

const FUELL = new Set('aber alle auch beim dann dein deine deinem deinen deiner deines denn dich dieser dieses diese doch eine einem einen einer eines etwas geld euro geht gibt haben kein keine kostet kosten macht mehr muss nach nicht noch oder ohne sich sind über viel wann warum wenn werden wird wirklich wohin womit wovon wieder zahlt zwei'.split(' '));
const staemme = (t) => new Set((String(t).toLowerCase().match(/[a-zäöüß]{4,}/g) ?? []).filter((w) => !FUELL.has(w)).map((w) => w.slice(0, 6)));
const eng = (t) => String(t).toLowerCase().replace(/[^a-zäöüß]/g, ''); // „Geldabheben“ findet auch „Geld abheben“
export const aehnliche = (titel, text, weitere = []) => {
  const d = lesen(text), suche = staemme(titel);
  const alle = [...d.register.map((r) => ({wo: `Register Nr. ${r.nr}`, titel: r.titel, wort: r.titel})), ...d.ideen.map((i) => ({wo: `Vorrat ${i.id}`, titel: i.titel, wort: `${i.titel} ${i.frage}`})), ...d.kurz.map((k) => ({wo: 'Kurzidee', titel: k, wort: k})), ...weitere.map((k) => ({wo: 'Kanalplan', titel: k, wort: k}))];
  return alle.map((a) => ({wo: a.wo, titel: a.titel, gemeinsam: [...suche].filter((w) => staemme(a.wort).has(w) || eng(a.wort).includes(w))})).filter((a) => a.gemeinsam.length).sort((a, b) => b.gemeinsam.length - a.gemeinsam.length);
};

// beleg(id) liefert den Text von recherche/<id>.md, falls es ihn gibt
export const formfehler = (text, beleg = () => '') => {
  const d = lesen(text), f = [];
  if (!d.register.length) f.push('Tabelle „## Register“ nicht gefunden');
  if (!d.ideen.length) f.push('Tabellen unter „## Ideenvorrat“ nicht gefunden');
  for (const [name, liste] of [['Registernummer', d.register.map((r) => r.nr)], ['Ideen-ID', d.ideen.map((i) => i.id)]]) for (const x of new Set(liste.filter((y, i) => liste.indexOf(y) !== i))) f.push(`${name} ${x} ist doppelt`);
  for (const i of d.ideen) {
    if (i.spalten !== 9 || i.leer) f.push(`${i.id}: braucht 9 ausgefüllte Spalten`);
    else if (!FORMATE.includes(i.format)) f.push(`${i.id}: Format „${i.format}“ unbekannt (${FORMATE.join(', ')})`);
    else if (!STATUS.test(i.status)) f.push(`${i.id}: Status „${i.status}“ unbekannt`);
    const nr = /Nr\. (\d+)/.exec(i.status ?? '')?.[1];
    if (nr && !d.register.some((r) => r.nr === Number(nr))) f.push(`${i.id}: Registerzeile Nr. ${nr} fehlt`);
    if (i.status === 'vorrecherchiert' && (!d.karten[i.id] || new Set(`${d.karten[i.id]}\n${beleg(i.id)}`.match(/https?:\/\/[^\s)]+/g) ?? []).size < 2)) f.push(`${i.id}: vorrecherchiert, aber keine Karte mit mindestens zwei Links (in der Karte oder in recherche/${i.id}.md)`);
    if (beleg(i.id)) for (const x of pruefe({quellen: beleg(i.id), karte: true}).fehler) f.push(`recherche/${i.id}.md: ${x}`);
  }
  for (const id of Object.keys(d.karten)) if (!d.ideen.some((i) => i.id === id)) f.push(`Karte ${id} hat keine Zeile im Ideenvorrat`);
  return f;
};

export const belegDatei = (id) => { const p = join(REPO, 'recherche', `${id}.md`); return existsSync(p) ? readFileSync(p, 'utf8') : ''; };

function uebersicht(text) {
  const d = lesen(text), einsortiert = d.welten.flatMap((w) => w.nummern), zaehl = (l, k) => FORMATE.map((x) => `${x} ${l.filter((i) => i[k] === x).length}`).join(', ');
  console.log('Themenwelt                          Register  Vorrat');
  for (const w of d.welten) console.log(`${w.welt.padEnd(36)}${String(w.nummern.length).padStart(8)}${String(d.ideen.filter((i) => i.welt === w.welt && i.status !== 'verworfen').length).padStart(8)}`);
  const offen = d.register.filter((r) => !einsortiert.includes(r.nr)).map((r) => r.nr);
  console.log(`\nRegister: ${d.register.length} Einträge${offen.length ? `, noch ohne Themenwelt: Nr. ${offen.join(', ')}` : ''}\nVorrat: ${d.ideen.length} Ideen (${zaehl(d.ideen, 'format')}), vorrecherchiert: ${d.ideen.filter((i) => i.status === 'vorrecherchiert').map((i) => i.id).join(', ') || 'keine'}\nZuletzt im Register: ${d.register.slice(-3).map((r) => r.titel).join(' · ')}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [, , befehl, titel] = process.argv, text = readFileSync(join(REPO, 'THEMEN-REGISTER.md'), 'utf8');
  if (befehl === 'uebersicht') uebersicht(text);
  else if (befehl === 'aehnlich' && titel) {
    const plan = join(REPO, 'docs/KANAL-PLAN-2026-11-22.md'), alt = existsSync(plan) ? [...abschnitt(readFileSync(plan, 'utf8'), '6.').matchAll(/^\d+\. (.+)$/gm)].map((m) => m[1]) : [];
    const t = aehnliche(titel, text, alt).slice(0, 8);
    console.log(t.length ? t.map((x) => `${x.wo}: ${x.titel}  (gemeinsam: ${x.gemeinsam.join(', ')})`).join('\n') : 'Keine gemeinsamen Wörter gefunden.');
    console.log('\nNur ein Wortvergleich: Gleiche Themen mit anderen Wörtern findet er nicht. Register und Vorrat trotzdem kurz durchsehen.');
  } else if (befehl === 'pruefen') { const f = formfehler(text, belegDatei); console.log(f.length ? f.map((x) => `✗ ${x}`).join('\n') : '✓ Register und Vorrat sind formal in Ordnung (keine Aussage über die Qualität der Themen)'); process.exit(f.length ? 1 : 0); }
  else { console.log('Aufruf: node scripts/kanal/themen.mjs uebersicht | aehnlich "Titel" | pruefen'); process.exit(1); }
}
