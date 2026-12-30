#!/usr/bin/env node
// Archivsuche: findet Fotos mit offener Lizenz und schreibt den Rechtenachweis vor. Lädt nichts herunter, entscheidet nichts.
//   node scripts/kanal/archiv.mjs "Frankfurt stock exchange trading floor" [--anzahl 8] [--ziel reels/mein-thema/boerse.jpg]
// Danach: Originalseite öffnen, Lizenz, Personen und Marken selbst prüfen, Entwurf in quellen.md übernehmen. Regeln: docs/QUALITAETSKONTROLLE.md, docs/FAKTEN.md
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const TEXT = (x) => String(x ?? '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, ' ').trim();
/** Nur gemeinfrei, CC0 und CC BY. SA, NC und ND bleiben draußen: SA könnte auf das Video wirken, NC und ND passen nicht zu einem Kanal mit Einnahmen */
export const lizenz = (roh, version = '') => {
  const t = TEXT(roh).toLowerCase().replace(/[_-]+/g, ' ').trim(); if (/\b(sa|nc|nd|gfdl|fair use|non ?free)\b|share ?alike|noncommercial|noderiv/.test(t)) return null;
  if (/^(?:cc ?0|cc zero)\b/.test(t)) return 'CC0'; if (/^(?:pdm|pd\b|public domain)/.test(t)) return 'Public Domain'; const m = /^(?:cc )?by(?: (\d\.\d))?/.exec(t), v = m && (m[1] ?? /^\d\.\d$/.exec(version)?.[0]); return m && v ? `CC BY ${v}` : null;
};
/** Was ein Mensch vor der Nutzung klären muss. Leitet aus Titel und Schlagwörtern nur Verdachtsfälle ab */
export const fragen = (k) => {
  const t = `${k.titel} ${k.worte}`.toLowerCase(), aus = [];
  if (/\b(portrait|porträt|man|woman|men|women|people|person|crowd|ceo|president|minister|trader|mann|frau|menschen|leute|händler)\b/.test(t)) aus.push('Personen erkennbar? Persönlichkeitsrecht, nie neben Betrug oder Schulden zeigen'); if (/\b(logo|brand|poster|advert|werbung|marke|plakat|sign)\b/.test(t)) aus.push('Marke oder fremdes Werk im Bild?');
  if (/\b(statue|sculpture|mural|artwork|painting|skulptur|gemälde|graffiti)\b/.test(t)) aus.push('Kunstwerk im Bild? Eigenes Urheberrecht'); if (/\b(interior|inside|museum|innenraum|airport|station)\b/.test(t)) aus.push('Innenraum oder Gelände mit Hausrecht?'); if (k.lizenz === 'Public Domain') aus.push('Warum gemeinfrei? In Deutschland gilt: 70 Jahre nach dem Tod des Urhebers. US-Regeln reichen nicht immer'); return aus;
};
export const ausOpenverse = (j) => (j?.results ?? []).flatMap((r) => { const l = lizenz(r.license, r.license_version); return l && r.foreign_landing_url ? [{titel: TEXT(r.title), urheber: TEXT(r.creator), lizenz: l, fundstelle: r.foreign_landing_url, breite: r.width, hoehe: r.height, jahr: '', worte: (r.tags ?? []).map((t) => t.name).join(' '), ueber: 'Openverse'}] : []; });
export const ausCommons = (j) => Object.values(j?.query?.pages ?? {}).flatMap((p) => { const i = p.imageinfo?.[0], m = i?.extmetadata ?? {}, l = lizenz(m.LicenseShortName?.value); return l && i.descriptionurl && /^image\/(jpeg|png|tiff|webp)/.test(i.mime ?? '') ? [{titel: TEXT(p.title).replace(/^(?:File|Datei):/, ''), urheber: TEXT(m.Artist?.value), lizenz: l, fundstelle: i.descriptionurl, breite: i.width, hoehe: i.height, jahr: TEXT(m.DateTimeOriginal?.value).slice(0, 40), worte: `${TEXT(m.Categories?.value)} ${TEXT(m.ImageDescription?.value).slice(0, 300)}`, ueber: 'Wikimedia Commons'}] : []; });
export const sortiere = (liste) => [...new Map(liste.map((k) => [k.fundstelle.replace(/^http:/, 'https:'), k])).values()].filter((k) => Math.max(k.breite ?? 0, k.hoehe ?? 0) >= 1000);
/** Entwurf im Format von docs/FAKTEN.md. „offen“ sperrt die Abgabe, bis ein Mensch es ersetzt */
export const entwurf = (k, ziel = 'reels/mein-thema/datei.jpg', heute = new Date()) => `### M1 · ${ziel}\n- Urheber: ${k.urheber || 'offen'}\n- Fundstelle: ${k.fundstelle}\n- Lizenz: ${k.lizenz}\n- Personen: offen\n- Mehrwert: offen\n- Stand: ${heute.toLocaleDateString('de-DE', {day: '2-digit', month: '2-digit', year: 'numeric'})}`;

const hole = async (url) => { for (let n = 0; ; n++) { const r = await fetch(url, {signal: AbortSignal.timeout(15000), headers: {'user-agent': 'archivsuche/1.0'}}).catch((e) => ({ok: false, status: e.name})); if (r.ok) return r.json(); if (n === 2 || ![429, 500, 502, 503].includes(r.status)) throw new Error(`antwortet nicht (${r.status})`); await new Promise((f) => setTimeout(f, 2000 * (n + 1))); } };
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  (async () => {
  const a = process.argv.slice(2), w = (n, s) => { const i = a.indexOf(`--${n}`); return i < 0 ? s : a.splice(i, 2)[1]; }, anzahl = Number(w('anzahl', 8)), ziel = w('ziel'), q = a.join(' ').trim(); if (!q) { console.log('Aufruf: node scripts/kanal/archiv.mjs "englische oder deutsche Suchwörter" [--anzahl 8] [--ziel reels/thema/bild.jpg]'); process.exit(1); }
  const e = encodeURIComponent(q), quellen = [['Openverse', `https://api.openverse.org/v1/images/?q=${e}&license=by,cc0,pdm&page_size=20`, ausOpenverse], ['Wikimedia Commons', `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=30&gsrsearch=${e}&prop=imageinfo&iiprop=url%7Csize%7Cmime%7Cextmetadata`, ausCommons]];
  const listen = await Promise.all(quellen.map(async ([n, u, f]) => { try { return f(await hole(u)); } catch (x) { console.log(`⚠ ${n} ${x.message}`); return []; } })), je = sortiere(listen[0]), jc = sortiere(listen[1]), treffer = sortiere(Array.from({length: 30}, (_, i) => [jc[i], je[i]]).flat().filter(Boolean)).slice(0, anzahl);
  if (!treffer.length) { console.log('Nichts Passendes mit freier Lizenz gefunden. Andere Suchwörter probieren oder zeichnen.'); process.exit(0); }
  treffer.forEach((k, i) => console.log(`\n${i + 1}. ${k.titel.slice(0, 90)} · ${k.breite}×${k.hoehe}${k.jahr ? ` · ${k.jahr}` : ''} · ${k.ueber}\n${entwurf(k, ziel)}${fragen(k).map((f) => `\n  ? ${f}`).join('')}`));
  console.log('\nNichts heruntergeladen. Die Angaben stammen von der Suchmaschine: Originalseite öffnen, Lizenz dort lesen, erst dann laden und „offen“ ersetzen.');
  })();
}
