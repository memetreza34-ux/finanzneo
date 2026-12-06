import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import A from './anteil.json';
import {FONT} from '../../../src/brand/fonts';
import {Auf, Beleg, BODEN, c, EXPO, FARBE, Grund, Kapitel, Klang, lauf, Linie, LinienChart, mix, Quelle, rein, schwung, Szene, Timing, Titel, Tonspur, Untertitel, useSekunde, weg, Zahl, zahlDe, Zeichen, zeiten, zweier} from '../../../src/shorts/kern';
import {Bank, F, Haus, Mond, Schild, Sonne, Zentralbank} from '../../../src/shorts/motive';
import {Angel, Brief, Bus, Haltestellen, Puzzle, Stoppuhr, WarnHandy, Woche, Zzz} from './Zeichnungen';

// SHORT „Überweisung: 1 Tag oder 10 Sekunden?“ (Neufassung von reel-02 im Mix-2D-Stil, 29.11.2026). Anleitung: docs/SHORTS-ANLEITUNG.md · Fakten: ./quellen.md
// Held: Brief mit Gesicht (die Überweisung). Normal = Sammelbus nach Fahrplan, schläft am Wochenende. Echtzeit = Brief mit Raketen-Düse.
// Signatur: Brief hüpft in den schlafenden Bus · Stoppuhr läuft auf 10 · Phishing-Angel von oben · Puzzle Name/IBAN rastet ein oder klemmt.
// Hintergrund: Straße bei Nacht mit Haltestellen, Laternen und Bahnhofsuhren.
const {t, frames} = zeiten(Z as Timing);
export const FRAMES = frames;

const M = {
  freitag: t(0, 'freitag'), fuenfzig: t(0, 'fünfzig'), ankommen: t(0, 'ankommen'), montag: t(0, 'montag'),
  echt: t(1) - 0.2, zehn: t(1, 'zehn'),
  beleg: t(2) - 0.2, teurer: t(2, 'teurer'),
  frage: t(3) - 0.2,
  bank: t(4) - 0.2, sammelt: t(4, 'sammelt'), bus: t(5, 'bus'), fahrplan: t(5, 'fahrplan'),
  woche: t(6) - 0.2, mehrmals: t(6, 'mehrmals'), arbeitstage: t(6, 'bankarbeitstagen'),
  frei: t(7) - 0.2, freiW: t(7, 'frei'), auch: t(7, 'deine'),
  echt2: t(8) - 0.2, keinen: t(8, 'keinen'), sofort: t(9, 'sofort'), rund: t(9, 'rund'), sonntag: t(9, 'sonntag'),
  pflicht: t(10) - 0.2, oktober: t(10, 'oktober'), euroraum: t(10, 'euroraum'),
  chart: t(11) - 0.2, zehnte: t(11, 'zehnte'),
  perfekt: t(12) - 0.2, nicht: t(12, 'nicht'), weg: t(13, 'weg'), kaum: t(13, 'kaum'), genau: t(13, 'genau'), betrueger: t(13, 'betrüger'),
  pruef: t(14) - 0.2, name: t(14, 'name'), passen: t(14, 'zusammenpassen'),
  warn: t(15) - 0.2, passt: t(15, 'passt'), warnung: t(15, 'warnung'), klick: t(15, 'klick'), nie: t(15, 'nie'),
  also: t(16) - 0.2, eilt: t(16, 'eilt'), pruefN: t(16, 'prüf'),
  dann: t(17) - 0.2, montag2: t(17, 'montag'), sondern: t(17, 'sondern'), jetzt: t(17, 'jetzt'), folge: t(18) - 0.1,
};
const ABSCHNITTE = [M.echt, M.beleg, M.frage, M.bank, M.woche, M.frei, M.echt2, M.pflicht, M.chart, M.perfekt, M.pruef, M.warn, M.also, M.dann];
const KAPITEL: Kapitel[] = [
  {ab: -1, a: 'Überweisung:', b: '1 Tag – 10 Sek.?'},
  {ab: M.bank, a: 'Normal:', b: 'Bus nach Fahrplan'},
  {ab: M.echt2, a: 'Echtzeit:', b: 'kein Fahrplan'},
  {ab: M.chart, a: 'Schon heute:', b: 'jede Zehnte'},
  {ab: M.perfekt, a: 'Perfekt?', b: 'Nicht ganz.'},
  {ab: M.pruef, a: 'Neu seit Oktober:', b: 'Namens-Check'},
  {ab: M.also, a: 'Was du', b: 'tun kannst'},
  {ab: M.dann, a: 'Freitagabend?', b: 'Sofort da.'},
];
const GRUEN = ['echtzeit', 'zehn', 'sekunden', 'sofort', 'sonntag', 'iban', 'name', 'namen', 'jetzt', 'allein'];
const ROT = ['montag', 'betrüger', 'warnung', 'weg', 'nie', 'kaum', 'wochenende', 'frei', 'sammelt'];
const ERSATZ: Record<string, string> = {fünfzig: '50', zehn: '10', zehnte: '10.'};
const KURVE: [number, number][] = A.werte.map((w, i) => [i + 1, w.anteil]);
const anteilBei = (x: number) => { const i = Math.min(KURVE.length - 1, Math.max(1, Math.ceil(x - 1))); const [x0, y0] = KURVE[i - 1], [x1, y1] = KURVE[i]; return mix(y0, y1, c((x - x0) / (x1 - x0))); };

/** Zahl wechselt erst, wenn die vorige weg ist */
const NZ: React.FC<React.ComponentProps<typeof Zahl>> = (p) => <Zahl {...p} ab={p.ab > 0.5 ? p.ab + 0.14 : p.ab} />;
/** Motiv innerhalb einer Szene von a bis b: wächst mit Schwung, schrumpft am Ende weg */
const Zeit: React.FC<{s: number; a: number; b: number; x?: number; g?: number; children: React.ReactNode}> = ({s, a, b, x = 0, g = 1, children}) => {
  if (s < a || s > b + 0.2) return null;
  const r = weg(s, b, 0.18);
  return <g transform={`translate(${x} 0) scale(${1 - r})`}><Auf s={s} ab={a} g={g}>{children}</Auf></g>;
};

export const Short: React.FC = () => {
  const s = useSekunde(), z = zweier(s);
  // Hook: Brief läuft zur Haltestelle, hüpft in den schlafenden Bus
  const anBus = lauf(s, 0.1, M.freitag + 0.5, 700, 372, EXPO);
  const hupf = c((s - M.ankommen + 0.1) / 0.55);
  const drin = hupf >= 1;
  // Echtzeit-Flug
  const flug = lauf(s, M.echt + 0.2, M.zehn + 0.2, -900, 270, EXPO);
  // Wochenende und Pointen färben die Linie rot
  const rotHook = s >= M.montag && s < M.echt + 0.3 ? rein(s, M.montag, 0.2) * (1 - weg(s, M.echt, 0.3)) : 0;
  const rotFrei = s >= M.freiW && s < M.echt2 + 0.3 ? 0.5 * rein(s, M.freiW, 0.3) * (1 - weg(s, M.echt2, 0.3)) : 0;
  const rotBetrug = s >= M.nicht && s < M.pruef + 0.3 ? rein(s, M.nicht, 0.3) * (1 - weg(s, M.pruef, 0.3)) : 0;
  const rotWarn = s >= M.passt + 0.5 && s < M.nie + 0.3 ? 0.8 * rein(s, M.passt + 0.5, 0.2) * (1 - weg(s, M.nie, 0.3)) : 0;
  const rot = Math.max(rotHook, rotFrei, rotBetrug, rotWarn);
  const bisX = lauf(s, M.chart + 0.3, M.zehnte + 0.2, 1, 8);
  const ekg = (t0: number) => (x: number) => (s >= t0 && s < t0 + 0.6 ? Math.max(0, 60 - Math.abs(x - 760) * 0.3) * Math.sin((s - t0) * 40) * Math.exp(-(s - t0) * 6) : 0);
  return (
    <AbsoluteFill style={{background: FARBE.nacht}}>
      <Grund s={s} art="leer" abschnitte={ABSCHNITTE} rot={rot * 0.8} nacht={0.7} eigen={<Haltestellen t={s} licht={1 - rot * 0.5} />} />

      {/* 0: Du überweist Freitagabend fünfzig Euro. Ankommen? Oft erst am Montag. */}
      <Szene s={s} ab={0} bis={M.echt}>
        <Auf s={s} ab={0.25} x={-175} g={0.84}><Bus t={z} schlaf={s < M.montag ? 0 : 1} briefe={drin ? 1 : 0} anzeige={s < M.montag ? 'FR 18:30' : 'ERST MO'} laune={s < M.ankommen ? 0.2 : 0} /></Auf>
        {!drin && <g transform={`translate(${mix(anBus, -400, EXPO(hupf))} ${-Math.sin(hupf * Math.PI) * 380 - hupf * 190}) scale(${1.3 - hupf * 1.05})`}><Auf s={s} ab={0.05}><Brief t={z} lauf={s < M.freitag + 0.5 ? 1 : 0} laune={s < M.ankommen ? 0.8 : 0.2} blick={-1} /></Auf></g>}
      </Szene>
      <Klang ab={M.fuenfzig} n="pop" v={0.24} /><Klang ab={M.ankommen + 0.4} n="schnipp" v={0.24} /><Klang ab={M.montag} n="minus" v={0.3} />
      <NZ s={s} ab={0} bis={M.ankommen} text="50 €" unter="Freitagabend überwiesen" farbe={F.amber} />
      <NZ s={s} ab={M.ankommen} bis={M.echt} text={s < M.montag ? '?' : 'Montag'} unter={s < M.montag ? 'wann kommt es an?' : 'oft erst dann da'} farbe={s < M.montag ? FARBE.weiss : FARBE.rot} />

      {/* 1: Mit Echtzeit wären sie in zehn Sekunden da. */}
      <Szene s={s} ab={M.echt} bis={M.beleg}>
        <Auf s={s} ab={M.echt + 0.15} x={-260} g={1.2}><Stoppuhr sek={lauf(s, M.zehn - 0.45, M.zehn + 0.45, 0, 10)} /></Auf>
        <g transform={`translate(${flug} ${-40 - Math.sin(z * 7) * 10}) scale(1.4)`}><Brief t={z} duese={1 - lauf(s, M.zehn + 0.2, M.zehn + 0.6, 0, 1)} laune={1} blick={1} /></g>
      </Szene>
      <Klang ab={M.echt + 0.25} n="whoosh" v={0.28} /><Klang ab={M.zehn + 0.45} n="ding" v={0.34} />
      <NZ s={s} ab={M.echt + 0.1} bis={M.beleg} text="10 Sek." unter="mit Echtzeit" farbe={FARBE.neon} />

      {/* 2: Und teurer darf das nicht sein. (Beleg Art. 5b) */}
      <Beleg s={s} ab={M.beleg} bis={M.frage} bild="reels/ueberweisung-echtzeit/beleg-eu-5b.png" w={960} h={414} marker={[[520, 180, 420]]} markerAb={M.teurer - 0.2} markerBis={M.teurer + 0.5} markerHoehe={44} grund="#FFFFFF" />
      <Quelle s={s} ab={M.beleg + 0.2} bis={M.frage} text="Verordnung (EU) 2024/886, Art. 5b · eur-lex.europa.eu" />
      <NZ s={s} ab={M.beleg + 0.1} bis={M.frage} text="Nicht teurer" unter="als die normale Überweisung" farbe={FARBE.neon} />

      {/* 3: Aber was hat es damit auf sich? */}
      <Szene s={s} ab={M.frage} bis={M.bank}>
        <Auf s={s} ab={M.frage + 0.08} g={1.8}><Brief t={z} laune={-0.2} blick={Math.sin(z * 4)} /></Auf>
        <g transform={`translate(0 ${-480 - Math.abs(Math.sin(z * 5)) * 30}) scale(${schwung(z, M.frage + 0.45)})`}><text textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={170} fill={F.amber} stroke={F.k} strokeWidth={8} paintOrder="stroke">?</text></g>
      </Szene>
      <NZ s={s} ab={M.frage} bis={M.bank} text="Warum?" farbe={FARBE.weiss} />

      {/* 4–5: Deine Bank schickt eine normale Überweisung nicht sofort los. Sie sammelt. Das ist wie ein Bus, der nur nach Fahrplan fährt. */}
      <Szene s={s} ab={M.bank} bis={M.woche}>
        <Zeit s={s} a={M.bank + 0.12} b={M.sammelt - 0.15} g={0.85}><Bank auf={1} licht={0.9} t={z} druck={0} /></Zeit>
        {(() => {
          const fahr = lauf(s, M.fahrplan + 0.5, M.woche, 0, 1000, (x) => x * x);
          const n = s < M.sammelt ? 0 : Math.min(10, (s - M.sammelt) * 6);
          return s > M.sammelt - 0.1 && <g transform={`translate(${30 + fahr} 0)`}><Auf s={s} ab={M.sammelt - 0.05} g={1}><Bus t={z} briefe={n} rad={fahr} anzeige={s < M.fahrplan ? 'BANK' : 'AB 14:00'} laune={0.6} /></Auf></g>;
        })()}
        {s >= M.sammelt + 0.1 && s < M.fahrplan + 0.4 && (() => { const k = ((s - M.sammelt - 0.1) * 1.8) % 1; return <g transform={`translate(${mix(-620, -120, k)} ${-260 - Math.sin(k * Math.PI) * 220}) scale(${0.55 - k * 0.25})`}><Brief t={z} laune={0.6} /></g>; })()}
      </Szene>
      <Klang ab={M.sammelt} n="pop" v={0.22} /><Klang ab={M.sammelt + 0.6} n="pop" v={0.2} /><Klang ab={M.fahrplan + 0.5} n="whoosh" v={0.26} />
      <NZ s={s} ab={M.bank + 0.1} bis={M.bus} text={s < M.sammelt ? 'Nicht sofort' : 'Sammeln'} unter={s < M.sammelt ? 'schickt deine Bank los' : 'erst viele Aufträge, dann los'} farbe={s < M.sammelt ? FARBE.weiss : F.amber} />
      <NZ s={s} ab={M.bus} bis={M.woche} text="Fahrplan" unter="wie ein Sammelbus" farbe={F.amber} />

      {/* 6: Verrechnet wird mehrmals am Tag, aber nur an Bankarbeitstagen. */}
      <Szene s={s} ab={M.woche} bis={M.frei}>
        <Woche zeig={lauf(s, M.woche + 0.2, M.woche + 0.8, 0, 1)} schlaf={s < M.arbeitstage ? 0 : 1} />
        {(() => {
          const runde = s < M.mehrmals ? 0 : ((s - M.mehrmals) * 0.9) % 1, aus = s > M.arbeitstage + 0.3;
          return !aus && s > M.mehrmals - 0.05 && <g transform={`translate(${mix(-780, 780, runde)} -210) scale(0.6)`}><Bus t={z} briefe={10} rad={runde * 900} anzeige="FAHRT" laune={0.7} /></g>;
        })()}
        {s > M.arbeitstage + 0.3 && <g transform={`translate(${lauf(s, M.arbeitstage + 0.3, M.arbeitstage + 0.9, 800, 120, EXPO)} -210) scale(0.6)`}><Bus t={z} briefe={10} schlaf={1} anzeige="PAUSE" /></g>}
      </Szene>
      <Klang ab={M.mehrmals} n="whoosh" v={0.22} /><Klang ab={M.arbeitstage} n="stempel" v={0.42} />
      <NZ s={s} ab={M.woche + 0.1} bis={M.frei} text={s < M.arbeitstage ? 'Mehrmals' : 'Mo – Fr'} unter={s < M.arbeitstage ? 'am Tag verrechnet' : 'nur an Bankarbeitstagen'} farbe={s < M.arbeitstage ? FARBE.neon : F.amber} />
      <Quelle s={s} ab={M.woche + 0.2} bis={M.frei} text="Bundesbank, SEPA-Clearer · Verarbeitung nach TARGET-Kalender" />

      {/* 7: Am Wochenende hat der Bus frei. Deine Bank auch. */}
      <Szene s={s} ab={M.frei} bis={M.echt2}>
        <Auf s={s} ab={M.frei + 0.12} x={150} g={0.8}><Bus t={z} schlaf={1} briefe={6} anzeige="SA + SO" laune={0} /></Auf>
        <Zeit s={s} a={M.auch - 0.1} b={M.echt2} x={-360} g={0.46}><Bank auf={1} licht={1 - lauf(s, M.auch, M.auch + 0.5, 0, 1)} t={z} druck={0} /></Zeit>
        {s > M.auch + 0.4 && <g transform="translate(-240 -380)"><Zzz t={z} /></g>}
      </Szene>
      <Klang ab={M.freiW} n="tick" v={0.2} /><Klang ab={M.auch + 0.3} n="schnipp" v={0.22} />
      <NZ s={s} ab={M.frei + 0.1} bis={M.echt2} text="Sa + So" unter={s < M.auch ? 'hat der Bus frei' : 'und deine Bank auch'} farbe={FARBE.rot} />

      {/* 8–9: Echtzeit hat keinen Fahrplan. Jeder Auftrag fährt sofort allein los. Rund um die Uhr, auch am Sonntag. */}
      <Szene s={s} ab={M.echt2} bis={M.pflicht}>
        {(() => {
          const rein1 = lauf(s, M.echt2 + 0.2, M.echt2 + 0.8, -900, -60, EXPO), raus = lauf(s, M.sofort, M.sofort + 0.5, 0, 1100, (x) => x * x), zurueck = lauf(s, M.rund, M.rund + 0.6, -1100, 0, EXPO);
          const x = s < M.rund ? rein1 + raus : -60 + zurueck;
          return <g transform={`translate(${x} ${-40 - Math.sin(z * 6) * 10}) scale(1.6)`}><Brief t={z} duese={1} laune={1} blick={1} /></g>;
        })()}
        {s > M.keinen - 0.1 && s < M.sofort + 0.2 && <g transform={`translate(300 -560) scale(${schwung(z, M.keinen) * (1 - weg(s, M.sofort, 0.2))})`}>
          <rect x={-150} y={-44} width={300} height={66} rx={10} fill={F.k} /><text y={2} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={38} fill={F.amber}>FAHRPLAN</text>
          <path d="M-160 -50 L160 30" stroke={FARBE.rot} strokeWidth={16} strokeLinecap="round" />
        </g>}
        {s > M.rund - 0.1 && <g transform={`translate(290 -520) scale(${schwung(z, M.rund) * 1.1})`}>{Math.floor((s - M.rund) * 2.2) % 2 === 0 ? <Sonne t={z} /> : <g transform="scale(1.3)"><Mond /></g>}</g>}
      </Szene>
      <Klang ab={M.keinen} n="stempel" v={0.4} /><Klang ab={M.sofort} n="whoosh" v={0.3} /><Klang ab={M.rund} n="tick" v={0.18} /><Klang ab={M.sonntag} n="ding" v={0.3} />
      <NZ s={s} ab={M.echt2 + 0.1} bis={M.sofort} text="Kein Fahrplan" farbe={FARBE.neon} />
      <NZ s={s} ab={M.sofort} bis={M.rund} text="Sofort" unter="jeder Auftrag einzeln" farbe={FARBE.neon} />
      <NZ s={s} ab={M.rund} bis={M.pflicht} text="24 / 7" unter="auch am Sonntag" farbe={FARBE.neon} />
      <Quelle s={s} ab={M.sofort} bis={M.pflicht} text="EZB · TIPS: Echtzeitzahlungen rund um die Uhr, 365 Tage" />

      {/* 10: Seit Oktober letzten Jahres müssen alle Banken im Euroraum das anbieten. */}
      <Szene s={s} ab={M.pflicht} bis={M.chart}>
        <Auf s={s} ab={M.pflicht + 0.12} x={-150} g={0.95}><Zentralbank auf={1} licht={0.9} /></Auf>
        <Zeit s={s} a={M.euroraum - 0.2} b={M.chart} x={290} g={0.85}><Schild haken={lauf(s, M.euroraum, M.euroraum + 0.5, 0, 1)} /></Zeit>
      </Szene>
      <Klang ab={M.euroraum + 0.2} n="ding" v={0.32} />
      <NZ s={s} ab={M.pflicht + 0.1} bis={M.chart} text="Okt. 2025" unter="Pflicht für Banken im Euroraum" farbe={FARBE.neon} />
      <Quelle s={s} ab={M.pflicht + 0.2} bis={M.chart} text="Verordnung (EU) 2024/886, Art. 5a" />

      {/* 11: Deshalb ist schon jede zehnte Überweisung Echtzeit. (Chart) */}
      <LinienChart s={s} ab={M.chart} bis={M.perfekt} punkte={KURVE} bisX={bisX} yVon={0} yBis={12} yTicks={[0, 4, 8, 12]} yText={(v) => `${v} %`} xTicks={[[1.5, '2022'], [3.5, '2023'], [5.5, '2024'], [7.5, '2025']]} farbe={(x) => (x > 7 ? F.amber : FARBE.neon)} />
      <Quelle s={s} ab={M.chart + 0.2} bis={M.perfekt} text="EZB · Echtzeit-Anteil an Online-Überweisungen DE, je Halbjahr" />
      <NZ s={s} ab={M.chart + 0.1} bis={M.perfekt} text={bisX < 7.99 ? `${zahlDe(anteilBei(bisX), 1)} %` : '1 von 10'} unter={bisX < 7.99 ? 'Anteil Echtzeit' : 'Überweisungen ist Echtzeit (2. Hj. 2025)'} farbe={bisX < 7.99 ? FARBE.weiss : F.amber} />
      <Klang ab={M.zehnte + 0.2} n="ding" v={0.32} />

      {/* 12–13: Klingt perfekt? Nicht ganz. Was in zehn Sekunden weg ist, holst du kaum zurück. Genau darauf hoffen Betrüger. */}
      <Szene s={s} ab={M.perfekt} bis={M.pruef}>
        {(() => {
          const ab = lauf(s, M.weg - 0.1, M.weg + 0.5, 0, 1, (x) => x * x);
          return s < M.weg + 0.6 && <g transform={`translate(${ab * 900} ${-40 - ab * 120})`}><Auf s={s} ab={M.perfekt + 0.12} g={1.6}><Brief t={z} duese={s > M.weg - 0.2 ? 1 : 0} laune={s < M.nicht ? 1 : -0.6} blick={s < M.nicht ? 0 : -1} /></Auf></g>;
        })()}
        {s > M.kaum - 0.1 && s < M.genau && <g transform={`translate(0 -120) scale(${schwung(z, M.kaum - 0.1)})`}><text textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={140} fill={FARBE.rot} stroke={F.k} strokeWidth={8} paintOrder="stroke">weg</text></g>}
        {s > M.genau - 0.2 && <g transform="translate(170 0)"><Angel t={z} haken={lauf(s, M.genau - 0.2, M.betrueger + 0.1, -900, -360, EXPO)} /></g>}
        {s > M.genau - 0.1 && <g transform={`translate(-170 0) scale(${schwung(z, M.genau - 0.1) * 1.15})`}><Brief t={z} laune={-1} blick={1} /></g>}
      </Szene>
      <Klang ab={M.nicht} n="minus" v={0.28} /><Klang ab={M.weg} n="whoosh" v={0.3} /><Klang ab={M.betrueger} n="stempel" v={0.46} />
      <NZ s={s} ab={M.perfekt + 0.1} bis={M.nicht} text="Perfekt?" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.nicht} bis={M.weg} text="Nicht ganz." farbe={FARBE.rot} />
      <NZ s={s} ab={M.weg} bis={M.genau} text="10 Sek." unter="und das Geld ist weg" farbe={FARBE.rot} />
      <NZ s={s} ab={M.genau} bis={M.pruef} text="Betrüger" unter="hoffen genau darauf" farbe={FARBE.rot} />
      <Quelle s={s} ab={M.weg} bis={M.pruef} text="Verbraucherzentrale: Echtzeit kaum zurückzuholen" />

      {/* 14: Deshalb prüft deine Bank jetzt, ob Name und IBAN zusammenpassen. */}
      <Szene s={s} ab={M.pruef} bis={M.warn}>
        <Auf s={s} ab={M.pruef + 0.12} g={1.3}><Puzzle zu={lauf(s, M.name, M.passen + 0.3, 0, 1, EXPO)} passt /></Auf>
      </Szene>
      <Klang ab={M.passen + 0.3} n="ding" v={0.32} />
      <NZ s={s} ab={M.pruef + 0.1} bis={M.warn} text="Name + IBAN" unter="deine Bank gleicht ab" farbe={FARBE.neon} />
      <Quelle s={s} ab={M.pruef + 0.2} bis={M.warn} text="Verordnung (EU) 2024/886, Art. 5c · seit 9.10.2025" />

      {/* 15: Passt es nicht, bekommst du eine Warnung. Klick sie nie einfach weg. */}
      <Szene s={s} ab={M.warn} bis={M.also}>
        <Zeit s={s} a={M.warn + 0.12} b={M.warnung - 0.15} g={1.3}><Puzzle zu={lauf(s, M.warn + 0.2, M.passt + 0.5, 0, 1, EXPO)} passt={false} name="NAME" iban="IBAN" /></Zeit>
        {s >= M.warnung - 0.1 && <g transform={`translate(0 0) scale(${schwung(z, M.warnung - 0.1) * 1.12})`}><WarnHandy t={z} wackel={s < M.klick ? 1 - c((s - M.warnung) / 0.8) : 0} tipp={lauf(s, M.klick, M.nie + 0.2, 0, 1, EXPO)} /></g>}
      </Szene>
      <Klang ab={M.passt + 0.5} n="minus" v={0.28} /><Klang ab={M.warnung} n="stempel" v={0.42} /><Klang ab={M.nie + 0.2} n="tick" v={0.22} />
      <NZ s={s} ab={M.warn + 0.1} bis={M.klick} text="Warnung" unter="Name passt nicht zur IBAN" farbe={FARBE.rot} />
      <NZ s={s} ab={M.klick} bis={M.also} text="Abbrechen" unter="nie einfach wegklicken" farbe={FARBE.neon} />

      {/* 16: Also: Eilt es, nimm Echtzeit. Und prüf vorher den Namen. */}
      <Szene s={s} ab={M.also} bis={M.dann}>
        <Zeit s={s} a={M.also + 0.15} b={M.pruefN - 0.15} g={1.7}><g transform={`translate(0 ${-Math.sin(z * 6) * 12})`}><Brief t={z} duese={1} laune={1} blick={1} /></g></Zeit>
        <Zeit s={s} a={M.pruefN - 0.05} b={M.dann} g={1.25}><Puzzle zu={lauf(s, M.pruefN, M.pruefN + 0.6, 0, 1, EXPO)} passt /></Zeit>
      </Szene>
      <Klang ab={M.eilt} n="pop" v={0.24} /><Klang ab={M.pruefN + 0.6} n="ding" v={0.3} />
      <NZ s={s} ab={M.also + 0.1} bis={M.pruefN} text="1." unter="Eilt es: Echtzeit nehmen" farbe={FARBE.neon} />
      <NZ s={s} ab={M.pruefN} bis={M.dann} text="2." unter="vorher den Namen prüfen" farbe={FARBE.neon} />

      {/* 17–18: Dann sind deine fünfzig Euro nicht erst am Montag da. Sondern jetzt. Folge finanzneo für mehr. */}
      <Szene s={s} ab={M.dann} bis={99}>
        <Zeit s={s} a={M.dann + 0.12} b={M.sondern - 0.1} x={-60} g={0.95}><Bus t={z} schlaf={1} briefe={1} anzeige="ERST MO" laune={0} /></Zeit>
        <Zeit s={s} a={M.sondern - 0.05} b={99} x={270} g={1.75}><Haus art={1} auf={1} licht={1} /></Zeit>
        {s > M.sondern && <g transform={`translate(${lauf(s, M.sondern, M.jetzt + 0.2, -900, -180, EXPO)} ${-Math.abs(Math.sin(z * 6)) * 14}) scale(1.3)`}><Brief t={z} duese={1 - lauf(s, M.jetzt + 0.1, M.jetzt + 0.5, 0, 1)} laune={1} blick={1} /></g>}
      </Szene>
      <Klang ab={M.montag2} n="minus" v={0.24} /><Klang ab={M.jetzt} n="ding" v={0.36} /><Klang ab={M.folge} n="stempel" v={0.3} />
      <NZ s={s} ab={M.dann + 0.1} bis={M.sondern} text="Montag?" farbe={FARBE.rot} />
      <NZ s={s} ab={M.sondern} bis={99} text="50 €" unter="in 10 Sekunden da" farbe={FARBE.neon} />

      <Linie s={s} rot={rot} hebung={(x) => ekg(M.montag)(x) + ekg(M.betrueger)(x)} />
      <Titel s={s} kapitel={KAPITEL} /><Untertitel s={s} worte={Z.worte} gruen={GRUEN} rot={ROT} ersatz={ERSATZ} /><Zeichen s={s} />
      <Tonspur ordner="reels/ueberweisung-echtzeit" worte={Z.worte} />
      {ABSCHNITTE.map((a) => <Klang key={a} ab={a} n="whoosh" v={0.2} />)}
    </AbsoluteFill>
  );
};

export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: FARBE.nacht}}>
    <Grund s={3} art="leer" nacht={0.7} eigen={<Haltestellen t={3} />} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform={`translate(285 ${BODEN}) scale(0.6)`}><Bus t={1} schlaf={1} briefe={4} anzeige="ERST MO" laune={0} /></g>
      <g transform={`translate(835 ${BODEN}) scale(0.82)`}><Stoppuhr sek={10} /></g>
      <g transform={`translate(835 ${BODEN - 370}) scale(0.95)`}><Brief t={1} duese={1} laune={1} blick={1} /></g>
      <path d={`M0 ${BODEN}H1080`} stroke={FARBE.neon} strokeWidth={11} />
    </svg>
    <div style={{position: 'absolute', left: 70, right: 40, top: 230, fontFamily: FONT.body, fontWeight: 900, fontSize: 118, lineHeight: 1.08, letterSpacing: '-0.045em', color: FARBE.weiss}}>
      Überweisung?<br /><span style={{color: FARBE.rot}}>Normal: 1 Tag.</span><br /><span style={{color: FARBE.neon}}>Echtzeit: 10 Sek.</span>
    </div>
  </AbsoluteFill>
);
