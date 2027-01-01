import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';

const REGELN = readFileSync('docs/FINANZNEO-SKRIPT-UND-STIMME.md', 'utf8');
const pruefe = (skript: string, ...mehr: string[]) => {
  const d = mkdtempSync(join(tmpdir(), 'skript-'));
  try { const p = join(d, 's.txt'); writeFileSync(p, skript); const r = spawnSync('python3', ['scripts/kanal/skript_pruefen.py', p, ...mehr], {encoding: 'utf8'}); return {code: r.status, aus: r.stdout + r.stderr}; } finally { rmSync(d, {recursive: true, force: true}); }
};
const KOPF = '# Thema: Widerrufsrecht\n# Regel: Online gekaufte Ware kannst du vierzehn Tage lang widerrufen, ab dem Tag der Ankunft.\n# Faden: Reicht es, ein Online-Geschenk zurückzuschicken? Nein, du musst dem Shop den Widerruf ausdrücklich erklären.\n';
const REST = `Beim Widerrufsrecht gilt eine klare Regel: Online gekaufte Ware kannst du vierzehn Tage lang widerrufen, ab dem Tag der Ankunft.
Lena hat ihrem Bruder einen Pulli bestellt, und am zehnten Dezember klingelt der Paketbote.

Der Pulli ist zu klein, also klebt sie das Paket wieder zu und bringt es zur Post.
Aber ein Paket ohne Erklärung zählt nach dem Gesetz nicht.

Deshalb muss jeder Onlineshop einen Knopf haben, auf dem Vertrag widerrufen steht.
Ein Klick, und Lena hat ihren Widerruf schwarz auf weiß.

Danach muss der Shop ihr das Geld zurückzahlen, sobald der Pulli wieder bei ihm ist.
Das Widerrufsrecht hilft also nur, wenn man es auch ausspricht.`;

// Die Hook-Tabelle im Regelwerk empfiehlt genau diese Sätze. Der Prüfer darf seine eigenen Vorbilder nicht sperren.
const hooks = REGELN.slice(REGELN.indexOf('**Hooks der Woche, alt und neu:**')).split('\n').filter((z) => /^\| [A-ZÄÖÜ][^|]+\|[^|]+\|[^|]+\|$/.test(z) && !z.startsWith('| Short')).map((z) => z.split('|')[3].trim()).slice(0, 7);

test('alle im Regelwerk empfohlenen Hooks sind ohne MUSS-Fehler möglich', () => {
  assert.equal(hooks.length, 7);
  for (const h of hooks) { const r = pruefe(`${KOPF}\n${h}\n\n${REST}\n`); assert.equal(r.code, 0, `${h}\n${r.aus}`); }
});

test('klare Fehler stoppen weiterhin', () => {
  const gut = `${KOPF}\n${hooks[5]}\n\n${REST}\n`;
  assert.equal(pruefe(gut).code, 0);
  assert.equal(pruefe(gut.replace(/# Regel:.*\n/, '')).code, 1, 'Kernaussage fehlt');
  assert.equal(pruefe(gut.replace(/# Faden:.*\n/, '')).code, 1, 'Faden fehlt');
  assert.equal(pruefe(gut.replace(/# Thema:.*\n/, '')).code, 1, 'Thema fehlt');
  assert.equal(pruefe(`${gut}\nWusstest du das schon?`).code, 1, 'Floskel');
  assert.equal(pruefe(`${KOPF}\n${hooks[5]}\n`).code, 1, 'zu kurz');
});

test('Kernaussage muss im Kopf stehen, aber nicht wortgleich gesprochen werden', () => {
  const frei = `${KOPF.replace('# Regel:', '# Kernaussage:')}\n${hooks[5]}\n\n${REST.replace('gilt eine klare Regel: Online gekaufte Ware kannst du vierzehn Tage lang widerrufen, ab dem Tag der Ankunft.', 'hast du ab der Lieferung zwei Wochen, um es dir anders zu überlegen.')}\n`;
  const r = pruefe(frei);
  assert.equal(r.code, 0, r.aus);
  assert.match(r.aus, /⚠ „ab dem Tag der Ankunft“/, 'anders gesagte Bedingung bleibt als Hinweis zum Nachsehen sichtbar');
  assert.doesNotMatch(r.aus, /Zahl nicht gesprochen/, 'zwei Wochen sind vierzehn Tage');
});

test('Dramaturgie wird nicht vorgeschrieben: keine Frage, kein Spiegelschluss, kein Wendewort nötig', () => {
  const r = pruefe(`${KOPF}\n${hooks[5]}\n\n${REST}\n`);
  assert.doesNotMatch(r.aus, /mindestens eine Frage|Schluss greift|mindestens 3 Wendungen|Zahl oder eine Frage/);
});

test('Fachwort ist ein Hinweis, keine Sperre', () => {
  const r = pruefe(`${KOPF}\n${hooks[5]}\n\n${REST}\nDie Rendite, also was übrig bleibt, ändert sich dadurch nicht.\n`);
  assert.equal(r.code, 0, r.aus);
  assert.match(r.aus, /⚠ Fachwort sofort.*rendite/);
});

test('Wochenvergleich zeigt ähnliche Einstiege, ohne sie abzulehnen', () => {
  const d = mkdtempSync(join(tmpdir(), 'woche-'));
  try {
    const texte = ['Du stehst am Automaten. Er will Geld.', 'Du öffnest einen Brief. Er ist alt.', 'Du gibst eine Flasche ab. Sie bringt acht Cent.', 'Dein Paket fehlt. Der Bote sagt nein.'];
    const pfade = texte.map((t, i) => { const p = join(d, `${i}.txt`); writeFileSync(p, `# Kernaussage: Beispiel ${i}\n\n${t}\nDanach geht es ganz anders weiter ${i}.\n`); return p; });
    const r = spawnSync('python3', ['scripts/kanal/skript_woche.py', ...pfade], {encoding: 'utf8'});
    assert.match(r.stdout, /EINSTIEGE \(nur Hinweise/);
    assert.match(r.stdout, /gleicher Blick: 4 von 4/);
    assert.equal(r.status, 0, r.stdout + r.stderr);
  } finally { rmSync(d, {recursive: true, force: true}); }
});

const mitKern = (kern: string, text: string) => pruefe(`${KOPF.replace(/# Regel:.*/, `# Kernaussage: ${kern}`)}\n${hooks[5]}\n\n${text}\n`).aus;

test('verlorene Voraussetzung wird sichtbar, umformulierte bleibt in Ordnung', () => {
  const kern = 'Der Pauschbetrag von 1.230 € gilt automatisch, die Homeoffice-Pauschale wirkt erst, wenn alle Werbungskosten darüber liegen';
  const gut = mitKern(kern, `${REST}\nZwölfhundertdreißig Euro Pauschbetrag zieht das Finanzamt sowieso ab.\nDie Homeoffice-Pauschale hilft nur, falls deine Werbungskosten zusammen höher sind.`);
  assert.doesNotMatch(gut, /nicht wiedergefunden/, gut);
  const ohneBedingung = mitKern(kern, `${REST}\nZwölfhundertdreißig Euro Pauschbetrag zieht das Finanzamt sowieso ab.\nDie Homeoffice-Pauschale bringt dir also Geld. Hol sie dir.`);
  assert.match(ohneBedingung, /⚠ „die Homeoffice-Pauschale wirkt erst, wenn/);
  const ohneZahl = mitKern(kern, `${REST}\nDie Homeoffice-Pauschale hilft nur, falls deine Werbungskosten höher sind.`);
  assert.match(ohneZahl, /Zahl nicht gesprochen: 1230/);
});

test('fehlende Obergrenze wird sichtbar und stoppt nicht', () => {
  const kern = 'Bar bezahlen darfst du beim Händler höchstens zehntausend Euro';
  const r = mitKern(kern, `${REST}\nBeim Händler darfst du zehntausend Euro bar bezahlen.`);
  assert.match(r, /⚠ „Bar bezahlen.*Obergrenze fehlt/);
  assert.match(r, /kein MUSS offen/);
  assert.doesNotMatch(mitKern(kern, `${REST}\nBeim Händler darfst du bis zu zehntausend Euro bar bezahlen.`), /Obergrenze fehlt/);
});

test('lange Sätze sind immer nur ein Hinweis, über 30 Wörter ein deutlicherer', () => {
  const satz = (n: number) => `${KOPF}\n${hooks[5]}\n\n${REST}\n${Array.from({length: n}, (_, i) => `wort${String.fromCharCode(97 + (i % 26))}`).join(' ')}.\n`;
  const r = pruefe(satz(25));
  assert.equal(r.code, 0, r.aus);
  assert.match(r.aus, /⚠ Sätze ab 23 Wörtern/);
  assert.doesNotMatch(pruefe(satz(30)).aus, /über 30 meist teilen/);
  const lang = pruefe(satz(31));
  assert.equal(lang.code, 0, lang.aus);
  assert.match(lang.aus, /⚠ Sätze ab 23 Wörtern laut lesen, über 30 meist teilen/);
});

test('Zahlen: Rechnung mit neun ist ein Hinweis, dreizehn ein deutlicherer, kleine Zählwörter belasten nicht', () => {
  const mit = (z: string[]) => pruefe(`${KOPF}\n${hooks[5]}\n\n${REST.replaceAll('vierzehn', 'einige').replace('zehnten', 'letzten')}\n${z.map((x) => `Das kostet ${x} Euro.`).join(' ')}\n`);
  const neun = ['elf', 'zwölf', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig'];
  assert.equal(mit(neun).code, 0);
  assert.match(mit(neun).aus, /⚠ mehr als 8 Zahlen/);
  const viele = mit([...neun, 'neunzig', 'hundert', 'zweihundert', 'dreihundert']);
  assert.equal(viele.code, 0, viele.aus);
  assert.match(viele.aus, /⚠ mehr als 8 Zahlen.*über 12/);
  const klein = pruefe(`${KOPF}\n${hooks[5]}\n\n${REST}\nIm Regal liegen zwei Packungen und drei Beutel.\n`).aus;
  assert.doesNotMatch(klein, /Zahlen \(\d+:[^)]*\b(zwei|drei)\b/);
});

test('Langvideo hat keine Short-Länge, braucht aber denselben Kopf', () => {
  const lang = `${KOPF}\n${hooks[5]}\n\n${REST}\n\n${`${REST}\n\n`.repeat(3)}`;
  // Seit Phase 21B entscheidet das Thema über die Länge: Hinweis ab 240 Wörtern, Stopp erst über 180 s
  const mittel = pruefe(lang); assert.equal(mittel.code, 0, mittel.aus); assert.match(mittel.aus, /⚠ übliche Länge/);
  assert.equal(pruefe(`${lang}${`${REST}\n\n`.repeat(6)}`).code, 1, 'als Short zu lang');
  const r = pruefe(lang, '--lang');
  assert.equal(r.code, 0, r.aus);
  assert.match(r.aus, /Langvideo.*bei 160/);
  assert.equal(pruefe(lang.replace(/# Regel:.*\n/, ''), '--lang').code, 1);
});

test('altes Format wird benannt und Übergänge mit „Aber“ werden nicht mehr belohnt', () => {
  assert.match(pruefe(`${KOPF}\n${hooks[5]}\n\n${REST}\n`).aus, /Kopf im alten Format/);
  assert.match(pruefe(`${hooks[5]}\n${REST}`).aus, /ohne Kopf/);
  const aber = pruefe(`${KOPF}\n${hooks[5]}\n\n${REST}\n${'Aber das Widerrufsrecht bleibt bestehen. '.repeat(8)}\n`).aus;
  assert.match(aber, /⚠ Übergänge aus dem Inhalt/);
});

test('gesprochene Beträge werden als Zahl erkannt', () => {
  const kern = 'Hundert Euro kosten im Pfandhaus höchstens 10,50 € in drei Monaten, der Zins liegt bei 2,6 %';
  const r = mitKern(kern, `${REST}\nIm Pfandhaus kosten hundert Euro in drei Monaten bis zu zehn Euro fünfzig. Der Zins liegt bei zwei Komma sechs Prozent.`);
  assert.doesNotMatch(r, /Zahl nicht gesprochen|Obergrenze fehlt/, r);
  assert.match(mitKern(kern, `${REST}\nIm Pfandhaus kosten hundert Euro in drei Monaten bis zu elf Euro fünfzig.`), /Zahl nicht gesprochen: 10.5/);
});

test('bekannte Grenze: vertauschter Ort bleibt grün, der Handvergleich wird verlangt', () => {
  const r = mitKern('Du bekommst höchstens fünfzig Euro, wenn du in Berlin wohnst', `${REST}\nDu bekommst höchstens fünfzig Euro, wenn du in Hamburg wohnst.`);
  assert.doesNotMatch(r, /nicht wiedergefunden/, 'wird das je erkannt, Doku und Test anpassen');
  assert.match(r, /Immer von Hand vergleichen: Ort, Person/);
});

test('Wochenvergleich findet über mehrere Wochen neue Formeln selbst und stoppt nie', () => {
  const d = mkdtempSync(join(tmpdir(), 'wochen-'));
  try {
    const lege = (woche: string, nr: number, text: string, handlung = '') => {
      const o = join(d, woche, `reel-0${nr}_t${nr}`, '_stimme/1-script'); mkdirSync(o, {recursive: true});
      writeFileSync(join(o, 'script.txt'), `# Kernaussage: Beispiel\n${handlung ? `# Handlung: ${handlung}\n` : ''}\n${text}\nFolge finanzneo für mehr.\n`);
    };
    const formel = 'Und genau hier wird es spannend.';
    lege('2026-01-05_bis_2026-01-11', 1, `Ein Haus steht leer. ${formel}`);
    lege('2026-01-12_bis_2026-01-18', 1, `Eine Karte ist weg. ${formel}`, 'Eine Karte wandert durch drei Hände');
    lege('2026-01-19_bis_2026-01-25', 1, `Drei Bäume wachsen. ${formel}`);
    lege('2026-01-19_bis_2026-01-25', 2, 'Der Laden macht zu. Danach bleibt es still.');
    const lauf = (...a: string[]) => spawnSync('python3', ['scripts/kanal/skript_woche.py', join(d, '2026-01-19_bis_2026-01-25'), ...a], {encoding: 'utf8'});
    const r = lauf();
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /3× „und genau hier wird es spannend“/);
    assert.match(r.stdout, /Eine Karte wandert durch drei Hände/);
    assert.match(r.stdout, /· „Folge finanzneo für mehr.“: 2 von 2, davor 2 von 2 {2}\(gewollt/);
    assert.doesNotMatch(r.stdout, /× „folge finanzneo/);
    const erster = spawnSync('python3', ['scripts/kanal/skript_woche.py', join(d, '2026-01-12_bis_2026-01-18')], {encoding: 'utf8'});
    assert.match(erster.stdout, /1 von 1, davor 1 von 1/, 'schon der erste Short einer Woche wird mit den Wochen davor verglichen');
    assert.doesNotMatch(lauf('--wochen', '1').stdout, /× „und genau hier/);
  } finally { rmSync(d, {recursive: true, force: true}); }
});

test('Bildvergleich zählt Bildmittel über mehrere Wochen, auch in frei gebauten Videos', () => {
  const d = mkdtempSync(join(tmpdir(), 'welt-'));
  try {
    const lege = (woche: string, nr: number, code: string) => { const o = join(d, woche, `reel-0${nr}_t${nr}`); mkdirSync(o, {recursive: true}); writeFileSync(join(o, 'Short.tsx'), code); };
    ['2026-01-05_bis_2026-01-11', '2026-01-12_bis_2026-01-18'].forEach((w) => [1, 2].forEach((n) => lege(w, n, `<Querschnitt a={1} /><Sofa x={1} />${n === 1 ? '<Welt ort="park" zeit="tag" />' : ''}`)));
    const r = spawnSync('python3', ['scripts/kanal/welt_woche.py', join(d, '2026-01-12_bis_2026-01-18')], {encoding: 'utf8'});
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /⚠ Querschnitt: 4/);
    assert.match(r.stdout, /Sofa 4×/);
    assert.match(r.stdout, /Ort frei/);
    assert.match(r.stdout, /fertiger Ort schon in den Wochen davor: park/);
  } finally { rmSync(d, {recursive: true, force: true}); }
});

test('Wochenvergleich überspringt leere Entwürfe und vergleicht den Rest', () => {
  const d = mkdtempSync(join(tmpdir(), 'leer-'));
  try {
    const datei = (n: string, t: string) => { const p = join(d, `${n}.txt`); writeFileSync(p, `# Titel\n# Kernaussage: Beispiel\n${t}`); return p; };
    const leer = datei('entwurf', ''), a = datei('a', '\nDas Haus steht leer. Niemand zahlt.\n'), b = datei('b', '\nEine Karte ist weg. Das kostet.\n');
    const lauf = (...p: string[]) => spawnSync('python3', ['scripts/kanal/skript_woche.py', ...p], {encoding: 'utf8'});
    const r = lauf(leer, a, b);
    assert.equal(r.status, 0, r.stderr); assert.match(r.stdout, /Übersprungen, noch ohne gesprochenen Text: entwurf/); assert.match(r.stdout, /Wochen-Check: 2 Skripte/);
    for (const p of [[leer], [leer, a], [a]]) { const w = lauf(...p); assert.equal(w.status, 0, w.stderr); assert.match(w.stdout, /zu wenige fertige Skripte/); }
    assert.notEqual(lauf(join(d, 'gibt-es-nicht.txt'), a).status, 0, 'echte Eingabefehler bleiben sichtbar');
  } finally { rmSync(d, {recursive: true, force: true}); }
});

test('Phase 21A: natürliche Sprache wird nicht mehr bestraft, stumme Fragen fallen auf', () => {
  const k = (thema: string, faden: string) => `# Thema: ${thema}\n# Faden: ${faden}\n# Kernaussage: Ein Konto im Minus kostet im Schnitt elf Prozent Zinsen im Jahr.\n\n`;
  const rest = 'In dem Moment leiht dir die Bank aber Geld, und dafür nimmt sie Zinsen. Im Schnitt sind das elf Prozent im Jahr. Sagen wir, dir fehlen tausend Euro auf dem Konto. Dann kostet dich dein Minus jeden Tag ungefähr dreißig Cent. '.repeat(3);
  const faden = 'Was kostet ein Konto im Minus eigentlich? Im Schnitt elf Prozent Zinsen im Jahr.';
  const gut = pruefe(`${k('Dispozins / Minus', faden)}Was kostet es dich eigentlich, wenn dein Konto im Minus ist? ${rest}`).aus;
  assert.match(gut, /✓ Thema genannt/, 'Alltagswort zählt als Thema');
  assert.doesNotMatch(gut, /⚠.*(eigentlich|Frage aus dem Faden)/);
  const stumm = pruefe(`${k('Dispozins', faden)}Karl geht abends noch schnell zum Automaten. ${rest} Jetzt kommt der Haken: Das läuft weiter.`).aus;
  assert.match(stumm, /✗ Thema genannt/); assert.match(stumm, /⚠ Frage aus dem Faden/); assert.match(stumm, /⚠ kein Satz, der nur den nächsten ankündigt \(jetzt kommt der haken\)/);
});

test('Phase 21B: gleiche Denkform fällt auf, auch wenn kein Satz gleich ist', () => {
  const d = mkdtempSync(join(tmpdir(), 'form-'));
  try {
    const datei = (n: string, t: string) => { const p = join(d, `${n}.txt`); writeFileSync(p, `# Thema: ${n}\n# Kernaussage: Beispiel ${n}\n\n${t}\n`); return p; };
    const gleich = [
      datei('a', 'Dein Sparbuch gilt als sicher. Trotzdem wird das Geld darauf weniger wert. Die Preise steigen schneller. Sicher ist also nur die Zahl.'),
      datei('b', 'Die Miete steht im Vertrag. Der Vermieter will aber mehr. Dafür braucht er einen Grund. Du kannst also nachfragen.'),
      datei('c', 'Ein Handy kostet null Euro. Dabei zahlst du zwei Jahre lang. Der Preis steckt im Tarif. Rechne also beides zusammen.'),
      datei('d', 'Gold bringt keine Zinsen. Viele kaufen es dennoch. Sie hoffen auf einen höheren Preis. Es bleibt also eine Wette.')];
    const lauf = (p: string[]) => spawnSync('python3', ['scripts/kanal/skript_woche.py', ...p], {encoding: 'utf8'});
    const r = lauf(gleich);
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /⚠ Widerspruch am Anfang.*: 4 von 4/); assert.match(r.stdout, /⚠ Fazit mit „also“ am Schluss: 4 von 4/);
    const bunt = lauf([...gleich.slice(0, 2), datei('e', 'Im Jahr 1902 kam eine neue Steuer. Sie sollte Schiffe bezahlen. Heute zahlst du sie noch.'), datei('f', 'Wie viel kostet ein Umzug? Rechne mit zwei Mieten. Danach wird es ruhiger.')]);
    assert.doesNotMatch(bunt.stdout, /⚠ (Widerspruch|Fazit)/, 'zwei von vier sind keine Masche');
  } finally { rmSync(d, {recursive: true, force: true}); }
});

test('Phase 21C: Datum vor der Sache und später Fund werden gezeigt, stoppen aber nie', () => {
  const k = KOPF.replace('# Faden', '# Fund: Ein Paket ohne Erklärung zählt nach dem Gesetz nicht.\n# Faden'), spaet = pruefe(k + 'Im Oktober zweitausendacht galt beim Widerrufsrecht noch eine andere Frist.\n' + REST);
  assert.equal(spaet.code, 0, spaet.aus); assert.match(spaet.aus, /⚠ erster Satz beginnt mit der Sache/); assert.match(spaet.aus, /⚠ Der Fund .* ist nach Satz 5 heraus, etwa Sekunde \d+/);
  const frueh = pruefe(k + 'Ein Paket ohne Erklärung zählt nach dem Gesetz nicht, auch beim Widerrufsrecht.\n' + REST); assert.match(frueh.aus, /✓ Der Fund/); assert.match(frueh.aus, /✓ erster Satz beginnt/);
  assert.match(pruefe(KOPF + 'Ab Juli bekommst du beim Widerrufsrecht einen Knopf.\n' + REST).aus, /✓ erster Satz beginnt/); // dort ist das Datum die Nachricht
  assert.doesNotMatch(pruefe(KOPF + REST).aus, /Der Fund/);
});
