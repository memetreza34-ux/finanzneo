import React from 'react';
import {D3, E3, F3, K3, kreis, malen, R3, S3, W3, eck} from './teile';

// Bohrgerät aus der V2-Zeichnung (gelbe Kabine, grauer Rahmen, schräger Bohrmast, roter Schlitten, Schramme an der Tür), jetzt mit echten Teilen. Vorn = +x, Boden = 0, Meter
const GELB = '#F2AE2E', GRAU = '#5C6670', DUNKEL = '#2C343C', STAHL = '#AFBBC3', ROT = '#D2483F', GUMMI = '#23292E', CHROM = '#C6D0D6';
type V3 = [number, number, number];
const Rad: React.FC<{p: V3; doppelt?: boolean}> = ({p, doppelt}) => <group position={p}>
  {(doppelt ? [0, -0.34] : [0]).map((z) => <group key={z} position={[0, 0, z]}>
    <D3 achse="z" n={64} f={GUMMI} s={{fleck: 0.2}} pkt={[[0.3, -0.14], [0.46, -0.15], [0.52, -0.12], [0.545, -0.05], [0.545, 0.05], [0.52, 0.12], [0.46, 0.15], [0.3, 0.14]]} />
    {new Array(26).fill(0).map((_, i) => <K3 key={i} m={[0.075, 0.03, 0.25]} r={0.008} f="#181D21" p={[Math.cos(i * 0.24166) * 0.548, Math.sin(i * 0.24166) * 0.548, 0]} d={[0, 0, (i * 0.24166 * 180) / Math.PI + 90]} />)}
  </group>)}
  <D3 achse="z" f="#D9DEE0" s={{metall: 0.5}} pkt={[[0.0, 0.03], [0.1, 0.03], [0.13, 0.06], [0.2, 0.06], [0.25, 0.0], [0.27, 0.13], [0.31, 0.15], [0.32, 0.12]]} />
  <W3 achse="z" r={0.095} r2={0.08} l={0.12} f={ROT} p={[0, 0, 0.1]} s={{lack: 0.6}} />{new Array(10).fill(0).map((_, i) => <W3 key={i} achse="z" n={6} r={0.017} l={0.05} f="#8A949B" p={[Math.cos(i * 0.628) * 0.165, Math.sin(i * 0.628) * 0.165, 0.075]} />)}
</group>;
const Zylinder: React.FC<{a: V3; b: V3; r: number; k?: number}> = ({a, b, r, k = 0.55}) => { const m = a.map((x, i) => x + (b[i] - x) * k) as V3; return <><S3 a={a} b={m} r={r} f={DUNKEL} s={{lack: 0.5}} /><S3 a={m} b={b} r={r * 0.5} f={CHROM} s={{metall: 1}} /><W3 achse="z" r={r * 1.05} l={r * 3} p={a} f={GRAU} /><W3 achse="z" r={r * 0.95} l={r * 3} p={b} f={GRAU} /></>; };
const seite = (s: number, y = 0) => (q: V3): V3 => [q[0], q[1] + y, q[2] * s];
export const Bohrgeraet: React.FC<{p?: V3; d?: V3; nr?: string; schlitten?: number; schramme?: boolean}> = ({p = [0, 0, 0], d = [0, 0, 0], nr, schlitten = 0.62, schramme}) => {
  const schild = malen(`nr${nr}`, 512, 150, (c) => { c.fillStyle = '#F2F4F3'; c.fillRect(0, 0, 512, 150); c.strokeStyle = '#1B2430'; c.lineWidth = 9; c.strokeRect(12, 12, 488, 126); c.fillStyle = '#1B2430'; c.font = '900 112px Inter'; c.textAlign = 'center'; c.fillText(nr ?? '', 256, 115); [[30, 30], [482, 30], [30, 120], [482, 120]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill(); }); });
  const warn = malen('warn', 512, 64, (c) => { c.fillStyle = '#F4F1E6'; c.fillRect(0, 0, 512, 64); c.fillStyle = '#C93C34'; for (let i = -1; i < 9; i++) { c.beginPath(); c.moveTo(i * 64, 64); c.lineTo(i * 64 + 32, 64); c.lineTo(i * 64 + 96, 0); c.lineTo(i * 64 + 64, 0); c.fill(); } });
  const mast = {x: -4.35, y: 2.02, w: 13.5, l: 8.1}, tuer = (z: number) => <group key={z} scale={[1, 1, z]}>
    <E3 u={[[2.62, 1.12], [3.92, 1.12], [3.92, 1.62], [3.58, 2.98], [2.62, 2.98]]} t={0.05} k={0.015} p={[0, 0, 1.2]} f={GELB} s={{lack: 0.8}} />
    <E3 u={[[2.72, 2.0], [3.74, 2.0], [3.52, 2.88], [2.72, 2.88]]} t={0.05} k={0.012} p={[0, 0, 1.225]} f="#20303A" /><E3 u={[[2.77, 2.05], [3.68, 2.05], [3.48, 2.83], [2.77, 2.83]]} t={0.03} k={0.005} p={[0, 0, 1.245]} f="#7FB9C4" s={{lack: 0.5}} linie={false} /><E3 u={[[2.95, 2.05], [3.2, 2.05], [3.42, 2.83], [3.17, 2.83]]} t={0.01} k={0} p={[0, 0, 1.263]} f="#BFE4E8" linie={false} schatten={false} /><E3 u={[[3.27, 2.05], [3.35, 2.05], [3.53, 2.66], [3.48, 2.83]]} t={0.01} k={0} p={[0, 0, 1.263]} f="#BFE4E8" linie={false} schatten={false} />
    <K3 m={[0.24, 0.055, 0.06]} f={DUNKEL} p={[2.84, 1.82, 1.25]} /><S3 a={[2.5, 1.3, 1.24]} b={[2.5, 2.7, 1.24]} r={0.022} f={CHROM} s={{metall: 0.8}} />
    {/* Spiegel */}<R3 pkt={[[3.75, 2.75, 1.18], [3.98, 2.86, 1.42], [3.98, 2.3, 1.42], [3.86, 2.1, 1.2]]} r={0.018} f={DUNKEL} /><K3 m={[0.09, 0.46, 0.26]} r={0.04} f={DUNKEL} p={[3.98, 2.58, 1.44]} /><K3 m={[0.02, 0.38, 0.2]} r={0.005} f="#A9D3DA" p={[3.93, 2.58, 1.44]} />
    {/* Tritte und Kotflügel */}<K3 m={[0.62, 0.06, 0.24]} f={STAHL} s={{metall: 0.5}} p={[2.72, 0.66, 1.14]} /><K3 m={[0.62, 0.06, 0.2]} f={STAHL} s={{metall: 0.5}} p={[2.72, 0.98, 1.16]} /><K3 m={[0.05, 0.44, 0.2]} f={GRAU} p={[2.42, 0.82, 1.12]} />
  </group>;
  return <group position={p} rotation={d.map((x) => (x * Math.PI) / 180) as V3}>
    {/* Fahrgestell */}
    {[0.42, -0.42].map((z) => <E3 key={z} u={[[-4.7, 0.86], [4.25, 0.86], [4.25, 1.12], [2.3, 1.18], [-4.7, 1.18]]} t={0.12} k={0.015} p={[0, 0, z]} f={DUNKEL} />)}{[-3.9, -2.2, -0.6, 0.9, 2].map((x) => <K3 key={x} m={[0.12, 0.2, 0.8]} p={[x, 1, 0]} f={DUNKEL} />)}
    {[-3.5, -2.18, 3.4].map((x) => <React.Fragment key={x}><S3 a={[x, 0.56, -1.1]} b={[x, 0.56, 1.1]} r={0.075} f={DUNKEL} /><D3 achse="z" pkt={[[0, -0.2], [0.17, -0.16], [0.23, 0], [0.17, 0.16], [0, 0.2]]} p={[x, 0.56, 0]} f={GRAU} />{[1, -1].map((s) => <group key={s} scale={[1, 1, s]}><Rad p={[x, 0.565, 1.1]} doppelt={x < 0} />{[0, 1, 2].map((i) => <K3 key={i} m={[1.05 - i * 0.24, 0.03, 0.09]} r={0.01} p={[x, 0.74 + i * 0.035, 0.52]} f="#3B444C" />)}</group>)}</React.Fragment>)}
    {/* Aufbau: Pritsche, Kästen, Tank */}
    <K3 m={[6.95, 0.14, 2.42]} r={0.03} p={[-1.22, 1.27, 0]} f={GRAU} /><K3 m={[6.9, 0.07, 2.3]} r={0.01} p={[-1.22, 1.37, 0]} f="#7B868F" s={{metall: 0.2}} />
    {[1, -1].map((s) => <group key={s} scale={[1, 1, s]}>
      <K3 m={[6.95, 0.3, 0.05]} r={0.015} p={[-1.22, 1.46, 1.2]} f={GRAU} s={{lack: 0.2}} />{new Array(8).fill(0).map((_, i) => <K3 key={i} m={[0.07, 0.36, 0.05]} r={0.012} p={[-4.6 + i * 0.965, 1.44, 1.235]} f="#4A535C" />)}
      {[-3.5, -2.18].map((x) => <E3 key={x} t={0.62} k={0.012} p={[x, 0.565, 0.93]} f={DUNKEL} u={[...new Array(13).fill(0).map((_, i) => { const w = ((14 + i * 12.67) * Math.PI) / 180; return [Math.cos(w) * 0.665, Math.sin(w) * 0.665] as [number, number]; }), ...new Array(13).fill(0).map((_, i) => { const w = ((166 - i * 12.67) * Math.PI) / 180; return [Math.cos(w) * 0.625, Math.sin(w) * 0.625] as [number, number]; })]} />)}
      <E3 t={0.36} k={0.012} p={[3.4, 0.565, 1.06]} f={GELB} s={{lack: 0.5}} u={[...new Array(13).fill(0).map((_, i) => { const w = ((8 + i * 13.67) * Math.PI) / 180; return [Math.cos(w) * 0.7, Math.sin(w) * 0.7] as [number, number]; }), ...new Array(13).fill(0).map((_, i) => { const w = ((172 - i * 13.67) * Math.PI) / 180; return [Math.cos(w) * 0.63, Math.sin(w) * 0.63] as [number, number]; })]} />
      <K3 m={[1.15, 0.52, 0.42]} r={0.04} p={[-0.75, 0.86, 0.98]} f="#4A5F7F" s={{lack: 0.3}} /><K3 m={[1.02, 0.4, 0.03]} r={0.01} p={[-0.75, 0.86, 1.19]} f="#5A7196" /><K3 m={[0.2, 0.05, 0.04]} r={0.01} p={[-0.75, 0.96, 1.215]} f={CHROM} />{[-1.15, -0.35].map((x) => <K3 key={x} m={[0.09, 0.06, 0.03]} r={0.01} p={[x, 1.07, 1.21]} f={CHROM} />)}
      <W3 achse="x" r={0.27} l={1.2} p={[0.9, 0.84, 0.95]} f={STAHL} s={{metall: 0.9}} />{[0.45, 0.9, 1.35].map((x) => <W3 key={x} achse="x" r={0.28} l={0.05} p={[x, 0.84, 0.95]} f={DUNKEL} />)}<W3 r={0.07} l={0.08} p={[1.15, 1.12, 1.02]} f={DUNKEL} />
      {/* Stützen */}{[-4.45, 1.85].map((x) => <React.Fragment key={x}><K3 m={[0.26, 0.24, 0.5]} p={[x, 1.02, 1.06]} f={GELB} /><K3 m={[0.2, 0.62, 0.2]} r={0.02} p={[x, 0.78, 1.26]} f={GELB} s={{lack: 0.4}} /><S3 a={[x, 0.5, 1.26]} b={[x, 0.12, 1.26]} r={0.055} f={CHROM} s={{metall: 1}} /><W3 r={0.21} r2={0.13} l={0.08} p={[x, 0.09, 1.26]} f={GRAU} /></React.Fragment>)}
      {nr && <F3 b={1.12} h={0.33} p={[-0.05, 1.455, 1.262]} f="#FFFFFF" s={{karte: schild}} />}<F3 b={1.6} h={0.12} p={[-3.7, 1.38, 1.262]} f="#FFFFFF" s={{karte: warn}} linie={false} />
      {[-1.7, 1.7].map((x) => <K3 key={x} m={[0.12, 0.05, 0.03]} r={0.012} p={[x, 1.22, 1.215]} f="#FF9A2E" s={{lack: 1}} />)}
    </group>)}
    {/* Kabine */}
    <E3 u={[[2.32, 1.0], [4.42, 1.0], [4.42, 1.72], [4.34, 1.86], [3.98, 3.02], [3.86, 3.12], [2.42, 3.12], [2.32, 3.02]]} t={2.36} k={0.07} f={GELB} s={{lack: 0.9}} />{[1, -1].map(tuer)}
    <group position={[4.18, 2.43, 0]} rotation={[0, 0, 0.3]}><K3 m={[0.06, 1.0, 2.02]} r={0.02} f="#20303A" /><K3 m={[0.06, 0.88, 1.9]} r={0.02} p={[0.015, 0, 0]} f="#7FB9C4" s={{lack: 0.4}} linie={false} />{[-0.35, 0.45].map((z) => <S3 key={z} a={[0.06, -0.42, z]} b={[0.06, 0.12, z + 0.35]} r={0.014} f="#141A1E" />)}</group>
    <K3 m={[0.06, 0.42, 1.5]} r={0.02} p={[4.43, 1.45, 0]} f={DUNKEL} />{[0, 1, 2, 3].map((i) => <K3 key={i} m={[0.05, 0.045, 1.42]} r={0.01} p={[4.46, 1.31 + i * 0.095, 0]} f={CHROM} s={{metall: 0.8}} />)}
    <K3 m={[0.3, 0.36, 2.46]} r={0.08} p={[4.48, 0.86, 0]} f="#E4E7E6" /><K3 m={[0.04, 0.12, 0.62]} r={0.01} p={[4.64, 0.86, 0]} f="#F5F6F4" />
    {[0.98, -0.98].map((z) => <React.Fragment key={z}><W3 achse="x" r={0.155} l={0.1} p={[4.42, 1.4, z]} f={DUNKEL} /><D3 achse="x" pkt={[[0, 0.05], [0.08, 0.04], [0.125, 0]]} p={[4.47, 1.4, z]} f="#FFF6D8" s={{lack: 1}} /><K3 m={[0.05, 0.09, 0.24]} r={0.02} p={[4.63, 0.9, z]} f="#FF9A2E" s={{lack: 0.8}} /></React.Fragment>)}
    <K3 m={[0.3, 0.1, 1.9]} r={0.04} p={[3.8, 3.18, 0]} f={DUNKEL} />{[-0.6, 0.6].map((z) => <D3 key={z} pkt={[[0.1, 0], [0.1, 0.13], [0.07, 0.19], [0, 0.2]]} p={[3.2, 3.12, z]} f="#FF9A2E" s={{lack: 1}} />)}
    {/* Auspuff, Aggregat hinter der Kabine */}
    <W3 r={0.09} l={1.7} p={[2.12, 2.3, 0.95]} f={CHROM} s={{metall: 1}} /><W3 r={0.13} l={0.8} p={[2.12, 2.15, 0.95]} f={GRAU} s={{metall: 0.6}} />{[-0.3, 0, 0.3].map((y) => <W3 key={y} r={0.135} l={0.03} p={[2.12, 2.15 + y, 0.95]} f={DUNKEL} />)}<R3 pkt={[[2.12, 3.14, 0.95], [2.1, 3.3, 0.95], [1.96, 3.38, 0.95]]} r={0.075} f={CHROM} s={{metall: 1}} />
    <K3 m={[1.3, 0.72, 1.5]} r={0.06} p={[1.25, 1.76, -0.25]} f="#4C7C78" s={{lack: 0.4}} />{[0, 1, 2, 3, 4, 5].map((i) => <K3 key={i} m={[0.8, 0.045, 0.04]} r={0.01} p={[1.25, 1.55 + i * 0.085, 0.51]} f="#2E5250" />)}
    {/* Bohrmast: Gitter, Zahnstange, Schlitten, Schläuche */}
    <group position={[mast.x, mast.y, 0.12]} rotation={[0, 0, (mast.w * Math.PI) / 180]}>
      {[0.3, -0.3].flatMap((z) => [0, 0.52].map((y) => <K3 key={`${z}${y}`} m={[mast.l, 0.1, 0.1]} r={0.015} p={[mast.l / 2, y, z]} f={STAHL} s={{metall: 0.35}} />))}
      {new Array(14).fill(0).map((_, i) => { const x = 0.12 + i * 0.56; return <React.Fragment key={i}>{[0.3, -0.3].map((z) => <S3 key={z} a={[x, 0.03, z]} b={[x + 0.5, 0.49, z]} r={0.026} f={STAHL} />)}{[0.3, -0.3].map((z) => <S3 key={`v${z}`} a={[x, 0, z]} b={[x, 0.52, z]} r={0.024} f={STAHL} />)}<S3 a={[x, 0.52, -0.3]} b={[x, 0.52, 0.3]} r={0.024} f={STAHL} /></React.Fragment>; })}
      <K3 m={[mast.l - 0.3, 0.07, 0.12]} r={0.01} p={[mast.l / 2, 0.6, 0]} f={DUNKEL} />{new Array(60).fill(0).map((_, i) => <K3 key={i} m={[0.055, 0.05, 0.11]} r={0.008} p={[0.25 + i * 0.129, 0.655, 0]} f="#79858E" />)}
      <group position={[0.8 + schlitten * 6, 0.72, 0]}><K3 m={[1.25, 0.3, 0.86]} r={0.05} p={[0, 0.06, 0]} f={ROT} s={{lack: 0.8}} /><K3 m={[0.7, 0.42, 0.6]} r={0.06} p={[-0.12, 0.4, 0]} f={ROT} s={{lack: 0.8}} /><W3 achse="x" r={0.2} l={0.5} p={[0.46, 0.42, 0]} f={DUNKEL} s={{lack: 0.4}} /><W3 achse="x" r={0.11} l={0.4} p={[-0.62, 0.4, 0]} f={CHROM} s={{metall: 1}} />{[-0.45, 0.45].flatMap((x) => [0.36, -0.36].map((z) => <W3 key={`${x}${z}`} n={6} r={0.05} l={0.05} p={[x, 0.23, z]} f={CHROM} />))}{[0.2, -0.2].map((z) => <W3 key={z} achse="z" r={0.09} l={0.16} p={[0.1, 0.42, z * 2]} f={STAHL} s={{metall: 0.7}} />)}</group>
      {/* Bohrstange mit Meißel hinten */}<W3 achse="x" r={0.065} l={schlitten * 6 + 1.0} p={[(schlitten * 6 + 0.2) / 2 - 0.45, 1.12, 0]} f="#8C98A1" s={{metall: 1}} />{new Array(Math.floor(schlitten * 4)).fill(0).map((_, i) => <W3 key={i} achse="x" r={0.09} l={0.22} p={[0.6 + i * 1.5, 1.12, 0]} f="#79858E" s={{metall: 0.8}} />)}
      <K3 m={[0.5, 1.06, 0.9]} r={0.05} p={[0.1, 0.62, 0]} f="#7E8A96" /><K3 m={[0.36, 0.5, 1.0]} r={0.04} p={[0.1, 1.05, 0]} f="#66727E" /><D3 achse="x" pkt={[[0, -0.75], [0.1, -0.6], [0.19, -0.4], [0.2, -0.18], [0.12, -0.1]]} p={[-0.32, 1.12, 0]} f={GRAU} s={{metall: 0.7}} />{new Array(7).fill(0).map((_, i) => <W3 key={i} achse="x" r={0.035} r2={0.012} l={0.1} p={[-0.78, 1.12 + Math.cos(i * 0.9) * 0.15, Math.sin(i * 0.9) * 0.15]} f="#E0B33C" />)}
      <K3 m={[0.16, 0.86, 0.84]} r={0.03} p={[mast.l - 0.05, 0.32, 0]} f="#7E8A96" />
      {[0.12, 0, -0.12].map((z, i) => <R3 key={z} r={0.032} f={i === 1 ? '#7C2E2A' : '#1F262B'} pkt={[[0.8 + schlitten * 6, 1.3, z - 0.24], [1.3 + schlitten * 6, 1.62 - i * 0.05, z - 0.5], [2.3 + schlitten * 6, 1.1, z - 0.62], [schlitten * 6 + 1.9, 0.25, z - 0.55], [schlitten * 6 + 0.6, 0.0, z - 0.5]]} />)}
    </group>
    <Zylinder a={[-0.9, 1.42, 0.56]} b={[0.5, 2.98, 0.56]} r={0.1} /><Zylinder a={[-0.9, 1.42, -0.36]} b={[0.5, 2.98, -0.36]} r={0.1} /><K3 m={[0.5, 0.62, 0.95]} r={0.04} p={[-4.2, 1.7, 0.12]} f={GRAU} /><E3 u={[[3.6, 1.4], [1.9, 1.4]].map(([x, y]) => [x - 0.9, y] as [number, number]).concat([[1.45, 3.3], [1.75, 3.3]])} t={0.1} k={0.015} p={[-0.3, 0, 0.12]} f={GRAU} />
    {/* Stangenmagazin */}{new Array(9).fill(0).map((_, i) => { const r = i < 5 ? 0 : 1; return <W3 key={i} achse="x" r={0.075} l={3.2} p={[-2.1, 1.5 + r * 0.13, -1.02 + (i - r * 5) * 0.155 + r * 0.078]} f={i % 3 ? '#8C98A1' : '#A9764C'} s={{metall: 0.7}} />; })}{[-3.4, -0.8].map((x) => <K3 key={x} m={[0.07, 0.46, 0.05]} r={0.01} p={[x, 1.6, -0.3]} f={GELB} />)}
    {/* Schramme an der Tür: das Erkennungszeichen */}{schramme && <R3 pkt={[[2.9, 1.42, 1.232], [3.12, 1.55, 1.234], [3.05, 1.4, 1.234], [3.42, 1.6, 1.232]]} r={0.022} n={30} f="#7A4310" schatten={false} />}
    {[seite(1), seite(-1)].map((q, i) => <W3 key={i} achse="z" r={0.05} l={0.02} p={q([-4.66, 1.44, 0.95])} f="#C93C34" />)}
  </group>;
};
void eck; void kreis;
