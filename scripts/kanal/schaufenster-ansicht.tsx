import React, {useEffect, useRef, useState} from 'react';
import {AbsoluteFill, Composition, continueRender, delayRender, registerRoot} from 'remotion';
// Zeigt nur die Seite, die schaufenster.mjs baut. Eigener Einstieg, nicht Teil der Videos
const Ansicht: React.FC<{html: string}> = ({html}) => {
  const ref = useRef<HTMLDivElement>(null), [warten] = useState(() => delayRender('Bilder laden'));
  useEffect(() => { void Promise.all([...(ref.current?.querySelectorAll('img') ?? [])].map((b) => b.decode())).then(() => continueRender(warten)); }, [warten]);
  return <AbsoluteFill style={{background: 'white'}}><div ref={ref} dangerouslySetInnerHTML={{__html: html}} /></AbsoluteFill>;
};
registerRoot(() => <Composition id="schaufenster" component={Ansicht} durationInFrames={1} fps={30} width={1500} height={1500} defaultProps={{html: ''}} calculateMetadata={({props}) => ({height: Number(/data-h="(\d+)"/.exec(props.html)?.[1] ?? 1500)})} />);
