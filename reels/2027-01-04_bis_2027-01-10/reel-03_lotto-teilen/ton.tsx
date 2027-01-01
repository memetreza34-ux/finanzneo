import React from 'react';
import {zeiten, Timing} from '../../../src/shorts/kern';
import {Klang, Tonspur} from '../gemeinsam';
import {T} from './Short';
import Z from './timing.json';

// TON. Heimorgel-Bossa aus der Samstagabend-Show. Bei der Ziehung bleiben nur Rassel, Bass und Kugeln.
const {ende} = zeiten(Z as Timing);
export const Ton: React.FC = () => {
  const K: Klang[] = [
    ['trommel', 0.1, 0.35], ['kugel', T.sechs - 0.6, 0.35], ['jubel', T.bekam - 0.2, 0.5], ['turm', T.million - 1.2, 0.5], ['lichter', T.denn, 0.5], ['jubel', T.andere - 0.3, 0.45], ['trommel', T.gezogen - 0.2, 0.35],
    ...[T.z24, T.z25, T.z26, T.z30, T.z31, T.z32].map((x, i): Klang => ['kugel', x - 0.55, 0.55, 1 + i * 0.05]), ['kreuz', T.drei, 0.5], ['kreuz', T.drei + 0.4, 0.5, 1.06], ['kreuz', T.darunter + 0.1, 0.5], ['kreuz', T.drei2, 0.5, 1.06], ...[0, 0.12, 0.3, 0.41, 0.6, 0.77, 0.9].map((x, i): Klang => ['kreuz', T.viele - 0.6 + x, 0.3, 0.9 + (i % 3) * 0.12]),
    ['topf', T.gewinner, 0.4], ['rad', T.fest - 1.6, 0.3, 1.3], ['muenzen', T.klasse + 0.2, 0.5], ['topf', T.topf - 0.1, 0.45, 1.1], ['rad', T.teilen - 0.2, 0.5], ['waage', T.ziehung + 0.1, 0.5], ['kugel', T.eins - 0.5, 0.35, 1.2], ['trommel', T.dieselbe - 0.6, 0.3], ['waage', T.dieselbe, 0.42, 1.1], ['topf', T.super - 0.1, 0.35, 1.5], ['meer', T.chance - 0.2, 0.5], ['meer', T.rund + 0.3, 0.4, 1.2],
    ['niete', T.klug + 0.7, 0.35], ['niete', T.oefter - 0.3, 0.35, 0.9], ['kerze', T.du + 0.5, 0.35], ['muenzen', T.weniger - 0.4, 0.3], ['kerze', T.falls, 0.5],
  ];
  return <Tonspur mit slug="lotto-teilen" worte={Z.worte} ende={ende} klaenge={K} felder={[{von: 0, bis: 999, ein: 0.15}]} />;
};
