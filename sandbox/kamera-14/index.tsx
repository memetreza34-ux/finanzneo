import React from 'react';
import {Composition, registerRoot} from 'remotion';
import type {Probe} from './kern';
import {CumEx} from './szenen/cumex';
import {Einlage} from './szenen/einlage';
import {Kredit} from './szenen/kredit';
import {Recht} from './szenen/recht';
import {Stadt} from './szenen/stadt';
import {Strom} from './szenen/strom';
// Phase 14: stumme Kontrollproben für Kamera und Schnitt, keine Videos und kein Produktionsstandard. name-a = Vergleich mit stehender Kamera
const P: [string, Probe, number, boolean][] = [['stadt', Stadt, 8, false], ['einlage', Einlage, 8, false], ['kredit', Kredit, 9, false], ['recht', Recht, 11, true], ['cumex', CumEx, 9, true], ['strom', Strom, 8, true]];
registerRoot(() => <>{P.flatMap(([id, C, s, q]) => [false, true].map((fest) => <Composition key={id + fest} id={id + (fest ? '-a' : '')} component={C} defaultProps={{fest}} durationInFrames={Math.round(s * 30)} fps={30} width={q ? 1920 : 1080} height={q ? 1080 : 1920} />))}</>);
