import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import {FONT} from '../../../src/brand/fonts';
import {Auf, Beleg, BODEN, FARBE, Grund, Kapitel, Klang, lauf, Linie, LinienChart, Quelle, rein, Szene, Timing, Titel, Tonspur, Untertitel, useSekunde, weg, Zahl, Zeichen, zeiten} from '../../../src/shorts/kern';
import {F} from '../../../src/shorts/motive';
import {Konto} from '../reel-02_dispozins/Zeichnungen';
import {Goldi, Jahressaeulen, Muenzfamilie, Sanduhr, Schneeball, Winterhang, ZZ} from './Zeichnungen';

// SHORT „Zinseszins: Warum Geld immer schneller wächst“ (20.12.2026). Stil Mix 2D, Skript „Präzise und direkt“.
// Regel: Beim Zinseszins bekommst du Zinsen auch auf die Zinsen, die du schon bekommen hast, deshalb wächst dein Geld jedes Jahr etwas schneller.
// Held: eine Goldmünze mit Gesicht, deren Zinsen als kleine Münzen selbst wieder Kinder bekommen. Bild-Metapher: wachsender Schneeball.
// Rechnung: 10.000 € × 1,025^30 = 20.975,68 €; ohne Zinseszins 10.000 € + 30 × 250 € = 17.500 €; Zinsen im 30. Jahr 511,62 €.
// Beleg: bpb, Das Lexikon der Wirtschaft, „Zinseszins“. Hintergrund: Winterhang. Eigene Musik: musik.py „hell“.
const {t, frames} = zeiten(Z as Timing);
export const FRAMES = frames;

const M = {
  schneller0: t(0, 'schneller'), zz1: t(1, 'zinseszins'), spaeter2: t(2, 'später'),
  regel0: t(3) - 0.2, auch3: t(3, 'auch'), schon3: t(3, 'schon'), schneller3: t(3, 'schneller'), liegen4: t(4) - 0.1,
  bsp0: t(5) - 0.2, zehnt5: t(5, 'zehntausend'), zweie5: t(5, 'zweieinhalb'), erst6: t(6) - 0.1, zweih6: t(6, 'zweihundert'), zweit7: t(7) - 0.1, zehnt7: t(7, 'zehntausendzwei'),
  dreissig8: t(8) - 0.1, einund8: t(8, 'einundzwanzig'), ohne9: t(9) - 0.1, siebz9: t(9, 'siebzehn'),
  unter0: t(10) - 0.2, groesser10: t(10, 'größer'), letzt11: t(11) - 0.1, fuenfh11: t(11, 'fünfhundert'), nichts11: t(11, 'nichts'),
  haken0: t(12) - 0.2, schulden12: t(12, 'schulden'), dispo13: t(13) - 0.1, minus13: t(13, 'minus'), selbst13: t(13, 'selbst'),
  also0: t(14) - 0.2, zeit14: t(14, 'zeit'), laenger15: t(15, 'länger'), folge16: t(16) - 0.1,
};
const ABSCHNITTE = [M.regel0, M.bsp0, M.unter0, M.haken0, M.also0];
const KAPITEL: Kapitel[] = [
  {ab: -1, a: 'Zinseszins:', b: 'immer schneller'},
  {ab: M.regel0, a: 'Zinsen auf', b: 'Zinsen'},
  {ab: M.bsp0, a: '10.000 € zu 2,5 %', b: '30 Jahre lang'},
  {ab: M.unter0, a: 'Jedes Jahr', b: 'mehr Zinsen'},
  {ab: M.haken0, a: 'Jetzt kommt', b: 'der Haken'},
  {ab: M.also0, a: 'Zinseszins heißt:', b: 'Zeit zählt'},
];
const GRUEN = ['zinseszins', 'schneller', 'zeit', 'länger', 'größer', 'einundzwanzigtausend'];
const ROT = ['schulden', 'minus', 'dispo'];
const ERSATZ: Record<string, string> = {zehntausend: '10.000', zweieinhalb: '2,5', zweihundertfünfzig: '250', zehntausendzweihundertfünfzig: '10.250', dreißig: '30', einundzwanzigtausend: '21.000', siebzehntausendfünfhundert: '17.500', fünfhundert: '500'};

// Rechnung: Kontostand nach Jahr j, mit und ohne Zinseszins
const MIT: [number, number][] = new Array(31).fill(0).map((_, j) => [j, 10000 * Math.pow(1.025, j)]);
const OHNE = (j: number) => 10000 + 250 * j;
const Y0 = 9000, Y1 = 22000;
const px = (j: number) => 130 + (j / 30) * 870, py = (v: number) => BODEN - 60 - ((v - Y0) / (Y1 - Y0)) * 600;

const NZ: React.FC<React.ComponentProps<typeof Zahl>> = (p) => <Zahl {...p} ab={p.ab > 0.5 ? p.ab + 0.14 : p.ab} />;
const Zeit: React.FC<{s: number; a: number; b: number; x?: number; y?: number; g?: number; children: React.ReactNode}> = ({s, a, b, x = 0, y = 0, g = 1, children}) => {
  if (s < a || s > b + 0.2) return null;
  const r = weg(s, b, 0.18);
  return <g transform={`translate(${x} ${y}) scale(${1 - r})`}><Auf s={s} ab={a} g={g}>{children}</Auf></g>;
};

export const Short: React.FC = () => {
  const s = useSekunde();
  const rot = lauf(s, M.schulden12, M.schulden12 + 0.4, 0, 0.55) * (1 - lauf(s, M.also0, M.also0 + 0.4, 0, 1));
  const jahre = lauf(s, M.dreissig8, M.einund8 + 0.4, 0, 30);
  return (
    <AbsoluteFill style={{background: FARBE.nacht}}>
      <Grund s={s} art="leer" abschnitte={ABSCHNITTE} nacht={0.6} rot={rot} eigen={<Winterhang t={s} />} />

      {/* Abschnitt 0: Schneeball rollt den Hang herunter und wird immer größer, dann Jahres-Säulen */}
      <Szene s={s} ab={-1} bis={M.regel0}>
        <Zeit s={s} a={0.05} b={M.spaeter2 - 0.05} x={-260 + 300 * lauf(s, 0, M.spaeter2, 0, 1)}><Schneeball t={s} gross={lauf(s, 0, M.spaeter2, 0, 1)} spur={lauf(s, 0.3, M.spaeter2, 0, 1)} text={s > M.zz1 ? 'Zins' : undefined} /></Zeit>
        <Zeit s={s} a={M.spaeter2} b={M.regel0}><Jahressaeulen n={12} zeige={lauf(s, M.spaeter2, M.regel0 - 0.2, 0, 1)} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.schneller0} bis={M.zz1 - 0.05} text="immer schneller?" />
      <NZ s={s} ab={M.zz1} bis={M.spaeter2 - 0.05} text="Zinseszins" farbe={FARBE.neon} />
      <NZ s={s} ab={M.spaeter2} bis={M.regel0} text="erst langsam" unter="später jedes Jahr mehr" />

      {/* Abschnitt 1, Regel: Münze bekommt Zinsen, die Zinsen bekommen selbst Zinsen. Echter Lexikon-Eintrag */}
      <Szene s={s} ab={M.regel0} bis={M.liegen4}>
        <Zeit s={s} a={M.regel0 + 0.2} b={M.liegen4 - 0.05} g={1.05}><Muenzfamilie t={s} stufe={lauf(s, M.regel0 + 0.4, M.schneller3 + 0.4, 0, 3.2)} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.auch3} bis={M.liegen4 - 0.05} text="Zinsen auf Zinsen" farbe={FARBE.neon} />
      <Beleg s={s} ab={M.liegen4} bis={M.bsp0 - 0.05} bild="reels/zinseszins/beleg-bpb.png" h={132} marker={[[16, 8, 696], [612, 52, 252], [16, 95, 317]]} markerAb={M.liegen4 + 0.4} markerBis={M.bsp0 - 0.4} markerHoehe={30} />
      <NZ s={s} ab={M.liegen4} bis={M.bsp0 - 0.05} text="Zinsen bleiben liegen" unter="und arbeiten im nächsten Jahr mit" />

      {/* Abschnitt 2, Beispiel: 10.000 € → 250 € Zinsen → 10.250 €. Kurve 30 Jahre: rund 21.000 € gegen 17.500 € */}
      <Szene s={s} ab={M.bsp0} bis={M.dreissig8}>
        <Zeit s={s} a={M.bsp0 + 0.2} b={M.dreissig8 - 0.05} x={s > M.erst6 ? -120 : 0} g={1.1}><Goldi t={s} r={150} text={s > M.zehnt7 - 0.1 ? '10.250 €' : '10.000 €'} laune={0.8} /></Zeit>
        <Zeit s={s} a={M.zweih6} b={M.zweit7 + 0.3} x={230} g={1}><Goldi t={s + 1} r={80} text="250 €" laune={1} huepf={0.5} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.zehnt5} bis={M.erst6 - 0.05} text="10.000 € · 2,5 %" unter="Zinsen im Jahr, sie bleiben liegen" />
      <NZ s={s} ab={M.zweih6} bis={M.zweit7 - 0.05} text="+ 250 €" unter="Zinsen im ersten Jahr" farbe={FARBE.neon} />
      <NZ s={s} ab={M.zehnt7} bis={M.dreissig8 - 0.05} text="10.250 €" unter="damit rechnet die Bank im zweiten Jahr" farbe={FARBE.neon} />
      <LinienChart s={s} ab={M.dreissig8} bis={M.unter0 - 0.05} punkte={MIT} bisX={jahre} yVon={Y0} yBis={Y1} yTicks={[10000, 14000, 18000, 22000]} yText={(v) => `${v / 1000}k €`} xTicks={[[0, 'Start'], [10, '10 J.'], [20, '20 J.'], [30, '30 J.']]} farbe={() => ZZ.gold} />
      {s > M.dreissig8 + 0.2 && s < M.unter0 && <svg width={1080} height={1920} style={{position: 'absolute', opacity: rein(s, M.dreissig8 + 0.3, 0.3) * (1 - weg(s, M.unter0 - 0.25, 0.2))}}>
        <path d={`M${px(0)} ${py(OHNE(0))} L${px(jahre)} ${py(OHNE(jahre))}`} stroke={F.mint} strokeWidth={8} strokeDasharray="20 14" strokeLinecap="round" />
        {s > M.siebz9 && <text x={px(30) - 10} y={py(17500) + 50} textAnchor="end" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill={F.mint}>ohne Zinseszins</text>}
      </svg>}
      <NZ s={s} ab={M.einund8} bis={M.ohne9 - 0.05} text="≈ 21.000 €" unter="nach 30 Jahren mit Zinseszins" farbe={ZZ.gold} />
      <NZ s={s} ab={M.siebz9} bis={M.unter0 - 0.05} text="17.500 €" unter="ohne Zinseszins" farbe={F.mint} />

      {/* Abschnitt 3: 30 Säulen, jede etwas höher. Die letzte: über 500 € Zinsen, ohne eigene Einzahlung */}
      <Szene s={s} ab={M.unter0} bis={M.haken0}>
        <Zeit s={s} a={M.unter0 + 0.1} b={M.haken0}><Jahressaeulen n={30} zeige={lauf(s, M.unter0 + 0.2, M.fuenfh11, 0, 1)} /></Zeit>
        <Zeit s={s} a={M.fuenfh11} b={M.haken0} x={330} y={-470} g={0.9}><Goldi t={s} r={70} text="512 €" laune={1} huepf={0.6} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.groesser10} bis={M.letzt11 - 0.05} text="jedes Jahr mehr" farbe={FARBE.neon} />
      <NZ s={s} ab={M.fuenfh11} bis={M.haken0} text="über 500 €" unter="Zinsen im 30. Jahr, ohne Einzahlung" farbe={ZZ.gold} />

      {/* Abschnitt 4, Haken: derselbe Schneeball in Rot, aufs Minus. Konto im Dispo schwitzt */}
      <Szene s={s} ab={M.haken0} bis={M.also0}>
        <Zeit s={s} a={M.haken0 + 0.2} b={M.also0} x={-230} g={1}><Konto t={s} stand={s > M.selbst13 ? '−1.110 €' : '−1.000 €'} minus laune={-0.5} schwitz={lauf(s, M.minus13, M.selbst13 + 0.5, 0, 1)} /></Zeit>
        <Zeit s={s} a={M.schulden12} b={M.also0} x={250} g={1}><Goldi t={s} r={70 + 50 * lauf(s, M.minus13, M.selbst13 + 0.6, 0, 1)} text="Zins" rot laune={-0.6} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.schulden12} bis={M.dispo13 - 0.05} text="auch bei Schulden" farbe={FARBE.rot} />
      <NZ s={s} ab={M.minus13} bis={M.also0} text="Zinsen aufs Minus" unter="kosten danach selbst Zinsen" farbe={FARBE.rot} />

      {/* Abschnitt 5, Rückgriff: Sanduhr läuft, die Münzfamilie wächst. Finale */}
      <Szene s={s} ab={M.also0} bis={99}>
        <Zeit s={s} a={M.also0 + 0.2} b={M.folge16 - 0.05} x={-260} g={1}><Sanduhr p={lauf(s, M.also0, M.folge16, 0.1, 0.9)} /></Zeit>
        <Zeit s={s} a={M.also0 + 0.35} b={99} x={150} g={0.8}><Muenzfamilie t={s} stufe={lauf(s, M.laenger15 - 0.3, M.folge16 + 0.5, 1, 3.2)} laune={1} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.zeit14} bis={M.laenger15 - 0.05} text="Zeit" unter="zählt beim Zinseszins am meisten" farbe={FARBE.neon} />
      <NZ s={s} ab={M.laenger15} bis={M.folge16 - 0.05} text="länger = schneller" unter="Zinsen liegen lassen" farbe={FARBE.neon} />
      <NZ s={s} ab={M.folge16} bis={99} text="finanzneo" unter="Folge für mehr" farbe={FARBE.neon} />

      <Linie s={s} rot={rot} />
      <Quelle s={s} ab={M.liegen4} bis={M.bsp0} text="Quelle: bpb, Das Lexikon der Wirtschaft, „Zinseszins“" />
      <Quelle s={s} ab={M.bsp0} bis={M.haken0} text="Rechnung: 10.000 € × 1,025 hoch Jahre, Zinsen bleiben liegen" />
      <Titel s={s} kapitel={KAPITEL} /><Untertitel s={s} worte={Z.worte} gruen={GRUEN} rot={ROT} ersatz={ERSATZ} /><Zeichen s={s} />
      <Tonspur ordner="reels/zinseszins" worte={Z.worte} musik="reels/zinseszins/musik.wav" pegel={1.3} />
      {ABSCHNITTE.map((a) => <Klang key={a} ab={a} n="whoosh" v={0.22} />)}
      <Klang ab={M.zz1} n="ding" v={0.28} />
      {[0.6, 1.2, 1.8].map((d) => <Klang key={d} ab={M.regel0 + d} n="pop" v={0.2} />)}
      <Klang ab={M.zweih6} n="ding" v={0.28} />
      <Klang ab={M.einund8} n="stempel" v={0.4} />
      <Klang ab={M.fuenfh11} n="ding" v={0.3} />
      <Klang ab={M.schulden12} n="minus" v={0.3} />
      <Klang ab={M.selbst13} n="minus" v={0.28} />
      <Klang ab={M.zeit14} n="tick" v={0.24} />
    </AbsoluteFill>
  );
};

export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: FARBE.nacht}}>
    <Grund s={3} art="leer" nacht={0.6} eigen={<Winterhang t={3} />} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform={`translate(560 ${BODEN}) scale(1.15)`}><Muenzfamilie t={1} stufe={3.2} laune={1} /></g>
      <path d={`M0 ${BODEN}H1080`} stroke={FARBE.neon} strokeWidth={11} />
    </svg>
    <div style={{position: 'absolute', left: 70, right: 40, top: 240, fontFamily: FONT.body, fontWeight: 900, fontSize: 118, lineHeight: 1.06, letterSpacing: '-0.045em', color: FARBE.weiss}}>Zinsen auf<br /><span style={{color: ZZ.gold}}>Zinsen</span></div>
  </AbsoluteFill>
);
