import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Stil} from '../../src/v2/form';
import {c01} from '../../src/v2/rechnen';

export const useT = () => useCurrentFrame() / 30;
/** 0→1 ab t0 in d Sekunden, weich */
export const auf = (t: number, t0: number, d = 0.6) => { const k = c01((t - t0) / d); return k * k * (3 - 2 * k); };
export const Bild: React.FC<{b: number; h: number; f: string; children: React.ReactNode}> = ({b, h, f, children}) => <svg viewBox={`0 0 ${b} ${h}`} width={b} height={h} style={{background: f}}><Stil kontur={null} licht={[-6, -6]} tiefe={0.16}>{children}</Stil></svg>;
