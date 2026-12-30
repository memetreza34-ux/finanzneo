import React from 'react';
import {Form, rund, Text, Verlauf} from '../../src/v2/form';
import {Bild} from '../design-09c2/v2';

const K = '#03110B';
/** Dispo: 1.000 € ein Jahr im Minus kosten beim Schnitt von 10,99 % 109,90 € */
const Dispo: React.FC = () => <Bild grund="#06324F"><Verlauf id="kw" stufen={[[0, '#1C9CC4'], [0.5, '#0B5C8A'], [1, '#041E3A']]} /><rect width={1080} height={1920} fill="#FFD9A0" /><circle cx={860} cy={420} r={120} fill="#FFF1CF" />
  <path d="M0 640Q135 590 270 640T540 640T810 640T1080 640V1920H0Z" fill="url(#kw)" stroke={K} strokeWidth={10} />{[[180, 420], [470, 300], [760, 460]].map(([x, b]) => <path key={x} d={`M${x} 650L${x + 90} 650L${x + 90 + b * 0.55} 1920H${x - b * 0.3}Z`} fill="#BFF3FF" opacity={0.1} />)}
  <Text x={60} y={400} g={170} a="start" f="#1B2430">1.000 €</Text><Text x={64} y={550} g={130} a="start" f="#C2261C">im Minus</Text>
  <path d="M640 1130V1300" stroke={K} strokeWidth={40} /><path d="M640 1130V1300" stroke="#9FB1BC" strokeWidth={20} strokeDasharray="34 12" />
  <g transform="translate(560 940) rotate(17)"><Form d={rund(-400, -245, 800, 490, 44)} f="#2CBF78" w={11} /><path d="M-400 -150H400V-60H-400Z" fill="#0C3B29" /><Form d={rund(-320, -10, 130, 100, 16)} f="#FFD36B" w={8} /><Text x={-320} y={185} g={74} a="start">Girokonto</Text></g>
  <circle cx={640} cy={1500} r={225} fill="#3A434C" stroke={K} strokeWidth={12} /><path d="M480 1420A180 180 0 0 1 610 1318" stroke="white" strokeWidth={18} strokeLinecap="round" fill="none" opacity={0.5} /><Text x={640} y={1530} g={150} f="#FF7A6B">110 €</Text><Text x={640} y={1610} g={62} dick={800}>im Jahr</Text>
  {[[180, 900, 26], [230, 800, 16], [930, 1180, 22], [980, 1080, 34], [150, 1350, 20], [210, 1260, 12]].map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill="none" stroke="#C9F4FF" strokeWidth={7} opacity={0.75} />)}</Bild>;
/** Zwölf Bündel zu 1.000 €, zehn darf der Händler annehmen (EU 2024/1624, Art. 80, ab 10.07.2027) */
const Bar: React.FC = () => { const H = 94, Y = 1730; return <Bild grund="#F6C9B6"><Verlauf id="kb" stufen={[[0, '#FFE3CF'], [1, '#F2A98C']]} /><rect width={1080} height={1920} fill="url(#kb)" /><path d={`M0 ${Y}H1080V1920H0Z`} fill="#7B4A34" stroke={K} strokeWidth={10} />
  {new Array(12).fill(0).map((_, i) => { const y = Y - (i + 1) * H, zu = i >= 10, x = 190 + [0, 14, -8, 10, -14, 4, 12, -6, 8, -10, 26, -22][i]; return zu ? <path key={i} d={rund(x, y, 700, H - 6, 10)} fill="white" fillOpacity={0.35} stroke="#B5221B" strokeWidth={10} strokeDasharray="26 18" /> : <g key={i}><Form d={rund(x, y, 700, H, 10)} f="#58B97C" w={9} />{[24, 48, 70].map((d) => <path key={d} d={`M${x + 14} ${y + d}H${x + 686}`} stroke="#2E7A4C" strokeWidth={4} />)}<Form d={rund(x + 280, y, 140, H, 2)} f="#FFF3D2" w={8} /></g>; })}
  <g transform={`translate(540 ${Y - 10 * H - 4}) rotate(-3)`}><clipPath id="kbs"><path d={rund(-620, -62, 1240, 124, 0)} /></clipPath><path d={rund(-620, -62, 1240, 124, 0)} fill="white" /><g clipPath="url(#kbs)">{new Array(12).fill(0).map((_, i) => <path key={i} d={`M${-660 + i * 116} 62l58 -124h58l-58 124Z`} fill="#E2382E" />)}</g><path d="M-620 -62H620M-620 62H620" stroke={K} strokeWidth={10} /></g>
  <Text x={540} y={360} g={92} f="#1B2430" dick={800}>Bar nur noch bis</Text><Text x={540} y={545} g={200} f="#B5221B">10.000 €</Text></Bild>; };
type Kachel = {x: number; y: number; b: number; h: number; i: number};
/** Flächen im Verhältnis der Werte, möglichst quadratisch */
const kacheln = (w: number[], X: number, Y: number, B: number, H: number): Kachel[] => { const aus: Kachel[] = [], s = (B * H) / w.reduce((a, b) => a + b, 0); let i = 0;
  while (i < w.length) { const k = Math.min(B, H); let n = 1, sum = w[i] * s, best = Infinity; for (let m = 1, t = 0; i + m <= w.length; m++) { t += w[i + m - 1] * s; const q = Math.max((k * k * w[i] * s) / (t * t), (t * t) / (k * k * w[i + m - 1] * s)); if (q > best) break; best = q; n = m; sum = t; }
    const d = sum / k; let p = 0; for (let j = 0; j < n; j++) { const l = (w[i + j] * s) / d; aus.push(B >= H ? {x: X, y: Y + p, b: d, h: l, i: i + j} : {x: X + p, y: Y, b: l, h: d, i: i + j}); p += l; } if (B >= H) { X += d; B -= d; } else { Y += d; H -= d; } i += n; } return aus; };
/** MSCI World: 1.249 Firmen. Belegt sind Apple 5,99, Nvidia 4,04 und die zehn größten zusammen 26,40 % (Factsheet 30.11.2026), der Rest ist geschätzt verteilt */
const Etf: React.FC = () => { const rest = new Array(1239).fill(0).map((_, i) => 1 / (i + 14) ** 0.86), sum = rest.reduce((a, b) => a + b, 0), acht = (26.4 - 5.99 - 4.04) / 8, w = [5.99, 4.04, ...new Array(8).fill(acht), ...rest.map((r) => (r / sum) * 73.6)], F = ['#1FA36A', '#178A5A', '#27B878', '#12734B', '#1B9762']; return <Bild grund="#052A1C"><rect width={1080} height={1920} fill="#052A1C" />
  {kacheln(w, 0, 660, 1080, 1260).map((r) => r.i === 1 ? null : <rect key={r.i} x={r.x + 1.5} y={r.y + 1.5} width={Math.max(1, r.b - 3)} height={Math.max(1, r.h - 3)} rx={Math.min(8, r.b / 8)} fill={F[(r.i * 7) % 5]} />)}
  {kacheln(w, 0, 660, 1080, 1260).filter((r) => r.i === 1).map((r) => <g key="n"><rect x={r.x} y={r.y} width={r.b} height={r.h} fill="#031A11" /><g transform={`rotate(7 ${r.x + r.b / 2} ${r.y + r.h / 2}) translate(0 34)`}><Form d={rund(r.x + 8, r.y + 8, r.b - 16, r.h - 16, 14)} f="#F0473C" w={12} /><path d={`M${r.x + r.b * 0.62} ${r.y + 10}l-40 ${r.h * 0.3}l54 ${r.h * 0.16}l-46 ${r.h * 0.24}`} fill="none" stroke={K} strokeWidth={13} strokeLinejoin="round" /><Text x={r.x + r.b / 2} y={r.y + r.h - 40} g={64}>Nvidia</Text></g></g>)}
  <Text x={64} y={420} g={150} a="start" f="#FF7A6B">Nvidia fällt.</Text><Text x={64} y={590} g={130} a="start">Dein ETF auch?</Text></Bild>; };
export const KURZ: Record<string, React.FC> = {s1b: Dispo, s2b: Bar, s3b: Etf};
