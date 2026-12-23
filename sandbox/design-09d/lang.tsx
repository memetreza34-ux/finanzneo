import React from 'react';
import {FONT} from '../../src/brand/fonts';
import {Txt} from '../design-09c2/v2';

// Entwurf Phase 09D, Langvideo: dieselbe Hand wie V2, erwachsener. Kein Produktionsstandard.
export const T = {k: '#0B1A17', tief: '#0D2A26', wand: '#123A34', papier: '#F6F1E4', tinte: '#1C2B28', licht: '#FFE3AE', neon: '#2CF08F', rot: '#E4574F', hell: '#F3F7F1', leise: '#9DB8AE'};
export const fuss = (quelle: string) => (
  <g>
    <Txt x={64} y={1044} g={23} a="start" w={600} ls="0" f={T.hell} o={0.72}>{quelle}</Txt>
    <text x={1856} y={1044} textAnchor="end" fontFamily={FONT.body} fontWeight={800} fontSize={30} fill={T.hell}>finanz<tspan fill={T.neon}>neo</tspan></text>
  </g>
);
export const punkt = (x: number, y: number, w: number, l: number): [number, number] => [x + Math.sin(w) * l, y - Math.cos(w) * l];
type P2 = [number, number];
/** Knie zwischen Hüfte und Fuß, Beugung nach vorn (+x) */
const knie = ([hx, hy]: P2, [fx, fy]: P2, a: number, b: number): P2 => {
  const d = Math.min(a + b - 0.5, Math.hypot(fx - hx, fy - hy)), al = Math.acos((a * a + d * d - b * b) / (2 * a * d)), g = Math.atan2(fy - hy, fx - hx);
  return [hx + Math.cos(g - al) * a, hy + Math.sin(g - al) * a];
};
export type Kleid = {haut: string; hautS: string; haar: string; jacke: string; jackeS: string; hose: string; hoseS: string};
export const KLEID: Record<string, Kleid> = {
  mantel: {haut: '#E9B48C', hautS: '#C08660', haar: '#2B211D', jacke: '#D98C3F', jackeS: '#A8622A', hose: '#28434A', hoseS: '#1A2E34'},
};
export const hoehe = (d: number) => 142 * (1 - 0.42 * d) + 98 * Math.cos(1.15 * d) + 60 * Math.cos(0.35 * d);
/** Beugung, mit der eine 300 hohe Person unter die Decke passt */
export const beuge = (platz: number) => { let d = 0; while (d < 1 && hoehe(d) > platz) d += 0.01; return d; };
/** Erwachsene Figur im Profil, 300 hoch, Nullpunkt = Boden unter der Hüfte. d = Beugung, phase = Schritt (0…1), blick = Kopf hoch */
export const Gehend: React.FC<{k: Kleid; d?: number; phase?: number; schritt?: number; blick?: number; hand?: number}> = ({k, d = 0, phase = 0, schritt = 1, blick = 0, hand = 0}) => {
  const hy = -142 * (1 - 0.42 * d), H: P2 = [0, hy], lean = 1.15 * d + 0.05 * schritt, S = punkt(0, hy, lean, 92), N = punkt(S[0], S[1], lean * 0.55, 14);
  const fuss2 = (p: number): P2 => { const q = p % 1, w = 46 * schritt; return q < 0.5 ? [w - q * 4 * w, 0] : [-w + (q - 0.5) * 4 * w, -Math.sin((q - 0.5) * 2 * Math.PI) * 20 * schritt]; };
  const bein = (p: number, f: string) => { const F = fuss2(p), A: P2 = [F[0] - 4, F[1] - 12], K = knie(H, A, 70, 68); return <g><path d={`M${H} L${K} L${A}`} stroke={T.k} strokeWidth={33} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${H} L${K} L${A}`} stroke={f} strokeWidth={26} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${F[0] - 15} ${F[1]} v-13 q9 -6 18 -1 q22 3 22 14Z`} fill="#3B2A22" stroke={T.k} strokeWidth={4} strokeLinejoin="round" /></g>; };
  const arm = (r: number, f: string, h = 0) => { const w = Math.PI + r * 0.55 * schritt + lean * 0.35 - h * 2.1, E = punkt(S[0], S[1] + 8, Math.PI * 2 - w, 46), M = punkt(E[0], E[1], Math.PI * 2 - w - 0.35 + (h ? 0.35 : 0), 42); return <g strokeLinecap="round" strokeLinejoin="round" fill="none"><circle cx={M[0]} cy={M[1]} r={9.5} fill={k.haut} stroke={T.k} strokeWidth={4} /><path d={`M${S[0]} ${S[1] + 8} L${E} L${M}`} stroke={T.k} strokeWidth={27} strokeLinecap="butt" /><path d={`M${S[0]} ${S[1] + 8} L${E} L${M}`} stroke={f} strokeWidth={20} strokeLinecap="butt" /><circle cx={S[0]} cy={S[1] + 8} r={11} fill={f} /></g>; };
  const g = (lean * 180) / Math.PI, s = Math.sin(phase * Math.PI * 2);
  return (
    <g>
      {arm(s, k.jackeS)}{bein(phase + 0.5, k.hoseS)}{bein(phase, k.hose)}
      <g transform={`translate(0 ${hy}) rotate(${g})`}><path d="M-20 28 Q-31 -40 -21 -84 Q-6 -104 13 -93 Q29 -62 24 22 Q20 34 0 34 Q-14 34 -20 28Z" fill={k.jackeS} stroke={T.k} strokeWidth={6} strokeLinejoin="round" /><path d="M-16 24 Q-27 -40 -17 -82 Q-5 -97 4 -91 Q12 -40 6 29 Q-8 30 -16 24Z" fill={k.jacke} /><path d="M6 -90 Q18 -50 14 28" stroke={T.k} strokeWidth={3} fill="none" opacity={0.6} /></g>
      <g transform={`translate(${N[0]} ${N[1]}) rotate(${g * 0.25 - blick * 26})`}><path d="M-8 8 V-14 H9 V8Z" fill={k.hautS} stroke={T.k} strokeWidth={4} /><path d="M-19 -30 Q-20 -54 2 -55 Q20 -54 20 -36 L26 -27 L20 -24 Q20 -9 4 -9 Q-17 -9 -19 -30Z" fill={k.haut} stroke={T.k} strokeWidth={5} strokeLinejoin="round" /><path d="M-21 -26 Q-28 -60 0 -62 Q18 -63 22 -46 Q6 -44 0 -48 Q-2 -34 -8 -33 Q-10 -22 -21 -26Z" fill={k.haar} stroke={T.k} strokeWidth={4} strokeLinejoin="round" /><circle cx={12} cy={-34} r={2.7} fill={T.k} /><path d={`M7 ${-42 - blick * 2} q6 -4 11 -1`} stroke={T.k} strokeWidth={3} fill="none" strokeLinecap="round" /><path d={`M12 ${-17} q5 ${blick ? 1 : 2} 8 0`} stroke={T.k} strokeWidth={2.6} fill="none" strokeLinecap="round" /><path d="M-8 -32 q-6 -2 -5 5 q2 5 7 3" fill={k.hautS} stroke={T.k} strokeWidth={2.5} /></g>
      {arm(-s, k.jacke, hand)}
    </g>
  );
};
