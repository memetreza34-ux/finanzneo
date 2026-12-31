import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {Quelle, Timing, Untertitel, useSekunde, zeiten} from '../../../src/shorts/kern';
import {da, Film, Fuss, hinein, Logo, schub, Szene, wisch} from '../gemeinsam';
import {Buehne} from '../raum/buehne';
import {aufgeloest, Bild3, dreizehn, faellt, gedraenge, gleich, kurbeln, kurse, leihen, montag, nieder, Plan, porsche, steigt, sturz, titelbild, turmhoch} from './szenen';
import Z from './timing.json';
import {Ton} from './ton';

// SHORT „VW-Aktie 2008“. Ein Parkplatz mit 100 Autos, ein Auto = 1 % der Stammaktien. Fakten: ./quellen.md
const {t, frames, ende} = zeiten(Z as Timing);
export const FRAMES = frames;
export const T: Plan = {
  war: t(0, 'war'), wert: t(0, 'wertvollste'), hoch: t(1), gewettet: t(1, 'darauf'), faellt: t(1, 'fällt'), leihst: t(2, 'leihst'), verkaufst: t(2, 'verkaufst'), zweih: t(2, 'zweihundert'), fuenfz: t(3, 'hundertfünfzig'), kaufst: t(3, 'kaufst'), gibst: t(3, 'gibst'), behaeltst: t(3, 'behältst'),
  steigt: t(4), zurueck: t(4, 'zurückkaufen'), egal: t(4, 'egal'), gehoert: t(4, 'gehört') - 0.2, sonntag: t(5), porsche: t(5, 'porsche'), vierund: t(5, 'vierundsiebzig'), weitere: t(6), zwanzig: t(6, 'zwanzig'), frei: t(6, 'frei'), sechs: t(6, 'sechs'), verliehen: t(7), dreizehn: t(7, 'dreizehn'), muessten: t(7, 'mussten'),
  montag: t(8, 'montag'), kaum: t(8, 'kaum'), freitag: t(9, 'freitag'), zweihz: t(9, 'zweihundertzehn'), dienstag: t(9, 'dienstag'), tausend: t(9, 'tausend'), dann: t(10), aufloesen: t(10, 'aufzulösen'), markt: t(10, 'markt'), mittwoch: t(10, 'mittwoch'), stuerzt: t(10, 'stürzte'), autos: t(11), nichts: t(11, 'nichts'), nur: t(11, 'vwaktie') - 0.15, muss: t(11, 'mussten'), fast: t(11, 'fast'), ende: ende + 1.6,
};
const drei = (f: (s: number, T: Plan) => Bild3) => (s: number) => { const {kam, optik, himmel, bild} = f(s, T); return <AbsoluteFill style={{background: himmel}}><Buehne b={1080} h={1920} kam={kam} optik={optik} himmel={himmel} ss={1.5}>{bild}</Buehne></AbsoluteFill>; };
const SZENEN: Szene[] = [[0, drei(turmhoch)], [T.hoch - 0.35, drei(kurbeln), schub(0, 1, 0.42)], [t(2) - 0.3, drei(leihen), wisch(10, 0.4, '#0B1024')], [t(3) - 0.15, drei(faellt)], [T.steigt - 0.15, drei(steigt)], [T.sonntag - 0.4, drei(porsche), hinein(540, 760, 0.45)], [T.weitere - 0.2, drei(nieder)], [T.verliehen - 0.25, drei(dreizehn)], [T.montag - 0.35, drei(montag)], [T.freitag - 0.4, drei(kurse), schub(1, 0, 0.42)], [T.dann - 0.3, drei(aufgeloest)], [T.mittwoch - 0.35, drei(sturz)], [T.autos - 0.35, drei(gleich), wisch(-10, 0.4, '#0B1024')], [T.nur - 0.3, drei(gedraenge)]];
const HELL = '#FFFDF6', GELB = '#FFD36B', SCH = '0 3px 0 rgba(10,12,32,.65), 0 0 24px rgba(10,10,34,.85)', QF = 'rgba(255,253,246,.88)';
const Zeile: React.FC<{k: number; a?: string; b: string; f?: string; y?: number; g?: number}> = ({k, a, b, f = HELL, y = 214, g = 118}) => k <= 0 ? null : <div style={{position: 'absolute', left: 50, right: 50, top: y, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, letterSpacing: '-0.045em', lineHeight: 1, color: f, opacity: k, scale: `${0.9 + 0.1 * k}`, textShadow: SCH}}>{a && <div style={{fontSize: 46, fontWeight: 800, color: HELL, letterSpacing: '-0.02em', marginBottom: 14}}>{a}</div>}<div style={{fontSize: g}}>{b}</div></div>;

export const Short: React.FC = () => {
  const s = useSekunde();
  return (
    <AbsoluteFill style={{background: '#0B1024'}}>
      <Film s={s} szenen={SZENEN} />
      <Fuss f="11,14,36" />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(11,14,36,.72) 0%, rgba(11,14,36,.5) 15%, rgba(11,14,36,0) 27%)', opacity: Math.max(da(s, 0.25, T.hoch - 0.4), da(s, T.sonntag + 0.25, T.vierund - 2.2), da(s, T.dreizehn - 0.2, T.montag - 0.4), da(s, T.muss - 0.1, T.ende))}} />
      <Zeile k={da(s, 0.25, T.hoch - 0.4)} a="Oktober 2008" b="VW-Aktie" />
      <Zeile k={da(s, T.sonntag + 0.25, T.vierund - 2.2)} a="Sonntag" b="1 Auto = 1 %" g={104} />
      <Zeile k={da(s, T.dreizehn - 0.2, T.montag - 0.4)} a="müssen zurück" b="rund 13 %" f="#FF8F73" g={140} />
      <Zeile k={da(s, T.montag, T.freitag - 0.45)} b="Montag" g={104} />
      <Zeile k={da(s, T.muss - 0.1, T.ende)} b="Viele Käufer, kaum Aktien" f={GELB} g={70} />
      <Untertitel s={s} worte={Z.worte} y={1392} g={76} farbe={HELL} akzent={GELB} warn="#FF8F73" schatten={SCH} gruen={['wertvollste', 'fünfzig', 'vierundsiebzig', 'zwanzig', 'tausend']} rot={['fällt', 'steigt', 'sechs', 'dreizehn', 'stürzte', 'mussten']} ersatz={{zweitausendacht: '2008', zweihundert: '200', hundertfünfzig: '150', fünfzig: '50', vierundsiebzig: '74', zwanzig: '20', dreizehn: '13', zweihundertzehn: '210', tausend: '1.000'}} />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={0.3} bis={T.hoch - 0.4} text="VW-Stammaktie, Höchstkurs im Tagesverlauf · Studie Allen u. a. 2021" beleg="A1" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.leihst} bis={T.sonntag - 0.5} text="Beispiel mit runden Zahlen, ohne Leihgebühr" beleg="A9" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.porsche} bis={T.weitere - 0.2} text="VW-Stammaktien, 26.10.2008 · Studie Allen, Haas, Nowak, Tengulov" beleg="A3" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.weitere} bis={T.montag - 0.4} text="Anteile gerundet · Studie Allen, Haas, Nowak, Tengulov 2021" beleg="A4 A5 A6" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.freitag} bis={T.dann - 0.4} text="Fr. Schlusskurs, Di. Spitze im Tagesverlauf · Allen u. a. 2021" beleg="A2 A1" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.dann} bis={T.mittwoch - 0.4} text="Mitteilung von Porsche zu VW-Stammaktien, 29.10.2008" beleg="A7" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.mittwoch - 0.1} bis={T.autos - 0.2} text="Mittwoch, 29.10.2008 · Risk.net" beleg="A8" />
      <Logo s={s} />
      <Ton />
    </AbsoluteFill>
  );
};
export const Cover: React.FC = () => { const {kam, optik, himmel, bild} = titelbild(); return <AbsoluteFill style={{background: himmel}}>
  <Buehne b={1080} h={1920} kam={kam} optik={optik} himmel={himmel} ss={2}>{bild}</Buehne>
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(16,10,40,.9) 0%, rgba(16,10,40,.6) 26%, rgba(16,10,40,0) 44%)'}} />
  <div style={{position: 'absolute', left: 50, right: 50, top: 262, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, color: HELL, lineHeight: 0.98, letterSpacing: '-0.05em', textShadow: SCH}}><div style={{fontSize: 210, color: GELB, whiteSpace: 'nowrap'}}>1.000 €</div><div style={{fontSize: 104, marginTop: 10, whiteSpace: 'nowrap'}}>für eine VW-Aktie?</div></div>
</AbsoluteFill>; };
