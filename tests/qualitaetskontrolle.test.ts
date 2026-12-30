// Schlussprüfung am fertigen Film: Jeder Test baut den Fehler, den die Prüfung finden soll, und das Gegenstück, bei dem sie still bleiben muss.
import assert from 'node:assert/strict';
import {mkdirSync, mkdtempSync, readFileSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {test} from 'node:test';
import {abschnittszeiten, absichten, abnahmeBericht, gehoert, hoermarke, mitAbsicht, pruefeSprachstand, RUECKGABE, urteil} from '../scripts/kanal/abnahme.mjs';
import {ausCommons, entwurf, lizenz} from '../scripts/kanal/archiv.mjs';
import {filmAus, filmmarke, SPERRE} from '../scripts/kanal/film.mjs';
import {bildmesser, pruefeBild, pruefeDatei, pruefeTon, pruefeWortzeiten, vergleicheStimme} from '../scripts/kanal/filmtechnik.mjs';
import {pruefeMedien} from '../scripts/kanal/medien.mjs';
import {deutsch, pruefeTexte, pruefeVersprechen} from '../scripts/kanal/sehtext.mjs';
import {pruefeTonrechte} from '../scripts/kanal/tonrechte.mjs';

type B = {art: string; bereich: string; text: string; von?: number; bis?: number};
const bereiche = (b: B[]) => [...new Set(b.map((x) => x.bereich))], B_ = 90, H_ = 160;
// Ein Film: Verlauf als Hintergrund, ein Kasten wandert
const bild = (i: number, still = false) => { const x = new Uint8Array(B_ * H_), k = still ? 20 : 10 + i; for (let y = 0; y < H_; y++) for (let c = 0; c < B_; c++) x[y * B_ + c] = 40 + (y >> 2) + (y > 60 && y < 90 && c >= k && c < k + 20 ? 120 : 0); return x; };
const film = (n: number, f: (i: number) => Uint8Array): B[] => { const m = bildmesser({b: B_, h: H_}); for (let i = 0; i < n; i++) m.bild(f(i)); return pruefeBild(m.ende()); };

test('Bild: sauberer Film bleibt ohne Befund, auch mit hartem Schnitt', () => {
  assert.deepEqual(film(60, (i) => bild(i)), []);
  assert.deepEqual(film(60, (i) => (i < 30 ? bild(i) : bild(i).map((x) => 255 - x))), []);
});
test('Bild: Schwarz, Fremdbild, Flackern, Standbild und Ruckeln werden gefunden', () => {
  assert.match(film(60, (i) => (i === 30 ? new Uint8Array(B_ * H_) : bild(i)))[0].text, /schwarzes Bild \(1 Bild\)/);
  assert.ok(film(60, (i) => (i === 30 || i === 31 ? bild(i).map((x) => 255 - x) : bild(i))).some((b) => b.bereich === 'Schnitt' && b.art === 'fehler'));
  assert.deepEqual(bereiche(film(60, (i) => { const x = bild(i, true); x[5] = i % 2 ? 40 : 90; if (i === 30) for (let y = 60; y < 90; y++) x.fill(40, y * B_ + 20, y * B_ + 40); return x; })), ['Schnitt']);
  assert.match(film(150, (i) => bild(i < 20 ? i : i < 110 ? 20 : i - 90))[0].text, /völlig still/);
  assert.ok(film(120, (i) => bild(i >> 1)).some((b) => /ruckelt/.test(b.text)));
});

const RATE = 16000;
// Sprachähnliches Signal: Silben mit unregelmäßigen Pausen
const sprache = (sek: number, saat = 1) => { const x = new Float32Array(sek * RATE); let z = saat, i = 0; const zufall = () => (z = (z * 16807) % 2147483647) / 2147483647; while (i < x.length) { const an = Math.round((0.08 + zufall() * 0.2) * RATE), aus = Math.round((0.03 + zufall() * 0.25) * RATE), v = 0.1 + zufall() * 0.2, t = 120 + zufall() * 120; for (let j = 0; j < an && i + j < x.length; j++) x[i + j] = v * Math.sin((2 * Math.PI * t * j) / RATE) * Math.sin((Math.PI * j) / an); i += an + aus; } return x; };
const schieben = (x: Float32Array, s: number) => { const aus = new Float32Array(x.length + s * RATE); aus.set(x, Math.round(s * RATE)); return aus; };
test('Ton: Aufnahme wird wiedergefunden, Versatz, falsche Aufnahme und laute Musik fallen auf', () => {
  const s = sprache(15), laenger = (x: Float32Array) => { const a = new Float32Array(x.length + RATE); a.set(x); return a; };
  assert.deepEqual(vergleicheStimme(laenger(s), s, RATE).befunde, []);
  assert.ok(vergleicheStimme(schieben(s, 0.3), s, RATE).befunde.some((b: B) => /300 ms zu spät/.test(b.text)));
  assert.ok(vergleicheStimme(laenger(sprache(15, 77)), s, RATE).befunde.some((b: B) => b.art === 'fehler'));
  const laut = laenger(s).map((x, i) => x + 0.12 * Math.sin(i * 0.3)); assert.ok(vergleicheStimme(laut, s, RATE).befunde.some((b: B) => b.bereich === 'Verständlichkeit'));
});
test('Ton: einseitig, gegenphasig, stumm und Aussetzer', () => {
  const s = sprache(4).map((x) => x + 0.02), leer = new Float32Array(s.length), t = (l: Float32Array, r: Float32Array) => pruefeTon({l, r, rate: RATE, lufs: -16, spitze: -1.5}).map((b: B) => b.text).join('|');
  assert.doesNotMatch(t(s, s), /nur|löschen|stumm|setzt/); assert.match(t(s, leer), /nur links/); assert.match(t(s, s.map((x) => -x)), /löschen sich aus/); assert.match(t(leer, leer), /stumm/);
  const loch = s.slice(); loch.fill(0, 2 * RATE, 2.2 * RATE); assert.match(t(loch, loch), /setzt 0,2 s/);
  assert.ok(pruefeTon({l: s, r: s, rate: RATE, lufs: -28, spitze: -13}).some((b: B) => b.art === 'fehler' && /LUFS/.test(b.text)));
});

const STROEME = {streams: [{codec_type: 'video', codec_name: 'h264', width: 1080, height: 1920, avg_frame_rate: '30/1', pix_fmt: 'yuv420p', duration: '60', start_time: '0'}, {codec_type: 'audio', channels: 2, sample_rate: '48000', duration: '60.02', start_time: '0'}]};
test('Export: richtige Datei still, falsche Größe, Farbformat, Länge und Beschädigung als Fehler', () => {
  assert.deepEqual(pruefeDatei(STROEME), []); const mit = (v: object, a: object = {}) => pruefeDatei({streams: [{...STROEME.streams[0], ...v}, {...STROEME.streams[1], ...a}]});
  for (const f of [mit({width: 720}), mit({pix_fmt: 'yuv444p'}), mit({avg_frame_rate: '25/1'}), mit({}, {duration: '50'}), pruefeDatei(STROEME, {dekodierfehler: 'Invalid NAL'}), pruefeDatei(STROEME, {quer: true}), pruefeDatei({})]) assert.ok(f.some((b: B) => b.art === 'fehler'));
});

const zeile = (t: string, y = 0.3, x = 0.2, h = 0.03, c = 1) => ({t, x, y, b: 0.4, h, c}), folge = (n: number, f: (t: number) => ReturnType<typeof zeile>[]) => Array.from({length: n}, (_, t) => ({t, zeilen: f(t)}));
test('Zahlen im Bild: unbelegte stehen gebliebene Zahl wird gemeldet, belegte und Zähler nicht', () => {
  const p = (t: (i: number) => string, belegt: string) => pruefeTexte({bilder: folge(6, (i) => [zeile(t(i))]), belegt}).filter((b: B) => b.bereich === 'Zahlen');
  assert.match(p(() => '87 %', 'Es sind siebenundachtzig Euro und 12 %')[0].text, /87 %/); assert.deepEqual(p(() => '87 %', 'Es sind siebenundachtzig Prozent'), []); assert.deepEqual(p((i) => `${100 + i * 17} €`, ''), []);
  assert.equal(deutsch('5,199.32'), '5.199,32'); assert.equal(deutsch('10 000 EUR'), '10.000 EUR'); assert.equal(deutsch('3,5 %'), '3,5 %'); assert.equal(deutsch('am 20.11.2026'), 'am 20.11.2026');
});
test('Rand, kleine Schrift und fehlende Untertitel', () => {
  const p = (z: ReturnType<typeof zeile>[]) => bereiche(pruefeTexte({bilder: folge(4, () => z)}));
  assert.deepEqual(p([zeile('Kontostand')]), []); assert.deepEqual(p([zeile('ontostand', 0.3, 0)]), ['Bildausschnitt']); assert.deepEqual(p([zeile('Stand Oktober', 0.3, 0.2, 0.008)]), ['Lesbarkeit']);
  const worte = Array.from({length: 12}, (_, i) => ({w: `Wort${'abcdefghijkl'[i]}xy`, s: i, e: i + 0.9})), u = (f: (t: number) => ReturnType<typeof zeile>[]) => pruefeTexte({bilder: folge(12, f), worte, untertitel: true}).filter((b: B) => b.bereich === 'Untertitel').length;
  assert.equal(u((t) => [zeile(worte[t].w, 0.74)]), 0); assert.equal(u((t) => (t > 6 ? [zeile('anderer Text', 0.74)] : [zeile(worte[t].w, 0.74)])), 1);
  // dasselbe Wort oben in einem Beleg ersetzt den Untertitel nicht
  assert.equal(u((t) => [zeile(worte[t].w, t > 6 ? 0.3 : 0.74)]), 1);
});
test('Titel und Cover versprechen keine Zahl, die im Video fehlt', () => {
  assert.equal(pruefeVersprechen({titel: '500 Euro geschenkt', gesprochen: 'Du bekommst fünfzig Euro.'}).length, 1); assert.equal(pruefeVersprechen({titel: '50 Euro geschenkt', gesprochen: 'Du bekommst fünfzig Euro.'}).length, 0);
});

test('Absicht: gilt nur im angegebenen Zeitraum und nie für Rechte, Export oder Synchronisation', () => {
  const a = absichten('## Absicht\n- 12,0–12,8 s: Schwarzblende vor der Pointe\n- ohne Zeit\n\n## Freigabe\n- 1–2 s: zählt nicht'); assert.equal(a.length, 1);
  const f = (bereich: string, von?: number, bis = von) => ({art: 'fehler', bereich, text: '', von, bis}), r = mitAbsicht([f('Bild', 12.1, 12.7), f('Bild', 12.1, 14), f('Rechte'), f('Synchronisation', 12.2)], a); assert.equal(r.bewusst.length, 1); assert.equal(r.befunde.length, 3);
});

test('Rechte: fremde Musik braucht einen Nachweis, offene Stimme bleibt sichtbar', () => {
  const verzeichnis = JSON.parse(readFileSync('config/kanal-tonrechte.json', 'utf8')), p = (dateien: string[], quellen = '') => pruefeTonrechte({dateien, quellen, verzeichnis, caption: 'Stimme: KI-erzeugt.'});
  assert.deepEqual(p(verzeichnis.klaenge.map((k: {datei: string}) => k.datei)).fehler, []); assert.equal(p(['reels/x/hit.mp3']).fehler.length, 1); assert.equal(p(['reels/x/musik.wav']).hinweise.length, 1); assert.equal(p(['reels/x/voiceover.wav']).fehler.length, 0); assert.ok(p([]).offen.some((x) => /Stimme/.test(x)));
});
test('Sichtprüfung verfällt, wenn sich ein Beleg ändert, nicht bei Leerzeilen oder beim Eintragen', () => {
  const f = {hash: 'x'}, q = '### A1 · Tatsache · geprüft\n- Wert: 50 €\n\nSichtprüfung: offen'; assert.equal(filmmarke(f, q), filmmarke(f, q.replace('offen', '30.12.2026 Test'))); assert.equal(filmmarke(f, q), filmmarke(f, q.replace('\n\n', '\n\n\n'))); assert.notEqual(filmmarke(f, q), filmmarke(f, q.replace('50', '60')));
});

test('Archivsuche: nur gemeinfrei, CC0 und CC BY, und der Entwurf sperrt die Abgabe', () => {
  for (const [a, b] of [['CC BY 4.0', 'CC BY 4.0'], ['CC0', 'CC0'], ['Public domain', 'Public Domain'], ['pdm', 'Public Domain'], ['CC BY-SA 4.0', null], ['by-nc', null], ['CC BY-ND 2.0', null], ['Fair use', null], ['', null], ['by', null]]) assert.equal(lizenz(a), b, String(a)); assert.equal(lizenz('by', '2.0'), 'CC BY 2.0');
  const seite = (l: string) => ({query: {pages: {1: {title: 'File:Börse.jpg', imageinfo: [{mime: 'image/jpeg', width: 2000, height: 1000, descriptionurl: 'https://commons.wikimedia.org/wiki/File:B.jpg', extmetadata: {LicenseShortName: {value: l}, Artist: {value: '<a href="x">Erika Muster</a>'}}}]}}}}); assert.equal(ausCommons(seite('CC BY-SA 3.0')).length, 0); const [k] = ausCommons(seite('CC BY 3.0')); assert.equal(k.urheber, 'Erika Muster');
  const q = entwurf(k, 'reels/x/boerse.jpg'); assert.ok(pruefeMedien({dateien: ['public/reels/x/boerse.jpg'], code: "'reels/x/boerse.jpg'", quellen: q, texte: 'Foto: Erika Muster'}).fehler.length > 0);
});

test('Urteil: nicht geprüft und ungeklärte Rechte zählen nie als bestanden', () => {
  const r = (x: object) => ({befunde: [] as B[], ungeprueft: [] as string[], offen: [] as string[], bewusst: [], film: 'x.mp4', messung: {dauer: 30}, ...x}), f = {art: 'fehler', bereich: 'Bild', text: 'schwarz'}, w = {...f, art: 'warnung'};
  for (const [x, soll] of [[{}, 'bestanden'], [{befunde: [w]}, 'bestanden'], [{offen: ['Stimme']}, 'rechte'], [{ungeprueft: ['Schrift'], offen: ['Stimme']}, 'unvollstaendig'], [{befunde: [f], ungeprueft: ['Schrift']}, 'fehler']] as const) {
    const status = urteil(r(x)), text = abnahmeBericht({...r(x), status}); assert.equal(status, soll); assert.equal(RUECKGABE[status as keyof typeof RUECKGABE] === 0, soll === 'bestanden'); assert.equal(text.includes('✓'), soll === 'bestanden');
  }
  assert.equal(urteil({fehler: 'keine MP4'} as never), 'fehler');
});
test('Sprachstand: geändertes Skript, fehlende Zeiten und fehlende Herkunft', () => {
  const worte = [{w: 'Dein', s: 0, e: 0.3}, {w: 'Geld.', s: 0.3, e: 0.8}], p = (x: object) => pruefeSprachstand({script: '# Kopf\nDein || Geld.', worte, takes: [{abschnitt: 0, text: 0.97}], ...x});
  assert.deepEqual(p({}), {befunde: [], ungeprueft: []}); assert.equal(p({script: 'Mein Geld.'}).befunde[0].art, 'fehler'); assert.equal(p({takes: [{abschnitt: 0, text: 0.5}]}).befunde[0].art, 'fehler');
  for (const x of [{script: ''}, {worte: []}, {takes: null}]) assert.equal(p(x).ungeprueft.length, 1);
});
test('Hörprüfung: 0,80 bis 0,92 sperrt, bis ein Mensch genau diese Aufnahme gehört hat', () => {
  const script = '# Kopf\n\nDein || Geld.\n||\n\nIst weg.', worte = [{w: 'Dein', s: 0, e: 0.3, zeile: 0}, {w: 'Geld.', s: 0.3, e: 0.8, zeile: 0}, {w: 'Ist', s: 61, e: 61.4, zeile: 1}, {w: 'weg.', s: 61.4, e: 62, zeile: 1}], p = (text: number, bestaetigt = false) => pruefeSprachstand({script, worte, takes: [{abschnitt: 0, text: 1}, {abschnitt: 1, text}], bestaetigt});
  assert.deepEqual(abschnittszeiten(script, worte), [[0, 0.8], [61, 62]]);
  for (const x of [0.8, 0.87, 0.919]) { assert.equal(p(x).ungeprueft.length, 1); assert.match(p(x).ungeprueft[0], /Abschnitt 2 bei 1:01–1:02/); assert.equal(p(x, true).ungeprueft.length, 0); }
  assert.equal(p(0.92).ungeprueft.length, 0); assert.equal(p(0.79, true).befunde[0].art, 'fehler');
  const wav = Buffer.from('ton'), m = hoermarke(wav, script), q = `Sichtprüfung: offen\nHörprüfung: 30.12.2026 Name ${m}\n`;
  assert.ok(gehoert(q, m)); for (const x of ['', 'Hörprüfung: offen', 'Hörprüfung: 30.12.2026 Name']) assert.ok(!gehoert(x, m)); assert.ok(!gehoert(q, hoermarke(Buffer.from('anders'), script))); assert.ok(!gehoert(q, hoermarke(wav, 'Anderer Text')));
  assert.equal(filmmarke({hash: 'x'}, q), filmmarke({hash: 'x'}, 'Sichtprüfung: offen\n'));
});
test('Wortzeiten: richtige Aufnahme passt, fremde fällt auf', () => {
  const s = sprache(15), h: {w: string; s: number; e: number}[] = []; let an = -1; for (let i = 0; i < 1500; i++) { let m = 0; for (let j = i * 160; j < (i + 1) * 160; j++) m = Math.max(m, Math.abs(s[j])); if (m > 0.01 && an < 0) an = i; if ((m <= 0.01 || i === 1499) && an >= 0) { h.push({w: 'x', s: an / 100, e: i / 100}); an = -1; } }
  assert.deepEqual(pruefeWortzeiten(s, h, RATE).befunde, []); assert.equal(pruefeWortzeiten(sprache(15, 77), h, RATE).befunde.length, 1); assert.equal(pruefeWortzeiten(new Float32Array(15 * RATE), h, RATE).befunde.length, 1);
});
test('Stimme „geklärt“ ohne Nachweis bleibt offen, nur voiceover.wav gilt als Kanalstimme', () => {
  const v = JSON.parse(readFileSync('config/kanal-tonrechte.json', 'utf8')), p = (stimme: object, dateien: string[] = []) => pruefeTonrechte({dateien, verzeichnis: {...v, stimme: {...v.stimme, ...stimme}}});
  assert.equal(p({status: 'geklaert'}).offen.length, 1); assert.equal(p({status: 'geklaert', nachweis: 'https://example.org/bedingungen, gelesen am 01.01.2027'}).offen.length, 0); assert.equal(p({status: 'geklaert', nachweis: 'Arman hat am 01.01.2027 zugestimmt'}).offen.length, 1); assert.equal(p({}, ['reels/x/voiceover.mp3', 'reels/x/vo-fremd.wav']).fehler.length, 2);
});
test('Gesperrter Film geht dem alten fertigen vor', (t) => {
  if (spawnSync('ffmpeg', ['-version']).status !== 0) return t.skip('ffmpeg fehlt'); mkdirSync('out', {recursive: true}); const o = mkdtempSync(join('out', 'sperre-')), slug = o.split('/').pop(); mkdirSync(join(o, 'export'));
  try { for (const n of ['', SPERRE]) assert.equal(spawnSync('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'color=s=64x64:d=0.2', join(o, 'export', `${n}${slug}.mp4`)]).status, 0); assert.ok(filmAus(o).pfad?.includes(SPERRE)); } finally { rmSync(o, {recursive: true}); }
});
