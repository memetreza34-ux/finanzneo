import React from 'react';
import {interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {FONT} from '../brand/fonts';
import {FARBE, SANFT} from './kern';

// BEWEGUNGS-BAUSTEINE „Motion Graphics“ (seit 21.12.2026, Muster out/fxtest/muster-welten.mp4). Anleitung: docs/FINANZNEO-SHORTS-STIL.md, Abschnitt „Welten und Bewegung“.
// Kamera · Schwenk · Springtext · Flugbahn · Funken · Wegflug · Objekt3D. Alles in Sekunden (s = Zeit im Short).
const kl = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const OUT = '#0B1F16';

// ─── Kamera: eine durchgehende Welt, die Kamera fährt und zoomt ───────────────────────────────────────────
export type KameraPunkt = {t: number; x: number; y: number; z: number};
/** Kamera-Fahrt durch Punkte. x/y = Weltpunkt in der Bildmitte (540, mitteY), z = Zoom. Gibt den SVG-transform zurück. */
export const kamera = (s: number, punkte: KameraPunkt[], mitteY = 1000) => {
  const ts = punkte.map((p) => p.t), o = {...kl, easing: SANFT};
  const x = interpolate(s, ts, punkte.map((p) => p.x), o), y = interpolate(s, ts, punkte.map((p) => p.y), o), z = interpolate(s, ts, punkte.map((p) => p.z), o);
  return `translate(540 ${mitteY}) scale(${z}) translate(${-x} ${-y})`;
};

// ─── Schwenk: harter Reißschwenk zwischen zwei Welten (statt Schnitt) ─────────────────────────────────────
/** Versatz in px für die alte (raus) und die neue Szene (rein). richtung 1 = nach links weg, -1 = nach rechts, 'hoch' über y. */
export const schwenk = (s: number, bei: number, dauer = 0.4) => {
  const w = interpolate(s, [bei, bei + dauer], [0, 1], {...kl, easing: (v) => v * v * (3 - 2 * v)});
  return {raus: -w * 1300, rein: (1 - w) * 1300, w, sichtbarAlt: s < bei + dauer, sichtbarNeu: s > bei};
};
export const Schwenk: React.FC<{s: number; bei: number; dauer?: number; richtung?: 'links' | 'rechts' | 'hoch' | 'runter'; alt: React.ReactNode; neu: React.ReactNode}> = ({s, bei, dauer = 0.4, richtung = 'links', alt, neu}) => {
  const {raus, rein, sichtbarAlt, sichtbarNeu} = schwenk(s, bei, dauer);
  const ax = richtung === 'links' ? 1 : richtung === 'rechts' ? -1 : 0, ay = richtung === 'hoch' ? 1.48 : richtung === 'runter' ? -1.48 : 0;
  const blur = Math.min(14, Math.abs(Math.sin(Math.min(1, Math.max(0, (s - bei) / dauer)) * Math.PI)) * 14);
  const st = (v: number): React.CSSProperties => ({position: 'absolute', inset: 0, translate: `${v * ax}px ${v * ay}px`, filter: blur > 0.5 ? `blur(${blur}px)` : undefined});
  return <>{sichtbarAlt && <div style={st(raus)}>{alt}</div>}{sichtbarNeu && <div style={st(rein)}>{neu}</div>}</>;
};

// ─── Springtext: jeder Buchstabe springt einzeln mit Feder herein ─────────────────────────────────────────
export const Springtext: React.FC<{text: string; ab: number; bis?: number; y: number; farbe?: string; groesse?: number; art?: 'feder' | 'fall' | 'dreh'}> = ({text, ab, bis = 999, y, farbe = FARBE.weiss, groesse = 150, art = 'feder'}) => {
  const f = useCurrentFrame(), {fps} = useVideoConfig(), s = f / fps;
  const raus = interpolate(s, [bis, bis + 0.3], [0, 1], kl);
  if (s < ab || raus >= 1) return null;
  return (
    <div style={{position: 'absolute', top: y, left: 0, width: 1080, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, fontSize: groesse, letterSpacing: '-0.04em', color: farbe, whiteSpace: 'pre', textShadow: '0 6px 24px rgba(0,0,0,0.35)'}}>
      {text.split('').map((ch, i) => {
        const k = spring({frame: f - (ab * fps + i * 2), fps, config: {damping: 11, stiffness: 160, mass: 0.6}});
        const tr = art === 'fall' ? `0 ${(1 - k) * -260 - raus * 200}px` : `0 ${(1 - k) * 140 - raus * 200 * (1 + i * 0.1)}px`;
        const rot = art === 'dreh' ? (1 - k) * 180 : (1 - k) * (i % 2 ? 25 : -25);
        return <span key={i} style={{display: 'inline-block', translate: tr, rotate: `${rot}deg`, scale: String(0.3 + 0.7 * k), opacity: Math.min(1, k * 2) * (1 - raus)}}>{ch}</span>;
      })}
    </div>
  );
};

// ─── Flugbahn: Dinge fliegen im Bogen von A nach B, mit Nachbildern ───────────────────────────────────────
const bez = (a: number, b: number, c: number, k: number) => (1 - k) * (1 - k) * a + 2 * (1 - k) * k * b + k * k * c;
/** anzahl Stück fliegen nacheinander (abstand s) von → nach, hoehe = wie hoch der Bogen (px über der höheren Seite). Kinder = ein Stück, Mitte = 0,0. */
export const Flugbahn: React.FC<{s: number; ab: number; von: [number, number]; nach: [number, number]; dauer?: number; anzahl?: number; abstand?: number; hoehe?: number; schweif?: boolean; dreh?: number; children: React.ReactNode}> = ({s, ab, von, nach, dauer = 0.9, anzahl = 1, abstand = 0.2, hoehe = 400, schweif = true, dreh = 360, children}) => (
  <g>
    {new Array(anzahl).fill(0).map((_, i) => (schweif ? [0, 0.04, 0.08, 0.12] : [0]).map((spur, j) => {
      const k = interpolate(s - spur, [ab + i * abstand, ab + i * abstand + dauer], [0, 1], {...kl, easing: SANFT});
      if (k <= 0 || k >= 1) return null;
      const mx = (von[0] + nach[0]) / 2 + (i - anzahl / 2) * 30, my = Math.min(von[1], nach[1]) - hoehe - i * 30;
      return <g key={`${i}-${j}`} transform={`translate(${bez(von[0], mx, nach[0], k)} ${bez(von[1], my, nach[1], k)}) rotate(${k * dreh + i * 30}) scale(${1 - j * 0.15})`} opacity={j ? 0.35 / j : 1}>{children}</g>;
    }))}
  </g>
);
/** Ein Geldschein als Flugstück (140 × 76) */
export const Schein: React.FC<{wert?: string}> = ({wert = '€'}) => (
  <g><rect x={-70} y={-38} width={140} height={76} rx={8} fill="#7FD9A8" stroke={OUT} strokeWidth={5} /><circle r={20} fill="none" stroke={OUT} strokeWidth={4} /><text y={9} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={24} fill={OUT}>{wert}</text></g>
);
/** Eine Münze als Flugstück (Ø 70) */
export const Taler: React.FC = () => (
  <g><circle r={35} fill="#FFC25A" stroke={OUT} strokeWidth={5} /><circle r={24} fill="none" stroke="#C98A1E" strokeWidth={4} /><text y={11} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill="#8A5A0A">€</text></g>
);

// ─── Partikel ────────────────────────────────────────────────────────────────────────────────────────────
/** Funken-Kranz bei einem Klick oder Aufprall */
export const Funken: React.FC<{s: number; ab: number; x: number; y: number; n?: number; groesse?: number; farben?: string[]}> = ({s, ab, x, y, n = 12, groesse = 1, farben = [FARBE.neon, '#FFD36A']}) => {
  const k = interpolate(s, [ab, ab + 0.6], [0, 1], {...kl, easing: (v) => 1 - (1 - v) ** 3});
  if (s < ab || k >= 1) return null;
  return <g>{new Array(n).fill(0).map((_, i) => { const a = (i / n) * Math.PI * 2; return <path key={i} d={`M${x + Math.cos(a) * (50 + 150 * k) * groesse} ${y + Math.sin(a) * (40 + 120 * k) * groesse} l${Math.cos(a) * 40 * (1 - k) * groesse} ${Math.sin(a) * 40 * (1 - k) * groesse}`} stroke={farben[i % farben.length]} strokeWidth={10 * groesse} strokeLinecap="round" opacity={1 - k} />; })}</g>;
};
/** Viele Teile fliegen weg und fallen (Blätter, Konfetti, Scheine). von–bis = Zeitraum, in dem sie starten. Kinder = ein Teil. */
export const Wegflug: React.FC<{s: number; von: number; bis: number; x: number; y: number; n?: number; seed?: string; weite?: number; children: React.ReactNode}> = ({s, von, bis, x, y, n = 10, seed = 'w', weite = 1, children}) => (
  <g>{new Array(n).fill(0).map((_, i) => {
    const t0 = von + (i / n) * (bis - von), d = s - t0;
    if (d < 0 || d > 1.4) return null;
    const vx = (i % 2 ? 1 : -1) * (400 + random(`${seed}x${i}`) * 400) * weite, vy = -300 - random(`${seed}y${i}`) * 300;
    return <g key={i} transform={`translate(${x + vx * d} ${y + vy * d + 900 * d * d}) rotate(${d * (random(`${seed}r${i}`) - 0.5) * 700})`} opacity={1 - d / 1.4}>{children}</g>;
  })}</g>
);
/** Konfetti-Regen von oben (für den Schluss oder einen Gewinn) */
export const Konfetti: React.FC<{s: number; ab: number; n?: number; farben?: string[]}> = ({s, ab, n = 40, farben = [FARBE.neon, '#FFD36A', '#FF7AA8', '#6FC3FF', FARBE.weiss]}) => (
  <g>{s > ab && new Array(n).fill(0).map((_, i) => {
    const d = s - ab - random(`kf${i}`) * 0.6; if (d < 0) return null;
    const x = random(`kx${i}`) * 1080 + Math.sin(d * 3 + i) * 40, y = -40 + d * (420 + random(`kv${i}`) * 300);
    return y > 1960 ? null : <rect key={i} x={x} y={y} width={18} height={10} rx={2} fill={farben[i % farben.length]} transform={`rotate(${d * 400 + i * 30} ${x + 9} ${y + 5})`} />;
  })}</g>
);

// ─── Objekt3D: echtes 3D-Objekt, fällt mit Feder, dreht sich, Licht in Kanalfarbe ─────────────────────────
export type Art3D = 'paket' | 'muenze' | 'karte' | 'tresor' | 'wuerfel';
/** Liegt als Ebene über/unter den SVG-Motiven (ganzes Bild). x/y = Weltposition in 3D (x 0 = Mitte, 1 ≈ 440 px nach rechts; y = Unterkante, −0,68 = steht auf der Neon-Linie, in jeder Größe) */
export const Objekt3D: React.FC<{art: Art3D; ab?: number; x?: number; y?: number; groesse?: number; farbe?: string; dreh?: number; fall?: boolean; gesicht?: boolean}> = ({art, ab = 0, x = 0, y = -0.68, groesse = 1, farbe, dreh = 0.35, fall = true, gesicht = true}) => {
  const f = useCurrentFrame(), {fps, width, height} = useVideoConfig(), s = f / fps;
  if (s < ab) return null;
  const k = fall ? spring({frame: f - ab * fps, fps, config: {damping: 9, stiffness: 90, mass: 1.1}}) : 1;
  const quetsch = 1 - Math.max(0, Math.sin(Math.min(1, Math.max(0, (s - ab - 0.75) / 0.35)) * Math.PI)) * (fall ? 0.12 : 0);
  const HALB: Record<Art3D, number> = {paket: 0.675, muenze: 1, karte: 0.75, tresor: 0.95, wuerfel: 0.7};
  const g = groesse * 0.62, mitte = y + HALB[art] * g, rot: [number, number, number] = [0.3 + (1 - k) * 2.2, (1 - k) * 5.5 + (s - ab) * dreh, (1 - k) * 0.8];
  const yy = Math.max(mitte - 0.02 * groesse, interpolate(k, [0, 1], [mitte + 5.5, mitte])); // nie unter die Linie
  const Augen = ({z, yo = 0.12}: {z: number; yo?: number}) => gesicht ? <>{[-0.3, 0.3].map((ax) => <mesh key={ax} position={[ax, yo, z]}><circleGeometry args={[0.1, 24]} /><meshBasicMaterial color="#111" /></mesh>)}</> : null;
  return (
    <ThreeCanvas width={width} height={height} camera={{position: [0, 0.4, 6], fov: 40}} style={{position: 'absolute', inset: 0}}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 5, 4]} intensity={2.2} />
      <pointLight position={[-3, 1, 3]} intensity={18} color={FARBE.neon} />
      <group position={[x, yy, 0]} rotation={rot} scale={[g / Math.sqrt(quetsch), g * quetsch, g / Math.sqrt(quetsch)]}>
        {art === 'paket' && <>
          <mesh><boxGeometry args={[1.9, 1.35, 1.5]} /><meshStandardMaterial color={farbe ?? '#C27C45'} roughness={0.85} /></mesh>
          <mesh position={[0, 0.676, 0]}><boxGeometry args={[0.38, 0.01, 1.52]} /><meshStandardMaterial color="#F1D9A6" /></mesh>
          <mesh position={[0, 0, 0.752]}><boxGeometry args={[0.38, 1.36, 0.01]} /><meshStandardMaterial color="#F1D9A6" /></mesh>
          {gesicht && [-0.55, 0.05].map((ax) => <mesh key={ax} position={[ax, 0.15, 0.758]}><circleGeometry args={[0.11, 24]} /><meshBasicMaterial color="#111" /></mesh>)}
        </>}
        {art === 'muenze' && <>
          <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1, 1, 0.22, 48]} /><meshStandardMaterial color={farbe ?? '#F4B83A'} metalness={0.75} roughness={0.3} /></mesh>
          <mesh position={[0, 0, 0.112]}><ringGeometry args={[0.72, 0.84, 48]} /><meshStandardMaterial color="#C98A1E" metalness={0.6} roughness={0.35} /></mesh>
          <Augen z={0.115} yo={0.15} />
        </>}
        {art === 'karte' && <>
          <mesh><boxGeometry args={[2.4, 1.5, 0.06]} /><meshStandardMaterial color={farbe ?? '#1F9E66'} metalness={0.3} roughness={0.4} /></mesh>
          <mesh position={[-0.7, 0.15, 0.035]}><boxGeometry args={[0.45, 0.35, 0.01]} /><meshStandardMaterial color="#E8C35A" metalness={0.8} roughness={0.25} /></mesh>
          <mesh position={[0.1, -0.45, 0.035]}><boxGeometry args={[1.8, 0.12, 0.01]} /><meshStandardMaterial color="#0B3A26" /></mesh>
        </>}
        {art === 'tresor' && <>
          <mesh><boxGeometry args={[1.7, 1.9, 1.5]} /><meshStandardMaterial color={farbe ?? '#5E6B73'} metalness={0.7} roughness={0.35} /></mesh>
          <mesh position={[0, 0, 0.76]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.42, 0.42, 0.08, 40]} /><meshStandardMaterial color="#C9D2D8" metalness={0.9} roughness={0.2} /></mesh>
          {[0, 1, 2, 3].map((i) => <mesh key={i} position={[0, 0, 0.82]} rotation={[0, 0, i * Math.PI / 4 + (s - ab) * 2]}><boxGeometry args={[0.9, 0.07, 0.05]} /><meshStandardMaterial color="#2B3238" /></mesh>)}
        </>}
        {art === 'wuerfel' && <>
          <mesh><boxGeometry args={[1.4, 1.4, 1.4]} /><meshStandardMaterial color={farbe ?? FARBE.weiss} roughness={0.5} /></mesh>
          <Augen z={0.705} />
        </>}
      </group>
    </ThreeCanvas>
  );
};
