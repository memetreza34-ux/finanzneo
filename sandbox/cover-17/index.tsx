import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {LANG} from './lang';
import {KURZ} from './kurz';
// Phase 17: Vorschaubilder im Vergleich. Ansichtsproben, keine Vorlage zum Kopieren
registerRoot(() => <>{Object.entries({...LANG, ...KURZ}).map(([id, C]) => <Composition key={id} id={id} component={C} durationInFrames={1} fps={30} width={id[0] === 'l' ? 1920 : 1080} height={id[0] === 'l' ? 1080 : 1920} />)}</>);
