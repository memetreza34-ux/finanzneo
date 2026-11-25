#!/usr/bin/env node
// Themen-Hintergrund für Shorts: echtes Wikimedia-Foto → blasse Strichzeichnung (docs/FINANZNEO-SHORTS-STIL.md).
//
//   node scripts/linien-hintergrund.mjs <name> "<Wikimedia-Dateiname>" [schwelleTief schwelleHoch]
//   z. B. node scripts/linien-hintergrund.mjs reichstag "West facade of the Reichstag building, Berlin.jpg"
//
// Ergebnis: public/illus/hintergrund/<name>.jpg (Original, 1600 px), <name>-linien.png (Strichzeichnung),
//           <name>.json {datei, url, urheber, lizenz, nachweis}. Bricht ab, wenn die Lizenz nicht frei ist.

import {execFileSync} from 'node:child_process';
import {mkdirSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';

const [name, datei, tief = '0.08', hoch = '0.22'] = process.argv.slice(2);
if (!name || !datei) {
  console.error('Aufruf: node scripts/linien-hintergrund.mjs <name> "<Wikimedia-Dateiname>" [schwelleTief schwelleHoch]');
  process.exit(1);
}
const ziel = join('public', 'illus', 'hintergrund');
mkdirSync(ziel, {recursive: true});
const UA = {'User-Agent': 'FinanzNeo-Render/1.0'};
const titel = datei.replace(/^File:/, '');

const api = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=extmetadata|url&titles=${encodeURIComponent('File:' + titel)}`;
const info = Object.values((await (await fetch(api, {headers: UA})).json()).query.pages)[0];
if (!info.imageinfo) {
  console.error(`Datei nicht gefunden: ${titel}`);
  process.exit(1);
}
const meta = info.imageinfo[0].extmetadata;
const lizenz = meta.LicenseShortName?.value ?? '?';
const urheber = (meta.Artist?.value ?? '?').replace(/<[^>]+>/g, '').trim();
if (!/^(CC BY|CC0|Public domain|PD)/i.test(lizenz)) {
  console.error(`Lizenz nicht frei genug: ${lizenz}`);
  process.exit(1);
}

const bild = join(ziel, `${name}.jpg`);
const res = await fetch(`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(titel)}?width=1600`, {headers: UA});
if (!res.ok) {
  console.error(`Download fehlgeschlagen: ${res.status}`);
  process.exit(1);
}
writeFileSync(bild, Buffer.from(await res.arrayBuffer()));
const linien = join(ziel, `${name}-linien.png`);
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', bild, '-vf',
  `scale=1600:-1,format=gray,edgedetect=low=${tief}:high=${hoch},negate,eq=contrast=1.4`, linien]);
const nachweis = `Bild: ${urheber}, ${lizenz} (Wikimedia Commons)`;
writeFileSync(join(ziel, `${name}.json`), JSON.stringify({datei: titel, url: info.imageinfo[0].descriptionurl, urheber, lizenz, nachweis}, null, 2));
console.log(`✓ ${linien}\n  ${nachweis}`);
