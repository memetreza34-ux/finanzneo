import React from 'react';
import * as THREE from 'three';
import {c, lauf, mix, rein, schwung} from '../../../src/shorts/kern';
import {Kam, Optik} from './buehne';
import {Buch, Bueros, E3, FARBE, Figur, Flugzeug, G, Halle, inter, K3, Kugel, Laeden, Liegt, malen, Menge, Muenze, ORT, Parkhaus, Platte, S3, Steck, V3, W3, Werkbank, Zettel} from './bau';
import {F3, Sonne, Viele} from './teile';

// SZENEN. Eine Werkbank, ein Modellflughafen. Wir ziehen Teile heraus und stecken sie wieder ein. T = Zeitpunkte aus der Sprechspur (Short.tsx)
export type Zeitplan = Record<'alles' | 'laeden' | 'park' | 'buero' | 'start' | 'hebt' | 'buch' | 'heisst' | 'zahl' | 'zins' | 'steuer' | 'nennt' | 'ohne' | 'fehlt' | 'drittel' | 'gast' | 'nicht' | 'drei' | 'neunund' | 'koepfe' | 'also' | 'ein' | 'weg' | 'regale' | 'parkhaus' | 'laden' | 'wartet' | 'keiner' | 'gut' | 'aber' | 'wegwollen' | 'ende', number>;
type Halt = [number, V3, V3, number];
const fahrt = (s: number, h: Halt[], hoch = 0.2): Kam => { let i = 0; while (i < h.length - 2 && s >= h[i + 1][0]) i++; const a = h[i], b = h[Math.min(i + 1, h.length - 1)], k = b[0] > a[0] ? lauf(s, a[0], b[0], 0, 1) : 1, m = (x: V3, y: V3) => x.map((q, j) => mix(q, y[j], k)) as V3; return {pos: m(a[1], b[1]), ziel: m(a[2], b[2]), fov: mix(a[3], b[3], k), hoch}; };
export type Szenenbild = {kam: Kam; optik: Optik; himmel: string; bild: React.ReactNode};
const HIMMEL = '#2A4768', OPTIK: Optik = {linie: 5, linieFern: 2.4, fern: [45, 90], tusche: '#0B1424', vignette: 0.34, ao: 0.7, aoRadius: 0.6, glut: 0.5};
const n = (k: number) => new Array(k).fill(0).map((_, i) => i);
const wackel = (i: number) => { const x = Math.sin(i * 91.7 + 1.3) * 43758.5; return x - Math.floor(x); };
const Licht: React.FC<{nach?: V3; feld?: number}> = ({nach = [0, 0, 0], feld = 13}) => <><hemisphereLight args={['#CFE2F5', '#9A7A60', 1.6]} /><Sonne von={[nach[0] + 9, 17, nach[2] + 7]} nach={nach} feld={feld} i={2.6} f="#FFE6BE" karte={4096} /></>;

// ─── Das ganze Modell ─────────────────────────────────────────────────────────────────────────────────────────────────
type Stand = {l?: number; p?: number; b?: number; flug?: number; flieger?: [number, number, number, number][]; wo?: number; wb?: number; schranke?: number; kram?: boolean; faden?: boolean};
/** Hubhöhen der drei Teile und der Flugzeuge. Flieger am Gate: [x, z, Drehung, Farbe] */
const FL = ['#F0603F', '#2F7FC4', '#F0B43A'];
const Modell: React.FC<Stand & {children?: React.ReactNode}> = ({l = 0, p = 0, b = 0, flug = 0, flieger = [[-3, 4.1, 90, 0], [3, 4.1, 90, 1]], wo = 0, wb = 0, schranke, kram, faden = true, children}) => <group><Werkbank kram={kram} /><Platte /><Halle />
  {l < 21 && <Steck p={ORT.laeden} b={10.3} t={1.6} h={l} w={wo} faden={faden}><Laeden /></Steck>}{p < 21 && <Steck p={ORT.parken} b={4.8} t={3.4} h={p} faden={faden}><Parkhaus schranke={schranke} /></Steck>}{b < 21 && <Steck p={ORT.buero} b={4.6} t={3.4} h={b} w={wb} faden={faden}><Bueros /></Steck>}
  {flug < 24 && flieger.map(([x, z, w, f], i) => <Flugzeug key={i} p={[x, 0.46 + Math.max(0, flug - i * 0.9), z]} d={[0, w + Math.max(0, flug - i) * 3, 0]} s={0.7} f={FL[f]} faden={flug > 0.02} />)}{children}</group>;
/** Teil lösen: kurzer Ruck, dann zügig hoch */
const zieh = (s: number, ab: number, hoehe = 21, d = 1.15) => 0.34 * rein(s, ab, 0.22) + (s > ab + 0.24 ? (hoehe - 0.34) * lauf(s, ab + 0.24, ab + 0.24 + d, 0, 1, (x) => x * x * (1.6 - 0.6 * x)) : 0);
/** Teil einstecken: von oben, letzter Rest mit Klack */
const steck = (s: number, ziel: number, d = 0.75) => 21 * (1 - lauf(s, ziel - d, ziel, 0, 1, (x) => 1 - (1 - x) ** 2.4));

/** Bei „alles weg“ rucken alle drei Teile aus ihren Löchern und bleiben locker hängen */
const LOSE = 0.34, ruck = (s: number, ab: number) => LOSE * schwung(s, ab);
export const anfang = (s: number, T: Zeitplan): Szenenbild => ({himmel: HIMMEL, optik: {...OPTIK, fokus: 20, blende: 5},
  kam: fahrt(s, [[-0.8, [-7.5, 5.2, 16.5], [-0.8, 0.9, 1.6], 40], [T.laeden - 0.3, [-3.2, 12.5, 24], [0, 0.6, -0.8], 40], [99, [-3.2, 12.5, 24], [0, 0.6, -0.8], 40]]),
  bild: <><Licht /><Modell l={ruck(s, T.alles)} p={ruck(s, T.alles + 0.22)} b={ruck(s, T.alles + 0.44)}><Flugzeug p={[-9.5 + s * 1.9, 0.46, 8]} s={0.7} f="#F0B43A" /></Modell></>});
export const ladenWeg = (s: number, T: Zeitplan): Szenenbild => ({himmel: HIMMEL, optik: {...OPTIK, fokus: 10, blende: 6, linie: 6},
  kam: fahrt(s, [[T.laeden - 0.8, [-3.6, 1.7, 9.6], [-1.6, 0.9, 0.7], 40], [T.laeden + 1.5, [-2.8, 3.1, 9.4], [-0.6, 1.3, 0.4], 42]]),
  bild: <><Licht nach={[-1, 0, 1]} feld={9} /><Modell l={Math.max(LOSE, zieh(s, T.laeden - 0.05, 21, 1.3))} p={LOSE} b={LOSE} wo={Math.sin((s - T.laeden) * 5) * 1.6 * c((s - T.laeden) * 3)} flieger={[[3, 4.1, 90, 1]]} /></>});
export const parkWeg = (s: number, T: Zeitplan): Szenenbild => { const h = Math.max(LOSE, zieh(s, T.park - 0.05, 21, 1.2)), f = s - T.park - 0.35; return {himmel: HIMMEL, optik: {...OPTIK, fokus: 9, blende: 6, linie: 6},
  kam: fahrt(s, [[T.park - 0.6, [-12.4, 2.8, -9.4], [-3.4, 1.3, -5], 42], [T.park + 1.4, [-12.6, 4.2, -7.4], [-3.4, 1.7, -5], 42]]),
  bild: <><Licht nach={[-3.3, 0, -4]} feld={8} /><Modell l={30} p={h} b={LOSE} flieger={[]}>
    {/* ein Auto ist nicht angeklebt */}{f > 0 && <G p={[-5.9 - Math.min(f, 0.6) * 0.5, Math.max(0.03, 2.6 - 7 * f * f), -6.2]} d={[0, 100, f < 0.6 ? f * 600 : 0]} g={1.15}><K3 m={[0.62, 0.15, 0.3]} r={0.05} p={[0, 0.13, 0]} f="#D8392F" s={{lack: 0.6}} /><K3 m={[0.34, 0.14, 0.26]} r={0.05} p={[-0.03, 0.25, 0]} f="#24364C" />{[-0.18, 0.18].flatMap((x) => [-0.14, 0.14].map((z) => <W3 key={`${x}${z}`} achse="z" r={0.065} l={0.05} p={[x, 0.065, z]} f="#1D2530" />))}</G>}</Modell></>}; };
export const bueroWeg = (s: number, T: Zeitplan): Szenenbild => ({himmel: HIMMEL, optik: {...OPTIK, fokus: 17, blende: 4},
  kam: fahrt(s, [[T.buero - 0.5, [6.5, 15.5, 7.5], [1.6, 0, -4], 40], [T.start - 0.4, [2.5, 21, 14], [0, 0, -1.6], 40]]),
  bild: <><Licht /><Modell l={30} p={30} b={Math.max(LOSE, zieh(s, T.buero - 0.05, 21, 1.1))} wb={Math.sin((s - T.buero) * 6) * 2 * c((s - T.buero) * 3)} /></>});
export const start = (s: number, T: Zeitplan): Szenenbild => { const k = s - (T.start - 0.4), x = -6.4 + 0.9 * k + 0.4 * k * k, hub = Math.max(0, s - T.hebt + 0.75), y = 0.46 + hub * hub * 1.35; return {himmel: HIMMEL, optik: {...OPTIK, fokus: 8, blende: 6, linie: 6.5},
  kam: {pos: [mix(-1.6, 2.2, c(k / 6)), 1.25, 14.6], ziel: [x * 0.94 + 0.9, mix(1.2, 1.2 + (y - 0.46) * 0.8, lauf(s, T.hebt - 0.4, T.hebt + 0.6, 0, 1)), 7], fov: 48, hoch: 0.2, roll: mix(0, -4, lauf(s, T.hebt - 0.5, T.hebt + 1, 0, 1))},
  bild: <><Licht nach={[0, 0, 4]} feld={11} /><Modell l={30} p={30} b={30} kram={false}><Flugzeug p={[x, y, 8]} d={[0, 0, Math.min(17, hub * 15)]} s={0.8} f="#F0B43A" /></Modell></>}; };

// ─── Die Bücher: 100 Messingklötze = 933,7 Mio. €, 31 davon hängen an Läden, Parken, Mieten ──────────────────────────────
const KL = 0.6, klotz = (i: number): V3 => [-2.65 + (i % 10) * KL, 0.14, -2.5 + Math.floor(i / 10) * KL];
export const buecher = (s: number, T: Zeitplan): Szenenbild => {
  const da = (i: number) => T.zahl - 1.6 + i * 0.024, h = s > T.fehlt - 0.35 ? zieh(s, T.fehlt - 0.35, 15, 1.7) : 0, warm = lauf(s, T.ohne + 0.1, T.ohne + 0.5, 0, 1), haus = (z: number) => 12 * (1 - lauf(s, z - 0.6, z, 0, 1, (x) => 1 - (1 - x) ** 2.4)) + h + 0.35;
  const mess = n(100).filter((i) => s > da(i) - 0.02 && (h < 14.5 || i < 69)), an = new THREE.Color(FARBE.gold), rot = new THREE.Color(FARBE.koralle), loch = h > 1;
  return {himmel: HIMMEL, optik: {...OPTIK, fokus: 17, blende: 3, linie: 5},
    kam: fahrt(s, [[T.buch - 0.8, [-7.5, 7.5, 10.5], [-1.8, 0, 0.2], 44], [T.zahl - 1.2, [0.7, 16, 10.4], [0.05, 0, 0.1], 44], [T.zins - 0.9, [0.9, 15.2, 11], [0.05, 0, 0.2], 44], [T.zins + 0.1, [-3.5, 20.6, 15.9], [-3.6, 0, 0.3], 46], [T.steuer + 0.7, [-3.6, 20.2, 16.2], [-3.6, 0, 0.3], 46], [T.ohne - 0.2, [0, 13.6, 13.4], [0.05, 0.3, 0.2], 44], [T.drittel + 0.7, [-1.4, 15, 12], [0.05, 0.2, 0.2], 44]], lauf(s, T.zahl - 2.2, T.zahl - 1.2, 0.2, 0.02)),
    bild: <><Licht feld={11} /><Werkbank kram={false} /><Buch auf={lauf(s, T.buch - 0.55, T.buch + 0.55, 0, 1)} />
      <Viele key={mess.length} name="klotz" g={() => new THREE.BoxGeometry(0.54, 0.4, 0.54)} f="#FFFFFF" s={{metall: 0.55}} orte={mess.map((i) => { const [x, y, z] = klotz(i), w = i >= 69, q = 1 - c((s - da(i)) / 0.3); return {p: [x, y + q * q * 5 + (w ? h : 0), z], d: [0, q * 50, 0], f: `#${an.clone().lerp(rot, w ? warm : 0).getHexString()}`}; })} />
      {/* die Maschine von eben setzt auf der leeren Seite auf und rollt weiter */}{s > T.heisst - 1.2 && s < T.zahl - 0.9 && (() => { const k = lauf(s, T.heisst - 1.2, T.zahl - 1.0, 0, 1, (q) => q), q = Math.max(0, 0.34 - k) / 0.34; return <Flugzeug p={[mix(-9.5, 10, k), 0.42 + q * q * 5, mix(2.6, -0.8, k)]} d={[0, 10, -10 * q]} s={0.78} f="#F0B43A" />; })()}
      {loch && n(31).map((k) => { const [x, , z] = klotz(69 + k); return <K3 key={k} m={[0.5, 0.012, 0.5]} r={0} p={[x, -0.062, z]} f="#E3B9A4" linie={false} />; })}
      {s > T.ohne - 0.6 && h < 14.5 && <><G p={[-1.35, haus(T.ohne + 0.45), 2.5]} g={0.31}><Steck p={[0, 0, 0]} b={10.3} t={1.6} h={0} faden={false}><Laeden /></Steck></G><G p={[1.1, haus(T.ohne + 0.9), 2.4]} g={0.31}><Steck p={[0, 0, 0]} b={4.8} t={3.4} h={0} faden={false}><Parkhaus /></Steck></G><G p={[2.6, haus(T.ohne + 1.4), 2.4]} g={0.3}><Steck p={[0, 0, 0]} b={4.6} t={3.4} h={0} faden={false}><Bueros /></Steck></G>
        {h > 0.02 && [-2.7, 0, 1.1, 2.6].map((x) => <S3 key={x} a={[x, h + 0.4, 2.4]} b={[x, 40, 2.4]} r={0.02} f="#F4F7FB" linie={false} schatten={false} />)}</>}
      {s > T.zins - 0.6 && ([['Zinsen', T.zins, -6.45, -1.6, 7, '#A9D8F0'], ['Steuern', T.steuer, -6.4, 1.7, -5, '#F5D76E']] as [string, number, number, number, number, string][]).map(([x, z, a, b, w, f]) => <Zettel key={x} text={x} f={f} p={[a - 7 * (1 - rein(s, z - 0.15, 0.5)), 0.0, b]} d={[0, w, 0]} />)}</>};
};

// ─── Der einzelne Gast und die vielen ─────────────────────────────────────────────────────────────────────────────────
export const GELD: [string, V3, number][] = [['2', [0.95, 0.05, 0.35], 0], ['1', [1.62, 0.05, -0.35], 0.32], ['20', [0.58, 0.05, 1.32], 0.75], ['5', [1.87, 0.05, 0.56], 1.0], ['2c', [1.42, 0.05, 1.42], 1.22], ['2c', [2.44, 0.05, -0.16], 1.42]];
export const gast = (s: number, T: Zeitplan): Szenenbild => {
  const auf = lauf(s, T.koepfe - 1.35, T.koepfe + 1.5, 0, 1), viele = s > T.koepfe - 1.7, wand = (i: number) => Math.abs(Math.sin(s * 6 + i * 1.9)) * 0.09;
  const orte = n(1023).map((i) => ({r: Math.floor(i / 33) - 6, q: (i % 33) - 16})).filter(({r, q}) => !(r > -3 && r < 2 && q > -1 && q < 4)).map(({r, q}, i) => ({x: q * 1.05 + (wackel(i) - 0.5) * 0.4, y: wand(i), z: -r * 1.25 + (wackel(i + 500) - 0.5) * 0.4}));
  return {himmel: HIMMEL, optik: {...OPTIK, fokus: mix(4.6, 24, auf), blende: mix(6, 2, auf), linie: mix(7, 3.4, auf), aoRadius: 0.35},
    kam: fahrt(s, [[T.gast - 0.6, [-1.5, 0.95, 4.4], [0.15, 0.52, 0], 40], [T.nicht + 0.7, [-0.5, 1.5, 4.9], [0.6, 0.42, 0], 40], [T.drei - 0.3, [0.5, 3.2, 6.3], [0.92, 0.2, 0.35], 42], [T.koepfe - 1.35, [0.4, 3.5, 6.5], [0.92, 0.15, 0.35], 42], [T.koepfe + 1.5, [-3, 14, 17], [0, 0, -5], 42], [99, [-3, 14, 17], [0, 0, -5], 42]]),
    bild: <><Licht nach={[0, 0, viele ? -6 : 0]} feld={viele ? mix(5, 19, auf) : 4} /><F3 b={90} h={90} p={[0, -0.04, -10]} d={[-90, 0, 0]} f="#22608F" linie={false} /><Raster />{!viele && <G p={[1.2, -0.04, -6.4]} g={2.9}><K3 m={[10.4, 0.1, 1.7]} r={0.02} p={[0, 0.06, 0]} f={FARBE.holz} /><Laeden /></G>}
      <Figur p={[0, viele ? wand(3) : 0, 0]} d={[0, lauf(s, T.nicht - 0.2, T.nicht + 0.5, -14, 24), 0]} {...{jacke: '#F0B43A', art: 'muetze', koffer: '#2F7FC4'}} arm={lauf(s, T.nicht - 0.4, T.nicht + 0.3, 0, 60)} lid={Math.abs(s - T.gast - 1.1) < 0.07 || Math.abs(s - T.drei - 0.9) < 0.07 ? 1 : 0} blick={lauf(s, T.nicht, T.nicht + 0.4, 0, 14)} />
      {GELD.map(([a, [x, y, z], ab], i) => { const q = s - (T.drei - 0.1 + ab); return q > -0.35 && <Muenze key={i} art={a} g={0.95} p={[x, y + (q < 0 ? 26 * q * q : 0.16 * Math.abs(Math.sin(q * 14)) * Math.exp(-q * 9)), z]} d={[q < 0 ? q * 160 : 0, [8, -12, 15, -6, 20, -14][i], 0]} />; })}
      {viele && <Menge name="koepfe" orte={orte.map((o) => ({...o, z: o.z - 24 * (1 - lauf(s, T.koepfe - 1.7, T.koepfe - 0.3, 0, 1, (x) => 1 - (1 - x) ** 3)) * (o.z > 0 ? -1 : 1)}))} />}</>};
};
const Raster = () => <><Viele name="rx" g={() => new THREE.BoxGeometry(80, 0.004, 0.02)} f="#6FA3CF" linie={false} schatten={false} orte={n(40).map((i) => ({p: [0, -0.036, 10 - i * 1.5] as V3}))} /><Viele name="rz" g={() => new THREE.BoxGeometry(0.02, 0.004, 80)} f="#6FA3CF" linie={false} schatten={false} orte={n(40).map((i) => ({p: [-30 + i * 1.5, -0.036, -20] as V3}))} /></>;

// ─── Rückwärts: Gebäude rein, Flugzeuge raus ───────────────────────────────────────────────────────────────────────────
export const zurueck = (s: number, T: Zeitplan): Szenenbild => ({himmel: HIMMEL, optik: {...OPTIK, fokus: 22, blende: 4},
  kam: fahrt(s, [[T.also - 0.5, [7.5, 11.5, 22.5], [0.3, 0.8, -1], 40], [T.weg - 1.1, [4.5, 10.5, 21.5], [0, 0.9, -0.6], 40], [T.weg + 1.2, [-2.5, 6.8, 18.5], [0, 1.6, 1], 42]]),
  bild: <><Licht /><Modell l={steck(s, T.also + 0.75)} p={steck(s, T.also + 1.2)} b={steck(s, T.also + 1.65)} flug={s > T.weg - 0.75 ? zieh(s, T.weg - 0.75, 26, 1.7) : 0} /></>});
export const schrankeAuf = (s: number, T: Zeitplan): Szenenbild => ({himmel: HIMMEL, optik: {...OPTIK, fokus: 6, blende: 7, linie: 7},
  kam: fahrt(s, [[T.parkhaus - 0.5, [-3.6, 1.0, 3.0], [-2.7, 0.8, -4], 38], [T.laden, [-2.9, 0.95, 1.4], [-2.4, 0.85, -4], 38]]),
  bild: <><Licht nach={[-2.6, 0, -3.5]} feld={6} /><Werkbank kram={false} /><G p={[0, 0, 0]}><Platte /></G><Steck p={ORT.parken} b={4.8} t={3.4} h={0}><Parkhaus schranke={schwung(s, T.parkhaus + 0.35)} /></Steck></>});

// ─── Im Laden. Eigene Bauweise in Metern, damit nah alles stimmt ───────────────────────────────────────────────────────
const W2 = ['#F0603F', '#F0B43A', '#2F7FC4', '#F7EFDC', '#2E9C78', '#D65A8C', '#7D4FA8'];
const Regal: React.FC<{seite: number}> = ({seite}) => <G p={[seite * 1.95, 0, 0]} d={[0, -seite * 90, 0]}><K3 m={[4.6, 2.3, 0.06]} r={0} p={[0, 1.15, -0.02]} f="#E9C993" />{n(5).map((j) => <group key={j}><K3 m={[4.6, 0.04, 0.42]} r={0.005} p={[0, 0.16 + j * 0.46, 0.2]} f="#C08B4E" /><K3 m={[4.6, 0.055, 0.015]} r={0} p={[0, 0.16 + j * 0.46, 0.415]} f="#F7F9FA" linie={false} /></group>)}
  {n(5).flatMap((j) => n(17).map((k) => { const q = k + j * 17 + (seite > 0 ? 200 : 0), f = W2[Math.floor(wackel(q) * 7)], x = -2.16 + k * 0.27, y = 0.18 + j * 0.46, a = (j + Math.floor(k / 4)) % 4; return <G key={q} p={[x, y, 0.24]}>{a === 0 ? <><W3 r={0.06} l={0.2} p={[0, 0.1, 0]} f={f} s={{lack: 0.8}} /><W3 r={0.025} l={0.09} p={[0, 0.24, 0]} f="#2B3B55" /><K3 m={[0.075, 0.09, 0.01]} r={0} p={[0, 0.1, 0.06]} f="#F7EFDC" linie={false} /></> : a === 1 ? <E3 u={[[-0.1, 0], [0.1, 0], [0, 0.17]]} t={0.24} k={0.008} f={f} /> : a === 2 ? <><K3 m={[0.19, 0.25, 0.16]} r={0.01} p={[0, 0.125, 0]} f={f} /><K3 m={[0.12, 0.07, 0.005]} r={0} p={[0, 0.15, 0.082]} f="#FFFFFF" linie={false} /></> : <><Kugel p={[0, 0.1, 0]} r={[0.09, 0.1, 0.08]} f={f} /><Kugel p={[0, 0.24, 0]} r={0.068} f={f} />{[-1, 1].map((v) => <Kugel key={v} p={[v * 0.05, 0.3, 0]} r={0.026} f={f} />)}{[-1, 1].map((v) => <Kugel key={v} p={[v * 0.024, 0.25, 0.064]} r={0.009} f="#1C2433" linie={false} />)}</>}</G>; }))}</G>;
type InnenStand = {tuer: number; verk?: {blick?: number; lid?: number; arm?: number}; gast?: {p: V3; w: number; blick?: number} | null; flug?: number | null; rueck?: boolean};
const Innen: React.FC<InnenStand> = ({tuer, verk = {}, gast: g, flug = null, rueck}) => {
  const auf = malen('auf', 640, 220, (x) => { x.fillStyle = '#123A34'; x.fillRect(0, 0, 640, 220); inter(x, 900, 118, '#7DFFC4'); x.fillText('OFFEN', 320, 118); }), kasse = malen('kasse', 320, 140, (x) => { x.fillStyle = '#10261F'; x.fillRect(0, 0, 320, 140); inter(x, 900, 92, '#7DFFC4'); x.fillText('0,00 €', 160, 76); });
  const boden = malen('fliese', 512, 512, (x) => { x.fillStyle = '#D9DDDC'; x.fillRect(0, 0, 512, 512); x.strokeStyle = '#A9B4B8'; x.lineWidth = 5; for (const i of n(9)) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 512); x.moveTo(0, i * 64); x.lineTo(512, i * 64); x.stroke(); } });
  return <group>
    <hemisphereLight args={['#FFF3DC', '#A8947E', 1.85]} /><Sonne von={[1.8, 6.5, 2.2]} nach={[0, 0, 0.4]} feld={5.5} i={1.9} f="#FFE9C8" karte={4096} />
    <F3 b={12} h={12} p={[0, 0, 2]} d={[-90, 0, 0]} f="#FFFFFF" s={{karte: boden}} linie={false} /><Regal seite={-1} /><Regal seite={1} />
    {rueck && <group><K3 m={[4.2, 2.8, 0.06]} r={0} p={[0, 1.4, -2.75]} f="#E58A6B" />{[1.35, 1.8, 2.25].map((y) => <K3 key={y} m={[2.9, 0.04, 0.24]} r={0.005} p={[0, y, -2.6]} f="#C08B4E" />)}{n(30).map((i) => <W3 key={i} r={0.055} l={0.16 + wackel(i) * 0.12} p={[-1.32 + (i % 10) * 0.29, [1.35, 1.8, 2.25][Math.floor(i / 10)] + 0.11 + wackel(i) * 0.06, -2.58]} f={W2[Math.floor(wackel(i + 60) * 7)]} s={{lack: 0.7}} />)}</group>}
    {/* Decke mit Lichtbändern */}<K3 m={[4.2, 0.06, 5.4]} r={0} p={[0, 2.78, 0]} f="#E7E2D4" schatten={false} />{[-1, 1].map((v) => <K3 key={v} m={[0.12, 0.03, 4.6]} r={0} p={[v * 0.9, 2.73, 0]} f="#FFF3D0" s={{leucht: 1.5}} linie={false} />)}
    {/* Front mit Schiebetür */}{[-1, 1].map((v) => <group key={v}><K3 m={[0.1, 2.75, 0.12]} r={0.01} p={[v * 0.86, 1.37, 2.65]} f="#2B3B55" /><K3 m={[1.1, 2.3, 0.03]} r={0} p={[v * 1.45, 1.2, 2.65]} f="#BFE3F2" s={{o: 0.22}} /><G p={[v * (0.4 + tuer * 0.72), 1.12, 2.58]}><K3 m={[0.78, 2.2, 0.025]} r={0} f="#BFE3F2" s={{o: 0.28}} /><K3 m={[0.05, 2.2, 0.05]} r={0} p={[-v * 0.37, 0, 0]} f="#C8D2DA" /><K3 m={[0.05, 2.2, 0.05]} r={0} p={[v * 0.37, 0, 0]} f="#C8D2DA" /><K3 m={[0.78, 0.06, 0.05]} r={0} p={[0, 1.08, 0]} f="#C8D2DA" /><K3 m={[0.78, 0.06, 0.05]} r={0} p={[0, -1.07, 0]} f="#C8D2DA" /></G></group>)}<K3 m={[4.1, 0.46, 0.14]} r={0.01} p={[0, 2.5, 2.65]} f="#1F8A78" /><G p={[0, 2.5, 2.57]} d={[0, 180, 0]}><F3 b={1.1} h={0.36} f="#FFFFFF" s={{karte: auf, leucht: 1.1}} linie={false} /></G><F3 b={1.1} h={0.36} p={[0, 2.5, 2.73]} f="#FFFFFF" s={{karte: auf, leucht: 1.1}} linie={false} />
    {/* Gang und Panoramafenster zum Vorfeld */}{n(7).map((i) => <K3 key={i} m={[0.1, 3.4, 0.14]} r={0} p={[-4.5 + i * 1.5, 1.7, 6.2]} f="#2B3B55" />)}{[0.05, 3.3].map((y) => <K3 key={y} m={[10, 0.14, 0.18]} r={0} p={[0, y, 6.2]} f="#2B3B55" />)}<K3 m={[10, 0.05, 0.05]} r={0} p={[0, 0.95, 6.1]} f="#C8D2DA" s={{metall: 0.6}} />
    <K3 m={[80, 0.1, 60]} r={0} p={[0, -0.7, 37]} f="#5C6C84" linie={false} /><K3 m={[0.35, 0.02, 40]} r={0} p={[0, -0.64, 28]} f="#F2C230" linie={false} /><Viele name="rand" g={() => new THREE.SphereGeometry(0.16, 10, 8)} f="#8FC8FF" s={{leucht: 1.8}} linie={false} schatten={false} orte={n(24).flatMap((i) => [26, 40].map((z) => ({p: [-34 + i * 3, -0.4, z] as V3})))} />
    <F3 b={150} h={60} p={[0, 18, 66]} d={[0, 180, 0]} f="#FFFFFF" s={{karte: abend(), leucht: 1}} linie={false} />{flug !== null && <Flugzeug p={[mix(13, -10, flug), 0.75 + Math.max(0, flug - 0.3) ** 1.5 * 12, 24]} d={[0, 180, Math.min(14, Math.max(0, flug - 0.25) * 40)]} s={1.75} f="#F0603F" />}
    {/* Tresen, Kasse, Verkäuferin */}<K3 m={[1.7, 0.86, 0.5]} r={0.03} p={[-0.35, 0.43, -1.35]} f="#1F8A78" /><K3 m={[1.8, 0.05, 0.58]} r={0.015} p={[-0.35, 0.89, -1.35]} f="#F7EFDC" /><G p={[-0.85, 0.92, -1.35]}><K3 m={[0.34, 0.1, 0.3]} r={0.02} p={[0, 0.05, 0]} f="#2B3B55" /><K3 m={[0.36, 0.24, 0.05]} r={0.02} p={[0, 0.25, 0]} d={[14, 0, 0]} f="#2B3B55" /><G p={[0, 0.25, -0.032]} d={[14, 180, 0]}><F3 b={0.3} h={0.14} f="#FFFFFF" s={{karte: kasse, leucht: 1.1}} linie={false} /></G></G><G p={[0.25, 0.92, -1.35]}><Kugel p={[0, 0.03, 0]} r={[0.07, 0.045, 0.07]} f={FARBE.gold} lack={0.9} /><W3 r={0.085} l={0.02} p={[0, 0.01, 0]} f="#5A3524" /></G>
    <Figur p={[-0.25, 0, -1.95]} g={1.62} jacke="#D65A8C" schuerze="#F7EFDC" haar="#7A3A1E" art="dutt" blick={verk.blick} lid={verk.lid} arm={verk.arm} />{g && <Figur p={g.p} d={[0, g.w, 0]} g={1.62} jacke="#F0B43A" art="muetze" koffer="#2F7FC4" blick={g.blick} />}
  </group>;
};
const abend = () => malen('abend', 32, 512, (x) => { const g = x.createLinearGradient(0, 0, 0, 512); [[0, '#274A7D'], [0.45, '#6D7FB4'], [0.68, '#E79A7C'], [0.8, '#FFCB8B'], [1, '#FFCB8B']].forEach(([a, f]) => g.addColorStop(a as number, f as string)); x.fillStyle = g; x.fillRect(0, 0, 32, 512); });
const ABEND = '#274A7D', IN: Optik = {linie: 5.5, linieFern: 2.6, fern: [30, 80], tusche: '#121A2C', vignette: 0.3, ao: 0.65, aoRadius: 0.3, glut: 0.5};
export const regale = (s: number, T: Zeitplan): Szenenbild => ({himmel: ABEND, optik: {...IN, fokus: 1.7, blende: 7}, kam: fahrt(s, [[T.regale - 0.3, [-0.1, 1.05, 1.9], [-1.95, 1.15, 0.4], 48], [T.parkhaus, [-0.1, 1.45, 0.5], [-1.95, 1.2, -0.7], 48]]), bild: <Innen tuer={0} />});
export const wartet = (s: number, T: Zeitplan): Szenenbild => ({himmel: ABEND, optik: {...IN, fokus: mix(4.3, 3.3, c((s - T.laden) / 4)), blende: 5}, kam: fahrt(s, [[T.laden - 0.4, [0.75, 1.5, 2.35], [-0.2, 1.2, -1.9], 46], [T.keiner - 0.7, [0.05, 1.4, 1.35], [-0.2, 1.22, -1.9], 40]]), bild: <Innen rueck tuer={0} verk={{blick: lauf(s, T.wartet + 0.6, T.wartet + 1.1, 0, -24) + lauf(s, T.wartet + 1.9, T.wartet + 2.4, 0, 42), lid: [0.4, 1.7, 2.6].some((x) => Math.abs(s - T.wartet - x) < 0.07) ? 1 : 0}} />});
/** Blick über die Schulter zur Tür */
const SCHULTER: Kam = {pos: [0.5, 1.86, -5.0], ziel: [0.0, 1.22, 2.6], fov: 45, hoch: 0.2};
export const keiner = (s: number, T: Zeitplan): Szenenbild => { const a = T.keiner - 0.35; return {himmel: ABEND, optik: {...IN, fokus: 6.5, blende: 4}, kam: {...SCHULTER, pos: [0.5, 1.86, -5.0 + (s - a) * 0.09]}, bild: <Innen tuer={rein(s, a, 0.7) - lauf(s, a + 1.75, a + 2.5, 0, 1)} />}; };
export const wieder = (s: number, T: Zeitplan): Szenenbild => { const an = (x: number) => 14 * (1 - lauf(s, x - 1.1, x, 0, 1, (q) => 1 - (1 - q) ** 2.4)); return {himmel: HIMMEL, optik: {...OPTIK, fokus: 12, blende: 5, linie: 6},
  kam: fahrt(s, [[T.gut - 2.2, [4.6, 2.4, 11.6], [0.6, 1.0, 1], 42], [T.aber, [2.2, 3.3, 11.6], [0, 0.9, 1], 42]]),
  bild: <><Licht nach={[0, 0, 1]} feld={9} /><Modell flieger={[]}>{([[-3, T.gut - 1.1, 0], [3, T.gut - 0.7, 1]] as V3[]).map(([x, z, f]) => <Flugzeug key={x} p={[x, 0.46 + an(z), 4.4]} d={[0, 90, 0]} s={0.7} f={FL[f]} faden={an(z) > 0.02} />)}<Menge name="gut" g={0.62} orte={n(46).map((i) => { const x = ((i * 0.47 + s * 0.8 * (i % 2 ? 1 : -1) + 40) % 11) - 5.5; return {x, y: 0.02 + Math.abs(Math.sin(s * 7 + i * 2)) * 0.05, z: 1.75 + (i % 4) * 0.26}; })} /></Modell></>}; };
export const schluss = (s: number, T: Zeitplan): Szenenbild => { const a = T.aber - 0.05, x = lauf(s, a, a + 1.0, 3.4, -1.9, (q) => 1 - (1 - q) ** 1.8) + lauf(s, a + 1.25, a + 1.85, 0, 1.95), z = lauf(s, a + 2.0, a + 3.0, 4.1, 0.1), hupf = Math.abs(Math.sin(s * 13)) * 0.05 * (s < a + 0.9 || (s > a + 2 && s < a + 2.95) ? 1 : 0);
  return {himmel: ABEND, optik: {...IN, fokus: 6.2, blende: 3.5}, kam: {...SCHULTER, pos: [0.5, 1.86, -5.0 + (s - a) * 0.07]},
    bild: <Innen tuer={rein(s, a + 1.75, 0.5)} verk={{arm: 70 * rein(s, a + 2.9, 0.5)}} gast={{p: [x, hupf, z], w: s < a + 1.15 ? -90 : lauf(s, a + 1.15, a + 1.35, -90, 90) + lauf(s, a + 1.8, a + 2.1, 0, 90), blick: lauf(s, T.wegwollen + 0.25, T.wegwollen + 0.6, 0, 100)}} flug={lauf(s, T.wegwollen - 0.1, T.ende, 0, 1, (q) => q)} />}; };

/** Titelbild: Laden hängt am Faden, darunter die leere Stelle */
export const titelbild = (): Szenenbild => ({himmel: HIMMEL, optik: {...OPTIK, fokus: 13, blende: 3.5, linie: 6.5}, kam: {pos: [-3.8, 5.0, 15.0], ziel: [0.1, 1.55, 0.8], fov: 42, hoch: -0.3},
  bild: <><Licht nach={[0, 0, 1]} feld={9} /><Modell l={1.75} wo={-4} flieger={[]}><Flugzeug p={[0.5, 0.95, 5.6]} d={[0, 8, 9]} s={0.8} f="#F0603F" /></Modell></>});
export {Liegt};
