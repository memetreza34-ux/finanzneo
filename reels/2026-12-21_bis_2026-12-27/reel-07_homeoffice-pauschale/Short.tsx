import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import {FONT} from '../../../src/brand/fonts';
import {Auf, Beleg, BODEN, FARBE, Grund, Kapitel, Klang, lauf, Linie, Quelle, rein, Szene, Timing, Titel, Tonspur, Untertitel, useSekunde, weg, Zahl, Zeichen, zeiten} from '../../../src/shorts/kern';
import {Auto, F, Finanzamt, Laptop} from '../../../src/shorts/motive';
import {Balkenpaar, Buecher, Siedlung, Strichliste, Zuhause} from './Zeichnungen';

// SHORT „Homeoffice-Pauschale: 6 € pro Tag“ (20.12.2026). Stil Mix 2D, Skript „Präzise und direkt“.
// Regel: Für jeden Tag, an dem du überwiegend zu Hause arbeitest, kannst du sechs Euro absetzen, höchstens zwölfhundertsechzig Euro im Jahr.
// Held: ein Zuhause mit Gesicht, dessen Arbeitsfenster an Homeoffice-Tagen leuchtet. Durchlaufend: Strichliste der Tage und ein Balken gegen die 1.230-€-Linie.
// Echte Quellen: § 4 Abs. 5 Satz 1 Nr. 6c EStG (6 €/Tag, max. 1.260 €), § 9a Satz 1 Nr. 1a EStG (Arbeitnehmer-Pauschbetrag 1.230 €).
// Hintergrund: Wohnsiedlung bei Nacht mit leuchtenden Fenstern. Eigene Musik: musik.py „ruhig“.
const {t, frames} = zeiten(Z as Timing);
export const FRAMES = frames;

const M = {
  sechs0: t(0, 'sechs'), dafuer1: t(1) - 0.1, zimmer1: t(1, 'arbeitszimmer'), lohnt2: t(2, 'lohnt'),
  regel0: t(3) - 0.2, sechs3: t(3, 'sechs'), hoechst3: t(3, 'höchstens'), zwoelf3: t(3, 'zwölfhundert'),
  wichtig4: t(4) - 0.1, nicht4: t(4, 'nicht'), firma4: t(4, 'firma'), hoechst5: t(5) - 0.1, zweih5: t(5, 'zweihundertzehn'),
  haken0: t(6) - 0.2, finanzamt6: t(6, 'finanzamt'), zwoelf6: t(6, 'zwölfhundertdreißig'), werbung7: t(7, 'werbungskosten'), auto7: t(7, 'automatisch'), erst8: t(8) - 0.1, drueber8: t(8, 'darüber'),
  bsp0: t(9) - 0.2, hundert9: t(9, 'hundert'), sechsh9: t(9, 'sechshundert'), allein10: t(10) - 0.1, nicht10: t(10, 'nicht'), fahrten11: t(11) - 0.1, laptop11: t(11, 'laptop'), buecher11: t(11, 'fachbücher'), lohnen11: t(11, 'lohnen'),
  also0: t(12) - 0.2, zusammen12: t(12, 'zusammen'), erst13: t(13) - 0.1, steuern13: t(13, 'steuern'), folge14: t(14) - 0.1,
};
const ABSCHNITTE = [M.regel0, M.haken0, M.bsp0, M.also0];
const KAPITEL: Kapitel[] = [
  {ab: -1, a: 'Homeoffice:', b: '6 € pro Tag'},
  {ab: M.regel0, a: '6 € am Tag,', b: 'max. 1.260 €'},
  {ab: M.haken0, a: 'Jetzt kommt', b: 'der Haken'},
  {ab: M.bsp0, a: 'Beispiel:', b: '100 Tage'},
  {ab: M.also0, a: 'Pauschale:', b: 'so lohnt sie sich'},
];
const GRUEN = ['sechs', 'lohnen', 'zusammen', 'steuern', 'aufschreiben'];
const ROT = ['nicht', 'ohnehin', 'allein'];
const ERSATZ: Record<string, string> = {sechs: '6', zwölfhundertsechzig: '1.260', zweihundertzehn: '210', zwölfhundertdreißig: '1.230', hundert: '100', sechshundert: '600'};

const NZ: React.FC<React.ComponentProps<typeof Zahl>> = (p) => <Zahl {...p} ab={p.ab > 0.5 ? p.ab + 0.14 : p.ab} />;
const Zeit: React.FC<{s: number; a: number; b: number; x?: number; y?: number; g?: number; children: React.ReactNode}> = ({s, a, b, x = 0, y = 0, g = 1, children}) => {
  if (s < a || s > b + 0.2) return null;
  const r = weg(s, b, 0.18);
  return <g transform={`translate(${x} ${y}) scale(${1 - r})`}><Auf s={s} ab={a} g={g}>{children}</Auf></g>;
};
const Frage: React.FC<{s: number; ab: number}> = ({s, ab}) => {
  const k = rein(s, ab, 0.4);
  return k <= 0.01 ? null : <g transform={`translate(0 ${-20 * Math.sin(s * 3)}) scale(${k})`}><circle r={58} fill={F.amber} stroke={F.k} strokeWidth={6} /><text y={26} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={78} fill={F.br0}>?</text></g>;
};
const Kreuz: React.FC<{k: number; g?: number}> = ({k, g = 1}) => k <= 0 ? null : (
  <g transform={`scale(${g})`}>{[1, -1].map((a, i) => <path key={i} d={`M${-120 * a} -120 L${120 * a} 120`} stroke={FARBE.rot} strokeWidth={30} strokeLinecap="round" strokeDasharray={340} strokeDashoffset={340 * (1 - Math.min(1, Math.max(0, k * 2 - i)))} />)}</g>
);

export const Short: React.FC = () => {
  const s = useSekunde();
  const rot = lauf(s, M.nicht10, M.nicht10 + 0.3, 0, 0.4) * (1 - lauf(s, M.fahrten11, M.fahrten11 + 0.4, 0, 1));
  return (
    <AbsoluteFill style={{background: FARBE.nacht}}>
      <Grund s={s} art="leer" abschnitte={ABSCHNITTE} nacht={0.6} rot={rot} eigen={<Siedlung t={s} an={0.3 + 0.4 * lauf(s, 0, M.regel0, 0, 1)} />} />

      {/* Abschnitt 0: Zuhause, Fenster geht an: 6 € pro Tag. Kein Arbeitszimmer nötig. Frage */}
      <Szene s={s} ab={-1} bis={M.regel0}>
        <Zeit s={s} a={0.05} b={M.regel0} g={1.5}><Zuhause t={s} licht={s > M.sechs0 - 0.3 ? 1 : 0} laune={0.7} schild={s > M.sechs0 ? '+6 €' : undefined} huepf={rein(s, M.sechs0, 0.2) * (1 - rein(s, M.sechs0 + 0.6, 0.3))} /></Zeit>
        {s > M.lohnt2 && <g transform={`translate(${540 + 280} ${BODEN - 640})`}><Frage s={s} ab={M.lohnt2} /></g>}
      </Szene>
      <NZ s={s} ab={M.sechs0} bis={M.dafuer1 - 0.05} text="6 € pro Tag" unter="Homeoffice-Pauschale in der Steuererklärung" farbe={FARBE.neon} />
      <NZ s={s} ab={M.zimmer1} bis={M.lohnt2 - 0.05} text="ohne Arbeitszimmer" farbe={FARBE.neon} />
      <NZ s={s} ab={M.lohnt2} bis={M.regel0} text="lohnt sie sich?" />

      {/* Abschnitt 1, Regel: Strichliste füllt sich, echter Gesetzestext. Nicht in die Firma fahren (Auto bleibt stehen). 210 Tage */}
      <Szene s={s} ab={M.regel0} bis={M.haken0}>
        <Zeit s={s} a={M.regel0 + 0.2} b={M.hoechst3 - 0.05} x={-290} g={1.05}><Zuhause t={s} laune={0.8} /></Zeit>
        <Zeit s={s} a={M.regel0 + 0.35} b={M.hoechst3 - 0.05} x={250} g={0.85}><Strichliste n={Math.round(lauf(s, M.sechs3 - 0.3, M.hoechst3, 1, 12))} text={`${Math.round(lauf(s, M.sechs3 - 0.3, M.hoechst3, 1, 12)) * 6} €`} /></Zeit>
        <Zeit s={s} a={M.wichtig4} b={M.hoechst5 - 0.05} x={-230} g={1.3}><Zuhause t={s} laune={0.6} /></Zeit>
        <Zeit s={s} a={M.wichtig4 + 0.15} b={M.hoechst5 - 0.05} x={270} g={1.2}><Auto t={s} /><g transform="translate(0 -150)"><Kreuz k={lauf(s, M.nicht4 - 0.1, M.nicht4 + 0.5, 0, 1)} g={0.7} /></g></Zeit>
        <Zeit s={s} a={M.hoechst5} b={M.haken0} g={1.3}><Strichliste n={60} text="210 Tage × 6 € = 1.260 €" /></Zeit>
      </Szene>
      <Beleg s={s} ab={M.hoechst3 - 0.1} bis={M.wichtig4 - 0.05} bild="reels/homeoffice-pauschale/beleg-6c.png" h={343} marker={[[283, 99, 539], [135, 235, 717], [135, 270, 776]]} markerAb={M.hoechst3} markerBis={M.wichtig4 - 0.2} markerHoehe={34} grund="#EEF1F6" />
      <NZ s={s} ab={M.sechs3} bis={M.hoechst3 - 0.1} text="6 € je Tag" unter="wenn du überwiegend zu Hause arbeitest" farbe={FARBE.neon} />
      <NZ s={s} ab={M.hoechst3} bis={M.wichtig4 - 0.05} text="max. 1.260 €" unter="im Jahr" />
      <NZ s={s} ab={M.nicht4} bis={M.hoechst5 - 0.05} text="nicht ins Büro" unter="an diesem Tag nicht zum Arbeitsplatz in der Firma" farbe={FARBE.rot} />
      <NZ s={s} ab={M.zweih5} bis={M.haken0} text="210 Tage" unter="dann ist der Höchstbetrag erreicht" farbe={FARBE.neon} />

      {/* Abschnitt 2, Haken: Finanzamt rechnet ohnehin mit 1.230 € Werbungskosten (echter § 9a). Erst darüber bringt die Pauschale etwas */}
      <Szene s={s} ab={M.haken0} bis={M.bsp0}>
        <Zeit s={s} a={M.haken0 + 0.2} b={M.werbung7 - 0.1} g={1.35}><Finanzamt t={s} laune={0.3} geld={lauf(s, M.zwoelf6, M.zwoelf6 + 0.8, 0, 1)} /></Zeit>
        <Zeit s={s} a={M.erst8} b={M.bsp0} g={1.35}><Balkenpaar links={1260} rechts={1230} textL="Homeoffice" textR="1.230 €" zeige={lauf(s, M.erst8, M.erst8 + 0.6, 0, 1)} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.zwoelf6} bis={M.werbung7 - 0.1} text="1.230 €" unter="rechnet das Finanzamt ohnehin für Arbeitskosten" />
      <Beleg s={s} ab={M.werbung7 - 0.1} bis={M.erst8 - 0.05} bild="reels/homeoffice-pauschale/beleg-9a.png" h={305} marker={[[559, 118, 253], [23, 153, 556], [245, 271, 662]]} markerAb={M.werbung7} markerBis={M.erst8 - 0.2} markerHoehe={32} grund="#EEF1F6" />
      <NZ s={s} ab={M.werbung7 - 0.1} bis={M.erst8 - 0.05} text="Werbungskosten" unter="Pauschale bekommt jeder Arbeitnehmer automatisch" farbe={FARBE.neon} />
      <NZ s={s} ab={M.drueber8} bis={M.bsp0} text="erst darüber" unter="bringt die Homeoffice-Pauschale etwas" farbe={FARBE.neon} />

      {/* Abschnitt 3, Beispiel: 100 Tage = 600 € → unter der Linie. Fahrten, Laptop, Fachbücher stapeln sich drauf → darüber */}
      <Szene s={s} ab={M.bsp0} bis={M.also0}>
        <Zeit s={s} a={M.bsp0 + 0.2} b={M.allein10 - 0.05} g={1.3}><Strichliste n={Math.round(lauf(s, M.bsp0 + 0.3, M.sechsh9, 5, 60))} text="100 Tage × 6 € = 600 €" /></Zeit>
        <Zeit s={s} a={M.allein10} b={M.also0} x={-40} g={1.35}><Balkenpaar links={600} rechts={1230} textL={s > M.fahrten11 ? `${(600 + Math.round(lauf(s, M.fahrten11, M.lohnen11, 0, 800))).toLocaleString('de-DE')} €` : '600 €'} textR="1.230 €" drauf={lauf(s, M.fahrten11, M.lohnen11, 0, 800)} /></Zeit>
        {s > M.laptop11 - 0.1 && s < M.also0 + 0.2 && <g transform={`translate(${540 + 360} ${BODEN}) scale(${0.45 * rein(s, M.laptop11 - 0.1, 0.3)})`}><Laptop t={s} /></g>}
        {s > M.buecher11 - 0.1 && s < M.also0 + 0.2 && <g transform={`translate(${540 - 400} ${BODEN}) scale(${0.6 * rein(s, M.buecher11 - 0.1, 0.3)})`}><Buecher n={3} /></g>}
      </Szene>
      <NZ s={s} ab={M.sechsh9} bis={M.allein10 - 0.05} text="600 €" unter="für 100 Homeoffice-Tage" />
      <NZ s={s} ab={M.nicht10} bis={M.fahrten11 - 0.05} text="allein: nicht drüber" unter="unter 1.230 € bringt sie nichts extra" farbe={FARBE.rot} />
      <NZ s={s} ab={M.fahrten11 + 0.2} bis={M.also0} text="+ Fahrten, Laptop, Bücher" unter="dann kann es sich lohnen" farbe={FARBE.neon} />

      {/* Abschnitt 4, Rückgriff: Tage aufschreiben, alles zusammenrechnen, erst über 1.230 € wirklich Steuern sparen. Finale */}
      <Szene s={s} ab={M.also0} bis={99}>
        <Zeit s={s} a={M.also0 + 0.2} b={M.erst13 - 0.05} x={-200} g={1.05}><Strichliste n={30} /></Zeit>
        <Zeit s={s} a={M.also0 + 0.35} b={M.erst13 - 0.05} x={290} g={1.3}><Buecher n={2} /></Zeit>
        <Zeit s={s} a={M.erst13} b={M.folge14 - 0.05} g={1.35}><Balkenpaar links={1400} rechts={1230} textL="alles" textR="1.230 €" /></Zeit>
        <Zeit s={s} a={M.folge14} b={99} g={1.5}><Zuhause t={s} laune={1} huepf={0.5} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.also0 + 0.2} bis={M.erst13 - 0.05} text="Tage aufschreiben" unter="und alle Arbeitskosten zusammenrechnen" farbe={FARBE.neon} />
      <NZ s={s} ab={M.erst13} bis={M.folge14 - 0.05} text="über 1.230 €" unter="erst dann sparst du wirklich Steuern" farbe={FARBE.neon} />
      <NZ s={s} ab={M.folge14} bis={99} text="finanzneo" unter="Folge für mehr" farbe={FARBE.neon} />

      <Linie s={s} rot={rot} />
      <Quelle s={s} ab={M.regel0} bis={M.haken0} text="§ 4 Abs. 5 Satz 1 Nr. 6c EStG, gesetze-im-internet.de" />
      <Quelle s={s} ab={M.haken0} bis={M.bsp0} text="§ 9a Satz 1 Nr. 1a EStG, gesetze-im-internet.de" />
      <Quelle s={s} ab={M.bsp0} bis={M.also0} text="Rechnung: 100 × 6 € = 600 € < 1.230 €" />
      <Titel s={s} kapitel={KAPITEL} /><Untertitel s={s} worte={Z.worte} gruen={GRUEN} rot={ROT} ersatz={ERSATZ} /><Zeichen s={s} />
      <Tonspur ordner="reels/homeoffice-pauschale" worte={Z.worte} musik="reels/homeoffice-pauschale/musik.wav" pegel={1.3} />
      {ABSCHNITTE.map((a) => <Klang key={a} ab={a} n="whoosh" v={0.22} />)}
      <Klang ab={M.sechs0} n="ding" v={0.28} />
      {[0, 0.35, 0.7, 1.05].map((d) => <Klang key={d} ab={M.sechs3 + d} n="tick" v={0.18} />)}
      <Klang ab={M.nicht4} n="minus" v={0.28} />
      <Klang ab={M.zwoelf6} n="stempel" v={0.42} />
      <Klang ab={M.nicht10} n="minus" v={0.3} />
      <Klang ab={M.laptop11} n="pop" v={0.24} />
      <Klang ab={M.buecher11} n="pop" v={0.24} />
      <Klang ab={M.steuern13} n="ding" v={0.3} />
    </AbsoluteFill>
  );
};

export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: FARBE.nacht}}>
    <Grund s={3} art="leer" nacht={0.6} eigen={<Siedlung t={3} an={0.7} />} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform={`translate(300 ${BODEN}) scale(1.05)`}><Zuhause t={1} laune={0.9} schild="+6 €" /></g>
      <g transform={`translate(800 ${BODEN}) scale(0.7)`}><Strichliste n={20} /></g>
      <path d={`M0 ${BODEN}H1080`} stroke={FARBE.neon} strokeWidth={11} />
    </svg>
    <div style={{position: 'absolute', left: 70, right: 40, top: 240, fontFamily: FONT.body, fontWeight: 900, fontSize: 118, lineHeight: 1.06, letterSpacing: '-0.045em', color: FARBE.weiss}}>Homeoffice:<br /><span style={{color: FARBE.neon}}>lohnt</span> es sich?</div>
  </AbsoluteFill>
);
