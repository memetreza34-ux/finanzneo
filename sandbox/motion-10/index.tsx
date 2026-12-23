import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Delta} from './szenen/delta';
import {Dorf} from './szenen/dorf';
import {HausKauf} from './szenen/haus';
import {Hunde} from './szenen/hunde';
import {Laden} from './szenen/laden';
import {Muenzwurf} from './szenen/muenzwurf';
import {Pruefblatt} from './szenen/pruefblatt';
import {Split} from './szenen/split';
// Phase 10: stumme Kontrollproben der Werkzeuge, keine Videos. Alle Zahlen erfunden oder als Rechenbeispiel gekennzeichnet
const P: [string, React.FC, number, number, number][] = [['muenzwurf', Muenzwurf, 8.5, 1080, 1920], ['dorf', Dorf, 8.5, 1920, 1080], ['hunde', Hunde, 5, 1080, 1920], ['delta', Delta, 5.5, 1920, 1080], ['haus', HausKauf, 7, 1080, 1920], ['laden', Laden, 7, 1920, 1080], ['split', Split, 6.5, 1080, 1920], ['pruefblatt', Pruefblatt, 3.5, 1920, 1080]];
registerRoot(() => <>{P.map(([id, C, s, b, h]) => <Composition key={id} id={id} component={C} durationInFrames={Math.round(s * 30)} fps={30} width={b} height={h} />)}</>);
