import React from 'react';
import {Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import {c, Wort} from '../../src/shorts/kern';
import {Feld, musikVerlauf} from '../../src/v2/ton';
import {VERKAUF1, VERKAUF2, welle} from './szenen';
import type {Plan} from './szenen';

const a = (n: string) => staticFile(`youtube/sap-37-milliarden/${n}.wav`);
type Klang = [name: string, ab: number, v: number, rate?: number];
/** Betten: Raumklang je Ort mit weichem Ein und Aus */
type Bett = [name: string, von: number, bis: number, v: number];
const zehn = Array.from({length: 10}, (_, i) => i);
export const Ton: React.FC<{T: Plan; worte: Wort[]; stimme?: boolean}> = ({T, worte, stimme = true}) => {
  const {fps} = useVideoConfig(), g1 = T.klaut + 0.15, g2 = T.danach + 0.1;
  const betten: Bett[] = [['bahn', 0, T.sap - 0.1, 0.5], ['nacht', T.sap, T.bei - 0.2, 0.3], ['halle', T.dann - 0.3, T.stell - 0.1, 0.32], ['hof', T.stell - 0.3, T.trotzdem + 0.1, 0.3], ['kueche', T.anderen - 0.1, T.ende + 2.2, 0.42]];
  const klaenge: Klang[] = [
    ['stoff', g1 - 0.45, 0.4], ['schein', g1 - 0.05, 0.5], ['tasche', g2 - 0.02, 0.5], ['zaehlwerk', T.sap + 0.35, 0.34], ['lichter', T.rund - 0.1, 0.34], ['laub', T.und + 0.3, 0.35], ['laub', T.wo + 0.5, 0.25, 0.9],
    ['blatt', T.bei - 0.25, 0.45], ['stempel', T.cent - 0.02, 0.42], ['marker', T.gewinn - 1.25, 0.34], ['tasse', T.konto - 0.5, 0.2],
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i): Klang => ['zaehlen', T.dann + i / 2.6, 0.22, 0.92 + (i % 3) * 0.08]).filter((x) => x[1] < T.stell - 0.4),
    ['schein', T.geld - 0.1, 0.36], ['schluessel', T.einzieht - 0.1, 0.4], ['blatt', T.dabei + 0.1, 0.25],
    ['aufklappen', T.nehmen - 0.1, 0.45], ['verkauft', T.hundert + 0.55, 0.26], ...zehn.map((i): Klang => [`schild${i}`, i === VERKAUF1 ? T.hundert - 0.1 : T.also + 0.05 + welle(i, VERKAUF1) * 1.6, 0.2]),
    ['kreide', T.million - 0.9, 0.34], ['tagwechsel', T.naechsten - 0.7, 0.3], ['verkauft', T.neunzig + 0.45, 0.22, 0.89], ...zehn.map((i): Klang => [`schild${i}`, (i === VERKAUF2 ? T.neunzig - 0.15 : T.jetzt + welle(i, VERKAUF2) * 1.7) + 0.08, 0.34, 0.9]), ['runter', T.weniger - 0.95, 0.36],
    ['schein', T.zehntausend - 0.1, 0.36], ['schluerfen', T.nudeln + 0.4, 0.3],
  ];
  const felder: Feld[] = [{von: T.sap - 0.05, bis: T.niemand - 0.12, unter: 0.1, frei: 0.2, ein: 0.5, aus: 0.18}, {von: T.stell - 0.2, bis: T.trotzdem + 0.3, unter: 0.085, frei: 0.19, ein: 0.3, aus: 0.7}, {von: T.nehmen - 0.1, bis: T.mensch + 0.5, unter: 0.085, frei: 0.19, ein: 0.15, aus: 0.9}, {von: T.ende + 0.1, bis: T.ende + 2.4, unter: 0.2, frei: 0.26, ein: 0.1, aus: 0.5}];
  const ruhe = (s: number) => 1 - 0.8 * c((s - T.niemand + 0.5) / 0.2) * (1 - c((s - T.wo - 1.4) / 0.6)), aus = (s: number) => 1 - c((s - T.ende - 1.5) / 0.7);
  return <>
    {stimme && <Audio src={a('voiceover')} />}
    <Audio src={a('musik')} volume={(f) => musikVerlauf(f / fps, worte, felder) * aus(f / fps)} />
    {betten.map(([n, von, bis, v], i) => <Sequence key={`b${i}`} from={Math.max(0, Math.round(von * fps))} durationInFrames={Math.max(1, Math.round((bis + 0.25 - Math.max(0, von)) * fps))} layout="none"><Audio loop src={a(n)} volume={(f) => { const s = Math.max(0, von) + f / fps; return v * 0.5 * c((s - von) / 0.3 + (von <= 0 ? 1 : 0)) * c((bis + 0.25 - s) / 0.3) * ruhe(s) * aus(s); }} /></Sequence>)}
    {klaenge.map(([n, ab, v, r = 1], i) => <Sequence key={i} from={Math.max(0, Math.round(ab * fps))} layout="none"><Audio src={a(n)} volume={(f) => v * 0.55 * aus(ab + f / fps)} playbackRate={r} /></Sequence>)}
  </>;
};
