import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import KURS from './nvda-schluss.json';
import {FONT} from '../../../src/brand/fonts';
import {Auf, Beleg, BODEN, c, FARBE, Grund, Kapitel, Klang, lauf, Linie, LinienChart, mix, Quelle, rein, schwung, Szene, Timing, Titel, Tonspur, Untertitel, useSekunde, weg, Zahl, Zeichen, zeiten} from '../../../src/shorts/kern';
import {F, Lupe, Muenze, Schein, Waage} from '../../../src/shorts/motive';
import {Aktie, Bauplan, Boersensaal, Chip, EN, Factsheet, Firma, FIRMEN, Korb, KorbInhalt, Stapel, topBlock, TOP10, Waffel} from './Zeichnungen';

// SHORT „Nvidia fällt, dein ETF fällt mit: Warum?“ (07.12.2026). Erstes Finanz-Erklär-Format. Stil Mix 2D, Skript „Präzise und direkt“.
// Regel: Ein MSCI-World-ETF gewichtet jede Firma nach ihrem Börsenwert, deshalb bewegen wenige große Firmen den ganzen ETF.
// Durchlaufend: der ETF als Korb. Unten ein Teppich aus 1.239 kleinen Firmen, oben drauf die Top 10 als Blöcke, Fläche nach
// echtem Gewicht (Factsheet 30.11.2026). Held: Nvidia als Grafikchip mit Gesicht. Echter Kursverlauf aus Schlusskursen.
// Hintergrund: Börsensaal mit Kurstafel, Laufband und Händlertischen; wird rot, wenn Kurse fallen. Eigene Musik: musik.py „spannung“.
const {t, frames} = zeiten(Z as Timing);
export const FRAMES = frames;

const M = {
  und0: t(0, 'und'), spuert0: t(0, 'spürt'),
  kurs1: t(1) - 0.1, oktober1: t(1, 'oktober'), von1: t(1, 'zweihundert'), auf1: t(1, 'hundertsechs'), gefallen1: t(1, 'gefallen'),
  firmen2: t(2), ueber2: t(2, 'über'), ende2: t(2, 'firmen'),
  wie3: t(3), einzige3: t(3, 'einzige'), runter3: t(3, 'runterziehen'),
  regel0: t(4) - 0.2, gebaut4: t(4, 'gebaut'),
  regel5: t(5), gewichtet5: t(5, 'gewichtet'), boersenwert5: t(5, 'börsenwert'), deshalb5: t(5, 'deshalb'), bewegen5: t(5, 'bewegen'),
  heisst6: t(6), aktien6: t(6, 'aktien'), zusammen6: t(6, 'zusammen'),
  je7: t(7), mehr7: t(7, 'mehr'), geld7: t(7, 'geld'),
  bsp0: t(8) - 0.2, tausend8: t(8, 'tausend'),
  davon9: t(9) - 0.1, vierzig9: t(9, 'vierzig'), zehn10: t(10, 'zehn'), zahl10: t(10, 'zweihundert'),
  usa11: t(11) - 0.1, viertel11: t(11, 'viertel'), usa11w: t(11, 'usa'),
  folge0: t(12) - 0.2, prozent12: t(12, 'prozent'), verliert12: t(12, 'verliert'), vier12: t(12, 'vier'),
  andere13: t(13), cent13: t(13, 'cent'),
  haken0: t(14) - 0.2, gestreut14: t(14, 'gestreut'), nicht14: t(14, 'nicht'),
  fallen15: t(15), ganze15: t(15, 'ganze'), egal15: t(15, 'egal'), kleinen15: t(15, 'kleinen'),
  tipp0: t(16) - 0.2, factsheet16: t(16, 'factsheet'), zehn16: t(16, 'zehn'), anteil16: t(16, 'anteil'),
  dann17: t(17), abhaengt17: t(17, 'abhängt'),
  folge18: t(18) - 0.1,
};
const ABSCHNITTE = [M.regel0, M.bsp0, M.folge0, M.haken0, M.tipp0];
const KAPITEL: Kapitel[] = [
  {ab: -1, a: 'Nvidia fällt.', b: 'Dein ETF auch?'},
  {ab: M.regel0, a: 'So ist dein ETF', b: 'gebaut'},
  {ab: M.bsp0, a: 'Ein Beispiel:', b: '1.000 € im ETF'},
  {ab: M.folge0, a: 'Was passiert,', b: 'wenn Nvidia fällt'},
  {ab: M.haken0, a: 'Jetzt kommt', b: 'der Haken'},
  {ab: M.tipp0, a: 'Dein ETF:', b: 'So prüfst du ihn'},
];
const GRUEN = ['börsenwert', 'gestreut', 'factsheet', 'anteil', 'gewichtet', 'größten', 'großen', 'größer'];
const ROT = ['verloren', 'gefallen', 'runterziehen', 'verliert', 'nicht', 'fallen', 'fällt', 'abhängt'];
const ERSATZ: Record<string, string> = {zweihundertneununddreißig: '239', hundertsechsundzwanzig: '126', tausend: '1.000', vierzig: '40', zehn: '10', zweihundertvierundsechzig: '264', vier: '4'};

// Kursdaten: Index = Handelstag. Chart ab August, Hoch am 6. Oktober, Tief am 20. November
const KURSE = (KURS as [string, number][]).filter(([d]) => d >= '2026-08-03');
const PUNKTE = KURSE.map(([, v], i) => [i, v] as [number, number]);
const iDatum = (d: string) => KURSE.findIndex(([x]) => x >= d);
const I_HOCH = iDatum('2026-10-06'), I_TIEF = iDatum('2026-11-20'), I_ENDE = KURSE.length - 1;
const X_TICKS: [number, string][] = [['2026-08-03', 'Aug'], ['2026-09-01', 'Sep'], ['2026-10-01', 'Okt'], ['2026-11-02', 'Nov'], ['2026-12-01', 'Dez']].map(([d, n]) => [iDatum(d), n]);

const NZ: React.FC<React.ComponentProps<typeof Zahl>> = (p) => <Zahl {...p} ab={p.ab > 0.5 ? p.ab + 0.14 : p.ab} />;
/** Motiv sichtbar von a bis b, wächst mit Schwung aus dem Boden und schrumpft wieder */
const Zeit: React.FC<{s: number; a: number; b: number; x?: number; y?: number; g?: number; children: React.ReactNode}> = ({s, a, b, x = 0, y = 0, g = 1, children}) => {
  if (s < a || s > b + 0.2) return null;
  const r = weg(s, b, 0.18);
  return <g transform={`translate(${x} ${y}) scale(${1 - r})`}><Auf s={s} ab={a} g={g}>{children}</Auf></g>;
};
/** Großer roter Stempel quer über einem Motiv */
const Kreuz: React.FC<{k: number}> = ({k}) => k <= 0.01 ? null : (
  <g transform={`scale(${1 + (1 - c(k)) * 0.8})`} opacity={c(k * 2)}>
    <path d="M-120 -120 L120 120 M120 -120 L-120 120" stroke={F.k} strokeWidth={46} strokeLinecap="round" />
    <path d="M-120 -120 L120 120 M120 -120 L-120 120" stroke={FARBE.rot} strokeWidth={30} strokeLinecap="round" />
  </g>
);
const Schild: React.FC<{text: string; farbe?: string; schrift?: string; breite?: number}> = ({text, farbe = F.k, schrift = FARBE.weiss, breite = 300}) => (
  <g><rect x={-breite / 2} y={-34} width={breite} height={68} rx={14} fill={farbe} stroke={F.k} strokeWidth={5} /><text y={12} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill={schrift}>{text}</text></g>
);
const Pfeil: React.FC<{runter?: boolean; farbe?: string; g?: number}> = ({runter = true, farbe = FARBE.rot, g = 1}) => (
  <g transform={`scale(${g}) rotate(${runter ? 0 : 180})`}><path d="M-34 -90 H34 V-10 H70 L0 70 L-70 -10 H-34Z" fill={farbe} stroke={F.k} strokeWidth={7} strokeLinejoin="round" /></g>
);

export const Short: React.FC = () => {
  const s = useSekunde();
  const crash = Math.max(lauf(s, M.und0, M.und0 + 0.6, 0, 0.55) * (1 - lauf(s, M.firmen2 - 0.3, M.firmen2 + 0.3, 0, 1)), lauf(s, M.fallen15, M.fallen15 + 0.6, 0, 0.7) * (1 - lauf(s, M.tipp0 - 0.3, M.tipp0 + 0.3, 0, 1)), c(lauf(s, M.verliert12, M.verliert12 + 0.4, 0, 0.4) * (1 - lauf(s, M.andere13, M.andere13 + 0.4, 0, 1))));
  const chartBis = lauf(s, M.oktober1, M.gefallen1 + 0.5, I_HOCH, I_ENDE, (x) => x);
  return (
    <AbsoluteFill style={{background: FARBE.nacht}}>
      <Grund s={s} art="leer" abschnitte={ABSCHNITTE} rot={crash * 0.8} eigen={<Boersensaal t={s} rot={crash} />} />

      {/* Abschnitt 0, Haken: echte Schlagzeile, dann wackelt dein ETF-Korb. Echter Kurs. Über 1.000 Firmen, eine zieht alles runter? */}
      <Beleg s={s} ab={-0.6} bis={M.und0 - 0.05} bild="reels/etf-nvidia/beleg-t3n.png" h={234} marker={[[590, 98, 200], [40, 170, 170]]} markerAb={0.5} markerBis={M.und0 - 0.4} markerHoehe={40} />
      <Szene s={s} ab={M.und0 - 0.05} bis={M.kurs1}>
        <Zeit s={s} a={M.und0 + 0.15} b={M.kurs1} x={-250} g={1.3}><Chip t={s} laune={-0.8} schreck={0.6} riss={lauf(s, M.und0 + 0.35, M.und0 + 0.8, 0, 1)} name="Nvidia" /></Zeit>
        <Zeit s={s} a={M.und0 + 0.3} b={M.kurs1} x={225} g={0.74}><g transform={`translate(0 ${-40 * lauf(s, M.spuert0, M.spuert0 + 0.4, 0, 1, (x) => schwung(x, 0))})`}><Korb t={s} wackel={c((s - M.spuert0) * 3) * (1 - c((s - M.spuert0 - 0.9) * 2))} rot={lauf(s, M.spuert0, M.spuert0 + 0.4, 0, 0.6)}><KorbInhalt mark={1} rot={lauf(s, M.spuert0, M.spuert0 + 0.4, 0, 0.6)} sink={lauf(s, M.spuert0, M.spuert0 + 0.5, 0, 0.5)} /></Korb></g></Zeit>
      </Szene>
      <NZ s={s} ab={0} bis={M.und0 - 0.05} text="fast −50 %" unter="Nvidia in 6 Wochen" farbe={FARBE.rot} />
      <LinienChart s={s} ab={M.kurs1} bis={M.firmen2 - 0.1} punkte={PUNKTE} bisX={chartBis} yVon={110} yBis={250} yTicks={[125, 175, 225]} yText={(v) => `${v} $`} xTicks={X_TICKS} farbe={(x) => (x > I_HOCH ? FARBE.rot : FARBE.neon)} />
      <NZ s={s} ab={M.von1} bis={M.auf1 - 0.05} text="239 $" unter="Nvidia am 6. Oktober" />
      <NZ s={s} ab={M.auf1} bis={M.firmen2 - 0.1} text="126 $" unter="am 20. November: −47 %" farbe={FARBE.rot} />
      <Szene s={s} ab={M.firmen2 - 0.35} bis={M.regel0}>
        <g transform={`translate(0 ${18 * lauf(s, M.runter3, M.runter3 + 0.5, 0, 1, (x) => schwung(x, 0))}) rotate(${4 * lauf(s, M.runter3, M.runter3 + 0.5, 0, 1)})`}>
          <Zeit s={s} a={M.firmen2} b={M.regel0} g={1.45}>
            <Korb t={s}><KorbInhalt klein={lauf(s, M.ueber2 - 0.2, M.ende2 + 0.5, 0, 1, (x) => x)} gross={lauf(s, M.wie3, M.wie3 + 0.8, 0, 10, (x) => x)} mark={s > M.einzige3 ? 1 : -1} sink={lauf(s, M.runter3, M.runter3 + 0.5, 0, 0.35)} rot={lauf(s, M.runter3, M.runter3 + 0.4, 0, 0.4)} /></Korb>
          </Zeit>
        </g>
        {s > M.einzige3 && (() => { const [x, y] = topBlock(1), k = rein(s, M.einzige3, 0.35); return <g transform={`translate(${x * 1.45} ${(y - 20 - 60 * (1 - k)) * 1.45})`} opacity={k}><g transform="translate(0 -70) scale(0.55)"><Pfeil farbe={EN.chip} /></g><g transform="translate(0 -170)"><Schild text="Nvidia" breite={190} /></g></g>; })()}
      </Szene>
      <NZ s={s} ab={M.ueber2} bis={M.wie3 - 0.05} text="1.249" unter="Firmen im MSCI World" />
      <NZ s={s} ab={M.einzige3} bis={M.regel0} text="1 von 1.249" unter="zieht alles runter?" farbe={FARBE.rot} />

      {/* Abschnitt 1, Regel: Bauplan, Waage nach Börsenwert, Aktienstapel = Börsenwert, große Firma bekommt mehr Geld */}
      <Szene s={s} ab={M.regel0} bis={M.bsp0}>
        <Zeit s={s} a={M.regel0 + 0.25} b={M.regel5 - 0.05} g={1.22}><Bauplan zeichne={lauf(s, M.regel0 + 0.3, M.gebaut4 + 0.6, 0, 1, (x) => x)} /></Zeit>
        <Zeit s={s} a={M.regel5} b={M.deshalb5 - 0.05} g={1.3}>
          <Waage kipp={-lauf(s, M.gewichtet5, M.boersenwert5 + 0.3, 0, 1, (x) => schwung(x, 0))} links={<g transform="translate(0 -6)"><Firma w={150} h={150} farbe={EN.chip} name="Nvidia" schrift={30} /></g>} rechts={<g>{[-60, 0, 60].map((x, i) => <g key={x} transform={`translate(${x} -4)`}><Firma w={34} h={34} farbe={['#9C7BEF', '#F59A5B', '#5FC7D9'][i]} /></g>)}</g>} />
        </Zeit>
        <Zeit s={s} a={M.deshalb5} b={M.heisst6 - 0.05} g={1.45}>
          <g transform={`translate(0 ${-30 * Math.abs(Math.sin((s - M.bewegen5) * 7)) * c((s - M.bewegen5) * 4) * (1 - c((s - M.heisst6 + 0.6) * 3))})`}>
            <Korb t={s}><KorbInhalt t={s} hupf={c((s - M.bewegen5) * 4)} /></Korb>
          </g>
        </Zeit>
        <Zeit s={s} a={M.heisst6} b={M.je7 - 0.05} g={1.2} x={-30}>
          {new Array(7).fill(0).map((_, i) => { const k = rein(s, M.aktien6 - 0.1 + i * 0.12, 0.35); return k <= 0.01 ? null : <g key={i} transform={`translate(${-150 + (1 - k) * (i % 2 ? 600 : -600)} ${-i * 64}) rotate(${(i % 3 - 1) * 4})`}><Aktie /></g>; })}
          <g transform={`translate(220 -300) scale(${1.25 * rein(s, M.zusammen6, 0.4)})`}><rect x={-120} y={-70} width={240} height={140} rx={18} fill={F.amber} stroke={F.k} strokeWidth={6} /><text y={-12} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={36} fill={F.br0}>alle Aktien</text><text y={36} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={36} fill={F.br0}>× Preis</text></g>
        </Zeit>
        <Zeit s={s} a={M.je7} b={M.bsp0} g={1.25}>
          {[[-340, 60, '#9C7BEF', 1], [-70, 130, '#5B8DEF', 4], [205, 230, EN.chip, 12]].map(([x, w, farbe, n], i) => (
            <g key={i} transform={`translate(${x} 0)`}>
              <Firma w={w as number} h={w as number} farbe={farbe as string} />
              <g transform={`translate(${(w as number) / 2 + 50} 0)`}><Stapel n={Math.round(lauf(s, M.mehr7 + i * 0.18, M.mehr7 + 0.7 + i * 0.18, 0, n as number, (x) => x))} r={40} /></g>
            </g>
          ))}
        </Zeit>
      </Szene>
      <NZ s={s} ab={M.boersenwert5} bis={M.deshalb5 - 0.05} text="Börsenwert" unter="bestimmt das Gewicht" farbe={FARBE.neon} />
      <NZ s={s} ab={M.aktien6} bis={M.je7 - 0.05} text="Börsenwert" unter="= was alle Aktien zusammen kosten" />
      <NZ s={s} ab={M.mehr7} bis={M.bsp0} text="größer = mehr Geld" farbe={FARBE.neon} />

      {/* Abschnitt 2, Beispiel: 1.000 € in den Korb, echter Beleg mit Nvidia-Zeile und Top-10-Summe, 73 % USA */}
      <Szene s={s} ab={M.bsp0} bis={M.folge0}>
        <Zeit s={s} a={M.bsp0 + 0.2} b={M.davon9 - 0.05} g={1.4}>
          <Korb t={s} etikett="dein ETF"><KorbInhalt klein={0.7} gross={0} /></Korb>
          {new Array(10).fill(0).map((_, i) => { const a0 = M.tausend8 - 0.1 + i * 0.09, k = lauf(s, a0, a0 + 0.45, 0, 1); return k <= 0 ? null : <g key={i} transform={`translate(${mix(-420 + (i % 5) * 40, -200 + (i % 5) * 100, k)} ${mix(-640 + Math.floor(i / 5) * 60, -300 - Math.floor(i / 5) * 40, k)}) rotate(${(1 - k) * -30 + (i % 3 - 1) * 8})`}><Schein wert="100" /></g>; })}
        </Zeit>
        <Zeit s={s} a={M.usa11} b={M.folge0} g={1.2}><Waffel teil={73} an={lauf(s, M.usa11, M.viertel11 + 0.4, 0, 100, (x) => x)} /></Zeit>
      </Szene>
      <Beleg s={s} ab={M.davon9} bis={M.usa11 - 0.05} bild="reels/etf-nvidia/beleg-msci-top10.png" h={454} marker={[[40, 153, 680], [40, 411, 680]]} markerAb={M.vierzig9 - 0.2} markerBis={M.zahl10 + 0.5} markerHoehe={29} />
      <NZ s={s} ab={M.tausend8} bis={M.davon9 - 0.05} text="1.000 €" unter="in einem MSCI-World-ETF" farbe={FARBE.neon} />
      <NZ s={s} ab={M.vierzig9} bis={M.zehn10 - 0.05} text="40 €" unter="in Nvidia (4,04 %)" />
      <NZ s={s} ab={M.zehn10} bis={M.usa11 - 0.05} text="264 €" unter="in den 10 größten (26,40 %)" />
      <NZ s={s} ab={M.viertel11} bis={M.folge0} text="73 %" unter="in Firmen aus den USA" />

      {/* Abschnitt 3, Folge: 40 € = 10 Münzen à 4 €; 10 % weniger = eine Münze fällt. Kleine Firma: nur Cent */}
      <Szene s={s} ab={M.folge0} bis={M.haken0}>
        <Zeit s={s} a={M.folge0 + 0.2} b={M.andere13 - 0.05} x={-60} g={1.25}>
          <Stapel n={s > M.verliert12 ? 9 : 10} />
          <g transform={`translate(0 ${-14 - (s > M.verliert12 ? 9 : 10) * 22})`}><Chip t={s} laune={s > M.verliert12 ? -0.7 : 0.4} schreck={s > M.verliert12 && s < M.verliert12 + 1 ? 0.7 : 0} name="Nvidia" /></g>
          {s > M.verliert12 && (() => { const d = s - M.verliert12, x = 90 + d * 260, y = -14 - 9 * 22 + 300 * d * d - 120 * d; return <g transform={`translate(${x} ${Math.min(-14, y)})`}><g transform="scale(1 1)"><rect x={-70} y={-11} width={140} height={22} fill={F.br3} stroke={F.k} strokeWidth={5} /><ellipse cy={-11} rx={70} ry={11} fill={FARBE.rot} stroke={F.k} strokeWidth={5} /></g></g>; })()}
          <g transform="translate(-200 -120)" opacity={rein(s, M.prozent12, 0.4)}><Schild text="1 Münze = 4 €" breite={250} farbe={F.amber} schrift={F.br0} /></g>
        </Zeit>
        <Zeit s={s} a={M.andere13} b={M.haken0}>
          <g transform="translate(-360 0)"><Firma w={46} h={46} farbe="#9C7BEF" /></g>
          <path d="M-330 -60 L-120 -330" stroke={F.mint} strokeWidth={4} strokeDasharray="10 10" opacity={0.6} />
          <g transform="translate(80 -10) scale(1.15)"><Lupe glanz={Math.sin(s * 2)} /></g>
          <g transform="translate(57 -355)">
            <g transform={`translate(0 95) scale(${1 - 0.1 * lauf(s, M.cent13 - 0.3, M.cent13, 0, 1)})`}><Firma w={150} h={150} farbe="#9C7BEF" name="0,80 €" schrift={34} /></g>
            {s > M.cent13 - 0.3 && <g transform={`translate(${60 + (s - M.cent13 + 0.3) * 60} ${-40 + 260 * Math.min(0.6, (s - M.cent13 + 0.3)) ** 2})`} opacity={1 - c((s - M.cent13 - 0.3) * 2)}><Muenze r={16} /></g>}
          </g>
        </Zeit>
      </Szene>
      <NZ s={s} ab={M.prozent12} bis={M.andere13 - 0.05} text="−4 €" unter="wenn Nvidia 10 % fällt" farbe={FARBE.rot} />
      <NZ s={s} ab={M.cent13} bis={M.haken0} text="−8 Cent" unter="bei einer Firma mit 0,08 % Gewicht" />

      {/* Abschnitt 4, Haken: gleich verteilt (gibt es nicht) gegen dein ETF; die Großen fallen, der Korb fällt mit */}
      <Szene s={s} ab={M.haken0} bis={M.tipp0}>
        <Zeit s={s} a={M.haken0 + 0.25} b={M.fallen15 - 0.05} x={-262} g={0.82}><Korb t={s} etikett="gleich verteilt"><KorbInhalt gleich /></Korb><g transform="translate(0 -230)"><Kreuz k={rein(s, M.nicht14, 0.35)} /></g></Zeit>
        <Zeit s={s} a={M.gestreut14 - 0.2} b={M.fallen15 - 0.05} x={262} g={0.82}><Korb t={s} etikett="dein ETF"><KorbInhalt /></Korb></Zeit>
        <Zeit s={s} a={M.fallen15} b={M.tipp0} g={1.42} x={-20}>
          <g transform={`translate(0 ${70 * lauf(s, M.ganze15, M.ganze15 + 0.6, 0, 1)})`}><Korb t={s} wackel={c((s - M.ganze15) * 3) * (1 - c((s - M.ganze15 - 0.8) * 2))}><KorbInhalt t={s} rot={lauf(s, M.fallen15, M.fallen15 + 0.5, 0, 1)} sink={lauf(s, M.fallen15 + 0.1, M.ganze15, 0, 0.6)} /></Korb></g>
        </Zeit>
        {s > M.ganze15 && <g transform={`translate(420 ${-600 + 30 * Math.sin((s - M.ganze15) * 4)})`} opacity={rein(s, M.ganze15, 0.3)}><Pfeil /></g>}
        {s > M.kleinen15 && [-200, -100, 0, 100].map((x, i) => <g key={x} transform={`translate(${x - 60} ${-250 - 20 * Math.abs(Math.sin(s * 5 + i))}) scale(0.4)`} opacity={rein(s, M.kleinen15 + i * 0.08, 0.3)}><Pfeil runter={false} farbe={FARBE.neon} /></g>)}
      </Szene>
      <NZ s={s} ab={M.nicht14} bis={M.fallen15 - 0.05} text="breit ≠ gleich" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.fallen15 + 0.2} bis={M.tipp0} text="Top 10 = 26 %" unter="deines Geldes" farbe={FARBE.rot} />

      {/* Abschnitt 5, Tipp: Factsheet mit Lupe, Top-10-Zeilen; der Korb hängt an den Fäden der Großen */}
      <Szene s={s} ab={M.tipp0} bis={99}>
        <Zeit s={s} a={M.tipp0 + 0.2} b={M.dann17 - 0.05} g={1.55} x={-90}>
          <Factsheet zeilen={Math.floor(lauf(s, M.zehn16 - 0.3, M.anteil16 + 0.2, 0, 10, (x) => x))} mark={s > M.anteil16 ? 1 : -1} />
          <g transform={`translate(${mix(260, 120, rein(s, M.factsheet16, 0.8))} ${mix(60, -80, rein(s, M.zehn16, 0.8))}) scale(0.62)`}><Lupe glanz={Math.sin(s * 2)} /></g>
        </Zeit>
        <Zeit s={s} a={M.dann17} b={99}>
          {(() => {
            const schwank = Math.sin(s * 2.2) * 12, boden = -100, rand = boden - 260 * 1.05, glueh = s > M.abhaengt17;
            return (
              <g>
                {TOP10.map((_, i) => {
                  const b = topBlock(i)[2] * 0.95, bx = -430 + i * 95.5, by = -560 + (i % 2) * 36 + Math.sin(s * 2 + i) * 8, k = lauf(s, M.dann17 + i * 0.05, M.dann17 + 0.5 + i * 0.05, 0, 1), zx = -300 + i * 66.7 + schwank;
                  return (
                    <g key={i} opacity={k}>
                      <line x1={bx} y1={by} x2={zx} y2={rand} stroke={glueh ? FARBE.neon : F.mint} strokeWidth={glueh ? 6 : 3.5} opacity={0.9} />
                      <g transform={`translate(${bx} ${by})`}><Firma w={b} h={b} farbe={i === 1 ? EN.chip : FIRMEN[i]} /></g>
                    </g>
                  );
                })}
                <g transform={`translate(${schwank} ${boden}) scale(1.05)`}><Korb t={s} etikett="dein Geld"><KorbInhalt gross={0} /></Korb></g>
              </g>
            );
          })()}
        </Zeit>
      </Szene>
      <NZ s={s} ab={M.zehn16} bis={M.dann17 - 0.05} text="Top 10" unter="steht im Factsheet deines ETFs" farbe={FARBE.neon} />

      <Linie s={s} rot={crash} />
      <Quelle s={s} ab={0} bis={M.und0} text="Quelle: t3n, 22.11.2026" />
      <Quelle s={s} ab={M.kurs1} bis={M.firmen2 - 0.1} text="Schlusskurse Nvidia in US-Dollar, Yahoo Finance" />
      <Quelle s={s} ab={M.ueber2} bis={M.regel0} text="Quelle: MSCI World Factsheet, 30.11.2026" />
      <Quelle s={s} ab={M.davon9} bis={M.folge0} text="Quelle: MSCI World Factsheet, 30.11.2026" />
      <Quelle s={s} ab={M.prozent12} bis={M.haken0} text="Rechnung: 1.000 € × Gewicht × 10 %" />
      <Titel s={s} kapitel={KAPITEL} /><Untertitel s={s} worte={Z.worte} gruen={GRUEN} rot={ROT} ersatz={ERSATZ} /><Zeichen s={s} />
      <Tonspur ordner="reels/etf-nvidia" worte={Z.worte} musik="reels/etf-nvidia/musik.wav" pegel={1.35} />
      {ABSCHNITTE.map((a) => <Klang key={a} ab={a} n="whoosh" v={0.22} />)}
      <Klang ab={M.und0 + 0.35} n="minus" v={0.3} />
      <Klang ab={M.auf1 + 0.14} n="minus" v={0.25} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Klang key={`t${i}`} ab={M.ueber2 + i * 0.22} n="tick" v={0.16} />)}
      <Klang ab={M.einzige3} n="pop" v={0.26} />
      <Klang ab={M.boersenwert5} n="stempel" v={0.4} />
      {[0, 1, 2].map((i) => <Klang key={`a${i}`} ab={M.aktien6 + i * 0.24} n="pop" v={0.2} />)}
      <Klang ab={M.mehr7} n="ding" v={0.3} />
      <Klang ab={M.tausend8} n="whoosh" v={0.24} />
      <Klang ab={M.vierzig9} n="tick" v={0.2} /><Klang ab={M.zahl10} n="tick" v={0.2} />
      <Klang ab={M.verliert12} n="minus" v={0.3} />
      <Klang ab={M.cent13} n="pop" v={0.22} />
      <Klang ab={M.nicht14} n="stempel" v={0.46} />
      <Klang ab={M.ganze15} n="minus" v={0.32} />
      <Klang ab={M.anteil16} n="ding" v={0.32} />
    </AbsoluteFill>
  );
};

export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: FARBE.nacht}}>
    <Grund s={3} art="leer" eigen={<Boersensaal t={3} rot={0.8} />} rot={0.5} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform={`translate(300 ${BODEN}) scale(1.35)`}><Chip t={1} laune={-0.8} schreck={0.7} riss={0.55} name="Nvidia" /></g>
      <g transform={`translate(780 ${BODEN + 20}) scale(0.78) rotate(5)`}><Korb t={0}><KorbInhalt mark={1} rot={0.6} sink={0.4} /></Korb></g>
      <g transform={`translate(800 ${BODEN - 470})`}><Pfeil /></g>
      <path d={`M0 ${BODEN}H1080`} stroke={FARBE.rot} strokeWidth={11} />
    </svg>
    <div style={{position: 'absolute', left: 70, right: 40, top: 240, fontFamily: FONT.body, fontWeight: 900, fontSize: 122, lineHeight: 1.06, letterSpacing: '-0.045em', color: FARBE.weiss}}>Nvidia fällt.<br /><span style={{color: FARBE.rot}}>Dein ETF</span> auch?</div>
  </AbsoluteFill>
);
