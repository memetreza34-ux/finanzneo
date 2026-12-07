import React from 'react';
import {Composition, Still} from 'remotion';
import {ShortsMotivkatalog} from './Katalog';
// Wird von `node scripts/kanal/short.mjs bau` ergänzt. Nicht von Hand umsortieren.
// <importe>
import {Short as UmtauschLaden, Cover as UmtauschLadenCover, FRAMES as UmtauschLadenFrames} from '../../reels/2026-11-23_bis_2026-11-29/reel-05_umtausch-laden/Short';
import {Short as UeberweisungEchtzeit, Cover as UeberweisungEchtzeitCover, FRAMES as UeberweisungEchtzeitFrames} from '../../reels/2026-11-23_bis_2026-11-29/reel-06_ueberweisung-echtzeit/Short';
import {Short as Streichpreis30Tage, Cover as Streichpreis30TageCover, FRAMES as Streichpreis30TageFrames} from '../../reels/2026-11-23_bis_2026-11-29/reel-07_streichpreis-30-tage/Short';
import {Short as Pfand258, Cover as Pfand258Cover, FRAMES as Pfand258Frames} from '../../reels/2026-11-23_bis_2026-11-29/reel-08_pfand-25-8/Short';
import {Short as GeldAbheben, Cover as GeldAbhebenCover, FRAMES as GeldAbhebenFrames} from '../../reels/2026-11-23_bis_2026-11-29/reel-09_geld-abheben/Short';
import {Short as FitnessstudioKuendigen, Cover as FitnessstudioKuendigenCover, FRAMES as FitnessstudioKuendigenFrames} from '../../reels/2026-12-07_bis_2026-12-13/reel-03_fitnessstudio-kuendigen/Short';
import {Short as PaketWeg, Cover as PaketWegCover, FRAMES as PaketWegFrames} from '../../reels/2026-12-07_bis_2026-12-13/reel-02_paket-weg/Short';
import {Short as Steuer2022, Cover as Steuer2022Cover, FRAMES as Steuer2022Frames} from '../../reels/2026-12-07_bis_2026-12-13/reel-01_steuer-2022/Short';
import {Short as EtfNvidia, Cover as EtfNvidiaCover, FRAMES as EtfNvidiaFrames} from '../../reels/2026-12-07_bis_2026-12-13/reel-04_etf-nvidia/Short';
// </importe>

type Eintrag = {id: string; video: React.FC; cover: React.FC; frames: number};
export const SHORTS: Eintrag[] = [
  // <liste>
  {id: 'Short-umtausch-laden', video: UmtauschLaden, cover: UmtauschLadenCover, frames: UmtauschLadenFrames},
  {id: 'Short-ueberweisung-echtzeit', video: UeberweisungEchtzeit, cover: UeberweisungEchtzeitCover, frames: UeberweisungEchtzeitFrames},
  {id: 'Short-streichpreis-30-tage', video: Streichpreis30Tage, cover: Streichpreis30TageCover, frames: Streichpreis30TageFrames},
  {id: 'Short-pfand-25-8', video: Pfand258, cover: Pfand258Cover, frames: Pfand258Frames},
  {id: 'Short-geld-abheben', video: GeldAbheben, cover: GeldAbhebenCover, frames: GeldAbhebenFrames},
  {id: 'Short-fitnessstudio-kuendigen', video: FitnessstudioKuendigen, cover: FitnessstudioKuendigenCover, frames: FitnessstudioKuendigenFrames},
  {id: 'Short-paket-weg', video: PaketWeg, cover: PaketWegCover, frames: PaketWegFrames},
  {id: 'Short-steuer-2022', video: Steuer2022, cover: Steuer2022Cover, frames: Steuer2022Frames},
  {id: 'Short-etf-nvidia', video: EtfNvidia, cover: EtfNvidiaCover, frames: EtfNvidiaFrames},
  // </liste>
];
export const ShortsCompositions: React.FC = () => (
  <>
    <Still id="ShortsMotivkatalog" component={ShortsMotivkatalog} width={1960} height={5500} />
    {SHORTS.map((x) => (
      <React.Fragment key={x.id}>
        <Composition id={x.id} component={x.video} durationInFrames={x.frames} fps={30} width={1080} height={1920} />
        <Still id={`${x.id}-Cover`} component={x.cover} width={1080} height={1920} />
      </React.Fragment>
    ))}
  </>
);
