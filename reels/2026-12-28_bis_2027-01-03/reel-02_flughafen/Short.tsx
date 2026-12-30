import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import {FONT} from '../../../src/brand/fonts';
import {FARBE as KERN, lauf, Quelle, rein, Timing, Untertitel, useSekunde, weg, zahlDe, zeiten} from '../../../src/shorts/kern';
import {Buehne} from './buehne';
import {anfang, buecher, bueroWeg, gast, GELD, keiner, ladenWeg, parkWeg, regale, schluss, schrankeAuf, start, Szenenbild, titelbild, wartet, wieder, Zeitplan, zurueck} from './szenen';
import {Ton} from './ton';

// SHORT „Flughafen ohne Läden“. Ein Modellflughafen auf der Werkbank: Teile werden herausgezogen und wieder eingesteckt.
// Fakten: ./quellen.md · Zeiten: timing.json (ohne Stimme geschätzt, zeit-schaetzung.py) · Ton: ton.tsx, klang.py
const {t, frames, ende} = zeiten(Z as Timing);
export const FRAMES = frames;
export const T: Zeitplan = {
  alles: t(0, 'alles') + 0.2, laeden: t(1, 'läden'), park: t(1, 'parkhäuser'), buero: t(1, 'büros'), start: t(2), hebt: t(2, 'hebt'), buch: t(3), heisst: t(3, 'betreiber'), zahl: t(3, 'neunhundert'), zins: t(3, 'zinsen'), steuer: t(3, 'steuern'), nennt: t(4), ohne: t(4, 'läden'), fehlt: t(4, 'fehlt'), drittel: t(4, 'drittel'),
  gast: t(5), nicht: t(5, 'gar'), drei: t(6, 'drei'), neunund: t(6, 'neunund'), koepfe: t(6, 'köpfe'), also: t(7), ein: t(7, 'ein'), weg: t(7, 'flugzeuge'), regale: t(8), parkhaus: t(8, 'parkhaus'), laden: t(8, 'laden') - 0.5, wartet: t(8, 'wartet'), keiner: t(8, 'es'), gut: t(9, 'gut'), aber: t(9, 'aber'), wegwollen: t(9, 'wegwollen'), ende: ende + 1.7,
};
/** Schnitte: Beginn jeder Einstellung */
export const SCHNITTE: [number, (s: number) => Szenenbild][] = [
  [0, (s) => anfang(s, T)], [T.laeden - 0.45, (s) => ladenWeg(s, T)], [T.park - 0.4, (s) => parkWeg(s, T)], [T.buero - 0.5, (s) => bueroWeg(s, T)], [T.start - 0.1, (s) => start(s, T)], [T.buch - 0.45, (s) => buecher(s, T)],
  [T.gast - 0.35, (s) => gast(s, T)], [T.also - 0.3, (s) => zurueck(s, T)], [T.regale - 0.1, (s) => regale(s, T)], [T.parkhaus - 0.2, (s) => schrankeAuf(s, T)], [T.laden - 0.1, (s) => wartet(s, T)], [T.keiner - 0.75, (s) => keiner(s, T)], [t(9) - 0.25, (s) => wieder(s, T)], [T.aber - 0.1, (s) => schluss(s, T)],
];
const HELL = '#FFFDF6', SCH = '0 3px 0 rgba(8,14,26,.6), 0 0 26px rgba(6,12,24,.8)', QF = 'rgba(255,253,246,.86)';
/** Hinweis zur Darstellung, keine Quelle: gleiche Zeile, gleicher Satz */
const Hinweis = Quelle;
const Gross: React.FC<{k: number; zahl: string; unter: string; f?: string; y?: number}> = ({k, zahl, unter, f = HELL, y = 214}) => k <= 0 ? null : <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: FONT.body, color: HELL, opacity: k, translate: `0 ${(1 - k) * 26}px`, textShadow: SCH}}><div style={{fontWeight: 900, fontSize: 176, lineHeight: 1, letterSpacing: '-0.055em', fontVariantNumeric: 'tabular-nums', color: f}}>{zahl}</div><div style={{fontWeight: 800, fontSize: 44, letterSpacing: '-0.02em', marginTop: 10}}>{unter}</div></div>;

export const Short: React.FC = () => {
  const s = useSekunde(); let i = 0; while (i + 1 < SCHNITTE.length && s >= SCHNITTE[i + 1][0]) i++;
  const {kam, optik, himmel, bild} = SCHNITTE[i][1](s), mio = Math.round(lauf(s, T.zahl - 1.5, T.zahl + 1.1, 0, 934)), geld = GELD.reduce((a, [m, , ab]) => a + (s > T.drei - 0.1 + ab ? ({'2': 200, '1': 100, '20': 20, '5': 5, '2c': 2} as Record<string, number>)[m] : 0), 0) / 100;
  return (
    <AbsoluteFill style={{background: himmel}}>
      <Buehne b={1080} h={1920} kam={kam} optik={optik} himmel={himmel} ss={1.5}>{bild}</Buehne>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(6,12,24,0) 61%, rgba(6,12,24,.6) 73%, rgba(6,12,24,.86) 100%)'}} />
      <Gross k={rein(s, T.zahl - 1.5, 0.4) * (1 - weg(s, T.ohne - 0.2, 0.25))} zahl={`${mio} Mio. €`} unter="blieben 2025 übrig" />
      <Gross k={rein(s, T.fehlt + 0.1, 0.4) * (1 - weg(s, T.gast - 0.55, 0.2))} zahl="− 31 %" unter="Läden, Parken und Mieten in Frankfurt" f="#FF9A7D" />
      <Gross k={rein(s, T.drei - 0.15, 0.3) * (1 - weg(s, T.koepfe - 1.5, 0.25))} zahl={`${zahlDe(geld, 2)} €`} unter="pro Fluggast, im Schnitt" f="#FFD36B" />
      <Untertitel s={s} worte={Z.worte} y={1392} g={76} farbe={HELL} akzent="#FFD36B" warn="#FF8F73" schatten={SCH} gruen={['betriebsergebnis', 'drei', 'neunundzwanzig', 'gut']} rot={['fehlt', 'drittel', 'keiner']} ersatz={{zweitausendfünfundzwanzig: '2025', neunhundertvierunddreißig: '934'}} />
      <Hinweis s={s} y={1512} g={27} farbe={QF} ab={0.2} bis={T.start - 0.3} text="Gedankenspiel · Modell frei gebaut, nicht maßstabsgetreu" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.heisst} bis={T.nennt - 0.2} text="Fraport 2025, EBIT bereinigt: 933,7 Mio. € · 1 Klotz = 1 %" beleg="A13" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.nennt + 0.1} bis={T.gast - 0.5} text="290,6 von 933,7 Mio. € · Rechnung, keine Vorhersage" beleg="A14 A2" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.gast + 0.1} bis={T.also - 0.5} text="Fraport 2025, Flughafen Frankfurt · Erlös, nicht Ausgaben der Gäste" beleg="A10" />
      <Hinweis s={s} y={1512} g={27} farbe={QF} ab={T.also} bis={T.keiner - 0.9} text="Gedankenspiel" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1566, textAlign: 'center', fontFamily: FONT.body, fontWeight: 800, fontSize: 34, color: HELL, opacity: rein(s, 0.3, 0.6) * 0.9}}>finanz<span style={{color: KERN.neon}}>neo</span></div>
      <Ton />
    </AbsoluteFill>
  );
};
export const Cover: React.FC = () => { const {kam, optik, himmel, bild} = titelbild(); return <AbsoluteFill style={{background: himmel}}>
  <Buehne b={1080} h={1920} kam={kam} optik={optik} himmel={himmel} ss={2}>{bild}</Buehne>
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(8,16,32,.86) 0%, rgba(8,16,32,.7) 24%, rgba(8,16,32,0) 42%)'}} />
  <div style={{position: 'absolute', left: 60, right: 60, top: 216, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, color: HELL, lineHeight: 0.95, letterSpacing: '-0.05em', textShadow: SCH}}><div style={{fontSize: 118}}>Was passiert</div><div style={{fontSize: 150, color: '#FFD36B', marginTop: 8, whiteSpace: 'nowrap'}}>ohne Läden?</div></div>
</AbsoluteFill>; };
