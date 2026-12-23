import React from 'react';
import {Composition, registerRoot, Still} from 'remotion';
import {Supermarkt} from './szenen/supermarkt';
import {Automat, AutomatClip} from './szenen/automat';
import {Aktie} from './szenen/aktie';
import {Tresor} from './szenen/tresor';
import {Pizza, PizzaClip} from './szenen/pizza';
import {BankSchnitt} from './szenen/bank';
import * as T from './tafeln';
const S = {width: 1080, height: 1920};
const Wurzel: React.FC = () => (
  <>
    <Still id="S1-supermarkt" component={Supermarkt} {...S} />
    <Still id="S2-automat" component={Automat} {...S} />
    <Still id="S3-aktie" component={Aktie} {...S} />
    <Still id="S4-tresor" component={Tresor} {...S} />
    <Still id="S5-pizza" component={Pizza} {...S} />
    <Still id="S6-bank-lang" component={BankSchnitt} width={1920} height={1080} />
    <Composition id="C2-pizza" component={PizzaClip} {...S} fps={30} durationInFrames={147} />
    <Composition id="C1-automat" component={AutomatClip} {...S} fps={30} durationInFrames={138} />
    <Still id="tafel-vergleich" component={T.Vergleich} width={2412} height={1260} />
    <Still id="tafel-uebersicht" component={T.Uebersicht} width={2436} height={1820} />
    <Still id="tafel-handy" component={T.Handy} width={2070} height={830} />
  </>
);
registerRoot(Wurzel);
