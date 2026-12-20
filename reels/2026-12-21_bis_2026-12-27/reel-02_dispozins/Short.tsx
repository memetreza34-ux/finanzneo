import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import FEST from './festgeld.json';
import {FONT} from '../../../src/brand/fonts';
import {Auf, Beleg, BODEN, c, FARBE, Grund, Kapitel, Klang, lauf, Linie, LinienChart, mix, Quelle, rein, Szene, Timing, Titel, Tonspur, Untertitel, useSekunde, weg, Zahl, Zeichen, zahlDe, zeiten} from '../../../src/shorts/kern';
import {F, Lupe} from '../../../src/shorts/motive';
import {Beratung, DI, DispoUhr, Konto, Muenzturm, Sessel, Taxameter, Zinsviertel} from './Zeichnungen';

// SHORT „Dispozins: Wie teuer ist das Minus?“ (20.12.2026). Stil Mix 2D, Skript „Präzise und direkt“.
// Regel: Im Dispo zahlst du für jeden Euro im Minus Zinsen, im Schnitt rund elf Prozent im Jahr.
// Held: das Girokonto als Bildschirm mit Gesicht. Durchlaufend: ein Zins-Taxameter, das jeden Tag weiterzählt (1.000 € × 10,99 % / 365 ≈ 0,30 €).
// Echte Zahlen: Stiftung Warentest (18.05.2026, über Medienbericht), Bundesbank-Zinsstatistik SUD102, § 504a BGB.
// Hintergrund: Bankenviertel mit Prozent-Leuchtschriften. Eigene Musik: musik.py „spannung“.
const {t, frames} = zeiten(Z as Timing);
export const FRAMES = frames;

const M = {
  elf0: t(0, 'elf'), minus1: t(1, 'minus'), wie2: t(2) - 0.1,
  regel0: t(3) - 0.2, euro3: t(3, 'euro'), elf3: t(3, 'elf'), jahr3: t(3, 'jahr'),
  tag4: t(4) - 0.1, jeden4: t(4, 'jeden'), fehlt4: t(4, 'fehlt'),
  tausend5: t(5) - 0.1, minus5: t(5, 'minus'), jahr5: t(5, 'jahr'), dann6: t(6) - 0.1, hundertzehn6: t(6, 'hundertzehn'),
  fest0: t(7) - 0.2, zweieinhalb7: t(7, 'zweieinhalb'), vier8: t(8) - 0.1, vierfache8: t(8, 'vierfache'), manche9: t(9) - 0.1, fuenfzehn9: t(9, 'fünfzehn'),
  haken0: t(10) - 0.2, eigenes10: t(10, 'eigenes'), deshalb11: t(11) - 0.1, monatelang11: t(11, 'monatelang'), laufen11: t(11, 'laufen'),
  gesetz0: t(12) - 0.2, nutzt13: t(13) - 0.1, sechs13: t(13, 'sechs'), viertel13: t(13, 'viertel'), beratung13: t(13, 'beratung'), dort14: t(14) - 0.1, guenstiger14: t(14, 'günstiger'),
  also0: t(15) - 0.2, kurze15: t(15, 'kurze'), monate15: t(15, 'monate'), preis16: t(16) - 0.1, preisverz16: t(16, 'preisverzeichnis'), folge17: t(17) - 0.1,
};
const ABSCHNITTE = [M.regel0, M.fest0, M.haken0, M.gesetz0, M.also0];
const KAPITEL: Kapitel[] = [
  {ab: -1, a: 'Dispozins:', b: 'Was kostet Minus?'},
  {ab: M.regel0, a: 'Im Dispo zahlst', b: 'du jeden Tag'},
  {ab: M.fest0, a: 'Zum Vergleich:', b: 'Festgeld'},
  {ab: M.haken0, a: 'Jetzt kommt', b: 'der Haken'},
  {ab: M.gesetz0, a: 'Das Gesetz sagt:', b: 'Beratung'},
  {ab: M.also0, a: 'Dispo heißt:', b: 'nur kurz'},
];
const GRUEN = ['festgeld', 'beratung', 'günstigere', 'preisverzeichnis', 'kurze'];
const ROT = ['minus', 'dispozins', 'vierfache', 'fünfzehn', 'monatelang', 'weiter', 'zinsen'];
const ERSATZ: Record<string, string> = {elf: '11', tausend: '1.000', hundertzehn: '110', fünfzehn: '15', sechs: '6'};

// Festgeld-Zinsen (Bundesbank SUD102): Index = Monat seit Jan 2015
const PUNKTE = (FEST as [string, number][]).map(([, v], i) => [i, v] as [number, number]);
const iDatum = (d: string) => (FEST as [string, number][]).findIndex(([x]) => x >= d);
const X_TICKS: [number, string][] = ['2015', '2018', '2021', '2024', '2026'].map((j) => [iDatum(`${j}-01`), j]);

const NZ: React.FC<React.ComponentProps<typeof Zahl>> = (p) => <Zahl {...p} ab={p.ab > 0.5 ? p.ab + 0.14 : p.ab} />;
const Zeit: React.FC<{s: number; a: number; b: number; x?: number; y?: number; g?: number; children: React.ReactNode}> = ({s, a, b, x = 0, y = 0, g = 1, children}) => {
  if (s < a || s > b + 0.2) return null;
  const r = weg(s, b, 0.18);
  return <g transform={`translate(${x} ${y}) scale(${1 - r})`}><Auf s={s} ab={a} g={g}>{children}</Auf></g>;
};
/** Zinsen bei 1.000 € Minus und 10,99 %: pro Tag rund 0,30 € */
const euro = (tage: number) => `${zahlDe(tage * 1000 * 0.1099 / 365, 2)} €`;
const Preisliste: React.FC<{zeilen: number}> = ({zeilen}) => (
  <g>
    <rect x={-210} y={-560} width={420} height={560} rx={18} fill={DI.papier} stroke={F.k} strokeWidth={6} />
    <rect x={-210} y={-560} width={420} height={90} rx={18} fill={F.d3} stroke={F.k} strokeWidth={6} />
    <text y={-500} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill={F.hell}>Preisverzeichnis</text>
    {['Kontoführung', 'Girocard', 'Dispozins', 'Überweisung', 'Auszug'].slice(0, zeilen).map((n, i) => (
      <g key={n} transform={`translate(0 ${-410 + i * 76})`}>
        {n === 'Dispozins' && <rect x={-196} y={-44} width={392} height={62} rx={8} fill="rgba(44,240,143,0.45)" />}
        <text x={-180} fontFamily={FONT.body} fontWeight={800} fontSize={30} fill={F.k}>{n}</text>
        <text x={180} textAnchor="end" fontFamily={FONT.body} fontWeight={900} fontSize={30} fill={n === 'Dispozins' ? FARBE.rot : F.k}>{n === 'Dispozins' ? '… %' : '…'}</text>
      </g>
    ))}
  </g>
);

export const Short: React.FC = () => {
  const s = useSekunde();
  const tage = s < M.tag4 ? 0 : s < M.dann6 ? Math.floor(lauf(s, M.jeden4, M.jahr5 + 0.3, 1, 200, (x) => x)) : Math.floor(lauf(s, M.dann6, M.hundertzehn6 + 0.2, 200, 365, (x) => x));
  const rot = Math.max(lauf(s, M.minus1, M.minus1 + 0.4, 0, 0.5) * (1 - lauf(s, M.regel0, M.regel0 + 0.4, 0, 1)), lauf(s, M.fuenfzehn9, M.fuenfzehn9 + 0.3, 0, 0.6) * (1 - lauf(s, M.haken0, M.haken0 + 0.4, 0, 1)), lauf(s, M.monatelang11, M.monatelang11 + 0.5, 0, 0.6) * (1 - lauf(s, M.gesetz0, M.gesetz0 + 0.4, 0, 1)));
  return (
    <AbsoluteFill style={{background: FARBE.nacht}}>
      <Grund s={s} art="leer" abschnitte={ABSCHNITTE} nacht={0.7} rot={rot * 0.8} eigen={<Zinsviertel t={s} rot={rot} />} />

      {/* Abschnitt 0: Konto rutscht ins Minus, Taxameter mit Fragezeichen */}
      <Szene s={s} ab={-1} bis={M.regel0}>
        <Zeit s={s} a={0.1} b={M.wie2 - 0.05} g={1.35}><Konto t={s} stand={s > M.minus1 ? '−1.000 €' : '+250 €'} minus={s > M.minus1} laune={s > M.minus1 ? -0.6 : 0.6} schreck={s > M.minus1 && s < M.minus1 + 0.9 ? 0.7 : 0} /></Zeit>
        <Zeit s={s} a={M.wie2} b={M.regel0} x={-230} g={1.05}><Konto t={s} stand="−1.000 €" minus laune={-0.3} /></Zeit>
        <Zeit s={s} a={M.wie2 + 0.15} b={M.regel0} x={250} g={1.2}><Taxameter t={s} zaehler="?,?? €" laeuft={0} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.elf0} bis={M.minus1 - 0.05} text="≈ 11 %" unter="Dispozins im Schnitt" farbe={FARBE.rot} />
      <NZ s={s} ab={M.minus1} bis={M.wie2 - 0.05} text="Minus" unter="dein Girokonto unter null" farbe={FARBE.rot} />
      <NZ s={s} ab={M.wie2} bis={M.regel0} text="wie viel €?" />

      {/* Abschnitt 1, Regel: Taxameter läuft, jeden Tag rund 30 Cent auf 1.000 € Minus, nach einem Jahr rund 110 € */}
      <Szene s={s} ab={M.regel0} bis={M.fest0}>
        <Zeit s={s} a={M.regel0 + 0.2} b={M.fest0} x={-240} g={1.05}><Konto t={s} stand="−1.000 €" minus laune={s > M.hundertzehn6 ? -0.8 : -0.2} schwitz={lauf(s, M.dann6, M.hundertzehn6, 0, 1)} /></Zeit>
        <Zeit s={s} a={M.regel0 + 0.35} b={M.fest0} x={250} g={1.25}><Taxameter t={s} zaehler={s < M.tag4 ? '0,00 €' : euro(tage)} laeuft={rein(s, M.elf3, 0.5)} zeile={s < M.tag4 ? 'Tarif 11 %' : `Tag ${tage}`} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.elf3} bis={M.tag4 - 0.05} text="11 % im Jahr" unter="auf jeden Euro im Minus" farbe={FARBE.rot} />
      <NZ s={s} ab={M.jeden4} bis={M.tausend5 - 0.05} text="jeden Tag" unter="bei 1.000 € Minus rund 30 Cent" />
      <NZ s={s} ab={M.minus5} bis={M.dann6 - 0.05} text="−1.000 €" unter="ein ganzes Jahr lang" farbe={FARBE.rot} />
      <NZ s={s} ab={M.hundertzehn6} bis={M.fest0} text="≈ 110 €" unter="Zinsen nach einem Jahr" farbe={FARBE.rot} />

      {/* Abschnitt 2: echte Festgeld-Zinsen (Bundesbank), gestrichelt der Dispo. Münztürme 2,5 gegen 11, dann 15 */}
      <LinienChart s={s} ab={M.fest0} bis={M.vier8 - 0.1} punkte={PUNKTE} bisX={lauf(s, M.fest0 + 0.2, M.zweieinhalb7 + 0.3, 0, PUNKTE.length - 1, (x) => x)} yVon={-1} yBis={12} yTicks={[0, 4, 8, 12]} yText={(v) => `${v} %`} xTicks={X_TICKS} />
      {s > M.fest0 + 0.3 && s < M.vier8 && <svg width={1080} height={1920} style={{position: 'absolute', opacity: rein(s, M.fest0 + 0.4, 0.4) * (1 - weg(s, M.vier8 - 0.2, 0.2))}}>
        <path d={`M130 ${BODEN - 60 - (11.99 / 13) * 600}H1000`} stroke={FARBE.rot} strokeWidth={7} strokeDasharray="22 16" />
        <text x={1000} y={BODEN - 60 - (11.99 / 13) * 600 - 18} textAnchor="end" fontFamily={FONT.body} fontWeight={900} fontSize={32} fill={FARBE.rot}>Dispo ≈ 11 %</text>
      </svg>}
      <NZ s={s} ab={M.zweieinhalb7} bis={M.vier8 - 0.1} text="2,5 %" unter="Zinsen fürs Festgeld (bis 1 Jahr)" farbe={FARBE.neon} />
      <Szene s={s} ab={M.vier8 - 0.15} bis={M.haken0}>
        <Zeit s={s} a={M.vier8} b={M.haken0} x={-260} g={1}><Muenzturm n={3} farbe={F.h} text="Festgeld 2,5 %" zeige={rein(s, M.vier8, 0.5)} /></Zeit>
        <Zeit s={s} a={M.vier8 + 0.1} b={M.haken0} x={30} g={1}><Muenzturm n={13} farbe={DI.taxi} text="Dispo 11 %" zeige={lauf(s, M.vier8 + 0.1, M.vierfache8 + 0.3, 0, 1)} /></Zeit>
        <Zeit s={s} a={M.manche9} b={M.haken0} x={300} g={1}><Muenzturm n={18} farbe={FARBE.rot} text="bis 15,4 %" zeige={lauf(s, M.manche9, M.fuenfzehn9 + 0.3, 0, 1)} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.vierfache8} bis={M.manche9 - 0.05} text="über 4 ×" unter="so viel Zins fürs Minus wie fürs Festgeld" farbe={FARBE.rot} />
      <NZ s={s} ab={M.fuenfzehn9} bis={M.haken0} text="15,39 %" unter="teuerster Dispo im Test" farbe={FARBE.rot} />

      {/* Abschnitt 3, Haken: Konto sitzt bequem im Sessel im Minus, daneben läuft das Taxameter weiter, Monat für Monat */}
      <Szene s={s} ab={M.haken0} bis={M.gesetz0}>
        <Zeit s={s} a={M.haken0 + 0.2} b={M.gesetz0} x={-150} g={1.05}><Sessel wipp={Math.sin(s * 1.5)}><Konto t={s} stand="−1.000 €" minus sitzt laune={s > M.monatelang11 ? 0.1 : 0.9} /></Sessel></Zeit>
        <Zeit s={s} a={M.deshalb11} b={M.gesetz0} x={340} g={1.0}><Taxameter t={s} zaehler={euro(Math.floor(lauf(s, M.deshalb11, M.laufen11 + 0.6, 30, 180, (x) => x)))} zeile={`Monat ${Math.floor(lauf(s, M.deshalb11, M.laufen11 + 0.6, 1, 6, (x) => x))}`} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.eigenes10} bis={M.deshalb11 - 0.05} text="nicht dein Geld" unter="sondern ein Kredit der Bank" farbe={FARBE.rot} />
      <NZ s={s} ab={M.monatelang11} bis={M.gesetz0} text="monatelang" unter="die Zinsen laufen jeden Tag" farbe={FARBE.rot} />

      {/* Abschnitt 4: echter Gesetzestext § 504a BGB, Dispo-Uhr über 75 % sechs Monate lang, dann Beratungstisch */}
      <Beleg s={s} ab={M.gesetz0} bis={M.nutzt13 - 0.05} bild="reels/dispozins/beleg-504a.png" w={960} h={208} marker={[[551, 75, 396], [23, 109, 503], [579, 143, 340]]} markerAb={M.gesetz0 + 0.5} markerBis={M.nutzt13 - 0.4} markerHoehe={34} grund="#EEF1F6" />
      <Szene s={s} ab={M.nutzt13 - 0.15} bis={M.also0}>
        <Zeit s={s} a={M.nutzt13} b={M.beratung13 - 0.05} g={1.3}><DispoUhr voll={lauf(s, M.nutzt13 + 0.2, M.viertel13 + 0.3, 0.2, 0.86)} monat={Math.floor(lauf(s, M.sechs13 - 0.2, M.viertel13, 0, 6.99, (x) => x))} /></Zeit>
        <Zeit s={s} a={M.beratung13} b={M.also0} g={1.2}><Beratung t={s} text={s > M.guenstiger14 ? 'günstiger raus?' : 'Beratung'} blase={rein(s, M.beratung13 + 0.2, 0.4)} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.gesetz0} bis={M.nutzt13 - 0.05} text="§ 504a BGB" />
      <NZ s={s} ab={M.sechs13} bis={M.beratung13 - 0.05} text="6 Monate > 75 %" unter="deines Dispos genutzt" farbe={FARBE.rot} />
      <NZ s={s} ab={M.beratung13} bis={M.also0} text="Beratung" unter="muss die Bank dir anbieten" farbe={FARBE.neon} />

      {/* Abschnitt 5: kurze Lücke ja (Taxameter-Fahne hoch), Monate nein; Preisverzeichnis mit Lupe; Finale */}
      <Szene s={s} ab={M.also0} bis={99}>
        <Zeit s={s} a={M.also0 + 0.2} b={M.preis16 - 0.05} x={-230} g={1.05}><Konto t={s} stand={s > M.monate15 ? '+40 €' : '−80 €'} minus={s < M.monate15} laune={0.8} /></Zeit>
        <Zeit s={s} a={M.also0 + 0.3} b={M.preis16 - 0.05} x={250} g={1.1}><Taxameter t={s} zaehler={s > M.monate15 ? '0,00 €' : '0,02 €'} laeuft={1 - rein(s, M.monate15, 0.5)} zeile={s > M.monate15 ? 'aus' : 'Tag 1'} /></Zeit>
        <Zeit s={s} a={M.preis16} b={M.folge17 - 0.05} g={1.15}><Preisliste zeilen={Math.floor(lauf(s, M.preis16 + 0.1, M.preisverz16 + 0.3, 0, 5, (x) => x))} /><g transform={`translate(${mix(320, 150, rein(s, M.preisverz16, 0.6))} -260) scale(0.5)`}><Lupe glanz={Math.sin(s * 2)} /></g></Zeit>
        <Zeit s={s} a={M.folge17} b={99} g={1.3}><Konto t={s} stand="+40 €" laune={1} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.kurze15} bis={M.monate15 - 0.05} text="kurz: ja" farbe={FARBE.neon} />
      <NZ s={s} ab={M.monate15} bis={M.preis16 - 0.05} text="Monate: nein" farbe={FARBE.rot} />
      <NZ s={s} ab={M.preisverz16} bis={M.folge17 - 0.05} text="Preisverzeichnis" unter="dort steht dein Dispozins" farbe={FARBE.neon} />
      <NZ s={s} ab={M.folge17} bis={99} text="finanzneo" unter="Folge für mehr" farbe={FARBE.neon} />

      <Linie s={s} rot={rot} />
      <Quelle s={s} ab={0} bis={M.wie2} text="Stiftung Warentest, Stichtag 18.05.2026: Ø 10,99 %" />
      <Quelle s={s} ab={M.tag4} bis={M.fest0} text="Rechnung: 1.000 € × 10,99 % (Warentest-Schnitt)" />
      <Quelle s={s} ab={M.fest0} bis={M.vier8 - 0.1} text="Festgeld bis 1 Jahr, Neugeschäft: Deutsche Bundesbank, Okt. 2026" />
      <Quelle s={s} ab={M.manche9} bis={M.haken0} text="Stiftung Warentest, Stichtag 18.05.2026" />
      <Quelle s={s} ab={M.gesetz0} bis={M.also0} text="§ 504a BGB, gesetze-im-internet.de" />
      <Titel s={s} kapitel={KAPITEL} /><Untertitel s={s} worte={Z.worte} gruen={GRUEN} rot={ROT} ersatz={ERSATZ} /><Zeichen s={s} />
      <Tonspur ordner="reels/dispozins" worte={Z.worte} musik="reels/dispozins/musik.wav" pegel={1.3} />
      {ABSCHNITTE.map((a) => <Klang key={a} ab={a} n="whoosh" v={0.22} />)}
      <Klang ab={M.minus1} n="minus" v={0.3} />
      {new Array(8).fill(0).map((_, i) => <Klang key={`t${i}`} ab={M.jeden4 + i * 0.3} n="tick" v={0.14} />)}
      <Klang ab={M.hundertzehn6} n="stempel" v={0.44} />
      <Klang ab={M.zweieinhalb7} n="ding" v={0.28} />
      <Klang ab={M.vierfache8} n="pop" v={0.26} />
      <Klang ab={M.fuenfzehn9} n="minus" v={0.3} />
      <Klang ab={M.monatelang11} n="minus" v={0.28} />
      <Klang ab={M.beratung13} n="ding" v={0.32} />
      <Klang ab={M.monate15} n="stempel" v={0.4} />
    </AbsoluteFill>
  );
};

export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: FARBE.nacht}}>
    <Grund s={3} art="leer" nacht={0.7} rot={0.4} eigen={<Zinsviertel t={3} rot={1} />} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform={`translate(330 ${BODEN}) scale(1.4)`}><Konto t={1} stand="−1.000 €" minus laune={-0.7} schreck={0.6} schwitz={1} /></g>
      <g transform={`translate(800 ${BODEN}) scale(1.35)`}><Taxameter t={0.2} zaehler="109,90 €" zeile="1 Jahr" /></g>
      <path d={`M0 ${BODEN}H1080`} stroke={FARBE.rot} strokeWidth={11} />
    </svg>
    <div style={{position: 'absolute', left: 70, right: 40, top: 240, fontFamily: FONT.body, fontWeight: 900, fontSize: 118, lineHeight: 1.06, letterSpacing: '-0.045em', color: FARBE.weiss}}>Dispo: <span style={{color: FARBE.rot}}>110 €</span><br />für 1.000 € Minus</div>
  </AbsoluteFill>
);

export const _c = c;
