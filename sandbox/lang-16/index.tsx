import React from 'react';
import {Composition, registerRoot} from 'remotion';
import * as A from './boerse';
import * as B from './flowtex';
// Phase 16: Storyboard-Standbilder für zwei Langvideo-Konzepte. Keine Videos, keine Vorlage
const alle = {...A.BILDER, ...B.BILDER};
registerRoot(() => <>{Object.entries(alle).map(([id, C]) => <Composition key={id} id={id} component={C} durationInFrames={1} fps={30} width={1920} height={1080} />)}</>);
