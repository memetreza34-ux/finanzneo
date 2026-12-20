import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import VPI from './vpi.json';
import {FONT} from '../../../src/brand/fonts';
import {Auf, Beleg, BODEN, c, FARBE, Grund, Kapitel, Klang, lauf, Linie, LinienChart, mix, Quelle, rein, schwung, Szene, Timing, Titel, Tonspur, Untertitel, useSekunde, weg, Zahl, Zeichen, zeiten} from '../../../src/shorts/kern';
import {F, Lupe, Schwein} from '../../../src/shorts/motive';
import {Ballon, Einkaufswagen, Hunderter, IN, Klemmbrett, Oeltank, Rolltreppe, Steckdose, Wochenmarkt} from './Zeichnungen';

// SHORT „Was ist Inflation? 2,6 % erklärt“ (20.12.2026). Finanz-Erklär-Format, Stil Mix 2D, Skript „Präzise und direkt“.
// Regel: Inflation heißt: Die Preise steigen im Schnitt, und für dein Geld bekommst du dadurch weniger.
// Held: ein Hunderter mit Gesicht, der mit der Kaufkraft schrumpft. Durchlaufend: Einkaufswagen als Warenkorb und ein Preis-Ballon.
// Echte Zahlen: Destatis PM 429 vom 10.12.2026, Verbraucherpreisindex (2020 = 100) der Bundesbank-Zeitreihe BBDP1.
// Hintergrund: Wochenmarkt bei Nacht, die Preistafeln steigen mit. Eigene Musik: musik.py „ruhig“.
const {t, frames} = zeiten(Z as Timing);
export const FRAMES = frames;

const M = {
  zwei0: t(0, 'zwei'), nachr1: t(1) - 0.1, geld2: t(2) - 0.1, dein2: t(2, 'dein'),
  regel0: t(3) - 0.2, steigen3: t(3, 'steigen'), weniger3: t(3, 'weniger'),
  korb4: t(4) - 0.1, warenkorb4: t(4, 'warenkorb'), essen5: t(5, 'essen'), miete5: t(5, 'miete'), strom5: t(5, 'strom'), tanken5: t(5, 'tanken'), friseur5: t(5, 'friseur'),
  monat6: t(6) - 0.1, preise6: t(6, 'preise'), rate7: t(7) - 0.1, teurer7: t(7, 'teurer'), jahr7: t(7, 'jahr'),
  jahre0: t(8) - 0.2, zwanzig9: t(9, 'zwanzigzwanzig'), heute9: t(9, 'heute'), hundertsechs9: t(9, 'hundertsechs'),
  hunderter10: t(10) - 0.1, nur10: t(10, 'nur'), neunund10: t(10, 'neunund'),
  haken0: t(11) - 0.2, durchschnitt11: t(11, 'durchschnitt'),
  heizoel12: t(12) - 0.1, siebzig12: t(12, 'siebzig'), strom12: t(12, 'strom'), wer13: t(13) - 0.1, mehr13: t(13, 'mehr'),
  sinkt0: t(14) - 0.2, nicht14: t(14, 'nicht'), billiger14: t(14, 'billiger'), oktober15: t(15) - 0.1, hoeher15: t(15, 'höher'), langsamer15: t(15, 'langsamer'),
  also0: t(16) - 0.2, heute16: t(16, 'heute'), hundertzwei16: t(16, 'hundertzwei'),
  erspartes17: t(17) - 0.1, weniger17: t(17, 'weniger'), folge18: t(18) - 0.1,
};
const ABSCHNITTE = [M.regel0, M.jahre0, M.haken0, M.sinkt0, M.also0];
const KAPITEL: Kapitel[] = [
  {ab: -1, a: 'Inflation 2,6 %:', b: 'Was heißt das?'},
  {ab: M.regel0, a: 'Inflation', b: 'einfach erklärt'},
  {ab: M.jahre0, a: 'Seit 2020:', b: '+26 % Preise'},
  {ab: M.haken0, a: 'Jetzt kommt', b: 'der Haken'},
  {ab: M.sinkt0, a: 'Inflation sinkt.', b: 'Preise auch?'},
  {ab: M.also0, a: '2,6 % heißt', b: 'für dich'},
];
const GRUEN = ['warenkorb', 'durchschnitt', 'langsamer', 'günstiger', 'erspartes'];
const ROT = ['steigen', 'weniger', 'teurer', 'heizöl', 'nicht', 'billiger', 'siebzig'];
const ERSATZ: Record<string, string> = {zwanzigzwanzig: '2020', hundert: '100', hundertsechsundzwanzig: '126', neunundsiebzig: '79', siebzig: '70', hundertzwei: '102,'};

// Verbraucherpreisindex: Index = Monat seit Jan 2019 (2020 = 100)
const PUNKTE = (VPI as [string, number][]).map(([, v], i) => [i, v] as [number, number]);
const iDatum = (d: string) => (VPI as [string, number][]).findIndex(([x]) => x >= d);
const X_TICKS: [number, string][] = ['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'].map((j) => [iDatum(`${j}-01`), j.slice(2) === '19' ? '2019' : `'${j.slice(2)}`]);

const NZ: React.FC<React.ComponentProps<typeof Zahl>> = (p) => <Zahl {...p} ab={p.ab > 0.5 ? p.ab + 0.14 : p.ab} />;
/** Motiv sichtbar von a bis b, wächst mit Schwung aus dem Boden und schrumpft wieder */
const Zeit: React.FC<{s: number; a: number; b: number; x?: number; y?: number; g?: number; children: React.ReactNode}> = ({s, a, b, x = 0, y = 0, g = 1, children}) => {
  if (s < a || s > b + 0.2) return null;
  const r = weg(s, b, 0.18);
  return <g transform={`translate(${x} ${y}) scale(${1 - r})`}><Auf s={s} ab={a} g={g}>{children}</Auf></g>;
};
const Frage: React.FC<{s: number; ab: number}> = ({s, ab}) => {
  const k = rein(s, ab, 0.4);
  return k <= 0.01 ? null : <g transform={`translate(0 ${-20 * Math.sin(s * 3)}) scale(${k})`}><circle r={58} fill={F.amber} stroke={F.k} strokeWidth={6} /><text y={26} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={78} fill={F.br0}>?</text></g>;
};
const Pfeil: React.FC<{hoch?: boolean; farbe?: string; g?: number}> = ({hoch = true, farbe = FARBE.rot, g = 1}) => (
  <g transform={`scale(${g}) rotate(${hoch ? 180 : 0})`}><path d="M-34 -90 H34 V-10 H70 L0 70 L-70 -10 H-34Z" fill={farbe} stroke={F.k} strokeWidth={7} strokeLinejoin="round" /></g>
);

export const Short: React.FC = () => {
  const s = useSekunde();
  const hoch = lauf(s, M.zwanzig9, M.hundertsechs9 + 0.4, 0, 1);
  const heiss = lauf(s, M.siebzig12 - 0.2, M.siebzig12 + 0.4, 0, 1);
  return (
    <AbsoluteFill style={{background: FARBE.nacht}}>
      <Grund s={s} art="leer" abschnitte={ABSCHNITTE} nacht={0.6} rot={heiss * 0.35 * (1 - lauf(s, M.sinkt0 - 0.3, M.sinkt0 + 0.3, 0, 1))} eigen={<Wochenmarkt t={s} hoch={hoch} />} />

      {/* Abschnitt 0: Preis-Ballon bläst sich auf 2,6 %, echte Destatis-Meldung, dann der Hunderter mit Fragezeichen */}
      <Szene s={s} ab={-1} bis={M.nachr1}>
        <Zeit s={s} a={0.1} b={M.nachr1} g={1.15}><Ballon t={s} gross={lauf(s, M.zwei0 - 0.2, M.zwei0 + 0.8, 0.15, 0.85, (x) => schwung(x, 0))} text="Preise" /></Zeit>
      </Szene>
      <NZ s={s} ab={0} bis={M.nachr1} text="2,6 %" unter="Inflation im November 2026" farbe={FARBE.rot} />
      <Beleg s={s} ab={M.nachr1} bis={M.geld2} bild="reels/inflation/beleg-destatis.png" h={147} marker={[[538, 44, 345]]} markerAb={M.nachr1 + 0.5} markerBis={M.geld2 - 0.4} markerHoehe={26} />
      <Szene s={s} ab={M.geld2 - 0.1} bis={M.regel0}>
        <Zeit s={s} a={M.geld2} b={M.regel0} g={1.3}><Hunderter t={s} laune={0} /></Zeit>
        <g transform="translate(200 -560)"><Frage s={s} ab={M.dein2} /></g>
      </Szene>
      <NZ s={s} ab={M.dein2} bis={M.regel0} text="dein Geld?" farbe={FARBE.weiss} />

      {/* Abschnitt 1, Regel: Preise steigen (Ballon), Hunderter schrumpft. Warenkorb füllt sich Wort für Wort. Amt prüft. +2,6 % aufs Jahr */}
      <Szene s={s} ab={M.regel0} bis={M.jahre0}>
        <Zeit s={s} a={M.regel0 + 0.2} b={M.korb4 - 0.05} x={-230} g={1.15}><Hunderter t={s} kauf={1 - 0.22 * lauf(s, M.weniger3 - 0.2, M.weniger3 + 0.5, 0, 1)} laune={s > M.weniger3 ? -0.6 : 0.3} /></Zeit>
        <Zeit s={s} a={M.regel0 + 0.35} b={M.korb4 - 0.05} x={230} g={1}><Ballon t={s} gross={lauf(s, M.steigen3 - 0.1, M.steigen3 + 0.7, 0.2, 0.95, (x) => schwung(x, 0))} text="Preise" /></Zeit>
        <Zeit s={s} a={M.korb4} b={M.monat6 - 0.05} g={1.15} x={-20}><Einkaufswagen t={s} n={s < M.essen5 ? 0 : [M.essen5, M.miete5, M.strom5, M.tanken5, M.friseur5].filter((x) => s > x - 0.1).length + c((s - M.friseur5) * 3) * 0} namen={rein(s, M.essen5, 0.3)} /></Zeit>
        <Zeit s={s} a={M.monat6} b={M.rate7 - 0.05} g={1.25} x={-110}>
          <Klemmbrett haken={lauf(s, M.monat6 + 0.3, M.preise6 + 0.4, 0, 5, (x) => x)} />
          <g transform={`translate(${mix(330, 230, rein(s, M.preise6 - 0.3, 0.6))} ${-200 + 20 * Math.sin(s * 2)}) scale(0.55)`}><Lupe glanz={Math.sin(s * 2)} /></g>
        </Zeit>
        <Zeit s={s} a={M.rate7} b={M.jahre0} g={1.1} x={-30}><Einkaufswagen t={s} n={5} etikett={s > M.teurer7 ? '102,60 €' : '100 €'} etikettFarbe={s > M.teurer7 ? FARBE.rot : F.amber} wackel={c((s - M.teurer7) * 3) * (1 - c((s - M.teurer7 - 0.6) * 3))} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.steigen3} bis={M.korb4 - 0.05} text="Inflation" unter="Preise steigen, dein Geld kauft weniger" farbe={FARBE.rot} />
      <NZ s={s} ab={M.warenkorb4} bis={M.monat6 - 0.05} text="Warenkorb" unter="alles, wofür Haushalte Geld ausgeben" farbe={FARBE.neon} />
      <NZ s={s} ab={M.monat6 + 0.1} bis={M.rate7 - 0.05} text="jeden Monat" unter="Statistisches Bundesamt" />
      <NZ s={s} ab={M.teurer7} bis={M.jahre0} text="+2,6 %" unter="Warenkorb gegenüber November 2025" farbe={FARBE.rot} />

      {/* Abschnitt 2: echter Preisindex 2019–2026, Wochenmarkt-Preise steigen. 100 € (2020) → 126 € heute. Hunderter schrumpft auf 79 % */}
      <LinienChart s={s} ab={M.jahre0} bis={M.hunderter10 - 0.1} punkte={PUNKTE} bisX={lauf(s, M.jahre0 + 0.3, M.hundertsechs9 + 0.3, 0, PUNKTE.length - 1, (x) => x)} yVon={90} yBis={130} yTicks={[100, 110, 120, 130]} yText={(v) => `${v} €`} xTicks={X_TICKS} farbe={(x) => (x >= iDatum('2021-06') ? FARBE.rot : FARBE.neon)} />
      <NZ s={s} ab={M.zwanzig9 - 0.05} bis={M.heute9 - 0.05} text="100 €" unter="Preise im Jahr 2020" />
      <NZ s={s} ab={M.heute9} bis={M.hunderter10 - 0.1} text="126 €" unter="dieselben Dinge im November 2026" farbe={FARBE.rot} />
      <Szene s={s} ab={M.hunderter10 - 0.15} bis={M.haken0}>
        <Zeit s={s} a={M.hunderter10} b={M.haken0} g={1.45}>
          <g transform="translate(0 0)" opacity={0.35}><rect x={-105} y={-408} width={210} height={330} rx={16} fill="none" stroke={F.mint} strokeWidth={5} strokeDasharray="14 12" /></g>
          <Hunderter t={s} kauf={1 - 0.21 * lauf(s, M.nur10, M.neunund10 + 0.4, 0, 1)} laune={s > M.nur10 ? -0.7 : 0.4} schreck={s > M.nur10 && s < M.nur10 + 0.8 ? 0.6 : 0} />
        </Zeit>
      </Szene>
      <NZ s={s} ab={M.neunund10 - 0.1} bis={M.haken0} text="79 €" unter="so viel kauft dein Hunderter von 2020 heute" farbe={FARBE.rot} />

      {/* Abschnitt 3, Haken: Durchschnitt. Heizöltank schwitzt (+69 %), Steckdose lacht (−4 %). Wer heizt und tankt, spürt mehr */}
      <Szene s={s} ab={M.haken0} bis={M.sinkt0}>
        <Zeit s={s} a={M.haken0 + 0.25} b={M.heizoel12 - 0.05} g={1.05} x={-30}><Einkaufswagen t={s} n={5} etikett="Ø 2,6 %" /></Zeit>
        <Zeit s={s} a={M.heizoel12} b={M.sinkt0} x={-235} g={0.95}><Oeltank t={s} heiss={heiss} /></Zeit>
        <Zeit s={s} a={M.strom12 - 0.1} b={M.sinkt0} x={300} g={0.9}><Steckdose t={s} laune={0.8} /></Zeit>
        {s > M.mehr13 && <g transform={`translate(-235 ${-480 + 14 * Math.sin(s * 4)})`} opacity={rein(s, M.mehr13, 0.3)}><Pfeil farbe={FARBE.rot} g={0.7} /></g>}
      </Szene>
      <NZ s={s} ab={M.durchschnitt11} bis={M.heizoel12 - 0.05} text="Durchschnitt" unter="über alles im Warenkorb" farbe={FARBE.neon} />
      <NZ s={s} ab={M.siebzig12} bis={M.wer13 - 0.05} text="+69 %" unter="Heizöl" farbe={FARBE.rot} links={0} breite={540} groesse={170} />
      <NZ s={s} ab={M.strom12 + 0.1} bis={M.wer13 - 0.05} text="−4 %" unter="Strom" farbe={FARBE.neon} links={540} breite={540} groesse={170} />
      <NZ s={s} ab={M.mehr13} bis={M.sinkt0} text="mehr als 2,6 %" unter="wer viel heizt und tankt" farbe={FARBE.rot} />

      {/* Abschnitt 4: Rolltreppe. Inflation sinkt = die Treppe fährt langsamer, aber immer noch nach oben */}
      <Szene s={s} ab={M.sinkt0} bis={M.also0}>
        <Zeit s={s} a={M.sinkt0 + 0.2} b={M.also0} g={1.0} x={20}><Rolltreppe t={s} tempo={mix(1.4, 0.55, lauf(s, M.hoeher15, M.langsamer15 + 0.3, 0, 1))} p={0.15 + 0.07 * (s - M.sinkt0) * mix(1.4, 0.55, lauf(s, M.hoeher15, M.langsamer15 + 0.3, 0, 1))} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.nicht14} bis={M.oktober15 - 0.05} text="nicht billiger" farbe={FARBE.rot} />
      <NZ s={s} ab={M.hoeher15} bis={M.langsamer15 - 0.05} text="2,8 % → 2,6 %" unter="Oktober → November" />
      <NZ s={s} ab={M.langsamer15} bis={M.also0} text="nur langsamer" unter="die Preise steigen weiter" farbe={FARBE.neon} />

      {/* Abschnitt 5: Rückgriff. Wagen 100 € → 102,60 € in einem Jahr. Sparschwein: Zinsen unter Inflation = Hunderter schrumpft. Finale */}
      <Szene s={s} ab={M.also0} bis={99}>
        <Zeit s={s} a={M.also0 + 0.2} b={M.erspartes17 - 0.05} g={1.1} x={-30}><Einkaufswagen t={s} n={5} etikett={s > M.hundertzwei16 - 0.1 ? '102,60 €' : '100 €'} etikettFarbe={s > M.hundertzwei16 - 0.1 ? FARBE.rot : F.amber} /></Zeit>
        <Zeit s={s} a={M.erspartes17} b={99} x={-220} g={1.25}><Schwein huepf={Math.max(0, Math.sin(s * 5)) * 0.4} /></Zeit>
        <Zeit s={s} a={M.erspartes17 + 0.2} b={99} x={240} g={1.15}><Hunderter t={s} kauf={1 - 0.15 * lauf(s, M.weniger17 - 0.1, M.weniger17 + 0.8, 0, 1)} laune={s > M.folge18 ? 0.8 : -0.3} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.heute16} bis={M.hundertzwei16 - 0.05} text="100 €" unter="kostet es heute" />
      <NZ s={s} ab={M.hundertzwei16} bis={M.erspartes17 - 0.05} text="102,60 €" unter="in einem Jahr, im Schnitt" farbe={FARBE.rot} />
      <NZ s={s} ab={M.erspartes17 + 0.1} bis={M.folge18 - 0.05} text="Zinsen < 2,6 %" unter="dann kauft dein Erspartes weniger" farbe={FARBE.rot} />
      <NZ s={s} ab={M.folge18} bis={99} text="finanzneo" unter="Folge für mehr" farbe={FARBE.neon} />

      <Linie s={s} rot={heiss * 0.5 * (1 - lauf(s, M.sinkt0 - 0.3, M.sinkt0 + 0.3, 0, 1))} />
      <Quelle s={s} ab={0} bis={M.geld2} text="Quelle: Statistisches Bundesamt, PM 429 vom 10.12.2026" />
      <Quelle s={s} ab={M.teurer7} bis={M.jahre0} text="Verbraucherpreisindex, Nov 2026 gegenüber Nov 2025" />
      <Quelle s={s} ab={M.jahre0} bis={M.haken0} text="Verbraucherpreisindex (2020 = 100), Deutsche Bundesbank / Destatis" />
      <Quelle s={s} ab={M.heizoel12} bis={M.sinkt0} text="Quelle: Destatis, November 2026 gegenüber November 2025" />
      <Quelle s={s} ab={M.hoeher15} bis={M.also0} text="Quelle: Destatis, PM 429 vom 10.12.2026" />
      <Quelle s={s} ab={M.hundertzwei16} bis={M.folge18} text="Rechnung: 100 € × 1,026" />
      <Titel s={s} kapitel={KAPITEL} /><Untertitel s={s} worte={Z.worte} gruen={GRUEN} rot={ROT} ersatz={ERSATZ} /><Zeichen s={s} />
      <Tonspur ordner="reels/inflation" worte={Z.worte} musik="reels/inflation/musik.wav" pegel={1.3} />
      {ABSCHNITTE.map((a) => <Klang key={a} ab={a} n="whoosh" v={0.22} />)}
      <Klang ab={M.zwei0} n="pop" v={0.26} />
      <Klang ab={M.weniger3} n="minus" v={0.26} />
      {[M.essen5, M.miete5, M.strom5, M.tanken5, M.friseur5].map((x, i) => <Klang key={`e${i}`} ab={x} n="tick" v={0.2} />)}
      <Klang ab={M.preise6} n="ding" v={0.3} />
      <Klang ab={M.teurer7} n="stempel" v={0.42} />
      <Klang ab={M.heute9} n="minus" v={0.28} />
      <Klang ab={M.nur10} n="minus" v={0.3} />
      <Klang ab={M.siebzig12} n="stempel" v={0.44} />
      <Klang ab={M.strom12} n="pop" v={0.24} />
      <Klang ab={M.nicht14} n="stempel" v={0.42} />
      <Klang ab={M.hundertzwei16} n="ding" v={0.3} />
    </AbsoluteFill>
  );
};

export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: FARBE.nacht}}>
    <Grund s={3} art="leer" nacht={0.6} eigen={<Wochenmarkt t={3} hoch={1} />} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform={`translate(330 ${BODEN}) scale(1.45)`}><Hunderter t={1} kauf={0.79} laune={-0.7} schreck={0.5} /></g>
      <g transform={`translate(760 ${BODEN}) scale(1.05)`}><Ballon t={0} gross={1} text="Preise" /></g>
      <path d={`M0 ${BODEN}H1080`} stroke={FARBE.neon} strokeWidth={11} />
    </svg>
    <div style={{position: 'absolute', left: 70, right: 40, top: 240, fontFamily: FONT.body, fontWeight: 900, fontSize: 122, lineHeight: 1.06, letterSpacing: '-0.045em', color: FARBE.weiss}}>Inflation <span style={{color: FARBE.rot}}>2,6 %</span>:<br />Was heißt das?</div>
  </AbsoluteFill>
);

export const _farben = IN;
