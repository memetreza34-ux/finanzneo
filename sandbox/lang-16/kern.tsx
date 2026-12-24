import React from 'react';
import {Text} from '../../src/v2/form';
/** Kleine Fußzeile: Quelle und Zeichen. Kein Satz, der die Stimme wiederholt */
export const Zeile: React.FC<{q: string; f?: string}> = ({q, f = 'white'}) => <g><Text x={60} y={1042} g={23} a="start" dick={600} eng={0} f={f} o={0.75}>{q}</Text><text x={1860} y={1042} textAnchor="end" fontFamily="Inter" fontWeight={800} fontSize={32} fill={f}>finanz<tspan fill={f === 'white' ? '#2CF08F' : '#0E8F5A'}>neo</tspan></text></g>;
