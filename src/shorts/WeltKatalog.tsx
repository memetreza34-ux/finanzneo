import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../brand/fonts';
import {FARBE, Linie} from './kern';
import {FIGUREN, Hund, Mensch, Namensschild, Pose} from './figuren';
import {ORTE, Welt, ZEITEN} from './welt';

// Welten- und Figuren-Katalog als Standbild: docs/shorts/welten.png (neu: npx remotion still src/index.ts ShortsWelten docs/shorts/welten.png --scale=0.6 --gl=angle)
const SK = 0.25, BW = 1080 * SK, BH = 1920 * SK, LINKS = 170, ZEILE = BH + 30;
export const WELT_KATALOG = {breite: LINKS + 4 * (BW + 12) + 20, hoehe: 140 + ORTE.length * ZEILE + 1180};
const POSEN: Pose[] = ['gehen', 'winken', 'jubeln', 'denken', 'schreck', 'zeigen', 'halten', 'stehen', 'traurig', 'stehen'];

export const ShortsWelten: React.FC = () => (
  <AbsoluteFill style={{background: '#081410', fontFamily: FONT.body, color: FARBE.weiss}}>
    <div style={{position: 'absolute', left: 30, top: 30, fontSize: 52, fontWeight: 900}}>Welten: 10 Orte × 4 Zeiten (+ Regen, Schnee)</div>
    {ZEITEN.map((z, j) => <div key={z} style={{position: 'absolute', left: LINKS + j * (BW + 12), top: 100, width: BW, textAlign: 'center', fontSize: 30, fontWeight: 800, color: FARBE.neon}}>{z}</div>)}
    {ORTE.map((o, i) => (
      <React.Fragment key={o}>
        <div style={{position: 'absolute', left: 20, top: 140 + i * ZEILE + BH / 2 - 20, fontSize: 32, fontWeight: 900}}>{o}</div>
        {ZEITEN.map((z, j) => (
          <div key={z} style={{position: 'absolute', left: LINKS + j * (BW + 12), top: 140 + i * ZEILE, width: BW, height: BH, overflow: 'hidden', borderRadius: 12}}>
            <div style={{width: 1080, height: 1920, transform: `scale(${SK})`, transformOrigin: '0 0', position: 'relative'}}>
              <Welt s={1.2 + i} ort={o} zeit={z} wetter={o === 'park' && z === 'abend' ? 'regen' : o === 'berge' && z === 'morgen' ? 'schnee' : 'klar'} />
              <Linie s={2} />
            </div>
          </div>
        ))}
      </React.Fragment>
    ))}
    <div style={{position: 'absolute', left: 30, top: 150 + ORTE.length * ZEILE, fontSize: 52, fontWeight: 900}}>Figuren (FIGUREN.name) und Posen</div>
    <svg width={WELT_KATALOG.breite} height={1080} style={{position: 'absolute', left: 0, top: 220 + ORTE.length * ZEILE}}>
      <path d={`M0 470 H${WELT_KATALOG.breite} M0 980 H${WELT_KATALOG.breite}`} stroke={FARBE.neon} strokeWidth={6} />
      {Object.entries(FIGUREN).map(([k, f], i) => (
        <g key={k} transform={`translate(${100 + (i % 5) * 230} ${i < 5 ? 470 : 980}) scale(0.6)`}>
          <Mensch {...f} t={0.4 + i * 0.37} pose={POSEN[i]} />
          <Namensschild name={`${f.name} · ${POSEN[i]}`} y={f.alter === 'kind' ? -400 : -540} />
        </g>
      ))}
      <g transform={`translate(${WELT_KATALOG.breite - 110} 980) scale(0.45)`}><Hund t={0.3} gehen /></g>
    </svg>
  </AbsoluteFill>
);
