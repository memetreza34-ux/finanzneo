import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../src/brand/fonts';
import {Quelle, Timing, Untertitel, useSekunde, zeiten} from '../../../src/shorts/kern';
import {da, Film, Fuss, hinein, loch, Logo, schub, Szene, wisch} from '../gemeinsam';
import {Buehne} from '../raum/buehne';
import {Bild3, hammer, karton, kippen, Plan, rohr, schildab, staub, strasse, suchfeld, titelbild, tore, urteil} from './szenen';
import Z from './timing.json';
import {Ton} from './ton';

// SHORT „Google und Apple“. Ein Rohr voller Geld für einen winzigen Schalter. Fakten: ./quellen.md
const {t, frames, ende} = zeiten(Z as Timing);
export const FRAMES = frames;
export const T: Plan = {
  zwanzig: t(0, 'zwanzig'), einst: t(0, 'und') - 0.1, sek: t(0, 'sekunden'), es: t(1), safari: t(1, 'safari'), tippst: t(1, 'eintippst'), sucht: t(1, 'sucht'), aus: t(2), nie: t(2, 'nie'), schon: t(2, 'schon'), handy: t(2, 'handy'), zahl: t(3), urteil: t(3, 'urteil'), jahr: t(3, 'zweitausendzweiundzwanzig'), tag: t(3, 'tag'), fuenf: t(3, 'fünfundfünfzig'),
  lohnen: t(4), werbung: t(4, 'werbung'), mehr: t(4, 'je'), desto: t(4, 'desto'), umst: t(5), trotz: t(5, 'trotzdem'), ms: t(5, 'microsoft'), win: t(6), win80: t(6, 'achtzig'), edge: t(6, 'im'), bing: t(6, 'bing'), dort: t(6, 'dort'), gericht: t(7), macht: t(7, 'unerlaubt'), andere: t(8), zahlen: t(8, 'zahlen'), streit: t(8, 'gestritten'), umst2: t(9), kostet: t(9, 'kostet'), dass: t(9, 'dass'), nie2: t(9, 'nie'), ende: ende + 1.6,
};
const drei = (f: (s: number, T: Plan) => Bild3) => (s: number) => { const {kam, optik, himmel, bild} = f(s, T); return <AbsoluteFill style={{background: himmel}}><Buehne b={1080} h={1920} kam={kam} optik={optik} himmel={himmel} ss={1.5}>{bild}</Buehne></AbsoluteFill>; };
const SZENEN: Szene[] = [[0, drei(rohr)], [T.einst - 0.2, drei(kippen), hinein(540, 1000, 0.4)], [T.es - 0.3, drei(suchfeld), schub(0, 1, 0.42)], [T.aus - 0.3, drei(karton), loch(540, 760, 0.42)], [T.zahl - 0.3, drei(urteil), wisch(16, 0.42, '#1D1238')], [T.lohnen - 0.3, drei(strasse), schub(-1, 0, 0.42)], [T.umst - 0.3, drei(tore), loch(540, 700, 0.42)], [T.gericht - 0.3, drei(hammer), schub(1, 0, 0.42)], [T.andere - 0.2, drei(schildab)], [T.umst2 - 0.3, drei(staub), hinein(540, 900, 0.42)]];
const HELL = '#FFF9EE', GELB = '#FFD15C', SCH = '0 3px 0 rgba(29,18,56,.7), 0 0 22px rgba(20,10,46,.85)', QF = 'rgba(255,249,238,.9)';
const Zeile: React.FC<{k: number; a?: string; b: string; f?: string; y?: number; g?: number}> = ({k, a, b, f = HELL, y = 222, g = 112}) => k <= 0 ? null : <div style={{position: 'absolute', left: 50, right: 50, top: y, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, letterSpacing: '-0.045em', lineHeight: 1, color: f, opacity: k, scale: `${0.9 + 0.1 * k}`, textShadow: SCH}}>{a && <div style={{fontSize: 48, marginBottom: 10, letterSpacing: '-0.02em'}}>{a}</div>}<div style={{fontSize: g}}>{b}</div></div>;
export const Short: React.FC = () => {
  const s = useSekunde();
  return (
    <AbsoluteFill style={{background: '#1D1238'}}>
      <Film s={s} szenen={SZENEN} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(29,18,56,.7) 0%, rgba(29,18,56,.45) 15%, rgba(29,18,56,0) 27%)', opacity: Math.max(da(s, T.zwanzig - 0.2, T.einst - 0.3), da(s, T.win - 0.1, T.gericht - 0.5))}} />
      <Fuss f="29,18,56" ab={1240} />
      <Zeile k={da(s, T.zwanzig - 0.2, T.einst - 0.3)} a="in einem Jahr" b="20 Mrd. $" g={150} f={GELB} />
      <Zeile k={da(s, T.win - 0.1, T.edge - 0.35)} a="alle Suchen auf" b="Windows-Rechnern" g={98} />
      <Zeile k={da(s, T.edge - 0.1, T.gericht - 0.5)} a="nur Suchen im" b="Browser Edge" g={112} />
      <Untertitel s={s} worte={Z.worte} y={1392} g={76} farbe={HELL} akzent={GELB} warn="#FF9A80" schatten={SCH} gruen={['zwanzig', 'milliarden', 'suche', 'werbung', 'bing', 'einstellung']} rot={['nie', 'unerlaubt', 'gestritten']} ersatz={{zwanzig: '20', zweitausendzweiundzwanzig: '2022', fünfundfünfzig: '55', achtzig: '80'}} />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={0.4} bis={T.einst - 0.2} text="US-Gericht, Urteil gegen Google 2024: geschätzt für 2022, weltweit" beleg="A1" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.einst} bis={T.aus - 0.4} text="Apple Support: Suchmaschine in Safari ändern" beleg="A3" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.zahl} bis={T.lohnen - 0.4} text="Urteil US-Bezirksgericht, 5.8.2024 · 20 Mrd. $ geteilt durch 365" beleg="A1 A2" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.lohnen} bis={T.umst - 0.4} text="Urteil US-Bezirksgericht 2024, vereinfacht dargestellt" beleg="A6" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.umst} bis={T.gericht - 0.4} text="Urteil US-Bezirksgericht 2024: Anteile an Suchanfragen in den USA" beleg="A4" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.gericht} bis={T.umst2 - 0.4} text="TechCrunch · Berufung läuft, Stand 31.12.2026" beleg="A5" />
      <Quelle s={s} y={1512} g={27} farbe={QF} ab={T.umst2} bis={T.ende - 0.2} text="Apple Support · Urteil US-Bezirksgericht 2024" beleg="A3 A1" />
      <Logo s={s} />
      <Ton />
    </AbsoluteFill>
  );
};
export const Cover: React.FC = () => { const {kam, optik, himmel, bild} = titelbild(); return <AbsoluteFill style={{background: himmel}}>
  <Buehne b={1080} h={1920} kam={kam} optik={optik} himmel={himmel} ss={2}>{bild}</Buehne>
  <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(29,18,56,.94) 0%, rgba(29,18,56,.72) 25%, rgba(29,18,56,0) 39%)'}} />
  <div style={{position: 'absolute', left: 40, right: 40, top: 256, textAlign: 'center', fontFamily: FONT.body, fontWeight: 900, color: HELL, lineHeight: 1, letterSpacing: '-0.05em', textShadow: SCH, whiteSpace: 'nowrap'}}><div style={{fontSize: 176, color: GELB}}>20 Mrd. $</div><div style={{fontSize: 108, marginTop: 14}}>für einen Schalter</div></div>
</AbsoluteFill>; };
