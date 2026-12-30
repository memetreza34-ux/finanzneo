import React, {useMemo} from 'react';
import * as THREE from 'three';
import {c, lauf, mix, rein, schwung, weg} from '../../../src/shorts/kern';
import {Kam, Optik} from './buehne';
import {Aquarium, Augen, Band, D3, E3, F3, FARBE, G, inter, K3, Kugel, malen, OHNE_LINIE, pflanze, R3, S3, stoff, Tuer, TuerArt, TUER_B, V3, W3, Wagen, Wand} from './requisiten';
import {Sonne, Viele} from './teile';

// SZENEN. Ein Hausflur, eine Reihe Türen, eine Öffnung ohne Tür. T = Zeitpunkte aus der Sprechspur (Short.tsx)
export type Zeitplan = {auto: number; nichts: number; sechs: number; gericht: number; schlaegt: number; gelebt: number; ohne: number; also: number; will: number; bruder: number; nichte: number; dunkel: number; findet: number; land: number; und: number; nein: number; viele: number; tausend: number; zahlen: number; karls: number; reicht: number; leer: number; fisch: number; gehoert: number; ende: number};
/** Kamerafahrt: [Zeit, Ort, Ziel, Brennweite]. Weich von Halt zu Halt */
type Halt = [number, V3, V3, number];
const fahrt = (s: number, h: Halt[], hoch = 0.2): Kam => { let i = 0; while (i < h.length - 2 && s >= h[i + 1][0]) i++; const a = h[i], b = h[Math.min(i + 1, h.length - 1)], k = b[0] > a[0] ? lauf(s, a[0], b[0], 0, 1) : 1, m = (x: V3, y: V3) => x.map((q, j) => mix(q, y[j], k)) as V3; return {pos: m(a[1], b[1]), ziel: m(a[2], b[2]), fov: mix(a[3], b[3], k), hoch}; };
export type Szenenbild = {kam: Kam; optik: Optik; himmel: string; bild: React.ReactNode};

// ─── Der Flur ─────────────────────────────────────────────────────────────────────────────────────────────────────────
export const TX = [0, 3.4, 6.8, 10.2], ENDE = 19;
const TUEREN: TuerArt[] = [
  {name: 'TOCHTER', f: '#3C7FA6', matte: 'HALLO', mf: '#C99B5B', mt: '#5A3416', art: 'tochter'},
  {name: 'ENKEL', f: '#E07A2F', matte: 'WLAN?', mf: '#4B5A66', mt: '#F2D13B', art: 'enkel'},
  {name: 'BRUDER', f: '#5B3A2A', matte: 'NÖ.', mf: '#8A3B34', mt: '#F6EBD2', art: 'bruder'},
  {name: 'NICHTE', f: '#D8A0B4', matte: 'HI!', mf: '#6E9C6A', mt: '#FFF6E0', art: 'nichte'},
];
const boden = () => { const t = malen('boden', 512, 512, (x) => { for (const [i, j] of [[0, 0], [1, 1], [0, 1], [1, 0]]) { x.fillStyle = i === j ? '#E8DBBD' : '#3A5A54'; x.fillRect(i * 256, j * 256, 256, 256); x.strokeStyle = 'rgba(20,30,28,.55)'; x.lineWidth = 5; x.strokeRect(i * 256, j * 256, 256, 256); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const Boden: React.FC<{x: number; z: number; b: number; h: number; karte: THREE.Texture; mass: number; f?: string}> = ({x, z, b, h, karte, mass, f = '#FFFFFF'}) => { const g = useMemo(() => { const q = new THREE.PlaneGeometry(b, h), u = q.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, (u.getX(i) * b) / mass, (u.getY(i) * h) / mass); return q; }, [b, h, mass]); return <mesh geometry={g} position={[x + b / 2, 0, z + h / 2]} rotation={[-Math.PI / 2, 0, 0]} material={stoff(f, {karte, fleck: 0.12})} receiveShadow />; };
type TuerStand = Omit<React.ComponentProps<typeof Tuer>, 'x' | 't'>;
/** licht 0 dunkel … 1 an. gegen = Wand gegenüber zeigen (nur Blicke den Flur entlang) */
const Flur: React.FC<{s: number; tueren: TuerStand[]; licht?: number; gegen?: boolean; mitte: number; mitEnde?: boolean; sonne?: number; ton?: string}> = ({s, tueren, licht = 1, gegen, mitte, mitEnde, sonne = 1, ton = '#FFF0D8'}) => {
  const hB = TUER_B / 2 + 0.03, st: [number, number][] = [[-9, TX[0] - hB], [TX[0] + hB, TX[1] - hB], [TX[1] + hB, TX[2] - hB], [TX[2] + hB, TX[3] - hB], [TX[3] + hB, ENDE]];
  return <group>
    <ambientLight intensity={0.16 + 1.15 * licht} color={licht > 0.5 ? '#FFF1DE' : '#9FC0E8'} />
    {licht > 0.02 && <Sonne von={[mitte - 2.4, 5.6, 5.2]} nach={[mitte, 0.6, 0.4]} i={2.5 * licht * sonne} feld={3.6} f={ton} karte={2048} />}
    <Boden x={-9} z={-0.02} b={28} h={6} karte={boden()} mass={0.72} />
    {st.map(([a, b], i) => <Wand key={i} x={a} y={0} b={b - a} h={3} />)}{TX.map((x) => <Wand key={x} x={x - hB} y={2.13} b={hB * 2} h={0.87} />)}
    {st.map(([a, b], i) => { const l = a + (i ? 0.14 : 0), r = b - (i < 4 ? 0.14 : 0); return <K3 key={i} m={[r - l, 0.15, 0.04]} p={[(l + r) / 2, 0.075, 0.02]} f="#6E4327" r={0.008} />; })}
    {st.map(([a, b], i) => <K3 key={i} m={[b - a + 0.06, 0.06, 0.05]} p={[(a + b) / 2, 2.62, 0.02]} f="#EFE4CC" r={0.01} />)}{TX.map((x) => <K3 key={x} m={[hB * 2, 0.06, 0.05]} p={[x, 2.62, 0.02]} f="#EFE4CC" r={0.01} />)}
    {tueren.map((t, i) => <Tuer key={i} x={TX[i]} t={TUEREN[i]} licht={licht} {...t} />)}
    {/* was an den Türen steht */}
    <G p={[-1.0, 0, 0.3]}>{pflanze(s)}</G>
    <G p={[TX[1] - 0.86, 0, 0.16]} d={[-9, 0, 4]}><Skateboard /></G>
    <G p={[TX[1] + 0.78, 0, 0.3]}><Schuh /><G p={[0.16, 0, 0.05]} d={[0, 28, 0]}><Schuh /></G></G>
    <G p={[TX[2] + 0.86, 0, 0.28]}><D3 pkt={[[0.11, 0], [0.12, 0.5], [0.125, 0.51], [0.105, 0.5]]} f="#8C989B" s={{metall: 0.5}} />{[[-0.04, 6, '#2A3F5E'], [0.04, -7, '#7A2F3A']].map(([a, w, f], i) => <G key={i} p={[a as number, 0.1, 0]} d={[0, 0, w as number]}><W3 r={0.03} r2={0.045} l={0.6} p={[0, 0.36, 0]} f={f as string} /><R3 pkt={[[0, 0.66, 0], [0, 0.8, 0], [0.05, 0.86, 0], [0.1, 0.8, 0]]} r={0.013} f="#6E4327" /></G>)}</G>
    <G p={[TX[3] - 0.86, 0, 0.3]}><K3 m={[0.4, 0.26, 0.34]} p={[0, 0.13, 0]} f="#C9965B" r={0.006} /><K3 m={[0.07, 0.262, 0.342]} p={[0, 0.13, 0]} f="#E8C893" r={0} linie={false} /><K3 m={[0.3, 0.18, 0.26]} p={[0.03, 0.35, 0]} d={[0, 14, 0]} f="#D9AA70" r={0.006} /></G>
    {/* Decke und Kugellampen */}
    <K3 m={[28, 0.05, 6]} p={[5, 3.02, 2.6]} f="#E9DEC6" r={0} schatten={false} />
    {[-1.7, 1.7, 5.1, 8.5, 11.9, 15.3].map((x) => <G key={x} p={[x, 0, 1.4]}><W3 r={0.012} l={0.22} p={[0, 2.89, 0]} f="#8C6A2C" schatten={false} /><Kugel p={[0, 2.68, 0]} r={0.14} f={licht > 0.4 ? '#FFE7B5' : '#4A5560'} leucht={licht > 0.4 ? 1.15 : 0.4} /></G>)}
    {gegen && <G p={[0, 0, 2.9]} d={[0, 180, 0]}><Wand x={-ENDE} y={0} b={28} h={3} /><K3 m={[28, 0.15, 0.04]} p={[-5, 0.075, 0.02]} f="#6E4327" r={0.008} />{[-14.2, -7.4].map((x) => <G key={x} p={[x, 0.2, 0.08]}>{new Array(9).fill(0).map((_, i) => <K3 key={i} m={[0.075, 0.6, 0.09]} p={[i * 0.09, 0.3, 0]} f="#DDE3DC" r={0.025} />)}</G>)}</G>}
    {mitEnde && <Amt s={s} />}
  </group>;
};
const Skateboard = () => <G p={[0, 0.42, 0]}><E3 u={new Array(28).fill(0).map((_, i) => { const w = (i / 28) * 6.283; return [Math.cos(w) * 0.1, Math.sin(w) * 0.1 + (Math.sin(w) > 0 ? 0.3 : -0.3)] as [number, number]; })} t={0.02} k={0.004} f="#E0457B" />{[0.24, -0.24].map((y) => [-0.07, 0.07].map((x) => <W3 key={`${x}${y}`} r={0.03} l={0.03} achse="x" p={[x, y, 0.045]} f="#F6EBD2" />))}<K3 m={[0.1, 0.02, 0.01]} p={[0, 0.06, 0.014]} d={[0, 0, 40]} f="#35C6E8" r={0} linie={false} /></G>;
const Schuh = () => <group><K3 m={[0.1, 0.03, 0.26]} p={[0, 0.015, 0]} f="#F6EBD2" r={0.012} /><K3 m={[0.09, 0.07, 0.15]} p={[0, 0.06, -0.045]} f="#D23B2E" r={0.03} /><K3 m={[0.088, 0.045, 0.12]} p={[0, 0.048, 0.06]} f="#D23B2E" r={0.022} />{[0, 1, 2].map((i) => <K3 key={i} m={[0.06, 0.008, 0.01]} p={[0, 0.082 - i * 0.004, 0.005 + i * 0.024]} f="#FFFFFF" r={0} linie={false} />)}</group>;

// ─── Das Land: Öffnung ohne Tür, dahinter ein Amt ─────────────────────────────────────────────────────────────────────
const OB = 1.36, OH = 2.3;
export type AmtStand = {an: number; blick?: [number, number]; lid?: number; weit?: number; strich?: number};
let AMT: AmtStand = {an: 1};
const Amt: React.FC<{s: number}> = () => <G p={[ENDE, 0, 1.45]} d={[0, -90, 0]}><Amtsraum {...AMT} /></G>;
const Schraenke: React.FC<{x: number; w: number}> = ({x, w}) => <G p={[x, 0, -3.3]} d={[0, w, 0]}>{[-1.7, -1.02, -0.34, 0.34, 1.02, 1.7].map((a) => <G key={a} p={[a, 0, 0]}><K3 m={[0.66, 1.9, 0.5]} p={[0, 0.95, 0]} f="#7C9A92" r={0.01} />{[0, 1, 2, 3].map((j) => <G key={j} p={[0, 0.27 + j * 0.45, 0.255]}><K3 m={[0.6, 0.41, 0.015]} f="#93B0A7" r={0.006} /><K3 m={[0.2, 0.07, 0.008]} p={[0, 0.09, 0.012]} f="#F2EEDC" r={0} /><K3 m={[0.16, 0.025, 0.03]} p={[0, -0.03, 0.02]} f="#3C4B48" r={0.006} /></G>)}</G>)}</G>;
export const Amtsraum: React.FC<AmtStand & {offen?: boolean}> = ({an, blick = [0, 0], lid = 0, weit = 0, strich = 0}) => {
  const sign = malen('land', 1100, 250, (x) => { x.fillStyle = '#15564A'; x.fillRect(0, 0, 1100, 250); x.strokeStyle = '#EFFFF8'; x.lineWidth = 12; x.strokeRect(20, 20, 1060, 210); inter(x, 900, 150, '#FFFFFF'); x.fillText('DAS LAND', 550, 132); });
  const W = 1.45, tief = 5.6;
  return <group>
    {/* Wand um die Öffnung */}
    <Wand x={-W} y={0} b={W - OB / 2} h={3} art="amt" /><Wand x={OB / 2} y={0} b={W - OB / 2} h={3} art="amt" /><Wand x={-OB / 2} y={OH} b={OB} h={3 - OH} art="amt" />
    {/* Stahlzarge mit leeren Scharnieren */}
    {[-1, 1].map((v) => <K3 key={v} m={[0.1, OH + 0.08, 0.22]} p={[v * (OB / 2 + 0.03), (OH + 0.08) / 2, -0.02]} f="#5F7A74" r={0.008} />)}<K3 m={[OB + 0.16, 0.1, 0.22]} p={[0, OH + 0.05, -0.02]} f="#5F7A74" r={0.008} />
    {[0.35, 1.15, 1.95].map((y) => <G key={y} p={[-OB / 2 + 0.035, y, 0.1]}><K3 m={[0.05, 0.2, 0.02]} f="#D7DEDC" r={0.004} s={{metall: 0.5}} /><W3 r={0.02} l={0.2} p={[0.035, 0, 0.015]} f="#EEF3F1" s={{metall: 0.7}} /></G>)}
    <G p={[0, OH + 0.36, 0.05]}><K3 m={[1.24, 0.3, 0.06]} f="#15564A" r={0.01} /><F3 b={1.2} h={0.272} p={[0, 0, 0.034]} f="#FFFFFF" s={{karte: sign, leucht: 0.12 + 1.0 * an}} linie={false} /></G>
    {/* Umriss der Tür, die es nicht gibt */}
    {strich > 0 && new Array(34).fill(0).map((_, i) => { const l = i / 34, u = 2 * OH + OB, q = l * u, an2 = c(strich * 34 - i); const [x, y, h] = q < OH ? [-OB / 2 + 0.17, q + 0.1, true] : q < OH + OB ? [-OB / 2 + (q - OH) * 0.76 + 0.17, OH - 0.12, false] : [OB / 2 - 0.17, OH - (q - OH - OB) - 0.1, true]; return an2 > 0 && y > 0.05 ? <K3 key={i} m={h ? [0.022, 0.09, 0.006] : [0.09, 0.022, 0.006]} p={[x as number, y as number, 0.12]} f="#FFFFFF" r={0} s={{leucht: 1.1}} /> : null; })}
    {/* Raum */}
    <K3 m={[W * 2.4, 0.04, tief]} p={[0, -0.022, -tief / 2 - 0.1]} f="#8FA9A1" r={0} s={{fleck: 0.2}} />
    <K3 m={[W * 2.4, 3, 0.05]} p={[0, 1.5, -tief]} f="#9DBBB1" r={0} /><K3 m={[W * 2.4, 0.05, tief]} p={[0, 3, -tief / 2]} f="#CFE2DB" r={0} schatten={false} />
    {an > 0.02 && [-1.6, -3.6].map((z) => <K3 key={z} m={[1.3, 0.04, 0.12]} p={[0, 2.93, z]} f="#F2FFFB" s={{leucht: 1.7 * an}} />)}
    {an > 0.02 && <pointLight position={[0, 2.5, -2.2]} color="#E6FFF6" intensity={9 * an} distance={8} decay={1.3} />}
    <Schraenke x={-1.35} w={90} /><Schraenke x={1.35} w={-90} />
    {/* Schalter mit dunkler Luke */}
    <G p={[0, 0, -4.7]}><K3 m={[1.7, 1.05, 0.5]} p={[0, 0.525, 0]} f="#6B8B82" r={0.012} /><K3 m={[1.8, 0.06, 0.6]} p={[0, 1.07, 0.02]} f="#C9A06A" r={0.012} />
      <K3 m={[1.9, 1.6, 0.06]} p={[0, 1.95, -0.3]} f="#7C9A92" r={0.01} /><K3 m={[1.05, 0.62, 0.05]} p={[0, 1.5, -0.27]} f="#0F1C1A" r={0.01} /><K3 m={[1.16, 0.08, 0.1]} p={[0, 1.85, -0.25]} f="#D7DEDC" r={0.01} />
      <G p={[-0.6, 1.1, 0.05]}>{[0, 1, 2, 3, 4].map((i) => <K3 key={i} m={[0.34, 0.045, 0.26]} p={[(i % 2) * 0.015, 0.022 + i * 0.047, 0]} d={[0, (i * 7) % 11 - 5, 0]} f={['#E8C48A', '#D9826B', '#F2EEDC', '#8FB7C9', '#E8C48A'][i]} r={0.004} />)}</G>
      <G p={[0.6, 1.1, 0.08]}><W3 r={0.07} l={0.02} p={[0, 0.01, 0]} f="#3C4B48" /><W3 r={0.02} l={0.1} p={[0, 0.07, 0]} f="#6E4327" /><Kugel p={[0, 0.14, 0]} r={0.034} f="#6E4327" /></G>
      <Augen p={[0, 1.5, -0.2]} blick={blick} lid={lid} weit={weit} brille g={1.75} /></G>
  </group>;
};

const zu: TuerStand = {auf: 0};
const weggetapeziert: TuerStand = {auf: 0, dicht: 1};
/** Der Weg des Bandes am Boden. Einmal gelegt, bleibt es liegen */
const spur = (von: number, bis: number, z = 1.05): V3[] => { const p: V3[] = []; for (let x = von; x < bis; x += 0.22) p.push([x, 0.012 + 0.012 * (1 + Math.sin(x * 5.1)), z + 0.2 * Math.sin(x * 1.9) + 0.1 * Math.sin(x * 4.3)]); const e = p[p.length - 1]; p.push([bis + 0.1, 0.03, z + (e[2] - z) * 0.4], [bis + 0.25, 0.1, z], [bis + 0.36, 0.155, z]); return p; };
const zucken = (s: number, t0: number) => (s < t0 ? 0 : Math.exp(-(s - t0) * 9) * Math.sin((s - t0) * 60));
const zwinker = (s: number, ...ts: number[]) => Math.max(0, ...ts.map((t) => 1 - Math.abs(s - t) / 0.09));

/** 1 · Fisch, Wohnung, Schulden */
export const anfang = (s: number, T: Zeitplan, tw: number, ta: number, ts: number): Szenenbild => {
  const X = -4.2, Z = 1.0, weit = lauf(s, ts - 0.1, ts + 2.3, 0, 1, (x) => 1 - (1 - x) ** 2.2);
  const alle: V3[] = [[X - 0.28, 0.2, Z + 0.3], [X - 0.28, 0.17, Z + 0.4], [X - 0.27, 0.03, Z + 0.47], [X - 0.12, 0.015, Z + 0.66], [X + 0.3, 0.02, Z + 0.74], [X + 0.52, 0.03, Z + 0.93], [X + 0.28, 0.015, Z + 1.14], [X - 0.24, 0.02, Z + 1.2], [X - 0.46, 0.03, Z + 1.42], [X - 0.12, 0.015, Z + 1.62], [X + 0.34, 0.02, Z + 1.74], [X + 0.4, 0.02, Z + 2.1], [X + 0.1, 0.02, Z + 2.7]];
  const kurve = new THREE.CatmullRomCurve3(alle.map((q) => new THREE.Vector3(...q)), false, 'centripetal'), teil = weit > 0.02 ? new Array(46).fill(0).map((_, i) => kurve.getPointAt((i / 45) * weit).toArray() as V3) : null, kopf = teil?.[45];
  return {kam: fahrt(s, [[0, [X + 0.05, 1.13, Z + 1.12], [X + 0.015, 1.1, Z], 34], [1.1, [X + 0.05, 1.13, Z + 1.17], [X + 0.015, 1.1, Z], 34], [tw + 0.2, [X - 0.52, 1.0, Z + 2.95], [X, 0.78, Z], 34], [ta - 0.1, [X - 0.4, 0.94, Z + 2.8], [X, 0.77, Z], 34], [ts, [X - 0.2, 1.1, Z + 2.95], [X, 0.8, Z], 35], [ts + 2.2, [X + 0.28, 1.72, Z + 4.1], [X, 0.42, Z + 0.55], 37], [T.auto, [X + 0.36, 1.75, Z + 4.2], [X, 0.42, Z + 0.55], 37]], lauf(s, 1.1, tw + 0.2, 0.2, 0.28)),
    optik: {fokus: lauf(s, 0.9, tw, 1.1, 2.6), blende: lauf(s, 0.9, ts, 12, 4), linie: 5.5, vignette: 0.42}, himmel: '#12332D',
    bild: <><Flur s={s} mitte={X} tueren={[zu, zu, zu, zu]} sonne={0.8} /><G p={[X, 0, Z]}><Wagen s={s} besitzer="KARL †" fisch={{dreh: lauf(s, 0.5, 1.3, 58, 74) - lauf(s, ts, ts + 0.5, 0, 26), blick: [lauf(s, ts + 0.1, ts + 0.4, 0, 0.4), lauf(s, ts + 0.1, ts + 0.4, 0.1, -1)], lid: Math.max(zwinker(s, 0.75, 2.6), lauf(s, 0, 0.1, 0.18, 0.18)), maul: 0.4 + 0.4 * Math.sin(s * 5) + rein(s, ts + 0.2, 0.2) * 0.5}} /></G>
      {teil && <Band pkt={teil} b={0.19} um />}{kopf && weit < 0.99 && <G p={[kopf[0], 0.05, kopf[2]]}><W3 r={0.06 * (1 - weit * 0.5)} l={0.2} achse="x" f={FARBE.rot} /></G>}
      <pointLight position={[X - 0.6, 1.9, Z + 1.4]} color="#FFD9A0" intensity={1.2} distance={4} decay={1.4} /></>};
};

/** 2–4 · Tür der Tochter: geerbt ohne Unterschrift, sechs Wochen, Nein, weg */
export const tochter = (s: number, T: Zeitplan): Szenenbild => {
  const an = lauf(s, T.auto - 0.1, T.auto + 1.7, -3.1, -0.02), ab = lauf(s, T.also - 0.1, T.also + 1.9, 0, 3.4, (x) => x * x), x = an + ab, rollt = x, auf = 0.62 * lauf(s, T.auto + 2.1, T.auto + 2.7, 0, 1) - 0.62 * lauf(s, T.schlaegt + 0.12, T.schlaegt + 0.3, 0, 1, (q) => q * q * q), knall = T.schlaegt + 0.3, dicht = lauf(s, T.gelebt - 1.55, T.gelebt + 0.45, 0, 1), klapp = lauf(s, T.auto + 1.75, T.auto + 2.15, 0, 1), woche = 6 - Math.floor(lauf(s, T.sechs + 1.05, T.schlaegt - 0.05, 0, 3.99, (q) => q)), tag = lauf(s, T.sechs + 1.05, T.schlaegt - 0.05, 0, 3, (q) => q) % 1, zeitraffer = s > T.sechs + 1.05 && s < T.schlaegt - 0.05;
  const kal = malen('kalender', 420, 500, (k) => { k.fillStyle = '#FFFDF4'; k.fillRect(0, 0, 420, 500); k.fillStyle = FARBE.rot; k.fillRect(0, 0, 420, 110); inter(k, 800, 60, '#FFF6EA'); k.fillText('noch', 210, 60); inter(k, 900, 270, FARBE.tinte); k.fillText(String(woche), 210, 268); inter(k, 800, 62, '#6A5442'); k.fillText(woche === 1 ? 'Woche' : 'Wochen', 210, 436); }, String(woche));
  const cx = lauf(s, T.also + 0.1, T.also + 1.9, 0, 2.6, (q) => q * q);
  return {kam: fahrt(s, [[T.auto - 0.2, [-0.75, 1.35, 5.5], [-0.45, 1.12, 0], 40], [T.auto + 1.9, [0.14, 1.45, 5.6], [0.12, 1.15, 0], 40], [T.sechs - 0.3, [0.26, 1.5, 5.1], [0.2, 1.22, 0], 40], [T.sechs + 0.7, [0.74, 1.62, 3.3], [0.5, 1.56, 0], 40], [T.schlaegt - 0.5, [0.7, 1.6, 3.2], [0.48, 1.55, 0], 40], [T.schlaegt + 0.2, [0.12, 1.55, 2.95], [0.02, 1.5, 0], 40], [T.gelebt - 1.9, [0.1, 1.55, 3.2], [0.02, 1.45, 0], 40], [T.gelebt - 0.5, [0.05 + cx, 1.4, 5.7], [0.05 + cx, 1.12, 0], 40], [T.also + 2, [0.05 + cx, 1.4, 5.7], [0.05 + cx, 1.12, 0], 40]], 0.27),
    optik: {fokus: 3.7, blende: 2.5, linie: 5.5, vignette: 0.36}, himmel: '#12332D',
    bild: <><Flur s={s} mitte={cx} ton={zeitraffer ? (tag < 0.5 ? '#FFF6E2' : '#A9B8FF') : undefined} sonne={zeitraffer ? 0.35 + 0.75 * Math.abs(Math.cos(tag * Math.PI)) : 1} tueren={[{auf, dicht, zettel: s > knall - 0.02 ? rein(s, knall - 0.02, 0.16) : 0, ruck: zucken(s, knall), augen: {h: 1.55, blick: [lauf(s, T.sechs - 0.2, T.sechs + 0.1, -0.8, 0.9) - lauf(s, T.gericht - 0.4, T.gericht - 0.1, 0, 1.6), lauf(s, T.sechs - 0.2, T.sechs + 0.1, -0.9, 0.5) - lauf(s, T.gericht - 0.4, T.gericht - 0.1, 0, 1.3)], lid: Math.max(zwinker(s, T.auto + 3.1, T.nichts, T.nichts + 0.25, T.sechs + 0.5), lauf(s, T.gericht, T.gericht + 0.4, 0, 0.45)), weit: rein(s, T.auto + 2.8, 0.2) * (1 - rein(s, T.auto + 3.6, 0.4))}}, zu, zu, zu]} />
      <G p={[0.93, 1.72 - 4.9 * c(s - T.gelebt + 1.35) ** 2, 0.02 + 0.3 * c(s - T.gelebt + 1.35)]} d={[c(s - T.gelebt + 1.35) * -90, 0, zucken(s, knall) * 5]}>{s < T.gelebt - 0.7 && <><W3 r={0.012} l={0.03} achse="z" p={[0, 0.215, 0.01]} f="#8C989B" /><K3 m={[0.3, 0.36, 0.03]} f="#FFFDF4" r={0.004} /><F3 b={0.296} h={0.356} p={[0, 0, 0.0165]} f="#FFFFFF" s={{karte: kal, fleck: 0.03}} linie={false} schatten={false} />{zeitraffer && tag < 0.45 && <G p={[0, 0.17 - tag * tag * 5, 0.05 + tag * 0.5]} d={[tag * 160, 0, tag * 60]}><K3 m={[0.29, 0.34, 0.002]} p={[0, -0.17, 0]} f="#FFFDF4" r={0} /></G>}</>}</G>
      <G p={[x, 0, 1.05]}><Wagen s={s} rollt={rollt} besitzer={klapp < 0.5 ? 'KARL †' : 'TOCHTER'} klapp={klapp < 0.5 ? klapp * 2 : (1 - klapp) * -2} fisch={{dreh: 70 - lauf(s, T.auto + 2.5, T.auto + 3, 0, -60) - lauf(s, T.gelebt, T.gelebt + 0.5, 0, 45), blick: [0.2, lauf(s, T.auto + 2.5, T.auto + 3, 0, 1)], lid: zwinker(s, T.nichts + 0.5, T.gelebt + 0.9, T.gelebt + 1.15), maul: 0.4 + 0.4 * Math.sin(s * 5)}} /></G><Band pkt={spur(-7, x - 0.75)} b={0.17} /></>};
};

/** 5 · Enkel, Bruder, Nichte: immer schneller */
export const kette = (s: number, T: Zeitplan): Szenenbild => {
  const x = lauf(s, T.also + 1.5, T.also + 2.15, 1.6, TX[1] - 0.42, (q) => 1 - (1 - q) ** 2) + lauf(s, T.bruder - 0.55, T.bruder + 0.5, 0, 3.4) + lauf(s, T.nichte - 0.5, T.nichte + 0.75, 0, 3.4), kE = T.will + 0.62, kB = T.bruder + 1.12, kN = T.nichte + 0.8;
  const t = (k: number, h: number, frueh: number, max = 0.62): TuerStand => ({seit: Math.max(0, s - k), auf: max * lauf(s, k - frueh, k - frueh + 0.35, 0, 1) - max * lauf(s, k - 0.13, k, 0, 1, (q) => q * q * q), zettel: s > k ? rein(s, k, 0.14) : 0, ruck: zucken(s, k), dicht: lauf(s, k + 0.34, k + 0.98, 0, 1), augen: {h, blick: [-0.7, -0.9], lid: lauf(s, k - 0.4, k - 0.2, 0, 0.5), weit: 0.4}});
  const wer = s < T.bruder - 0.05 ? 'ENKEL' : s < T.nichte ? 'BRUDER' : 'NICHTE', [E, B, N] = [TX[1], TX[2], TX[3]];
  const kam = s < T.bruder - 0.35 ? fahrt(s, [[T.also + 1.5, [E + 0.35, 0.5, 4.3], [E - 0.05, 1.22, 0], 46], [T.bruder - 0.3, [E + 0.5, 0.5, 4.0], [E - 0.02, 1.22, 0], 46]], 0.26) : s < T.nichte - 0.3 ? fahrt(s, [[T.bruder - 0.35, [B + 1.5, 2.1, 4.1], [B - 0.25, 1.02, 0.2], 42], [T.nichte - 0.3, [B + 0.95, 1.95, 4.1], [B - 0.12, 1.08, 0.2], 42]], 0.26) : fahrt(s, [[T.nichte - 0.3, [N - 0.65, 1.42, 5.7], [N - 0.5, 1.12, 0], 40], [T.nichte + 0.9, [N - 0.1, 1.42, 5.5], [N - 0.13, 1.13, 0], 40], [T.dunkel, [N - 0.1, 1.42, 5.7], [N - 0.13, 1.13, 0], 40]], 0.27);
  return {kam, optik: {fokus: 3.6, blende: 2.5, linie: 5.5, vignette: 0.36}, himmel: '#12332D',
    bild: <><Flur s={s} mitte={s < T.bruder - 0.35 ? E : s < T.nichte - 0.3 ? B : N} tueren={[weggetapeziert, t(kE, 1.34, 1.15), t(kB, 1.62, 0.75, 0.5), t(kN, 1.46, 0.42, 0.4)]} /><G p={[x, 0, 1.05]}><Wagen s={s} rollt={x} besitzer={wer} fisch={{dreh: 40, blick: [0.3, 0.6], lid: Math.max(zwinker(s, kE + 0.05, kB + 0.05, kN + 0.05), 0.25), maul: 0.5}} /></G><Band pkt={spur(x - 5.5, x - 0.75)} b={0.17} /></>};
};

const Taschenlampe: React.FC<{von: V3; nach: V3; i: number}> = ({von, nach, i}) => { const l = useMemo(() => { const q = new THREE.SpotLight('#FFE9B8', 1, 22, 0.24, 0.22, 0.9); q.castShadow = true; q.shadow.mapSize.set(1024, 1024); q.shadow.bias = -0.0006; q.shadow.normalBias = 0.02; return q; }, []); l.intensity = i; l.position.set(...von); l.target.position.set(...nach); l.target.updateMatrixWorld(); return <><primitive object={l} /><primitive object={l.target} /></>; };
/** 6 · Licht aus. Eine Taschenlampe findet nur Tapete und liegen gebliebene Fußmatten */
export const suche = (s: number, T: Zeitplan): Szenenbild => {
  const X = 13.6, k = s - T.dunkel, ziel: Halt[] = [[0.5, [10.2, 1.4, 0], [0, 0, 0], 0], [1.1, [10.2, 0.25, 0.4], [0, 0, 0], 0], [1.7, [6.8, 1.6, 0], [0, 0, 0], 0], [2.3, [6.8, 0.2, 0.4], [0, 0, 0], 0], [2.9, [3.4, 1.3, 0], [0, 0, 0], 0], [3.4, [3.4, 0.2, 0.4], [0, 0, 0], 0], [4.0, [7.5, 1.5, 2.9], [0, 0, 0], 0], [4.7, [12.9, 1.15, 1.25], [0, 0, 0], 0]], nach = fahrt(k, ziel).pos, i = k < 0.55 ? 0 : 30;
  return {kam: fahrt(s, [[T.dunkel - 0.1, [15.6, 1.45, 1.95], [11, 0.98, 0.95], 44], [T.findet, [15.15, 1.4, 1.95], [11, 1.0, 0.95], 44]]), optik: {fokus: 3.6, blende: 3, linie: 5, vignette: 0.5, tusche: '#02080A'}, himmel: '#050B10',
    bild: <><Flur s={s} mitte={X} licht={0} gegen tueren={[weggetapeziert, weggetapeziert, weggetapeziert, weggetapeziert]} /><Taschenlampe von={[15.5, 1.75, 2.3]} nach={nach} i={i} />
      <G p={[12.9, 0, 1.05]} d={[0, 90, 0]}><Wagen s={s} besitzer="?" licht={0.3} fisch={{dreh: 62, blick: [c((nach[2] - 1) * 0.6) * -1, 0.3], lid: zwinker(s, T.findet - 0.7, T.findet - 0.45), maul: 0.3}} /></G><pointLight position={[13.2, 1.35, 1.35]} color="#9FE8E0" intensity={0.5} distance={2.2} decay={1.3} /><Band pkt={spur(4, 11.6)} b={0.17} /></>};
};

/** 7a · Am Ende des Flurs geht Licht an */
export const licht = (s: number, T: Zeitplan): Szenenbild => {
  const f = T.land - 0.45, an = s < f ? 0 : s < f + 0.1 ? 0.22 : s < f + 0.2 ? 0.14 : s < f + 0.3 ? 0.5 : s < f + 0.42 ? 0.36 : 1, x = 13.4 + lauf(s, f + 0.5, T.und - 0.2, 0, 2.7, (q) => q * q); AMT = {an, blick: [0, 0], lid: 0.4};
  return {kam: fahrt(s, [[T.findet - 0.1, [11.3, 1.42, 1.3], [16, 0.98, 1.42], 42], [T.und, [12.6, 1.35, 1.36], [18, 1.05, 1.44], 42]]), optik: {fokus: lauf(s, f, f + 0.8, 2, 5), blende: 4, linie: 5, vignette: 0.45, tusche: '#02080A'}, himmel: '#050B10',
    bild: <><Flur s={s} mitte={15} licht={0.05 + an * 0.12} gegen mitEnde tueren={[weggetapeziert, weggetapeziert, weggetapeziert, weggetapeziert]} /><pointLight position={[x - 0.75, 1.35, 1.1]} color="#FFE6CC" intensity={0.35 + 0.75 * an} distance={2} decay={1.3} />{an > 0.3 && <pointLight position={[18.2, 1.6, 1.45]} color="#D8FFF1" intensity={5 * an} distance={6.5} decay={1.4} />}
      <G p={[x, 0, 1.4]} d={[0, -90, 0]}><Wagen s={s} rollt={x} besitzer="?" licht={0.6} fisch={{dreh: 110 - lauf(s, f + 0.2, f + 0.7, 0, -100), blick: [0, 0.2], lid: zwinker(s, f + 0.9), maul: 0.3}} /></G></>};
};
/** 7b · Die Öffnung ohne Tür */
export const ohneTuer = (s: number, T: Zeitplan): Szenenbild => {
  const z = lauf(s, T.und - 0.6, T.nein + 0.9, 1.75, -2.6, (q) => q), r = 1.75 - z, hin = T.und + 0.9, klapp = lauf(s, T.nein - 0.2, T.nein + 0.25, 0, 1);
  return {kam: fahrt(s, [[T.und - 0.6, [0.12, 1.5, 4.6], [0, 1.28, 0], 40], [T.nein, [0.05, 1.48, 3.75], [0, 1.27, -1], 40], [T.viele, [0, 1.42, 1.9], [0, 1.15, -3], 40]]), optik: {fokus: lauf(s, T.und, T.viele, 4, 5.2), blende: 3, linie: 5.5, vignette: 0.36}, himmel: '#0E1F1D',
    bild: <><ambientLight intensity={0.75} color="#E8FFF7" /><Sonne von={[1.6, 4.4, 5]} nach={[0, 0.6, -1]} i={1.5} feld={4} f="#F2FFF6" karte={2048} /><Amtsraum an={1} strich={lauf(s, T.und + 0.1, T.und + 1.2, 0, 1, (q) => q) - lauf(s, T.nein + 0.3, T.nein + 0.6, 0, 1)} blick={[lauf(s, hin, hin + 0.2, 0, -1) + lauf(s, hin + 0.7, hin + 0.95, 0, 2) - lauf(s, hin + 1.5, hin + 1.75, 0, 1), -0.3 - rein(s, T.nein, 0.3) * 0.6]} lid={Math.max(0.15 * (s < hin ? 1 : 0), zwinker(s, hin + 0.05, hin + 1.55, T.nein + 0.5, T.nein + 0.75))} weit={lauf(s, hin + 1.5, hin + 1.8, 0, 1)} />
      <Boden x={-1.45} z={0} b={2.9} h={7} karte={boden()} mass={0.72} />
      <G p={[0, 0, z]}><Wagen s={s} rollt={r} besitzer={klapp < 0.5 ? '?' : 'DAS LAND'} klapp={klapp < 0.5 ? klapp * 2 : (1 - klapp) * -2} fisch={{dreh: 78, blick: [0, 0.1], lid: Math.max(0.25, zwinker(s, T.nein + 0.4)), maul: 0.3}} /></G></>};
};

// ─── 8 · 1.080 Erbschaften in einem Jahr ──────────────────────────────────────────────────────────────────────────────
export const SPALTEN = 12, REIHEN = 90; // 12 × 90 = 1.080, genau die Zahl aus der Quelle
const PLAETZE = new Array(SPALTEN * REIHEN).fill(0).map((_, i) => { const sp = i % SPALTEN, r = Math.floor(i / SPALTEN); return [(sp - (SPALTEN - 1) / 2) * 1.62 + (sp >= SPALTEN / 2 ? 0.55 : -0.55), 0, -r * 1.75] as V3; });
const kiste = (m: V3, p: V3) => () => { const g = new THREE.BoxGeometry(...m); g.translate(...p); return g; };
const REST = PLAETZE.filter((_, i) => i !== 6), VORN = PLAETZE[6]; // vorn steht Karls Wohnung selbst: 1.079 + 1
export const lager = (s: number, T: Zeitplan): Szenenbild => {
  const hell = (p: V3) => REST.map((q) => ({p: [q[0] + p[0], p[1], q[2] + p[2]] as V3})), BUNT = ['#D98A3D', '#C9604A', '#5E93A8', '#7FA35B', '#B77BA0', '#D8B04A'], zz = (i: number) => ((i * 7919) % 97) / 97, a = T.viele - 0.1;
  return {kam: fahrt(s, [[a, [0.86, 1.15, 3.1], [1.36, 0.62, 0], 40], [a + 1.0, [0.86, 1.25, 3.3], [1.36, 0.62, 0], 40], [T.tausend + 0.6, [0, 11.5, 13.5], [0, 0, -9.5], 44], [T.zahlen, [0, 13.2, 14.6], [0, 0, -11], 44]], 0.12), optik: {fokus: 0, linie: 4.4, linieFern: 1.5, fern: [26, 95], vignette: 0.42, ao: 0.6}, himmel: '#1C3A44',
    bild: <><fog attach="fog" args={['#1C3A44', 26, 175]} /><ambientLight intensity={1.05} color="#DDF3FF" /><Sonne von={[-9, 18, 12]} nach={[0, 0, -8]} i={2.1} feld={24} f="#FFF1D6" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -70]} material={stoff('#5B7F84', {fleck: 0.2})} receiveShadow><planeGeometry args={[60, 190]} /></mesh>
      {[-0.42, 0.42].map((x) => <K3 key={x} m={[0.09, 0.006, 170]} p={[x, 0.004, -76]} f="#F2C23B" r={0} linie={false} />)}
      <Viele name="brett" g={kiste([1.08, 0.22, 0.66], [0, 0.2, 0])} f="#B57A42" orte={hell([0, 0, 0])} />
      <Viele name="dach" g={kiste([1.04, 0.04, 0.64], [0, 0.88, 0])} f="#7A4A2B" orte={hell([0, 0, 0])} />
      <Viele name="rueck" g={kiste([1, 0.52, 0.03], [0, 0.6, -0.28])} f="#FFFFFF" orte={REST.map((p, i) => ({p, f: BUNT[Math.floor(zz(i) * 6)]}))} />
      {[-0.485, 0.485].map((x) => <Viele key={x} name={`seite${x}`} g={kiste([0.03, 0.52, 0.6], [x, 0.6, 0])} f="#FFFFFF" orte={REST.map((p, i) => ({p, f: BUNT[Math.floor(zz(i) * 6)]}))} />)}
      <Viele name="moebel" g={kiste([0.3, 0.22, 0.24], [0, 0.45, 0])} f="#FFFFFF" orte={REST.map((p, i) => ({p: [p[0] - 0.2 + zz(i + 3) * 0.4, 0, p[2]] as V3, f: ['#3E7C6B', '#8A5530', '#C9503C', '#6E7F99'][i % 4], k: [1, 1, 1] as V3}))} />
      <Viele name="lampe" g={() => { const g = new THREE.SphereGeometry(0.055, 10, 8); g.translate(0, 0.7, 0.05); return g; }} f="#FFDFA0" s={{leucht: 1.5}} orte={REST.map((p, i) => ({p: [p[0] - 0.35 + (i % 2) * 0.7, 0, p[2]] as V3}))} />
      <Viele name="fahne" g={kiste([0.17, 0.008, 0.62], [-0.28, 0.02, 0.62])} f={FARBE.rot} orte={hell([0, 0, 0])} />
      {/* nur eines hat einen Fisch */}
      <G p={VORN}><Wagen s={s} besitzer="DAS LAND" fisch={{dreh: 95, blick: [-0.2, 0.2], lid: zwinker(s, a + 0.9), maul: 0.3}} /></G></>};
};

// ─── 9 · Wer zahlt? ───────────────────────────────────────────────────────────────────────────────────────────────────
const schein = () => malen('schein', 640, 340, (x) => { x.fillStyle = '#7CC79A'; x.fillRect(0, 0, 640, 340); x.strokeStyle = '#2E7A52'; x.lineWidth = 14; x.strokeRect(20, 20, 600, 300); x.strokeStyle = 'rgba(46,122,82,.45)'; x.lineWidth = 5; for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(320, 170, 70 + i * 13, 0, 7); x.stroke(); } x.fillStyle = '#EAF9EE'; x.beginPath(); x.arc(320, 170, 74, 0, 7); x.fill(); inter(x, 900, 120, '#1F6B45'); x.fillText('€', 320, 176); });
export const NOTEN = 9, LANG = 14, KASSE = 5.15;
export const rechnung = (s: number, T: Zeitplan): Szenenbild => {
  const t0 = T.karls + 0.55, t1 = T.reicht - 0.15, takt = (t1 - t0) / NOTEN, BB = 0.62, SCH = 0.43, zu2 = lauf(s, T.karls - 0.52, T.karls - 0.22, 1, 0, (q) => q * q), rissT = T.reicht + 0.55, ab = lauf(s, rissT, rissT + 1.1, 0, 1), nr = Math.min(NOTEN, Math.max(0, Math.floor((s - t0) / takt) + 1)), vz = -0.55 + SCH * NOTEN, kz = lauf(s, t0, t1 + 0.2, 0, SCH * NOTEN - 0.5, (q) => q);
  const tresor = malen('tresor', 900, 240, (x) => { x.fillStyle = '#F2D48A'; x.fillRect(0, 0, 900, 240); x.strokeStyle = '#8A6420'; x.lineWidth = 14; x.strokeRect(18, 18, 864, 204); inter(x, 900, 118, '#2A1A08'); x.fillText('STEUERGELD', 450, 124); });
  const band = (von: number, bis: number, dz = 0): V3[] => new Array(12).fill(0).map((_, i) => [0, 0.02, mix(von, bis, i / 11) + dz] as V3), rechts = (): V3 => [0, 1, 0], rest = ab > 0;
  const vorTresor = s < T.karls + 0.35, umkehr = s >= T.reicht - 0.12;
  return {kam: vorTresor ? fahrt(s, [[T.zahlen - 0.1, [0.4, 1.6, 4.75], [0.12, 1.04, 0], 40], [T.karls + 0.35, [0.3, 1.5, 3.95], [0.1, 1.02, 0], 40]]) : umkehr ? fahrt(s, [[T.reicht - 0.12, [-0.55, 2.3, 0.9], [0, 0.0, 3.7], 42], [T.reicht + 1.6, [-0.12, 2.0, 0.95], [0, 0.18, 4.3], 42], [T.fisch, [-0.02, 1.9, 1.2], [0, 0.2, 4.35], 42]], 0.26) : fahrt(s, [[T.karls + 0.35, [0.3, 1.35, 2.35], [0, 0.42, -0.7], 40], [T.karls + 1.35, [0.2, 1.5, 2.45], [0, 0.36, -0.5], 40], [T.karls + 2.5, [0, 3.2, 1.95 + kz], [0, 0, -0.05 + kz], 40], [T.reicht, [0, 3.2, 1.95 + kz], [0, 0, -0.05 + kz], 40]]),
    optik: {fokus: 0, linie: 5.5, vignette: 0.4}, himmel: '#1B2B3A',
    bild: <><ambientLight intensity={1.15} color="#FFF3E2" />{umkehr && <G p={[0, 0, 6.6]} d={[0, 180, 0]}><Wand x={-4} y={0} b={8} h={4} art="flur" /><K3 m={[8, 0.15, 0.04]} p={[0, 0.075, 0.02]} f="#6E4327" r={0.008} /></G>}<Sonne von={umkehr ? [-2.4, 6, 0.6] : [-3, 7, 5 + (vorTresor ? 0 : kz)]} nach={[0, 0, umkehr ? 4.4 : vorTresor ? 0 : kz + 0.5]} i={2.2} feld={5} f="#FFF1D6" karte={2048} />
      {vorTresor ? <group>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 3]} material={stoff('#8FA9A1', {fleck: 0.2})} receiveShadow><planeGeometry args={[14, 12]} /></mesh><Wand x={-5} y={0} b={10} h={4.4} z={-0.75} art="amt" />
        {/* Tresor mit Steuergeld */}
        <G p={[0.1, 0, 0]}><K3 m={[1.72, 1.9, 0.06]} p={[0, 1.02, -0.62]} f="#46586A" r={0.02} />{[-1, 1].map((v) => <K3 key={v} m={[0.12, 1.9, 1.1]} p={[v * 0.8, 1.02, -0.1]} f="#5E7386" r={0.03} s={{metall: 0.3}} />)}<K3 m={[1.72, 0.3, 1.1]} p={[0, 2.02, -0.1]} f="#5E7386" r={0.03} /><G p={[0, 2.02, 0.455]}><K3 m={[0.9, 0.22, 0.015]} f="#E9C063" r={0.006} /><F3 b={0.86} h={0.205} p={[0, 0, 0.009]} f="#FFFFFF" s={{karte: tresor, fleck: 0.03}} linie={false} schatten={false} /></G><K3 m={[1.72, 0.12, 1.1]} p={[0, 0.11, -0.1]} f="#5E7386" r={0.03} />{[-0.65, 0.65].map((x) => <K3 key={x} m={[0.22, 0.07, 0.6]} p={[x, 0.035, 0]} f="#2F3C48" r={0.01} />)}
          {[0.17, 0.62, 1.07].map((y, j) => <G key={y} p={[0, y, -0.2]}>{j > 0 && <K3 m={[1.48, 0.03, 0.7]} p={[0, -0.015, 0]} f="#8FA0AE" r={0.004} />}{new Array(5).fill(0).map((_, i) => new Array(2 + ((i + j) % 3)).fill(0).map((__, q) => <G key={`${i}${q}`} p={[-0.56 + i * 0.28, 0.045 + q * 0.085, 0.1]}><K3 m={[0.24, 0.078, 0.4]} f="#7CC79A" r={0.006} /><K3 m={[0.08, 0.08, 0.404]} f="#F2EEDC" r={0} /></G>))}</G>)}
          <G p={[-0.8, 1.02, 0.47]} d={[0, -zu2 * 105, zucken(s, T.karls - 0.2) * 0.4]}><G p={[0.8, 0, 0]}><K3 m={[1.62, 1.72, 0.14]} f="#6C8498" r={0.04} s={{metall: 0.45}} /><K3 m={[1.36, 1.46, 0.03]} p={[0, 0, 0.075]} f="#5E7386" r={0.03} s={{metall: 0.3}} /><G p={[0, 0.47, 0.1]}><K3 m={[1.06, 0.29, 0.015]} f="#E9C063" r={0.006} /><F3 b={1.03} h={0.272} p={[0, 0, 0.009]} f="#FFFFFF" s={{karte: tresor, fleck: 0.03}} linie={false} schatten={false} /></G>
            <G p={[0, -0.18, 0.12]} d={[0, 0, -lauf(s, T.karls - 0.15, T.karls + 0.35, 0, 220)]}><W3 r={0.1} l={0.06} achse="z" f="#D7DEDC" s={{metall: 0.7}} />{[0, 60, 120].map((w) => <G key={w} d={[0, 0, w]}><W3 r={0.018} l={0.56} f="#D7DEDC" p={[0, 0, 0.03]} s={{metall: 0.7}} /></G>)}<mesh position={[0, 0, 0.03]} material={stoff('#D7DEDC', {metall: 0.7})} castShadow><torusGeometry args={[0.235, 0.022, 12, 44]} /></mesh></G></G></G></G>
        {/* das Band klopft an und prallt ab */}
        <Band b={0.2} um pkt={(() => { const v = lauf(s, T.zahlen + 0.2, T.karls - 0.4, 0, 1) - 0.32 * lauf(s, T.karls - 0.2, T.karls + 0.1, 0, 1), z = 3.0 - v * 2.35; return [[-0.9, 0.02, 4.2], [-0.5, 0.02, 3.4], [-0.1, 0.02, z + 0.8], [0.12, 0.05, z + 0.3], [0.12, 0.22 + 0.05 * Math.sin(s * 9), z + 0.02], [0.12, 0.46 + 0.04 * Math.sin(s * 9), z - 0.02], [0.12, 0.64, z + 0.1]] as V3[]; })()} />
      </group> : <group>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 4]} material={stoff('#9A6638', {fleck: 0.32})} receiveShadow><planeGeometry args={[5, 24]} /></mesh>{[-1.2, -0.6, 0, 0.6, 1.2].map((x) => <K3 key={x} m={[0.012, 0.003, 24]} p={[x, 0.001, 4]} f="#6E4327" r={0} linie={false} />)}
        {/* Karls Wohnung leert sich, daraus wird Geld */}
        <G p={[0, 0, -1.02]} d={[0, 0, 0]} g={0.98}><Wagen s={s} besitzer="DAS LAND" ohneAquarium leer={c((s - t0 + 0.3) / (t1 - t0) * 1.1)} licht={1} />{s > t0 - 0.35 && <G p={[-0.02, 0.96, 0.12]} d={[-52, 6, -4]} g={0.55 + 0.35 * schwung(s, t0 - 0.35)}><Verkauft /></G>}</G>
        <Band pkt={band(-0.62, vz)} b={BB} oben={rechts} um ab={0} n={40} />
        {ab < 1 && <Band pkt={rest ? band(vz, umkehr ? KASSE : LANG).map((q, i) => [Math.sin(ab * 3 + i * 0.5) * ab * 0.05, 0.02 + ab * Math.sin((i / 11) * 3.1) * 0.12, q[2] + ab * 0.42] as V3) : band(vz, umkehr ? KASSE : LANG)} b={BB} oben={rechts} um ab={vz + 0.62} n={60} />}
        {rest && ab >= 1 && <Band pkt={band(vz, umkehr ? KASSE : LANG).map((q) => [q[0], q[1], q[2] + 0.42] as V3)} b={BB} oben={rechts} um ab={vz + 0.62} n={60} />}
        {new Array(nr).fill(0).map((_, i) => { const a = t0 + i * takt, k = rein(s, a, 0.24); return <G key={i} p={[mix(0.7, ((i * 37) % 7 - 3) * 0.004, k), 0.03 + (1 - k) * 0.55, mix(-0.55 + i * SCH - 0.5, -0.55 + (i + 0.5) * SCH, k)]} d={[(1 - k) * -40, ((i * 53) % 5 - 2) * 0.6 + (1 - k) * 60 + (umkehr ? 180 : 0), 0]}><K3 m={[0.74, 0.012, 0.4]} f="#7CC79A" r={0.004} /><mesh position={[0, 0.0075, 0]} rotation={[-Math.PI / 2, 0, 0]} material={stoff('#FFFFFF', {karte: schein(), fleck: 0.05})} receiveShadow layers={OHNE_LINIE}><planeGeometry args={[0.735, 0.395]} /></mesh></G>; })}
        {/* Risskante */}
        {ab > 0 && new Array(9).fill(0).map((_, i) => <G key={i} p={[-BB / 2 + 0.035 + i * 0.069, 0.026, vz + 0.42 * ab - 0.004]} d={[-90, 0, 0]}><E3 u={[[-0.037, -0.02], [0.037, -0.02], [0, 0.055 + (i % 3) * 0.012]]} t={0.004} k={0} f={FARBE.rot} /></G>)}
        {/* Gläubiger schauen aus ihren Briefschlitzen */}
        {[-0.66, 0, 0.66].map((x, i) => <G key={x} p={[x, 0, KASSE + 0.22 - Math.abs(x) * 0.12]} d={[0, 180 + x * 14, 0]}><Glaeubiger name={['STROM', 'BANK', 'INKASSO'][i]} f={['#E3A92F', '#3C7FA6', '#7A4E8E'][i]} blick={[lauf(s, rissT + 1.0 + i * 0.12, rissT + 1.2 + i * 0.12, 0, [0.9, -0.8, -0.9][i]) - lauf(s, rissT + 1.9, rissT + 2.1, 0, [0.9, -0.8, -0.9][i]), -0.5 - 0.5 * lauf(s, rissT, rissT + 0.2, 0, 1)]} lid={Math.max(zwinker(s, rissT + 0.7 + i * 0.21, rissT + 2 + i * 0.1), lauf(s, rissT + 1.9, rissT + 2.3, 0, 0.45))} weit={lauf(s, rissT, rissT + 0.15, 0, 1) - lauf(s, rissT + 1.9, rissT + 2.3, 0, 1)} huepf={Math.abs(Math.sin(c((s - rissT) * 2.6) * 3.14)) * 0.05} /></G>)}
      </group>}</>};
};
/** Ein Gläubiger: Kasse mit Einwurfschlitz, aus dem zwei Augen schauen */
const Glaeubiger: React.FC<{name: string; f: string; blick: [number, number]; lid: number; weit: number; huepf: number}> = ({name, f, blick, lid, weit, huepf}) => { const t = malen(`kasse-${name}`, 560, 150, (x) => { x.fillStyle = '#FFFDF4'; x.fillRect(0, 0, 560, 150); inter(x, 900, name.length > 6 ? 88 : 104, FARBE.tinte); x.fillText(name, 280, 80); }); return <G p={[0, huepf, 0]}><K3 m={[0.56, 0.62, 0.36]} p={[0, 0.33, 0]} f={f} r={0.03} /><K3 m={[0.62, 0.05, 0.42]} p={[0, 0.655, 0]} f={f} r={0.015} /><K3 m={[0.6, 0.05, 0.4]} p={[0, 0.03, 0]} f="#2F3C48" r={0.01} /><K3 m={[0.44, 0.17, 0.02]} p={[0, 0.48, 0.18]} f="#1A1512" r={0.012} /><K3 m={[0.48, 0.03, 0.05]} p={[0, 0.58, 0.19]} f="#D7DEDC" r={0.008} s={{metall: 0.5}} /><Augen p={[0, 0.48, 0.2]} blick={blick} lid={lid} weit={weit} g={0.92} /><K3 m={[0.42, 0.12, 0.012]} p={[0, 0.24, 0.183]} f="#FFFDF4" r={0.004} /><F3 b={0.415} h={0.115} p={[0, 0.24, 0.1905]} f="#FFFFFF" s={{karte: t, fleck: 0.03}} linie={false} schatten={false} /></G>; };
const Verkauft = () => { const t = malen('verkauft', 760, 230, (x) => { x.fillStyle = '#FFFDF4'; x.fillRect(0, 0, 760, 230); x.strokeStyle = '#1F6B45'; x.lineWidth = 18; x.strokeRect(22, 22, 716, 186); inter(x, 900, 128, '#1F6B45'); x.fillText('VERKAUFT', 380, 120); }); return <><K3 m={[0.82, 0.25, 0.012]} f="#FFFDF4" r={0.004} /><F3 b={0.815} h={0.246} p={[0, 0, 0.0075]} f="#FFFFFF" s={{karte: t, fleck: 0.03}} linie={false} schatten={false} /></>; };

/** 10 · Der Fisch gehört jetzt dem Land. Gleiche Nähe wie im ersten Bild */
export const schluss = (s: number, T: Zeitplan): Szenenbild => {
  const kleb = schwung(s, T.gehoert + 0.25), Y = 1.1;
  const t = malen('inventar', 900, 420, (x) => { x.fillStyle = '#FFFDF4'; x.fillRect(0, 0, 900, 420); x.fillStyle = '#15564A'; x.fillRect(0, 0, 900, 120); inter(x, 800, 66, '#FFFFFF'); x.fillText('INVENTAR', 450, 64); inter(x, 900, 118, FARBE.tinte); x.fillText('DAS LAND', 450, 218); x.fillStyle = FARBE.tinte; for (let i = 0; i < 46; i++) x.fillRect(130 + i * 14, 310, 3 + ((i * 7) % 4) * 2, 72); });
  return {kam: fahrt(s, [[T.fisch - 0.1, [0.02, Y + 0.24, 1.3], [0, Y + 0.2, 0], 36], [T.ende, [0.02, Y + 0.24, 1.16], [0, Y + 0.19, 0], 36]]), optik: {fokus: 1.2, blende: 11, linie: 5.5, vignette: 0.42}, himmel: '#0E1F1D',
    bild: <><ambientLight intensity={0.95} color="#E8FFF7" /><Sonne von={[1.4, 3.6, 3]} nach={[0, 1, 0]} i={1.9} feld={2.6} f="#FFF6E2" karte={2048} /><G p={[0.02, -0.05, 3.4]}><Amtsraum an={0.8} blick={[0, -1]} lid={Math.max(0.3, zwinker(s, T.gehoert + 1.3))} /></G>
      <K3 m={[3, 0.07, 1.0]} p={[0, Y - 0.035, -0.05]} f="#C9A06A" r={0.012} s={{fleck: 0.3}} />
      <G p={[0, Y, 0]}><Aquarium s={s} fisch={{dreh: 70, blick: [lauf(s, T.fisch + 0.5, T.fisch + 0.8, 0.5, 0), 0.1], lid: Math.max(0.2, zwinker(s, T.fisch + 0.8, T.gehoert + 1.0, T.gehoert + 1.2)), maul: 0.4 + 0.4 * Math.sin(s * 5)}} />{s > T.gehoert + 0.2 && <G p={[-0.075, 0.075, 0.158 + (1 - Math.min(1, kleb)) * 0.2]} d={[0, 0, -5]} g={1 + (1 - kleb) * 0.5}><K3 m={[0.22, 0.103, 0.003]} f="#FFFDF4" r={0} /><F3 b={0.22} h={0.103} p={[0, 0, 0.0025]} f="#FFFFFF" s={{karte: t, fleck: 0.03}} linie={false} schatten={false} /></G>}</G>
      <G p={[0.36, Y, 0.1]} d={[0, -20, 0]}><W3 r={0.05} l={0.015} p={[0, 0.0075, 0]} f="#3C4B48" /><W3 r={0.014} l={0.07} p={[0, 0.05, 0]} f="#6E4327" /><Kugel p={[0, 0.1, 0]} r={0.024} f="#6E4327" /></G></>};
};
/** Titelbild: drei Türen im Spalt, alle schauen auf dasselbe Erbe */
export const titelbild = (): Szenenbild => ({kam: {pos: [0.12, 1.2, 6.5], ziel: [0.02, 1.02, 0], fov: 41, hoch: -0.2}, optik: {fokus: 3.1, blende: 2, linie: 6, vignette: 0.36}, himmel: '#12332D',
  bild: <><ambientLight intensity={1.15} color="#FFF1DE" /><Sonne von={[-2.2, 5, 5]} nach={[0, 0.7, 0.4]} i={2.6} feld={3.4} f="#FFF0D8" karte={2048} /><Boden x={-5} z={-0.02} b={10} h={7} karte={boden()} mass={0.72} />
    {[[-5, -1.99], [-0.91, -0.75], [0.35, 0.51], [1.59, 5]].map(([a, b]) => <Wand key={a} x={a} y={0} b={b - a} h={4} />)}{[-1.45, -0.2, 1.05].map((x) => <Wand key={x} x={x - 0.54} y={2.13} b={1.08} h={1.9} />)}
    {[0, 1, 3].map((i, j) => <G key={i} p={[0, 0, [-0.03, 0, -0.06][j]]}><Tuer x={(j - 1) * 1.25 - 0.2} t={TUEREN[i]} auf={[0.5, 0.62, 0.42][j]} augen={{h: [1.5, 1.62, 1.42][j], blick: [[0.7, -0.2, -0.95][j], -0.95], lid: [0.25, 0, 0.35][j], weit: [0, 1, 0][j]}} /></G>)}
    <G p={[0, 0, 0.85]}><G p={[0, 0, 1.15]}><Wagen s={3.2} besitzer="?" fisch={{dreh: 62, blick: [0.1, 0.1], lid: 0.3, maul: 0.5}} /></G>
    <Band b={0.19} um pkt={[[-0.28, 0.2, 1.45], [-0.28, 0.17, 1.55], [-0.27, 0.03, 1.62], [-0.1, 0.015, 1.8], [0.3, 0.02, 1.86], [0.5, 0.03, 2.04], [0.26, 0.015, 2.24], [-0.24, 0.02, 2.3], [-0.42, 0.03, 2.5], [-0.1, 0.015, 2.7], [0.4, 0.02, 2.85]]} /></G></>});
void weg;
