import React from 'react';
import {zeiten, Timing} from '../../../src/shorts/kern';
import {Klang, Tonspur} from '../gemeinsam';
import {T} from './Short';
import Z from './timing.json';

// TON. Walzer mit Akkordeon und Spieluhr. Unter der Frist bleibt nur das Ticken.
const {ende} = zeiten(Z as Timing);
export const Ton: React.FC = () => {
  const K: Klang[] = [
    ['ladenglocke', 0.05, 0.4], ['karte', T.kredit, 0.4], ['karte', T.gehalt - 0.2, 0.5, 0.85], ['glas', T.konto - 0.05, 0.55], ['glas', T.lohn - 0.05, 0.6, 1.12], ['ticken', T.uhr - 0.6, 0.35], ['schein', T.geliehen - 0.8, 0.55], ['schein', T.geliehen - 0.6, 0.55, 1.08], ['schein', T.geliehen - 0.4, 0.55, 1.16],
    ['karte', T.pfand - 0.1, 0.5], ['ticken', T.zahlst - 0.3, 0.3], ['karte', T.steht, 0.55, 0.8], ['hammer', T.steht + 0.6, 0.25, 1.6], ['lupe', T.deshalb + 0.2, 0.5], ['werk', T.wichtig - 0.2, 0.4], ['werk', T.wert - 0.1, 0.4, 0.92], ['kasse', T.billig + 0.1, 0.4], ['kasse', T.zins - 0.3, 0.6], ['kasse', T.gebuehr - 0.3, 0.6, 1.06],
    ...Array.from({length: 11}, (_, i): Klang => ['blatt', T.ganzes - 0.7 + ((T.h114 - T.ganzes + 0.6) * (i + 1)) / 11, 0.45, 0.94 + (i % 4) * 0.05]), ['hammer', T.h114, 0.3, 1.8], ['schein', T.drittel - 0.2, 0.4], ['ticken', T.mindestens, 0.4], ['blatt', T.frueh, 0.5, 0.8], ['hammer', T.hammer - 0.03, 0.8], ['hammer', T.hammer + 0.45, 0.35, 1.15],
    ['karte', T.bringt + 0.2, 0.5, 0.8], ['tuer', T.verlangen - 0.6, 0.45], ['schein', T.mehr + 0.3, 0.5], ['schein', T.rest - 0.2, 0.5, 1.1], ['wind', T.jahre - 0.6, 0.4], ['blatt', T.jahre + 0.3, 0.4], ['lupe', T.land - 0.7, 0.4, 0.8], ['ticken', T.als + 0.2, 0.25], ['karte', T.bring, 0.35, 0.7], ['ladenglocke', T.haengst, 0.4, 0.94],
  ];
  return <Tonspur mit slug="pfandhaus" worte={Z.worte} ende={ende} klaenge={K} felder={[{von: 0, bis: 999, ein: 0.15}]} />;
};
