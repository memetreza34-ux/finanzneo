import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Automat} from './szenen/automat';
import {Koerperblatt} from './szenen/koerper';
import {Raten} from './szenen/raten';
import {Schluessel} from './szenen/schluessel';
// Phase 11: stumme Bewegungsproben in der V2-Welt aus Phase 09C2, keine Videos. Beträge erfunden oder als Beispiel gekennzeichnet
const P: [string, React.FC, number, number, number][] = [['schluessel', Schluessel, 6, 1080, 1920], ['automat', Automat, 5, 1080, 1920], ['raten', Raten, 8, 1920, 1080], ['koerper', Koerperblatt, 4, 1920, 1080]];
registerRoot(() => <>{P.map(([id, C, s, b, h]) => <Composition key={id} id={id} component={C} durationInFrames={Math.round(s * 30)} fps={30} width={b} height={h} />)}</>);
