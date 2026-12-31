import React from 'react';
import {Audio, interpolate, Sequence, staticFile, useVideoConfig} from 'remotion';
import {FONT} from '../../src/brand/fonts';
import {c, FARBE, rein, SANFT, weg} from '../../src/shorts/kern';
import {musikVerlauf, Feld, Wort} from '../../src/v2/ton';

// Technik der Woche 04.–10.01.2027: Schnittfolge, Übergänge, Logo, Tonspur. Kein Aussehen: Welt, Farbe, Figuren und Übergang bestimmt jeder Short selbst.
export type Uebergang = {d: number; bild: (k: number, alt: React.ReactNode, neu: React.ReactNode) => React.ReactNode};
export type Szene = [ab: number, bild: (s: number) => React.ReactNode, ueber?: Uebergang];
const voll: React.CSSProperties = {position: 'absolute', inset: 0, overflow: 'hidden'};
/** Zeigt die laufende Einstellung. Während eines Übergangs laufen beide weiter */
export const Film: React.FC<{s: number; szenen: Szene[]}> = ({s, szenen}) => {
  let i = 0; while (i + 1 < szenen.length && s >= szenen[i + 1][0]) i++;
  const [ab, bild, u] = szenen[i], k = u && i ? c((s - ab) / u.d) : 1;
  if (k >= 1) return <div style={voll}>{bild(s)}</div>;
  return <>{u!.bild(k, szenen[i - 1][1](s), bild(s))}</>;
};
const L: React.FC<{st?: React.CSSProperties; children: React.ReactNode}> = ({st, children}) => <div style={{...voll, ...st}}>{children}</div>;
/** Neue Szene schiebt die alte in Richtung [x, y] hinaus */
export const schub = (x: number, y: number, d = 0.45): Uebergang => ({d, bild: (k, a, n) => { const e = SANFT(k); return <><L st={{transform: `translate(${-x * e * 100}%, ${-y * e * 100}%)`}}>{a}</L><L st={{transform: `translate(${x * (1 - e) * 100}%, ${y * (1 - e) * 100}%)`}}>{n}</L></>; }});
/** Öffnung in Kreisform ab Punkt [x, y] */
export const loch = (x: number, y: number, d = 0.5): Uebergang => ({d, bild: (k, a, n) => <><L>{a}</L><L st={{clipPath: `circle(${SANFT(k) * 2150}px at ${x}px ${y}px)`}}>{n}</L></>});
/** Hinein in einen Punkt: die alte Szene fliegt auf uns zu, die neue steht dahinter */
export const hinein = (x: number, y: number, d = 0.45, z = 5): Uebergang => ({d, bild: (k, a, n) => { const e = k * k * (3 - 2 * k); return <><L st={{transform: `scale(${1.0 + 0.0 * e})`}}>{n}</L><L st={{transform: `scale(${1 + z * e * e})`, transformOrigin: `${x}px ${y}px`, opacity: 1 - c((k - 0.45) / 0.45)}}>{a}</L></>; }});
/** Schräge Kante läuft durchs Bild */
export const wisch = (winkel = 12, d = 0.4, rand = '#03110B'): Uebergang => ({d, bild: (k, a, n) => { const q = Math.tan((winkel * Math.PI) / 180) * 1920, x = -q + SANFT(k) * (1080 + 2 * q + 40); return <><L>{a}</L><L st={{clipPath: `polygon(0 0, ${x + q}px 0, ${x}px 1920px, 0 1920px)`}}>{n}</L><svg viewBox="0 0 1080 1920" style={voll}><path d={`M${x + q} 0L${x} 1920`} stroke={rand} strokeWidth={14} /></svg></>; }});
export const ueberblenden = (d = 0.4): Uebergang => ({d, bild: (k, a, n) => <><L>{a}</L><L st={{opacity: SANFT(k)}}>{n}</L></>});
/** Zeichenfläche in Bildpunkten */
export const Blatt: React.FC<{hg?: string; children: React.ReactNode}> = ({hg, children}) => <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0, background: hg}}>{children}</svg>;
/** Dunkler Fuß für Untertitel und Quelle. f = „r,g,b“ */
export const Fuss: React.FC<{f: string; ab?: number; o?: number}> = ({f, ab = 1230, o = 0.9}) => <div style={{position: 'absolute', left: 0, right: 0, top: ab, bottom: 0, background: `linear-gradient(180deg, rgba(${f},0) 0%, rgba(${f},${o * 0.8}) 24%, rgba(${f},${o}) 40%)`}} />;
export const Logo: React.FC<{s: number; f?: string; n?: string}> = ({s, f = '#F4FFF9', n = FARBE.neon}) => <div style={{position: 'absolute', left: 0, right: 0, top: 1562, textAlign: 'center', fontFamily: FONT.body, fontWeight: 800, fontSize: 34, color: f, opacity: rein(s, 0.2, 0.5) * 0.92}}>finanz<span style={{color: n}}>neo</span></div>;
/** 0→1→0 zwischen zwei Zeiten */
export const da = (s: number, ab: number, bis: number, ein = 0.35, aus = 0.22) => rein(s, ab, ein) * (1 - weg(s, bis - aus, aus));
/** Stützstellen: [Zeit, Wert] */
export const bahn = (s: number, p: [number, number][], weich: boolean | ((x: number) => number) = true) => interpolate(s, p.map((q) => q[0]), p.map((q) => q[1]), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: typeof weich === 'function' ? weich : weich ? SANFT : undefined});
export const zahl = (n: number, st = 0) => n.toLocaleString('de-DE', {minimumFractionDigits: st, maximumFractionDigits: st});
export const n = (k: number) => Array.from({length: Math.max(0, Math.floor(k))}, (_, i) => i);

export type Klang = [name: string, ab: number, v: number, rate?: number];
/** STIMME erst einsetzen, wenn die Rechte geklärt sind (config/kanal-tonrechte.json). Dann mit = true und Musik unter der Sprache */
export const Tonspur: React.FC<{slug: string; worte: Wort[]; ende: number; klaenge: Klang[]; felder: Feld[]; mit?: boolean}> = ({slug, worte, ende, klaenge, felder, mit = false}) => {
  const {fps} = useVideoConfig(), a = (x: string) => staticFile(`reels/${slug}/${x}.wav`), aus = (s: number) => 1 - c((s - ende - 0.8) / 0.8), V = mit ? 0.5 : 1;
  return <>
    {mit && <Audio src={a('voiceover')} />}
    <Audio src={a('musik')} volume={(f) => musikVerlauf(f / fps, mit ? worte : [], felder.map((x) => ({...x, unter: mit ? 0.05 : x.unter ?? 0.36, frei: mit ? 0.14 : x.frei ?? 0.42}))) * aus(f / fps)} />
    {klaenge.map(([x, ab, v, r = 1], i) => <Sequence key={i} from={Math.max(0, Math.round(ab * fps))} layout="none"><Audio src={a(x)} volume={(f) => v * V * aus(Math.max(0, ab) + f / fps)} playbackRate={r} /></Sequence>)}
  </>;
};
