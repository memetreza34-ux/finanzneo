import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import {FONT} from '../../../src/brand/fonts';
import {Auf, Beleg, BODEN, FARBE, Grund, Kapitel, Klang, lauf, Linie, Quelle, rein, Szene, Timing, Titel, Tonspur, Untertitel, useSekunde, weg, Zahl, Zeichen, zeiten} from '../../../src/shorts/kern';
import {F, Feuerwerk, Laden, Richterhammer, Schein} from '../../../src/shorts/motive';
import {Gutschi, Schlange, Schublade, Stube, Tanne, Zeitstrahl} from './Zeichnungen';

// SHORT „Gutschein geschenkt: Wie lange gilt er?“ (20.12.2026). Stil Mix 2D, Skript „Präzise und direkt“.
// Regel: Ein gekaufter Gutschein gilt in der Regel drei Jahre, gezählt ab dem Ende des Jahres, in dem er gekauft wurde.
// Held: eine Gutschein-Karte mit Gesicht und Schleife. Durchlaufend: Zeitstrahl 2026 → 2029, der erst an Silvester startet.
// Echte Quellen: §§ 195, 199 Abs. 1 BGB (gesetze-im-internet.de); Verbraucherzentrale zu Gutscheinen (u. a. OLG München, 1 Jahr unwirksam).
// Hintergrund: Wohnzimmer-Fenster mit Lichterkette. Eigene Musik: musik.py „ruhig“.
const {t, frames} = zeiten(Z as Timing);
export const FRAMES = frames;

const M = {
  gutschein0: t(0, 'gutschein'), baum0: t(0, 'weihnachtsbaum'), oft1: t(1) - 0.1, monate1: t(1, 'monatelang'), schub1: t(1, 'schublade'), lange2: t(2, 'lange'),
  regel0: t(3) - 0.2, drei3: t(3, 'drei'), ende3: t(3, 'ende'), gekauft3: t(3, 'wurde'),
  verj4: t(4) - 0.1, gesetz4: t(4, 'gesetzbuch'), datum5: t(5, 'datum'), frist5: t(5, 'frist'),
  bsp0: t(6) - 0.2, dez6: t(6, 'dezember'), drei7: t(7) - 0.1, jahresende7: t(7, 'jahresende'), also8: t(8) - 0.1, zwneun8: t(8, 'zwanzigneun'),
  jahr0: t(9) - 0.2, draufsteht9: t(9, 'draufsteht'), gerichte10: t(10, 'gerichte'), unwirksam10: t(10, 'unwirksam'),
  haken0: t(11) - 0.2, pleite11: t(11, 'pleite'), verloren11: t(11, 'verloren'), hinten12: t(12) - 0.1, wollen12: t(12, 'wollen'), bargeld13: t(13) - 0.1, nicht13: t(13, 'nicht'),
  also0: t(14) - 0.2, silvester14: t(14, 'silvester'), bald14: t(14, 'bald'), folge15: t(15) - 0.1,
};
const ABSCHNITTE = [M.regel0, M.bsp0, M.jahr0, M.haken0, M.also0];
const KAPITEL: Kapitel[] = [
  {ab: -1, a: 'Gutschein:', b: 'Wie lange gilt er?'},
  {ab: M.regel0, a: '3 Jahre', b: 'ab Silvester'},
  {ab: M.bsp0, a: 'Gekauft im', b: 'Dezember 2026'},
  {ab: M.jahr0, a: 'Nur 1 Jahr', b: 'aufgedruckt?'},
  {ab: M.haken0, a: 'Jetzt kommt', b: 'der Haken'},
  {ab: M.also0, a: 'Gutschein:', b: 'bald einlösen'},
];
const GRUEN = ['drei', 'jahresende', 'silvester', 'unwirksam', 'einlösen'];
const ROT = ['pleite', 'verloren', 'hinten', 'bargeld'];
const ERSATZ: Record<string, string> = {drei: '3', zwanzigsechsundzwanzig: '2026', zwanzigneunundzwanzig: '2029'};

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
  <g transform={`scale(${g})`} opacity={Math.min(1, k * 2)}>{[[-1, 1], [1, 1]].map(([a], i) => <path key={i} d={`M${-120 * a} -120 L${120 * a} 120`} stroke={FARBE.rot} strokeWidth={30} strokeLinecap="round" strokeDasharray={340} strokeDashoffset={340 * (1 - Math.min(1, Math.max(0, k * 2 - i)))} />)}</g>
);

export const Short: React.FC = () => {
  const s = useSekunde();
  const rot = lauf(s, M.pleite11, M.pleite11 + 0.4, 0, 0.5) * (1 - lauf(s, M.also0, M.also0 + 0.4, 0, 1));
  return (
    <AbsoluteFill style={{background: FARBE.nacht}}>
      <Grund s={s} art="leer" abschnitte={ABSCHNITTE} nacht={0.6} rot={rot} eigen={<Stube t={s} />} />

      {/* Abschnitt 0: Gutschein unterm Weihnachtsbaum, dann verstaubt in der Schublade, Frage */}
      <Szene s={s} ab={-1} bis={M.regel0}>
        <Zeit s={s} a={0.05} b={M.oft1 - 0.05} x={-250} g={0.95}><Tanne t={s} /></Zeit>
        <Zeit s={s} a={0.25} b={M.oft1 - 0.05} x={190} g={1.1}><Gutschi t={s} laune={1} huepf={rein(s, M.gutschein0, 0.3) * (1 - rein(s, M.gutschein0 + 0.8, 0.3))} /></Zeit>
        <Zeit s={s} a={M.oft1} b={M.regel0} g={1.1}><Schublade auf={1 - lauf(s, M.schub1, M.schub1 + 0.6, 0, 1) + lauf(s, M.lange2, M.lange2 + 0.5, 0, 1)} staub={lauf(s, M.monate1, M.lange2, 0, 1)}><g transform="scale(0.6)"><Gutschi t={s} laune={s > M.monate1 ? -0.3 : 0.6} /></g></Schublade></Zeit>
        {s > M.lange2 && <g transform={`translate(${540 + 300} ${BODEN - 640})`}><Frage s={s} ab={M.lange2} /></g>}
      </Szene>
      <NZ s={s} ab={M.gutschein0} bis={M.oft1 - 0.05} text="Gutschein" unter="unterm Weihnachtsbaum" farbe={FARBE.neon} />
      <NZ s={s} ab={M.monate1} bis={M.lange2 - 0.05} text="monatelang" unter="in der Schublade" />
      <NZ s={s} ab={M.lange2} bis={M.regel0} text="wie lange?" />

      {/* Abschnitt 1, Regel: Zeitstrahl, 3 Jahre ab Jahresende. Echter Gesetzestext §§ 195, 199 BGB */}
      <Szene s={s} ab={M.regel0} bis={M.verj4}>
        <Zeit s={s} a={M.regel0 + 0.2} b={M.verj4 - 0.05} g={1}><Zeitstrahl p={lauf(s, M.drei3, M.gekauft3 + 0.4, 0, 1)} markiert={s > M.ende3 ? 0 : -1} /></Zeit>
        <Zeit s={s} a={M.regel0 + 0.35} b={M.verj4 - 0.05} g={1}><g transform={`translate(${-390 + 780 * lauf(s, M.drei3, M.gekauft3 + 0.4, 0, 1)} -330) scale(0.62)`}><Gutschi t={s} laune={0.8} huepf={0.5} /></g></Zeit>
      </Szene>
      <NZ s={s} ab={M.drei3} bis={M.verj4 - 0.05} text="3 Jahre" unter="ab Ende des Kaufjahres" farbe={FARBE.neon} />
      <Beleg s={s} ab={M.verj4} bis={M.bsp0 - 0.05} bild="reels/gutschein-3-jahre/beleg-verjaehrung.png" h={310} marker={[[473, 82, 257], [595, 238, 276], [23, 273, 200]]} markerAb={M.verj4 + 0.4} markerBis={M.bsp0 - 0.4} markerHoehe={30} grund="#EEF1F6" />
      <NZ s={s} ab={M.verj4} bis={M.datum5 - 0.05} text="Verjährung" unter="Bürgerliches Gesetzbuch" />
      <NZ s={s} ab={M.datum5} bis={M.bsp0 - 0.05} text="kein Datum drauf?" unter="dann gilt genau diese Frist" farbe={FARBE.neon} />

      {/* Abschnitt 2, Beispiel: gekauft Dez. 2026, die Frist startet an Silvester, gültig bis Ende 2029 */}
      <Szene s={s} ab={M.bsp0} bis={M.jahr0}>
        <Zeit s={s} a={M.bsp0 + 0.2} b={M.drei7 - 0.05} g={1.2}><Gutschi t={s} datum="gekauft 12/2026" laune={0.8} /></Zeit>
        <Zeit s={s} a={M.drei7} b={M.jahr0} g={1}><Zeitstrahl p={lauf(s, M.jahresende7, M.zwneun8 + 0.4, 0, 1)} markiert={s > M.zwneun8 - 0.1 ? 3 : 0} /></Zeit>
        <Zeit s={s} a={M.drei7 + 0.15} b={M.jahr0} g={1}><g transform={`translate(${-390 + 780 * lauf(s, M.jahresende7, M.zwneun8 + 0.4, 0, 1)} -330) scale(0.62)`}><Gutschi t={s} datum="gekauft 12/2026" laune={0.9} huepf={0.5} /></g></Zeit>
        {s > M.jahresende7 && s < M.also8 + 0.3 && <g transform={`translate(${540 - 260} ${BODEN - 560})`}><Feuerwerk k={lauf(s, M.jahresende7, M.jahresende7 + 1.2, 0, 1)} /></g>}
      </Szene>
      <NZ s={s} ab={M.dez6} bis={M.drei7 - 0.05} text="Dezember 2026" unter="Gutschein gekauft" />
      <NZ s={s} ab={M.jahresende7} bis={M.also8 - 0.05} text="Start: 31.12." unter="die 3 Jahre beginnen erst an Silvester" farbe={FARBE.neon} />
      <NZ s={s} ab={M.zwneun8} bis={M.jahr0} text="bis 31.12.2029" unter="kannst du ihn einlösen" farbe={FARBE.neon} />

      {/* Abschnitt 3: Gutschein mit „gültig 1 Jahr“ — Gericht: zu kurz, unwirksam */}
      <Szene s={s} ab={M.jahr0} bis={M.haken0}>
        <Zeit s={s} a={M.jahr0 + 0.2} b={M.haken0} x={s > M.gerichte10 - 0.1 ? -170 : 0} g={1.05}><Gutschi t={s} datum="gültig 1 Jahr" laune={s > M.unwirksam10 ? 0.9 : -0.2} schreck={s < M.gerichte10 ? 0.4 : 0} /></Zeit>
        <Zeit s={s} a={M.gerichte10} b={M.haken0} x={300} y={-80} g={1}><Richterhammer schlag={lauf(s, M.unwirksam10 - 0.3, M.unwirksam10 + 0.1, 0, 1)} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.draufsteht9} bis={M.gerichte10 - 0.05} text="nur 1 Jahr?" farbe={FARBE.rot} />
      <NZ s={s} ab={M.unwirksam10} bis={M.haken0} text="unwirksam" unter="so urteilten Gerichte bei gekauften Gutscheinen" farbe={FARBE.neon} />

      {/* Abschnitt 4, Haken: Laden pleite, Gutschein stellt sich hinten an. Kein Bargeld statt Ware */}
      <Szene s={s} ab={M.haken0} bis={M.also0}>
        <Zeit s={s} a={M.haken0 + 0.2} b={M.hinten12 - 0.05} x={-180} g={1}><Laden t={s} tuer={0} schild={s > M.pleite11 - 0.1 ? 'PLEITE' : 'OFFEN'} rot={lauf(s, M.pleite11, M.pleite11 + 0.4, 0, 1)} licht={1 - lauf(s, M.pleite11, M.pleite11 + 0.5, 0, 0.7)} pulli={false} /></Zeit>
        <Zeit s={s} a={M.haken0 + 0.35} b={M.hinten12 - 0.05} x={280} g={0.8}><Gutschi t={s} laune={-0.7} schreck={s > M.pleite11 ? 0.7 : 0} grau={lauf(s, M.verloren11, M.verloren11 + 0.5, 0, 1)} /></Zeit>
        <Zeit s={s} a={M.hinten12} b={M.bargeld13 - 0.05} x={-60} g={0.9}><Schlange t={s} n={5} zeige={lauf(s, M.hinten12, M.wollen12, 0, 1)} /></Zeit>
        <Zeit s={s} a={M.hinten12 + 0.3} b={M.bargeld13 - 0.05} x={400} g={0.5}><Gutschi t={s} laune={-0.5} /></Zeit>
        <Zeit s={s} a={M.bargeld13} b={M.also0} x={-200} g={0.8}><Gutschi t={s} laune={-0.2} /></Zeit>
        <Zeit s={s} a={M.bargeld13 + 0.2} b={M.also0} x={260} y={-240} g={1.4}><Schein wert="50" /><g transform="translate(0 -40)"><Kreuz k={lauf(s, M.nicht13 - 0.2, M.nicht13 + 0.4, 0, 1)} g={0.7} /></g></Zeit>
      </Szene>
      <NZ s={s} ab={M.pleite11} bis={M.hinten12 - 0.05} text="Laden pleite" unter="Gutschein meist verloren" farbe={FARBE.rot} />
      <NZ s={s} ab={M.hinten12} bis={M.bargeld13 - 0.05} text="hinten anstellen" unter="wie alle, die noch Geld wollen" farbe={FARBE.rot} />
      <NZ s={s} ab={M.nicht13} bis={M.also0} text="kein Bargeld" unter="statt Ware, in der Regel" farbe={FARBE.rot} />

      {/* Abschnitt 5, Rückgriff: Zeitstrahl ab Silvester, Gutschein hüpft in den Laden. Finale */}
      <Szene s={s} ab={M.also0} bis={99}>
        <Zeit s={s} a={M.also0 + 0.2} b={M.bald14 - 0.05} g={1}><Zeitstrahl p={1} markiert={3} /></Zeit>
        <Zeit s={s} a={M.also0 + 0.35} b={M.bald14 - 0.05} g={1}><g transform="translate(390 -330) scale(0.62)"><Gutschi t={s} laune={1} huepf={0.6} /></g></Zeit>
        <Zeit s={s} a={M.bald14} b={99} x={-200} g={1}><Laden t={s} tuer={rein(s, M.bald14 + 0.2, 0.5)} schild="OFFEN" pulli /></Zeit>
        <Zeit s={s} a={M.bald14 + 0.15} b={99} x={260 - 100 * lauf(s, M.folge15, M.folge15 + 1.2, 0, 1)} g={0.75}><Gutschi t={s} laune={1} huepf={0.7} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.silvester14} bis={M.bald14 - 0.05} text="3 Jahre ab Silvester" farbe={FARBE.neon} />
      <NZ s={s} ab={M.bald14} bis={M.folge15 - 0.05} text="bald einlösen" farbe={FARBE.neon} />
      <NZ s={s} ab={M.folge15} bis={99} text="finanzneo" unter="Folge für mehr" farbe={FARBE.neon} />

      <Linie s={s} rot={rot} />
      <Quelle s={s} ab={M.regel0} bis={M.bsp0} text="§ 195 und § 199 Abs. 1 BGB, gesetze-im-internet.de" />
      <Quelle s={s} ab={M.gerichte10} bis={M.haken0} text="z. B. OLG München, laut Verbraucherzentrale" />
      <Quelle s={s} ab={M.haken0} bis={M.also0} text="Quelle: Verbraucherzentrale, Gutscheine als Geschenk" />
      <Titel s={s} kapitel={KAPITEL} /><Untertitel s={s} worte={Z.worte} gruen={GRUEN} rot={ROT} ersatz={ERSATZ} /><Zeichen s={s} />
      <Tonspur ordner="reels/gutschein-3-jahre" worte={Z.worte} musik="reels/gutschein-3-jahre/musik.wav" pegel={1.3} />
      {ABSCHNITTE.map((a) => <Klang key={a} ab={a} n="whoosh" v={0.22} />)}
      <Klang ab={M.gutschein0} n="pop" v={0.26} />
      <Klang ab={M.schub1} n="schnipp" v={0.26} />
      <Klang ab={M.drei3} n="ding" v={0.28} />
      <Klang ab={M.jahresende7} n="pop" v={0.3} />
      <Klang ab={M.zwneun8} n="ding" v={0.3} />
      <Klang ab={M.unwirksam10} n="stempel" v={0.44} />
      <Klang ab={M.pleite11} n="minus" v={0.32} />
      <Klang ab={M.nicht13} n="minus" v={0.28} />
    </AbsoluteFill>
  );
};

export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: FARBE.nacht}}>
    <Grund s={3} art="leer" nacht={0.6} eigen={<Stube t={3} />} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform={`translate(260 ${BODEN}) scale(1)`}><Tanne t={1} /></g>
      <g transform={`translate(700 ${BODEN}) scale(1.15)`}><Gutschi t={1} datum="bis 31.12.2029" laune={1} /></g>
      <path d={`M0 ${BODEN}H1080`} stroke={FARBE.neon} strokeWidth={11} />
    </svg>
    <div style={{position: 'absolute', left: 70, right: 40, top: 240, fontFamily: FONT.body, fontWeight: 900, fontSize: 118, lineHeight: 1.06, letterSpacing: '-0.045em', color: FARBE.weiss}}>Gutschein:<br />gilt <span style={{color: FARBE.neon}}>3 Jahre</span></div>
  </AbsoluteFill>
);
