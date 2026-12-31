import React from 'react';
import {Form, rund, Text, useStil} from '../../src/v2/form';
import {ton} from '../../src/v2/rechnen';

// Eigenes Zeichengeld der Woche: erfundene Gestaltung, keine Nachbildung echter Banknoten
const FARBEN: Record<string, string> = {'5': '#B9C2BE', '10': '#E88C7A', '20': '#6FA3D8', '50': '#F0A552', '100': '#5FC48B', '200': '#EBCB55'};
/** Schein, Nullpunkt Mitte, b breit, 0,54 b hoch */
export const Schein: React.FC<{w?: string; b?: number; f?: string; zeichen?: string}> = ({w = '50', b = 300, f, zeichen = '€'}) => { const g = f ?? FARBEN[w] ?? '#5FC48B', h = b * 0.54, d = ton(g, -0.42), st = useStil(); return <g>
  <Form d={rund(-b / 2, -h / 2, b, h, b * 0.035)} f={g} licht={[0, -h * 0.05]}><path d={`M${-b / 2} ${-h * 0.36}H${b / 2}M${-b / 2} ${h * 0.36}H${b / 2}`} stroke={ton(g, -0.18)} strokeWidth={h * 0.05} strokeDasharray={`${b * 0.02} ${b * 0.02}`} /><circle cx={b * 0.27} r={h * 0.3} fill={ton(g, 0.45)} /><path d={`M${b * 0.27 - h * 0.17} ${h * 0.14}v${-h * 0.2}a${h * 0.17} ${h * 0.17} 0 0 1 ${h * 0.34} 0v${h * 0.2}`} fill="none" stroke={d} strokeWidth={h * 0.045} opacity={0.75} /></Form>
  <rect x={-b * 0.465} y={-h * 0.43} width={b * 0.93} height={h * 0.86} rx={b * 0.02} fill="none" stroke={d} strokeWidth={Math.max(1.5, st.w * 0.4)} opacity={0.6} />
  <Text x={-b * 0.14} y={h * 0.17} g={h * (w.length > 2 ? 0.44 : 0.52)} f={d}>{w}</Text><Text x={b * 0.4} y={-h * 0.24} g={h * 0.15} f={d}>{zeichen}</Text></g>; };
export const Muenze: React.FC<{r?: number; w?: string; f?: string; dreh?: number}> = ({r = 40, w = '€', f = '#FFC25A', dreh = 1}) => { const x = Math.max(0.08, Math.abs(dreh)); return <g transform={`scale(${x} 1)`}><Form d={`M${-r} 0A${r} ${r} 0 1 1 ${r} 0A${r} ${r} 0 1 1 ${-r} 0Z`} f={f} licht={[-r * 0.14, -r * 0.14]} /><circle r={r * 0.72} fill="none" stroke={ton(f, -0.3)} strokeWidth={r * 0.09} /><Text x={0} y={r * 0.36} g={r * (w.length > 1 ? 0.8 : 1.05)} f={ton(f, -0.5)}>{w}</Text></g>; };
