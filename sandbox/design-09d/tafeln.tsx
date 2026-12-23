import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {FONT} from '../../src/brand/fonts';
import {Auf, C, Icon, Klein, Rahmen, Satz, Zaehler} from '../../src/langvideo/schlicht';
import Z from './zinsen.json';

// Vergleichsfassung: dieselbe Aussage und dieselben Zahlen, gebaut mit dem freigegebenen Baukasten „schlicht“ (unverändert importiert).
const S = 9, kap = [{ab: 0, nr: 1, titel: 'Wovon lebt die Bank?'}];
const Weiss: React.FC<{children: React.ReactNode; quelle: string}> = ({children, quelle}) => <AbsoluteFill style={{background: C.grund}}>{children}<Rahmen s={S} ende={30} kapitel={kap} quelle={quelle} /></AbsoluteFill>;
const Q = 'Bundesbank, MFI-Zinsstatistik (SUD101, SUD131Z), Oktober 2026, vorläufig';
const S1: React.FC = () => <Weiss quelle={Q}><Icon s={S} ab={0} name="papier" x={520} y={330} groesse={230} /><Icon s={S} ab={0} name="haus" x={1400} y={330} groesse={230} /><Zaehler s={S} ab={1} bis={20} ziel={0.54} nach={2} nachText=" %" x={120} y={510} breite={800} mitte groesse={190} /><Zaehler s={S} ab={1} bis={20} ziel={4.26} nach={2} nachText=" %" x={1000} y={510} breite={800} mitte groesse={190} farbe={C.gruen} /><Klein s={S} ab={1} text="bekommst du" x={120} y={730} breite={800} mitte groesse={48} /><Klein s={S} ab={1} text="zahlst du" x={1000} y={730} breite={800} mitte groesse={48} /></Weiss>;
const S2: React.FC = () => {
  const x = (i: number) => 200 + i * 4.75, y = (p: number) => 900 - p * 105, l = (a: number[]) => a.map((p, i) => `${x(i)} ${y(p)}`), n = Z.kredit.length - 1;
  return <Weiss quelle="Bundesbank, MFI-Zinsstatistik (SUD101, SUD131Z), Jan. 2003 bis Okt. 2026"><Satz s={S} x={700} y={150} groesse={84} teile={[['Der', 0], ['Abstand', 0, {marker: true}], ['zählt.', 0]]} /><svg width={1920} height={1080} style={{position: 'absolute'}}><path d={`M${l(Z.kredit).join('L')}L${l(Z.einlage).reverse().join('L')}Z`} fill={C.gruenHell} /><path d={`M${l(Z.kredit).join('L')}`} fill="none" stroke={C.text} strokeWidth={8} /><path d={`M${l(Z.einlage).join('L')}`} fill="none" stroke={C.gruen} strokeWidth={8} /><path d={`M200 910 H${x(n)}`} stroke={C.linie} strokeWidth={4} />{[2003, 2008, 2013, 2018, 2023].map((j) => <text key={j} x={x((j - 2003) * 12)} y={956} textAnchor="middle" fontFamily={FONT.body} fontWeight={600} fontSize={30} fill={C.grau}>{j}</text>)}</svg><Zaehler s={S} ab={0} bis={20} ziel={3.7} nach={1} nachText="" x={1610} y={590} breite={260} groesse={130} farbe={C.gruen} /><Klein s={S} ab={0} text="Punkte" x={1616} y={730} groesse={40} /></Weiss>;
};
const S3: React.FC = () => <Weiss quelle="Bundesbank, Ertragslage der Kreditinstitute 2025, vorläufig, gerundet"><Satz s={S} x={160} y={150} groesse={92} teile={[['Von', 0], ['100 €', 0], ['bleiben', 0], ['30 €', 0, {marker: true}]]} />{([['Personal', 31], ['Technik, Filialen', 29], ['Ausfälle', 7], ['Sonstiges', 3], ['Gewinn vor Steuern', 30]] as const).map(([t, w], i) => <div key={t} style={{position: 'absolute', left: 160, top: 360 + i * 114, display: 'flex', alignItems: 'center', fontFamily: FONT.body, fontWeight: 800, fontSize: 46, color: C.text, letterSpacing: '-0.03em'}}><span style={{width: 480}}>{t}</span><span style={{width: w * 28, height: 72, borderRadius: 8, background: i === 4 ? C.gruen : C.linie}} /><span style={{marginLeft: 26}}><Auf s={S} ab={0}>{w} €</Auf></span></div>)}</Weiss>;

const Mini: React.FC<{b: number; children?: React.ReactNode; src?: string}> = ({b, children, src}) => <div style={{width: b, height: (b * 9) / 16, position: 'relative', overflow: 'hidden', borderRadius: 14, boxShadow: '0 0 0 2px rgba(12,26,19,0.12)'}}>{src ? <Img src={staticFile(src)} style={{width: '100%', height: '100%'}} /> : <div style={{width: 1920, height: 1080, position: 'absolute', transform: `scale(${b / 1920})`, transformOrigin: '0 0'}}>{children}</div>}</div>;
const Zeile: React.FC<{t: string; u: string; gr?: boolean; children: React.ReactNode}> = ({t, u, gr, children}) => <div style={{marginBottom: 34}}><div style={{fontWeight: 900, fontSize: 36, color: gr ? '#0B7A48' : '#33413A', letterSpacing: '-0.02em'}}>{t} <span style={{fontWeight: 600, fontSize: 24, color: '#55645C', letterSpacing: 0}}>{u}</span></div><div style={{display: 'flex', gap: 28, marginTop: 12}}>{children}</div></div>;
const Blatt: React.FC<{titel: string; children: React.ReactNode}> = ({titel, children}) => <AbsoluteFill style={{background: '#ECF2EE', padding: 50, fontFamily: FONT.body, boxSizing: 'border-box'}}><div style={{fontWeight: 900, fontSize: 52, color: '#0B1F16', letterSpacing: '-0.03em', marginBottom: 26}}>{titel}</div>{children}</AbsoluteFill>;
const BILDER = ['stills/L1-papiere.png', 'stills/L2-abstand.png', 'stills/L3-haus.png'];
export const Vergleich: React.FC = () => (
  <Blatt titel="Langvideo, gleiche Aussage, gleiche Zahlen: „Die Bank lebt vom Unterschied“">
    <Zeile t="Schlicht" u="nachgebaut mit dem freigegebenen Baukasten, nur für diesen Vergleich"><Mini b={760}><S1 /></Mini><Mini b={760}><S2 /></Mini><Mini b={760}><S3 /></Mini></Zeile>
    <Zeile t="V2 für Langvideos" u="Entwurf 09D, nicht freigegeben" gr>{BILDER.map((b) => <Mini key={b} b={760} src={b} />)}</Zeile>
    <Zeile t="Voriger Entwurf" u="09C2, zu nah am Kinderbuch"><Mini b={560} src="alt/S6-bank-lang.png" /></Zeile>
  </Blatt>
);
export const Klein390: React.FC = () => <Blatt titel="Langvideo am Handy, 390 Punkte breit"><div style={{display: 'flex', gap: 30}}>{BILDER.map((b) => <Mini key={b} b={390} src={b} />)}</div></Blatt>;
