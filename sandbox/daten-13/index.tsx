import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Bilanz} from './szenen/bilanz';
import {Fraport} from './szenen/fraport';
import {Gesetz} from './szenen/gesetz';
import {Kino} from './szenen/kino';
import {Kurs} from './szenen/kurs';
import {Preise} from './szenen/preise';
import {Pruefblatt} from './szenen/pruefblatt';
// Phase 13: stumme Kontrollproben für Daten und Dokumente, keine Videos und kein Produktionsstandard
const P: [string, React.FC, number, number, number][] = [['kurs', Kurs, 7, 1080, 1920], ['gesetz', Gesetz, 8, 1920, 1080], ['fraport', Fraport, 7.5, 1920, 1080], ['kino', Kino, 7, 1080, 1920], ['preise', Preise, 7, 1080, 1920], ['bilanz', Bilanz, 7, 1920, 1080], ['pruefblatt', Pruefblatt, 3, 1920, 1080]];
registerRoot(() => <>{P.map(([id, C, s, b, h]) => <Composition key={id} id={id} component={C} durationInFrames={Math.round(s * 30)} fps={30} width={b} height={h} />)}</>);
