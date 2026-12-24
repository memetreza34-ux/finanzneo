// Plan der Vergleichsproben als JSON. Gleiche Bilder, nur der Ton ändert sich. Zeiten in Sekunden des Quellvideos.  Aufruf: npx tsx sandbox/ton-15/proben.ts
import {readFileSync} from 'node:fs';
import {einsatz, musikVerlauf, reihe, stille, tonblick, type Einsatz, type Feld, type Wort} from '../../src/v2/ton';
type Flaeche = {n: string; von: number; bis: number; v: number; ein?: number; aus?: number};
type Fassung = {name: string; was: string; original?: boolean; musik?: string; felder?: Feld[]; still?: [number, number][]; flaechen?: Flaeche[]; e?: Einsatz[]};
type Probe = {id: string; bild: string; stimme?: string; timing?: string; von: number; bis: number; f: Fassung[]};
const R21 = '2026-12-21_bis_2026-12-27/reel-01_inflation', R07 = '2026-12-07_bis_2026-12-13/reel-02_paket-weg', K14 = '/Volumes/FinanzNeo-Arbeit/renders/kamera-14/clips', H = '/Volumes/FinanzNeo-Arbeit/FinanzNeo-Claud/reels';
const RUHIG = 'public/reels/inflation/musik.wav', SPANNUNG = 'public/reels/etf-nvidia/musik.wav', WAREN = [16.93, 17.47, 18.03, 18.43, 19.1];
const P: Probe[] = [
  {id: 'warenkorb', bild: `${H}/${R21}/export/inflation.mp4`, stimme: 'public/reels/inflation/voiceover.wav', timing: `reels/${R21}/timing.json`, von: 14, bis: 27.2, f: [
    {name: 'a-original', was: 'fertiges Video, unverändert', original: true},
    {name: 'b-zurueckhaltend', was: 'Waren landen hörbar, kein Klang bei Szenenwechseln, Stille vor der Zahl', musik: RUHIG, felder: [{von: 13, bis: 24.3, unter: 0.045, frei: 0.1, aus: 0.7}], e: [...reihe('pop', WAREN, 0.13, {streuung: 0.12}), einsatz('taste', 25.0, 0.3)]},
    {name: 'c-ort', was: 'ohne Musik, dafür leiser Raum und rollender Wagen', flaechen: [{n: 'raum', von: 14, bis: 27.2, v: 0.05}, {n: 'wagen', von: 14, bis: 15.2, v: 0.12, aus: 0.7}], still: [[24.4, 25.6]], e: [...reihe('papier', WAREN, 0.14, {streuung: 0.12}), einsatz('taste', 25.0, 0.3)]}]},
  {id: 'paket', bild: `${H}/${R07}/export/paket-weg.mp4`, stimme: 'public/reels/paket-weg/voiceover.wav', timing: `reels/${R07}/timing.json`, von: 10.3, bis: 22, f: [
    {name: 'a-original', was: 'fertiges Video, unverändert', original: true},
    {name: 'b-zurueckhaltend', was: 'nur Lieferwagen und Paket, nach „weg“ Stille', musik: SPANNUNG, felder: [{von: 9, bis: 20, unter: 0.04, frei: 0.09, aus: 1}], flaechen: [{n: 'wagen', von: 14.6, bis: 16.6, v: 0.16, ein: 0.5, aus: 0.8}], e: [einsatz('stempel', 18.1, 0.3, 1.5)]},
    {name: 'c-ohne-musik', was: 'wie b, aber ohne Musik', flaechen: [{n: 'wagen', von: 14.6, bis: 16.6, v: 0.16, ein: 0.5, aus: 0.8}], e: [einsatz('stempel', 18.1, 0.3, 1.5)]}]},
  {id: 'cumex', bild: `${K14}/cumex.mp4`, von: 0, bis: 9, f: [
    {name: 'a-stumm', was: 'ohne Ton', e: []},
    {name: 'b-zurueckhaltend', was: 'Amtsraum, Papier und Schein; der Raum verstummt, wenn das Minus steht', flaechen: [{n: 'raum', von: 0, bis: 6.6, v: 0.07, aus: 0.5}], e: [einsatz('schein', 1.0, 0.16), einsatz('papier', 2.25, 0.2), einsatz('schein', 2.8, 0.16, 0.94), einsatz('papier', 3.95, 0.2, 1.05), einsatz('schein', 4.5, 0.16, 1.06), einsatz('schalter', 7.45, 0.3, 0.8)]},
    {name: 'c-ueberladen', was: 'Gegenbeispiel: Musik, whoosh bei jedem Schnitt, ding und Warnton', musik: SPANNUNG, felder: [{von: -1, bis: 9.5, frei: 0.2}], e: [...[2, 3.7, 5.4].map((s) => einsatz('whoosh', s, 0.28)), einsatz('ding', 1.4, 0.3), einsatz('ding', 3.2, 0.3), einsatz('ding', 4.9, 0.3), einsatz('minus', 5.5, 0.35), einsatz('stempel', 7.4, 0.45)]}]},
  {id: 'tresor', bild: `${K14}/einlage.mp4`, von: 0, bis: 8, f: [
    {name: 'a-stumm', was: 'ohne Ton', e: []},
    {name: 'b-orte', was: 'Tür, dann klingt jeder Raum anders; bei den roten Scheinen Stille', flaechen: [{n: 'wagen', von: 0, bis: 1.7, v: 0.1, ein: 0.1, aus: 0.9}, {n: 'raum', von: 1.1, bis: 3.8, v: 0.12, aus: 1}, {n: 'brummen', von: 3, bis: 6.4, v: 0.07, ein: 1, aus: 0.4}], e: [einsatz('tuer', 0.7, 0.4), einsatz('tresor', 5.65, 0.28)]},
    {name: 'c-mit-musik', was: 'wie b, dazu Musik bis zur Stille', musik: SPANNUNG, felder: [{von: 0, bis: 6.4, frei: 0.12, ein: 1.5, aus: 0.5}], flaechen: [{n: 'raum', von: 1.1, bis: 3.8, v: 0.12, aus: 1}], e: [einsatz('tuer', 0.7, 0.4), einsatz('tresor', 5.65, 0.28)]}]}];
const raster = 100;
console.log(JSON.stringify(P.map((p) => { const worte: Wort[] = p.timing ? JSON.parse(readFileSync(p.timing, 'utf8')).worte : [], n = Math.round((p.bis - p.von) * raster) + 1, t = (i: number) => p.von + i / raster;
  const rampe = (f: Flaeche, s: number) => (s < f.von || s > f.bis ? 0 : Math.min(1, (s - f.von) / (f.ein ?? 0.3)) * Math.min(1, (f.bis - s) / (f.aus ?? 0.3))), still = (f: Fassung, s: number) => (f.still ?? []).reduce((k, [a, b]) => k * stille(s, a, b, 0.25), 1);
  return {...p, raster, f: p.f.map((f) => ({...f, blick: tonblick((f.e ?? []).filter((e) => e.ab < p.bis), worte.filter((w) => w.s < p.bis && w.e > p.von), p.bis - p.von), musikkurve: Array.from({length: n}, (_, i) => musikVerlauf(t(i), worte, f.felder ?? []) * still(f, t(i))), flaechen: (f.flaechen ?? []).map((x) => ({...x, kurve: Array.from({length: n}, (_, i) => x.v * rampe(x, t(i)) * still(f, t(i)))}))}))}; })));
