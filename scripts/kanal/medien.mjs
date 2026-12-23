// Nutzungsrechte für Fotos, Archivbilder und Clips (Shorts und Langvideos). Reine Prüfung, benutzt von short.mjs pruefen und fakten.mjs --bild.
// Seit 23.12.2026 sind echte Fotos erlaubt (Arman, Phase 09E). Dafür ist der Nachweis Pflicht und kein Hinweis. Format: docs/FAKTEN.md, „Medienrechte“
import {existsSync, readdirSync} from 'node:fs';
import {basename, join} from 'node:path';

const MEDIUM = /\.(jpe?g|png|webp|gif|avif|svg|mp4|webm|mov)$/i;
const FREI = /^(?:CC0|Public Domain|gemeinfrei|CC BY(?:-SA)? \d\.\d|Pexels|Pixabay|Unsplash|eigene Aufnahme|Agenturlizenz|schriftliche Genehmigung|Pressematerial|amtliches Werk|Zitat)\b/i;
const KI = /\bKI\b|KI-|generiert|midjourney|dall-?e|\bflow\b|firefly|stable diffusion|imagen|sora/i;
const LEER = /^$|^[–-]$|…|PLATZHALTER|^offen$|^unbekannt$/i;
/** Ein Medium ist sein Pfad unter public/, nicht sein Dateiname: zwei Ordner können verschiedene foto.jpg enthalten */
const kennung = (x) => x.normalize('NFC').replaceAll('\\', '/').replace(/^\/?(?:public\/)?/, '');
const passt = (pfad, eintrag) => pfad === eintrag || pfad.endsWith(`/${eintrag}`);
const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
const echtesDatum = (t) => { const m = /^(\d\d)\.(\d\d)\.(\d{4})$/.exec(t ?? ''); if (!m) return false; const d = new Date(Date.UTC(+m[3], m[2] - 1, +m[1])); return d.getUTCMonth() === m[2] - 1 && d.getUTCDate() === +m[1]; };

/** Einträge „### M1 · dateiname“ aus quellen.md */
export const medienLesen = (text) => `\n${text}`.split(/\n(?=#{2,3} )/).flatMap((b) => { const [kopf, ...rest] = b.trim().split('\n'), m = /^### (M\d+)\s*·\s*(\S+)\s*$/.exec(kopf); return m ? [{id: m[1], datei: m[2], ...Object.fromEntries(rest.flatMap((z) => { const f = /^- ([A-ZÄÖÜ][a-zäöüß]*):\s*(.*)$/.exec(z); return f ? [[f[1], f[2].trim()]] : []; }))}] : []; });

/** @param {{dateien?: string[], code?: string, quellen?: string, texte?: string}} e dateien = Namen im Medienordner des Videos, texte = Caption */
export const pruefeMedien = ({dateien = [], code = '', quellen = '', texte = '', alt = false}) => {
  const fehler = [], hinweise = [], F = (t) => fehler.push(t), c = code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:"'`])\/\/.*$/gm, '$1');
  const imCode = [...c.matchAll(/["'`]([^"'`\n]+?\.(?:jpe?g|png|webp|gif|avif|svg|mp4|webm|mov))["'`]/gi)].map((m) => m[1]);
  for (const u of new Set([...c.matchAll(/(?:src|bild|href)=\{?["'`](https?:[^"'`]+|data:(?:image|video)[^"'`]{0,30})/gi)].map((m) => m[1]).concat(imCode.filter((x) => /^https?:/i.test(x))))) F(`Medium direkt aus dem Netz oder eingebettet: ${u.slice(0, 80)}. Datei ablegen und Rechte eintragen`);
  for (const x of imCode.filter((x) => x.includes('${'))) F(`Dateiname entsteht erst beim Rendern: ${x}. Medien mit festem Namen einbinden, sonst sind die Rechte nicht prüfbar`);
  for (const x of imCode.filter((x) => /^\.\.?\//.test(x))) F(`${x} liegt neben dem Code. Medien nach public/ legen, sonst ist die Datei nicht eindeutig`);
  const ausgenommen = []; // nur Produktionen von vor dem 28.12.2026: Ausschnitte „beleg-…“ blieben damals ohne eigenen Nachweis
  const medien = [...new Set([...dateien.filter((x) => MEDIUM.test(x)), ...imCode.filter((x) => !/^(?:https?:|\.)/i.test(x) && !x.includes('${'))].map(kennung))].filter((x) => !(alt && /^beleg[-_.\d]/i.test(basename(x)) && ausgenommen.push(x))), eintraege = medienLesen(quellen).map((m) => ({...m, datei: kennung(m.datei)}));
  for (const id of new Set(eintraege.map((m) => m.id).filter((x, i, a) => a.indexOf(x) !== i))) F(`Medienrechte ${id} doppelt vergeben`);
  const unklar = new Set(eintraege.filter((m) => { const t = medien.filter((x) => passt(x, m.datei)); if (t.length > 1) F(`Medienrechte ${m.id}: „${m.datei}“ ist nicht eindeutig (${t.join(', ')}). Je Datei ein Eintrag mit Pfad`); return t.length > 1; }));
  for (const n of medien) {
    const e = eintraege.filter((x) => passt(n, x.datei)), wo = `Medienrechte ${n}`;
    if (KI.test(basename(n).replace(/[_.]/g, ' '))) { F(`${wo}: KI-Bilder sind noch nicht freigegeben (erst Phase 12)`); continue; }
    if (e.some((x) => unklar.has(x))) continue; // schon gemeldet
    if (e.length !== 1) { F(e.length ? `${wo}: mehrfach eingetragen` : `${wo}: kein Nachweis in quellen.md („### M1 · ${n}“)`); continue; }
    const m = e[0], eigen = /^eigene Aufnahme/i.test(m.Lizenz ?? '');
    for (const f of ['Urheber', 'Fundstelle', 'Lizenz', 'Personen', 'Mehrwert', 'Stand']) if (LEER.test(m[f] ?? '') && !(f === 'Fundstelle' && eigen)) F(`${wo}: „${f}“ fehlt`);
    if (m.Fundstelle && !eigen && !/^https:\/\/\S+\.\S+/.test(m.Fundstelle)) F(`${wo}: Fundstelle braucht einen https-Link`);
    if (KI.test(`${m.Urheber ?? ''} ${m.Lizenz ?? ''}`)) F(`${wo}: KI-Bilder sind noch nicht freigegeben (erst Phase 12)`);
    else if (m.Lizenz && !LEER.test(m.Lizenz)) { if (/\b(?:NC|ND)\b/.test(m.Lizenz)) F(`${wo}: Lizenz ${m.Lizenz} erlaubt keine Werbung (NC) oder keine Bearbeitung (ND)`); else if (!FREI.test(m.Lizenz)) F(`${wo}: Lizenz „${m.Lizenz}“ unklar. Möglich: CC0, gemeinfrei, CC BY 4.0, CC BY-SA 4.0, Pexels, Pixabay, Unsplash, eigene Aufnahme, Agenturlizenz, schriftliche Genehmigung, Pressematerial`); }
    if (/^CC BY/i.test(m.Lizenz ?? '') && m.Urheber && !`${c}\n${texte}`.includes(m.Urheber)) F(`${wo}: ${m.Lizenz} verlangt die Nennung, „${m.Urheber}“ steht weder im Bild noch in der Caption`);
    if (/^(?:Agenturlizenz|schriftliche Genehmigung|Pressematerial)/i.test(m.Lizenz ?? '') && LEER.test(m.Nachweis ?? '')) F(`${wo}: „Nachweis“ fehlt (Rechnung, Schreiben oder Bedingungen)`);
    // Ausschnitt einer Quelle: hängt an genau dieser Quelle und an einer geprüften Aussage. Der Dateiname sagt dazu nichts
    if (/^(?:amtliches Werk|Zitat)/i.test(m.Lizenz ?? '')) {
      const id = /^Q\d+$/.exec(m.Quelle ?? '')?.[0], q = id && new RegExp(`^### ${id}\\s*·[\\s\\S]*?(?=\\n#{2,3} |$(?![\\s\\S]))`, 'm').exec(quellen)?.[0], link = q && /^- Link:\s*(\S+)/m.exec(q)?.[1];
      if (!q) F(`${wo}: Ausschnitt aus welcher Quelle? „- Quelle: Q1“ muss in quellen.md stehen`);
      else { if (!host(link) || host(link) !== host(m.Fundstelle)) F(`${wo}: Fundstelle gehört nicht zu ${id} (${link ?? 'ohne Link'})`); if (!`\n${quellen}`.split(/\n(?=#{2,3} )/).some((b) => /^\s*### A\d+ ·[^\n]*· geprüft/.test(b) && new RegExp(`^- Quelle:\\s*${id}(?!\\d)`, 'm').test(b))) F(`${wo}: ${id} trägt keine geprüfte Aussage`); }
      if (/^Zitat/i.test(m.Lizenz)) hinweise.push(`${wo}: Zitat gilt nur, soweit der Ausschnitt die Aussage belegt, nicht als Schmuck`);
    }
    if (m.Personen && !LEER.test(m.Personen) && !/^(?:keine|nicht erkennbar|Einwilligung|Zeitgeschichte)\b/i.test(m.Personen)) F(`${wo}: Personen: „keine“, „nicht erkennbar“, „Einwilligung …“ oder „Zeitgeschichte …“ angeben`);
    if (m.Stand && !LEER.test(m.Stand) && !echtesDatum(m.Stand)) F(`${wo}: Stand als TT.MM.JJJJ`);
  }
  if (ausgenommen.length) hinweise.push(`Ältere Produktion, Rechte dieser Ausschnitte sind nicht einzeln nachgewiesen: ${ausgenommen.join(', ')}`);
  for (const m of eintraege) if (!LEER.test(m.datei) && !medien.some((x) => passt(x, m.datei))) hinweise.push(`Medienrechte ${m.id}: ${m.datei} wird nicht benutzt`);
  return {fehler, hinweise};
};
export const medienOrdner = (p) => (existsSync(p) ? readdirSync(p, {recursive: true}).map(String).filter((x) => MEDIUM.test(x) && !basename(x).startsWith('._')).map((x) => join(p, x)) : []);
