import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../src/brand/fonts';
import {Schein, Umschlag} from '../../src/langvideo/motive';
import {Bank, Muenze, Stadt} from '../../src/shorts/motive';

// Thumbnail: dunkel wie die Shorts, 3–4 Wörter, ein Motiv, eine Zahl
export const GirokontoCover: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(circle at 72% 45%, #0F4A31 0%, #071A11 55%, #030A07 100%)', fontFamily: FONT.body}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <g transform="translate(-40 960)"><Stadt seed="cov" breite={2100} farbe="#0B2B1E" hoch={380} licht={0} /></g>
      <g transform="translate(1010 960) scale(0.82)" opacity={0.96}><Bank auf={1} licht={1} t={0} /></g>
      <path d="M0 960H1920" stroke="#2CF08F" strokeWidth={30} opacity={0.18} style={{filter: 'blur(12px)'}} /><path d="M0 960H1920" stroke="#2CF08F" strokeWidth={11} />
      <g transform="translate(1440 960) scale(2.05)"><Umschlag t={0} offen={1} froh={1}>{[-92, 0, 92].map((x, i) => <g key={i} transform={`translate(${x} ${-306 - (i === 1 ? 44 : 0)}) rotate(${(i - 1) * 16 - 90})`}><Schein hoch /></g>)}</Umschlag></g>
      {[[1120, 330, 46], [1790, 250, 54], [1840, 560, 40]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 20})`}><Muenze r={r} dreh={0.85} /></g>)}
    </svg>
    <div style={{position: 'absolute', left: 70, top: 84, fontWeight: 900, fontSize: 168, lineHeight: 1.08, letterSpacing: '-0.045em', color: '#F4FFF9'}}>Deine Bank<br />schuldet dir<br /><span style={{display: 'inline-block', marginTop: 16, marginLeft: -6, background: '#2CF08F', color: '#04140D', borderRadius: 26, padding: '0 34px 8px'}}>188 €?</span></div>
    <div style={{position: 'absolute', left: 70, top: 780, background: '#FF4D5E', color: 'white', fontWeight: 900, fontSize: 76, letterSpacing: '-0.02em', borderRadius: 20, padding: '8px 34px', rotate: '-3deg'}}>Frist: 31.12.</div>
  </AbsoluteFill>
);
