import React from 'react';
import {zeiten, Timing} from '../../../src/shorts/kern';
import {Klang, Tonspur} from '../gemeinsam';
import {T} from './Short';
import Z from './timing.json';

// TON. Nachtfahrt mit Analogbass. Beim Kurssturz reißt die Musik ab.
const {ende} = zeiten(Z as Timing);
export const Ton: React.FC = () => {
  const K: Klang[] = [
    ['hub', 0.1, 0.5], ['steigt', T.wert - 1.2, 0.3], ['kurbel', T.hoch, 0.45], ['kurbel', T.gewettet + 0.6, 0.35, 1.15], ['tor', T.leihst - 1.2, 0.4], ['motor', T.leihst - 0.6, 0.45], ['schein', T.zweih - 0.4, 0.6], ['schein', T.zweih - 0.2, 0.45, 1.1],
    ['tafel', T.fuenfz - 0.4, 0.6], ['schein', T.kaufst + 0.1, 0.5], ['motor', T.gibst - 0.2, 0.35, 1.1], ['schein', T.behaeltst, 0.6, 0.9], ['tafel', T.steigt + 0.1, 0.5], ['steigt', T.zurueck - 0.4, 0.45], ['tafel', T.egal + 0.4, 0.6, 1.1], ['tor', T.gehoert - 0.4, 0.45],
    ['motor', T.sonntag - 0.1, 0.35, 0.85], ['plane', T.porsche, 0.4], ['plane', T.vierund - 0.4, 0.55, 0.9], ['plane', T.vierund + 0.3, 0.45, 1.1], ['tafel', T.zwanzig - 0.2, 0.55], ['tafel', T.sechs - 0.2, 0.6, 1.2], ['menge', T.dreizehn - 0.5, 0.35], ['menge', T.montag, 0.5], ['menge', T.kaum - 0.4, 0.4, 1.15],
    ['tafel', T.freitag, 0.45], ['hub', T.dienstag - 0.2, 0.55, 1.2], ['tafel', T.tausend + 0.2, 0.6], ['plane', T.aufloesen - 0.4, 0.5], ['motor', T.markt - 0.4, 0.45], ['motor', T.markt + 0.1, 0.35, 1.2], ['fall', T.stuerzt - 0.25, 0.8], ['tafel', T.stuerzt + 0.9, 0.45], ['motor', T.autos, 0.25, 0.8], ['menge', T.nur, 0.4], ['menge', T.muss, 0.45, 0.92], ['hub', T.fast - 0.2, 0.25, 0.8],
  ];
  return <Tonspur mit slug="vw-aktie-2008" worte={Z.worte} ende={ende} klaenge={K} felder={[{von: 0, bis: 999, ein: 0.15}]} />;
};
