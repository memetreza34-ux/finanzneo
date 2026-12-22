// Welche Dateien bestimmen das Bild? Folgt den Importen ab Short.tsx oder Video.tsx und nimmt genannte Grafiken aus public/ dazu.
// Nicht erfasst: npm-Pakete, Dateinamen, die erst beim Rendern entstehen, Eintragung in src/root und die fertige MP4.
import {createHash} from 'node:crypto';
import {existsSync, readFileSync, statSync} from 'node:fs';
import {dirname, join, relative, resolve} from 'node:path';

const ENDUNGEN = ['', '.tsx', '.ts', '.jsx', '.js', '.mjs', '.json', '.css', '/index.tsx', '/index.ts'];
const IMPORT = /(?:\b(?:import|export)\s[^'"`;]*?\bfrom\s*|\bimport\s*|\b(?:import|require)\(\s*)(['"])(\.[^'"]*)\1/g;
// Sammeldateien wie motive.tsx: nur die Zeilen verfolgen, deren Namen wirklich gebraucht werden. Sonst entwertet jedes neue Motiv alle Sichtprüfungen
const WEITERGABE = /^export\s*\{([^}]*)\}\s*from\s*(['"])(\.[^'"]*)\2;?[^\S\n]*(?:\n|$)/gm;
const namen = (t) => t.split(',').map((x) => x.trim().replace(/^type\s+/, '')).filter(Boolean).map((x) => { const [von, als = von] = x.split(/\s+as\s+/); return {von, als}; });
const MEDIUM = /(['"`])([^'"`\n${}]+\.(?:png|jpe?g|webp|svg|gif|json|mp4|webm|mov|glb|gltf|ttf|otf|woff2?))\1/gi;
const ohneKommentare = (c) => c.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:"'`])\/\/.*$/gm, '$1');
const istDatei = (p) => existsSync(p) && statSync(p).isFile();

export const sichtstand = (ordner, einstiege) => {
  const o = resolve(ordner); let wurzel = o; while (!existsSync(join(wurzel, 'package.json')) && dirname(wurzel) !== wurzel) wurzel = dirname(wurzel);
  if (!existsSync(join(wurzel, 'package.json'))) wurzel = o;
  const offen = einstiege.map((x) => join(o, x)).filter(istDatei), dateien = new Map(), braucht = new Map(offen.map((p) => [p, null])), fehlend = new Set(), dynamisch = new Set(), name = (p) => relative(wurzel, p).replaceAll('\\', '/');
  const finde = (p, spec) => ENDUNGEN.map((e) => join(dirname(p), spec) + e).find(istDatei);
  // braucht: Datei → Menge der gebrauchten Namen, null = alles. Wächst der Bedarf, wird die Datei noch einmal gelesen
  const dazu = (p, spec, menge) => {
    const ziel = finde(p, spec); if (!ziel) { fehlend.add(spec); return; } const alt = braucht.get(ziel); if (braucht.has(ziel) && (alt === null || (menge && [...menge].every((x) => alt.has(x))))) return;
    braucht.set(ziel, menge === null ? null : new Set([...(alt ?? []), ...menge])); offen.push(ziel);
  };
  while (offen.length) {
    const p = offen.pop(), roh = readFileSync(p); dateien.set(p, roh); if (!/\.[jt]sx?$|\.mjs$/.test(p)) continue;
    const will = braucht.get(p) ?? null, text = roh.toString('utf8').replace(WEITERGABE, (zeile, liste, _, spec) => { const n = namen(liste).filter((x) => will === null || will.has(x.als)); if (!n.length) return ''; dazu(p, spec, new Set(n.map((x) => x.von))); return `export {${n.map((x) => `${x.von} as ${x.als}`).join(', ')}} from '${spec}';\n`; });
    dateien.set(p, Buffer.from(text)); const c = ohneKommentare(text).replace(WEITERGABE, '');
    for (const m of c.matchAll(IMPORT)) { const liste = /^import\s*(?:type\s*)?\{([^}]*)\}\s*from/.exec(m[0]); dazu(p, m[2], liste ? new Set(namen(liste[1]).map((x) => x.von)) : null); }
    for (const m of c.matchAll(MEDIUM)) { if (m[2].startsWith('.') || /^https?:/.test(m[2])) continue; const ziel = join(wurzel, 'public', m[2]); if (istDatei(ziel)) dateien.set(ziel, readFileSync(ziel)); else if (p.startsWith(o)) fehlend.add(m[2]); }
    if (p.startsWith(`${o}/`) && (/staticFile\(\s*`[^`]*\$\{/.test(c) || /\bimport\(\s*(?!['"])/.test(c))) dynamisch.add(name(p));
  }
  const liste = [...dateien].map(([p, roh]) => ({pfad: p, name: name(p), eigen: p.startsWith(`${o}/`), roh})).sort((a, b) => (a.name < b.name ? -1 : 1));
  const h = createHash('sha256'); for (const d of liste) h.update(`${d.name}\0`).update(createHash('sha256').update(d.roh).digest()); for (const f of [...fehlend].sort()) h.update(`fehlt ${f}\0`);
  return {stand: liste.length ? h.digest('hex') : '', dateien: liste.map(({pfad, name: n, eigen}) => ({pfad, name: n, eigen})), fehlend: [...fehlend], dynamisch: [...dynamisch]};
};
