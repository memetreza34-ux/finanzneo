import type React from 'react';
import {useCurrentFrame} from 'remotion';
export const useT = () => useCurrentFrame() / 30;
export const HOCH: [number, number] = [540, 640], QUER: [number, number] = [960, 410];
/** fest = Vergleichsfassung A: gleiche Szene, gleiche Zahlen, aber die Kamera steht in der Totalen */
export type Probe = React.FC<{fest?: boolean}>;
