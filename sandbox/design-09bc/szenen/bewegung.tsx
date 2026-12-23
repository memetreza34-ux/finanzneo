import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {DIN, INTER} from '../gemeinsam';
import {Collage, Farbfeld, sanft} from './inflation';
import {Kipppunkt} from './strom';

/** P1 Verwandlung: dieselben 10 €, größere Stücke */
export const P1: React.FC = () => <Farbfeld t={sanft(useCurrentFrame(), 28, 98)} />;
/** P2 Collage: neuer Preis klebt, zwei Flaschen fallen aus dem Papier */
export const P2: React.FC = () => <Collage f={useCurrentFrame()} />;
/** P3 Perspektivwechsel: von vorn voll, von oben fehlen zwei */
export const P3: React.FC = () => {
  const f = useCurrentFrame(), n = Math.min(f, 119), a = interpolate(f, [92, 104], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}), v = interpolate(f, [22, 36], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#3f8fb0'}}><Img src={staticFile(`fahrt/f${String(n).padStart(4, '0')}.png`)} style={{width: 1080, height: 1920}} />
      <div style={{position: 'absolute', left: 60, top: 190, fontFamily: DIN, fontSize: 118, lineHeight: 1.02, color: '#fff', opacity: v}}>Sieht voll aus</div>
      <div style={{position: 'absolute', left: 48, bottom: 330, fontFamily: DIN, color: '#fff', opacity: a, transform: `translateY(${(1 - a) * 24}px)`}}><div style={{fontSize: 230, lineHeight: 0.86}}>8</div><div style={{fontSize: 62}}>statt 10</div></div>
      <div style={{position: 'absolute', left: 60, bottom: 150, font: `600 26px ${INTER}`, color: '#fff'}}>Beispiel: Preis je Flasche von 1,00 € auf 1,25 €</div>
    </AbsoluteFill>
  );
};
/** P4 Zeit und Geld: die Kosten wachsen, bis sich die Entscheidung dreht */
export const P4: React.FC = () => <Kipppunkt bis={interpolate(useCurrentFrame(), [8, 62, 74, 132], [0.001, 4, 4.3, 9], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)})} />;
