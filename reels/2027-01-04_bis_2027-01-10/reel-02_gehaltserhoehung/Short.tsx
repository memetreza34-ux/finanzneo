import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {Quelle, Timing, Untertitel, useSekunde, zeiten} from '../../../src/shorts/kern';
import {Film, Fuss, hinein, loch, Logo, schub, Szene, wisch} from '../gemeinsam';
import {albtraum, hand, hoch, kran, kueche, Plan, rechner, schluss, strasse, stuetzen, titelbild, unten, unterschrift, wolf, zurueck} from './szenen';
import Z from './timing.json';
import {Ton} from './ton';

// SHORT „Gehaltserhöhung“. Ein Haus aus Einkommen: Der höhere Satz färbt nur das neue Stück oben. Fakten: ./quellen.md
const {t, frames, ende} = zeiten(Z as Timing);
export const FRAMES = frames;
export const T: Plan = {
  rutsch: t(0, 'sonst'), weniger: t(0, 'weniger'), wer: t(1), schenkt: t(1, 'verschenkt'), angst: t(2), siebzig: t(2, 'siebzigtausend'), zweiund: t(2, 'zweiundvierzig'), brutto: t(2, 'brutto'), klingt: t(3), ploetz: t(3, 'plötzlich'), gelten: t(4), ueber: t(4, 'über'), nehmen: t(5), hundert: t(5, 'hundert'), zahlst: t(5, 'zahlst'), zweiund2: t(5, 'zweiundvierzig'), darunter: t(6),
  genauso: t(7), stueck: t(7, 'stück'), jeder: t(7, 'jeder'), neu: t(7, 'neu'), sozial: t(8), von: t(8, 'von'), haelfte: t(8, 'hälfte'), vorher: t(8, 'vorher'), vorsicht: t(9), wohn: t(9, 'wohngeld'), kinder: t(9, 'kinderzuschlag'), wird: t(9, 'weniger'), ganz: t(9, 'ganz'), dann: t(10), rechne: t(10, 'rechne'), wegen: t(11), zahlst2: t(11, 'du'), bleibt: t(11, 'bleibt'), ende: ende + 1.6,
};
const auf = (f: (s: number, T: Plan) => React.ReactNode) => (s: number) => f(s, T);
const SZENEN: Szene[] = [[0, auf(kueche)], [T.wer - 0.25, auf(wolf), schub(0, 1, 0.38)], [T.angst - 0.35, auf(hoch), wisch(14, 0.42, '#14202E')], [T.klingt - 0.2, auf(albtraum)], [T.gelten - 0.25, auf(zurueck)], [T.nehmen - 0.2, auf(kran)], [T.darunter - 0.2, auf(unten)], [T.genauso - 0.35, auf(strasse), schub(1, 0, 0.45)], [T.sozial - 0.35, auf(hand), loch(540, 900, 0.45)], [T.vorsicht - 0.35, auf(stuetzen), schub(0, -1, 0.45)], [T.dann - 0.25, auf(rechner), hinein(540, 640, 0.42)], [T.wegen - 0.35, auf(unterschrift), wisch(-14, 0.42, '#14202E')], [T.zahlst2 - 0.25, auf(schluss)]];
const HELL = '#FFFDF6', GELB = '#FFD36B', SCH = '0 3px 0 rgba(10,24,34,.6), 0 0 22px rgba(8,22,34,.8)', QF = 'rgba(255,253,246,.9)';
export const Short: React.FC = () => {
  const s = useSekunde();
  return (
    <AbsoluteFill style={{background: '#14202E'}}>
      <Film s={s} szenen={SZENEN} />
      <Fuss f="12,30,42" ab={1240} />
      <Untertitel s={s} worte={Z.worte} y={1392} g={76} farbe={HELL} akzent={GELB} warn="#FF9C74" schatten={SCH} gruen={['nur', 'mehr', 'gehaltserhöhung', 'trotzdem']} rot={['weniger', 'zweiundvierzig', 'plötzlich', 'wegfallen', 'verschenkt']} ersatz={{siebzigtausend: '70.000', zweiundvierzig: '42', hundert: '100'}} />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.angst + 0.2} bis={T.klingt - 0.3} text="§ 32a Einkommensteuergesetz 2026 · einzeln veranlagt, ohne Soli" beleg="A1" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.klingt} bis={T.gelten - 0.2} text="So stellen es sich viele vor. Es stimmt nicht." beleg="A3" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.gelten} bis={T.genauso - 0.4} text="Rechnung nach § 32a Einkommensteuergesetz · Haus nicht maßstabsgetreu" beleg="A1 A2 A6" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.genauso} bis={T.sozial - 0.4} text="§ 32a Einkommensteuergesetz, vereinfacht: Der Satz steigt gleitend" beleg="A6" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.sozial} bis={T.vorsicht - 0.4} text="Ihre Vorsorge (Deutsche Rentenversicherung) · Aufteilung nur als Beispiel" beleg="A3" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.vorsicht} bis={T.dann - 0.3} text="§ 19 Wohngeldgesetz, § 6a Bundeskindergeldgesetz" beleg="A4 A5" />
      <Logo s={s} />
      <Ton />
    </AbsoluteFill>
  );
};
export const Cover: React.FC = () => <AbsoluteFill>{titelbild()}
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(12,40,58,.9) 0%, rgba(12,40,58,.66) 25%, rgba(12,40,58,0) 40%)'}} />
  <div style={{position: 'absolute', left: 40, right: 40, top: 256, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, color: HELL, lineHeight: 1, letterSpacing: '-0.05em', textShadow: SCH, whiteSpace: 'nowrap'}}><div style={{fontSize: 136}}>Mehr Gehalt,</div><div style={{fontSize: 136, color: GELB}}>weniger Geld?</div></div>
</AbsoluteFill>;
