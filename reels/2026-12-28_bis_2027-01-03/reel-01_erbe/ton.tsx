import React from 'react';
import {Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import Z from './timing.json';
import {Feld, musikVerlauf, stille} from '../../../src/v2/ton';
import {lauf, Timing, zeiten} from '../../../src/shorts/kern';
import {NOTEN} from './szenen';

// TON. Jeder Klang gehört zu etwas Sichtbarem. Zwei bewusste Löcher: nach der Tapete („nicht gelebt“) und der ganze dunkle Flur.
// STIMME: Musik läuft leise unter der Sprache. false = Fassung ohne Stimme.
export const STIMME = true;
const {t} = zeiten(Z as Timing), M = STIMME ? {unter: 0.05, frei: 0.14} : {unter: 0.4, frei: 0.5}, V = STIMME ? 0.5 : 1;
const dunkel = t(6), findet = t(7), landF = t(7, 'bundesland') - 0.45, knall = t(3, 'schlägt') + 0.3, gelebt = t(4, 'gelebt'), also = t(4, 'also'), kE = t(5) + 0.62, kB = t(5, 'karls') + 1.12, kN = t(5, 'dessen') + 0.8, t0 = t(9, 'nein') + 0.55, t1 = t(10) - 0.15, riss = t(10) + 0.55, nein = t(7, 'nein'), auto = t(2), sechs = t(3, 'sechs');
const FELDER: Feld[] = [{von: 1.0, bis: dunkel - 0.05, ein: 1.2, aus: 0.12, ...M}, {von: landF + 0.5, bis: 999, ein: 0.5, ...M}];
type K = [name: string, ab: number, v: number, rate?: number];
const KLAENGE: K[] = [
  ['blub1', 0.45, 0.5], ['blub2', 1.15, 0.4], ['tapete', t(1, 'mehr') - 0.05, 0.5, 0.95],
  ['rollen', auto - 0.1, 0.55], ['klappe', auto + 1.92, 0.6], ['kette', auto + 2.2, 0.45], ['blub2', auto + 2.6, 0.35],
  ...[1, 2, 3].map((i): K => ['blatt', sechs + 1.05 + ((knall - 0.35 - sechs - 1.05) * i) / 3.99 - 0.05, 0.45, 1 + i * 0.05]),
  ['tuer1', knall, 0.95], ['zettel', knall + 0.1, 0.6], ['tapete', gelebt - 1.55, 0.6], ['blub3', gelebt + 0.95, 0.4],
  ['rollen', also - 0.1, 0.5, 1.05], ['tuer2', kE, 0.85], ['zettel', kE + 0.1, 0.5], ['tapete-kurz', kE + 0.34, 0.5], ['rollen', kE + 0.55, 0.4, 1.5], ['tuer3', kB, 0.95], ['zettel', kB + 0.1, 0.5, 0.94], ['tapete-kurz', kB + 0.34, 0.5, 0.94], ['rollen', kB + 0.3, 0.4, 1.5], ['tuer4', kN, 0.85], ['zettel', kN + 0.1, 0.5, 1.06], ['tapete-kurz', kN + 0.34, 0.5, 1.08],
  ['schalter', dunkel - 0.05, 0.8], ['schalter', dunkel + 0.53, 0.35, 1.4], ...[1.2, 2.0, 2.8, 3.6, 4.4].map((x, i): K => ['schritt', dunkel + x, 0.4 - i * 0.04, 1 + (i % 2) * 0.06]),
  ['roehre', landF, 0.6], ['rollen', landF + 0.7, 0.35, 0.8], ['striche', t(7, 'und') + 0.1, 0.4], ['rollen', nein - 1.6, 0.4, 0.85], ['klappe', nein + 0.02, 0.7], ['blub3', nein + 0.45, 0.4],
  ['halle', t(8) + 0.5, 0.5], ['rollen', t(9) + 0.2, 0.2, 1.3], ['tresor', t(9, 'nein') - 0.22, 0.95], ['zettel', t0 - 0.3, 0.55, 0.9],
  ...new Array(NOTEN).fill(0).map((_, i): K => [`schein${(i % 3) + 1}`, t0 + (i * (t1 - t0)) / NOTEN + 0.18, 0.5, 1 + i * 0.012]),
  ['riss', riss, 0.75], ['klappe', riss + 1.1, 0.3, 0.8], ['blub1', t(11) + 0.75, 0.5], ['zettel', t(11, 'gehört') + 0.4, 0.7], ['blub3', t(11, 'gehört') + 1.15, 0.45],
];
/** Aquarium: nah laut, im Flur leise, in der Stille allein */
const wasser = (s: number) => 0.025 + lauf(s, 1.2, 4, 0.18, 0) + lauf(s, gelebt + 0.3, gelebt + 0.6, 0, 0.05) - lauf(s, also, also + 0.4, 0, 0.05) + lauf(s, dunkel, dunkel + 0.3, 0, 0.05) - lauf(s, findet, landF + 0.5, 0, 0.05) - lauf(s, t(8) + 0.8, t(8) + 1.6, 0, 0.025) + lauf(s, t(11) - 0.2, t(11) + 0.2, 0, 0.18);

export const Ton: React.FC = () => {
  const {fps} = useVideoConfig(), a = (n: string) => staticFile(`reels/erbe/${n}.wav`);
  return <>
    {STIMME && <Audio src={a('voiceover')} />}
    <Audio src={a('musik')} volume={(f) => musikVerlauf(f / fps, STIMME ? Z.worte : [], FELDER) * stille(f / fps, gelebt + 0.05, also - 0.25)} />
    <Audio src={a('aquarium')} loop volume={(f) => Math.max(0, wasser(f / fps)) * V} />
    {KLAENGE.map(([n, ab, v, rate = 1], i) => <Sequence key={i} from={Math.max(0, Math.round(ab * fps))} layout="none"><Audio src={a(n)} volume={v * V} playbackRate={rate} /></Sequence>)}
  </>;
};
