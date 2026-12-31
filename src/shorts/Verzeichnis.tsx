import React from 'react';
import {Composition, Still} from 'remotion';
import {ShortsMotivkatalog} from './Katalog';
import {ShortsWelten, WELT_KATALOG} from './WeltKatalog';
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
import {Short as Inflation, Cover as InflationCover, FRAMES as InflationFrames} from '../../reels/2026-12-21_bis_2026-12-27/reel-01_inflation/Short';
import {Short as Dispozins, Cover as DispozinsCover, FRAMES as DispozinsFrames} from '../../reels/2026-12-21_bis_2026-12-27/reel-02_dispozins/Short';
import {Short as BargeldObergrenze, Cover as BargeldObergrenzeCover, FRAMES as BargeldObergrenzeFrames} from '../../reels/2026-12-21_bis_2026-12-27/reel-03_bargeld-obergrenze/Short';
import {Short as Zinseszins, Cover as ZinseszinsCover, FRAMES as ZinseszinsFrames} from '../../reels/2026-12-21_bis_2026-12-27/reel-04_zinseszins/Short';
import {Short as Gutschein3Jahre, Cover as Gutschein3JahreCover, FRAMES as Gutschein3JahreFrames} from '../../reels/2026-12-21_bis_2026-12-27/reel-05_gutschein-3-jahre/Short';
import {Short as WiderrufOnline, Cover as WiderrufOnlineCover, FRAMES as WiderrufOnlineFrames} from '../../reels/2026-12-21_bis_2026-12-27/reel-06_widerruf-online/Short';
import {Short as HomeofficePauschale, Cover as HomeofficePauschaleCover, FRAMES as HomeofficePauschaleFrames} from '../../reels/2026-12-21_bis_2026-12-27/reel-07_homeoffice-pauschale/Short';
import {Short as Erbe, Cover as ErbeCover, FRAMES as ErbeFrames} from '../../reels/2026-12-28_bis_2027-01-03/reel-01_erbe/Short';
import {Short as Flughafen, Cover as FlughafenCover, FRAMES as FlughafenFrames} from '../../reels/2026-12-28_bis_2027-01-03/reel-02_flughafen/Short';
import {Short as VwAktie2008, Cover as VwAktie2008Cover, FRAMES as VwAktie2008Frames} from '../../reels/2027-01-04_bis_2027-01-10/reel-01_vw-aktie-2008/Short';
import {Short as Gehaltserhoehung, Cover as GehaltserhoehungCover, FRAMES as GehaltserhoehungFrames} from '../../reels/2027-01-04_bis_2027-01-10/reel-02_gehaltserhoehung/Short';
import {Short as LottoTeilen, Cover as LottoTeilenCover, FRAMES as LottoTeilenFrames} from '../../reels/2027-01-04_bis_2027-01-10/reel-03_lotto-teilen/Short';
import {Short as Pfandhaus, Cover as PfandhausCover, FRAMES as PfandhausFrames} from '../../reels/2027-01-04_bis_2027-01-10/reel-04_pfandhaus/Short';
import {Short as GoogleApple, Cover as GoogleAppleCover, FRAMES as GoogleAppleFrames} from '../../reels/2027-01-04_bis_2027-01-10/reel-05_google-apple/Short';
import {Short as GeldVerbrannt, Cover as GeldVerbranntCover, FRAMES as GeldVerbranntFrames} from '../../reels/2027-01-04_bis_2027-01-10/reel-06_geld-verbrannt/Short';
import {Short as Rentenbeitrag, Cover as RentenbeitragCover, FRAMES as RentenbeitragFrames} from '../../reels/2027-01-04_bis_2027-01-10/reel-07_rentenbeitrag/Short';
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
  {id: 'Short-inflation', video: Inflation, cover: InflationCover, frames: InflationFrames},
  {id: 'Short-dispozins', video: Dispozins, cover: DispozinsCover, frames: DispozinsFrames},
  {id: 'Short-bargeld-obergrenze', video: BargeldObergrenze, cover: BargeldObergrenzeCover, frames: BargeldObergrenzeFrames},
  {id: 'Short-zinseszins', video: Zinseszins, cover: ZinseszinsCover, frames: ZinseszinsFrames},
  {id: 'Short-gutschein-3-jahre', video: Gutschein3Jahre, cover: Gutschein3JahreCover, frames: Gutschein3JahreFrames},
  {id: 'Short-widerruf-online', video: WiderrufOnline, cover: WiderrufOnlineCover, frames: WiderrufOnlineFrames},
  {id: 'Short-homeoffice-pauschale', video: HomeofficePauschale, cover: HomeofficePauschaleCover, frames: HomeofficePauschaleFrames},
  {id: 'Short-erbe', video: Erbe, cover: ErbeCover, frames: ErbeFrames},
  {id: 'Short-flughafen', video: Flughafen, cover: FlughafenCover, frames: FlughafenFrames},
  {id: 'Short-vw-aktie-2008', video: VwAktie2008, cover: VwAktie2008Cover, frames: VwAktie2008Frames},
  {id: 'Short-gehaltserhoehung', video: Gehaltserhoehung, cover: GehaltserhoehungCover, frames: GehaltserhoehungFrames},
  {id: 'Short-lotto-teilen', video: LottoTeilen, cover: LottoTeilenCover, frames: LottoTeilenFrames},
  {id: 'Short-pfandhaus', video: Pfandhaus, cover: PfandhausCover, frames: PfandhausFrames},
  {id: 'Short-google-apple', video: GoogleApple, cover: GoogleAppleCover, frames: GoogleAppleFrames},
  {id: 'Short-geld-verbrannt', video: GeldVerbrannt, cover: GeldVerbranntCover, frames: GeldVerbranntFrames},
  {id: 'Short-rentenbeitrag', video: Rentenbeitrag, cover: RentenbeitragCover, frames: RentenbeitragFrames},
  // </liste>
];
export const ShortsCompositions: React.FC = () => (
  <>
    <Still id="ShortsMotivkatalog" component={ShortsMotivkatalog} width={1960} height={8000} />
    <Still id="ShortsWelten" component={ShortsWelten} width={WELT_KATALOG.breite} height={WELT_KATALOG.hoehe} />
    {SHORTS.map((x) => (
      <React.Fragment key={x.id}>
        <Composition id={x.id} component={x.video} durationInFrames={x.frames} fps={30} width={1080} height={1920} />
        <Still id={`${x.id}-Cover`} component={x.cover} width={1080} height={1920} />
      </React.Fragment>
    ))}
  </>
);
