import React from 'react';
import {Composition, registerRoot} from 'remotion';
import '../../src/brand/fonts';
import {HalleA, HalleC} from './flowtex';
import {HalleB} from './flowtex-b';
import {Automat} from '../design-09c2/szenen/automat';
import {AutomatC} from './automat';
import {AutomatB} from './automat-b';
import {Fraport} from '../daten-13/szenen/fraport';
import {FraportC} from './fraport';
import {FraportB} from './fraport-b';
import {KreditA, KreditB, KreditC} from './kredit';
import {EGlow, EKorn, EPapier} from './effekt';
// Phase 17B: Raumprobe. Vier Motive, je A bisher, B besseres 2D, C Raum. Keine Vorlage, kein Produktionsstandard
const Q: [number, number] = [1920, 1080], H: [number, number] = [1080, 1920]; 
const L: [string, React.FC, number, [number, number]][] = [['flowtex-a', HalleA, 1, Q], ['flowtex-b', HalleB, 225, Q], ['flowtex-c', HalleC, 225, Q], ['automat-a', Automat, 1, H], ['automat-b', AutomatB, 210, H], ['automat-c', AutomatC, 210, H], ['fraport-a', Fraport, 225, Q], ['fraport-b', FraportB, 225, Q], ['fraport-c', FraportC, 225, Q], ['effekt-papier', EPapier, 225, Q], ['effekt-korn', EKorn, 210, H], ['effekt-glow', EGlow, 225, H], ['kredit-a', KreditA, 1, H], ['kredit-b', KreditB, 225, H], ['kredit-c', KreditC, 195, H]];
registerRoot(() => <>{L.map(([id, C, n, [w, h]]) => <Composition key={id} id={id} component={C} durationInFrames={n} fps={30} width={w} height={h} />)}</>);
