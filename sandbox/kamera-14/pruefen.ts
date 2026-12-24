import '../../tests/hilfe/schrift-attrappe';
import {aufBild, leseruhe} from '../../src/v2/kamera';
import {blatt, BGB675U, CUT, SATZ} from './szenen/recht';
import {kasse} from './szenen/cumex';
import {getilgt} from './szenen/kredit';
// Rechenprobe zu den Szenen: npx tsx sandbox/kamera-14/pruefen.ts
const M: [number, number] = [960, 410], feld = {x: 20, y: 20, b: 1880, h: 810}, f = SATZ.finde('Ende des Geschäftstags')[0], u = SATZ.finde('unverzüglich')[0];
for (const [n, k] of [['unverzüglich', u], ['Ende des Geschäftstags', f]] as const) console.log(n, 'ruhig lesbar', leseruhe(blatt, M, k, feld, {von: 0, bis: CUT, hoehe: 40, min: 40, tempo: 80}));
const z = SATZ.zeilen, block = {x: z[0].x, y: z[0].y - 40, b: Math.max(...z.map((q) => q.b)), h: z[2].y - z[0].y + 60}; console.log('drei Zeilen', leseruhe(blatt, M, block, feld, {von: 0, bis: CUT, hoehe: 40, min: 40, tempo: 80}));
console.log('Marker im letzten Bild', aufBild(blatt(CUT), M, [f.x - 5, f.y]).map(Math.round), 'Kasse', [0, 1.5, 3.3, 9].map((t) => kasse(t) / 100), 'getilgt', getilgt(120).toFixed(2), 'Anteil', (getilgt(120) / 3000).toFixed(1), 'Steine', Math.floor(getilgt(120) / 500), 'Laufzeit bis 0', (() => { let m = 0; while (getilgt(m) < 300000) m++; return m / 12; })().toFixed(1), 'Original enthält Auszug', BGB675U.includes(SATZ.text.replace(/ \[…\]$/, '')));
