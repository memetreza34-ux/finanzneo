import React from 'react';
import {Composition} from 'remotion';
import {MockTest} from '../MockTest';
import {MockMindmap} from '../MockMindmap';
import {PassivTest} from '../PassivTest';
import {PremiumTest} from '../PremiumTest';
import {Signature} from '../Signature';
import {V1Clean, V2Glass, V3Editorial, V4Neon, V5Gradient, V6Duotone} from '../Variants';
import {RealDataDemo, REAL_DATA_FRAMES} from '../RealDataDemo';
import {LottieTest} from '../LottieTest';
import {FinanceMotionLab, FINANCE_MOTION_LAB_FRAMES} from '../reels-test/FinanceMotionLab';
import {
  FinanceMotionLabComplex,
  FINANCE_MOTION_LAB_COMPLEX_FRAMES,
} from '../reels-test/FinanceMotionLabComplex';
import {
  FinanceMotionLabAdvanced,
  FINANCE_MOTION_LAB_ADVANCED_FRAMES,
} from '../reels-test/FinanceMotionLabAdvanced';
import {
  FinanceMotionLibraryLabV1,
  FINANCE_MOTION_LAB_FRAMES as FINANCE_MOTION_LIBRARY_LAB_V1_FRAMES,
} from '../reels-test/FinanceMotionLibraryLabV1';
import {
  EditorialMotionExample,
  EDITORIAL_MOTION_EXAMPLE_FRAMES,
} from '../reels-test/EditorialMotionExample';
import {
  SalaryCurveV2,
  BudgetDonutV2,
  CompoundCurveV2,
  DiversificationNetworkV2,
  LoanPaydownV2,
  TaxBracketsV2,
} from '../finance-motion/editorial-v2';
import {
  MortgageResetV3,
  MORTGAGE_RESET_V3_FRAMES,
  InvestmentCrossroadsV3,
  INVESTMENT_CROSSROADS_V3_FRAMES,
  RecurringCostsV3,
  RECURRING_COSTS_V3_FRAMES,
} from '../finance-motion/v3/examples';
import {
  EDITORIAL_EXAMPLE_FRAMES,
  EditorialMotion01Transfer,
  EditorialMotion02BudgetSplit,
  EditorialMotion03SalaryGrowth,
  EditorialMotion04FeeDrag,
  EditorialMotion05PortfolioSplit,
  EditorialMotion06Rebalancing,
  EditorialMotion07Diversification,
  EditorialMotion08LoanPaydown,
  EditorialMotion09DepositProtection,
  EditorialMotion10ScenarioCompare,
  EditorialMotion11Timeline,
  EditorialMotion12CompoundGrowth,
  EditorialMotion13MountainGoal,
  EditorialMotion14LateFee,
} from '../reels-test/EditorialMotionExamplesV1';
import {
  FinanceHeaderCaptionMotion,
  FINANCE_HEADER_CAPTION_MOTION_FRAMES,
} from '../reels-test/FinanceHeaderCaptionMotion';
import {
  YOUTUBE_MOTION_EXAMPLE_FRAMES,
  YouTubeMotionInflation,
  YouTubeMotionETFNetwork,
  YouTubeMotionSubscriptions,
} from '../youtube-motion/examples/YouTubeMotionExamplesV1';
import {
  OpenMotionShowcase,
  OPEN_MOTION_SHOWCASE_FRAMES,
} from '../youtube-motion/showcase/OpenMotionShowcase';
import {
  LightMotionShowcaseV2,
  LIGHT_MOTION_SHOWCASE_FRAMES,
} from '../youtube-motion/showcase-v2/LightMotionShowcaseV2';
import {
  FinanceImageSceneTest,
  FINANCE_IMAGE_SCENE_TEST_FRAMES,
} from '../reels-test/FinanceImageSceneTest';
import {Scene01Hook, SCENE01_FRAMES} from '../zins/Scene01Hook';
import {Scene02Zinseszins, SCENE02_FRAMES} from '../zins/Scene02Zinseszins';
import {Scene03SparbuchVs, SCENE03_FRAMES} from '../zins/Scene03SparbuchVs';
import {Scene04MachtDerZeit, SCENE04_FRAMES} from '../zins/Scene04MachtDerZeit';
import {Scene05EchtesBeispiel, SCENE05_FRAMES} from '../zins/Scene05EchtesBeispiel';
import {Scene06Killer, SCENE06_FRAMES} from '../zins/Scene06Killer';
import {Scene07GroessterFehler, SCENE07_FRAMES} from '../zins/Scene07GroessterFehler';
import {Scene08WieVielReicht, SCENE08_FRAMES} from '../zins/Scene08WieVielReicht';
import {Scene09RisikoEhrlich, SCENE09_FRAMES} from '../zins/Scene09RisikoEhrlich';
import {Scene10ErsterSchritt, SCENE10_FRAMES} from '../zins/Scene10ErsterSchritt';
import {Scene11PayoffCTA, SCENE11_FRAMES} from '../zins/Scene11PayoffCTA';
import {
  ReelTemplateDemo,
  REEL_TEMPLATE_DEMO_FRAMES,
} from '../production/reel-template';
import {EinlagensicherungReel} from '../reels/einlagensicherung-100000/EinlagensicherungReel';
import {TOTAL_FRAMES as EINLAGENSICHERUNG_LEGACY_FRAMES} from '../reels/einlagensicherung-100000/timeline';
import {
  MOTION_V3_SCENES,
  MOTION_V3_SCENE_FRAMES,
  YouTubeLightMotionV3,
  YOUTUBE_LIGHT_MOTION_V3_FRAMES,
} from '../youtube-motion/light-v3/LightMotionV3';
import {FORMAT} from '../brand/tokens';
import {DatenBaukastenDemo, DATEN_DEMO_FRAMES} from '../reels-test/DatenBaukastenDemo';
import {SubscriptionYearTest} from '../youtube-motion/tests/SubscriptionYearTest';


// FinanzNeo-Arsenal: Katalog der Remotion-Bausteine (Werkzeugkasten für Shorts)
import {ArsenalKatalog, ARSENAL_KATALOG_FRAMES} from '../brand/arsenal/ArsenalKatalog';
// Short Nvidia-Rücktritt (15.11.2026), Bild-Stil
import {NvidiaBild, NVIDIA_BILD_FRAMES} from '../../reels/2026-11-16_bis_2026-11-22/reel-01_nvidia-ruecktritt/NvidiaBild';
import {MindestlohnBild, MINDESTLOHN_BILD_FRAMES} from '../../reels/2026-11-16_bis_2026-11-22/reel-02_mindestlohn-2027/MindestlohnBild';
import {MindestlohnLeinwand, MINDESTLOHN_LEINWAND_FRAMES} from '../../reels/2026-11-16_bis_2026-11-22/reel-02_mindestlohn-2027/MindestlohnLeinwand';
import {NewsStudioOhneFigur, NewsStudioMitFigur, NEWS_MUSTER_FRAMES} from '../../reels/2026-11-16_bis_2026-11-22/reel-02_mindestlohn-2027/NewsStudioMuster';
import {MusterMix, MUSTER_MIX_FRAMES} from '../../reels/2026-11-23_bis_2026-11-29/_alt-muster-und-tests/muster-mix/MusterMix';
import {MusterMix2D, MUSTER_MIX2D_FRAMES} from '../../reels/2026-11-23_bis_2026-11-29/_alt-muster-und-tests/muster-mix-2d/MusterMix2D';
import {MusterSchlichtShort, MUSTER_SCHLICHT_SHORT_FRAMES} from '../../reels/2026-11-23_bis_2026-11-29/_alt-muster-und-tests/muster-schlicht-short/MusterSchlichtShort';
import {CoverGirokonto, ShortGirokonto, SHORT_GIROKONTO_FRAMES} from '../../reels/2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/ShortGirokonto';
import {ShortsCompositions} from '../shorts/Verzeichnis';
import {CoverTanken, ShortTanken, SHORT_TANKEN_FRAMES} from '../../reels/2026-11-23_bis_2026-11-29/reel-04_tanken-12-uhr/ShortTanken';
import {MusterEcht, MUSTER_ECHT_FRAMES} from '../../reels/2026-11-23_bis_2026-11-29/_alt-muster-und-tests/muster-echt/MusterEcht';
import {ShortEchtzeit, CoverEchtzeit, ECHTZEIT_FRAMES} from '../../reels/2026-11-23_bis_2026-11-29/reel-02_echtzeitueberweisung/ShortEchtzeit';
import {MusterHoodStil, MUSTER_HOOD_FRAMES} from '../../reels/2026-11-23_bis_2026-11-29/_alt-muster-und-tests/muster-hood-stil/MusterHoodStil';
import {KinoPopcorn, KinoCover, KINO_FRAMES} from '../../reels/2026-11-23_bis_2026-11-29/_alt-muster-und-tests/reel-01_kino-popcorn/KinoPopcorn';
import {LehreStilMuster, LEHRE_MUSTER_FRAMES} from '../../reels/2026-11-16_bis_2026-11-22/reel-02_mindestlohn-2027/LehreStilMuster';
const FPS = FORMAT.fps;
const VERTICAL = FORMAT.vertical;
const WIDE = FORMAT.landscape;

export const ExperimentCompositions: React.FC = () => (
  <>
    <Composition
      id="ReelsTestFinanceMotionLab"
      component={FinanceMotionLab}
      durationInFrames={FINANCE_MOTION_LAB_FRAMES}
      fps={FPS}
      {...VERTICAL}
    />

    <Composition
      id="ReelsTestFinanceMotionLabComplex"
      component={FinanceMotionLabComplex}
      durationInFrames={FINANCE_MOTION_LAB_COMPLEX_FRAMES}
      fps={FPS}
      {...VERTICAL}
    />

    <Composition
      id="ReelsTestFinanceMotionLabAdvanced"
      component={FinanceMotionLabAdvanced}
      durationInFrames={FINANCE_MOTION_LAB_ADVANCED_FRAMES}
      fps={FPS}
      {...VERTICAL}
    />

    <Composition
      id="ReelsTestFinanceMotionLibraryV1"
      component={FinanceMotionLibraryLabV1}
      durationInFrames={FINANCE_MOTION_LIBRARY_LAB_V1_FRAMES}
      fps={FPS}
      {...VERTICAL}
    />

    <Composition
      id="EditorialMotionSalaryJump"
      component={EditorialMotionExample}
      durationInFrames={EDITORIAL_MOTION_EXAMPLE_FRAMES}
      fps={FPS}
      {...VERTICAL}
    />

    <Composition id="EditorialMotion01Transfer" component={EditorialMotion01Transfer} durationInFrames={EDITORIAL_EXAMPLE_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialMotion02BudgetSplit" component={EditorialMotion02BudgetSplit} durationInFrames={EDITORIAL_EXAMPLE_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialMotion03SalaryGrowth" component={EditorialMotion03SalaryGrowth} durationInFrames={EDITORIAL_EXAMPLE_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialMotion04FeeDrag" component={EditorialMotion04FeeDrag} durationInFrames={EDITORIAL_EXAMPLE_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialMotion05PortfolioSplit" component={EditorialMotion05PortfolioSplit} durationInFrames={EDITORIAL_EXAMPLE_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialMotion06Rebalancing" component={EditorialMotion06Rebalancing} durationInFrames={EDITORIAL_EXAMPLE_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialMotion07Diversification" component={EditorialMotion07Diversification} durationInFrames={EDITORIAL_EXAMPLE_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialMotion08LoanPaydown" component={EditorialMotion08LoanPaydown} durationInFrames={EDITORIAL_EXAMPLE_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialMotion09DepositProtection" component={EditorialMotion09DepositProtection} durationInFrames={EDITORIAL_EXAMPLE_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialMotion10ScenarioCompare" component={EditorialMotion10ScenarioCompare} durationInFrames={EDITORIAL_EXAMPLE_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialMotion11Timeline" component={EditorialMotion11Timeline} durationInFrames={EDITORIAL_EXAMPLE_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialMotion12CompoundGrowth" component={EditorialMotion12CompoundGrowth} durationInFrames={EDITORIAL_EXAMPLE_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialMotion13MountainGoal" component={EditorialMotion13MountainGoal} durationInFrames={EDITORIAL_EXAMPLE_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialMotion14LateFee" component={EditorialMotion14LateFee} durationInFrames={EDITORIAL_EXAMPLE_FRAMES} fps={FPS} {...VERTICAL} />

    <Composition id="EditorialV2SalaryCurve" component={SalaryCurveV2} durationInFrames={180} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialV2BudgetDonut" component={BudgetDonutV2} durationInFrames={180} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialV2CompoundCurve" component={CompoundCurveV2} durationInFrames={180} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialV2Diversification" component={DiversificationNetworkV2} durationInFrames={180} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialV2LoanPaydown" component={LoanPaydownV2} durationInFrames={180} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialV2TaxBrackets" component={TaxBracketsV2} durationInFrames={180} fps={FPS} {...VERTICAL} />

    <Composition id="EditorialV3MortgageReset" component={MortgageResetV3} durationInFrames={MORTGAGE_RESET_V3_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialV3InvestmentCrossroads" component={InvestmentCrossroadsV3} durationInFrames={INVESTMENT_CROSSROADS_V3_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="EditorialV3RecurringCosts" component={RecurringCostsV3} durationInFrames={RECURRING_COSTS_V3_FRAMES} fps={FPS} {...VERTICAL} />

    <Composition id="YouTubeMotionInflation" component={YouTubeMotionInflation} durationInFrames={YOUTUBE_MOTION_EXAMPLE_FRAMES} fps={FPS} {...WIDE} />
    <Composition id="YouTubeMotionETFNetwork" component={YouTubeMotionETFNetwork} durationInFrames={YOUTUBE_MOTION_EXAMPLE_FRAMES} fps={FPS} {...WIDE} />
    <Composition id="YouTubeMotionSubscriptions" component={YouTubeMotionSubscriptions} durationInFrames={YOUTUBE_MOTION_EXAMPLE_FRAMES} fps={FPS} {...WIDE} />
    <Composition id="YouTubeOpenMotionShowcase" component={OpenMotionShowcase} durationInFrames={OPEN_MOTION_SHOWCASE_FRAMES} fps={FPS} {...WIDE} />
    <Composition id="YouTubeLightMotionShowcaseV2" component={LightMotionShowcaseV2} durationInFrames={LIGHT_MOTION_SHOWCASE_FRAMES} fps={FPS} {...WIDE} />
    <Composition id="YouTubeLightMotionV3" component={YouTubeLightMotionV3} durationInFrames={YOUTUBE_LIGHT_MOTION_V3_FRAMES} fps={FPS} {...WIDE} />
    <Composition id="DemoDatenBaukasten" component={DatenBaukastenDemo} durationInFrames={DATEN_DEMO_FRAMES} fps={FPS} {...WIDE} />
    <Composition id="ClaudeMotionSubscriptionYearTest" component={SubscriptionYearTest} durationInFrames={360} fps={30} width={1920} height={1080} />
    {MOTION_V3_SCENES.map((scene) => (
      <Composition key={scene.id} id={scene.id} component={scene.component} durationInFrames={MOTION_V3_SCENE_FRAMES} fps={FPS} {...WIDE}/>
    ))}

    <Composition
      id="ReelsTestFinanceHeaderCaptionMotion"
      component={FinanceHeaderCaptionMotion}
      durationInFrames={FINANCE_HEADER_CAPTION_MOTION_FRAMES}
      fps={FPS}
      {...VERTICAL}
    />

    <Composition
      id="ReelsTestFinanceImageScenes"
      component={FinanceImageSceneTest}
      durationInFrames={FINANCE_IMAGE_SCENE_TEST_FRAMES}
      fps={FPS}
      {...VERTICAL}
    />

    <Composition id="ReelTemplateDemo" component={ReelTemplateDemo} durationInFrames={REEL_TEMPLATE_DEMO_FRAMES} fps={FPS} {...VERTICAL} />

    <Composition
      id="LegacyEinlagensicherung100000"
      component={EinlagensicherungReel}
      durationInFrames={EINLAGENSICHERUNG_LEGACY_FRAMES}
      fps={FPS}
      {...VERTICAL}
    />

    <Composition id="S1Hook" component={Scene01Hook} durationInFrames={SCENE01_FRAMES} fps={FPS} {...WIDE} />
    <Composition id="S2Zinseszins" component={Scene02Zinseszins} durationInFrames={SCENE02_FRAMES} fps={FPS} {...WIDE} />
    <Composition id="S3SparbuchVs" component={Scene03SparbuchVs} durationInFrames={SCENE03_FRAMES} fps={FPS} {...WIDE} />
    <Composition id="S4MachtDerZeit" component={Scene04MachtDerZeit} durationInFrames={SCENE04_FRAMES} fps={FPS} {...WIDE} />
    <Composition id="S5EchtesBeispiel" component={Scene05EchtesBeispiel} durationInFrames={SCENE05_FRAMES} fps={FPS} {...WIDE} />
    <Composition id="S6Killer" component={Scene06Killer} durationInFrames={SCENE06_FRAMES} fps={FPS} {...WIDE} />
    <Composition id="S7GroessterFehler" component={Scene07GroessterFehler} durationInFrames={SCENE07_FRAMES} fps={FPS} {...WIDE} />
    <Composition id="S8WieVielReicht" component={Scene08WieVielReicht} durationInFrames={SCENE08_FRAMES} fps={FPS} {...WIDE} />
    <Composition id="S9RisikoEhrlich" component={Scene09RisikoEhrlich} durationInFrames={SCENE09_FRAMES} fps={FPS} {...WIDE} />
    <Composition id="S10ErsterSchritt" component={Scene10ErsterSchritt} durationInFrames={SCENE10_FRAMES} fps={FPS} {...WIDE} />
    <Composition id="S11PayoffCTA" component={Scene11PayoffCTA} durationInFrames={SCENE11_FRAMES} fps={FPS} {...WIDE} />

    <Composition id="MockTest" component={MockTest} durationInFrames={90} fps={FPS} {...WIDE} />
    <Composition id="MockMindmap" component={MockMindmap} durationInFrames={150} fps={FPS} {...WIDE} />
    <Composition id="PassivTest" component={PassivTest} durationInFrames={360} fps={FPS} {...VERTICAL} />
    <Composition id="PremiumTest" component={PremiumTest} durationInFrames={150} fps={FORMAT.fps} width={FORMAT.vertical.width} height={FORMAT.vertical.height} />

    <Composition id="V1Clean" component={V1Clean} durationInFrames={30} fps={FPS} {...VERTICAL} />
    <Composition id="V2Glass" component={V2Glass} durationInFrames={30} fps={FPS} {...VERTICAL} />
    <Composition id="V3Editorial" component={V3Editorial} durationInFrames={30} fps={FPS} {...VERTICAL} />
    <Composition id="V4Neon" component={V4Neon} durationInFrames={30} fps={FPS} {...VERTICAL} />
    <Composition id="V5Gradient" component={V5Gradient} durationInFrames={30} fps={FPS} {...VERTICAL} />
    <Composition id="V6Duotone" component={V6Duotone} durationInFrames={30} fps={FPS} {...VERTICAL} />

    <Composition id="Signature" component={Signature} durationInFrames={300} fps={FPS} {...VERTICAL} />
    <Composition id="RealDataDemo" component={RealDataDemo} durationInFrames={REAL_DATA_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="LottieTest" component={LottieTest} durationInFrames={90} fps={FORMAT.fps} width={FORMAT.vertical.width} height={FORMAT.vertical.height} />
    <Composition id="ShortNvidiaBild" component={NvidiaBild} durationInFrames={NVIDIA_BILD_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="ShortMindestlohnBild" component={MindestlohnBild} durationInFrames={MINDESTLOHN_BILD_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="MusterMix" component={MusterMix} durationInFrames={MUSTER_MIX_FRAMES} fps={FPS} {...VERTICAL} defaultProps={{clips: false}} />
    <Composition id="MusterMix2D" component={MusterMix2D} durationInFrames={MUSTER_MIX2D_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="MusterSchlichtShort" component={MusterSchlichtShort} durationInFrames={MUSTER_SCHLICHT_SHORT_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="CoverGirokonto" component={CoverGirokonto} durationInFrames={1} fps={FPS} {...VERTICAL} />
    <Composition id="ShortGirokonto" component={ShortGirokonto} durationInFrames={SHORT_GIROKONTO_FRAMES} fps={FPS} {...VERTICAL} />
    <ShortsCompositions />
    <Composition id="CoverTanken" component={CoverTanken} durationInFrames={1} fps={FPS} {...VERTICAL} />
    <Composition id="ShortTanken" component={ShortTanken} durationInFrames={SHORT_TANKEN_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="MusterEcht" component={MusterEcht} durationInFrames={MUSTER_ECHT_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="CoverEchtzeit" component={CoverEchtzeit} durationInFrames={1} fps={FPS} {...VERTICAL} />
    <Composition id="ShortEchtzeit" component={ShortEchtzeit} durationInFrames={ECHTZEIT_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="MusterHoodStil" component={MusterHoodStil} durationInFrames={MUSTER_HOOD_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="ShortKinoPopcorn" component={KinoPopcorn} durationInFrames={KINO_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="CoverKinoPopcorn" component={KinoCover} durationInFrames={1} fps={FPS} {...VERTICAL} />
    <Composition id="MusterLehreStil" component={LehreStilMuster} durationInFrames={LEHRE_MUSTER_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="MusterNewsStudioA" component={NewsStudioOhneFigur} durationInFrames={NEWS_MUSTER_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="MusterNewsStudioB" component={NewsStudioMitFigur} durationInFrames={NEWS_MUSTER_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="ShortMindestlohnLeinwand" component={MindestlohnLeinwand} durationInFrames={MINDESTLOHN_LEINWAND_FRAMES} fps={FPS} {...VERTICAL} />
    <Composition id="ArsenalKatalog" component={ArsenalKatalog} durationInFrames={ARSENAL_KATALOG_FRAMES} fps={FPS} {...VERTICAL} />
  </>
);
