import React from 'react';
import {Img, staticFile} from 'remotion';
import {FONT} from '../../src/brand/fonts';

const Bild: React.FC<{src: string; w: number; h: number; titel: string; unter?: string; neu?: boolean; ui?: boolean}> = ({src, w, h, titel, unter, neu, ui}) => (
  <div style={{width: w}}>
    <div style={{fontWeight: 900, fontSize: 34, color: neu ? '#0B7A48' : '#33413A', letterSpacing: '-0.02em'}}>{titel}</div>
    <div style={{fontWeight: 600, fontSize: 21, color: '#55645C', height: 34, whiteSpace: 'nowrap'}}>{unter}</div>
    <div style={{position: 'relative', width: w, height: h, borderRadius: ui ? 34 : 16, overflow: 'hidden', border: ui ? '8px solid #111' : 'none', boxSizing: 'border-box'}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', display: 'block'}} />
      {ui && <Oberflaeche k={(w - 16) / 1080} />}
    </div>
  </div>
);
/** Vereinfachte Bedienfläche von Reels/Shorts/TikTok: Symbolleiste rechts, Kanalzeile und Beschreibung unten */
const Oberflaeche: React.FC<{k: number}> = ({k}) => (
  <svg viewBox="0 0 1080 1920" width={1080 * k} height={1920 * k} style={{position: 'absolute', inset: 0}}>
    <text x={540} y={74} textAnchor="middle" fontFamily={FONT.body} fontWeight={700} fontSize={36} fill="white" opacity={0.9}>Folge ich   |   Für dich</text>
    {[1040, 1180, 1320, 1460].map((y, i) => <g key={y}><circle cx={1000} cy={y} r={44} fill="white" opacity={0.92} /><text x={1000} y={y + 76} textAnchor="middle" fontFamily={FONT.body} fontWeight={700} fontSize={25} fill="white">{['12 T', '340', '1 T', 'Teilen'][i]}</text></g>)}
    <circle cx={86} cy={1690} r={38} fill="#2CF08F" /><text x={142} y={1702} fontFamily={FONT.body} fontWeight={800} fontSize={36} fill="white">finanzneo</text>
    <text x={48} y={1776} fontFamily={FONT.body} fontWeight={600} fontSize={32} fill="white">Beschreibungstext der App … mehr</text><rect x={0} y={1840} width={1080} height={80} fill="black" />
  </svg>
);
const Rahmen: React.FC<{titel: string; fuss: string; children: React.ReactNode}> = ({titel, fuss, children}) => (
  <div style={{position: 'absolute', inset: 0, background: '#ECF2EE', padding: 50, fontFamily: FONT.body, boxSizing: 'border-box'}}>
    <div style={{fontWeight: 900, fontSize: 54, color: '#0B1F16', letterSpacing: '-0.03em', marginBottom: 26}}>{titel}</div>
    {children}<div style={{fontWeight: 600, fontSize: 24, color: '#55645C', marginTop: 24}}>{fuss}</div>
  </div>
);
const reihe: React.CSSProperties = {display: 'flex', gap: 34};
export const Vergleich: React.FC = () => (
  <Rahmen titel="Gleiche Aussage, gleiche Quelle: Original und V2" fuss="Originale: fertige Shorts „Inflation“ (38 s) und „Geld abheben“ (18 s), unverändert. V2: Entwurf, nicht freigegeben.">
    <div style={reihe}>
      <Bild src="alt/kurz-inflation.png" w={540} h={960} titel="Original" unter="Inflation, Schein schrumpft" /><Bild src="stills/S1-supermarkt.png" w={540} h={960} titel="V2" unter="Schein bleibt gleich, Wagen wird leerer" neu />
      <div style={{width: 20}} />
      <Bild src="alt/geld-gebuehr.png" w={540} h={960} titel="Original" unter="Geld abheben, Gebühr" /><Bild src="stills/S2-automat.png" w={540} h={960} titel="V2" unter="Nah dran, zwei Hände, Blickwechsel" neu />
    </div>
  </Rahmen>
);
export const Uebersicht: React.FC = () => (
  <Rahmen titel="Sechs Standbilder: sechs Orte, sechs Blickwinkel, eine Zeichensprache" fuss="Alle Bilder selbst gezeichnet (SVG in Remotion), Schrift Inter (OFL). Entwürfe, keine Freigabe.">
    <div style={{...reihe, marginBottom: 26}}><Bild src="stills/S1-supermarkt.png" w={440} h={782} titel="1 Supermarkt" unter="Frontal, voller Rahmen" neu /><Bild src="stills/S2-automat.png" w={440} h={782} titel="2 Regengasse" unter="Halbnah, angeschnitten" neu /><Bild src="stills/S3-aktie.png" w={440} h={782} titel="3 Hochhaus" unter="Froschblick über die Schulter" neu /><Bild src="stills/S4-tresor.png" w={440} h={782} titel="4 Tresor" unter="Blick von innen nach außen" neu /><Bild src="stills/S5-pizza.png" w={440} h={782} titel="5 Restaurant" unter="Vogelperspektive" neu /></div>
    <Bild src="stills/S6-bank-lang.png" w={1190} h={669} titel="6 Langvideo" unter="Querschnitt, Totale" neu />
  </Rahmen>
);
export const Handy: React.FC = () => (
  <Rahmen titel="Handy-Test: Originalgröße am Telefon mit App-Oberfläche" fuss="Vereinfachte Simulation, keine echte App-Aufnahme. Breite 300 Punkte.">
    <div style={reihe}><Bild ui src="alt/kurz-inflation.png" w={300} h={534} titel="Original" /><Bild ui src="stills/S1-supermarkt.png" w={300} h={534} titel="1" neu /><Bild ui src="stills/S2-automat.png" w={300} h={534} titel="2" neu /><Bild ui src="stills/S3-aktie.png" w={300} h={534} titel="3" neu /><Bild ui src="stills/S4-tresor.png" w={300} h={534} titel="4" neu /><Bild ui src="stills/S5-pizza.png" w={300} h={534} titel="5" neu /></div>
  </Rahmen>
);
