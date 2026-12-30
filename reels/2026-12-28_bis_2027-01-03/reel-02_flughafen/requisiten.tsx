import React from 'react';
import * as THREE from 'three';
import {OHNE_LINIE} from './buehne';
import {D3, E3, eck, F3, K3, kreis, malen, R3, S3, stoff, Viele, W3} from './teile';

// REQUISITEN für „Flughafen ohne Läden“: ein Modellflughafen auf der Werkbank. Platte oben = Höhe 0. Reisende sind bemalte Modellfiguren.
export type V3 = [number, number, number];
export const FARBE = {holz: '#D9A867', holzDunkel: '#8C5A30', matte: '#22608F', gold: '#F0B43A', koralle: '#F0603F', papier: '#F7EFDC', tinte: '#1C2433', glas: '#8FC4E0', wand: '#EDF1F2'};
export const G = (x: {p?: V3; d?: V3; g?: number | V3; children: React.ReactNode}) => <group position={x.p ?? [0, 0, 0]} rotation={(x.d ?? [0, 0, 0]).map((q) => (q * Math.PI) / 180) as V3} scale={x.g ?? 1}>{x.children}</group>;
export const inter = (c: CanvasRenderingContext2D, dick: number, g: number, f: string, a: CanvasTextAlign = 'center') => { c.font = `${dick} ${g}px Inter`; c.fillStyle = f; c.textAlign = a; c.textBaseline = 'middle'; c.letterSpacing = `${-0.02 * g}px`; };
const kugel = new THREE.SphereGeometry(1, 32, 22);
export const Kugel: React.FC<{p?: V3; r: number | V3; f: string; lack?: number; linie?: boolean; leucht?: number}> = ({p = [0, 0, 0], r, f, lack, linie = true, leucht}) => <mesh geometry={kugel} position={p} scale={typeof r === 'number' ? [r, r, r] : r} material={stoff(f, {lack, leucht})} castShadow={!leucht} layers={linie && !leucht ? 0 : OHNE_LINIE} />;
const reihe = (n: number) => new Array(n).fill(0).map((_, i) => i);
const wackel = (i: number) => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5; return x - Math.floor(x); };
const holzbild = (name: string, grund: string, ader: string) => malen(name, 1024, 1024, (c) => { c.fillStyle = grund; c.fillRect(0, 0, 1024, 1024); c.lineWidth = 3; for (const i of reihe(60)) { c.strokeStyle = ader; c.globalAlpha = 0.18 + wackel(i) * 0.4; c.beginPath(); const y = i * 17.5 + wackel(i + 9) * 9; c.moveTo(0, y); for (let x = 0; x <= 1024; x += 64) c.lineTo(x, y + Math.sin(x / 170 + i * 0.7) * (4 + 7 * wackel(i + 40))); c.stroke(); } c.globalAlpha = 1; });
/** Beschriftung, liegt flach. b × h in Raummaß */
export const Liegt: React.FC<{p: V3; b: number; h: number; karte: THREE.Texture; w?: number}> = ({p, b, h, karte, w = 0}) => <F3 b={b} h={h} p={p} d={[-90, 0, w]} f="#FFFFFF" s={{karte, schnitt: 0.35, versatz: 2}} linie={false} schatten={false} />;

// ─── Werkbank ──────────────────────────────────────────────────────────────────────────────────────────────────────────
export const Werkbank: React.FC<{kram?: boolean}> = ({kram = true}) => {
  const matte = malen('matte', 2048, 2048, (c) => { c.fillStyle = FARBE.matte; c.fillRect(0, 0, 2048, 2048); for (const i of reihe(65)) { c.strokeStyle = i % 4 ? 'rgba(190,225,255,.16)' : 'rgba(210,235,255,.42)'; c.lineWidth = i % 4 ? 2 : 4; const q = i * 32; c.beginPath(); c.moveTo(q, 0); c.lineTo(q, 2048); c.moveTo(0, q); c.lineTo(2048, q); c.stroke(); } });
  const zinn = (p: V3, f: string) => <G p={p}><W3 r={0.62} l={0.85} p={[0, 0.43, 0]} f="#E9EDF0" /><W3 r={0.63} l={0.5} p={[0, 0.42, 0]} f={f} linie={false} /><W3 r={0.67} l={0.12} p={[0, 0.9, 0]} f="#A8B4BC" s={{metall: 0.6}} /><W3 r={0.55} l={0.03} p={[0, 0.955, 0]} f={f} s={{lack: 0.9}} /></G>;
  return <group>
    <F3 b={34} h={34} p={[0, -0.6, 0]} d={[-90, 0, 0]} f="#FFFFFF" s={{karte: matte}} linie={false} />
    <K3 m={[120, 0.4, 90]} r={0} p={[0, -0.83, -8]} f="#5A3524" s={{fleck: 0.7}} linie={false} />
    <K3 m={[140, 60, 0.4]} r={0} p={[0, 20, -34]} f="#34557A" linie={false} />
    <Viele name="loch" g={() => new THREE.CircleGeometry(0.16, 12)} f="#223B58" linie={false} schatten={false} orte={reihe(30).flatMap((i) => reihe(16).map((j) => ({p: [-29 + i * 2, 1 + j * 2, -33.75] as V3})))} />
    {/* Werkzeug an der Wand, weit hinten und unscharf */}
    <G p={[-9, 13, -33]}><E3 u={eck(-0.7, -5, 1.4, 10, 0.2)} t={0.3} f="#E8BE4C" />{reihe(9).map((i) => <K3 key={i} m={[0.6, 0.08, 0.05]} p={[-0.35, -4 + i, 0.18]} f="#5A3524" linie={false} />)}</G>
    <G p={[-3.5, 14, -33]} d={[0, 0, 8]}><W3 r={0.35} l={4} p={[0, -2, 0]} f="#D9534A" /><W3 r={0.14} l={4} p={[0, 2, 0]} f="#C8D2DA" s={{metall: 0.8}} /></G>
    <G p={[9, 14, -33]}><E3 u={kreis(2.2)} t={0.4} loecher={[kreis(1.7)]} f="#DCA14A" /></G>
    {/* Schreibtischlampe */}
    <G p={[8.6, -0.6, -9]}><W3 r={1.3} l={0.3} p={[0, 0.15, 0]} f="#D9534A" s={{lack: 0.5}} /><S3 a={[0, 0.3, 0]} b={[1.6, 7, -0.6]} r={0.12} f="#C8D2DA" /><Kugel p={[1.6, 7, -0.6]} r={0.3} f="#D9534A" /><S3 a={[1.6, 7, -0.6]} b={[-1.6, 11, 1.6]} r={0.12} f="#C8D2DA" /><G p={[-1.9, 10.7, 1.9]} d={[24, 0, 32]}><D3 pkt={[[0.3, 0.9], [0.45, 0.7], [1.5, -0.7], [1.55, -0.8]]} f="#D9534A" s={{lack: 0.6}} /><Kugel p={[0, -0.45, 0]} r={0.6} f="#FFF0C4" leucht={2.2} /></G></G>
    {kram && <group>
      {zinn([-8.6, -0.6, 2.4], '#F0603F')}{zinn([-9.3, -0.6, 0.6], '#2F7FC4')}{zinn([8.7, -0.6, 3.4], '#F0B43A')}
      <G p={[8.2, -0.42, 9.4]} d={[0, 62, 0]}><W3 achse="x" r={0.17} l={5} n={6} f="#F0B43A" /><D3 achse="x" n={6} pkt={[[0.17, 0], [0.05, 0.42], [0, 0.55]]} p={[2.5, 0, 0]} f="#E9CFA0" /><W3 achse="x" r={0.175} l={0.4} p={[-2.6, 0, 0]} f="#F0603F" /></G>
      <G p={[-8.4, -0.5, 7.6]} d={[0, -74, 0]}><W3 achse="x" r={0.12} r2={0.07} l={4} f="#2B6E5B" s={{lack: 0.5}} /><W3 achse="x" r={0.12} l={0.8} p={[2.3, 0, 0]} f="#D8DEE2" s={{metall: 0.8}} /><D3 achse="x" pkt={[[0.12, 0], [0.16, 0.3], [0, 0.85]]} p={[2.7, 0, 0]} f="#5A3524" /></G>
    </group>}
  </group>;
};

// ─── Platte mit Piste, Vorfeld und rohen Stellen unter den Gebäuden ─────────────────────────────────────────────────────
export const ORT = {laeden: [0, 0, 0.7] as V3, parken: [-3.3, 0, -5.2] as V3, buero: [3.4, 0, -5.2] as V3};
const Stelle: React.FC<{p: V3; b: number; h: number; text: string; roh: THREE.Texture}> = ({p, b, h, text, roh}) => {
  const t = malen(`stelle${text}`, 1024, Math.round((1024 * h) / b), (c) => { const H = c.canvas.height; c.strokeStyle = '#5B4632'; c.lineWidth = 7; c.setLineDash([26, 14]); c.strokeRect(26, 26, 972, H - 52); c.font = `italic 800 ${Math.min(150, H * 0.5)}px Inter`; c.fillStyle = '#5B4632'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 512, H / 2 + 4); });
  return <G p={p}><F3 b={b} h={h} p={[0, 0.012, 0]} d={[-90, 0, 0]} f="#FFFFFF" s={{karte: roh}} linie={false} /><Liegt p={[0, 0.02, 0]} b={b} h={h} karte={t} />{[-1, 1].flatMap((i) => [-1, 1].map((j) => <W3 key={`${i}${j}`} r={0.13} l={0.012} p={[i * (b / 2 - 0.42), 0.022, j * (h / 2 - 0.28)]} f="#3A2415" linie={false} />))}</G>;
};
export const Platte: React.FC = () => {
  const roh = holzbild('roh', '#E8C38C', '#B98A50'), rand = '#C08B4E';
  return <group>
    <K3 m={[13.4, 0.6, 20.4]} r={0.05} p={[0, -0.31, 0]} f={rand} s={{fleck: 0.5}} />
    <K3 m={[13, 0.02, 20]} r={0} p={[0, -0.006, 0]} f="#7FA25E" s={{fleck: 0.9}} linie={false} />
    <K3 m={[13, 0.02, 6.6]} r={0} p={[0, -0.002, 3.0]} f="#8C99A8" s={{fleck: 0.3}} linie={false} /><K3 m={[13, 0.02, 8]} r={0} p={[0, -0.004, -4.2]} f="#B9BFBE" s={{fleck: 0.3}} linie={false} />
    {/* Piste */}<K3 m={[13, 0.03, 2.5]} r={0} p={[0, 0, 8.0]} f="#3D495A" s={{fleck: 0.4}} linie={false} />{[-1.05, 1.05].map((z) => <K3 key={z} m={[13, 0.034, 0.06]} r={0} p={[0, 0, 8 + z]} f="#F4F7FB" linie={false} />)}{reihe(9).map((i) => <K3 key={i} m={[0.8, 0.034, 0.11]} r={0} p={[-5.6 + i * 1.4, 0, 8]} f="#F4F7FB" linie={false} />)}{reihe(6).map((i) => <K3 key={i} m={[0.7, 0.036, 0.16]} r={0} p={[-6.0, 0, 7.12 + i * 0.35]} f="#F4F7FB" linie={false} />)}
    <Viele name="lampe" g={() => new THREE.SphereGeometry(0.06, 10, 8)} f="#FFE29A" s={{leucht: 1.6}} linie={false} schatten={false} orte={reihe(20).flatMap((i) => [6.62, 9.38].map((z) => ({p: [-6.2 + i * 0.65, 0.06, z] as V3})))} />
    {/* Rollwege */}{[-3, 3].map((x) => <K3 key={x} m={[0.07, 0.03, 4.6]} r={0} p={[x, 0.001, 3.9]} f="#F2C230" linie={false} />)}<K3 m={[13, 0.03, 0.07]} r={0} p={[0, 0.001, 6.2]} f="#F2C230" linie={false} />
    <Stelle p={ORT.laeden} b={10.4} h={1.7} text="LÄDEN" roh={roh} /><Stelle p={ORT.parken} b={5} h={3.6} text="PARKEN" roh={roh} /><Stelle p={ORT.buero} b={4.8} h={3.6} text="MIETEN" roh={roh} />
    {[[-6, -9.2], [-4.9, -9.4], [5.9, -9.1], [4.7, -9.4], [-6.0, -8], [6, -7.9], [1.7, -9.3], [-1.6, -9.4]].map(([x, z], i) => <G key={i} p={[x, 0, z]} g={0.8 + wackel(i) * 0.5}><W3 r={0.05} l={0.4} p={[0, 0.2, 0]} f="#6E4327" /><Kugel p={[0, 0.66, 0]} r={[0.32, 0.38, 0.32]} f={i % 2 ? '#4E8A4A' : '#5E9C4C'} /></G>)}
  </group>;
};
/** Gebäude mit Steckstiften. h = Hubhöhe */
export const Steck: React.FC<{p: V3; b: number; t: number; h: number; w?: number; faden?: boolean; children: React.ReactNode}> = ({p, b, t, h, w = 0, faden = true, children}) => <G p={[p[0], p[1] + h, p[2]]} d={[0, 0, w]}>
  <K3 m={[b, 0.1, t]} r={0.02} p={[0, 0.07, 0]} f={FARBE.holz} />{children}
  {h > 0.01 && [-1, 1].flatMap((i) => [-1, 1].map((j) => <W3 key={`${i}${j}`} r={0.11} l={0.42} p={[i * (b / 2 - 0.42), -0.18, j * (t / 2 - 0.26)]} f="#E8C38C" />))}
  {h > 0.01 && faden && [-1, 1].map((i) => <S3 key={i} a={[i * (b / 2 - 0.5), 0.1, 0]} b={[i * (b / 2 - 0.5), 22, 0]} r={0.018} f="#F4F7FB" linie={false} schatten={false} />)}
</G>;

// ─── Läden ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
const SHOPS: [string, string, string][] = [['KAFFEE', '#7A4527', '#FFE7C2'], ['DUFT', '#7D4FA8', '#FFFFFF'], ['PRESSE', '#D8392F', '#FFFFFF'], ['SNACKS', '#F0B43A', '#3A2415'], ['MODE', '#1F8A78', '#FFFFFF']];
const WARE = ['#F0603F', '#F0B43A', '#2F7FC4', '#F7EFDC', '#2E9C78', '#D65A8C'];
export const Laeden: React.FC<{licht?: number}> = ({licht = 1}) => <group>{SHOPS.map(([name, f, tf], i) => {
  const schild = malen(`shop${name}`, 512, 110, (c) => { c.fillStyle = f; c.fillRect(0, 0, 512, 110); inter(c, 900, 80, tf); c.fillText(name, 256, 60); });
  return <G key={name} p={[-4 + i * 2, 0.12, 0]}>
    <K3 m={[1.94, 1.2, 0.08]} r={0} p={[0, 0.6, -0.68]} f="#F6E7C6" /><K3 m={[1.94, 0.04, 1.4]} r={0} p={[0, 0.02, 0]} f="#E9DCC0" linie={false} />{[-1, 1].map((v) => <K3 key={v} m={[0.07, 1.2, 1.42]} r={0.01} p={[v * 0.96, 0.6, 0]} f="#F2F4F3" />)}
    <K3 m={[1.98, 0.1, 1.5]} r={0.02} p={[0, 1.22, 0]} f="#F2F4F3" /><K3 m={[1.9, 0.36, 0.1]} r={0.02} p={[0, 1.08, 0.72]} f={f} /><F3 b={1.7} h={0.32} p={[0, 1.08, 0.775]} f="#FFFFFF" s={{karte: schild, leucht: 0.95}} linie={false} />
    <K3 m={[1.7, 0.05, 0.3]} r={0} p={[0, 1.15, 0.1]} f="#FFE9B8" s={{leucht: 0.5 + licht * 0.9}} linie={false} />
    {[0.36, 0.64].map((y) => <K3 key={y} m={[1.7, 0.03, 0.24]} r={0} p={[0, y, -0.5]} f="#B98A50" />)}
    {reihe(9).flatMap((k) => [0.05, 0.38, 0.66].map((y, j) => { const n = k + j * 9 + i * 31; return <K3 key={n} m={[0.13, 0.13 + wackel(n) * 0.1, 0.14]} r={0.012} p={[-0.74 + k * 0.185, y + 0.09, -0.48]} f={WARE[Math.floor(wackel(n + 5) * 6)]} />; }))}
    <K3 m={[0.62, 0.34, 0.3]} r={0.02} p={[i % 2 ? 0.42 : -0.42, 0.19, 0.28]} f={f} /><K3 m={[0.66, 0.04, 0.34]} r={0.01} p={[i % 2 ? 0.42 : -0.42, 0.38, 0.28]} f="#F7EFDC" />
    {i === 0 && <G p={[-0.42, 0.4, 0.28]}><W3 r={0.07} r2={0.09} l={0.15} p={[0, 0.08, 0]} f="#FFFFFF" /><K3 m={[0.2, 0.2, 0.16]} r={0.02} p={[-0.2, 0.1, 0]} f="#C8D2DA" /></G>}
    {i === 2 && reihe(3).map((k) => <K3 key={k} m={[0.3, 0.05, 0.22]} r={0} p={[-0.45, 0.42 + k * 0.05, 0.28]} d={[0, k * 9, 0]} f={k % 2 ? '#F7EFDC' : '#E6E9EA'} />)}
  </G>; })}</group>;

// ─── Parkhaus und Büros ────────────────────────────────────────────────────────────────────────────────────────────────
export const Auto: React.FC<{p: V3; d?: V3; f: string; g?: number}> = ({p, d, f, g = 1}) => <G p={p} d={d} g={g}><K3 m={[0.62, 0.15, 0.3]} r={0.05} p={[0, 0.13, 0]} f={f} s={{lack: 0.6}} /><K3 m={[0.34, 0.14, 0.26]} r={0.05} p={[-0.03, 0.25, 0]} f="#24364C" s={{lack: 0.6}} /><K3 m={[0.26, 0.03, 0.25]} r={0.01} p={[-0.03, 0.32, 0]} f={f} />{[-0.18, 0.18].flatMap((x) => [-0.14, 0.14].map((z) => <W3 key={`${x}${z}`} achse="z" r={0.065} l={0.05} p={[x, 0.065, z]} f="#1D2530" />))}{[-0.09, 0.09].map((z) => <K3 key={z} m={[0.02, 0.04, 0.05]} r={0} p={[0.31, 0.14, z]} f="#FFF3C8" s={{leucht: 1}} linie={false} />)}</G>;
export const Parkhaus: React.FC<{schranke?: number}> = ({schranke = 0}) => { const p = malen('p', 256, 256, (c) => { c.fillStyle = '#1F62B8'; c.fillRect(0, 0, 256, 256); inter(c, 900, 200, '#FFFFFF'); c.fillText('P', 128, 138); });
  return <group>{[0.12, 0.82, 1.52, 2.22].map((y, j) => <group key={y}><K3 m={[4.6, 0.1, 3.2]} r={0.01} p={[0, y + 0.04, 0]} f="#CBD2D4" />{j < 3 && [-2.2, -0.75, 0.75, 2.2].flatMap((x) => [-1.5, 1.5].map((z) => <K3 key={`${x}${z}`} m={[0.14, 0.64, 0.14]} r={0} p={[x, y + 0.4, z]} f="#9DA9AE" />))}{j > 0 && <K3 m={[4.6, 0.2, 0.06]} r={0.01} p={[0, y + 0.18, 1.58]} f={j % 2 ? '#F0B43A' : '#EDF1F2'} />}{reihe(6).filter((k) => wackel(k + j * 7) > 0.15).map((k) => <Auto key={k} p={[-1.85 + k * 0.74, y + 0.09, 1.0 - (k % 2) * 0.04]} d={[0, 90, 0]} f={WARE[(k * 5 + j * 2) % 6]} />)}{j === 3 && reihe(5).map((k) => <Auto key={`h${k}`} p={[-1.6 + k * 0.8, y + 0.09, -0.8]} d={[0, -90, 0]} f={WARE[(k * 3 + 1) % 6]} />)}</group>)}
    <F3 b={0.9} h={0.9} p={[-1.7, 1.9, 1.64]} f="#FFFFFF" s={{karte: p}} linie={false} /><G p={[1.2, 0.1, 1.9]}><K3 m={[0.16, 0.36, 0.16]} p={[0, 0.18, 0]} f="#F0603F" /><G p={[0.04, 0.3, 0.02]} d={[0, 0, schranke * 78]}><K3 m={[1.1, 0.06, 0.05]} r={0.01} p={[0.55, 0, 0]} f="#F7F9FA" />{[0.3, 0.6, 0.9].map((x) => <K3 key={x} m={[0.13, 0.065, 0.055]} r={0} p={[x, 0, 0]} f="#E2412F" linie={false} />)}</G></G></group>; };
export const Bueros: React.FC = () => <group>{([[-1.1, 4.4, 1.9, '#5E8FB5'], [1.1, 3.1, 1.9, '#6FA3A8']] as [number, number, number, string][]).map(([x, h, b, f], q) => <G key={x} p={[x, 0.12, q ? 0.2 : -0.2]}><K3 m={[b, h, 2.4]} r={0.03} p={[0, h / 2, 0]} f={f} s={{lack: 0.3}} />{reihe(Math.floor(h / 0.44)).map((j) => <group key={j}><K3 m={[b + 0.06, 0.09, 2.46]} r={0.01} p={[0, 0.06 + j * 0.44, 0]} f="#EDF1F2" />{reihe(5).map((k) => <K3 key={k} m={[0.26, 0.24, 0.03]} r={0} p={[-0.7 + k * 0.35, 0.28 + j * 0.44, 1.2]} f={wackel(j * 5 + k + q * 40) > 0.45 ? '#FFE2A0' : '#2C4A66'} s={{leucht: wackel(j * 5 + k + q * 40) > 0.45 ? 1 : 0}} linie={false} />)}</group>)}<K3 m={[b + 0.08, 0.14, 2.5]} r={0.02} p={[0, h, 0]} f="#EDF1F2" /><K3 m={[0.6, 0.24, 0.5]} p={[0.2, h + 0.18, -0.3]} f="#AEBAC2" /></G>)}</group>;
/** Was zum Fliegen gehört und stehen bleibt: Abflughalle und Kontrollturm */
export const Halle: React.FC = () => <group><G p={[0, 0, -1.5]}><K3 m={[10.8, 1.7, 1.9]} r={0.04} p={[0, 0.86, 0]} f="#A9C4D4" s={{lack: 0.4}} />{reihe(19).map((i) => <K3 key={i} m={[0.07, 1.62, 0.06]} r={0} p={[-5.2 + i * 0.578, 0.86, 0.97]} f="#F4F7FB" />)}<K3 m={[10.6, 0.7, 0.03]} r={0} p={[0, 1.3, 0.955]} f="#FFE2A0" s={{leucht: 0.9}} linie={false} /><E3 u={[[-1.35, 0], [-0.9, 0.34], [0, 0.5], [0.9, 0.34], [1.35, 0], [1.3, -0.06], [-1.3, -0.06]]} t={11.2} p={[0, 1.76, 0]} d={[0, 90, 0]} f="#F2F4F3" /></G>
  <G p={[0.05, 0, -7.6]}><D3 pkt={[[0.75, 0], [0.5, 0.6], [0.42, 4.6], [0.62, 5.0]]} f="#EDF1F2" /><D3 n={10} pkt={[[0.7, 5], [1.05, 5.3], [1.2, 6]]} f="#5FB2D8" s={{lack: 0.5}} /><D3 pkt={[[1.32, 6], [1.28, 6.18], [0.3, 6.4], [0, 6.4]]} f="#F0603F" /><S3 a={[0, 6.4, 0]} b={[0, 7.4, 0]} r={0.035} f="#C8D2DA" /><Kugel p={[0, 7.45, 0]} r={0.09} f="#FF5A4E" leucht={2} /></G></group>;

// ─── Flugzeug (Bauart aus sandbox/raum-17b, eigener Code) ─────────────────────────────────────────────────────────────
export const Flugzeug: React.FC<{p: V3; d?: V3; s?: number; f?: string; faden?: boolean; rad?: boolean}> = ({p, d = [0, 0, 0], s = 0.74, f = '#F0603F', faden}) => <G p={p} d={d} g={s}>
  <D3 achse="x" n={40} f="#F7F9FA" s={{lack: 0.6}} pkt={[[0, -2.6], [0.1, -2.5], [0.22, -1.9], [0.32, -1.3], [0.36, -0.6], [0.36, 1.5], [0.33, 1.85], [0.26, 2.15], [0.14, 2.36], [0, 2.42]]} />
  {[1, -1].map((z) => <group key={z} scale={[1, 1, z]}><group rotation={[Math.PI / 2 - 0.07, 0, 0]} position={[0, -0.12, 0]}><E3 u={[[0.55, 0.15], [-0.75, 2.75], [-1.05, 2.75], [-0.62, 1.1], [-0.6, 0.15]]} t={0.07} k={0.02} f="#DCE4EA" s={{lack: 0.3}} /></group>
    <K3 m={[0.36, 0.3, 0.04]} r={0.01} p={[-0.92, 0.2, 2.74]} d={[0, 0, -18]} f={f} /><D3 achse="x" n={28} f={f} s={{lack: 0.5}} pkt={[[0.05, -0.42], [0.12, -0.3], [0.18, 0], [0.19, 0.26], [0.16, 0.32]]} p={[0.18, -0.36, 1.05]} /><D3 achse="x" pkt={[[0, 0.02], [0.15, 0], [0.16, 0.03]]} p={[0.46, -0.36, 1.05]} f="#1C2838" /><K3 m={[0.4, 0.14, 0.05]} r={0.01} p={[0.05, -0.2, 1.05]} f="#B7C5D3" />
    <group rotation={[Math.PI / 2, 0, 0]} position={[-2.1, 0.08, 0]}><E3 u={[[0.24, 0.08], [-0.24, 0.98], [-0.42, 0.98], [-0.24, 0.08]]} t={0.05} k={0.012} f="#DCE4EA" /></group>
    {reihe(17).map((i) => <K3 key={i} m={[0.07, 0.1, 0.03]} r={0.01} p={[-1.25 + i * 0.16, 0.09, 0.345]} f="#22344C" linie={false} />)}
    {[-0.12, 0.08].map((x) => <W3 key={x} achse="z" r={0.1} l={0.08} p={[-0.35 + x, -0.52, 0.32]} f="#1D2530" />)}<S3 a={[-0.37, -0.15, 0.3]} b={[-0.37, -0.52, 0.3]} r={0.03} f="#9FB0C0" /></group>)}
  <E3 u={[[-2.52, 0.2], [-2.62, 1.25], [-2.3, 1.25], [-1.5, 0.3]]} t={0.07} k={0.018} f={f} s={{lack: 0.5}} /><E3 u={[[2.02, 0.12], [2.2, 0.1], [2.1, 0.23], [1.92, 0.27]]} t={0.44} k={0.01} f="#1B2B44" /><W3 achse="z" r={0.075} l={0.12} p={[1.75, -0.54, 0]} f="#1D2530" /><S3 a={[1.75, -0.25, 0]} b={[1.75, -0.54, 0]} r={0.025} f="#9FB0C0" />
  {faden && [-1.4, 1.2].map((x) => <S3 key={x} a={[x, 0.3, 0]} b={[x, 34, 0]} r={0.024} f="#F4F7FB" linie={false} schatten={false} />)}
</G>;

// ─── Modellfiguren, Höhe 1, auf rundem Sockel ───────────────────────────────────────────────────────────────────────────
export type Mensch = {jacke: string; hose?: string; haar?: string; haut?: string; art?: 'kurz' | 'dutt' | 'muetze' | 'lang'; koffer?: string; schuerze?: string; arm?: number; lid?: number; blick?: number};
export const Figur: React.FC<Mensch & {p: V3; d?: V3; g?: number}> = ({p, d, g = 1, jacke, hose = '#2B3B55', haar = '#3A2415', haut = '#E9B48C', art = 'kurz', koffer, schuerze, arm = 0, lid = 0, blick = 0}) => <G p={p} d={d} g={g}>
  <W3 r={0.23} l={0.05} p={[0, 0.025, 0]} f="#2F3A44" s={{lack: 0.5}} />
  {[-1, 1].map((v) => <W3 key={v} r={0.058} r2={0.07} l={0.36} p={[v * 0.066, 0.23, 0]} f={hose} />)}{[-1, 1].map((v) => <K3 key={v} m={[0.09, 0.05, 0.16]} r={0.02} p={[v * 0.066, 0.075, 0.03]} f="#1D2530" />)}
  <D3 pkt={[[0, 0.38], [0.14, 0.38], [0.155, 0.5], [0.135, 0.66], [0.09, 0.72], [0, 0.735]]} f={jacke} />
  {schuerze && <E3 u={[[-0.1, 0.3], [0.1, 0.3], [0.085, 0.62], [-0.085, 0.62]]} t={0.03} k={0.006} p={[0, 0, 0.145]} f={schuerze} />}
  {[-1, 1].map((v) => <G key={v} p={[v * 0.14, 0.66, 0]} d={[v > 0 ? -arm : 0, 0, v * 12]}><W3 r={0.04} r2={0.046} l={0.27} p={[0, -0.13, 0]} f={jacke} /><Kugel p={[0, -0.28, 0]} r={0.043} f={haut} /></G>)}
  <W3 r={0.045} l={0.06} p={[0, 0.745, 0]} f={haut} />
  <G p={[0, 0.86, 0]} d={[0, blick, 0]}><Kugel r={[0.112, 0.125, 0.112]} f={haut} /><mesh geometry={kappe} material={stoff(haar, {beid: true})} position={[0, 0.012, -0.012]} rotation={[-0.32, 0, 0]} scale={[0.122, 0.13, 0.122]} castShadow />
    {[-1, 1].map((v) => <Kugel key={v} p={[v * 0.042, 0.004, 0.106]} r={[0.013, 0.017 * (1 - lid * 0.85), 0.008]} f="#1C2433" linie={false} />)}<Kugel p={[0, -0.022, 0.114]} r={0.015} f={haut} linie={false} />
    {art === 'dutt' && <Kugel p={[0, 0.115, -0.07]} r={0.058} f={haar} />}{art === 'lang' && <K3 m={[0.2, 0.2, 0.07]} r={0.03} p={[0, -0.06, -0.085]} f={haar} />}{art === 'muetze' && <G p={[0, 0.06, 0]}><mesh geometry={kappe} material={stoff(jacke === '#F0B43A' ? '#D8392F' : '#F0B43A', {beid: true})} scale={[0.128, 0.11, 0.128]} castShadow /><Kugel p={[0, 0.115, 0]} r={0.03} f="#FFFFFF" /></G>}</G>
  {koffer && <G p={[0.3, 0, -0.06]}><K3 m={[0.2, 0.3, 0.13]} r={0.03} p={[0, 0.21, 0]} f={koffer} s={{lack: 0.4}} />{[-0.05, 0, 0.05].map((x) => <K3 key={x} m={[0.015, 0.24, 0.135]} r={0} p={[x, 0.21, 0]} f="#FFFFFF" s={{o: 0.35}} linie={false} />)}{[-0.06, 0.06].map((x) => <W3 key={x} achse="x" r={0.025} l={0.03} p={[x, 0.035, 0]} f="#1D2530" />)}<R3 pkt={[[-0.05, 0.34, 0], [-0.05, 0.48, 0], [0.05, 0.48, 0], [0.05, 0.34, 0]]} r={0.01} f="#8FA0AC" /></G>}
</G>;
const kappe = new THREE.SphereGeometry(1, 30, 14, 0, Math.PI * 2, 0, Math.PI * 0.5);
export const LEUTE: Mensch[] = [{jacke: '#2F7FC4', koffer: '#F0603F'}, {jacke: '#F0B43A', art: 'lang', haar: '#8A4A22', koffer: '#2E9C78'}, {jacke: '#D65A8C', art: 'dutt', haar: '#1D1A1A', haut: '#A9714A', koffer: '#F0B43A'}, {jacke: '#2E9C78', art: 'muetze', koffer: '#2F7FC4'}, {jacke: '#7D4FA8', haut: '#7A4B30', haar: '#17110F', koffer: '#E6E9EA'}, {jacke: '#E6E9EA', haar: '#B9B4AA', koffer: '#7A4527'}];
/** Viele Figuren auf einmal: gleiche Form, jede eigene Jacke */
export const Menge: React.FC<{name: string; orte: {x: number; y?: number; z: number; w?: number}[]; g?: number}> = ({name, orte, g = 1}) => {
  const o = (y: number, k: V3, f: (i: number) => string) => orte.map((q, i) => ({p: [q.x, (q.y ?? 0) + y * g, q.z] as V3, k: k.map((a) => a * g) as V3, f: f(i)})), L = (i: number) => LEUTE[Math.floor(wackel(i) * 6)];
  const z = () => new THREE.CylinderGeometry(1, 1, 1, 14), k = () => new THREE.SphereGeometry(1, 14, 10), rumpf = () => new THREE.LatheGeometry([[0, 0], [0.9, 0], [1, 0.35], [0.85, 0.8], [0.5, 1], [0, 1.02]].map(([a, b]) => new THREE.Vector2(a, b)), 14);
  return <group><Viele name={`${name}s`} g={z} f="#FFFFFF" orte={o(0.025, [0.2, 0.05, 0.2], () => '#2F3A44')} linie={false} /><Viele name={`${name}b`} g={z} f="#FFFFFF" orte={o(0.22, [0.12, 0.36, 0.08], () => '#2B3B55')} /><Viele name={`${name}r`} g={rumpf} f="#FFFFFF" orte={o(0.38, [0.17, 0.36, 0.15], (i) => L(i).jacke)} /><Viele name={`${name}k`} g={k} f="#FFFFFF" orte={o(0.86, [0.112, 0.125, 0.112], (i) => L(i).haut ?? '#E9B48C')} /><Viele name={`${name}h`} g={k} f="#FFFFFF" orte={o(0.9, [0.12, 0.105, 0.12], (i) => L(i).haar ?? '#3A2415').map((q) => ({...q, p: [q.p[0], q.p[1], q.p[2] - 0.025 * g] as V3}))} linie={false} /></group>;
};

// ─── Geld ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const MUENZ: Record<string, [number, string, string, string, string]> = {'2': [0.5, '#D3D8DB', '#E5B84B', '2', 'EURO'], '1': [0.45, '#E5B84B', '#D3D8DB', '1', 'EURO'], '20': [0.43, '#E5B84B', '#E5B84B', '20', 'CENT'], '5': [0.41, '#C9774A', '#C9774A', '5', 'CENT'], '2c': [0.36, '#C9774A', '#C9774A', '2', 'CENT']};
export const Muenze: React.FC<{art: keyof typeof MUENZ | string; p: V3; d?: V3; g?: number}> = ({art, p, d, g = 1}) => { const [r, rand, kern, zahl, wort] = MUENZ[art];
  const bild = malen(`mz${art}`, 512, 512, (c) => { c.fillStyle = rand; c.beginPath(); c.arc(256, 256, 252, 0, 7); c.fill(); c.fillStyle = kern; c.beginPath(); c.arc(256, 256, 178, 0, 7); c.fill(); c.strokeStyle = 'rgba(60,35,10,.4)'; c.lineWidth = 7; c.beginPath(); c.arc(256, 256, 238, 0, 7); c.stroke(); if (rand !== kern) { c.beginPath(); c.arc(256, 256, 178, 0, 7); c.stroke(); } inter(c, 900, zahl.length > 1 ? 210 : 250, 'rgba(50,28,8,.85)'); c.fillText(zahl, 256, 236); inter(c, 900, 56, 'rgba(50,28,8,.85)'); c.fillText(wort, 256, 366); });
  return <G p={p} d={d} g={g}><W3 r={r} l={0.09} p={[0, 0, 0]} f={rand} s={{metall: 0.7}} n={48} /><Liegt p={[0, 0.0465, 0]} b={r * 1.94} h={r * 1.94} karte={bild} /></G>; };
/** Aufgeschlagenes Geschäftsbuch, Rücken entlang x = 0. auf 0…1 = Seite blättert */
export const Buch: React.FC<{auf?: number}> = ({auf = 1}) => { const seite = malen('seite', 1400, 1800, (c) => { c.fillStyle = FARBE.papier; c.fillRect(0, 0, 1400, 1800); c.strokeStyle = 'rgba(70,110,150,.28)'; c.lineWidth = 3; for (let y = 300; y < 1760; y += 62) { c.beginPath(); c.moveTo(70, y); c.lineTo(1330, y); c.stroke(); } inter(c, 900, 104, FARBE.tinte, 'left'); c.fillText('Fraport 2025', 80, 130); inter(c, 800, 58, '#6A5A48', 'left'); c.fillText('Betriebsergebnis, ganzer Konzern', 82, 228); });
  const leer = malen('leer', 700, 900, (c) => { c.fillStyle = '#F2E8D2'; c.fillRect(0, 0, 700, 900); c.strokeStyle = 'rgba(70,110,150,.28)'; c.lineWidth = 2; for (let y = 90; y < 880; y += 31) { c.beginPath(); c.moveTo(35, y); c.lineTo(665, y); c.stroke(); } });
  return <group><K3 m={[15.2, 0.2, 9.7]} r={0.08} p={[-3.7, -0.5, 0]} f="#A8322A" /><K3 m={[7.3, 0.36, 9.3]} r={0.05} p={[-7.45, -0.26, 0]} f="#EADFC6" /><K3 m={[7.3, 0.36, 9.3]} r={0.05} p={[0.05, -0.26, 0]} f="#EADFC6" />
    <F3 b={7.2} h={9.24} p={[0.05, -0.072, 0]} d={[-90, 0, 0]} f="#FFFFFF" s={{karte: seite}} linie={false} /><F3 b={7.2} h={9.24} p={[-7.45, -0.072, 0]} d={[-90, 0, 0]} f="#FFFFFF" s={{karte: leer}} linie={false} />
    {auf < 1 && <G p={[-3.65, -0.05, 0]} d={[0, 0, auf * 178]}><F3 b={7.2} h={9.24} p={[3.65, 0.02, 0]} d={[-90, 0, 0]} f="#FFFFFF" s={{karte: leer, beid: true}} /></G>}</group>; };
/** Zettel, der noch nicht abgezogen ist */
export const Zettel: React.FC<{text: string; p: V3; d?: V3; f: string}> = ({text, p, d, f}) => { const t = malen(`z${text}`, 640, 300, (c) => { c.fillStyle = f; c.fillRect(0, 0, 640, 300); inter(c, 900, 112, FARBE.tinte); c.fillText(text, 320, 118); inter(c, 800, 44, 'rgba(28,36,51,.75)'); c.fillText('noch nicht abgezogen', 320, 222); }); return <G p={p} d={d}><K3 m={[5.2, 0.05, 2.44]} r={0} f={f} /><F3 b={5.2} h={2.44} p={[0, 0.028, 0]} d={[-90, 0, 0]} f="#FFFFFF" s={{karte: t}} linie={false} schatten={false} /></G>; };
