import React from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {lauf, mix} from '../../../src/shorts/kern';
import {Kam, OHNE_LINIE} from './buehne';
import {stoff, Stoff, Viele} from './teile';

// Zusätze für die Räume dieser Woche: Kamerafahrt, Bildpunkt eines Raumpunkts, bewegte Stäbe, Autos und Leute in Mengen
export type V3 = [number, number, number];
export type Halt = [t: number, pos: V3, ziel: V3, fov: number];
export const fahrt = (s: number, h: Halt[], hoch = 0.2): Kam => { let i = 0; while (i < h.length - 2 && s >= h[i + 1][0]) i++; const a = h[i], b = h[Math.min(i + 1, h.length - 1)], k = b[0] > a[0] ? lauf(s, a[0], b[0], 0, 1) : 1, m = (x: V3, y: V3) => x.map((q, j) => mix(q, y[j], k)) as V3; return {pos: m(a[1], b[1]), ziel: m(a[2], b[2]), fov: mix(a[3], b[3], k), hoch}; };
/** Wo liegt ein Raumpunkt im Bild? [x, y, Bildpunkte je Meter]. Für Schrift, die zu einem Ding im Raum gehört */
export const imBild = (k: Kam, p: V3): V3 => { const q = new THREE.PerspectiveCamera(k.fov, 1080 / 1920, 0.1, 500); q.position.set(...k.pos); q.lookAt(...k.ziel); q.updateMatrixWorld(); q.updateProjectionMatrix(); q.projectionMatrix.elements[9] = -(k.hoch ?? 0); const v = new THREE.Vector3(...p), d = v.clone().applyMatrix4(q.matrixWorldInverse).z; v.project(q); return [(v.x + 1) * 540, (1 - v.y) * 960, 960 / (Math.tan((k.fov * Math.PI) / 360) * Math.max(0.1, -d))]; };
const EINS = new THREE.CylinderGeometry(1, 1, 1, 14), HOCH = new THREE.Vector3(0, 1, 0);
/** Stab zwischen zwei bewegten Punkten */
export const Stab: React.FC<{a: V3; b: V3; r: number; f: string; s?: Stoff}> = ({a, b, r, f, s}) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), l = A.distanceTo(B); return <mesh geometry={EINS} material={stoff(f, s)} position={A.clone().add(B).multiplyScalar(0.5)} quaternion={new THREE.Quaternion().setFromUnitVectors(HOCH, B.clone().sub(A).normalize())} scale={[r, l, r]} castShadow receiveShadow layers={s?.leucht ? OHNE_LINIE : 0} />; };
const form = (u: [number, number][], b: number, k = 0.06) => { const s = new THREE.Shape(u.map(([x, y]) => new THREE.Vector2(x, y))), g = new THREE.ExtrudeGeometry(s, {depth: b - 2 * k, bevelEnabled: true, bevelSize: k, bevelOffset: -k, bevelThickness: k, bevelSegments: 3}); g.translate(0, 0, -b / 2 + k); return g; };
const glatt = (g: THREE.BufferGeometry[]) => mergeGeometries(g.map((x) => { const y = x.index ? x.toNonIndexed() : x; y.deleteAttribute('uv'); return y; }))!;
const box = (b: number, h: number, t: number, x: number, y: number, z: number) => { const g = new THREE.BoxGeometry(b, h, t); g.translate(x, y, z); return g; };
const wal = (r: number, l: number, x: number, y: number, z: number) => { const g = new THREE.CylinderGeometry(r, r, l, 28); g.rotateX(Math.PI / 2); g.translate(x, y, z); return g; };
const vier = (f: (x: number, z: number) => THREE.BufferGeometry[]) => [[-1.22, 0.8], [1.22, 0.8], [-1.22, -0.8], [1.22, -0.8]].flatMap(([x, z]) => f(x, z));
/** Kleinwagen, frei gezeichnet, ohne Marke. Fährt nach +x, steht auf y = 0 */
export const AUTO = {
  blech: () => glatt([form([[-1.95, 0.42], [-1.72, 0.3], [1.75, 0.3], [2, 0.42], [2.04, 0.72], [1.86, 0.95], [0.98, 1.06], [-1.86, 1.1], [-2.02, 0.84]], 1.76, 0.1), form([[-1.72, 1.5], [-1.52, 1.62], [0.02, 1.62], [0.2, 1.53]], 1.5, 0.05), ...[-0.72, 0.72].flatMap((z) => [box(0.13, 0.5, 0.07, -0.52, 1.3, z), box(0.34, 0.5, 0.07, -1.6, 1.28, z)])]),
  glas: () => form([[-1.84, 1.04], [-1.68, 1.52], [0.14, 1.54], [0.96, 1.02]], 1.46, 0.04),
  reifen: () => glatt([...vier((x, z) => [wal(0.36, 0.26, x, 0.36, z)]), box(0.1, 0.16, 1.5, 2.03, 0.42, 0), box(0.1, 0.14, 1.5, -2.02, 0.44, 0)]),
  felge: () => glatt([...vier((x, z) => [wal(0.21, 0.3, x, 0.36, z)]), box(0.05, 0.13, 0.5, 2.06, 0.62, 0), box(0.05, 0.13, 0.5, -2.07, 0.66, 0)]),
  vorn: () => glatt([-0.62, 0.62].map((z) => box(0.12, 0.17, 0.34, 1.96, 0.78, z))), hinten: () => glatt([-0.7, 0.7].map((z) => box(0.1, 0.22, 0.24, -1.99, 0.86, z))),
  plane: () => form([[-2.16, 0.02], [-2.12, 1.0], [-1.86, 1.64], [0.08, 1.74], [1.05, 1.16], [2.1, 1.0], [2.18, 0.02]], 1.96, 0.12),
};
export type Platz = {p: V3; d?: V3; k?: V3; f?: string};
export const Autos: React.FC<{orte: Platz[]; an?: boolean}> = ({orte, an}) => orte.length ? <><Viele name="ablech" g={AUTO.blech} orte={orte} f="#ffffff" s={{lack: 0.8, fleck: 0.05}} /><Viele name="aglas" g={AUTO.glas} orte={orte.map(({p, d, k}) => ({p, d, k}))} f="#27435E" s={{lack: 1, metall: 0.5}} /><Viele name="areifen" g={AUTO.reifen} orte={orte.map(({p, d, k}) => ({p, d, k}))} f="#1B1F28" /><Viele name="afelge" g={AUTO.felge} orte={orte.map(({p, d, k}) => ({p, d, k}))} f="#C9D2DC" s={{metall: 0.6}} /><Viele name="avorn" g={AUTO.vorn} orte={orte.map(({p, d, k}) => ({p, d, k}))} f="#FFF2C4" s={an ? {leucht: 1.6} : {}} /><Viele name="ahinten" g={AUTO.hinten} orte={orte.map(({p, d, k}) => ({p, d, k}))} f="#D8323C" /></> : null;
const dreh = (p: [number, number][]) => { const g = new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), 26); return g; };
const kugel = (r: number, x: number, y: number, z: number, sy = 1) => { const g = new THREE.SphereGeometry(r, 22, 16); g.scale(1, sy, 1); g.translate(x, y, z); return g; };
/** Leute in Mengen: Mantel, Kopf, Haar, Augen, Beine. Schauen nach +z, 1,75 m groß */
const LEUTE = {
  mantel: () => glatt([dreh([[0.001, 0.36], [0.33, 0.36], [0.33, 0.5], [0.29, 0.95], [0.25, 1.2], [0.13, 1.33], [0.001, 1.34]]), ...[-1, 1].map((x) => { const g = new THREE.CapsuleGeometry(0.082, 0.48, 4, 10); g.rotateZ(x * 0.2); g.translate(x * 0.33, 0.93, 0.03); return g; })]),
  kopf: () => glatt([kugel(0.225, 0, 1.52, 0, 1.06), ...[-1, 1].map((x) => kugel(0.085, x * 0.4, 0.63, 0.05)), kugel(0.045, 0, 1.49, 0.225)]), haar: () => { const g = new THREE.SphereGeometry(0.245, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.5); g.rotateX(-0.42); g.translate(0, 1.55, -0.015); return g; },
  augen: () => glatt([-1, 1].map((x) => kugel(0.03, x * 0.085, 1.55, 0.2, 1.4))), beine: () => glatt([-1, 1].flatMap((x) => [(() => { const g = new THREE.CylinderGeometry(0.1, 0.09, 0.36, 14); g.translate(x * 0.13, 0.2, 0); return g; })(), box(0.17, 0.09, 0.3, x * 0.13, 0.045, 0.06)])),
};
export type Mensch = {p: V3; d?: V3; k?: V3; f: string; haut?: string; haar?: string; hose?: string};
export const HAUT = ['#F2C9A5', '#C98B5E', '#8A5636', '#F6D8BD', '#A86E46'], HAAR = ['#2B1C14', '#7A4524', '#D9A441', '#1B1B22', '#B8482E', '#9AA0A8'];
export const Leute: React.FC<{wer: Mensch[]}> = ({wer}) => wer.length ? <>{([['mantel', (w: Mensch) => w.f], ['kopf', (w: Mensch, i: number) => w.haut ?? HAUT[i % 5]], ['haar', (w: Mensch, i: number) => w.haar ?? HAAR[(i * 5 + 1) % 6]], ['augen', () => '#0B0F16'], ['beine', (w: Mensch) => w.hose ?? '#2A3040']] as [keyof typeof LEUTE, (w: Mensch, i: number) => string][]).map(([t, f]) => <Viele key={t} name={`l${t}`} g={LEUTE[t]} orte={wer.map((w, i) => ({p: w.p, d: w.d, k: w.k, f: f(w, i)}))} f="#ffffff" />)}</> : null;
