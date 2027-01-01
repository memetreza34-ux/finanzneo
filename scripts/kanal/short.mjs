#!/usr/bin/env node
// Ein Befehl für alle Agenten (Claude, Codex, Antigravity …): FinanzNeo-Short von der Idee bis zur MP4. Bei Langvideos: skript, probelesen, fachlesen, redaktion, render, pruefen.
// Anleitung: docs/SHORTS-ANLEITUNG.md      node scripts/kanal/short.mjs hilfe
import {spawnSync} from 'node:child_process';
import {cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync} from 'node:fs';
import {homedir} from 'node:os';
import {basename, dirname, join, relative, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {geruest, pruefeWelt} from './geruest.mjs';
import {medienOrdner, pruefeMedien} from './medien.mjs';
import {pruefeSzene} from './szenen.mjs';
import {ausOrdner, bericht, pruefe, VORLAGE} from './fakten.mjs';
import {abnahmeBericht, nimmAb, RUECKGABE} from './abnahme.mjs';
import {filmAus, slugAus, SPERRE} from './film.mjs';
import {aehnliche, belegDatei, imRegister} from './themen.mjs';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
process.chdir(REPO);
const TMP = existsSync(resolve(REPO, '../tmp')) ? resolve(REPO, '../tmp') : join(REPO, 'out/tmp');
mkdirSync(TMP, {recursive: true});
const ENV = {...process.env, TMPDIR: TMP, TOKENIZERS_PARALLELISM: 'false'};
const [, , befehl = 'hilfe', ...rest] = process.argv;
const flagge = (n) => { const i = rest.indexOf(`--${n}`); return i < 0 ? undefined : rest[i + 1]?.startsWith('--') || rest[i + 1] === undefined ? true : rest[i + 1]; };
const ende = (t) => { console.error(`✗ ${t}`); process.exit(1); };
const lauf = (cmd, args, o = {}) => { const r = spawnSync(cmd, args, {stdio: o.still ? 'pipe' : 'inherit', encoding: 'utf8', env: {...ENV, ...o.env}, cwd: REPO}); if (r.status !== 0 && !o.darf) { if (o.still) console.error(r.stderr?.slice(-800)); ende(o.fehler ?? `${basename(cmd)} ${args.slice(0, 3).join(' ')} ist fehlgeschlagen`); } return r; };
const da = (cmd) => spawnSync('which', [cmd], {encoding: 'utf8'}).status === 0;
const tts = () => [process.env.FINANZNEO_TTS_HOME, join(homedir(), 'finanzneo-tts'), resolve(REPO, '../finanzneo-tts')].filter(Boolean).find((p) => existsSync(join(p, '.venv/bin/python')));
const ordnerAus = (a) => {
  if (!a) ende('Ordner oder Slug fehlt, z. B. node scripts/kanal/short.mjs stimme tanken-12-uhr');
  if (existsSync(join(REPO, a, '_stimme'))) return resolve(REPO, a);
  if (existsSync(join(a, '_stimme'))) return resolve(a);
  for (const w of readdirSync('reels').filter((x) => /^\d{4}-/.test(x)).sort().reverse()) for (const r of readdirSync(join('reels', w))) if (r.replace(/^reel-\d+_/, '') === a) return resolve(REPO, 'reels', w, r);
  for (const r of readdirSync('youtube').filter((x) => /^\d{4}-/.test(x)).sort().reverse()) if (slugAus(r) === a && existsSync(join('youtube', r, '_stimme'))) return resolve(REPO, 'youtube', r);
  return ende(`Kein Short und kein Langvideo „${a}“ gefunden`);
};
const slugVon = slugAus, istLang = (o) => /^youtube[\\/]/.test(relative(REPO, o)), HAUPT = (o) => (istLang(o) ? 'Video.tsx' : 'Short.tsx'), OEFFENTLICH = (o) => join('public', istLang(o) ? 'youtube' : 'reels', slugVon(o)), COVER = (o) => (istLang(o) ? 'thumbnail.png' : 'cover.png');
const pascal = (s) => s.split('-').map((x) => x[0].toUpperCase() + x.slice(1)).join('').replace(/[^A-Za-z0-9]/g, '');
// Langvideos stehen von Hand in src/root/YouTubeCompositions.tsx: Name der Composition, deren Bauteil aus diesem Ordner kommt
const idVon = (o) => {
  if (!istLang(o)) return `Short-${slugVon(o)}`; const t = readFileSync('src/root/YouTubeCompositions.tsx', 'utf8'), teile = [...t.matchAll(/import \{([^}]+)\} from '([^']+)'/g)].filter((m) => m[2].endsWith(`youtube/${basename(o)}/Video`)).flatMap((m) => m[1].split(',').map((x) => x.trim().split(/ as /).pop()));
  const id = [...t.matchAll(/<Composition\b[^>]*>/g)].map((m) => [/\bid="([^"]+)"/.exec(m[0])?.[1], /component=\{(\w+)\}/.exec(m[0])?.[1]]).find((x) => teile.includes(x[1]))?.[0]; return id ?? ende(`Kein Eintrag für ${basename(o)}/Video in src/root/YouTubeCompositions.tsx`);
};
const lies = (p) => readFileSync(p, 'utf8');
const abschnitte = (o) => { let n = 0; return lies(join(o, '_stimme/1-script/script.txt')).trim().split(/\n\s*\n/).map((b) => b.split('\n').map((z) => z.trim()).filter((z) => z && !z.startsWith('#') && !/^\[.*\]$/.test(z)).map((z) => ({nr: n++, text: z.replace(/\|+/g, '').replace(/\s+/g, ' ').trim()}))).filter((a) => a.length); };
const branch = () => spawnSync('git', ['branch', '--show-current'], {encoding: 'utf8'}).stdout.trim();

function umgebung() {
  const zeilen = []; const p = (ok, t, hilfe) => zeilen.push([ok, t, hilfe]);
  p(Number(process.versions.node.split('.')[0]) >= 20, `Node ${process.versions.node}`, 'Node 20.19 oder neuer installieren');
  p(existsSync('node_modules/remotion'), 'node_modules', 'npm ci');
  for (const x of ['ffmpeg', 'ffprobe', 'python3']) p(da(x), x, `brew install ${x === 'ffprobe' ? 'ffmpeg' : x}`);
  // whisper kann da sein und trotzdem nicht starten, wenn sich das Standard-Python geändert hat. stimme.py sucht sich dann das passende
  const kann = (c, a) => spawnSync(c, a, {stdio: 'ignore', timeout: 60000}).status === 0, w = da('whisper') && (kann('whisper', ['--help']) || ['3.15', '3.14', '3.13', '3.12', '3.11'].some((v) => kann(`python${v}`, ['-c', 'import importlib.util,sys; sys.exit(importlib.util.find_spec("whisper") is None)']))); p(w, 'whisper startet', da('whisper') ? 'brew reinstall openai-whisper' : 'brew install openai-whisper');
  const h = tts(); p(!!h, `Stimme: ${h ?? 'nicht gefunden'}`, 'SSD anschließen: hdiutil attach -nobrowse /Volumes/T7/FinanzNeo-Arbeit.sparsebundle · Einrichtung: youtube/_kanal/stimme/README.md');
  if (h) p(existsSync(join(h, 'hf/hub/models--mlx-community--Qwen3-TTS-12Hz-1.7B-Base-bf16')), 'Stimm-Modell Qwen3-TTS 1.7B', 'siehe youtube/_kanal/stimme/README.md');
  p(existsSync('public/kanal/klang/musik.wav'), 'Klänge und Musik', 'python3 scripts/kanal/klangbaukasten.py public/kanal/klang');
  p(branch() !== 'main', `Branch ${branch() || '(keiner)'}`, 'nie auf main arbeiten: git switch -c reel/<datum>-<slug>');
  const testdatei = join(TMP, '.schreibtest'); let schreibt = true; try { writeFileSync(testdatei, 'x'); rmSync(testdatei); } catch { schreibt = false; }
  p(schreibt, `Zwischenspeicher ${TMP}`, 'Schreibrecht fehlt: Sandbox auf workspace-write stellen und diesen Ordner freigeben');
  if (h && process.platform === 'darwin') { const r = spawnSync(join(h, '.venv/bin/python'), ['-c', 'import mlx.core as m; m.eval(m.ones(4)+1); print("ok")'], {encoding: 'utf8', env: ENV}); p(r.stdout?.includes('ok'), 'Grafikchip für die Stimme (Metal)', 'Sandbox sperrt den Grafikchip: diesen Befehl außerhalb der Sandbox erlauben'); }
  zeilen.forEach(([ok, t, hi]) => console.log(`${ok ? '✓' : '✗'} ${t}${ok ? '' : `\n    → ${hi}`}`));
  process.exit(zeilen.every((z) => z[0]) ? 0 : 1);
}

function neu() {
  const titel = rest[0], slug = flagge('slug');
  if (!titel || titel.startsWith('--') || !/^[a-z0-9-]{3,40}$/.test(String(slug))) ende('Aufruf: neu "Titel" --slug klein-mit-bindestrich [--idee T14]');
  const idee = flagge('idee'); if (idee && !belegDatei(String(idee))) ende(`recherche/${idee}.md gibt es nicht`);
  if (branch() === 'main') ende(`Nie auf main arbeiten. Erst: git switch -c reel/${new Date().toISOString().slice(0, 10)}-${slug}`);
  // Eine Woche = 7 Clips (Arman, 07.12.2026): neue Shorts kommen in den letzten Wochenordner, bis er 7 hat; dann beginnt automatisch der nächste.
  const iso = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  const d = new Date();
  const tag = (t, n) => { const x = new Date(`${t}T12:00:00`); x.setDate(x.getDate() + n); return x; };
  const wochen = readdirSync('reels').filter((x) => /^\d{4}-\d\d-\d\d_bis_\d{4}-\d\d-\d\d$/.test(x)).sort();
  const clips = (w) => readdirSync(join('reels', w)).filter((x) => /^reel-\d+_/.test(x)).length;
  let woche = wochen.length && clips(wochen.at(-1)) < 7 ? join('reels', wochen.at(-1)) : null;
  if (!woche) {
    const mo = new Date(d); mo.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    const nach = wochen.length ? tag(wochen.at(-1).slice(-10), 1) : mo, start = nach > mo ? nach : mo;
    woche = join('reels', `${iso(start)}_bis_${iso(tag(iso(start), 6))}`); console.log(`Neuer Wochenordner (der letzte hat 7 Clips): ${woche}`);
  }
  mkdirSync(woche, {recursive: true});
  if (readdirSync(woche).some((x) => x.endsWith(`_${slug}`))) ende(`„${slug}“ gibt es diese Woche schon`);
  const nr = Math.max(0, ...readdirSync(woche).map((x) => Number(/^reel-(\d+)_/.exec(x)?.[1] ?? 0))) + 1, o = join(woche, `reel-${String(nr).padStart(2, '0')}_${slug}`);
  for (const x of ['_stimme/1-script', 'export']) mkdirSync(join(o, x), {recursive: true});
  mkdirSync(join('public/reels', slug), {recursive: true});
  writeFileSync(join(o, '_stimme/1-script/script.txt'), `# ${titel}\n# Thema: (das Wort, um das es geht, oder wie man es wirklich sagt, z. B. Dispozins / Minus. Fällt in den ersten 3 Sätzen und danach noch mindestens 1×)\n# Faden: (Frage und Antwort des ganzen Shorts, die Frage so, wie sie ein Zuschauer stellen würde. Sie muss man am Anfang auch hören)\n# Fund: (freiwillig: das Erstaunlichste am Thema, so wie du es am Abend weitererzählst. Der Prüfer zeigt dann, nach wie vielen Sekunden es heraus ist)\n# Handlung: (freiwillig, EIN Satz: Was verändert sich vom ersten bis zum letzten Bild? Hilft dem Wochenvergleich)\n# Kernaussage: (was der Zuschauer danach sicher weiß: wer, ab wann, wie viel, unter welcher Voraussetzung, für wen nicht. Prüffassung für quellen.md, wird mit eigenen Worten gesprochen)\n# Kette: (4 bis 7 Stichpunkte, verbunden mit weil, deshalb, aber, zum Beispiel. Steht dazwischen nur „und außerdem“, ist es eine Liste)\n# Einstiege: (drei verschiedene ausprobieren, den klarsten nehmen)\n# Leerzeile = neuer Gedanke (2–5 Sätze), nie wegen eines Bildwechsels · Zeile = Bildtakt · || Pause vor der Pointe (höchstens 4)\n# Zahlen ausschreiben (fünfzehn Cent). Zeilen mit # werden nicht gesprochen. Regeln: docs/FINANZNEO-SKRIPT-UND-STIMME.md\n\n`);
  const RECHTE = '\nKeine KI-Bilder. Fotos und Clips nur mit Eintrag unter „Medienrechte“. Klänge: eigener Klangbaukasten. Stimme: FinanzNeo-Kanalstimme (KI).\nKeine Anlageberatung.\n';
  if (idee) console.log(`✓ Belege aus recherche/${idee}.md übernommen. Bei veränderlichen Angaben neu lesen, was nicht gebraucht wird, löschen`);
  writeFileSync(join(o, 'quellen.md'), `${idee ? belegDatei(idee).replace(/^# .*$/m, `# Quellen – Short „${titel}“ (aus ${idee})`) : `# Quellen – Short „${titel}“ (Stand ${iso(d)})\n\nFormat und Regeln: \`docs/FAKTEN.md\`.\n\n${VORLAGE}`}${RECHTE}`);
  // Arman, 07.12.2026: Texte zum Posten 1:1 kopierbar, ohne Markdown und ohne Beschriftungen (Publer: caption.txt ins Textfeld, titel.txt ins Titelfeld)
  writeFileSync(join(o, 'export/titel.txt'), 'PLATZHALTER Titel für YouTube Shorts, höchstens 100 Zeichen\n');
  writeFileSync(join(o, 'export/caption.txt'), 'PLATZHALTER Hook-Satz\n\nPLATZHALTER Beschreibung in ganzen Sätzen.\n\nQuellen:\nPLATZHALTER Name: https://…\n\nStimme: KI-erzeugt. Keine Anlageberatung.\n\n#finanzen #shorts\n');
  const nah = aehnliche(titel, lies('THEMEN-REGISTER.md')).slice(0, 5);
  if (nah.length) console.log(`⚠ Ähnliche Titel, bitte auf Doppelung ansehen (Hinweis, kein Stopp):\n${nah.map((x) => `  ${x.wo}: ${x.titel}`).join('\n')}\n`);
  console.log(`✓ ${o}\n\nJetzt:\n1. Themenprüfung und Vorrecherche nach THEMEN-REGISTER.md, dann dort Registerzeile (Status „in Arbeit“) und Themenwelt eintragen\n2. ${o}/_stimme/1-script/script.txt schreiben, quellen.md füllen (erst erzählen, dann schreiben: docs/FINANZNEO-SKRIPT-UND-STIMME.md)\n3. node scripts/kanal/short.mjs skript ${slug}\n4. node scripts/kanal/short.mjs redaktion ${slug}`);
}

// Vergleich mit den anderen Shorts der Woche. Kreative Hinweise: sichtbar, aber kein Stopp (PRODUKTION.md, Regelart C).
function wochenblick(o, werkzeuge = ['skript_woche.py', 'welt_woche.py']) {
  const woche = relative(REPO, dirname(o));
  for (const w of werkzeuge) {
    const r = lauf('python3', [`scripts/kanal/${w}`, woche], {darf: true, still: true});
    if (r.stdout) console.log(`\n── Wochenblick (${w}) ──\n${r.stdout.trim()}`);
    else if (!/Mindestens zwei Skripte/.test(r.stderr ?? '')) console.log(`\n⚠ Wochenblick ${w} lief nicht: ${(r.stderr ?? '').trim().slice(-200)}`);
  }
}

// Handwerk entscheidet über ✓, die Fakten stehen schon hier zum Mitlesen. Gestoppt wird vor der Stimme und in der Schlussprüfung.
function skript(o) { console.log(`── Fakten ──\n${bericht(pruefe(ausOrdner(o)))}\n\n── Skript ──`); return lauf('python3', ['scripts/kanal/skript_pruefen.py', join(o, '_stimme/1-script/script.txt')], {darf: true}).status === 0; }

// Der Prüfer kennt nur Handwerk. Ob der Text verständlich ist, findet nur Lesen heraus: docs/FINANZNEO-SKRIPT-UND-STIMME.md, „Redaktion“
const redaktion = (o, args = []) => lauf('node', ['scripts/kanal/redaktion.mjs', o, ...args], {darf: true}).status === 0;

function stimme(o) {
  if (relative(REPO, o).startsWith('..')) ende(`${o} liegt nicht in diesem Repo. Die Aufnahme käme in die falsche Produktion`);
  const test = Boolean(flagge('technischer-test'));
  // Dasselbe Tor wie in stimme.py, nur früher: So fällt ein offener Punkt auf, bevor die Umgebung gesucht wird
  if (!test) lauf('python3', ['scripts/kanal/sprechfreigabe.py', o], {fehler: `Erst Skript, Fakten und Redaktion abschließen: node scripts/kanal/short.mjs redaktion ${slugVon(o)}`});
  wochenblick(o, ['skript_woche.py']);
  const h = tts(); if (!h) ende('Kanalstimme nicht gefunden → node scripts/kanal/short.mjs umgebung. Keine andere Stimme benutzen.');
  const args = [join(REPO, 'scripts/kanal/stimme.py'), join(o, '_stimme'), '--takes', String(flagge('takes') ?? 5), ...(test ? ['--technischer-test'] : [])];
  rest.forEach((x, i) => { if (x === '--take') args.push('--take', rest[i + 1]); });
  lauf(join(h, '.venv/bin/python'), args, {env: {HF_HOME: join(h, 'hf'), HF_HUB_OFFLINE: '1'}, fehler: 'Stimme fehlgeschlagen. Fakten offen (siehe oben), Grafikchip gesperrt oder Speicher voll? → umgebung'});
  if (test) return console.log('\n⚠ TECHNISCHER TEST: Die Aufnahme liegt nur in out/technischer-test/ und gehört zu keiner Produktion.');
  const ziel = join('public/reels', slugVon(o)); mkdirSync(ziel, {recursive: true}); cpSync(join(o, '_stimme/voiceover.wav'), join(ziel, 'voiceover.wav'));
  console.log(`\n✓ Stimme liegt in ${ziel}/voiceover.wav, Wortzeiten in timing.json\nJetzt: node scripts/kanal/short.mjs bau ${slugVon(o)}`);
}

function bau(o) {
  const slug = slugVon(o), P = pascal(slug), datei = join(o, 'Short.tsx');
  if (!existsSync(join(o, 'timing.json'))) ende('timing.json fehlt. Erst: stimme');
  if (existsSync(datei) && !flagge('neu')) console.log('Short.tsx gibt es schon, bleibt unverändert.');
  else {
    // Ohne --ort entsteht das freie Gerüst: keine Bühne, keine Linie, keine Figur vorgegeben
    const ort = flagge('ort') ?? 'frei', zeit = flagge('zeit'), fehlt = pruefeWelt(ort, zeit); if (fehlt) ende(fehlt);
    wochenblick(o, ['welt_woche.py']);
    const ab = abschnitte(o), shorts = relative(o, join(REPO, 'src/shorts')).replaceAll('\\', '/');
    writeFileSync(datei, geruest({slug, abschnitte: ab, shorts, ort, zeit}));
    console.log(`✓ ${relative(REPO, datei)} mit ${ab.length} Sinnabschnitten angelegt. Nur Zeiten und Text, die Bildideen fehlen noch`);
  }
  const v = 'src/shorts/Verzeichnis.tsx'; let t = lies(v); const imp = `import {Short as ${P}, Cover as ${P}Cover, FRAMES as ${P}Frames} from '${relative('src/shorts', join(relative(REPO, o), 'Short')).replaceAll('\\', '/')}';`;
  if (!t.includes(imp)) { t = t.replace('// </importe>', `${imp}\n// </importe>`).replace('  // </liste>', `  {id: '${idVon(o)}', video: ${P}, cover: ${P}Cover, frames: ${P}Frames},\n  // </liste>`); writeFileSync(v, t); console.log(`✓ als ${idVon(o)} eingetragen`); }
  console.log(`Jetzt: Motive und Szenen bauen, dann: node scripts/kanal/short.mjs vorschau ${slug}`);
}

const typen = () => lauf('npx', ['tsc', '--noEmit'], {fehler: 'Typfehler, erst beheben'});
function vorschau(o) {
  fertigGebaut(o);
  typen(); const aus = join('out', slugVon(o)); rmSync(aus, {recursive: true, force: true}); mkdirSync(aus, {recursive: true});
  lauf('npx', ['remotion', 'render', 'src/index.ts', idVon(o), join(aus, 'vorschau.mp4'), '--scale=0.4', '--concurrency=4', '--gl=angle', '--log=error']);
  lauf('ffmpeg', ['-v', 'error', '-y', '-i', join(aus, 'vorschau.mp4'), '-vf', 'fps=2.5,scale=216:384,tile=8x4', join(aus, 'bogen-%02d.png')]);
  lauf('npx', ['remotion', 'still', 'src/index.ts', `${idVon(o)}-Cover`, join(aus, 'cover.png'), '--scale=0.5', '--gl=angle', '--log=error']);
  console.log(`✓ ${aus}/vorschau.mp4 und Kontaktbögen (alle 0,4 s ein Bild). JETZT JEDEN BOGEN ANSEHEN:\n${readdirSync(aus).filter((x) => x.endsWith('.png')).map((x) => `  ${aus}/${x}`).join('\n')}\nCheckliste: docs/SHORTS-ANLEITUNG.md, Schritt 6`);
}
const fertigGebaut = (o) => existsSync(join(o, HAUPT(o))) || ende(`${HAUPT(o)} fehlt${istLang(o) ? '' : '. Erst: bau'}`);
function rendern(o) {
  fertigGebaut(o);
  if (/PLATZHALTER/.test(lies(join(o, HAUPT(o))))) ende(`${HAUPT(o)} enthält noch PLATZHALTER`);
  typen(); const aus = join('out', slugVon(o)), roh = join(aus, 'roh.mp4'), ziel = join(o, 'export', `${SPERRE}${slugVon(o)}.mp4`); for (const x of [aus, join(o, 'export')]) mkdirSync(x, {recursive: true});
  lauf('npx', ['remotion', 'still', 'src/index.ts', `${idVon(o)}-Cover`, join(o, 'export', COVER(o)), '--gl=angle', '--log=error']);
  lauf('npx', ['remotion', 'render', 'src/index.ts', idVon(o), roh, '--concurrency=4', '--gl=angle', '--crf=17', '--log=error']);
  const m = JSON.parse(/\{[^{}]*\}/g.exec(lauf('ffmpeg', ['-hide_banner', '-nostats', '-i', roh, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], {still: true}).stderr.split('[Parsed_loudnorm').pop())[0]);
  lauf('ffmpeg', ['-v', 'error', '-y', '-i', roh, '-c:v', 'copy', '-af', `loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true,aresample=48000`, '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', ziel]);
  console.log(`✓ ${relative(REPO, ziel)} und ${COVER(o)}. Den fertigen Namen bekommt der Film erst, wenn die Prüfung besteht`); return pruefen(o);
}
async function pruefen(o) {
  fertigGebaut(o);
  const F = [], H = []; const p = (ok, t) => F.push([ok, t]), hinweis = (ok, t) => { if (!ok) H.push(t); }; const slug = slugVon(o), lang = istLang(o), gefunden = filmAus(o), mp4 = gefunden.pfad ?? ''; let film;
  p(lauf('python3', ['scripts/kanal/skript_pruefen.py', join(o, '_stimme/1-script/script.txt')], {darf: true, still: true}).status === 0, 'Skript ohne MUSS-Fehler');
  const e = ausOrdner(o, {bild: true}), q = e.quellen, fakten = pruefe(e), bildDateien = e.alt ? [join(o, HAUPT(o))] : e.dateien;
  if (e.alt && !/^## Kernaussagen/m.test(q)) p((q.match(/https?:\/\//g) ?? []).length >= 2 && (q.match(/^\|/gm) ?? []).length >= 5, 'quellen.md: mindestens 3 Aussagen und 2 Links (altes Format, Inhalt nicht geprüft)');
  else { p(!fakten.fehler.length, `Fakten ohne Widerspruch (sagt nichts über die Wahrheit der Quellen)${fakten.fehler.map((x) => `\n    ✗ ${x}`).join('')}`); fakten.hinweise.forEach((x) => hinweis(false, `Fakten: ${x}`)); }
  p(existsSync(join(o, 'timing.json')) && existsSync(join(OEFFENTLICH(o), 'voiceover.wav')), 'Stimme und Wortzeiten'); if (!e.alt) p(e.woerter > 0, `Untertitel haben Wörter (${e.woerter} in timing.json)`);
  // Unter 0,80 Fehler, bis 0,92 Hörprüfung durch einen Menschen: beides in nimmAb
  if (!existsSync(join(o, '_stimme/takes.json'))) p(false, 'takes.json (Stimme mit short.mjs stimme erzeugen)');
  const code = ['Short.tsx', 'Zeichnungen.tsx'].filter((x) => existsSync(join(o, x))).map((x) => lies(join(o, x))).join('\n');
  // Alle eigenen Szenendateien prüfen, freie Shorts dürfen ihren Code aufteilen, wie sie wollen
  const szene = lang ? {fehler: [], hinweise: []} : pruefeSzene({code: e.alt ? code : e.code ?? code, quellen: q, alt: e.alt, zeichnungen: existsSync(join(o, 'Zeichnungen.tsx')), dauer: e.ende ? e.ende + 1.7 : undefined}), liste = (x) => x.map((y) => `\n    ✗ ${y}`).join('');
  if (!lang) p(!szene.fehler.length, `Bildcode: Quellen zugeordnet, lesbar, keine Platzhalter${liste(szene.fehler)}`); szene.hinweise.forEach((x) => hinweis(false, x));
  const medien = pruefeMedien({dateien: medienOrdner(OEFFENTLICH(o)), code: e.code ?? code, quellen: q, texte: Object.values(e.texte).join('\n'), alt: e.alt});
  p(!medien.fehler.length, `Fotos und Clips mit Rechtenachweis, keine KI-Bilder${liste(medien.fehler)}`); medien.hinweise.forEach((x) => hinweis(false, x));
  p(imRegister(lies('THEMEN-REGISTER.md'), slug), 'Zeile in THEMEN-REGISTER.md (Tabelle „Register“)'); if (!lang) p(lies('reels/STIL-REGISTER.md').includes(slug) || new RegExp(slug.split('-')[0], 'i').test(lies('reels/STIL-REGISTER.md')), 'Zeile in reels/STIL-REGISTER.md');
  const cap = existsSync(join(o, 'export/caption.txt')) ? lies(join(o, 'export/caption.txt')) : '', tit = existsSync(join(o, 'export/titel.txt')) ? lies(join(o, 'export/titel.txt')).trim() : '';
  p(cap.length > 80 && !/PLATZHALTER|\*\*|^#+ |^[•*-] /m.test(cap) && cap.length <= (lang ? 5000 : 2200) && (lang || /#\S/.test(cap)), `caption.txt fertig zum Kopieren (ohne Markdown, ${cap.length}/${lang ? 5000 : 2200} Zeichen${lang ? '' : ', mit Hashtags'})`);
  p(tit.length > 5 && tit.length <= 100 && !/PLATZHALTER|\*\*/.test(tit) && !tit.includes('\n'), `titel.txt eine Zeile, höchstens 100 Zeichen (${tit.length})`);
  if (existsSync(mp4)) {
    const s = JSON.parse(lauf('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', mp4], {still: true}).stdout), v = s.streams.find((x) => x.codec_type === 'video'), dauer = Number(s.format.duration);
    p(v?.width === (lang ? 1920 : 1080) && v.height === (lang ? 1080 : 1920) && v.r_frame_rate === '30/1', `${lang ? '1920×1080' : '1080×1920'}, 30 Bilder/s`); if (!lang) p(dauer <= 180, `Länge ${dauer.toFixed(1)} s (über 180 s ist es bei YouTube kein Short mehr)`); hinweis(lang || (dauer >= 25 && dauer <= 80), `Länge ${dauer.toFixed(1)} s liegt außerhalb der üblichen 25 bis 80 s. Trägt die Geschichte das?`);
    const e = lauf('ffmpeg', ['-nostats', '-i', mp4, '-af', 'ebur128=peak=true', '-f', 'null', '-'], {still: true}).stderr, I = Number(/I:\s+(-?[\d.]+) LUFS/g.exec(e.slice(e.lastIndexOf('Summary')))?.[1]), T = Number(/Peak:\s+(-?[\d.]+) dBFS/.exec(e.slice(e.lastIndexOf('Summary')))?.[1]);
    p(Math.abs(I + 16) <= 0.7 && T <= -1, `Lautheit ${I} LUFS, Spitze ${T} dB`);
    const b = lauf('ffmpeg', ['-nostats', '-i', mp4, '-vf', 'blackdetect=d=0.15:pix_th=0.05', '-an', '-f', 'null', '-'], {still: true}).stderr; p(!/black_start/.test(b), 'keine schwarzen Bilder');
    const spaeter = bildDateien.filter((x) => statSync(x).mtimeMs > statSync(mp4).mtimeMs); p(!spaeter.length, `MP4 ist neuer als der Code${spaeter.length ? ` (danach geändert: ${spaeter.map((x) => relative(REPO, x)).join(', ')})` : ''}`);
    lauf('zsh', ['scripts/kanal/pruefen.sh', mp4, join('out', slug, 'pruef')], {darf: true, still: true}); console.log(`Kontaktbögen zum Ansehen: out/${slug}/pruef/`);
    // Der Film selbst: Bildfehler, Ton, Abgleich mit der Aufnahme, Schrift, Rechte
    film = await nimmAb(o); p(film.status !== 'fehler', 'Schlussprüfung am fertigen Film (Einzelheiten oben)'); p(!film.ungeprueft?.length, `Alle Prüfungen sind gelaufen${film.ungeprueft?.length ? ` (${film.ungeprueft.length} nicht, siehe oben)` : ''}`); console.log(`\n${abnahmeBericht(film)}`);
  } else p(false, `MP4 in export/ (${gefunden.fehler})`);
  p(existsSync(join(o, 'export', COVER(o))), COVER(o));
  console.log(''); F.forEach(([ok, x]) => console.log(`${ok ? '✓' : '✗'} ${x}`)); const n = F.filter((x) => !x[0]).length;
  if (H.length) console.log(`\nHinweise (kein Stopp, aber lesen):\n${H.map((x) => `⚠ ${x}`).join('\n')}`);
  if (!lang) wochenblick(o);
  if (!e.alt && existsSync(mp4)) console.log(`\nSichtprüfung am Film: „Im Bild“-Zeiten in quellen.md eintragen, dann node scripts/kanal/fakten.mjs ${relative(REPO, o)} --sicht, ansehen, --gesehen "Name"`);
  // Der Name in export/ sagt, ob der Film fertig ist. Nur hier wird er freigegeben, und nur ohne jeden offenen Punkt
  const frei = !n && film?.status === 'bestanden', gesperrt = basename(mp4).startsWith(SPERRE); if (frei && gesperrt) renameSync(mp4, join(o, 'export', `${slug}.mp4`));
  console.log(n ? `\n✗ NICHT FERTIG: ${n} offen` : frei ? `\n✓ Technisch fertig: export/${slug}.mp4. Jetzt Kontaktbögen ansehen und den Film Arman zur Freigabe zeigen. Nicht veröffentlichen.` : `\n○ NICHT FREI: technisch ohne Fehler, aber noch offen:\n${film.offen.map((x) => `  ○ ${x}`).join('\n')}\nZeigen darf man den Film Arman, veröffentlichen nicht.`);
  if (!frei && gesperrt) console.log(`Der Film heißt weiter ${basename(mp4)}.`); process.exitCode = n ? 1 : RUECKGABE[film.status];
}
function motive() { mkdirSync('docs/shorts', {recursive: true}); lauf('npx', ['remotion', 'still', 'src/index.ts', 'ShortsMotivkatalog', 'docs/shorts/motive.png', '--gl=angle', '--log=error']); console.log('✓ docs/shorts/motive.png'); }

const HILFE = `FinanzNeo-Short bauen (Anleitung: docs/SHORTS-ANLEITUNG.md)

  umgebung                        prüft, ob alles installiert ist, und sagt, was fehlt
  neu "Titel" --slug mein-thema [--idee T14]   legt den Ordner an, mit den Belegen aus recherche/T14.md
  skript   <slug>                 prüft Skript und Fakten (✗ bei MUSS stoppt, Rest sind Hinweise)
  probelesen <slug>               Text und Fragen für jemanden, der den Auftrag nicht kennt
  fachlesen  <slug>               Text und Fragen für eine fachliche Prüfung durch jemand anderen
  redaktion  <slug>               legt redaktion.md an und prüft sie. Ohne sie spricht die Stimme nicht
             --freigabe "Arman"   nur eintragen, wenn Arman den Text gelesen und Ja gesagt hat
  stimme   <slug> [--takes 5] [--take 2:1]   spricht das Skript mit der Kanalstimme, wenn Skript, Fakten und Redaktion frei sind
           --technischer-test   spricht ungeprüft, aber nur nach out/technischer-test/, nie in die Produktion
  bau      <slug>                 legt Short.tsx frei an: echte Zeiten, Untertitel, Quelle, Ton, sonst nichts vorgegeben
           --ort kueche --zeit abend   stattdessen das klassische Design mit fertigem Ort (--ort eigen: klassisch, Hintergrund selbst)
  vorschau <slug>                 kleine Vorschau und Kontaktbögen
  render   <slug>                 MP4, Cover und Prüfung. Heißt NOCH-NICHT-FREI_…, bis alles besteht
  pruefen  <slug>                 nur die Schlussprüfung, gibt den fertigen Namen frei
                                  render, pruefen, skript, probelesen, fachlesen und redaktion gehen auch mit Langvideos (youtube/<projekt>)
  motive                          Motiv-Katalog neu zeichnen`;
const mit = {skript: (o) => { process.exitCode = skript(o) ? 0 : 1; }, probelesen: (o) => redaktion(o, ['--probelesen']), fachlesen: (o) => redaktion(o, ['--fachlesen']), redaktion: (o) => { process.exitCode = redaktion(o, flagge('freigabe') ? ['--freigabe', String(flagge('freigabe'))] : []) ? 0 : 1; }, stimme, bau, vorschau, render: rendern, pruefen};
const nurShort = (o) => istLang(o) && ['stimme', 'bau', 'vorschau'].includes(befehl) && ende(`${befehl} gibt es hier nur für Shorts. Langvideo: docs/LANGVIDEO-STIL.md, Ablauf. Danach render und pruefen`);
for (const alt of ['--trotzdem', '--ohne-fakten']) if (rest.includes(alt)) ende(`${alt} gibt es nicht mehr. Für eine technische Probe: --technischer-test`);
if (befehl === 'umgebung') umgebung(); else if (befehl === 'neu') neu(); else if (befehl === 'motive') motive(); else if (mit[befehl]) { const o = ordnerAus(rest[0]); nurShort(o); await mit[befehl](o); } else console.log(HILFE);
