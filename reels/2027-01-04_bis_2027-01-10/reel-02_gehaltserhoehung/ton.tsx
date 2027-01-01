import React from 'react';
import {zeiten, Timing} from '../../../src/shorts/kern';
import {Klang, Tonspur} from '../gemeinsam';
import {T} from './Short';
import Z from './timing.json';

// TON. Gezupfte Saiten und Marimba. Beim Albtraum und beim Wohngeld wird es dünn.
const {ende} = zeiten(Z as Timing);
export const Ton: React.FC = () => {
  const K: Klang[] = [
    ['brief', T.rutsch - 0.5, 0.6], ['brief', T.weniger - 0.3, 0.5, 0.9], ['wolf', T.schenkt - 1.0, 0.5], ['fluester', T.angst, 0.4], ['hinauf', T.siebzig - 1.0, 0.45], ['klotz', T.siebzig + 0.2, 0.4, 1.2], ['klotz', T.zweiund - 0.1, 0.5], ['schreck', T.ploetz - 0.5, 0.6], ['zurueck', T.gelten + 0.1, 0.55], ['gut', T.ueber + 0.2, 0.35],
    ['kran', T.nehmen, 0.45], ['klotz', T.hundert - 0.1, 0.65], ['brief', T.zahlst, 0.5], ['klotz', T.zweiund2, 0.4, 1.35], ['hinauf', T.darunter, 0.3, 1.2], ['klotz', T.stueck - 0.2, 0.5], ['klotz', T.stueck + 0.05, 0.5, 1.12], ['klotz', T.stueck + 0.3, 0.5, 1.26], ['gut', T.neu, 0.3],
    ['brief', T.sozial, 0.5], ['brief', T.von, 0.45, 1.1], ['zurueck', T.haelfte - 0.3, 0.4], ['stuetze', T.wohn - 0.1, 0.5], ['stuetze', T.kinder - 0.1, 0.55, 0.9], ['schreck', T.ganz - 0.5, 0.4, 1.1], ...[0, 0.17, 0.34, 0.55, 0.72, 0.95].map((x): Klang => ['taste', T.dann + x, 0.55, 0.95 + x * 0.12]), ['gut', T.rechne + 0.3, 0.35], ['stift', T.wegen, 0.6], ['klotz', T.zahlst2 + 0.2, 0.45], ['gut', T.bleibt - 0.1, 0.5],
  ];
  return <Tonspur mit slug="gehaltserhoehung" worte={Z.worte} ende={ende} klaenge={K} felder={[{von: 0, bis: 999, ein: 0.15}]} />;
};
