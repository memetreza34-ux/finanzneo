import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {Quelle, Timing, Untertitel, useSekunde, zeiten} from '../../../src/shorts/kern';
import {Film, Fuss, hinein, loch, Logo, schub, Szene, ueberblenden, wisch} from '../gemeinsam';
import {altern, becken, heft, hundert, kind, Plan, punkte, sammeln, strasse, tank, titelbild} from './szenen';
import Z from './timing.json';
import {Ton} from './ton';

// SHORT „Rentenbeitrag“. Eine Münze läuft durch die Straße und durch die Generationen. Fakten: ./quellen.md
const {t, frames, ende} = zeiten(Z as Timing);
export const FRAMES = frames;
export const T: Plan = {
  angest: t(0, 'angestellt'), geht: t(0, 'geht'), renten: t(0, 'rentenversicherung'), gespart: t(0, 'gespart'), kurz: t(1), konto: t(1, 'konto'), nachb: t(1, 'nachbarin'), das: t(2), gesetz: t(2, 'gesetz'), ausgibt: t(2, 'ausgibt'), einn: t(2, 'einnahmen'), reserve: t(3), schaetz: t(3, 'schätzung'), leer: t(3, 'leer'), kein: t(3, 'kein'),
  beitr: t(4), genueg: t(4, 'genügen'), dreiv: t(4, 'viertel'), rest: t(5), staat: t(5, 'staat'), steuern: t(5, 'steuern'), und: t(6), jahr: t(6, 'jahr'), durch: t(6, 'durchschnitt'), verd: t(7), punkt: t(7, 'punkt'), halb: t(7, 'halb'), halber: t(7, 'halber'), diese: t(8), rente: t(8, 'rente'), wieviel: t(8, 'wie'), neu: t(8, 'neu'),
  wenn: t(9), laengst: t(9, 'längst'), bezahlt: t(9, 'bezahlt'), arbeit: t(9, 'arbeiten'), manche: t(9, 'manche'), laufen: t(9, 'laufen'), ende: ende + 1.6,
};
const auf = (f: (s: number, T: Plan) => React.ReactNode) => (s: number) => f(s, T);
const SZENEN: Szene[] = [[0, auf(strasse)], [T.das - 0.3, auf(becken), schub(0, -1, 0.45)], [T.reserve - 0.3, auf(tank), schub(1, 0, 0.42)], [T.beitr - 0.3, auf(hundert), loch(340, 1000, 0.42)], [T.und - 0.3, auf(heft), wisch(12, 0.42, '#17332B')], [T.verd - 0.3, auf(punkte), hinein(560, 900, 0.42)], [T.diese - 0.3, auf(sammeln), schub(0, 1, 0.45)], [T.wenn - 0.3, auf(altern), wisch(-12, 0.42, '#17332B')], [T.bezahlt - 0.3, auf(kind), schub(1, 0, 0.42)], [T.manche - 0.2, auf(kind), ueberblenden(0.4)]];
const HELL = '#FFFDF2', GELB = '#FFD35C', SCH = '0 3px 0 rgba(23,51,43,.7), 0 0 22px rgba(12,34,28,.85)', QF = 'rgba(255,253,242,.92)';
export const Short: React.FC = () => {
  const s = useSekunde();
  return (
    <AbsoluteFill style={{background: '#17332B'}}>
      <Film s={s} szenen={SZENEN} />
      <Fuss f="18,44,38" ab={1240} />
      <Untertitel s={s} worte={Z.worte} y={1392} g={76} farbe={HELL} akzent={GELB} warn="#FFA184" schatten={SCH} gruen={['rentenversicherung', 'nachbarin', 'gesetz', 'punkt', 'punkte', 'staat', 'laufen']} rot={['leer', 'längst', 'genügen']} ersatz={{zweitausendfünfundzwanzig: '2025'}} />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={0.3} bis={T.das - 0.4} text="Umlageverfahren, § 153 SGB VI · Weg des Geldes vereinfacht" beleg="A1" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.das} bis={T.reserve - 0.4} text="§ 153 SGB VI" beleg="A1" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.reserve} bis={T.beitr - 0.4} text="Rentenversicherungsbericht 2026: Schätzung für Ende 2026" beleg="A2" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.beitr} bis={T.und - 0.4} text="Rentenversicherungsbericht 2026: Ausgaben und Einnahmen 2025" beleg="A3 A4 A5 A8" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.und} bis={T.diese - 0.4} text="§§ 63 und 70 SGB VI" beleg="A6" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.diese} bis={T.wenn - 0.4} text="§§ 63, 68 und 69 SGB VI" beleg="A6 A7" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.wenn} bis={T.ende - 0.2} text="Umlageverfahren, § 153 SGB VI" beleg="A1" />
      <Logo s={s} />
      <Ton />
    </AbsoluteFill>
  );
};
export const Cover: React.FC = () => <AbsoluteFill>{titelbild()}
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(18,60,70,.86) 0%, rgba(18,60,70,.6) 24%, rgba(18,60,70,0) 36%)'}} />
  <div style={{position: 'absolute', left: 40, right: 40, top: 256, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, color: HELL, lineHeight: 1, letterSpacing: '-0.05em', textShadow: SCH, whiteSpace: 'nowrap'}}><div style={{fontSize: 122}}>Rente: Wer</div><div style={{fontSize: 122, color: GELB}}>kriegt dein Geld?</div></div>
</AbsoluteFill>;
