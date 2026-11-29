import React from 'react';
import {Composition, Still} from 'remotion';
import {ShortsMotivkatalog} from './Katalog';
// Wird von `node scripts/kanal/short.mjs bau` ergänzt. Nicht von Hand umsortieren.
// <importe>
import {Short as UmtauschLaden, Cover as UmtauschLadenCover, FRAMES as UmtauschLadenFrames} from '../../reels/2026-11-23_bis_2026-11-29/reel-05_umtausch-laden/Short';
// </importe>

type Eintrag = {id: string; video: React.FC; cover: React.FC; frames: number};
export const SHORTS: Eintrag[] = [
  // <liste>
  {id: 'Short-umtausch-laden', video: UmtauschLaden, cover: UmtauschLadenCover, frames: UmtauschLadenFrames},
  // </liste>
];
export const ShortsCompositions: React.FC = () => (
  <>
    <Still id="ShortsMotivkatalog" component={ShortsMotivkatalog} width={1960} height={3050} />
    {SHORTS.map((x) => (
      <React.Fragment key={x.id}>
        <Composition id={x.id} component={x.video} durationInFrames={x.frames} fps={30} width={1080} height={1920} />
        <Still id={`${x.id}-Cover`} component={x.cover} width={1080} height={1920} />
      </React.Fragment>
    ))}
  </>
);
