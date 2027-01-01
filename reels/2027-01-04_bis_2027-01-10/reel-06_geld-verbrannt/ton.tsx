import React from 'react';
import {zeiten, Timing} from '../../../src/shorts/kern';
import {Klang, Tonspur} from '../gemeinsam';
import {T} from './Short';
import Z from './timing.json';

// TON. Leise Spurensuche in Moll mit Celesta. Erst am Morgen wird es Dur.
const {ende} = zeiten(Z as Timing);
export const Ton: React.FC = () => {
  const K: Klang[] = [
    ['knistern', 0, 0.5], ['schaben', 0.4, 0.4], ['schaben', T.nicht - 0.1, 0.35, 1.3], ['knistern', T.viell, 0.35], ['funken', T.viell + 0.3, 0.5], ['schein', T.kaputt + 0.4, 0.5], ['stempel', T.kaputt + 1.35, 0.6], ['schein', T.kaputt + 1.65, 0.55, 1.1], ['stempel', T.nichts - 0.5, 0.45, 1.2], ['lineal', T.einfach + 0.3, 0.55], ['stempel', T.haelfte - 0.5, 0.3, 1.5], ['funken', T.ersetzt - 0.7, 0.35, 1.3],
    ['riss', T.durch - 0.3, 0.75], ['schein', T.jede - 0.2, 0.4], ['falsch', T.jede + 1.05, 0.5], ['knistern', T.ist, 0.4], ['stempel', T.vern - 0.2, 0.4, 0.9], ['schnipsel', T.dabei + 0.5, 0.55], ['schnipsel', T.also, 0.4, 1.1], ['blatt', T.nass + 0.2, 0.4], ['paket', T.pack + 0.6, 0.65], ['falsch', T.rein + 0.15, 0.35, 1.2], ['zisch', T.buegeln - 0.3, 0.5], ['falsch', T.buegeln + 0.1, 0.35], ['wumm', T.zerdr + 0.02, 0.9],
    ['blatt', T.dann, 0.5], ['stift', T.antrag, 0.55], ['stift', T.pass - 0.8, 0.45, 1.08], ['laster', T.mainz - 1.2, 0.4], ['loch', T.geht + 0.5, 0.5], ['stempel', T.haftet - 0.5, 0.5], ['pinzette', T.bis, 0.45], ['blatt', T.bis + 1.2, 0.5], ['blatt', T.drei - 0.1, 0.5, 0.9], ['pinzette', T.schwer - 0.3, 0.4, 0.9],
    ['feuerzeug', T.wer, 0.6], ['knistern', T.absicht - 0.2, 0.55], ['falsch', T.absicht + 0.75, 0.45, 0.85], ['kippt', T.unfall + 0.25, 0.65], ['knistern', T.unfall + 0.5, 0.35], ['stempel', T.versuch - 0.35, 0.45, 1.3], ['schaben', T.kehr, 0.35], ['dose', T.heb - 0.2, 0.55],
  ];
  return <Tonspur mit slug="geld-verbrannt" worte={Z.worte} ende={ende} klaenge={K} felder={[{von: 0, bis: 999, ein: 0.15}]} />;
};
