#!/usr/bin/env node
// Redaktion vor der Stimme (Phase 21A, 31.12.2026). Ablauf: docs/FINANZNEO-SKRIPT-UND-STIMME.md, „Redaktion“.
//   node scripts/kanal/redaktion.mjs <ordner>                 legt redaktion.md an oder gleicht sie mit dem Text ab, dann prüfen
//   node scripts/kanal/redaktion.mjs <ordner> --probelesen    Text und Fragen für jemanden, der den Auftrag nicht kennt
//   node scripts/kanal/redaktion.mjs <ordner> --fachlesen     Text und Fragen für eine fachliche Prüfung durch jemand anderen
//   node scripts/kanal/redaktion.mjs <ordner> --pruefen       nur prüfen (nutzt stimme.py), schreibt nichts
//   node scripts/kanal/redaktion.mjs <ordner> --freigabe "Name"   nur, wenn dieser Mensch den Text gelesen und Ja gesagt hat
// Geprüft wird, ob gelesen wurde. Ob der Text gut ist, kann kein Programm sagen, deshalb gibt es hier keine Note.
import {createHash} from 'node:crypto';
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {join, relative, resolve, sep} from 'node:path';
import {pathToFileURL} from 'node:url';

export const FRAGEN = {
  leser: 'Gelesen von (und: kannte die Person oder der Agent den Auftrag?)',
  worum: 'Nach den ersten zwei Sätzen: Worum geht es?',
  offen: 'Warum bleibt jemand stehen, den das Thema bisher nicht interessiert hat, und was will er jetzt wissen?',
  antwort: 'Wo steht die Antwort darauf? (wörtlich aus dem Text)',
  behalten: 'Was kann der Zuschauer danach jemandem erzählen? (ein Satz)',
  fach: 'Fachlich geprüft von (nicht vom Autor), und was wurde berichtigt?',
  schwach: 'Schwächste Stelle der vorigen Fassung, beim lauten Lesen gefunden (wörtlich)',
  geaendert: 'Was wurde deshalb geändert?',
};
const OFFEN = '…';
const klar = (t) => t.replace(/\|+/g, ' ').replace(/\[[^\]]*\]/g, ' ').replace(/\s+/g, ' ').trim();
const norm = (t) => klar(t).toLowerCase().replace(/[„“”"'‚‘]/g, '').replace(/\s+([.,!?;:])/g, '$1').replace(/[.!?…]+$/, '');
const woerter = (t) => t.split(/\s+/).filter((x) => /[\p{L}\d]/u.test(x));
const teile = (script) => script.replace(/^\s*#.*$/gm, '').trim().split(/\n\s*\n/).map(klar).filter(Boolean);
export const saetze = (script) => teile(script).flatMap((a) => a.split(/(?<=[.!?][“"]?)\s+(?=[„"\p{Lu}\d])/u)).filter((s) => /\p{L}/u.test(s));
/** Kennung des gesprochenen Textes. Kopfzeilen, Pausen und Umbrüche ändern sie nicht. */
export const textstand = (script) => createHash('sha256').update(saetze(script).join(' ')).digest('hex').slice(0, 10);
/** Der nächste Ordner nach oben entscheidet, nicht irgendeiner im Pfad: …/youtube/repo/reels/… ist ein Short */
export const istLang = (o) => resolve(o).split(sep).filter((x) => x === 'youtube' || x === 'reels').at(-1) === 'youtube';
/** Neuer Aufbau _stimme/1-script, älterer Langvideo-Aufbau 1-script */
const textordner = (o) => ['_stimme/1-script', '1-script'].map((x) => join(o, x)).find((x) => existsSync(join(x, 'script.txt')));
/** Leer, wenn genau dieser Text freigegeben ist, sonst der offene Punkt für die Schlussprüfung */
export const textfrei = (o) => {
  const d = textordner(o), md = d && join(d, 'redaktion.md'); if (!d) return 'Textfreigabe: script.txt fehlt';
  const n = pruefe(readFileSync(join(d, 'script.txt'), 'utf8'), existsSync(md) ? readFileSync(md, 'utf8') : '', {lang: istLang(o)}).fehler.length;
  return n ? `Textfreigabe: Redaktion nicht abgeschlossen (${n} offen). Einzelheiten: node scripts/kanal/redaktion.mjs ${o} --pruefen` : '';
};
/** Short: jeder Satz. Langvideo: jeder Sinnabschnitt, sonst füllt man hundert Zeilen aus, statt zu lesen. */
const einheiten = (script, lang) => (lang ? teile(script) : saetze(script));
const zelle = (t) => t.replace(/\|/g, '/').trim();
const kurz = (t, lang) => (lang && t.length > 130 ? `${t.slice(0, 127)}…` : t);

export function lies(redaktion) {
  const antworten = {}, zeilen = new Map();
  for (const [k, f] of Object.entries(FRAGEN)) antworten[k] = redaktion.split('\n').find((z) => z.startsWith(`- ${f}`))?.slice(f.length + 2).replace(/^\s*→?\s*/, '').trim() ?? '';
  for (const z of redaktion.split('\n')) { const m = /^\| \d+ \| (.*?) \| (.*?) \| (.*?) \|$/.exec(z); if (m) zeilen.set(norm(m[1]), {neu: m[2].trim(), kette: m[3].trim()}); }
  return {stand: /^Textstand: (\S+)/m.exec(redaktion)?.[1] ?? '', freigabe: /^Textfreigabe: (.+)$/m.exec(redaktion)?.[1].trim() ?? 'offen', antworten, zeilen};
}

/** Neue oder angepasste redaktion.md. Antworten zu unveränderten Sätzen bleiben, neue Sätze sind offen. */
export function schreibe(script, {alt = '', lang = false} = {}) {
  const vor = lies(alt), stand = textstand(script), gleich = vor.stand === stand;
  const zeilen = einheiten(script, lang).map((s, i) => { const k = zelle(kurz(s, lang)), v = vor.zeilen.get(norm(k)); return `| ${i + 1} | ${k} | ${v?.neu || OFFEN} | ${v?.kette || OFFEN} |`; });
  return `# Redaktion

Erst lesen, dann ausfüllen. Ablauf und Beispiele: \`docs/FINANZNEO-SKRIPT-UND-STIMME.md\`, „Redaktion“.
Findet das Lesen nichts, war es kein Lesen: Die erste Fassung ist nie die beste.

Textstand: ${stand}
Textfreigabe: ${gleich ? vor.freigabe : 'offen'}

## Einmal hören, wie jemand, der nichts weiß

${Object.entries(FRAGEN).map(([k, f]) => `- ${f} → ${vor.antworten[k] || OFFEN}`).join('\n')}

## ${lang ? 'Abschnitt für Abschnitt' : 'Satz für Satz'}

Kein guter Eintrag möglich? Dann \`streichen\` oder \`umbauen\` eintragen und den Text ändern.

| Nr | ${lang ? 'Abschnitt' : 'Satz'} | Was weiß man danach, das man vorher nicht wusste? | Warum kommt das genau jetzt? |
|---|---|---|---|
${zeilen.join('\n')}
`;
}

export function pruefe(script, redaktion, {lang = false} = {}) {
  const fehler = [], hinweise = [];
  if (!redaktion) return {fehler: ['redaktion.md fehlt: Der Text wurde noch nicht gegengelesen'], hinweise};
  const r = lies(redaktion), text = norm(saetze(script).join(' ')), leer = (t) => !t || t === OFFEN;
  if (r.stand !== textstand(script)) fehler.push('Der Text hat sich seit der Redaktion geändert. Noch einmal lesen');
  for (const [k, f] of Object.entries(FRAGEN)) if (leer(r.antworten[k])) fehler.push(`Frage offen: ${f}`);
  if (!leer(r.antworten.antwort) && !text.includes(norm(r.antworten.antwort))) fehler.push('Die Antwort steht so nicht im Text. Entweder falsch abgeschrieben, oder der Text beantwortet seine Frage nicht');
  const einh = einheiten(script, lang), offen = [], faul = [], gesehen = new Map();
  einh.forEach((s, i) => {
    const v = r.zeilen.get(norm(zelle(kurz(s, lang))));
    if (!v || leer(v.neu) || leer(v.kette)) { offen.push(i + 1); return; }
    if (/^(streichen|umbauen)\b/i.test(v.neu) || /^(streichen|umbauen)\b/i.test(v.kette)) { faul.push(i + 1); return; }
    for (const t of [v.neu, v.kette]) { const n = norm(t); gesehen.set(n, (gesehen.get(n) ?? 0) + 1); }
    if (norm(v.neu) === norm(s)) hinweise.push(`Zeile ${i + 1} wiederholt nur den Satz`);
  });
  const was = lang ? 'Abschnitt' : 'Satz';
  if (offen.length) fehler.push(`${was} ohne Eintrag: ${offen.join(', ')}`);
  if (faul.length) fehler.push(`${was} soll gestrichen oder umgebaut werden, steht aber noch im Text: ${faul.join(', ')}`);
  const kopiert = [...gesehen].filter(([, n]) => n >= 3).map(([t]) => `„${t}“`);
  if (kopiert.length) fehler.push(`Dreimal derselbe Eintrag ist abgehakt, nicht gelesen: ${kopiert.join(', ')}`);
  const erste = saetze(script).length, letzte = !leer(r.antworten.antwort) && saetze(script).findIndex((s) => norm(s).includes(norm(r.antworten.antwort).split(/[.!?] /)[0]));
  if (letzte !== false && letzte >= 0 && letzte <= 1 && erste > 8) hinweise.push('Die Antwort steht schon in den ersten zwei Sätzen. Was hält den Zuschauer danach?');
  if (r.freigabe === 'offen' || !r.freigabe.endsWith(`[${textstand(script)}]`)) fehler.push('Textfreigabe offen: Arman den Text zum Lesen schicken und auf sein Ja warten');
  return {fehler, hinweise};
}

export const probelesen = (script, {lang = false} = {}) => {
  const s = saetze(script), n = woerter(s[0] ?? '').length >= 18 ? 1 : 2;
  return `Du hörst gleich den Text eines Videos. Du kennst weder Titel noch Bilder und hast kein Finanzwissen.
Lies nur einmal und nicht zurück. Beantworte Teil 1, bevor du Teil 2 liest. Nicht loben, nicht umschreiben.

TEIL 1
${s.slice(0, n).join(' ')}

  a) Worum geht es?
  b) Was willst du jetzt wissen? Wenn nichts: Warum nicht?
  c) Du scrollst gerade und das Thema war dir bisher egal. Bleibst du? Was genau hält dich, oder was fehlt?

TEIL 2
${teile(script).join('\n\n')}

  d) Erzähl den Inhalt in zwei Sätzen nach, ohne nachzusehen.
  e) An welchem Satz musstest du neu ansetzen? Wörtlich.
  f) Welche Sätze, Zahlen oder Nebenthemen könnten fehlen, ohne dass du die Hauptsache schlechter verstehst? Wörtlich.
  g) Nimm jeden Satz einmal wörtlich. Welcher sagt dann etwas Schiefes, ist beim Hören zweideutig, oder würde so niemand sagen? Wörtlich, dazu: Wie hättest du es gesagt?
  h) Wurde deine Frage aus b) beantwortet?
  i) Was war für dich das Interessanteste? Stand es am Anfang, oder kam es zu spät?
${lang ? `  j) Wo wusstest du nicht mehr, wozu du das gerade hörst? Wo wärst du ausgestiegen?
  k) Welche Frage hattest du unterwegs neu, und wurde sie beantwortet?
  l) Welche zwei Beispiele zeigen dasselbe? Welche Zahl hast du dir nicht vorstellen können?
  m) Weißt du am Ende etwas, das du nach den ersten zwei Minuten noch nicht verstanden hättest?
` : ''}`;
};

/** Phase 21B: Der Prüfer kennt nur die Kernaussage. Fehlt die Bedingung schon dort, bleibt er grün. Deshalb liest jemand anderes gegen die Quellen. */
export const fachlesen = (script) => `Prüfe diesen Sprechtext fachlich. Du hast ihn nicht geschrieben. Schlag bei Gesetzen und Behörden nach, nicht im Gedächtnis.
Nicht den Stil bewerten. Keine Mängel erfinden. Was stimmt, knapp abhaken.

${teile(script).join('\n\n')}

  a) Welche Aussage ist falsch oder veraltet? Wörtlich, mit Quelle.
  b) Bei jedem Rat, jeder Frist und jeder Grenze: In welcher Lage geht jemand damit schief, weil etwas fehlt?
  c) Lies bei jeder Regel die ganze Vorschrift. Welche Voraussetzungen hat sie, und hängen sie mit „und“ oder „oder“ zusammen? Welche fehlt im Text? Beginnt eine Frist auch auf anderem Weg?
  d) Misst jede Studie oder Statistik genau das, was der Text sagt? Vergleiche Gruppe, Zeitraum, Zählweise und Maßstab. Passt das Beispiel davor zu dem, was gezählt wurde?
  e) Rechne jede Rechnung nach. Sind alle Annahmen genannt, hört man, dass es ein Beispiel ist, und wann käme etwas anderes heraus?
  f) Was ist umstritten oder nur eine Deutung, klingt aber wie eine Tatsache?
  g) Gilt jede Zahl und Regel noch am geplanten Veröffentlichungstag? Achte auf Jahreswechsel und beschlossene Änderungen.
  h) Welche Vereinfachung ist harmlos, welche hinterlässt ein falsches Bild?
  Zu jedem Punkt: Schwere (schwer, mittel, gering) und ein Satz in gleicher Länge, den man so sprechen kann.
`;

const direkt = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (direkt) {
  const a = process.argv.slice(2), ordner = a.find((x) => !x.startsWith('--')), d = ordner && textordner(ordner), S = d && join(d, 'script.txt'), R = d && join(d, 'redaktion.md');
  if (!S) { console.error('✗ Ordner mit _stimme/1-script/script.txt angeben'); process.exit(1); }
  const script = readFileSync(S, 'utf8'), lang = istLang(ordner), alt = existsSync(R) ? readFileSync(R, 'utf8') : '';
  if (!saetze(script).length) { console.error('✗ script.txt enthält noch keinen gesprochenen Satz'); process.exit(1); }
  if (a.includes('--probelesen')) { console.log(probelesen(script, {lang})); process.exit(0); }
  if (a.includes('--fachlesen')) { console.log(fachlesen(script)); process.exit(0); }
  let jetzt = alt;
  if (!a.includes('--pruefen')) { jetzt = schreibe(script, {alt, lang}); }
  if (a.includes('--freigabe')) {
    const name = a[a.indexOf('--freigabe') + 1];
    if (!name || name.startsWith('--')) { console.error('✗ Name fehlt: --freigabe "Arman"'); process.exit(1); }
    const rest = pruefe(script, jetzt, {lang}).fehler.filter((x) => !x.startsWith('Textfreigabe'));
    if (rest.length) { console.error(`✗ Erst die Redaktion abschließen:\n${rest.map((x) => `  ✗ ${x}`).join('\n')}`); process.exit(1); }
    jetzt = jetzt.replace(/^Textfreigabe: .*$/m, () => `Textfreigabe: ${name}, ${new Date().toISOString().slice(0, 10)} [${textstand(script)}]`);
  }
  if (jetzt !== alt) { writeFileSync(R, jetzt); console.log(`✓ ${relative(process.cwd(), resolve(R))} ${alt ? 'angepasst' : 'angelegt'}`); }
  const {fehler, hinweise} = pruefe(script, jetzt, {lang});
  hinweise.forEach((x) => console.log(`⚠ ${x}`)); fehler.forEach((x) => console.log(`✗ ${x}`));
  console.log(fehler.length ? `\n✗ Redaktion offen (${fehler.length})` : '\n✓ Gegengelesen und freigegeben. Die Stimme darf sprechen.');
  process.exit(fehler.length ? 1 : 0);
}
