import {useFrame, useThree} from '@react-three/fiber';
import {ThreeCanvas} from '@remotion/three';
import React, {useMemo} from 'react';
import * as THREE from 'three';

// Gezeichneter Look im echten Raum (aus sandbox/raum-17b, hier mit Bildversatz). Eigene Umsetzung nur mit three.js, keine neuen Pakete.
// Ablauf je Bild: Farbe → Normalen und Bauteil-Nummern → Umgebungsschatten → Tuschelinie → Tiefenschärfe → Ausgabe
/** Ebene für Karten, Glas, Licht: bekommt keine Tuschelinie */
export const OHNE_LINIE = 3;
export type Kam = {pos: [number, number, number]; ziel: [number, number, number]; fov: number; roll?: number; /** Bild nach oben schieben (Anteil der halben Höhe), Platz für Untertitel */ hoch?: number};
export type Optik = {/** Schärfepunkt in m, 0 = alles scharf */ fokus?: number; /** Unschärfe weit hinten in px bei 1080er Kante */ blende?: number; linie?: number; linieFern?: number; tusche?: string; ao?: number; aoRadius?: number; vignette?: number; /** Abstand, ab dem Linien verblassen */ fern?: [number, number]; glut?: number};

const VERT = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const TIEFE = 'float lin(float d){ return cn*cf/(cf - d*(cf-cn)); }';
const pass = (frag: string, uniforms: Record<string, THREE.IUniform>) => new THREE.ShaderMaterial({vertexShader: VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, toneMapped: false});
const AO = `varying vec2 u; uniform sampler2D tN,tD; uniform float cn,cf,asp,tanF,rad; ${TIEFE}
vec3 P(vec2 q){ float z = lin(texture2D(tD,q).r); vec2 n = q*2.-1.; return vec3(n.x*asp*tanF*z, n.y*tanF*z, -z); }
void main(){ vec4 nn = texture2D(tN,u); if(nn.a<.01){ gl_FragColor=vec4(1.); return; } vec3 n = normalize(nn.xyz*2.-1.), p = P(u); float o=0.;
 float r0 = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715))))*6.2831; float R = rad/(-p.z*tanF);
 for(int i=0;i<24;i++){ float k=(float(i)+.5)/24., a=r0+float(i)*2.39996; vec2 q=u+vec2(cos(a)/asp,sin(a))*R*k*.5; vec3 d=P(q)-p; float l=length(d); o += max(0.,dot(n,d)/(l+1e-4)-.08)*(1.-smoothstep(rad*.4,rad*1.2,l)); }
 gl_FragColor=vec4(vec3(clamp(1.-o/24.*2.4,0.,1.)),1.); }`;
const WEICH = `varying vec2 u; uniform sampler2D tA,tD; uniform vec2 px; uniform float cn,cf; ${TIEFE}
void main(){ float z=lin(texture2D(tD,u).r), s=0., w=0.; for(int x=-3;x<=3;x++) for(int y=-3;y<=3;y++){ vec2 q=u+vec2(x,y)*px*1.5; float g=step(abs(lin(texture2D(tD,q).r)-z),z*.02); s+=texture2D(tA,q).r*g; w+=g; } gl_FragColor=vec4(vec3(s/max(w,1.)),1.); }`;
const TUSCHE = `varying vec2 u; uniform sampler2D tC,tN,tD,tV,tA; uniform vec2 px; uniform float cn,cf,nah,weit,ao; uniform vec2 fern; uniform vec3 farbe; ${TIEFE}
void main(){ vec4 c=texture2D(tC,u); float zv=lin(texture2D(tV,u).r), z=lin(texture2D(tD,u).r); vec4 n=texture2D(tN,u);
 float a=mix(1.,texture2D(tA,u).r,ao*(1.-step(zv,z-.03))); c.rgb*=mix(vec3(.16,.2,.34),vec3(1.),a);
 float k=0., near=z; float br=mix(nah,weit,clamp(log(max(z,1.)/3.)/3.4,0.,1.)); vec3 m=n.xyz*2.-1.;
 for(int i=0;i<16;i++){ float w=float(i)*.392699; vec2 r=vec2(cos(w),sin(w)); for(int j=1;j<=3;j++){ float s=float(j)/3.*br*.5; vec2 q=u+r*s*px; float zq=lin(texture2D(tD,q).r); vec4 nq=texture2D(tN,q);
   float tief=smoothstep(.012,.03,abs(zq-z)/min(zq,z)); vec3 mq=nq.xyz*2.-1.; float schraeg=min(abs(m.z),abs(mq.z)); tief*=smoothstep(.05,.2,schraeg+step(.12,abs(zq-z)/min(zq,z)));
   float kante=smoothstep(.55,.85,1.-dot(m,mq))*.92; float teil=step(.004,abs(nq.a-n.a))*.96; float e=max(tief,max(kante,teil))*(1.-smoothstep(br*.5-1.2,br*.5+.2,s)*.45); if(e>k){k=e;} near=min(near,zq); } }
 k*=1.-smoothstep(fern.x,fern.y,near); k*=1.-step(zv,near-.05)*step(zv,z-.02); if(n.a<.002 && near>cf*.98) k=0.;
 gl_FragColor=vec4(mix(c.rgb,farbe,k),1.); }`;
const SCHAERFE = `varying vec2 u; uniform sampler2D tC,tV; uniform vec2 px; uniform float cn,cf,fokus,blende; ${TIEFE}
float kr(float z){ return min(abs(blende*(1.-fokus/z)),blende*1.6); }
void main(){ vec3 c=texture2D(tC,u).rgb; if(blende<.3){ gl_FragColor=vec4(c,1.); return; } float z=lin(texture2D(tV,u).r), r0=kr(z), R=max(r0,blende*.9); vec3 s=c; float w=1.;
 for(int i=0;i<72;i++){ float r=sqrt((float(i)+.5)/72.)*R; float a=float(i)*2.39996; vec2 q=u+vec2(cos(a),sin(a))*r*px; float zq=lin(texture2D(tV,q).r), rq=kr(zq); if(zq>z) rq=min(rq,r0); float g=smoothstep(r-1.5,r+1.,rq)/(1.+rq*rq*.02); s+=texture2D(tC,q).rgb*g; w+=g; } gl_FragColor=vec4(s/w,1.); }`;
const GLUT = `varying vec2 u; uniform sampler2D tC; uniform vec2 r; uniform float erst; void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-12;i<=12;i++){ float g=exp(-float(i*i)/60.); vec3 c=texture2D(tC,u+r*float(i)).rgb; if(erst>.5) c=max(c-1.,0.); s+=min(c,vec3(8.))*g; w+=g; } gl_FragColor=vec4(s/w,1.); }`;
const AUS = `varying vec2 u; uniform sampler2D tC,tG; uniform float vig,glut; void main(){ vec3 c=texture2D(tC,u).rgb+texture2D(tG,u).rgb*glut; c=mix(c,1.-exp(-(c-.8)/.2)*.2,step(.8,c)); vec2 d=(u-.5)*1.25; c*=1.-vig*smoothstep(.25,.95,dot(d,d)*1.6); c=mix(12.92*c,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c)); float ra=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); gl_FragColor=vec4(c+(ra-.5)/255.,1.); }`;

const Zeichner: React.FC<{b: number; h: number; ss: number; kam: Kam; optik: Optik}> = ({b, h, ss, kam, optik}) => {
  const {gl, scene, camera} = useThree(), W = b * ss, H = h * ss;
  const t = useMemo(() => {
    const ziel = (w: number, hh: number, tiefe: boolean, typ: THREE.TextureDataType = THREE.HalfFloatType) => { const r = new THREE.WebGLRenderTarget(w, hh, {type: typ, depthBuffer: tiefe}); if (tiefe) { r.depthTexture = new THREE.DepthTexture(w, hh, THREE.FloatType); } return r; };
    const farbe = ziel(W, H, true), normal = ziel(W, H, true), a1 = ziel(W / 2, H / 2, false), a2 = ziel(W / 2, H / 2, false), z1 = ziel(W, H, false), z2 = ziel(W, H, false), g1 = ziel(W / 4, H / 4, false), g2 = ziel(W / 4, H / 4, false), px = {value: new THREE.Vector2(1 / W, 1 / H)}, cn = {value: 0.1}, cf = {value: 200};
    normal.texture.minFilter = normal.texture.magFilter = THREE.NearestFilter;
    const nm = new THREE.ShaderMaterial({uniforms: {nr: {value: 0}}, side: THREE.DoubleSide, vertexShader: 'varying vec3 n; void main(){ vec3 q=normal; vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\n p=instanceMatrix*p; q=mat3(instanceMatrix)*q;\n#endif\n n=normalMatrix*q; gl_Position=projectionMatrix*modelViewMatrix*p; }', fragmentShader: 'varying vec3 n; uniform float nr; void main(){ vec3 m=normalize(n)*(gl_FrontFacing?1.:-1.); gl_FragColor=vec4(m*.5+.5,nr); }'});
    return {farbe, normal, a1, a2, z1, z2, g1, g2, nm, px, cn, cf, bild: new THREE.Scene(), k: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), q: new THREE.Mesh(new THREE.PlaneGeometry(2, 2)),
      ao: pass(AO, {tN: {value: normal.texture}, tD: {value: normal.depthTexture}, cn, cf, asp: {value: 1}, tanF: {value: 1}, rad: {value: 1}}), weich: pass(WEICH, {tA: {value: a1.texture}, tD: {value: normal.depthTexture}, px: {value: new THREE.Vector2(2 / W, 2 / H)}, cn, cf}),
      tusche: pass(TUSCHE, {tC: {value: farbe.texture}, tN: {value: normal.texture}, tD: {value: normal.depthTexture}, tV: {value: farbe.depthTexture}, tA: {value: a2.texture}, px, cn, cf, nah: {value: 1}, weit: {value: 1}, ao: {value: 1}, fern: {value: new THREE.Vector2()}, farbe: {value: new THREE.Color()}}),
      schaerfe: pass(SCHAERFE, {tC: {value: z1.texture}, tV: {value: farbe.depthTexture}, px, cn, cf, fokus: {value: 1}, blende: {value: 0}}), gl: pass(GLUT, {tC: {value: null}, r: {value: new THREE.Vector2()}, erst: {value: 1}}), aus: pass(AUS, {tC: {value: z2.texture}, tG: {value: g2.texture}, vig: {value: 0}, glut: {value: 0}})};
  }, [W, H]);
  useFrame(() => {
    const c = camera as THREE.PerspectiveCamera, mass = (Math.min(b, h) * ss) / 1080;
    c.position.set(...kam.pos); c.up.set(0, 1, 0); c.lookAt(...kam.ziel); if (kam.roll) c.rotateZ((kam.roll * Math.PI) / 180); c.fov = kam.fov; c.aspect = b / h; c.near = 0.1; c.far = 260; c.updateProjectionMatrix(); c.projectionMatrix.elements[9] = -(kam.hoch ?? 0); c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); c.updateMatrixWorld(); t.cn.value = c.near; t.cf.value = c.far;
    gl.toneMapping = THREE.NoToneMapping; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap; gl.autoClear = true;
    let nr = 0; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh && !o.userData.nr) { o.userData.nr = ((nr++ * 37) % 199) / 220 + 0.06; o.onBeforeRender = (_r, _s, _k, _g, m) => { const s = m as THREE.ShaderMaterial; if (s === t.nm) { s.uniforms.nr.value = o.userData.nr; s.uniformsNeedUpdate = true; } }; } else if ((o as THREE.Mesh).isMesh) nr++; });
    c.layers.enableAll(); gl.setRenderTarget(t.farbe); gl.render(scene, c);
    const hg = scene.background; scene.background = null; c.layers.set(0); scene.overrideMaterial = t.nm; const alt = gl.getClearColor(new THREE.Color()), aa = gl.getClearAlpha(); gl.setClearColor(0x000000, 0); gl.shadowMap.autoUpdate = false; gl.setRenderTarget(t.normal); gl.render(scene, c); gl.shadowMap.autoUpdate = true; scene.overrideMaterial = null; scene.background = hg; gl.setClearColor(alt, aa); c.layers.enableAll();
    const zeig = (m: THREE.Material, z: THREE.WebGLRenderTarget | null) => { t.q.material = m; t.q.frustumCulled = false; gl.setRenderTarget(z); gl.render(t.q, t.k); };
    const tanF = Math.tan((kam.fov * Math.PI) / 360); t.ao.uniforms.asp.value = b / h; t.ao.uniforms.tanF.value = tanF; t.ao.uniforms.rad.value = optik.aoRadius ?? 0.8; zeig(t.ao, t.a1); zeig(t.weich, t.a2);
    const u = t.tusche.uniforms; u.nah.value = (optik.linie ?? 6) * mass; u.weit.value = (optik.linieFern ?? 2.6) * mass; u.ao.value = optik.ao ?? 0.75; u.fern.value.set(...(optik.fern ?? [70, 180])); u.farbe.value.set(optik.tusche ?? '#03110B'); zeig(t.tusche, t.z1);
    t.schaerfe.uniforms.fokus.value = optik.fokus || 1; t.schaerfe.uniforms.blende.value = optik.fokus ? (optik.blende ?? 0) * mass : 0; zeig(t.schaerfe, t.z2);
    const g = t.gl.uniforms; g.tC.value = t.z2.texture; g.erst.value = 1; g.r.value.set((3.2 * mass) / W, 0); zeig(t.gl, t.g1); g.tC.value = t.g1.texture; g.erst.value = 0; g.r.value.set(0, (3.2 * mass) / H); zeig(t.gl, t.g2);
    t.aus.uniforms.vig.value = optik.vignette ?? 0.25; t.aus.uniforms.glut.value = optik.glut ?? 0.7; gl.outputColorSpace = THREE.SRGBColorSpace; zeig(t.aus, null);
  }, 1);
  return null;
};
/** Bühne. ss = Überabtastung (2 = saubere Kanten) */
export const Buehne: React.FC<{b: number; h: number; kam: Kam; optik?: Optik; ss?: number; himmel?: string; children: React.ReactNode}> = ({b, h, kam, optik = {}, ss: fein = 2, himmel = '#0B1226', children}) => { const ss = (globalThis as {VORSCHAU?: number}).VORSCHAU ?? fein; return (
  <ThreeCanvas width={b} height={h} dpr={1} shadows gl={{antialias: false, preserveDrawingBuffer: true}} style={{position: 'absolute', inset: 0}}><color attach="background" args={[himmel]} />{children}<Zeichner b={b} h={h} ss={ss} kam={kam} optik={optik} /></ThreeCanvas>
); };
