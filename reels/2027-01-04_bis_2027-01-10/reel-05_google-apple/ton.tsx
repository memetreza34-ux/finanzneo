import React from 'react';
import {zeiten, Timing} from '../../../src/shorts/kern';
import {Klang, Tonspur} from '../gemeinsam';
import {T} from './Short';
import Z from './timing.json';

// TON. Plinkender Technik-Puls. Vor dem Hammer setzt der Beat aus.
const {ende} = zeiten(Z as Timing);
export const Ton: React.FC = () => {
  const K: Klang[] = [
    ['strom', 0, 0.5], ['zahl', T.zwanzig, 0.4], ['schritte', T.einst + 0.3, 0.2, 1.2], ['schalter', T.sek + 0.08, 0.85], ['tippen', T.tippst - 0.9, 0.6], ['tuer', T.sucht - 0.2, 0.6], ['schritte', T.sucht + 0.2, 0.35], ['karton', T.nie + 0.1, 0.6], ['zahl', T.schon + 0.5, 0.35, 0.9], ['schalter', T.handy - 0.4, 0.4, 1.2],
    ['blatt', T.urteil - 0.3, 0.5], ['strom', T.tag - 0.1, 0.5, 1.1], ['zahl', T.fuenf + 0.4, 0.45], ['schritte', T.lohnen, 0.3], ['zahl', T.werbung, 0.35, 1.1], ['schritte', T.mehr - 0.1, 0.45, 1.1], ['strom', T.desto - 0.2, 0.35, 1.25], ['schritte', T.win - 0.1, 0.5], ['zahl', T.win80 - 0.1, 0.45], ['tuer', T.edge - 0.1, 0.35, 1.1], ['schritte', T.bing - 0.4, 0.5, 1.05], ['zahl', T.dort + 0.3, 0.45, 1.12],
    ['strom', T.gericht, 0.3, 0.95], ['hammer', T.macht + 0.02, 0.95], ['schild', T.andere + 0.52, 0.65], ['strom', T.zahlen - 0.3, 0.45], ['blatt', T.streit - 0.8, 0.5], ['blatt', T.streit - 0.35, 0.5, 0.85], ['schalter', T.umst2 + 0.45, 0.7], ['schalter', T.kostet + 0.15, 0.55, 0.9], ['wind', T.dass - 0.2, 0.45], ['schritte', T.dass + 0.4, 0.35], ['strom', T.nie2, 0.45, 0.95],
  ];
  return <Tonspur mit slug="google-apple" worte={Z.worte} ende={ende} klaenge={K} felder={[{von: 0, bis: 999, ein: 0.15}]} />;
};
