import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {Bild, DIN, INTER, Korn, riss, zufall} from '../gemeinsam';

export const QUELLE = 'Quelle: Tagesspiegel, 24.09.2003. Andere Angaben: rund 3.140 verkauft, 270 vorhanden.';
const VERKAUFT = 3400, DA = 281;

/* Dividende, Farbfeld: 100 = 96 + 4. Flächen maßstäblich. */
export const DividendeFarbfeld: React.FC = () => {
  const oben = 380, h = 1150, g = '#0f5c4c', geld = '#ffc933', creme = '#f6f0e2', vier = h * 0.04;
  return (
    <AbsoluteFill style={{background: creme}}><svg width={1080} height={1920} fontFamily={DIN}>
      <text x={48} y={236} fontSize={108} fill="#10352d">Dividende: 4 € von 100 €</text><text x={48} y={oben - 34} fontSize={62} fill={g}>Tag davor</text><text x={588} y={oben - 34} fontSize={62} fill={g}>Tag mit Abschlag</text>
      <rect x={0} y={oben} width={540} height={h} fill={g} /><text x={48} y={oben + 180} fontSize={190} fill={creme}>100 €</text><text x={52} y={oben + 256} fontSize={64} fill={creme}>Aktie</text>
      <rect x={540} y={oben + vier} width={540} height={h - vier} fill="#17826b" /><rect x={540} y={oben} width={540} height={vier} fill="none" stroke="#17826b" strokeWidth={5} strokeDasharray="12 10" /><text x={588} y={oben + vier + 180} fontSize={190} fill={creme}>96 €</text><text x={592} y={oben + vier + 256} fontSize={64} fill={creme}>Aktie</text>
      <rect x={540} y={oben + h + 34} width={540} height={vier} fill={geld} /><path d={`M1030 ${oben + vier / 2}C1068 ${oben + 300} 1068 ${oben + h - 240} 1034 ${oben + h + 14}`} fill="none" stroke={geld} strokeWidth={10} /><path d={`M1010 ${oben + h - 14}L1033 ${oben + h + 24}L1052 ${oben + h - 16}`} fill="none" stroke={geld} strokeWidth={10} />
      <text x={588} y={oben + h + 208} fontSize={132} fill="#10352d">+ 4 €</text><text x={842} y={oben + h + 208} fontSize={60} fill="#10352d">aufs Konto</text>
      <text x={48} y={oben + h + 130} fontSize={64} fill={g}>96 € + 4 € = 100 €</text><text x={48} y={oben + h + 204} fontSize={64} fill={g}>gleich viel wie vorher</text>
      <text x={48} y={1810} fontFamily={INTER} fontWeight={600} fontSize={26} fill="#10352d">Beispiel, vor Steuern, ohne sonstige Kursbewegung. Ausgezahlt wird kurz danach.</text>
    </svg></AbsoluteFill>
  );
};

/* Dividende, Modell: der Käselaib */
export const DividendeKaese: React.FC = () => (
  <AbsoluteFill><Bild src="kaese.png" style={{width: 1080, height: 1920}} /><svg width={1080} height={1920} style={{position: 'absolute'}} fontFamily={DIN} fill="#fff">
    <text x={56} y={250} fontSize={118}>Die Dividende kommt</text><text x={56} y={370} fontSize={118}>aus der Aktie selbst</text>
    <text x={56} y={1640} fontSize={132}>96 €</text><text x={60} y={1702} fontSize={56}>Aktie danach</text><text x={760} y={1640} fontSize={132} fill="#ffd257">4 €</text><text x={764} y={1702} fontSize={56}>Dividende</text>
    <text x={56} y={1790} fontFamily={INTER} fontWeight={600} fontSize={26}>Beispiel, vor Steuern und ohne sonstige Kursbewegung</text></svg></AbsoluteFill>
);

/* FlowTex, Collage: 3.400 / 281 = rund 12. Eine Maschine ist gedruckt, elf sind nur Löcher im Papier. */
export const FlowtexCollage: React.FC = () => {
  const b = 470, h = (b * 1200) / 1800, maske = (src: string): React.CSSProperties => ({WebkitMaskImage: `url(${staticFile(src)})`, WebkitMaskSize: '100% 100%', maskImage: `url(${staticFile(src)})`, maskSize: '100% 100%'});
  const von12 = Math.round(VERKAUFT / DA);
  return (
    <AbsoluteFill style={{background: '#1f7a72', overflow: 'hidden'}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}><defs><pattern id="fp" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="11" cy="11" r="4.6" fill="#17605a" /></pattern></defs><rect width={1920} height={1080} fill="url(#fp)" opacity={0.6} /><path d={riss(-30, 880, 2000, 260, 21, 7, 15, 'o')} fill="#fdf8ea" transform="translate(0,-8)" /><path d={riss(-30, 880, 2000, 260, 21, 7, 15, 'o')} fill="#1b1a19" /></svg>
      {Array.from({length: von12}, (_, i) => {
        const x = 20 + (i % 4) * 468 + (Math.floor(i / 4) % 2) * 14, y = -26 + Math.floor(i / 4) * 288, d = (zufall(i + 5) - 0.5) * 5, echt = i === 5;
        const lage: React.CSSProperties = {position: 'absolute', left: x, top: y, width: b, height: h, transform: `rotate(${d}deg)`};
        return echt ? <div key={i} style={{...lage, filter: 'drop-shadow(0 0 2px #fdf8ea) drop-shadow(0 0 2px #fdf8ea) drop-shadow(9px 11px 4px rgba(10,20,20,.5))', transform: `rotate(-2deg) scale(1.1)`}}><Bild src="bohrer-raster.png" style={{width: '100%'}} /></div>
          : <div key={i} style={{...lage, filter: 'drop-shadow(2px 3px 0 #55a59d)'}}><div style={{width: '100%', height: '100%', background: '#0d423e', ...maske('bohrer-raster.png')}} /></div>;
      })}
      <svg width={1920} height={1080} style={{position: 'absolute'}} fontFamily={DIN}>
        <text x={56} y={994} fontSize={92} fill="#fdf8ea">Von {von12} verkauften Maschinen gab es ungefähr eine</text>
        <text x={58} y={1044} fontFamily={INTER} fontWeight={600} fontSize={24} fill="#cfc6b0">Rund 3.400 verkauft, 281 vorhanden. {QUELLE}</text>
      </svg><Korn id="f1" staerke={0.45} />
    </AbsoluteFill>
  );
};

/* FlowTex, Farbfeld: 3.400 Felder, 281 gefüllt. Jedes Feld ist eine Maschine. */
export const FlowtexFeld: React.FC = () => {
  const sp = 100, ze = VERKAUFT / sp, s = 1920 / sp, oben = 404;
  return (
    <AbsoluteFill style={{background: '#16162b'}}><svg width={1920} height={1080} fontFamily={DIN}>
      <text x={48} y={190} fontSize={190} fill="#8d8bd0">3.400</text><text x={452} y={190} fontSize={84} fill="#8d8bd0">Maschinen verkauft (rund)</text><text x={48} y={362} fontSize={190} fill="#ffc933">281</text><text x={452} y={362} fontSize={84} fill="#ffc933">gab es wirklich</text>
      {Array.from({length: VERKAUFT}, (_, i) => { const c = i % sp, r = Math.floor(i / sp), da = c * ze + r < DA; return <rect key={i} x={c * s + 2.4} y={oben + r * s * 0.985 + 2.4} width={s - 4.8} height={s - 5} rx={2} fill={da ? '#ffc933' : 'none'} stroke={da ? 'none' : '#6462ad'} strokeWidth={1.8} opacity={da ? 1 : 0.6 + 0.4 * zufall(i)} />; })}
      <text x={1872} y={60} textAnchor="end" fontFamily={INTER} fontWeight={600} fontSize={23} fill="#a9a7da">{QUELLE}</text><text x={1872} y={94} textAnchor="end" fontFamily={INTER} fontWeight={600} fontSize={23} fill="#a9a7da">Ein Feld steht für eine Maschine.</text>
    </svg></AbsoluteFill>
  );
};
