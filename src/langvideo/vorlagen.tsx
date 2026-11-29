import React from 'react';
import {Easing, Img, staticFile} from 'remotion';
import {FONT} from '../brand/fonts';
import {c, lauf, mix, rein, schwung, zahlDe, zweier} from '../shorts/kern';
import {Buendel, Muenze} from '../shorts/motive';
import {B, BODEN, Marke, useThema, Zeilen} from './kern';
import {Taler, Umschlag} from './motive';

// SZENEN-VORLAGEN der Langvideos. Jede Vorlage hat einen Bild-Teil (SVG) und einen Text-Teil (HTML).
export const bogen = (k: number, x0: number, y0: number, x1: number, y1: number, hoch: number) => ({x: mix(x0, x1, k), y: mix(y0, y1, k) - Math.sin(k * Math.PI) * hoch});
export const prell = (d: number) => (d < 0 ? 0 : Math.exp(-5 * d) * Math.abs(Math.sin(d * 9)));
export const linear = (x: number) => x;

/** Motiv wächst aus dem Boden und atmet danach leicht weiter, damit nichts einfriert */
export const Motiv: React.FC<{s: number; ab: number; x: number; g?: number; bis?: number; children: React.ReactNode}> = ({s, ab, x, g = 1, bis = 1e9, children}) => {
  const z = zweier(s), a = schwung(z, ab), r = lauf(z, bis, bis + 0.2, 1, 0), at = Math.sin(z * 2.4 + x) * 0.012;
  return a * r <= 0.01 ? null : <g transform={`translate(${x} ${BODEN}) scale(${g * (1 + (1 - a) * 0.2) * (1 - at * 0.6)} ${g * a * r * (1 + at)})`}>{children}</g>;
};
/** Motiv fällt von oben auf den Boden */
export const Fall: React.FC<{s: number; ab: number; x: number; g?: number; y?: number; children: React.ReactNode}> = ({s, ab, x, g = 1, y = 0, children}) => {
  const z = zweier(s), k = c((z - ab) / 0.4), st = Math.max(0, 0.14 - Math.abs(z - ab - 0.45)) * 1.1, at = k >= 1 ? Math.sin(z * 2.4 + x) * 0.01 : 0;
  return s < ab ? null : <g transform={`translate(${x} ${BODEN - y - (1 - k * k) * 950}) scale(${g * (1 + st - at)} ${g * (1 - st + at)})`}>{children}</g>;
};
/** Münzen fliegen von A nach B */
export const Geldflug: React.FC<{s: number; ab: number; von: [number, number]; nach: [number, number]; n?: number; takt?: number; hoch?: number; r?: number; dauer?: number}> = ({s, ab, von, nach, n = 4, takt = 0.14, hoch = 160, r = 46, dauer = 0.65}) => {
  const z = zweier(s);
  return <g>{new Array(n).fill(0).map((_, i) => { const k = (z - ab - i * takt) / dauer; if (k <= 0 || k >= 1) return null; const p = bogen(k, von[0], von[1], nach[0], nach[1], hoch); return <g key={i} transform={`translate(${p.x} ${p.y})`}><Muenze r={r} dreh={Math.cos(z * 12 + i)} /></g>; })}</g>;
};
/** Türme aus Bündeln, n Bündel hoch */
export const Turm: React.FC<{s: number; ab: number; x: number; n: number; takt?: number; schritt?: number; g?: number}> = ({s, ab, x, n, takt = 0.1, schritt = 50, g = 1}) => { const z = zweier(s); return <g>{new Array(n).fill(0).map((_, i) => { const d = z - ab - i * takt, k = c(d / 0.22); return d < 0 ? null : <g key={i} transform={`translate(${x} ${BODEN - i * schritt * g - (1 - k * k) * 700}) scale(${g} ${g * (1 - Math.max(0, 0.18 - Math.abs(d - 0.26)) * 1.2)})`}><Buendel i={i + x} /></g>; })}</g>; };
/** Münzstapel je Spalte. zeit(nr) = wann Taler nr fällt, weg(spalte, i) = Sekunden seit dem Wegfallen, grau/rot je Spalte 0–1 */
export const Stapel: React.FC<{s: number; spalten: number[]; x0: number; dx: number; zeit: (nr: number) => number; rot?: (sp: number) => number; weg?: (sp: number, i: number) => number; hoehe?: number; g?: number; fall?: number}> = ({s, spalten, x0, dx, zeit, rot = () => 0, weg = () => 0, hoehe = 36, g = 1, fall = 500}) => {
  const z = zweier(s); let n = 0;
  return <g>{spalten.map((anz, q) => new Array(anz).fill(0).map((_, i) => {
    const d = z - zeit(n++), k = c(d / 0.2), f = Math.max(0, weg(q, i)), r = rot(q);
    if (d < 0 || f > 0.9) return null;
    return <g key={`${q}-${i}`} transform={`translate(${x0 + q * dx + (r && !f ? Math.sin(z * 40 + i) * 2.5 : Math.sin(z * 3 + i * 0.35 + q) * i * 0.5) - f * (420 + i * 20)} ${BODEN - i * hoehe * g - (1 - k * k) * fall - f * 620 + f * f * 1900}) rotate(${-f * 260}) scale(${g})`}><Taler rot={r} /></g>;
  }))}</g>;
};
/** Drei Dinge nebeneinander, jedes im Moment seines Wortes */
export type Ding = {ab: number; motiv: React.ReactNode; g?: number; text: string; unter?: string};
const dingX = (n: number, i: number) => (n === 2 ? [560, 1360] : n === 3 ? [360, 960, 1560] : [270, 730, 1190, 1650])[i];
export const ListeBild: React.FC<{s: number; dinge: Ding[]}> = ({s, dinge}) => <g>{dinge.map((d, i) => <Motiv key={i} s={s} ab={d.ab} x={dingX(dinge.length, i)} g={d.g ?? 1}>{d.motiv}</Motiv>)}</g>;
export const ListeText: React.FC<{s: number; dinge: Ding[]; nummern?: boolean}> = ({s, dinge, nummern}) => { const T = useThema(); return <>{dinge.map((d, i) => { const x = dingX(dinge.length, i), k = schwung(s, d.ab); return <React.Fragment key={i}>
  {nummern && <div style={{position: 'absolute', left: x - 56, top: 168, width: 112, height: 112, borderRadius: 56, background: T.box, color: T.boxText, fontFamily: FONT.body, fontWeight: 900, fontSize: 68, lineHeight: '112px', textAlign: 'center', scale: String(Math.max(0, k))}}>{i + 1}</div>}
  <Marke s={s} ab={d.ab + 0.1} x={x} y={BODEN + 18} text={d.text} farbe={T.text} groesse={48} schwer />{d.unter && <Marke s={s} ab={d.ab + 0.2} x={x} y={nummern ? 300 : 290} text={d.unter} farbe={T.rot} groesse={nummern ? 52 : 110} schwer />}
</React.Fragment>; })}</>; };
/** Merksatz-Karte mit dem Maskottchen */
export const MerkBild: React.FC<{s: number; ab: number}> = ({s, ab}) => { const z = zweier(s); return <Motiv s={s} ab={ab + 0.15} x={1590} g={1.05}><g transform={`translate(0 ${-Math.abs(Math.sin(z * 4)) * 16})`}><Umschlag t={s} blick={-1} froh={1} /></g></Motiv>; };
export const MerkText: React.FC<{s: number; ab: number; zeilen: {ab: number; text: string; markiert?: boolean}[]; groesse?: number}> = ({s, ab, zeilen, groesse = 104}) => {
  const k = rein(s, ab - 0.1, 0.5);
  return <div style={{position: 'absolute', left: 130, top: 170, width: 1230, height: 560, opacity: k, translate: `0 ${(1 - k) * 80}px`, rotate: `${mix(-4, -1.2, k)}deg`, background: '#FBF6E8', border: '7px solid #03110B', borderRadius: 30}}>
    <div style={{position: 'absolute', left: 64, top: 46, background: '#03110B', color: '#2CF08F', borderRadius: 14, padding: '8px 26px', fontFamily: FONT.body, fontWeight: 900, fontSize: 46}}>Merk dir</div>
    <Zeilen s={s} links={64} oben={176} breite={1100} groesse={groesse} zeilen={zeilen} /></div>;
};
/** Beleg groß, optional Satz darunter. Feld = Platz für den Beleg */
export type BelegDaten = {bild: string; w: number; h: number; marker: number[][]};
export const BelegText: React.FC<{s: number; ab: number; b: BelegDaten; marken: [number, number][]; satz?: {ab: number; text: string}; feld?: [number, number, number, number]}> = ({s, ab, b, marken, satz, feld}) => {
  const [fx, fy, fw, fh] = feld ?? [540, 140, 1310, satz ? 540 : 690], f = Math.min((fw - 48) / b.w, (fh - 40) / b.h), w = b.w * f, h = b.h * f, k = rein(s, ab, 0.55);
  return <>
    <div style={{position: 'absolute', left: fx + (fw - w - 48) / 2, top: fy + (fh - h - 40) / 2, width: w + 48, height: h + 40, boxSizing: 'border-box', background: b.w < 500 ? '#EDF0F7' : 'white', border: '6px solid #03110B', borderRadius: 18, opacity: k, translate: `0 ${(1 - k) * 80}px`, rotate: `${(1 - k) * 2}deg`, scale: String(1 + c((s - ab) / 6) * 0.025)}}>
      <div style={{position: 'absolute', left: 18, top: 14, width: w, height: h}}><Img src={staticFile(b.bild)} style={{width: w, height: h, display: 'block'}} />
        {b.marker.map(([x, y, mw, mh], i) => { const [m0, m1] = marken[Math.min(i, marken.length - 1)]; return <div key={i} style={{position: 'absolute', left: x * f - 4, top: y * f - 3, height: mh * f + 6, width: (mw * f + 8) * lauf(s, m0, m1, 0, 1, Easing.linear), background: 'rgba(44,240,143,0.55)', mixBlendMode: 'multiply', borderRadius: 5}} />; })}</div>
    </div>
    {satz && <Zeilen s={s} links={fx + 40} oben={712} breite={fw} groesse={100} zeilen={[{ab: satz.ab, text: satz.text, markiert: true}]} />}
  </>;
};
/** Fall-Karte: rechts „Fall n“, Titel und Haken-Liste */
export const FallText: React.FC<{s: number; ab: number; nr: number; titel: string[]; punkte: {ab: number; text: string}[]}> = ({s, ab, nr, titel, punkte}) => {
  const T = useThema(), k = rein(s, ab, 0.4);
  return <div style={{position: 'absolute', left: 900, top: 160, width: 960, fontFamily: FONT.body, color: T.text}}>
    <span style={{display: 'inline-block', background: T.box, color: T.boxText, borderRadius: 14, padding: '6px 26px', fontWeight: 900, fontSize: 50, opacity: k}}>Fall {nr}</span>
    {titel.map((x, i) => { const q = rein(s, ab + 0.25 + i * 0.15, 0.4); return <div key={x} style={{fontWeight: 900, fontSize: 80, lineHeight: 1.14, letterSpacing: '-0.035em', marginTop: i ? 0 : 26, opacity: q, translate: `0 ${(1 - q) * 30}px`, whiteSpace: 'nowrap'}}>{x}</div>; })}
    <div style={{height: 30}} />
    {punkte.map((p) => { const q = rein(s, p.ab, 0.35), m = schwung(s, p.ab); return <div key={p.text} style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 20, opacity: q, translate: `${(1 - q) * 40}px 0`, fontWeight: 800, fontSize: 54, letterSpacing: '-0.02em', whiteSpace: 'nowrap'}}><span style={{width: 62, height: 62, borderRadius: 31, background: '#2CF08F', scale: String(Math.max(0, m)), display: 'flex', alignItems: 'center', justifyContent: 'center'}}><svg width={38} height={38} viewBox="0 0 38 38"><path d="M6 20 L15 29 L32 9" stroke="#04140D" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></span>{p.text}</div>; })}
  </div>;
};
/** Punktfeld 30 × 25. gruen(i) = 0–1 hebt einzelne Punkte hervor */
export const Punkte: React.FC<{s: number; ab: number; gruen?: (i: number) => number; schnell?: number}> = ({s, ab, gruen = () => 0, schnell = 0.035}) => { const T = useThema(), z = zweier(s); return <g>{new Array(750).fill(0).map((_, i) => { const sp = i % 30, ze = Math.floor(i / 30), a = schwung(z, ab + Math.hypot(sp - 14, ze) * schnell), g = gruen(i); return a <= 0.02 ? null : <circle key={i} cx={130 + sp * 28} cy={BODEN - 34 - ze * 27} r={(9.5 + g * 6) * a} fill={g > 0.05 ? '#2CF08F' : T.grau} opacity={g > 0.05 ? 1 : 0.42} stroke={g > 0.05 ? '#03110B' : 'none'} strokeWidth={4} />; })}</g>; };
/** Säulen, die nacheinander wachsen (höhe in px) */
export const Saeulen: React.FC<{s: number; hoehen: number[]; x0: number; dx: number; breite?: number; zeit: (i: number) => number}> = ({s, hoehen, x0, dx, breite = 66, zeit}) => { const z = zweier(s); return <g>{hoehen.map((hh, i) => { const h = schwung(z, zeit(i)) * hh, x = x0 + i * dx; return h < 2 ? null : <g key={i}><rect x={x - breite / 2} y={BODEN - h} width={breite} height={h} rx={7} fill="#2C8F64" stroke="#03110B" strokeWidth={6} /><rect x={x - breite / 2 + 5} y={BODEN - h + 5} width={breite / 3} height={Math.max(0, h - 8)} rx={4} fill="#4FC892" /><rect x={x + breite / 2 - 19} y={BODEN - h + 5} width={14} height={Math.max(0, h - 8)} fill="#1A5A40" /></g>; })}</g>; };
export const euro = (n: number, nach = 0) => `${zahlDe(n, nach)} €`;
export {B, BODEN};
