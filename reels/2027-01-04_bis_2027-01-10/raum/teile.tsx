import React, {useEffect, useMemo, useState} from 'react';
// @ts-expect-error Typen für react-dom fehlen im Projekt
import {renderToStaticMarkup} from 'react-dom/server';
import {continueRender, delayRender} from 'remotion';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {OHNE_LINIE} from './buehne';

// Bauteile und Farbe für die Raumprobe. Maße in Metern
type V3 = [number, number, number];
const lager = new Map<string, THREE.BufferGeometry | THREE.Material | THREE.Texture>();
const merke = <T extends THREE.BufferGeometry | THREE.Material | THREE.Texture>(k: string, f: () => T): T => { if (!lager.has(k)) lager.set(k, f()); return lager.get(k) as T; };
const verlauf = () => merke('ramp', () => { const n = 128, d = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { const x = i / (n - 1), s = (a: number, b: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, w = 255 * (0.5 * s(0.5, 0.56) + 0.28 * s(0.68, 0.76) + 0.22 * s(0.8, 1)); d.set([w, w, w, 255], i * 4); } const t = new THREE.DataTexture(d, n, 1); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; });
export type Stoff = {/** gezeichneter Metallglanz 0…1 */ metall?: number; /** Lackglanz 0…1 */ lack?: number; leucht?: number; o?: number; karte?: THREE.Texture; beid?: boolean; /** Farbspiel wie gemalt */ fleck?: number; schnitt?: number; versatz?: number};
/** Gemalter Stoff: Licht in Stufen, Schatten kühl, Metall mit gezeichneter Spiegelung statt Umgebungsbild */
export const stoff = (f: string, s: Stoff = {}) => merke(`m${f}${JSON.stringify({...s, karte: s.karte?.uuid})}`, () => {
  if (s.leucht) return new THREE.MeshBasicMaterial({color: new THREE.Color(f).multiplyScalar(s.leucht), map: s.karte ?? null, transparent: (s.o ?? 1) < 1 || !!s.karte, opacity: s.o ?? 1, toneMapped: false, side: s.beid ? THREE.DoubleSide : THREE.FrontSide, depthWrite: (s.o ?? 1) >= 1});
  const m = new THREE.MeshToonMaterial({color: f, gradientMap: verlauf(), map: s.karte ?? null, transparent: (s.o ?? 1) < 1, depthWrite: (s.o ?? 1) >= 1, opacity: s.o ?? 1, side: s.beid ? THREE.DoubleSide : THREE.FrontSide, alphaTest: s.schnitt ?? 0, polygonOffset: !!s.versatz, polygonOffsetFactor: -(s.versatz ?? 0), polygonOffsetUnits: -(s.versatz ?? 0)});
  m.onBeforeCompile = (x) => {
    x.vertexShader = x.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 wOrt;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\n wq=instanceMatrix*wq;\n#endif\n wOrt=(modelMatrix*wq).xyz;');
    x.fragmentShader = x.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 wOrt; float zf(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); } float rausch(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(zf(i),zf(i+vec3(1,0,0)),f.x),mix(zf(i+vec3(0,1,0)),zf(i+vec3(1,1,0)),f.x),f.y),mix(mix(zf(i+vec3(0,0,1)),zf(i+vec3(1,0,1)),f.x),mix(zf(i+vec3(0,1,1)),zf(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
      .replace('#include <opaque_fragment>', `{ float fl=rausch(wOrt*1.3)*.6+rausch(wOrt*vec3(5.,9.,5.))*.4; outgoingLight*=1.+(fl-.5)*${(s.fleck ?? 0.12).toFixed(3)};
        vec3 vd=normalize(vViewPosition), rf=reflect(-vd,normal); float hell=dot(outgoingLight,vec3(.33));
        ${s.metall ? `float ry=rf.y*.8+rf.x*.35; float sp=smoothstep(.18,.3,ry)*(1.-smoothstep(.55,.62,ry))+smoothstep(.7,.74,ry)*.7-smoothstep(-.02,-.1,ry)*smoothstep(-.5,-.3,ry)*.55; outgoingLight*=1.+sp*${s.metall.toFixed(3)}*.75; outgoingLight+=vec3(.9,.97,1.)*max(sp,0.)*${s.metall.toFixed(3)}*.16*smoothstep(.02,.3,hell);` : ''}
        ${s.lack ? `float gl=smoothstep(.9,.945,dot(rf,normalize(vec3(-.35,.75,.55)))); outgoingLight+=vec3(1.,.98,.92)*gl*${s.lack.toFixed(3)}*smoothstep(.03,.25,hell);` : ''}
        float ra=pow(1.-max(dot(vd,normal),0.),3.5); outgoingLight+=vec3(.55,.75,1.)*ra*.10*smoothstep(-.2,.6,normal.y); }
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => `${s.metall ?? 0}|${s.lack ?? 0}|${s.fleck ?? 0.12}`; return m;
});
type Teil = {p?: V3; d?: V3; f: string; s?: Stoff; schatten?: boolean; linie?: boolean};
const Netz: React.FC<Teil & {g: THREE.BufferGeometry}> = ({g, p = [0, 0, 0], d = [0, 0, 0], f, s, schatten = true, linie = true}) => <mesh geometry={g} material={stoff(f, s)} position={p} rotation={d.map((x) => (x * Math.PI) / 180) as V3} castShadow={schatten && !s?.leucht} receiveShadow={!s?.leucht} layers={linie && !s?.leucht && (s?.o ?? 1) === 1 ? 0 : OHNE_LINIE} />;
/** Kasten mit gebrochenen Kanten, Maß x y z, Nullpunkt in der Mitte */
export const K3: React.FC<Teil & {m: V3; r?: number}> = ({m, r = 0.03, ...x}) => <Netz {...x} g={merke(`k${m}${r}`, () => r > 0 ? new RoundedBoxGeometry(...m, 3, Math.min(r, Math.min(...m) * 0.49)) : new THREE.BoxGeometry(...m))} />;
/** Walze. achse = Richtung */
export const W3: React.FC<Teil & {r: number; l: number; r2?: number; achse?: 'x' | 'y' | 'z'; n?: number}> = ({r, l, r2 = r, achse = 'y', n = 36, ...x}) => <Netz {...x} g={merke(`w${r}${l}${r2}${achse}${n}`, () => { const g = new THREE.CylinderGeometry(r2, r, l, n); if (achse === 'x') g.rotateZ(-Math.PI / 2); if (achse === 'z') g.rotateX(Math.PI / 2); return g; })} />;
/** Drehkörper aus Punkten [Radius, Höhe] */
export const D3: React.FC<Teil & {pkt: [number, number][]; achse?: 'x' | 'y' | 'z'; n?: number}> = ({pkt, achse = 'y', n = 48, ...x}) => <Netz {...x} s={{...x.s, beid: true}} g={merke(`d${pkt}${achse}${n}`, () => { const g = new THREE.LatheGeometry(pkt.map(([a, b]) => new THREE.Vector2(a, b)), n); if (achse === 'x') g.rotateZ(-Math.PI / 2); if (achse === 'z') g.rotateX(Math.PI / 2); return g; })} />;
/** Umriss [x, y] mit Dicke in z, mittig. loecher frei, k = Kantenbruch */
export const E3: React.FC<Teil & {u: [number, number][]; t: number; k?: number; loecher?: [number, number][][]}> = ({u, t, k = 0.03, loecher = [], ...x}) => <Netz {...x} g={merke(`e${u}${t}${k}${loecher}`, () => { const s = new THREE.Shape(u.map(([a, b]) => new THREE.Vector2(a, b))); s.holes = loecher.map((l) => new THREE.Path(l.map(([a, b]) => new THREE.Vector2(a, b)))); const g = new THREE.ExtrudeGeometry(s, {depth: t - 2 * k, bevelEnabled: k > 0, bevelSize: k, bevelOffset: -k, bevelThickness: k, bevelSegments: 2}); g.translate(0, 0, -t / 2 + k); return g; })} />;
/** Schlauch oder Rohr durch Punkte */
export const R3: React.FC<Teil & {pkt: V3[]; r: number; n?: number}> = ({pkt, r, n = 40, ...x}) => <Netz {...x} g={merke(`r${pkt}${r}${n}`, () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pkt.map((q) => new THREE.Vector3(...q)), false, 'catmullrom', 0.35), n, r, 10))} />;
/** Stab zwischen zwei Punkten */
export const S3: React.FC<Teil & {a: V3; b: V3; r: number; eckig?: boolean}> = ({a, b, r, eckig, ...x}) => <Netz {...x} g={merke(`s${a}${b}${r}${eckig}`, () => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), l = A.distanceTo(B), g = eckig ? new THREE.BoxGeometry(r * 2, l, r * 2) : new THREE.CylinderGeometry(r, r, l, 14); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize())); g.translate(...A.add(B).multiplyScalar(0.5).toArray()); return g; })} />;
/** Fläche mit Bild, steht aufrecht und schaut nach +z */
export const F3: React.FC<Teil & {b: number; h: number}> = ({b, h, ...x}) => <Netz {...x} g={merke(`f${b}${h}`, () => new THREE.PlaneGeometry(b, h))} />;
/** Viele gleiche Körper auf einmal */
export const Viele: React.FC<{g: () => THREE.BufferGeometry; name: string; orte: {p: V3; d?: V3; k?: V3; f?: string}[]; f: string; s?: Stoff; linie?: boolean; schatten?: boolean}> = ({g, name, orte, f, s, linie = true, schatten = true}) => {
  const n = useMemo(() => { const m = new THREE.InstancedMesh(merke(`v${name}`, g), stoff(f, s), orte.length); m.frustumCulled = false; return m; }, [name, orte.length, f]);
  const q = new THREE.Object3D(); orte.forEach((o, i) => { q.position.set(...o.p); q.rotation.set(...((o.d ?? [0, 0, 0]).map((x) => (x * Math.PI) / 180) as V3)); q.scale.set(...(o.k ?? [1, 1, 1])); q.updateMatrix(); n.setMatrixAt(i, q.matrix); if (o.f) n.setColorAt(i, new THREE.Color(o.f)); }); n.instanceMatrix.needsUpdate = true; if (n.instanceColor) n.instanceColor.needsUpdate = true;
  return <primitive object={n} castShadow={schatten && !s?.leucht} receiveShadow={!s?.leucht} layers={linie && !s?.leucht ? 0 : OHNE_LINIE} />;
};
/** Unsere SVG-Zeichnung als Oberfläche im Raum. Schrift geht nur als Pfad oder über malen() */
export const useZeichnung = (svg: React.ReactElement, b: number, h: number, name: string): THREE.Texture | null => {
  const [t, setT] = useState<THREE.Texture | null>((lager.get(`z${name}`) as THREE.Texture) ?? null), [w] = useState(() => delayRender(`Zeichnung ${name}`));
  useEffect(() => { if (lager.has(`z${name}`)) { continueRender(w); return; } const bild = new Image(); bild.onload = () => { const c = document.createElement('canvas'); c.width = b; c.height = h; c.getContext('2d')!.drawImage(bild, 0, 0, b, h); const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 16; lager.set(`z${name}`, x); setT(x); continueRender(w); }; bild.onerror = () => { throw new Error(`Zeichnung ${name} lädt nicht`); }; bild.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(renderToStaticMarkup(svg))}`; }, []);
  return t;
};
/** Mit dem Pinsel auf eine Fläche: Schrift in Inter, Linien, Flecken. zustand = ändert sich der Inhalt, neuer Schlüssel */
export const malen = (name: string, b: number, h: number, f: (c: CanvasRenderingContext2D) => void, zustand = '') => { const t = merke(`c${name}`, () => { const c = document.createElement('canvas'); c.width = b; c.height = h; const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 16; x.userData = {z: null}; return x; }) as THREE.CanvasTexture; const z = `${zustand}${document.fonts.check('900 20px Inter')}`; if (t.userData.z !== z) { const c = (t.image as HTMLCanvasElement).getContext('2d')!; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, b, h); f(c); t.needsUpdate = true; t.userData.z = z; } return t; };
/** Sonne oder Scheinwerfer mit weichem Schatten auf einen Ausschnitt */
export const Sonne: React.FC<{von: V3; nach?: V3; f?: string; i?: number; feld: number; karte?: number}> = ({von, nach = [0, 0, 0], f = '#FFF1D6', i = 2.4, feld, karte = 4096}) => { const l = useMemo(() => new THREE.DirectionalLight(), []); l.color.set(f); l.intensity = i; l.position.set(...von); l.target.position.set(...nach); l.target.updateMatrixWorld(); l.castShadow = true; l.shadow.mapSize.set(karte, karte); l.shadow.bias = -0.0004; l.shadow.normalBias = 0.02; l.shadow.radius = 3; const c = l.shadow.camera; c.left = c.bottom = -feld; c.right = c.top = feld; c.near = 0.5; c.far = 200; c.updateProjectionMatrix(); return <><primitive object={l} /><primitive object={l.target} /></>; };
export const kreis = (r: number, n = 40, x = 0, y = 0): [number, number][] => new Array(n).fill(0).map((_, i) => [x + Math.cos((i / n) * 6.28319) * r, y + Math.sin((i / n) * 6.28319) * r]);
export const eck = (x: number, y: number, b: number, h: number, r = 0): [number, number][] => r <= 0 ? [[x, y], [x + b, y], [x + b, y + h], [x, y + h]] : ([[x + b - r, y + r, -90], [x + b - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]] as V3[]).flatMap(([a, c, w]) => [0, 30, 60, 90].map((k) => [a + Math.cos(((w + k) * Math.PI) / 180) * r, c + Math.sin(((w + k) * Math.PI) / 180) * r] as [number, number]));
