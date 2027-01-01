import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {BILDER} from './bilder';
// Langvideo SAP: zwei Titelbild-Ideen und ein Schlüsselbild. Ansichtsproben, keine Filmszenen
registerRoot(() => <>{Object.entries(BILDER).map(([id, C]) => <Composition key={id} id={id} component={C} durationInFrames={1} fps={30} width={1920} height={1080} />)}</>);
