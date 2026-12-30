import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import {FONT} from '../../../src/brand/fonts';
import {FARBE as KERN, lauf, Quelle, rein, Timing, Untertitel, useSekunde, weg, zeiten} from '../../../src/shorts/kern';
import {Buehne} from './buehne';
import {FARBE} from './requisiten';
import {anfang, kette, licht, lager, ohneTuer, rechnung, schluss, suche, Szenenbild, titelbild, tochter, Zeitplan} from './szenen';
import {Ton} from './ton';

// SHORT „Das Erbe, das keiner will“. Ein Hausflur als Bühne: Jeder Erbe ist eine Tür, die zufällt und danach unter Tapete verschwindet. Nur das Land hat keine.
// Fakten: ./quellen.md · Zeiten: timing.json (ohne Stimme geschätzt, zeit-schaetzung.py) · Ton: ton.tsx, klang.py
const {t, frames, ende} = zeiten(Z as Timing);
export const FRAMES = frames;
export const T: Zeitplan = {
  auto: t(2), nichts: t(2, 'nichts'), sechs: t(3, 'sechs'), gericht: t(3, 'nachlass'), schlaegt: t(3, 'schlägt'), gelebt: t(4, 'gelebt'), ohne: t(4, 'hätte'), also: t(4, 'also'), will: t(5), bruder: t(5, 'karls'), nichte: t(5, 'dessen'),
  dunkel: t(6), findet: t(7), land: t(7, 'bundesland'), und: t(7, 'und'), nein: t(7, 'nein'), viele: t(8), tausend: t(8, 'tausend'), zahlen: t(9), karls: t(9, 'nein'), reicht: t(10), leer: t(10, 'leer'), fisch: t(11), gehoert: t(11, 'gehört'), ende: ende + 1.7,
};
/** Schnitte: Beginn jeder Einstellung */
export const SCHNITTE: [number, (s: number) => Szenenbild][] = [
  [0, (s) => anfang(s, T, t(1), t(1, 'aquarium'), t(1, 'mehr'))], [T.auto - 0.12, (s) => tochter(s, T)], [T.also + 1.62, (s) => kette(s, T)], [T.dunkel - 0.05, (s) => suche(s, T)], [T.findet - 0.05, (s) => licht(s, T)], [T.und - 0.5, (s) => ohneTuer(s, T)],
  [T.viele - 0.1, (s) => lager(s, T)], [T.zahlen - 0.1, (s) => rechnung(s, T)], [T.fisch - 0.1, (s) => schluss(s, T)],
];
const HELL = '#FFFDF4', SCH = '0 3px 0 rgba(8,14,12,.55), 0 0 26px rgba(6,12,10,.75)';
const QF = 'rgba(255,253,244,.86)';

export const Short: React.FC = () => {
  const s = useSekunde(); let i = 0; while (i + 1 < SCHNITTE.length && s >= SCHNITTE[i + 1][0]) i++;
  const {kam, optik, himmel, bild} = SCHNITTE[i][1](s), n = Math.round(lauf(s, T.viele + 1.9, T.tausend + 0.75, 1, 1080)), zk = rein(s, T.viele + 1.8, 0.4) * (1 - weg(s, T.zahlen - 0.35, 0.2)), pk = rein(s, T.nein - 0.75, 0.35) * (1 - weg(s, T.viele - 0.3, 0.2));
  return (
    <AbsoluteFill style={{background: himmel}}>
      <Buehne b={1080} h={1920} kam={kam} optik={optik} himmel={himmel} ss={1.5}>{bild}</Buehne>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(6,12,10,0) 62%, rgba(6,12,10,.62) 74%, rgba(6,12,10,.86) 100%)'}} />
      {zk > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 232, textAlign: 'center', fontFamily: FONT.body, color: HELL, opacity: zk, translate: `0 ${(1 - zk) * 24}px`, textShadow: SCH}}><div style={{fontWeight: 900, fontSize: 236, lineHeight: 1, letterSpacing: '-0.055em', fontVariantNumeric: 'tabular-nums'}}>{n.toLocaleString('de-DE')}</div><div style={{fontWeight: 800, fontSize: 46, letterSpacing: '-0.02em', marginTop: 8, opacity: rein(s, T.tausend + 0.7, 0.3)}}>Erbschaften in einem Jahr</div></div>}
      {pk > 0 && <div style={{position: 'absolute', left: 110, right: 110, top: 226, opacity: pk, translate: `0 ${(1 - pk) * -30}px`, background: '#FBF6E9', borderRadius: 6, padding: '26px 34px 30px', fontFamily: FONT.body, color: FARBE.tinte, boxShadow: '0 14px 40px rgba(6,12,10,.45)'}}><div style={{fontWeight: 800, fontSize: 30, color: '#6A5442'}}>§ 1942 Abs. 2 BGB</div><div style={{fontWeight: 800, fontSize: 42, lineHeight: 1.22, letterSpacing: '-0.02em', marginTop: 8}}>Der Fiskus kann die ihm als gesetzlichem Erben angefallene Erbschaft <span style={{background: `linear-gradient(90deg, #FFC9BC ${lauf(s, T.nein - 0.3, T.nein + 0.35, 0, 100)}%, transparent 0)`}}>nicht ausschlagen</span>.</div></div>}
      <Untertitel s={s} worte={Z.worte} y={1392} g={76} farbe={HELL} akzent="#FFC94D" warn="#FF8370" schatten={SCH} gruen={['bundesland', 'tausendachtzig', 'land']} rot={['schulden', 'nein']} ersatz={{zweitausendfünfundzwanzig: '2025', tausendachtzig: '1.080'}} />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={0.2} bis={3.6} text="Beispiel erfunden · kein Partner, ein Kind, Eltern verstorben" beleg="A13" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.auto + 0.6} bis={T.sechs - 0.5} text="§ 1942 Abs. 1 BGB" beleg="A11" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.sechs - 0.2} bis={T.schlaegt + 0.8} text="§§ 1944, 1945 BGB · ab Kenntnis, mit Auslandsbezug 6 Monate" beleg="A3 A12" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.schlaegt + 1.1} bis={T.nichte + 1.8} text="§§ 1953, 1924, 1925 BGB · vereinfacht" beleg="A4 A13" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.dunkel + 0.3} bis={T.findet - 0.3} text="§ 1964 BGB" beleg="A5" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.findet + 0.2} bis={T.und - 0.6} text="§ 1936 BGB · wenn kein Testament etwas anderes sagt" beleg="A1" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.und - 0.3} bis={T.viele - 0.3} text="gilt für das Land als gesetzlichen Erben" beleg="A2" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.viele + 0.2} bis={T.zahlen - 0.3} text="dpa / Stuttgarter Zeitung, 25.03.2026 · alle Fälle, Grund nicht genannt" beleg="A7" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.zahlen + 0.2} bis={T.fisch - 0.4} text="BGH, 14.12.2018, V ZR 309/17 · Sinnbild, jeder Fall ist anders" beleg="A14" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1566, textAlign: 'center', fontFamily: FONT.body, fontWeight: 800, fontSize: 34, color: HELL, opacity: rein(s, 0.3, 0.6) * 0.9}}>finanz<span style={{color: KERN.neon}}>neo</span></div>
      <Ton />
    </AbsoluteFill>
  );
};
export const Cover: React.FC = () => { const {kam, optik, himmel, bild} = titelbild(); return <AbsoluteFill style={{background: himmel}}>
  <Buehne b={1080} h={1920} kam={kam} optik={optik} himmel={himmel} ss={2}>{bild}</Buehne>
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(6,20,16,.82) 0%, rgba(6,20,16,.7) 24%, rgba(6,20,16,0) 40%)'}} />
  <div style={{position: 'absolute', left: 70, right: 70, top: 262, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, color: HELL, lineHeight: 0.95, letterSpacing: '-0.05em', textShadow: SCH}}><div style={{fontSize: 116}}>Dieses Erbe</div><div style={{fontSize: 172, color: '#FFC94D', marginTop: 6}}>will keiner</div></div>
</AbsoluteFill>; };
