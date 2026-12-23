import React from 'react';
import {Composition, registerRoot, Still} from 'remotion';
import * as I from './szenen/inflation';
import * as St from './szenen/strom';
import * as Z from './szenen/zusatz';
import * as P from './szenen/bewegung';
import * as T from './tafeln';

const S = {width: 1080, height: 1920}, L = {width: 1920, height: 1080};
const Wurzel: React.FC = () => (
  <>
    <Still id="A1-kuehlschrank" component={I.Kuehlschrank} {...S} />
    <Still id="A2-collage" component={I.Collage} {...S} />
    <Still id="A3-modell" component={I.Modell} {...S} />
    <Still id="A4-kassenbon" component={I.Kassenbon} {...S} />
    <Still id="A5-farbfeld" component={I.Farbfeld} {...S} />
    <Still id="A6-messbecher" component={I.Messbecher} {...S} />
    <Still id="B1-leitwarte" component={St.Leitwarte} {...L} />
    <Still id="B2-collage" component={St.DampfGeld} {...L} />
    <Still id="B3-modell" component={St.ModellStrom} {...L} />
    <Still id="B4-ausdruck" component={St.Ausdruck} {...L} />
    <Still id="B5-farbfeld" component={St.Kipppunkt} {...L} />
    <Still id="B6-dampfkurve" component={St.Dampfkurve} {...L} />
    <Still id="C1-dividende-farbfeld" component={Z.DividendeFarbfeld} {...S} />
    <Still id="C2-dividende-modell" component={Z.DividendeKaese} {...S} />
    <Still id="C3-flowtex-collage" component={Z.FlowtexCollage} {...L} />
    <Still id="C4-flowtex-farbfeld" component={Z.FlowtexFeld} {...L} />
    <Composition id="P1-verwandlung" component={P.P1} {...S} fps={30} durationInFrames={129} />
    <Composition id="P2-collage" component={P.P2} {...S} fps={30} durationInFrames={132} />
    <Composition id="P3-perspektive" component={P.P3} {...S} fps={30} durationInFrames={140} />
    <Composition id="P4-kipppunkt" component={P.P4} {...L} fps={30} durationInFrames={150} />
    <Still id="tafel-A" component={T.TafelA} width={2930} height={1110} />
    <Still id="tafel-B" component={T.TafelB} width={2912} height={1480} />
    <Still id="tafel-C1" component={T.TafelC1} width={2930} height={1110} />
    <Still id="tafel-C2" component={T.TafelC2} width={2912} height={1480} />
    <Still id="tafel-D" component={T.TafelD} width={2380} height={1420} />
  </>
);
registerRoot(Wurzel);
