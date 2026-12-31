import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {Quelle, Timing, Untertitel, useSekunde, zeiten} from '../../../src/shorts/kern';
import {Film, Fuss, hinein, loch, Logo, schub, Szene, wisch} from '../gemeinsam';
import {block, meer, nieten, Plan, rinne, schein, stube, tisch, titelbild, topf, torte, vergleich, viele, waage} from './szenen';
import Z from './timing.json';
import {Ton} from './ton';

// SHORT „Lotto teilen“. Ein Lottoabend von 1988: ein Topf, 222 Gewinner, lauter kleine Stücke. Fakten: ./quellen.md
const {t, frames, ende} = zeiten(Z as Timing);
export const FRAMES = frames;
export const T: Plan = {
  jahr: t(0, 'neunzehnhundertachtundachtzig'), sechs: t(0, 'sechs'), bekam: t(0, 'bekam'), mark: t(0, 'mark'), schoen: t(1), million: t(1, 'million'), denn: t(1, 'denn'), andere: t(1, 'andere'), gezogen: t(2), z24: t(2, 'vierundzwanzig'), z25: t(2, 'fünfundzwanzig'), z26: t(2, 'sechsundzwanzig'), z30: t(2, 'dreißig'), z31: t(2, 'einunddreißig'), z32: t(2, 'zweiunddreißig'),
  auf: t(3), drei: t(3, 'drei'), darunter: t(3, 'darunter'), drei2: t(3, 'noch') + 0.4, muster: t(3, 'so'), schnell: t(3, 'schnell'), viele: t(3, 'viele'), gewinner: t(4), fest: t(4, 'fest'), klasse: t(5), topf: t(5, 'topf'), teilen: t(5, 'teilen'), jemehr: t(5, 'mehr') - 0.2, kleiner: t(5, 'kleiner'), ziehung: t(6), eins: t(6, 'eins'), dieselbe: t(6, 'dieselbe'), keine: t(6, 'keine'),
  haupt: t(7), super: t(7, 'superzahl'), chance: t(7, 'chance'), rund: t(7, 'rund'), klug: t(8), oefter: t(8, 'öfter'), du: t(8, 'müsstest') - 0.2, weniger: t(8, 'weniger'), falls: t(8, 'falls'), ende: ende + 1.6,
};
const auf = (f: (s: number, T: Plan) => React.ReactNode) => (s: number) => f(s, T);
const SZENEN: Szene[] = [[0, auf(stube)], [T.schoen - 0.25, auf(vergleich), schub(1, 0, 0.4)], [T.denn - 0.25, auf(block), hinein(540, 700, 0.4)], [T.gezogen - 0.35, auf(rinne), schub(0, -1, 0.42)], [T.auf - 0.3, auf(schein), loch(540, 900, 0.42)], [T.muster + 0.15, auf(viele)], [T.gewinner - 0.35, auf(topf), schub(0, 1, 0.42)], [T.teilen - 0.35, auf(torte), hinein(540, 800, 0.4)], [T.ziehung - 0.35, auf(waage), wisch(18, 0.42, '#2A1710')], [T.haupt - 0.3, auf(meer), loch(540, 420, 0.42)], [T.klug - 0.35, auf(nieten), schub(-1, 0, 0.42)], [T.du - 0.3, auf(tisch), wisch(-18, 0.42, '#2A1710')]];
const HELL = '#FFF7E6', GELB = '#FFCB52', SCH = '0 3px 0 rgba(42,23,16,.7), 0 0 22px rgba(28,14,8,.85)', QF = 'rgba(255,247,230,.9)';
export const Short: React.FC = () => {
  const s = useSekunde();
  return (
    <AbsoluteFill style={{background: '#2A1710'}}>
      <Film s={s} szenen={SZENEN} />
      <Fuss f="36,18,14" ab={1240} />
      <Untertitel s={s} worte={Z.worte} y={1392} g={76} farbe={HELL} akzent={GELB} warn="#FF9A6B" schatten={SCH} gruen={['million', 'topf', 'superzahl', 'muster']} rot={['kleiner', 'keine', 'teuer', 'zweihunderteinundzwanzig']} ersatz={{neunzehnhundertachtundachtzig: '1988', fünfundachtzigtausend: '85.000', zweihunderteinundzwanzig: '221', vierundzwanzig: '24', fünfundzwanzig: '25', sechsundzwanzig: '26', dreißig: '30', einunddreißig: '31', zweiunddreißig: '32', hundertvierzig: '140'}} />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={0.3} bis={T.schoen - 0.3} text="Lotto Baden-Württemberg: 84.803,90 DM · Ziehung vom 23.1.1988" beleg="A2" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.denn} bis={T.auf - 0.4} text="Tagesspiegel: 222 Gewinner mit denselben sechs Zahlen" beleg="A1 A3" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.muster} bis={T.gewinner - 0.4} text="Vermutung, nicht belegt · Szene nachgestellt" beleg="A7" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.gewinner} bis={T.ziehung - 0.4} text="Teilnahmebedingungen Lotto Bayern · Stücke nicht maßstabsgetreu" beleg="A4" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.haupt} bis={T.klug - 0.4} text="Lotto Bayern: 1 zu 139.838.160 für 6 Richtige mit Superzahl" beleg="A5" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.klug} bis={T.ende - 0.2} text="Tagesspiegel mit Westlotto · Glücksspiel ab 18, kann süchtig machen" beleg="A6" />
      <Logo s={s} />
      <Ton />
    </AbsoluteFill>
  );
};
export const Cover: React.FC = () => <AbsoluteFill>{titelbild()}
  <div style={{position: 'absolute', left: 40, right: 40, top: 262, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, color: HELL, lineHeight: 1, letterSpacing: '-0.05em', textShadow: SCH, whiteSpace: 'nowrap'}}><div style={{fontSize: 158}}>6 Richtige,</div><div style={{fontSize: 158, color: GELB}}>kaum Geld?</div></div>
</AbsoluteFill>;
