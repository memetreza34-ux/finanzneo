import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';

/** Gemeinsame Rechenbeispiele. Alle Bilder einer Reihe zeigen exakt diese Werte. */
export const INFLATION = {geld: 10, frueher: {preis: 1.0, menge: 10}, heute: {preis: 1.25, menge: 8}};
export const STROM = {jeStunde: 10_000, neustart: 60_000, stunden: 4, kipppunkt: 6};
if (INFLATION.geld / INFLATION.frueher.preis !== INFLATION.frueher.menge || INFLATION.geld / INFLATION.heute.preis !== INFLATION.heute.menge) throw new Error('Inflation: Beispiel geht nicht auf');
if (STROM.neustart / STROM.jeStunde !== STROM.kipppunkt) throw new Error('Strom: Beispiel geht nicht auf');

export const DIN = '"DIN Condensed", "Bebas Neue", sans-serif';
export const INTER = 'Inter, sans-serif';
export const euro = (n: number, k = 2) => n.toLocaleString('de-DE', {minimumFractionDigits: k, maximumFractionDigits: k}) + ' €';
export const tsd = (n: number) => n.toLocaleString('de-DE') + ' €';

/** reproduzierbarer Zufall */
export const zufall = (n: number) => {const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x);};

export const Bild: React.FC<{src: string; style?: React.CSSProperties}> = ({src, style}) => <Img src={staticFile(src)} style={style} />;

/** Papierkorn über dem ganzen Bild */
export const Korn: React.FC<{staerke?: number; id: string; frequenz?: number; art?: React.CSSProperties['mixBlendMode']}> = ({staerke = 0.35, id, frequenz = 0.8, art = 'multiply'}) => (
  <AbsoluteFill style={{mixBlendMode: art, opacity: staerke, pointerEvents: 'none'}}>
    <svg width="100%" height="100%"><filter id={id}><feTurbulence type="fractalNoise" baseFrequency={frequenz} numOctaves={3} seed={4} /><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0.9 0 0 0 -.15" /></filter><rect width="100%" height="100%" filter={`url(#${id})`} /></svg>
  </AbsoluteFill>
);

/** gerissene Papierkante als Polygon-Pfad */
export const riss = (x: number, y: number, b: number, h: number, seed: number, zacken = 7, schritt = 16, seiten = 'orul') => {
  const p: string[] = []; let k = seed;
  const z = (s: string) => (seiten.includes(s) ? (zufall(k++) - 0.5) * zacken * 2 : 0);
  for (let i = 0; i < b; i += schritt) p.push(`${x + i},${y + z('o')}`);
  for (let i = 0; i < h; i += schritt) p.push(`${x + b + z('r')},${y + i}`);
  for (let i = b; i > 0; i -= schritt) p.push(`${x + i},${y + h + z('u')}`);
  for (let i = h; i > 0; i -= schritt) p.push(`${x + z('l')},${y + i}`);
  return 'M' + p.join('L') + 'Z';
};

/** Umriss der Milchflasche, Ursprung unten Mitte, Höhe 1 */
export const FLASCHE = 'M-.155 0Q-.183 0 -.183 -.03L-.183 -.54Q-.183 -.62 -.155 -.67Q-.09 -.77 -.087 -.86L-.087 -.905L-.1 -.91L-.1 -1L.1 -1L.1 -.91L.087 -.905L.087 -.86Q.09 -.77 .155 -.67Q.183 -.62 .183 -.54L.183 -.03Q.183 0 .155 0Z';
