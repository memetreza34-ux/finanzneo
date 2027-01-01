import React from 'react';
import {zeiten, Timing} from '../../../src/shorts/kern';
import {Klang, Tonspur} from '../gemeinsam';
import {T} from './Short';
import Z from './timing.json';

// TON. Ukulele und Pfeifen. Wenn die Reserve leer läuft, bleiben nur Tropfen.
const {ende} = zeiten(Z as Timing);
export const Ton: React.FC = () => {
  const K: Klang[] = [
    ['voegel', 0, 0.45], ['muenze', T.geht + 0.3, 0.6], ['rollt', T.geht + 0.5, 0.45], ['rollt', T.gespart - 0.7, 0.35, 1.1], ['traurig', T.gespart + 0.2, 0.5], ['raeder', T.kurz + 0.1, 0.5], ['muenze', T.konto + 0.45, 0.7, 1.1], ['stern', T.nachb - 0.2, 0.35], ['blatt', T.das + 0.1, 0.5, 0.8], ['wasser', T.ausgibt - 0.9, 0.5], ['wasser', T.einn - 0.8, 0.5, 1.1],
    ['ventil', T.reserve + 0.85, 0.55], ['wasser', T.schaetz + 0.4, 0.3, 0.9], ['tropfen', T.leer - 0.6, 0.6], ['tropfen', T.leer, 0.6, 0.9], ['tropfen', T.kein + 0.3, 0.45, 0.8], ['fuellen', T.beitr + 0.3, 0.45, Math.max(0.6, 2.8 / (T.dreiv - T.beitr - 0.4))], ['fuellen', T.rest + 0.1, 0.4, 1.3], ['stern', T.steuern - 0.3, 0.35, 0.9],
    ...[0, 0.25, 0.5, 0.75].map((x): Klang => ['blatt', T.und + 0.5 + (T.verd - T.und - 0.5) * x, 0.5, 1 + x * 0.1]), ['stern', T.punkt - 0.25, 0.6], ['runter', T.halb - 0.5, 0.6], ['tropfen', T.halber - 0.3, 0.4], ['sterne', T.diese - 0.2, 0.5], ['sterne', T.rente - 1.4, 0.4, 1.1], ['blatt', T.wieviel - 0.1, 0.5], ['blatt', T.wieviel + 1.02, 0.4, 1.1], ['blatt', T.wieviel + 1.64, 0.4, 0.95], ['zeit', T.wenn, 0.5],
    ['traurig', T.laengst - 0.2, 0.35, 0.9], ['voegel', T.bezahlt, 0.35], ['muenze', T.arbeit, 0.6], ['voegel', T.manche, 0.45, 1.1], ['tapsen', T.manche, 0.55], ['stern', T.laufen + 0.3, 0.4],
  ];
  return <Tonspur mit slug="rentenbeitrag" worte={Z.worte} ende={ende} klaenge={K} felder={[{von: 0, bis: 999, ein: 0.15}]} />;
};
