import React from 'react';
import {Composition, Still} from 'remotion';
import {YouTubeVideo} from '../youtube-projekt/YouTubeVideo';
import {YOUTUBE_PROJEKTE} from '../youtube-projekt/projekte.generated';
import {GirokontoBrief, GIRO_FRAMES} from '../../youtube/2026-11-25_girokonto-brief/Video';
import {GirokontoCover} from '../../youtube/2026-11-25_girokonto-brief/Cover';
import {MusterSchlicht, MUSTER_SCHLICHT_FRAMES} from '../../youtube/2026-11-26_muster-schlicht/MusterSchlicht';
import {GirokontoSchlicht, GIRO_SCHLICHT_FRAMES} from '../../youtube/2026-11-26_girokonto-schlicht/Video';
import {GirokontoSchlichtCover} from '../../youtube/2026-11-26_girokonto-schlicht/Cover';
import {MusterLang, MUSTER_LANG_FRAMES} from '../../youtube/2026-11-25_muster-langvideo/MusterLang';
import {SAP_FRAMES, SapFilm} from '../../youtube/2027-01-01_sap-37-milliarden/Video';

// YouTube-Longform-Projekte aus `npm run youtube:zusammenbau`. 1920 × 1080, 30 fps.
// Props bleiben JSON-fähig (nur die Projekt-ID); Zeitplan und Animationen kommen aus der Registry.
const YouTubeProjektVideo: React.FC<{projektId: string}> = ({projektId}) => {
  const projekt = YOUTUBE_PROJEKTE.find((p) => p.id === projektId);
  if (!projekt) throw new Error(`YouTube-Projekt ${projektId} ist nicht registriert — npm run youtube:zusammenbau ausführen.`);
  return <YouTubeVideo zeitplan={projekt.zeitplan} animationen={projekt.animationen} />;
};

export const YouTubeCompositions: React.FC = () => (
  <>
    <Composition id="GirokontoBrief" component={GirokontoBrief} durationInFrames={GIRO_FRAMES} fps={30} width={1920} height={1080} />
    <Still id="GirokontoBrief-Cover" component={GirokontoCover} width={1920} height={1080} />
    <Composition id="MusterSchlicht" component={MusterSchlicht} durationInFrames={MUSTER_SCHLICHT_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="GirokontoSchlicht" component={GirokontoSchlicht} durationInFrames={GIRO_SCHLICHT_FRAMES} fps={30} width={1920} height={1080} />
    <Still id="GirokontoSchlicht-Cover" component={GirokontoSchlichtCover} width={1920} height={1080} />
    <Composition id="MusterLangHell" component={MusterLang} durationInFrames={MUSTER_LANG_FRAMES} fps={30} width={1920} height={1080} defaultProps={{thema: 'hell' as const}} />
    <Composition id="MusterLangDunkel" component={MusterLang} durationInFrames={MUSTER_LANG_FRAMES} fps={30} width={1920} height={1080} defaultProps={{thema: 'dunkel' as const}} />
    <Composition id="Sap37Milliarden" component={SapFilm} durationInFrames={SAP_FRAMES} fps={30} width={1920} height={1080} />
    {YOUTUBE_PROJEKTE.map((projekt) => (
      <Composition
        key={projekt.id}
        id={projekt.id}
        component={YouTubeProjektVideo}
        durationInFrames={projekt.zeitplan.durationFrames}
        fps={projekt.zeitplan.fps}
        width={1920}
        height={1080}
        defaultProps={{projektId: projekt.id}}
      />
    ))}
  </>
);
