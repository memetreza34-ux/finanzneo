import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {Text} from '../../src/v2/form';
import {c01, mix} from '../../src/v2/rechnen';
import {lauf} from '../design-09c2/v2';
import {BILDER, Bohrer} from '../lang-16/flowtex';
import {Zeile} from '../lang-16/kern';
import {Buehne, Kam} from './buehne';
import {Bohrgeraet} from './maschine';
import {F3, K3, malen, S3, Sonne, useZeichnung, Viele, W3} from './teile';

// 1991 standen 129 Bohrgeräte in den Büchern, 12 gab es (Heck 2006, zitiert nach Joswowitz 2024). Halle als Sinnbild: Die übrigen 117 sind Aufsteller aus Papier
const Buch = BILDER.b4, SP = 4, DX = 11.8, DZ = 6.4, platz = (i: number): [number, number, number] => [((i % SP) - (SP - 1) / 2) * DX, 0, -Math.floor(i / SP) * DZ];
const K = '#03110B', UMRISS = 'M-396 -8V-206L-318 -236L236 -366L290 -304L352 -296L406 -172V-8Z';
/** Dieselbe Zeichnung wie in Fassung A, aus Pappe geschnitten */
const Aufsteller = <svg xmlns="http://www.w3.org/2000/svg" width={1660} height={780} viewBox="-415 -382 830 390"><path d={UMRISS} fill="#F6EFDC" stroke={K} strokeWidth={6} strokeLinejoin="round" /><path d="M-396 -8V-206L-318 -236L-260 -248V-8Z" fill="#E9DDBF" opacity={0.6} /><g opacity={1}><Bohrer x={0} y={-4} leer /><Bohrer x={0} y={-4} leer /></g></svg>;
const fahrt = (t: number): Kam => { const k = lauf(t, 0, 6.2) + t * 0.002, m = (a: number, b: number) => mix(a, b, k); return {pos: [m(10, 1.2), m(2.1, 17), m(8.4, 24)], ziel: [m(5.2, 0), m(2.1, -0.5), m(0, -19)], fov: m(44, 47), roll: m(-1.5, 0)}; };
export const Halle: React.FC<{t: number}> = ({t}) => {
  const papier = useZeichnung(Aufsteller, 1660, 780, 'aufsteller'), an = (r: number) => lauf(t, 1.7 + r * 0.13, 2 + r * 0.13), L = 226, B = 54, H = 20, mitte = -L / 2 + 14;
  const boden = malen('boden', 2048, 2048, (c) => { c.fillStyle = '#93A09C'; c.fillRect(0, 0, 2048, 2048); for (let i = 0; i < 900; i++) { const x = (i * 733) % 2048, y = (i * 1181) % 2048, r = 10 + ((i * 97) % 90); c.fillStyle = i % 2 ? 'rgba(40,60,66,.035)' : 'rgba(255,250,235,.035)'; c.beginPath(); c.ellipse(x, y, r * 2, r, i, 0, 7); c.fill(); } c.strokeStyle = 'rgba(20,34,40,.35)'; c.lineWidth = 3; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 256, 0); c.lineTo(i * 256, 2048); c.moveTo(0, i * 256); c.lineTo(2048, i * 256); c.stroke(); } }); boden.wrapS = boden.wrapT = THREE.RepeatWrapping; boden.repeat.set(4, 6);
  const plaetze = new Array(129).fill(0).map((_, i) => platz(i)), traeger = new Array(22).fill(0).map((_, i) => 12 - i * 10.4);
  return <Buehne b={1920} h={1080} himmel="#B9CDC9" kam={fahrt(t)} optik={{fokus: mix(9, 21, lauf(t, 0.5, 6)), blende: mix(9, 1.4, lauf(t, 0.5, 5)), linie: 6, linieFern: 2, fern: [60, 130], vignette: 0.2}}>
    <fog attach="fog" args={['#BCD2CB', 45, 230]} /><hemisphereLight args={['#C2DAE8', '#8A8070', 1.75]} /><Sonne von={[-30, 58, 46]} nach={[0, 0, -30]} feld={66} i={3.3} f="#FFE9BE" karte={8192} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, mitte]} receiveShadow><planeGeometry args={[B, L + 60]} /><meshToonMaterial map={boden} /></mesh>
    {/* Stellplätze */}<Viele name="strich" g={() => new THREE.BoxGeometry(1, 0.012, 1)} f="#F0C04A" linie={false} schatten={false} orte={plaetze.flatMap(([x, , z]) => [{p: [x - DX / 2 + 0.3, 0.008, z - 0.1], k: [0.13, 1, DZ - 1.1]}, {p: [x, 0.008, z - DZ / 2 + 0.36], k: [DX - 0.6, 1, 0.13]}] as {p: [number, number, number]; k: [number, number, number]}[])} />
    {plaetze.slice(0, 12).map((p, i) => <Bohrgeraet key={i} p={p} schlitten={0.62} nr={i === 2 ? '1047' : undefined} schramme={i === 2} />)}
    {papier && <><Viele name="papier" g={() => { const g = new THREE.PlaneGeometry(9.7, 4.56); g.translate(0, 2.24, 0); return g; }} f="#FFFFFF" s={{karte: papier, schnitt: 0.5, beid: true, fleck: 0.05}} linie={false} orte={plaetze.slice(12).map(([x, y, z], i) => ({p: [x, y, z], d: [-5, ((i * 7) % 7) - 3, 0]}))} />
      <Viele name="fuss" g={() => new THREE.BoxGeometry(0.12, 1.9, 0.12)} f="#A9764C" orte={plaetze.slice(12).flatMap(([x, , z]) => [-2.4, 2.4].map((d) => ({p: [x + d, 0.82, z - 0.62] as [number, number, number], d: [34, 0, 0] as [number, number, number]})))} /></>}
    {/* Halle */}
    {[-1, 1].map((s) => <group key={s}><K3 m={[0.3, 6, L]} r={0} p={[s * B / 2, 3, mitte]} f="#5E8286" /><K3 m={[0.3, 4, L]} r={0} p={[s * B / 2, 13, mitte]} f="#6C9296" /><Viele name="rippe" g={() => new THREE.BoxGeometry(0.14, 6, 0.2)} f="#547579" orte={new Array(184).fill(0).map((_, i) => ({p: [s * (B / 2 - 0.2), 3, 13 - i * 1.23]}))} /><Viele name="sprosse" g={() => new THREE.BoxGeometry(0.16, 5, 0.16)} f="#3D565A" orte={new Array(92).fill(0).map((_, i) => ({p: [s * B / 2, 8.5, 13 - i * 2.46]}))} />{[6, 8.5, 11].map((y) => <K3 key={y} m={[0.3, 0.16, L]} r={0} p={[s * B / 2, y, mitte]} f="#3D565A" />)}</group>)}
    {traeger.map((z) => <group key={z}>{[-B / 2 + 0.7, B / 2 - 0.7].map((x) => <group key={x} position={[x, 0, z - 2.6]}>{<><K3 m={[0.5, H, 0.1]} r={0.01} p={[0, H / 2, 0.22]} f="#3F6B70" /><K3 m={[0.5, H, 0.1]} r={0.01} p={[0, H / 2, -0.22]} f="#3F6B70" /><K3 m={[0.08, H, 0.4]} r={0} p={[0, H / 2, 0]} f="#345A5F" /></>}</group>)}
      {[H, H + 2.2].map((y) => <K3 key={y} m={[B, 0.26, 0.3]} r={0.01} p={[0, y, z - 2.6]} f="#3F6B70" />)}{new Array(20).fill(0).map((_, i) => { const x = -B / 2 + (i * B) / 20; return <S3 key={i} a={[x, i % 2 ? H : H + 2.2, z - 2.6]} b={[x + B / 20, i % 2 ? H + 2.2 : H, z - 2.6]} r={0.07} f="#4B7A7F" />; })}</group>)}
    {/* Dachbahnen lassen Licht durch: Streifen am Boden */}{new Array(21).fill(0).map((_, i) => <K3 key={i} m={[B, 0.2, 4.2]} r={0} p={[0, H + 2.5, 4 - i * 10.4]} f="#5B7F84" linie={false} />)}
    {/* Tor hinten */}<K3 m={[B, H + 3, 0.4]} r={0} p={[0, H / 2 + 1, 14 - L]} f="#6C9296" /><F3 b={22} h={9.5} p={[0, 4.75, 14 - L + 0.25]} f="#FFF6DC" s={{leucht: 1.25}} />
    {/* Lampen gehen Reihe für Reihe an */}{traeger.slice(0, 10).flatMap((z, r) => [-DX, DX].map((x) => { const a = an(r); return <group key={`${r}${x}`} position={[x, H - 4, z - 7]}><S3 a={[0, 0.5, 0]} b={[0, 6, 0]} r={0.03} f="#22343A" /><W3 r={0.75} r2={0.3} l={0.6} p={[0, 0.3, 0]} f="#2C4248" /><W3 r={0.66} l={0.06} p={[0, -0.02, 0]} f="#FFE9B0" s={{leucht: 0.35 + a * 2.2}} /></group>; }))}
  </Buehne>;
};
export const HalleC: React.FC = () => { const t = useCurrentFrame() / 30, e = lauf(t, 4.6, 5.3), e2 = lauf(t, 5.7, 6.3); return <AbsoluteFill style={{background: '#10181C'}}><Halle t={t} />
  <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}><defs><linearGradient id="fo" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#06151A" stopOpacity={0.8} /><stop offset="1" stopColor="#06151A" stopOpacity={0} /></linearGradient><linearGradient id="fu" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#06151A" stopOpacity={0} /><stop offset="1" stopColor="#06151A" stopOpacity={0.75} /></linearGradient></defs><rect width={1920} height={330} fill="url(#fo)" opacity={e} /><rect y={930} width={1920} height={150} fill="url(#fu)" />
    <g opacity={e} transform={`translate(0 ${(1 - e) * -30})`}><Text x={90} y={150} g={112} a="start">129</Text><Text x={330} y={150} g={52} a="start" dick={800} eng={-0.01}>in den Büchern</Text></g><g opacity={e2} transform={`translate(0 ${(1 - e2) * -30})`}><Text x={1830} y={150} g={52} a="end" dick={800} eng={-0.01} f="#F2B134">wirklich da</Text><Text x={1500} y={150} g={112} a="end" f="#F2B134">12</Text></g>
    <Zeile q="1991, Heck 2006, zitiert nach Joswowitz, Junior Management Science 9(4), 2024 · Halle als Sinnbild" /></svg></AbsoluteFill>; };
void c01;
export const HalleA: React.FC = () => <Buch />;
