import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {FONT} from '../../src/brand/fonts';

// Thumbnail ohne Figuren: dunkel wie Finanzbärs Thumbnails, 2D-Bilder (Fluent Emoji Flat, MIT), wenige Wörter, eine Zahl
const B = (n: string) => staticFile(`doodles/fluent-emoji-flat/${n}.svg`);
export const GirokontoSchlichtCover: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 74% 50%, #124D34 0%, #071A11 58%, #030A07 100%)', fontFamily: FONT.body}}>
    <Img src={B('envelope')} style={{position: 'absolute', left: 1040, top: 330, width: 640, height: 640, rotate: '-8deg', filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.5))'}} />
    {[[1150, 170, -24, 300], [1450, 140, 14, 330], [1640, 420, 30, 260]].map(([x, y, d, g], i) => <Img key={i} src={B('euro-banknote')} style={{position: 'absolute', left: x, top: y, width: g, height: g, rotate: `${d}deg`, filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.45))'}} />)}
    <div style={{position: 'absolute', left: 80, top: 110, fontWeight: 900, fontSize: 168, lineHeight: 1.06, letterSpacing: '-0.045em', color: '#F4FFF9'}}>Deine Bank<br />schuldet dir<br /><span style={{display: 'inline-block', marginTop: 18, background: '#2CF08F', color: '#04140D', borderRadius: 26, padding: '0 34px 8px', marginLeft: -6}}>188 €?</span></div>
    <div style={{position: 'absolute', left: 80, top: 820, display: 'flex', alignItems: 'center', gap: 22, background: '#FF4D5E', color: 'white', fontWeight: 900, fontSize: 70, borderRadius: 20, padding: '8px 34px 8px 20px', rotate: '-2deg'}}><Img src={B('alarm-clock')} style={{width: 84, height: 84}} />Frist: 31.12.</div>
  </AbsoluteFill>
);
