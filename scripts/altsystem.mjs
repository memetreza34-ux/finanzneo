#!/usr/bin/env node
// Tor vor den abgelösten Gerüsten: Sie funktionieren weiter, starten aber nur mit bewusstem --altsystem.
// Grund: reel:create und youtube:create legen Looks und Regeln an, die für neue Videos nicht mehr gelten.
import {spawnSync} from 'node:child_process';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const ZIEL = {
  reel: {skript: 'create-finanzneo-reel.mjs', neu: 'Short: node scripts/kanal/short.mjs neu "Titel" --slug mein-thema   (docs/SHORTS-ANLEITUNG.md)'},
  youtube: {skript: 'scaffold-finanzneo-youtube.mjs', neu: 'Langvideo: Ablauf in docs/LANGVIDEO-STIL.md'},
};
const [art, ...args] = process.argv.slice(2);
const ziel = ZIEL[art];
if (!ziel) { console.error('Aufruf: altsystem.mjs reel|youtube --altsystem …'); process.exit(1); }
if (!args.includes('--altsystem')) {
  console.error(`✗ Dieses Gerüst gehört zum abgelösten System und gilt nicht für neue Videos.\n  Neu bauen → ${ziel.neu}\n  Nur auf ausdrücklichen Auftrag von Arman: denselben Befehl mit --altsystem wiederholen.`);
  process.exit(1);
}
const r = spawnSync(process.execPath, [join(dirname(fileURLToPath(import.meta.url)), ziel.skript), ...args.filter((a) => a !== '--altsystem')], {stdio: 'inherit'});
process.exit(r.status ?? 1);
