import React from 'react';
import {Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import Z from './timing.json';
import {lauf, Timing, zeiten} from '../../../src/shorts/kern';
import {Feld, musikVerlauf} from '../../../src/v2/ton';
import {GELD} from './szenen';

// TON. Wartehallen-Musik wie im Duty-free. Sie bricht ab, sobald sich die Tür für niemanden öffnet, und kommt mit den Flugzeugen zurück.
// STIMME: Musik läuft leise unter der Sprache. false = Fassung ohne Stimme.
export const STIMME = true;
const {t, ende} = zeiten(Z as Timing), M = STIMME ? {unter: 0.05, frei: 0.14} : {unter: 0.38, frei: 0.46}, V = STIMME ? 0.5 : 1;
const laeden = t(1, 'läden'), park = t(1, 'parkhäuser'), buero = t(1, 'büros'), hebt = t(2, 'hebt'), buch = t(3), zahl = t(3, 'neunhundert'), ohne = t(4, 'läden'), fehlt = t(4, 'fehlt'), drei = t(6, 'drei'), koepfe = t(6, 'köpfe'), also = t(7), flieg = t(7, 'flugzeuge'), schranke = t(8, 'parkhaus') + 0.35, still = t(8, 'es') - 0.35, neun = t(9), gut = t(9, 'gut'), aber = t(9, 'aber') - 0.05, weg = t(9, 'wegwollen');
const FELDER: Feld[] = [{von: 1.5, bis: still, ein: 0.5, aus: 0.05, ...M}, {von: neun - 0.3, bis: 999, ein: 0.3, ...M}];
type K = [name: string, ab: number, v: number, rate?: number];
const KLAENGE: K[] = [
  ['gong', 0.15, 0.55], ...[0, 0.22, 0.44].map((x, i): K => ['steck' + (i + 1), t(0, 'alles') + 0.18 + x, 0.5, 1.45]), ['zieh', laeden - 0.2, 0.85], ['zieh', park - 0.2, 0.85, 0.9], ['auto', park + 0.92, 0.6], ['zieh', buero - 0.2, 0.85, 1.12], ['start', hebt - 3.3, 0.6],
  ['seite', buch - 0.5, 0.7], ['koffer', t(3, 'betreiber') - 0.35, 0.3, 0.7], ['kloetze', zahl - 1.6, 0.5], ['zettel', t(3, 'zinsen') - 0.15, 0.6], ['zettel', t(3, 'steuern') - 0.15, 0.6, 0.93], ['steck1', ohne + 0.42, 0.45, 1.3], ['steck2', ohne + 0.87, 0.45, 1.3], ['steck3', ohne + 1.37, 0.45, 1.3], ['heben', fehlt - 0.3, 0.7],
  ...GELD.map(([a, , ab]): K => [`m${a}`, drei - 0.1 + ab, 0.5]), ['menge', koepfe - 1.7, 0.7],
  ['steck1', also + 0.73, 0.9], ['steck2', also + 1.18, 0.9], ['steck3', also + 1.63, 0.9], ['zieh', flieg - 0.8, 0.5, 1.25], ['zieh', flieg - 0.35, 0.45, 1.35], ['schranke', schranke - 0.05, 0.55],
  ['tuerauf', still, 0.7], ['tuerzu', still + 1.75, 0.6], ['steck1', gut - 1.12, 0.35, 1.5], ['steck2', gut - 0.72, 0.35, 1.5], ['menge', neun, 0.25, 1.1],
  ['koffer', aber - 0.05, 0.6], ['brems', aber + 0.92, 0.5], ['koffer', aber + 1.2, 0.4, 1.5], ['tuerauf', aber + 1.75, 0.45], ['koffer', aber + 2.0, 0.35, 1.2], ['klingel', aber + 3.15, 0.5], ['start', weg - 2.2, 0.3],
];
/** letzte Sekunde ausblenden */
const aus = (s: number) => lauf(s, ende + 0.7, ende + 1.6, 1, 0);
export const Ton: React.FC = () => {
  const {fps} = useVideoConfig(), a = (n: string) => staticFile(`reels/flughafen/${n}.wav`), summ = (s: number) => lauf(s, t(8, 'laden') - 0.5, t(8, 'laden'), 0, 0.05) + lauf(s, still, still + 0.2, 0, 0.12) - lauf(s, neun - 0.35, neun - 0.2, 0, 0.17);
  return <>
    {STIMME && <Audio src={a('voiceover')} />}
    <Audio src={a('musik')} volume={(f) => musikVerlauf(f / fps, STIMME ? Z.worte : [], FELDER) * aus(f / fps)} />
    <Audio src={a('summen')} loop volume={(f) => Math.max(0, summ(f / fps)) * V} />
    {KLAENGE.map(([n, ab, v, rate = 1], i) => <Sequence key={i} from={Math.max(0, Math.round(ab * fps))} layout="none"><Audio src={a(n)} volume={(f) => v * V * aus(Math.max(0, ab) + f / fps)} playbackRate={rate} /></Sequence>)}
  </>;
};
