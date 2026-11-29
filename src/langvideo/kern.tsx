import React from 'react';
import {AbsoluteFill, Easing, Img, interpolateColors, staticFile} from 'remotion';
import {FONT} from '../brand/fonts';
import {Stadt} from '../shorts/motive';
import {c, EXPO, lauf, rein, SANFT, schwung, weg, zweier} from '../shorts/kern';

// GEMEINSAMER KERN DER LANGVIDEOS (1920 × 1080). Gleiche Motive und Bewegung wie die Shorts, aber eine durchgehende Welt:
// die Kamera fährt an der Linie entlang, jede Szene steht genau eine Bildbreite weiter rechts.
// Zonen: Kopf 56–120 · Bühne 130–880 · Linie 880 · Achsentexte 900–960 · Quelle und Zeichen 1000–1050
export const B = 1920, H = 1080, BODEN = 880;

export type ThemaName = 'hell' | 'dunkel';
const THEMEN = {
  hell: {grund: '#FFFFFF', unten: '#EAF6F0', text: '#07160F', grau: '#5B6F65', gruen: '#078A50', linie: '#14C27A', rot: '#DB2F45', box: '#2CF08F', boxText: '#04140D', fern: '#F1F7F4', nah: '#E6F1EB', blass: 'rgba(7,22,15,0.12)'},
  dunkel: {grund: '#05100B', unten: '#030A07', text: '#F4FFF9', grau: 'rgba(244,255,249,0.68)', gruen: '#2CF08F', linie: '#2CF08F', rot: '#FF4D5E', box: '#2CF08F', boxText: '#04140D', fern: '#0B2519', nah: '#0E3122', blass: 'rgba(244,255,249,0.14)'},
};
const Ctx = React.createContext(THEMEN.hell);
export const Thema: React.FC<{name: ThemaName; children: React.ReactNode}> = ({name, children}) => <Ctx.Provider value={THEMEN[name]}>{children}</Ctx.Provider>;
export const useThema = () => React.useContext(Ctx);

export type SzeneDef = {ab: number; bild?: React.ReactNode; text?: React.ReactNode; quelle?: string};
const FAHRT = 0.6, VOR = 0.3;
/** Kameraposition: steht pro Szene still, fährt kurz vor dem ersten Wort der neuen Szene los */
export const kamera = (s: number, starts: number[]) => starts.slice(1).reduce((a, b) => a + lauf(s, b - VOR, b - VOR + FAHRT, 0, B), 0);

/** Alle Szenen nebeneinander. hebung(x) hebt die Linie an, x = Weltposition */
export const Welt: React.FC<{s: number; szenen: SzeneDef[]; hebung?: (x: number) => number; rot?: number}> = ({s, szenen, hebung = () => 0, rot = 0}) => {
  const T = useThema(), cam = kamera(s, szenen.map((x) => x.ab)), farbe = interpolateColors(rot, [0, 1], [T.linie, T.rot]);
  const da = szenen.map((x, i) => ({...x, i})).filter(({i}) => Math.abs(i * B - cam) < B - 1);
  const pts: string[] = [];
  for (let x = -12; x <= B + 12; x += 4) pts.push(`${x},${(BODEN - hebung(x + cam)).toFixed(1)}`);
  return (
    <AbsoluteFill style={{background: T.grund, overflow: 'hidden'}}>
      <svg width={B} height={H} style={{position: 'absolute'}}>
        {[0, 1].map((i) => <g key={i} transform={`translate(${i * 4000 - ((cam * 0.08 + s * 5) % 4000)} ${BODEN})`}><Stadt seed="lf" breite={3940} farbe={T.fern} hoch={420} licht={0} /></g>)}
        {[0, 1].map((i) => <g key={i} transform={`translate(${i * 4000 - ((cam * 0.18 + s * 10) % 4000)} ${BODEN})`}><Stadt seed="ln" breite={3940} farbe={T.nah} hoch={230} licht={0} /></g>)}
        <path d={`M${pts.join('L')}L${B + 12},${H}L-12,${H}Z`} fill={T.unten} />
        {da.map(({i, bild}) => <g key={i} transform={`translate(${i * B - cam} 0)`}>{bild}</g>)}
        <path d={`M${pts.join('L')}`} fill="none" stroke={farbe} strokeWidth={9} strokeLinejoin="round" />
      </svg>
      {da.map(({i, text}) => <div key={i} style={{position: 'absolute', left: i * B - cam, top: 0, width: B, height: H}}>{text}</div>)}
    </AbsoluteFill>
  );
};
/** Motiv wächst mit Schwung aus dem Boden */
export const Auf: React.FC<{s: number; ab: number; x: number; g?: number; children: React.ReactNode}> = ({s, ab, x, g = 1, children}) => {
  const a = schwung(zweier(s), ab);
  return a <= 0.01 ? null : <g transform={`translate(${x} ${BODEN}) scale(${g * (1 + (1 - a) * 0.2)} ${g * a})`}>{children}</g>;
};

// ─── Text ─────────────────────────────────────────────────────────────────────────────────────────────────
type Platz = {links: number; oben: number; breite: number; mitte?: boolean};
/** Große Zahl oder großes Wort neben dem Motiv */
export const Zahl: React.FC<Platz & {s: number; ab: number; bis?: number; text: string; unter?: string; farbe?: string; groesse?: number}> = ({s, ab, bis = 1e9, text, unter, farbe, groesse = 190, links, oben, breite, mitte}) => {
  const T = useThema();
  if (s < ab || s > bis + 0.15) return null;
  const k = rein(s, ab, 0.35), r = weg(s, bis, 0.14);
  return (
    <div style={{position: 'absolute', left: links, top: oben, width: breite, textAlign: mitte ? 'center' : 'left', fontFamily: FONT.body, opacity: k * (1 - r), translate: `0 ${(1 - k) * 46 - r * 30}px`}}>
      <div style={{fontWeight: 900, fontSize: Math.min(groesse, (breite * 0.98) / Math.max(1, text.length * 0.56)), lineHeight: 1.05, letterSpacing: '-0.045em', color: farbe ?? T.text, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'}}>{text}</div>
      {unter && <div style={{fontWeight: 700, fontSize: 44, lineHeight: 1.25, marginTop: 14, color: T.grau}}>{unter}</div>}
    </div>
  );
};
/** Zeilen, je Wort im Takt. markiert = Zeilennummer mit grünem Balken */
export const Zeilen: React.FC<Platz & {s: number; zeilen: {ab: number; text: string; markiert?: boolean}[]; groesse?: number}> = ({s, zeilen, groesse = 92, links, oben, breite, mitte}) => {
  const T = useThema();
  return (
    <div style={{position: 'absolute', left: links, top: oben, width: breite, textAlign: mitte ? 'center' : 'left', fontFamily: FONT.body, fontWeight: 900, fontSize: groesse, lineHeight: 1.18, letterSpacing: '-0.035em', color: T.text}}>
      {zeilen.map((z, i) => {
        const k = rein(s, z.ab, 0.35), m = rein(s, z.ab + 0.15, 0.4);
        return <div key={i} style={{opacity: k, translate: `0 ${(1 - k) * 34}px`, whiteSpace: 'nowrap'}}>{z.markiert ? <span style={{position: 'relative', display: 'inline-block', padding: '0 22px', marginLeft: mitte ? 0 : -22}}><span style={{position: 'absolute', inset: '4px 0', background: T.box, borderRadius: 14, transformOrigin: 'left', scale: `${m} 1`}} /><span style={{position: 'relative', color: m > 0.4 ? T.boxText : T.text}}>{z.text}</span></span> : z.text}</div>;
      })}
    </div>
  );
};
/** Kleiner Text an einem Motiv oder unter der Linie */
export const Marke: React.FC<{s: number; ab: number; bis?: number; x: number; y: number; text: string; farbe?: string; groesse?: number; schwer?: boolean}> = ({s, ab, bis = 1e9, x, y, text, farbe, groesse = 38, schwer}) => {
  const T = useThema();
  return s < ab || s > bis + 0.2 ? null : <div style={{position: 'absolute', left: x - 400, width: 800, top: y, textAlign: 'center', fontFamily: FONT.body, fontWeight: schwer ? 900 : 700, letterSpacing: schwer ? '-0.03em' : 0, fontSize: groesse, lineHeight: 1.2, color: farbe ?? T.grau, opacity: rein(s, ab, 0.3) * (1 - weg(s, bis, 0.18)), translate: `0 ${(1 - rein(s, ab, 0.3)) * 20}px`, whiteSpace: 'nowrap'}}>{text}</div>;
};
export type Kapitel = {ab: number; bis: number; nr: number; titel: string};
/** Kapitelkarte: Grün steigt aus der Linie, füllt das Bild und fährt nach links ab */
export const Kapitelkarte: React.FC<{s: number; k: Kapitel; motiv?: React.ReactNode}> = ({s, k, motiv}) => {
  if (s < k.ab - 0.35 || s > k.bis + 0.5) return null;
  const auf = lauf(s, k.ab - 0.35, k.ab + 0.1, 0, 1, EXPO), ab = lauf(s, k.bis - 0.1, k.bis + 0.45, 0, 1, SANFT), z = schwung(zweier(s), k.ab - 0.15), w = rein(s, k.ab - 0.1, 0.4);
  return (
    <AbsoluteFill style={{translate: `${-ab * 101}% 0`}}>
      <div style={{position: 'absolute', left: 0, width: B, top: BODEN * (1 - auf), height: BODEN * auf + (H - BODEN) * c(auf * 3), background: '#2CF08F'}} />
      <svg width={B} height={H} style={{position: 'absolute', opacity: c(auf * 2 - 1)}}><rect y={BODEN} width={B} height={H - BODEN} fill="#16B56C" /><path d={`M0 ${BODEN}H${B}`} stroke="#04140D" strokeWidth={9} />{z > 0.01 && motiv && <g transform={`translate(1500 ${BODEN - Math.abs(Math.sin(zweier(s) * 4.5)) * 22}) scale(1 ${z})`}>{motiv}</g>}</svg>
      <div style={{position: 'absolute', left: 150, top: 250, width: 1100, fontFamily: FONT.body, color: '#04140D'}}>
        <div style={{fontWeight: 900, fontSize: 44, letterSpacing: '0.02em', opacity: w}}>Kapitel {k.nr}</div>
        {k.titel.split('\n').map((x, i) => { const q = rein(s, k.ab - 0.05 + i * 0.12, 0.4); return <div key={x} style={{fontWeight: 900, fontSize: 124, lineHeight: 1.08, letterSpacing: '-0.045em', opacity: q, translate: `0 ${(1 - q) * 60}px`}}>{x}</div>; })}
      </div>
    </AbsoluteFill>
  );
};
/** Kopfzeile links oben: aktuelles Kapitel */
export const Kopf: React.FC<{s: number; kapitel: Kapitel[]}> = ({s, kapitel}) => {
  const T = useThema(), k = [...kapitel].reverse().find((x) => s >= x.bis);
  if (!k) return null;
  const a = rein(s, k.bis + 0.3, 0.5);
  return <div style={{position: 'absolute', left: 80, top: 56, display: 'flex', alignItems: 'center', gap: 20, fontFamily: FONT.body, fontWeight: 800, fontSize: 36, letterSpacing: '-0.02em', color: T.text, opacity: a, translate: `${(1 - a) * -30}px 0`}}><span style={{background: T.box, color: T.boxText, borderRadius: 10, padding: '2px 16px'}}>{k.nr}</span>{k.titel.replace('\n', ' ')}</div>;
};
export const Zeichen: React.FC<{s: number}> = ({s}) => { const T = useThema(); return <div style={{position: 'absolute', right: 80, top: 998, fontFamily: FONT.body, fontWeight: 800, fontSize: 36, color: T.text, opacity: rein(s, 0.3, 0.6)}}>finanz<span style={{color: T.gruen}}>neo</span></div>; };
export const Quelle: React.FC<{s: number; ab: number; bis: number; text: string}> = ({s, ab, bis, text}) => { const T = useThema(); return s < ab || s > bis + 0.2 ? null : <div style={{position: 'absolute', left: 80, top: 1004, fontFamily: FONT.body, fontWeight: 600, fontSize: 27, color: T.grau, opacity: rein(s, ab, 0.3) * (1 - weg(s, bis, 0.18))}}>{text}</div>; };
/** Echter Beleg, ganz lesbar, Marker läuft. marker = [x, y, Breite] in Anzeige-Pixeln */
export const Beleg: React.FC<{s: number; ab: number; bild: string; links: number; oben: number; w: number; h: number; marker: [number, number, number][]; markerAb: number; markerBis: number; markerHoehe?: number}> = ({s, ab, bild, links, oben, w, h, marker, markerAb, markerBis, markerHoehe = 34}) => {
  const k = rein(s, ab, 0.55), p = lauf(s, markerAb, markerBis, 0, marker.length, Easing.linear);
  return (
    <div style={{position: 'absolute', left: links, top: oben, width: w, height: h, opacity: k, translate: `0 ${(1 - k) * 80}px`, rotate: `${(1 - k) * 2}deg`, scale: String(1 + c((s - ab) / 6) * 0.025), borderRadius: 18, overflow: 'hidden', border: '6px solid #03110B', background: 'white'}}>
      <Img src={staticFile(bild)} style={{width: w, display: 'block', margin: -6, marginTop: 4}} />
      {marker.map(([x, y, b], i) => <div key={i} style={{position: 'absolute', left: x, top: y, width: b * c(p - i), height: markerHoehe, background: 'rgba(44,240,143,0.55)', mixBlendMode: 'multiply', borderRadius: 4}} />)}
    </div>
  );
};
