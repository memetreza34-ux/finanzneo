import React, {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {OHNE_LINIE} from './buehne';
import {D3, E3, eck, F3, K3, kreis, malen, R3, S3, stoff, W3} from './teile';

// REQUISITEN für „Das Erbe, das keiner will“. Maße in Metern, Nullpunkt immer am Boden in der Mitte.
export type V3 = [number, number, number];
export const FARBE = {rot: '#D23B2E', papier: '#F6EBD2', tapete: '#1E6A5D', tapeteHell: '#2E8474', holz: '#8A5530', holzHell: '#C48748', gold: '#E2A93B', amt: '#A9C7BD', tinte: '#2A1A14'};
const inter = (c: CanvasRenderingContext2D, dick: number, g: number, f: string, a: CanvasTextAlign = 'center') => { c.font = `${dick} ${g}px Inter`; c.fillStyle = f; c.textAlign = a; c.textBaseline = 'middle'; c.letterSpacing = `${-0.02 * g}px`; };
const G = (x: {p?: V3; d?: V3; g?: number | V3; children: React.ReactNode}) => <group position={x.p ?? [0, 0, 0]} rotation={(x.d ?? [0, 0, 0]).map((q) => (q * Math.PI) / 180) as V3} scale={x.g ?? 1}>{x.children}</group>;
export {G};

// ─── Karls Tapete. Muster läuft in Weltmaßen durch, deshalb passt die neue Bahn später genau über die Tür ────────────
const KACHEL = 0.62;
const muster = (name: string, grund: string, hell: string, dunkel: string) => {
  const t = malen(name, 512, 512, (c) => {
    c.fillStyle = grund; c.fillRect(0, 0, 512, 512);
    const blatt = (x: number, y: number, w: number, l: number, f: string) => { c.save(); c.translate(x, y); c.rotate(w); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * 0.34, -l * 0.5, 0, -l); c.quadraticCurveTo(-l * 0.34, -l * 0.5, 0, 0); c.fillStyle = f; c.fill(); c.restore(); };
    for (const [x, y] of [[128, 150], [384, 406], [128, 662], [384, -106]]) {
      c.strokeStyle = dunkel; c.lineWidth = 9; c.beginPath(); c.moveTo(x, y + 112); c.lineTo(x, y - 20); c.stroke();
      for (const [w, l] of [[0, 104], [0.75, 88], [-0.75, 88], [1.5, 62], [-1.5, 62]]) blatt(x, y, w, l, hell);
      for (const w of [0.95, -0.95]) blatt(x, y + 84, w, 58, dunkel);
      c.fillStyle = FARBE.gold; c.beginPath(); c.arc(x, y - 4, 12, 0, 7); c.fill();
    }
    for (const [x, y] of [[384, 150], [128, 406]]) { c.fillStyle = dunkel; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
};
export type Tapetenart = 'flur' | 'amt' | 'stube';
const TAP: Record<Tapetenart, [string, string, string]> = {flur: [FARBE.tapete, FARBE.tapeteHell, '#154F46'], amt: ['#B4CFC5', '#BAD5CB', '#AAC6BB'], stube: ['#D98A3D', '#E8A65A', '#B96C2A']};
/** Wandstück x…x+b, y…y+h in der Ebene z = 0, schaut nach +z. Muster in Weltmaß */
export const Wand: React.FC<{x: number; y: number; b: number; h: number; z?: number; art?: Tapetenart; mass?: number; beid?: boolean}> = ({x, y, b, h, z = 0, art = 'flur', mass = 1}) => {
  const g = useMemo(() => { const q = new THREE.PlaneGeometry(b, h), u = q.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, (x + u.getX(i) * b) / (KACHEL * mass), (y + u.getY(i) * h) / (KACHEL * mass)); return q; }, [x, y, b, h, mass]);
  useEffect(() => () => g.dispose(), [g]);
  return b <= 0 || h <= 0 ? null : <mesh geometry={g} position={[x + b / 2, y + h / 2, z]} material={stoff('#FFFFFF', {karte: muster(`tap-${art}`, ...TAP[art]), fleck: 0.1})} receiveShadow castShadow />;
};

// ─── Der Fisch ────────────────────────────────────────────────────────────────────────────────────────────────────────
const kugel = new THREE.SphereGeometry(1, 40, 28);
const Kugel: React.FC<{p?: V3; r: number | V3; f: string; lack?: number; linie?: boolean; leucht?: number; o?: number}> = ({p = [0, 0, 0], r, f, lack, linie = true, leucht, o}) => <mesh geometry={kugel} position={p} scale={typeof r === 'number' ? [r, r, r] : r} material={stoff(f, {lack, leucht, o})} castShadow={!leucht && !o} layers={linie && !leucht && !o ? 0 : OHNE_LINIE} />;
export {Kugel};
/** Goldfisch, etwa 20 cm. dreh = 0 schaut nach rechts, 90 in die Kamera. blick = Pupillen, lid 0 offen … 1 zu, maul 0…1 */
export const Fisch: React.FC<{p?: V3; dreh?: number; s: number; blick?: [number, number]; lid?: number; maul?: number; g?: number}> = ({p = [0, 0, 0], dreh = 25, s, blick = [0, 0], lid = 0, maul = 0, g = 1}) => {
  const w = Math.sin(s * 5.2), f = Math.sin(s * 7.5);
  return <G p={[p[0], p[1] + Math.sin(s * 1.7) * 0.006, p[2]]} d={[0, -dreh, Math.sin(s * 1.3) * 3]} g={g}>
    <Kugel r={[0.088, 0.066, 0.05]} f="#F27B21" lack={0.6} />
    <Kugel p={[0.012, -0.02, 0]} r={[0.07, 0.046, 0.0475]} f="#FFB45A" linie={false} />
    <G p={[-0.075, 0.004, 0]} d={[0, w * 24, 0]}><E3 u={[[0.012, 0.014], [-0.03, 0.05], [-0.088, 0.066], [-0.07, 0.022], [-0.055, 0], [-0.072, -0.026], [-0.084, -0.06], [-0.03, -0.044], [0.012, -0.014]]} t={0.01} k={0.003} f="#E9641A" /></G>
    <G p={[-0.005, 0.052, 0]}><E3 u={[[-0.05, 0], [-0.052, 0.03], [-0.02, 0.05], [0.02, 0.034], [0.044, 0]]} t={0.01} k={0.003} f="#E9641A" /></G>
    {[1, -1].map((v) => <React.Fragment key={v}>
      <G p={[0.012, -0.016, v * 0.046]} d={[v * (32 + f * 16), 0, -28]}><E3 u={[[0, 0.01], [-0.05, 0.016], [-0.058, -0.008], [-0.035, -0.022], [0, -0.01]]} t={0.008} k={0.002} f="#E9641A" /></G>
      <G p={[0.052, 0.02, v * 0.034]} d={[0, v * -24, 0]}>
        <G g={[1, Math.max(0.12, 1 - lid), 1]}><Kugel r={[0.022, 0.0245, 0.0185]} f="#FFFDF3" lack={0.3} /></G>
        {lid < 0.75 && <G p={[0.0035 + blick[0] * 0.006, blick[1] * 0.008, v * 0.0125]}><Kugel r={[0.0105, 0.0125, 0.0082]} f="#130C0A" linie={false} /><Kugel p={[0.0035, 0.005, v * 0.0068]} r={0.0032} f="#FFFFFF" leucht={1} /></G>}
        {lid > 0.05 && <G p={[0, 0.012 - lid * 0.012, 0]}><Kugel p={[0, 0.0045, 0]} r={[0.0232, 0.0165, 0.0196]} f="#F27B21" /></G>}
      </G>
    </React.Fragment>)}
    <Kugel p={[0.0845, -0.014, 0]} r={[0.0075, 0.006 + maul * 0.009, 0.013 - maul * 0.004]} f="#7A2B12" />
  </G>;
};
/** Aquarium 0,56 × 0,36 × 0,28 */
export const Aquarium: React.FC<{s: number; fisch?: Omit<React.ComponentProps<typeof Fisch>, 's'>; licht?: number}> = ({s, fisch, licht = 1}) => <group>
  <K3 m={[0.6, 0.03, 0.32]} p={[0, 0.015, 0]} f="#2B2320" r={0.008} /><K3 m={[0.6, 0.045, 0.32]} p={[0, 0.375, 0]} f="#2B2320" r={0.01} /><K3 m={[0.36, 0.014, 0.05]} p={[0, 0.35, 0]} f="#FFF6D8" s={{leucht: 0.4 + licht * 1.2}} />
  {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <K3 key={i} m={[0.012, 0.33, 0.012]} p={[a * 0.281, 0.19, b * 0.141]} f="#2B2320" r={0} />)}
  <K3 m={[0.55, 0.05, 0.27]} p={[0, 0.055, 0]} f="#E9C98A" r={0.02} s={{fleck: 0.5}} />
  {new Array(16).fill(0).map((_, i) => <Kugel key={i} p={[-0.25 + ((i * 0.137) % 0.5), 0.083, 0.03 + ((i * 0.071) % 0.09)]} r={0.007 + (i % 3) * 0.003} f={['#B98A55', '#D8D2C2', '#8E6C4B'][i % 3]} linie={false} />)}
  {/* Burg */}
  <G p={[0.175, 0.075, -0.05]}><K3 m={[0.11, 0.1, 0.08]} p={[0, 0.05, 0]} f="#9AA4A6" r={0.006} /><W3 r={0.027} l={0.16} p={[-0.055, 0.08, 0]} f="#AEB8BA" /><W3 r={0.023} l={0.13} p={[0.055, 0.065, 0]} f="#AEB8BA" /><W3 r={0.034} r2={0.002} l={0.05} p={[-0.055, 0.185, 0]} f="#C9503C" /><W3 r={0.03} r2={0.002} l={0.045} p={[0.055, 0.152, 0]} f="#C9503C" /><K3 m={[0.034, 0.05, 0.01]} p={[0, 0.025, 0.041]} f="#2B2320" r={0} /></G>
  {/* Pflanzen */}
  {[[-0.235, 0.24, 0], [-0.205, 0.19, 1], [-0.25, 0.15, 2], [0.09, 0.14, 3], [0.25, 0.2, 4]].map(([x, h, k], i) => { const q = Math.sin(s * 1.4 + k * 1.9) * 0.018; return <Halm key={i} von={[x, 0.07, -0.06 + (i % 2) * 0.05]} h={h} q={q} f={i % 2 ? '#3FA45B' : '#2C8A4C'} />; })}
  {/* Wasser und Glas */}
  <mesh position={[0, 0.195, 0]} layers={OHNE_LINIE} material={stoff('#4FC3D9', {o: 0.26})}><boxGeometry args={[0.552, 0.29, 0.27]} /></mesh>
  <mesh position={[0, 0.341, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={OHNE_LINIE} material={stoff('#D8FBFF', {leucht: 0.9, o: 0.5})}><planeGeometry args={[0.55, 0.27]} /></mesh>
  <mesh position={[-0.19, 0.2, 0.1435]} rotation={[0, 0, -0.32]} layers={OHNE_LINIE} material={stoff('#FFFFFF', {leucht: 1, o: 0.17})}><planeGeometry args={[0.035, 0.24]} /></mesh>
  <mesh position={[-0.145, 0.2, 0.1435]} rotation={[0, 0, -0.32]} layers={OHNE_LINIE} material={stoff('#FFFFFF', {leucht: 1, o: 0.12})}><planeGeometry args={[0.012, 0.24]} /></mesh>
  {/* Luftblasen der Pumpe */}
  {new Array(9).fill(0).map((_, i) => { const k = (s * 0.42 + i / 9) % 1; return <Kugel key={i} p={[0.115 + Math.sin(k * 9 + i) * 0.008, 0.09 + k * 0.24, 0.03 + (i % 3) * 0.012]} r={0.0045 + k * 0.004} f="#F2FFFF" leucht={1} o={0.75} />; })}
  <Fisch s={s} p={[-0.03, 0.2, 0.05]} {...fisch} />
</group>;
const Halm: React.FC<{von: V3; h: number; q: number; f: string}> = ({von, h, q, f}) => { const g = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(...von), new THREE.Vector3(von[0] + q * 0.5, von[1] + h * 0.5, von[2]), new THREE.Vector3(von[0] - q, von[1] + h, von[2])]), 12, 0.007, 7), [q]); useEffect(() => () => g.dispose(), [g]); return <mesh geometry={g} material={stoff(f)} />; };

// ─── Karls Wohnung auf dem Möbelroller ────────────────────────────────────────────────────────────────────────────────
/** leer 0…1: Möbel verschwinden nacheinander (verkauft). aufkleber = wem das Ganze gerade gehört, dreh 0…1 = Schild klappt um */
export const Wagen: React.FC<{s: number; rollt?: number; besitzer: string; klapp?: number; leer?: number; licht?: number; fisch?: React.ComponentProps<typeof Aquarium>['fisch']; ohneAquarium?: boolean}> = ({s, rollt = 0, besitzer, klapp = 0, leer = 0, licht = 1, fisch, ohneAquarium}) => {
  const da = (i: number) => { const k = Math.min(1, Math.max(0, leer * 5 - i)); return Math.max(0.0001, 1 - k); }, wackel = Math.sin(rollt * 21) * 0.35;
  const schild = malen(`schild-${besitzer}`, 1200, 200, (c) => { c.fillStyle = FARBE.papier; c.fillRect(0, 0, 1200, 200); c.strokeStyle = FARBE.rot; c.lineWidth = 12; c.strokeRect(20, 20, 1160, 160); inter(c, 700, 74, '#6A5442', 'left'); c.fillText('gehört', 64, 106); inter(c, 900, 116, FARBE.tinte, 'left'); c.fillText(besitzer, 330, 106); });
  return <group>
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <G key={i} p={[a * 0.44, 0, b * 0.24]}><K3 m={[0.05, 0.06, 0.05]} p={[0, 0.115, 0]} f="#5A6468" r={0.008} /><W3 r={0.05} l={0.035} achse="z" p={[0, 0.05, 0]} f="#26211F" /><G p={[0, 0.05, 0]} d={[0, 0, -(rollt / 0.05) * 57.3]}><W3 r={0.022} l={0.042} achse="z" f="#C9D2D4" /><K3 m={[0.03, 0.01, 0.044]} f="#5A6468" r={0} /></G></G>)}
    <G p={[0, 0, 0]} d={[0, 0, wackel]}>
      <K3 m={[1.08, 0.05, 0.66]} p={[0, 0.165, 0]} f={FARBE.holzHell} r={0.012} s={{fleck: 0.35}} />
      <K3 m={[1.0, 0.15, 0.6]} p={[0, 0.265, 0]} f="#6E4327" r={0.012} />
      {/* Schild vorn, klappt beim Besitzerwechsel um */}
      <G p={[0, 0.265, 0.305]} d={[klapp * 90, 0, 0]}><K3 m={[0.86, 0.143, 0.014]} f={FARBE.papier} r={0.004} /><F3 b={0.858} h={0.141} p={[0, 0, 0.0085]} f="#FFFFFF" s={{karte: schild, fleck: 0.03}} linie={false} schatten={false} /></G>
      {/* Zimmer, vorn offen */}
      <G p={[0, 0.34, 0]}>
        <K3 m={[1.0, 0.03, 0.6]} p={[0, 0.015, 0]} f="#A9713F" r={0.004} s={{fleck: 0.3}} />
        {[-0.4, -0.24, -0.08, 0.08, 0.24, 0.4].map((x) => <K3 key={x} m={[0.004, 0.002, 0.58]} p={[x, 0.031, 0]} f="#6E4327" r={0} linie={false} />)}
        <K3 m={[1.0, 0.5, 0.03]} p={[0, 0.28, -0.285]} f="#D98A3D" r={0.004} /><G p={[-0.5, 0.03, -0.268]}><Wand x={0} y={0} b={1} h={0.5} art="stube" mass={0.22} /></G>
        <K3 m={[0.03, 0.5, 0.6]} p={[-0.485, 0.28, 0]} f="#C97B33" r={0.004} /><K3 m={[0.03, 0.5, 0.6]} p={[0.485, 0.28, 0]} f="#C97B33" r={0.004} />
        <K3 m={[1.04, 0.035, 0.64]} p={[0, 0.547, 0]} f="#7A4A2B" r={0.008} />
        {/* Fenster mit Abendhimmel */}
        <G p={[-0.27, 0.33, -0.262]}><K3 m={[0.25, 0.25, 0.012]} f="#F6EBD2" r={0.003} />{[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([a, b], i) => <K3 key={i} m={[0.103, 0.103, 0.006]} p={[a * 0.057, b * 0.057, 0.006]} f={b > 0 ? '#7FB7D8' : '#F5B98A'} r={0} s={{leucht: 0.55 + 0.4 * licht}} />)}<K3 m={[0.3, 0.015, 0.05]} p={[0, -0.135, 0.02]} f="#F6EBD2" r={0.003} />{[-1, 1].map((a) => <K3 key={a} m={[0.05, 0.31, 0.02]} p={[a * 0.15, -0.01, 0.022]} f="#B23A48" r={0.008} />)}<S3 a={[-0.2, 0.15, 0.024]} b={[0.2, 0.15, 0.024]} r={0.006} f={FARBE.gold} /></G>
        {/* Karl hängt an der Wand */}
        <G p={[0.02, 0.4, -0.262]}><K3 m={[0.12, 0.15, 0.012]} f={FARBE.gold} r={0.003} /><K3 m={[0.095, 0.125, 0.006]} p={[0, 0, 0.007]} f="#CFE0D8" r={0} /><Kugel p={[0, 0.012, 0.012]} r={[0.026, 0.031, 0.007]} f="#E8B894" /><Kugel p={[0, -0.045, 0.011]} r={[0.041, 0.024, 0.006]} f="#5E7F62" linie={false} /><Kugel p={[0, 0, 0.018]} r={[0.014, 0.0045, 0.003]} f="#F4F0E6" linie={false} /><G p={[-0.034, 0.05, 0.014]} d={[0, 0, 42]}><K3 m={[0.075, 0.015, 0.003]} f="#17110F" r={0} linie={false} /></G></G>
        {/* Sessel */}
        <G p={[-0.2, 0.03, -0.03]} d={[0, 24, 0]} g={[da(1), da(1), da(1)]}><K3 m={[0.2, 0.07, 0.18]} p={[0, 0.065, 0]} f="#3E7C6B" r={0.02} /><K3 m={[0.2, 0.2, 0.055]} p={[0, 0.155, -0.075]} f="#478C7A" r={0.025} />{[-1, 1].map((a) => <K3 key={a} m={[0.045, 0.12, 0.18]} p={[a * 0.1, 0.095, 0]} f="#3E7C6B" r={0.02} />)}<K3 m={[0.09, 0.07, 0.03]} p={[0.01, 0.13, -0.03]} d={[-18, 0, 8]} f="#E8B44C" r={0.014} />{[-1, 1].map((a) => <W3 key={a} r={0.01} l={0.03} p={[a * 0.08, 0.015, 0.07]} f="#2B1A12" />)}</G>
        {/* Stehlampe */}
        <G p={[-0.41, 0.03, -0.16]} g={[da(3), da(3), da(3)]}><W3 r={0.035} l={0.012} p={[0, 0.006, 0]} f="#3A2A20" /><W3 r={0.006} l={0.32} p={[0, 0.16, 0]} f={FARBE.gold} /><D3 pkt={[[0.028, 0.4], [0.06, 0.29]]} f={licht > 0.5 ? '#FFD98A' : '#B99A62'} s={licht > 0.5 ? {leucht: 1.25} : {}} /></G>
        {/* Regal mit Büchern und Radio */}
        <G p={[0.33, 0.03, -0.19]} g={[da(2), da(2), da(2)]}><K3 m={[0.22, 0.36, 0.1]} p={[0, 0.18, 0]} f="#7A4A2B" r={0.005} />{[0.275, 0.165, 0.055].map((y, j) => <K3 key={j} m={[0.19, 0.095, 0.02]} p={[0, y, 0.045]} f="#4A2B18" r={0} />)}{new Array(11).fill(0).map((_, i) => <K3 key={i} m={[0.0125, 0.062 + (i % 3) * 0.009, 0.045]} p={[-0.08 + i * 0.0147, 0.262 + (i % 3) * 0.0045, 0.05]} f={['#C8463A', '#2F6F9F', '#E8B44C', '#5C8D5A', '#8A5AA8'][i % 5]} r={0.001} />)}<K3 m={[0.1, 0.06, 0.05]} p={[-0.03, 0.15, 0.052]} f="#C9503C" r={0.008} /><W3 r={0.019} l={0.006} achse="z" p={[-0.05, 0.15, 0.08]} f="#F6EBD2" />{[0, 1, 2].map((i) => <W3 key={i} r={0.016} l={0.05 + (i % 2) * 0.02} p={[-0.055 + i * 0.05, 0.043 + (i % 2) * 0.01, 0.052]} f={['#DCE7E4', '#6FA58D', '#E8B44C'][i]} />)}</G>
        {/* Teppich, Tisch, Tasse */}
        <W3 r={0.17} l={0.006} p={[0.06, 0.034, 0.1]} f="#B23A48" /><W3 r={0.135} l={0.007} p={[0.06, 0.035, 0.1]} f="#E8C48A" linie={false} /><W3 r={0.115} l={0.008} p={[0.06, 0.036, 0.1]} f="#B23A48" linie={false} />
        <G p={[0.08, 0.036, 0.08]} g={[da(0), da(0), da(0)]}><W3 r={0.075} l={0.014} p={[0, 0.105, 0]} f="#A9713F" /><W3 r={0.01} l={0.1} p={[0, 0.05, 0]} f="#6E4327" /><W3 r={0.045} l={0.01} p={[0, 0.005, 0]} f="#6E4327" /><W3 r={0.017} l={0.03} p={[-0.02, 0.127, 0.01]} f="#F6EBD2" /><K3 m={[0.06, 0.005, 0.045]} p={[0.025, 0.115, 0.01]} d={[0, 20, 0]} f="#F4F0E6" r={0} /></G>
        {licht > 0.5 && <pointLight position={[-0.36, 0.34, 0.02]} color="#FFC97A" intensity={0.5 * licht} distance={1.4} decay={1.6} />}
      </G>
      {/* Zurrgurte */}
      {[-0.36, 0.36].map((x) => <React.Fragment key={x}><K3 m={[0.035, 0.006, 0.66]} p={[x, 0.907, 0]} f="#F2B233" r={0} /><K3 m={[0.035, 0.03, 0.05]} p={[x, 0.195, 0.33]} f="#8C989B" r={0.004} /></React.Fragment>)}
      {!ohneAquarium && <G p={[0.03, 0.905, 0]}><Aquarium s={s} fisch={fisch} licht={licht} /></G>}
    </G>
  </group>;
};

// ─── Das Schuldenband ─────────────────────────────────────────────────────────────────────────────────────────────────
const bandText = () => { const t = malen('band', 2400, 150, (c) => { c.fillStyle = FARBE.rot; c.fillRect(0, 0, 2400, 150); c.fillStyle = '#B22D22'; c.fillRect(0, 0, 2400, 9); c.fillRect(0, 141, 2400, 9); let x = 40; for (const w of ['MAHNUNG', 'RATE OFFEN', 'STROM', 'KREDIT', 'ZINSEN', 'INKASSO']) { inter(c, 900, 82, '#FFF0E2', 'left'); c.fillText(w, x, 80); const b = c.measureText(w).width; c.fillStyle = '#FFB9A6'; c.beginPath(); c.arc(x + b + 44, 77, 9, 0, 7); c.fill(); x += b + 88; } }); t.wrapS = THREE.RepeatWrapping; return t; };
/** Band entlang einer Linie. oben = Richtung der bedruckten Seite (Standard nach oben). ab = Länge, bei der der Text beginnt */
export const Band: React.FC<{pkt: V3[]; b?: number; oben?: (i: number, n: number) => V3; ab?: number; n?: number; zacken?: 'anfang' | 'ende'; um?: boolean}> = ({pkt, b = 0.17, oben, ab = 0, n = 160, um}) => {
  const g = useMemo(() => {
    const k = new THREE.CatmullRomCurve3(pkt.map((q) => new THREE.Vector3(...q)), false, 'centripetal'), L = k.getLength(), pos: number[] = [], uv: number[] = [], ix: number[] = [], lang = (2400 / 150) * b;
    for (let i = 0; i <= n; i++) { const q = k.getPointAt(i / n), t = k.getTangentAt(i / n), o = new THREE.Vector3(...(oben ? oben(i, n) : [0, 1, 0])), s = new THREE.Vector3().crossVectors(o, t).normalize().multiplyScalar(b / 2), u = (ab + (i / n) * L) / lang; pos.push(q.x + s.x, q.y + s.y, q.z + s.z, q.x - s.x, q.y - s.y, q.z - s.z); uv.push(um ? -u : u, um ? 0 : 1, um ? -u : u, um ? 1 : 0); if (i < n) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
    const x = new THREE.BufferGeometry(); x.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); x.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); x.setIndex(ix); x.computeVertexNormals(); return x;
  }, [JSON.stringify(pkt), b, ab, um]);
  useEffect(() => () => g.dispose(), [g]);
  return <mesh geometry={g} material={stoff('#FFFFFF', {karte: bandText(), beid: true, fleck: 0.05})} castShadow receiveShadow />;
};

// ─── Augen im Dunkeln: Von den Verwandten sieht man nie mehr ──────────────────────────────────────────────────────────
export const Augen: React.FC<{p: V3; blick?: [number, number]; lid?: number; g?: number; brille?: boolean; weit?: number; dreh?: number}> = ({p, blick = [0, 0], lid = 0, g = 1, brille, weit = 0, dreh = 0}) => <G p={p} d={[0, dreh, 0]} g={g}>
  {[-1, 1].map((v) => <G key={v} p={[v * 0.062, 0, 0]}>
    <G g={[1 + weit * 0.18, Math.max(0.07, 1 - lid) * (1 + weit * 0.25), 1]}><Kugel r={[0.047, 0.056, 0.03]} f="#FFF7E4" leucht={0.95} /></G>
    {lid < 0.8 && <G p={[blick[0] * 0.02, blick[1] * 0.024 * (1 - lid), 0.024]}><Kugel r={[0.0185, Math.min(0.022, 0.05 * (1 - lid)), 0.011]} f="#0C0807" leucht={1} /><Kugel p={[0.006, 0.008, 0.011]} r={0.0048} f="#FFFFFF" leucht={1} /></G>}
    {brille && <mesh position={[0, 0, 0.045]} material={stoff('#17110F')}><torusGeometry args={[0.069, 0.0075, 12, 40]} /></mesh>}
  </G>)}
  {brille && <S3 a={[-0.008, 0.005, 0.045]} b={[0.008, 0.005, 0.045]} r={0.006} f="#17110F" />}
</G>;

// ─── Türen ────────────────────────────────────────────────────────────────────────────────────────────────────────────
export const TUER_B = 0.98, TUER_H = 2.1;
export type TuerArt = {name: string; f: string; matte: string; mf: string; mt: string; art: 'tochter' | 'enkel' | 'bruder' | 'nichte'};
export const Zettel: React.FC<{p: V3; dreh?: number; g?: number}> = ({p, dreh = -4, g = 1}) => {
  const t = malen('zettel', 720, 940, (c) => { c.fillStyle = '#FBF6E9'; c.fillRect(0, 0, 720, 940); inter(c, 700, 40, '#6A5442', 'left'); c.fillText('An das Nachlassgericht', 60, 84); inter(c, 900, 68, FARBE.tinte, 'left'); c.fillText('Ausschlagung', 60, 172); c.fillText('der Erbschaft', 60, 246); c.fillStyle = '#CFC4AE'; for (let i = 0; i < 6; i++) c.fillRect(60, 320 + i * 40, i === 5 ? 300 : 600, 12); c.save(); c.translate(360, 710); c.rotate(-0.13); c.strokeStyle = FARBE.rot; c.lineWidth = 20; c.strokeRect(-270, -112, 540, 224); inter(c, 900, 200, FARBE.rot); c.fillText('NEIN', 0, 10); c.restore(); });
  return <G p={p} d={[0, 0, dreh]} g={g}><K3 m={[0.36, 0.47, 0.004]} f="#FBF6E9" r={0} /><F3 b={0.36} h={0.47} p={[0, 0, 0.0035]} f="#FFFFFF" s={{karte: t, fleck: 0.03}} linie={false} schatten={false} /><K3 m={[0.12, 0.035, 0.003]} p={[0, 0.225, 0.006]} d={[0, 0, 3]} f="#E8C48A" r={0} linie={false} /></G>;
};
/** auf 0…1 (nach innen), zettel 0…1 (klatscht an), dicht 0…1 = neue Tapetenbahn rollt über Tür und Rahmen */
export const Tuer: React.FC<{x: number; t: TuerArt; auf: number; zettel?: number; dicht?: number; licht?: number; ruck?: number; augen?: Partial<React.ComponentProps<typeof Augen>> & {h: number}; kette?: boolean; /** Sekunden seit dem Knall: Was locker hängt, fällt */ seit?: number}> = ({seit = 0, x, t, auf, zettel = 0, dicht = 0, licht = 1, ruck = 0, augen, kette = true}) => {
  const B = TUER_B, H = TUER_H, rf = '#EFE4CC', dunkel = '#241812', oben = 2.42, wandB = B + 0.34;
  const schild = malen(`tuer-${t.name}`, 760, 300, (c) => { c.fillStyle = '#F2D48A'; c.fillRect(0, 0, 760, 300); c.strokeStyle = '#8A6420'; c.lineWidth = 14; c.strokeRect(18, 18, 724, 264); inter(c, 700, 62, '#6B4A14'); c.fillText('Karls', 380, 84); inter(c, 900, 128, '#2A1A08'); c.fillText(t.name, 380, 190); });
  const matte = malen(`matte-${t.name}`, 900, 420, (c) => { c.fillStyle = t.mf; c.fillRect(0, 0, 900, 420); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 16; c.strokeRect(34, 34, 832, 352); inter(c, 900, 170, t.mt); c.fillText(t.matte, 450, 218); });
  return <G p={[x, 0, 0]}>
    {dicht < 1 && <>
      {/* Raum dahinter */}
      <G p={[0, 0, -0.12]}><mesh position={[0, 1.1, -0.95]} material={stoff('#7A4A22', {leucht: 0.55})}><planeGeometry args={[2.2, 2.6]} /></mesh><K3 m={[1.5, 0.02, 1]} p={[0, -0.012, -0.5]} f="#5A3A22" r={0} linie={false} />{[-1, 1].map((v) => <K3 key={v} m={[0.02, 2.4, 1]} p={[v * 0.7, 1.2, -0.5]} f="#4A2C18" r={0} linie={false} />)}{auf > 0.03 && <pointLight position={[0.2, 1.7, -0.45]} color="#FFB45E" intensity={2.2 * licht * auf} distance={3.4} decay={1.5} />}
        {augen && auf > 0.12 && <Augen {...augen} p={[0.27, augen.h, -0.16]} g={1.12} />}</G>
      {/* Zarge */}
      {[-1, 1].map((v) => <K3 key={v} m={[0.11, H + 0.05, 0.16]} p={[v * (B / 2 + 0.05), (H + 0.05) / 2, -0.03]} f={rf} r={0.012} />)}<K3 m={[B + 0.3, 0.13, 0.17]} p={[0, H + 0.075, -0.03]} f={rf} r={0.012} /><K3 m={[B, 0.03, 0.14]} p={[0, 0.012, -0.03]} f="#B98A4E" r={0.004} />
      {/* Türblatt, Band links */}
      <G p={[-B / 2 + ruck * 0.004, 0, -0.03]} d={[0, auf * 58, 0]}><G p={[B / 2, H / 2, 0]}>
        <K3 m={[B - 0.016, H - 0.02, 0.05]} f={t.f} r={0.008} s={{lack: 0.2}} />
        {t.art === 'bruder' ? [[-0.23, 0.62], [0.23, 0.62], [-0.23, -0.02], [0.23, -0.02], [-0.23, -0.66], [0.23, -0.66]].map(([a, b], i) => <K3 key={i} m={[0.36, 0.5, 0.016]} p={[a, b, 0.026]} f={t.f} r={0.012} />) : t.art === 'enkel' ? <K3 m={[0.8, 1.86, 0.008]} p={[0, 0, 0.026]} f={t.f} r={0.006} /> : [[0, -0.55, 0.72, 0.72], [0, 0.4, 0.72, 0.98]].map(([a, b, w, h], i) => <K3 key={i} m={[w, h, 0.016]} p={[a, b, 0.026]} f={t.f} r={0.014} />)}
        <G p={[0, 0.76, 0.041]}><K3 m={[0.62, 0.245, 0.012]} f="#E9C063" r={0.006} s={{lack: 0.4}} /><F3 b={0.6} h={0.23} p={[0, 0, 0.0075]} f="#FFFFFF" s={{karte: schild, fleck: 0.03}} linie={false} schatten={false} /></G>
        <W3 r={0.026} l={0.02} achse="z" p={[0, 0.94, 0.036]} f={FARBE.gold} s={{lack: 0.6}} /><W3 r={0.014} l={0.024} achse="z" p={[0, 0.94, 0.037]} f="#17110F" linie={false} />
        <G p={[0.4, -0.02, 0.03]}><K3 m={[0.05, 0.2, 0.014]} f={FARBE.gold} r={0.006} s={{lack: 0.5}} /><W3 r={0.012} l={0.05} achse="z" p={[0, 0.045, 0.028]} f={FARBE.gold} /><S3 a={[0.005, 0.045, 0.052]} b={[-0.12, 0.045, 0.052]} r={0.012} f={FARBE.gold} s={{lack: 0.6}} /><W3 r={0.009} l={0.016} achse="z" p={[0, -0.05, 0.002]} f="#17110F" linie={false} /></G>
        <K3 m={[0.3, 0.055, 0.012]} p={[0, -0.2 + (t.art === 'enkel' ? 0.05 : 0), 0.036]} f={FARBE.gold} r={0.004} />
        {t.art === 'enkel' && <><Blitz /><G p={[0.28, -0.5, 0.036]} d={[0, 0, -12]}><W3 r={0.1} l={0.004} achse="z" f="#F2D13B" /><Kugel p={[-0.032, 0.022, 0.003]} r={[0.012, 0.017, 0.003]} f="#17110F" linie={false} /><Kugel p={[0.032, 0.022, 0.003]} r={[0.012, 0.017, 0.003]} f="#17110F" linie={false} /><K3 m={[0.09, 0.013, 0.004]} p={[0, -0.034, 0.003]} f="#17110F" r={0} linie={false} /></G></>}
        {t.art === 'bruder' && [0.16, 0.28, 0.4].map((y) => <W3 key={y} r={0.03} l={0.026} achse="z" p={[0.42, y - 0.02, 0.036]} f={FARBE.gold} s={{lack: 0.6}} />)}
        {t.art === 'nichte' && seit < 0.7 && <G p={[0, 0.42 - 4.9 * seit * seit, 0.05 + seit * 0.5]} d={[seit * 160, 0, seit * 90]}><mesh material={stoff('#3E8E54')} castShadow><torusGeometry args={[0.13, 0.036, 12, 30]} /></mesh>{[0, 72, 144, 216, 288].map((w) => <Kugel key={w} p={[Math.cos(w / 57.3) * 0.13, Math.sin(w / 57.3) * 0.13, 0.035]} r={0.019} f="#D23B2E" />)}</G>}
        {zettel > 0 && <G p={[0.02, t.art === 'nichte' ? 0.24 : 0.36, 0.052 + (1 - zettel) * 0.5]} g={1 + (1 - zettel) * 0.8}><Zettel p={[0, 0, 0]} /></G>}
      </G></G>
      {kette && auf > 0.05 && auf < 0.9 && <S3 a={[B / 2 - 0.02, 1.28, 0]} b={[-B / 2 + Math.cos(auf * 1.012) * B * 0.93, 1.25, -Math.sin(auf * 1.012) * B * 0.93]} r={0.007} f="#D9DEE0" />}
      {/* Klingel */}
      <G p={[B / 2 + 0.24, 1.22, 0.01]}><K3 m={[0.085, 0.13, 0.02]} f="#F6EBD2" r={0.008} /><W3 r={0.022} l={0.016} achse="z" p={[0, -0.02, 0.014]} f="#D23B2E" /></G>
    </>}
    {/* Fußmatte bleibt immer liegen */}
    <G p={[0, 0, 0.42]}><K3 m={[0.82, 0.024, 0.4]} p={[0, 0.012, 0]} f={t.mf} r={0.006} /><mesh position={[0, 0.0255, 0]} rotation={[-Math.PI / 2, 0, 0]} material={stoff('#FFFFFF', {karte: matte, fleck: 0.25})} receiveShadow layers={OHNE_LINIE}><planeGeometry args={[0.8, 0.38]} /></mesh></G>
    {/* neue Tapete: Bahn von oben, unten hängt die Rolle */}
    {dicht > 0 && <><Bahn x={x} b={wandB} von={oben} k={dicht} />{dicht < 1 && <G p={[0, oben - (oben - 0.1) * dicht, 0.12]} d={[dicht * 900, 0, 0]}><W3 r={0.075 - dicht * 0.035} l={wandB + 0.02} achse="x" f="#F6EBD2" /><W3 r={0.02} l={wandB + 0.16} achse="x" f={dunkel} /></G>}</>}
    {dicht > 0.96 && <K3 m={[wandB, 0.15, 0.04]} p={[0, 0.075, 0.075]} f="#6E4327" r={0.008} />}
  </G>;
};
const Bahn: React.FC<{x: number; b: number; von: number; k: number}> = ({x, b, von, k}) => { const h = (von - 0.1) * k; return <G p={[-x, 0, 0.066]}><Wand x={x - b / 2} y={von - h} b={b} h={h} /></G>; };
const Blitz = () => <G p={[-0.27, -0.45, 0.034]} d={[0, 0, 10]}><E3 u={[[0.02, 0.13], [-0.07, -0.01], [-0.01, -0.01], [-0.03, -0.13], [0.07, 0.03], [0.01, 0.03]]} t={0.005} k={0.001} f="#35C6E8" /></G>;
export const pflanze = (s: number) => <group><D3 pkt={[[0, 0], [0.09, 0], [0.13, 0.24], [0.14, 0.25], [0.12, 0.26], [0, 0.24]]} f="#C9643A" />{new Array(9).fill(0).map((_, i) => <G key={i} p={[0, 0.24, 0]} d={[24 + (i % 3) * 9 + Math.sin(s + i) * 1.5, i * 40, 0]}><E3 u={[[0, 0], [0.05, 0.16], [0.035, 0.36], [0, 0.46], [-0.035, 0.36], [-0.05, 0.16]]} t={0.008} k={0.002} f={i % 2 ? '#3E8E54' : '#2F7A47'} /></G>)}</group>;
export {D3, E3, F3, K3, R3, S3, W3, eck, kreis, malen, inter, stoff, OHNE_LINIE};
