import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {Quelle, Timing, Untertitel, useSekunde, zeiten} from '../../../src/shorts/kern';
import {Film, Fuss, hinein, loch, Logo, schub, Szene, wisch} from '../gemeinsam';
import {frist, glas, jahr, kasse, laden, luecke, lupe, Plan, regal, tausch, teddy, titelbild, umschlag} from './szenen';
import Z from './timing.json';
import {Ton} from './ton';

// SHORT „Pfandhaus“. Eine Uhr geht über den Tresen: Sie haftet, der Mensch nicht. Fakten: ./quellen.md
const {t, frames, ende} = zeiten(Z as Timing);
export const FRAMES = frames;
export const T: Plan = {
  kredit: t(0, 'kredit'), gehalt: t(0, 'gehalt'), und: t(1), nie: t(1, 'nie'), konto: t(1, 'konto'), lohn: t(1, 'lohn'), nehmen: t(2), uhr: t(2, 'uhr'), geliehen: t(2, 'geliehen'), bleibt: t(3), pfand: t(3, 'pfand'), zahlst: t(3, 'zahlst'), verkauf: t(3, 'verkauf'), zinsen: t(3, 'zinsen'), steht: t(3, 'steht') - 0.2, deshalb: t(4), wichtig: t(4, 'wichtig'), wert: t(4, 'wert'),
  billig: t(5), zins: t(5, 'zinsen'), gebuehr: t(5, 'gebühr'), nach: t(6), ganzes: t(6, 'ganzes'), h114: t(6, 'hundertvierzehn'), drittel: t(6, 'drittel'), mindestens: t(7), holst: t(7, 'holst'), frueh: t(7, 'frühestens'), hammer: t(7, 'versteigert'), bringt: t(8), sitzen: t(8, 'sitzen'), verlangen: t(8, 'verlangen'), mehr: t(9), rest: t(9, 'rest'), jahre: t(9, 'jahrelang'), land: t(9, 'bundesland'), als: t(10), nehmen2: t(10, 'nehmen'), bring: t(10, 'bring'), haengst: t(10, 'hängst'), ende: ende + 1.6,
};
const auf = (f: (s: number, T: Plan) => React.ReactNode) => (s: number) => f(s, T);
const SZENEN: Szene[] = [[0, auf(laden)], [T.und - 0.3, auf(glas), schub(-1, 0, 0.42)], [T.nehmen - 0.3, auf(tausch), loch(540, 700, 0.42)], [T.bleibt - 0.35, auf(regal), hinein(330, 700, 0.42)], [T.deshalb - 0.3, auf(lupe), loch(540, 740, 0.42)], [T.billig - 0.3, auf(kasse), schub(0, -1, 0.42)], [T.nach - 0.3, auf(jahr), wisch(12, 0.42, TINTE())], [T.mindestens - 0.3, auf(frist), schub(1, 0, 0.42)], [T.bringt - 0.25, auf(luecke), wisch(-12, 0.42, TINTE())], [T.mehr - 0.3, auf(umschlag), schub(0, 1, 0.42)], [T.als - 0.35, auf(teddy), hinein(540, 760, 0.42)]];
function TINTE() { return '#1C100E'; }
const HELL = '#FFF6E2', GELB = '#FFCB66', SCH = '0 3px 0 rgba(28,16,14,.7), 0 0 22px rgba(18,8,10,.85)', QF = 'rgba(255,246,226,.9)';
export const Short: React.FC = () => {
  const s = useSekunde();
  return (
    <AbsoluteFill style={{background: '#1C100E'}}>
      <Film s={s} szenen={SZENEN} />
      <Fuss f="26,14,18" ab={1240} />
      <Untertitel s={s} worte={Z.worte} y={1392} g={76} farbe={HELL} akzent={GELB} warn="#FF9A78" schatten={SCH} gruen={['pfand', 'uhr', 'rest', 'mehr', 'kredit']} rot={['nie', 'hundertvierzehn', 'versteigert', 'wenig', 'gebühr']} ersatz={{dreihundert: '300', hundertvierzehn: '114'}} />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.und} bis={T.nehmen - 0.4} text="Pfandleiherverordnung § 5 · Zentralverband Pfandkreditgewerbe" beleg="A1 A2" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.bleibt} bis={T.deshalb - 0.4} text="Pfandleiherverordnung § 5: Haftung nur mit dem Pfand" beleg="A1" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.billig} bis={T.nach - 0.4} text="Pfandleiherverordnung § 10: Höchstsätze für 300 €" beleg="A3 A4 A5 A6" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.nach} bis={T.mindestens - 0.4} text="Rechnung: 12 × 9,50 € · Höchstsätze, wenn der Vertrag verlängert wird" beleg="A7" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.mindestens} bis={T.bringt - 0.4} text="Pfandleiherverordnung §§ 5 und 9" beleg="A8 A9" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.bringt} bis={T.als - 0.4} text="Pfandleiherverordnung §§ 5 und 11" beleg="A1 A10" />
      <Logo s={s} />
      <Ton />
    </AbsoluteFill>
  );
};
export const Cover: React.FC = () => <AbsoluteFill>{titelbild()}
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(34,10,18,.92) 0%, rgba(34,10,18,.7) 26%, rgba(34,10,18,0) 40%)'}} />
  <div style={{position: 'absolute', left: 40, right: 40, top: 258, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, color: HELL, lineHeight: 1, letterSpacing: '-0.05em', textShadow: SCH, whiteSpace: 'nowrap'}}><div style={{fontSize: 148}}>Kredit ohne</div><div style={{fontSize: 148, color: GELB}}>Gehalt?</div></div>
</AbsoluteFill>;
