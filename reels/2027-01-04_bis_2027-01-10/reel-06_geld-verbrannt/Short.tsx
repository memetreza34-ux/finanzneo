import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {Quelle, Timing, Untertitel, useSekunde, zeiten} from '../../../src/shorts/kern';
import {Film, Fuss, hinein, loch, Logo, schub, Szene, ueberblenden, wisch} from '../gemeinsam';
import {antrag, beweis, dose, eimer, hoffnung, labor, leine, lineal, paket, Plan, riss, schalter, stueck, titelbild, wege, zwei} from './szenen';
import Z from './timing.json';
import {Ton} from './ton';

// SHORT „Geldscheine verbrannt“. Aus der Asche wird ein Beweis: von der Küche bis ins Labor. Fakten: ./quellen.md
const {t, frames, ende} = zeiten(Z as Timing);
export const FRAMES = frames;
export const T: Plan = {
  asche: t(0, 'asche'), nicht: t(0, 'nicht'), viell: t(1), voll: t(1, 'vollen'), kaputt: t(2), nichts: t(2, 'nichts'), einfach: t(3), haelfte: t(3, 'hälfte'), ersetzt: t(3, 'ersetzt'), wuerde: t(4), durch: t(4, 'durchreißen'), jede: t(4, 'jede'), ist: t(5), nachw: t(5, 'nachweisen'), vern: t(5, 'vernichtet'), dabei: t(6), also: t(6, 'also'), schnip: t(6, 'schnipsel'),
  nass: t(7), pack: t(7, 'pack'), rein: t(7, 'reinigen'), buegeln: t(7, 'bügeln'), muenz: t(7, 'münzen'), zerdr: t(7, 'zerdrücken'), dann: t(8), antrag: t(8, 'antrag'), pass: t(8, 'passiert'), abg: t(9), fil: t(9, 'filialen'), mainz: t(9, 'mainz'), geht: t(9, 'geht'), haftet: t(9, 'haftet'), bis: t(10), drei: t(10, 'drei'), schwer: t(10, 'schwierigen'), wer: t(11), absicht: t(11, 'absicht'), unfall: t(11, 'unfall'), versuch: t(11, 'versuch'), kehr: t(12), heb: t(12, 'heb'), ende: ende + 1.6,
};
const auf = (f: (s: number, T: Plan) => React.ReactNode) => (s: number) => f(s, T);
const SZENEN: Szene[] = [[0, auf(eimer)], [T.viell - 0.25, auf(hoffnung), hinein(230, 900, 0.42)], [T.kaputt - 0.3, auf(schalter), schub(1, 0, 0.42)], [T.einfach - 0.3, auf(lineal), loch(540, 1000, 0.42)], [T.wuerde - 0.25, auf(riss), schub(0, 1, 0.4)], [T.ist - 0.3, auf(stueck), wisch(14, 0.42, '#14161F')], [T.dabei - 0.15, auf(beweis), ueberblenden(0.25)], [T.nass - 0.3, auf(leine), schub(0, -1, 0.42)], [T.pack - 0.25, auf(paket), schub(0, 1, 0.4)], [T.dann - 0.3, auf(antrag), hinein(540, 1000, 0.42)], [T.abg - 0.3, auf(wege), loch(300, 1000, 0.42)], [T.bis - 0.3, auf(labor), wisch(-14, 0.42, '#14161F')], [T.wer - 0.3, auf(zwei), schub(-1, 0, 0.42)], [T.kehr - 0.3, auf(dose), loch(540, 900, 0.42)]];
const HELL = '#FFF8EC', GELB = '#FFCF66', SCH = '0 3px 0 rgba(20,22,31,.7), 0 0 22px rgba(12,14,24,.85)', QF = 'rgba(255,248,236,.9)';
export const Short: React.FC = () => {
  const s = useSekunde();
  return (
    <AbsoluteFill style={{background: '#14161F'}}>
      <Film s={s} szenen={SZENEN} />
      <Fuss f="20,22,34" ab={1240} />
      <Untertitel s={s} worte={Z.worte} y={1392} g={76} farbe={HELL} akzent={GELB} warn="#FF9A70" schatten={SCH} gruen={['vollen', 'ersetzt', 'hälfte', 'versuch', 'schnipsel', 'mainz']} rot={['verbrannt', 'nichts', 'absicht', 'verloren', 'zerdrücken']} ersatz={{drei: '3'}} />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.viell} bis={T.wuerde - 0.4} text="Deutsche Bundesbank: Beschädigtes Geld" beleg="A1 A2" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.wuerde} bis={T.ist - 0.4} text="Gedankenspiel zur Regel der Bundesbank" beleg="A8" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.ist} bis={T.nass - 0.4} text="Deutsche Bundesbank: Nachweis bei kleineren Resten" beleg="A1" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.nass} bis={T.dann - 0.4} text="Deutsche Bundesbank · Sparkasse: Münzen getrennt verpacken" beleg="A9 A4 A5" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.dann} bis={T.bis - 0.4} text="Deutsche Bundesbank: Antrag, Filialen, Versand nach Mainz" beleg="A7" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.bis} bis={T.wer - 0.4} text="Deutsche Bundesbank: Dauer der Bearbeitung" beleg="A6" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.wer} bis={T.kehr - 0.4} text="Deutsche Bundesbank · Szene nachgestellt, Geld gezeichnet" beleg="A3" />
      <Logo s={s} />
      <Ton />
    </AbsoluteFill>
  );
};
export const Cover: React.FC = () => <AbsoluteFill>{titelbild()}
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(16,18,30,.9) 0%, rgba(16,18,30,.6) 26%, rgba(16,18,30,0) 38%)'}} />
  <div style={{position: 'absolute', left: 40, right: 40, top: 256, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, color: HELL, lineHeight: 1, letterSpacing: '-0.05em', textShadow: SCH, whiteSpace: 'nowrap'}}><div style={{fontSize: 146}}>Verbranntes</div><div style={{fontSize: 146, color: GELB}}>Geld zurück?</div></div>
</AbsoluteFill>;
