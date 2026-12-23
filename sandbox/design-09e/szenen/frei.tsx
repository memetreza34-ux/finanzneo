import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Schlagschatten, Stil, Text, useUid, Verlauf} from '../../../src/v2/form';
import {c01, mix, ton} from '../../../src/v2/rechnen';

// Freie Testszene: keine Neonlinie, keine Kontur, keine Figur, kein Diagramm, kein Baustein mit fertigem Aussehen.
// Idee: Ein Eisblock mit einem Schein darin steht am Fenster. Die Sonne zieht zehn Jahre lang vorbei, der Block schmilzt maßstäblich.
// Rechenbeispiel: 100 € geteilt durch 1,02 hoch 10 = 82,03 €. Breite bleibt gleich, also ist die Höhe genau der Restwert.
// Jahr und Zahl springen gemeinsam auf volle Jahre (n). Das Eis sinkt kurz davor und ist genau zum Jahreswechsel auf dem neuen Wert.
export const RATE = 0.02, JAHRE = 10, rest = (jahr: number) => 1 / (1 + RATE) ** jahr;
const B = 520, H = 760, X = 280, BODEN = 1390;
const Eis: React.FC<{k: number; t: number; w: number}> = ({k, t, w}) => {
  const u = useUid();
  const h = H * k, y = BODEN - h, sch = (1 - k) * 5, kante = new Array(27).fill(0).map((_, i) => `${X + (B * i) / 26} ${y + Math.sin(i * 0.725 + 0.4) * 14 * sch * Math.sin((i / 26) * Math.PI * 2)}`).join('L');
  const d = `M${X} ${BODEN}L${kante}L${X + B} ${BODEN}Z`;
  return <g><Verlauf id={`${u}eis`} winkel={90} stufen={[[0, '#F4FDFF', 0.95], [0.45, '#A9DDEA', 0.72], [1, '#5FA8C4', 0.86]]} /><clipPath id={`${u}eisk`}><path d={d} /></clipPath>
    <path d={d} fill={`url(#${u}eis)`} /><g clipPath={`url(#${u}eisk)`}>
      <g transform={`translate(540 ${BODEN - 300}) rotate(-7)`} opacity={0.9}><rect x={-190} y={-100} width={380} height={200} rx={10} fill="#7DB38A" /><rect x={-172} y={-82} width={344} height={164} rx={6} fill="none" stroke="#D9EFD8" strokeWidth={6} opacity={0.7} /><Text x={0} y={36} g={104} f="#EAF7E6">100</Text></g>
      <path d={`M${X} ${BODEN}V${y - 60}H${X + 90}L${X + 50} ${BODEN}Z`} fill="white" opacity={mix(0.6, 0.12, w)} /><path d={`M${X + B} ${BODEN}V${y - 60}H${X + B - 70}L${X + B - 36} ${BODEN}Z`} fill="white" opacity={mix(0.1, 0.55, w)} />
      <path d={`M${X + 130} ${y - 40}L${X + 60} ${BODEN}M${X + 400} ${y - 40}L${X + 470} ${BODEN}`} stroke="white" strokeWidth={5} opacity={0.35} />
      {[[350, 1180, 13], [700, 1010, 9], [610, 1290, 11], [380, 900, 8], [735, 1210, 7]].map(([x, yy, r], i) => <circle key={i} cx={x} cy={yy} r={r} fill="white" opacity={0.6} />)}
    </g>
    {[0, 1, 2].map((i) => { const q = (t * 0.9 + i * 0.37) % 1, v = c01((1 - k) * 12); return <ellipse key={i} cx={X + [36, 300, 484][i]} cy={mix(y + 60, BODEN, q * q)} rx={7} ry={12} fill="#DDF5FB" opacity={v * 0.9} />; })}</g>;
};
export const Frei: React.FC<{jahr?: number}> = ({jahr}) => {
  const u = useUid();
  const f = useCurrentFrame(), t = f / 30, j = jahr ?? JAHRE * c01((t - 0.4) / 4), w = j / JAHRE, n = Math.floor(j + 0.001), k = rest(n + c01((j - n - 0.6) / 0.4) ** 2), sx = mix(170, 910, w), sy = 520 - Math.sin(mix(0.35, 2.75, w)) * 230, himmel = mix(0, 1, Math.abs(w - 0.4) * 1.6), euro = (100 * rest(n)).toLocaleString('de-DE', {maximumFractionDigits: 0}), neig = mix(62, -62, w), lache = B / 2 + (1 - k) * 1000;
  return (
    <AbsoluteFill style={{background: '#C98F62'}}><Stil kontur={null}><svg viewBox="0 0 1080 1920" width="100%" height="100%">
      <Verlauf id={`${u}wand`} stufen={[[0, '#D9A273'], [1, '#B87B52']]} /><Verlauf id={`${u}luft`} stufen={[[0, w > 0.5 ? '#6E8FB5' : '#7FB9D6'], [0.65, '#F3D9AE'], [1, '#F2A65A']]} /><Verlauf id={`${u}holz`} stufen={[[0, '#8A5432'], [1, '#54301D']]} /><Verlauf id={`${u}schein`} rund={[0.5, 0.5, 0.5]} stufen={[[0, '#FFF6D8', 1], [0.25, '#FFE9A8', 0.75], [1, '#FFD27A', 0]]} />
      <rect width={1080} height={1920} fill={`url(#${u}wand)`} />
      <clipPath id={`${u}fenster`}><path d="M90 1240V470A450 450 0 0 1 990 470V1240Z" /></clipPath>
      <path d="M54 1240V470A486 486 0 0 1 1026 470V1240Z" fill="#8E5A3B" /><g clipPath={`url(#${u}fenster)`}><rect width={1080} height={1400} fill={`url(#${u}luft)`} /><rect width={1080} height={1400} fill="#E77F4B" opacity={c01(himmel) * 0.25} /><circle cx={sx} cy={sy} r={300} fill={`url(#${u}schein)`} /><circle cx={sx} cy={sy} r={58} fill="#FFFBE9" />
        <path d="M0 1010Q200 880 420 960T820 900T1080 960V1300H0Z" fill="#C77E5A" opacity={0.7} /><path d="M0 1110Q260 1010 520 1080T1080 1050V1300H0Z" fill="#8B4F4A" /></g>
      <path d="M0 1240H1080V1920H0Z" fill={`url(#${u}holz)`} /><path d="M0 1240H1080V1262H0Z" fill="#B9764A" />
      <path d={`M${mix(-260, 420, w)} 1920L${mix(120, 500, w)} 1262H${mix(560, 960, w)}L${mix(660, 1340, w)} 1920Z`} fill="#FFDFA0" opacity={0.2} />
      <ellipse cx={540} cy={BODEN + 12} rx={lache} ry={26 + (1 - k) * 150} fill="#BFE6EE" opacity={0.65} /><ellipse cx={540 - 40} cy={BODEN + 20} rx={lache * 0.7} ry={(26 + (1 - k) * 150) * 0.5} fill="white" opacity={0.25} />
      <g transform={`translate(540 ${BODEN})`}><Schlagschatten neig={neig} lang={0.5} weich={9} o={0.34} farbe={ton('#54301D', -0.5)}><rect x={-B / 2} y={-H * k} width={B} height={H * k} /></Schlagschatten></g>
      <Eis k={k} t={t} w={w} />
      <Text x={540} y={1640} g={150}>{euro} €</Text><Text x={540} y={1706} g={42} dick={700} eng={0} f="#FFE9C9">{n === 0 ? 'Kaufkraft heute' : `Kaufkraft nach ${n} ${n === 1 ? 'Jahr' : 'Jahren'}`}</Text>
      <Text x={540} y={1812} g={27} dick={600} eng={0} f="#F2D3B0">Rechenbeispiel: 2 % Inflation im Jahr, 0 % Zinsen</Text>
    </svg></Stil></AbsoluteFill>
  );
};
export const FreiBogen: React.FC = () => <AbsoluteFill style={{background: '#11161B', flexDirection: 'row', gap: 20}}>{[0, 5, 10].map((j) => <div key={j} style={{position: 'relative', width: 720, height: 1280}}><Frei jahr={j} /></div>)}</AbsoluteFill>;
