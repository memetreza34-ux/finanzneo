import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import D from './automaten.json';
import {FONT} from '../../../src/brand/fonts';
import {Auf, Beleg, BODEN, c, EXPO, FARBE, Grund, Kapitel, Klang, lauf, Linie, LinienChart, Quelle, rein, schwung, Szene, Timing, Titel, Tonspur, Untertitel, useSekunde, weg, Zahl, zahlDe, Zeichen, zeiten, zweier} from '../../../src/shorts/kern';
import {F} from '../../../src/shorts/motive';
import {Bank, Buendel} from '../reel-03_girokonto-zinsen/Zeichnungen';
import {Kasse} from '../reel-05_umtausch-laden/Zeichnungen';
import {Bankenstrasse, Geldautomat, Geldtransporter, KartenHeld, RastWC} from './Zeichnungen';

// SHORT „Geld abheben: Warum kostet das Geld?“ (29.11.2026). Stil Mix 2D, Skript „Faden statt Stakkato“. Fakten: ./quellen.md
// Faden: Geld abheben kostet, weil der Automat oft einer fremden Bank gehört; der Preis muss vorher auf den Bildschirm, du kannst abbrechen.
// Durchlaufend: deine Bankkarte (Karten-Held) will fünfzig Euro am fremden Automaten. Signatur: Automat streckt eine Hand aus,
// Geldtransporter füllt ihn, Gebühr zählt auf dem Bildschirm hoch, Raststätten-WC mit Drehkreuz, Automaten verschwinden aus der Reihe,
// Knöpfe „Abbrechen/Bestätigen“, Supermarktkasse zahlt aus. Hintergrund: Bankenstraße, deren „€ 24h“-Schilder ausgehen.
const {t, frames} = zeiten(Z as Timing);
export const FRAMES = frames;

const M = {
  fuenfzig: t(0, 'fünfzig'), automat: t(1, 'automat'), geld1: t(1, 'geld'), eigenes: t(1, 'eigenes'), warum: t(2, 'warum'),
  frage: t(3) - 0.2,
  ecke0: t(4) - 0.2, deiner: t(4, 'deiner'), fremden: t(4, 'fremden'),
  stellt0: t(5) - 0.1, fuellt: t(5, 'füllt'), scheinen: t(5, 'scheinen'), bezahlen: t(5, 'bezahlen'), zwei: t(5, 'zwei'), sechs: t(5, 'sechs'),
  wc0: t(6) - 0.15, toilette: t(6, 'toilette'), brauchst: t(6, 'brauchst'), jetzt: t(6, 'jetzt'), zahlst: t(6, 'zahlst'),
  weg0: t(7) - 0.2, oefter: t(7, 'öfter'), verschw: t(7, 'verschwinden'),
  chart0: t(8) - 0.15, land: t(8, 'deutschland'), fuenfzigT: t(8, 'fünfzigtausend'), weniger: t(8, 'weniger'),
  dich0: t(9) - 0.2, preis: t(9, 'preis'), zeigen: t(9, 'zeigen'), raus: t(9, 'rauskommt'),
  gesetz0: t(10) - 0.15, gesetz: t(10, 'gesetz'), abbrechen: t(10, 'abbrechen'), abgebucht: t(10, 'abgebucht'),
  tipp0: t(11) - 0.2, liest: t(11, 'liest'), bildschirm: t(11, 'bildschirm'), drueckst: t(11, 'drückst'), bestaetigen: t(11, 'bestätigen'),
  kasse0: t(12) - 0.15, bargeld: t(12, 'bargeld'), supermarkt: t(12, 'supermarktkasse'), keine: t(12, 'keine'),
  ende: t(13) - 0.2, nichts: t(13, 'nichts'), folge: t(14) - 0.1,
};
const ABSCHNITTE = [M.frage, M.ecke0, M.weg0, M.dich0, M.tipp0];
const KAPITEL: Kapitel[] = [
  {ab: -1, a: 'Geld abheben:', b: 'Warum kostet das?'},
  {ab: M.ecke0, a: 'Der Automat an', b: 'der Ecke ist fremd'},
  {ab: M.weg0, a: 'Immer weniger', b: 'Geldautomaten'},
  {ab: M.dich0, a: 'Was das für', b: 'dich heißt'},
  {ab: M.tipp0, a: 'So zahlst du', b: 'keine Gebühr'},
  {ab: M.ende, a: 'Geld abheben', b: 'muss nichts kosten'},
];
const GRUEN = ['abbrechen', 'bestätigen', 'supermarktkasse', 'bildschirm', 'nichts'];
const ROT = ['fremden', 'fremde', 'verschwinden', 'weniger', 'bezahlen', 'zahlst'];
const ERSATZ: Record<string, string> = {fünfzig: '50', zwei: '2', sechs: '6', fünfzigtausend: '50.000'};
const ROT_F = FARBE.rot;
const GEBUEHR = 'Gebühr\n4,95 €';

const NZ: React.FC<React.ComponentProps<typeof Zahl>> = (p) => <Zahl {...p} ab={p.ab > 0.5 ? p.ab + 0.14 : p.ab} />;
const Zeit: React.FC<{s: number; a: number; b: number; x?: number; g?: number; children: React.ReactNode}> = ({s, a, b, x = 0, g = 1, children}) => {
  if (s < a || s > b + 0.2) return null;
  const r = weg(s, b, 0.18);
  return <g transform={`translate(${x} 0) scale(${1 - r})`}><Auf s={s} ab={a} g={g}>{children}</Auf></g>;
};
/** Echte Bundesbank-Reihe: Geldautomaten im Inland, Halbjahresende 2023–2025 */
const PUNKTE = D.werte.map((w, i) => [i, w.wert] as [number, number]);

export const Short: React.FC = () => {
  const s = useSekunde(), z = zweier(s);
  const rot = s >= M.verschw - 0.2 && s < M.chart0 ? 0.45 * rein(s, M.verschw - 0.2, 0.3) : 0;
  const aus = lauf(s, M.verschw - 0.4, M.weniger, 0, 0.7);
  // Hook: Bildschirm zeigt 50 €, dann streckt der Automat die Hand aus
  const hookAnzeige = s < M.fuenfzig ? 'Hallo!' : s < M.geld1 ? '50 €' : '50 €\n+ Gebühr';
  // Gebühr zählt hoch: knapp zwei bis sechs Euro
  const gebuehr = lauf(s, M.zwei - 0.1, M.sechs + 0.1, 1.95, 6, EXPO);
  // Automaten in der Reihe verschwinden nacheinander, nur der fremde bleibt
  const reihe = [-420, -210, 0, 210];
  return (
    <AbsoluteFill style={{background: FARBE.nacht}}>
      <Grund s={s} art="leer" abschnitte={ABSCHNITTE} rot={rot} nacht={0.7} eigen={<Bankenstrasse t={s} aus={aus} />} />

      {/* 0–2: Du willst nur schnell fünfzig Euro abheben. Und der Automat will Geld dafür, für dein eigenes Geld. Warum kostet Geld abheben überhaupt Geld? */}
      <Szene s={s} ab={0} bis={M.frage}>
        <Zeit s={s} a={0.15} b={M.frage} x={-230} g={1.0}><Geldautomat t={z} schild="€ 24h" anzeige={hookAnzeige} anzeigeFarbe={s < M.geld1 ? F.mint : ROT_F} laune={s < M.automat ? 0.4 : 0.9} blick={1} hand={0.6 * schwung(z, M.geld1)} /></Zeit>
        <g transform={`translate(${lauf(s, 0, 1.0, 760, 290, EXPO)} 0) scale(1.05)`}>
          <KartenHeld t={z} geh={s < 1.0 ? 1 : 0} laune={s < M.geld1 ? 0.7 : s < M.warum ? -0.8 : -0.3} blick={-1} />
        </g>
        {s > M.warum && <g transform={`translate(290 ${-480 - Math.abs(Math.sin(z * 5)) * 20}) scale(${schwung(z, M.warum)})`}><text textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={130} fill={F.amber} stroke={F.k} strokeWidth={8} paintOrder="stroke">?</text></g>}
      </Szene>
      <Klang ab={0.2} n="pop" v={0.22} /><Klang ab={M.fuenfzig} n="ding" v={0.32} /><Klang ab={M.geld1} n="minus" v={0.26} /><Klang ab={M.warum} n="schnipp" v={0.22} />
      <NZ s={s} ab={0} bis={M.geld1} text="50 €" unter="schnell abheben" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.geld1} bis={M.frage} text="+ Gebühr" unter="für dein eigenes Geld" farbe={ROT_F} />

      {/* 3: Aber was hat es damit auf sich? */}
      <Szene s={s} ab={M.frage} bis={M.ecke0}>
        <g transform="translate(-200 0)"><Auf s={s} ab={M.frage + 0.08} g={1.0}><Geldautomat t={z} schild="€ 24h" anzeige={'50 €\n+ Gebühr'} anzeigeFarbe={ROT_F} laune={0.9} blick={1} /></Auf></g>
        <g transform="translate(260 0)"><Auf s={s} ab={M.frage + 0.16} g={1.15}><KartenHeld t={z} laune={-0.4} blick={-1} /></Auf></g>
      </Szene>
      <NZ s={s} ab={M.frage} bis={M.ecke0} text="Warum?" farbe={FARBE.weiss} />

      {/* 4: Der Automat an der Ecke gehört oft gar nicht deiner Bank, sondern einer fremden. */}
      <Szene s={s} ab={M.ecke0} bis={M.stellt0}>
        <Zeit s={s} a={M.deiner - 0.25} b={M.stellt0} x={-250} g={0.62}><Bank auf={1} licht={1} t={s} /></Zeit>
        {s > M.deiner - 0.1 && <text x={-250} y={-440} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={42} fill={FARBE.neon} opacity={rein(s, M.deiner - 0.1, 0.3)}>deine Bank</text>}
        <Zeit s={s} a={M.ecke0 + 0.15} b={M.stellt0} x={260} g={1.0}><Geldautomat t={z} schild={s < M.fremden - 0.1 ? '€ 24h' : 'FREMDE BANK'} anzeige="Willkommen" laune={s < M.fremden ? 0.5 : 0.9} blick={-1} /></Zeit>
        {s > M.fremden && <path d={`M-60 -250 L${-60 + 130 * c((s - M.fremden) * 3)} -250`} stroke={ROT_F} strokeWidth={10} strokeLinecap="round" strokeDasharray="20 14" />}
      </Szene>
      <Klang ab={M.deiner} n="pop" v={0.22} /><Klang ab={M.fremden} n="minus" v={0.26} />
      <NZ s={s} ab={M.ecke0 + 0.1} bis={M.fremden - 0.1} text="an der Ecke" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.fremden - 0.1} bis={M.stellt0} text="fremd" unter="der Automat einer anderen Bank" farbe={ROT_F} />

      {/* 5: Die stellt ihn hin, füllt ihn mit Scheinen und lässt sich das bezahlen, je nach Bank knapp zwei bis sechs Euro. */}
      <Szene s={s} ab={M.stellt0} bis={M.wc0}>
        <Zeit s={s} a={M.stellt0 + 0.1} b={M.wc0} x={110} g={0.98}><Geldautomat t={z} schild="FREMDE BANK" anzeige={s < M.bezahlen ? 'wird befüllt' : `Gebühr\n${zahlDe(gebuehr, 2)} €`} anzeigeFarbe={s < M.bezahlen ? F.mint : F.amber} laune={s < M.bezahlen ? 0.5 : 0.95} blick={-1} hand={s > M.bezahlen ? 0.45 * schwung(z, M.bezahlen) : 0} /></Zeit>
        <g transform={`translate(${lauf(s, M.fuellt - 0.6, M.fuellt + 0.1, -1150, -310, EXPO) - lauf(s, M.bezahlen, M.bezahlen + 0.7, 0, 900, EXPO)} 0) scale(0.72)`}><Geldtransporter t={s < M.fuellt + 0.1 || s > M.bezahlen ? z : 0} tuer={lauf(s, M.fuellt + 0.05, M.fuellt + 0.35, 0, 1)} /></g>
        {[0, 1, 2].map((i) => { const k = lauf(s, M.scheinen - 0.35 + i * 0.15, M.scheinen + 0.15 + i * 0.15, 0, 1); return k > 0 && k < 1 ? <g key={i} transform={`translate(${-470 + k * 520} ${-170 - Math.sin(k * Math.PI) * 300 - k * 120}) rotate(${k * 30}) scale(${0.55 * (1 - k * 0.5)})`}><Buendel i={i} /></g> : null; })}
      </Szene>
      <Klang ab={M.fuellt} n="whoosh" v={0.22} /><Klang ab={M.scheinen} n="pop" v={0.24} /><Klang ab={M.bezahlen} n="minus" v={0.24} /><Klang ab={M.zwei} n="tick" v={0.18} /><Klang ab={M.sechs} n="ding" v={0.32} />
      <NZ s={s} ab={M.stellt0 + 0.1} bis={M.bezahlen - 0.1} text="Scheine rein" unter="Aufstellen und Befüllen kostet" farbe={F.amber} />
      <NZ s={s} ab={M.bezahlen - 0.1} bis={M.wc0} text="1,95–6 €" unter="pro Abhebung, je nach Bank" farbe={ROT_F} />
      <Quelle s={s} ab={M.bezahlen} bis={M.wc0} text="Stiftung Warentest, 08.04.2024 · fremder Automat, Girocard" />

      {/* 6: Das ist wie bei der Toilette an der Raststätte: Du brauchst sie jetzt, also zahlst du. */}
      <Szene s={s} ab={M.wc0} bis={M.weg0}>
        <Zeit s={s} a={M.wc0 + 0.1} b={M.weg0} x={-170} g={1.2}><RastWC t={z} dreh={lauf(s, M.zahlst + 0.1, M.zahlst + 0.6, 0, 1, EXPO)} muenze={lauf(s, M.zahlst - 0.3, M.zahlst + 0.1, 0, 1)} tuer={lauf(s, M.zahlst + 0.4, M.zahlst + 0.8, 0, 1)} /></Zeit>
        <g transform={`translate(${lauf(s, M.wc0, M.brauchst, 700, 330, EXPO) - lauf(s, M.zahlst + 0.5, M.zahlst + 1.1, 0, 120)} 0) scale(1.0)`}>
          <KartenHeld t={z} geh={s < M.brauchst ? 1 : 0} kreuz={s > M.brauchst - 0.2 && s < M.zahlst + 0.4 ? 1 : 0} laune={s < M.zahlst ? -0.7 : 0.8} blick={-1} arm={s > M.zahlst - 0.4 && s < M.zahlst + 0.3 ? 0 : 0} />
        </g>
        {s > M.jetzt && s < M.zahlst && <g transform={`translate(330 -430) scale(${schwung(z, M.jetzt)})`}><text textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={110} fill={ROT_F} stroke={F.k} strokeWidth={8} paintOrder="stroke">!!</text></g>}
      </Szene>
      <Klang ab={M.jetzt} n="schnipp" v={0.22} /><Klang ab={M.zahlst} n="tick" v={0.2} /><Klang ab={M.zahlst + 0.3} n="pop" v={0.22} />
      <NZ s={s} ab={M.wc0 + 0.1} bis={M.zahlst - 0.1} text="dringend?" farbe={F.amber} />
      <NZ s={s} ab={M.zahlst - 0.1} bis={M.weg0} text="dann zahlst du" farbe={ROT_F} />

      {/* 7: Und an so einem fremden Automaten landest du immer öfter, weil die Automaten verschwinden. */}
      <Szene s={s} ab={M.weg0} bis={M.chart0}>
        {reihe.map((x, i) => {
          const a = M.verschw - 0.25 + i * 0.22, k = lauf(s, a, a + 0.35, 0, 1, EXPO);
          return k < 1 ? <g key={x} transform={`translate(${x - 0} 0) scale(${1 - k} ${1 - k * 0.3})`}><Auf s={s} ab={M.weg0 + 0.1 + i * 0.06} g={0.55}><Geldautomat t={z + i} schild="€ 24h" anzeige="" laune={k > 0 ? -0.6 : 0.4} aus={lauf(s, a - 0.3, a, 0, 1)} /></Auf></g> : null;
        })}
        <g transform="translate(420 0)"><Auf s={s} ab={M.weg0 + 0.35} g={0.55}><Geldautomat t={z + 7} schild="FREMDE BANK" anzeige={'Gebühr'} anzeigeFarbe={F.amber} laune={0.9} blick={-1} /></Auf></g>
      </Szene>
      {reihe.map((_, i) => <Klang key={i} ab={M.verschw - 0.2 + i * 0.22} n="minus" v={0.16} />)}
      <NZ s={s} ab={M.weg0 + 0.1} bis={M.verschw - 0.1} text="immer öfter" unter="am fremden Automaten" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.verschw - 0.1} bis={M.chart0} text="weg" unter="Automaten verschwinden" farbe={ROT_F} />

      {/* 8: In ganz Deutschland stehen nicht mal mehr fünfzigtausend, und jedes Jahr werden es weniger. */}
      <LinienChart s={s} ab={M.chart0} bis={M.dich0} punkte={PUNKTE} bisX={lauf(s, M.land - 0.2, M.weniger + 0.3, 0, 5)} yVon={47500} yBis={52500} yTicks={[48000, 50000, 52000]} yText={(v) => zahlDe(v)} xTicks={[[0, '2023'], [2, '2024'], [4, '2025']]} farbe={() => ROT_F} />
      <Klang ab={M.land} n="whoosh" v={0.22} /><Klang ab={M.weniger} n="minus" v={0.26} />
      <NZ s={s} ab={M.chart0 + 0.1} bis={M.dich0} text="unter 50.000" unter="Geldautomaten in Deutschland (Ende 2025: 48.055)" farbe={ROT_F} />
      <Quelle s={s} ab={M.chart0 + 0.2} bis={M.dich0} text="Deutsche Bundesbank, Zahlungsverkehrsstatistik 07/2026 · je Halbjahresende" />

      {/* 9: Das heißt für deine fünfzig Euro: Der fremde Automat muss dir den Preis zeigen, bevor das Geld rauskommt. */}
      <Szene s={s} ab={M.dich0} bis={M.gesetz0}>
        <Auf s={s} ab={M.dich0 + 0.1} g={1.12}><Geldautomat t={z} schild="FREMDE BANK" anzeige={s < M.preis - 0.1 ? '50 €' : GEBUEHR} anzeigeFarbe={s < M.preis - 0.1 ? F.mint : F.amber} laune={s < M.zeigen ? 0.3 : -0.2} blick={0} knopfA={s > M.zeigen ? 0.6 + 0.4 * Math.sin(s * 8) : 0} knopfB={s > M.zeigen ? 0.6 + 0.4 * Math.sin(s * 8 + 3) : 0} /></Auf>
        {s > M.preis && <g transform={`translate(-260 -400) scale(${schwung(z, M.preis)})`}><path d="M0 0 L110 40" stroke={FARBE.neon} strokeWidth={12} strokeLinecap="round" /><path d="M110 40 l-36 6 l14 -32 Z" fill={FARBE.neon} stroke={FARBE.neon} strokeWidth={8} strokeLinejoin="round" /></g>}
      </Szene>
      <Klang ab={M.preis} n="ding" v={0.3} />
      <NZ s={s} ab={M.dich0 + 0.1} bis={M.preis - 0.1} text="50 €" unter="am fremden Automaten" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.preis - 0.1} bis={M.gesetz0} text="vorher" unter="Preis steht auf dem Bildschirm" farbe={FARBE.neon} />

      {/* 10: So steht es im Gesetz, damit du noch abbrechen kannst, bevor etwas abgebucht wird. */}
      <Beleg s={s} ab={M.gesetz0} bis={M.tipp0} bild="reels/geld-abheben/beleg-egbgb-17a.png" w={960} h={300} marker={[[376, 172, 222], [60, 238, 346]]} markerAb={M.gesetz + 0.3} markerBis={M.abbrechen + 0.2} markerHoehe={34} grund="#EEF0F5" />
      <Quelle s={s} ab={M.gesetz0 + 0.2} bis={M.tipp0} text="Art. 248 § 17a EGBGB · gesetze-im-internet.de" />
      <Klang ab={M.abbrechen} n="stempel" v={0.42} />
      <NZ s={s} ab={M.gesetz0 + 0.1} bis={M.abbrechen - 0.1} text="Gesetz" unter="Preis vor der Abhebung zeigen" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.abbrechen - 0.1} bis={M.tipp0} text="abbrechen" unter="bevor etwas abgebucht wird" farbe={FARBE.neon} />

      {/* 11: Am fremden Automaten liest du also erst den Bildschirm und drückst dann auf Bestätigen. */}
      <Szene s={s} ab={M.tipp0} bis={M.kasse0}>
        <Zeit s={s} a={M.tipp0 + 0.15} b={M.kasse0} x={240} g={1.0}><Geldautomat t={z} schild="FREMDE BANK" anzeige={s < M.bestaetigen ? GEBUEHR : 'Danke!'} anzeigeFarbe={s < M.bestaetigen ? F.amber : F.mint} laune={0.6} blick={-1} knopfB={s > M.drueckst ? rein(s, M.bestaetigen - 0.1, 0.2) : 0} geld={lauf(s, M.bestaetigen + 0.2, M.bestaetigen + 0.7, 0, 1)} /></Zeit>
        <g transform={`translate(${lauf(s, M.tipp0, M.liest, -760, -250, EXPO) + lauf(s, M.drueckst - 0.2, M.bestaetigen, 0, 60)} 0) scale(1.1)`}>
          <KartenHeld t={z} geh={s < M.liest ? 1 : 0} laune={s < M.bestaetigen ? 0.3 : 0.9} blick={s > M.liest && s < M.drueckst ? 0.6 + 0.4 * Math.sin(s * 6) : 1} arm={lauf(s, M.drueckst - 0.2, M.bestaetigen, 0, 1, EXPO)} />
        </g>
      </Szene>
      <Klang ab={M.bestaetigen} n="ding" v={0.32} /><Klang ab={M.bestaetigen + 0.3} n="pop" v={0.22} />
      <NZ s={s} ab={M.tipp0 + 0.1} bis={M.drueckst - 0.1} text="1. lesen" unter="was der Bildschirm verlangt" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.drueckst - 0.1} bis={M.kasse0} text="2. bestätigen" unter="oder abbrechen" farbe={FARBE.neon} />

      {/* 12: Oder hol dir dein Bargeld beim Einkauf an der Supermarktkasse, da kostet es dich keine Gebühr. */}
      <Szene s={s} ab={M.kasse0} bis={M.ende}>
        <Zeit s={s} a={M.kasse0 + 0.15} b={M.ende} x={230} g={1.15}><Kasse t={z} schub={lauf(s, M.supermarkt - 0.2, M.supermarkt + 0.3, 0, 1, EXPO)} laune={0.8} /></Zeit>
        <g transform={`translate(${lauf(s, M.kasse0, M.bargeld + 0.3, -760, -250, EXPO)} 0) scale(1.2)`}>
          <KartenHeld t={z} geh={s < M.bargeld + 0.3 ? 1 : 0} tuete laune={s < M.keine ? 0.6 : 1} blick={1} scheine={lauf(s, M.supermarkt + 0.2, M.supermarkt + 0.6, 0, 1, EXPO)} sprung={lauf(s, M.keine, M.keine + 0.5, 0, 1)} />
        </g>
      </Szene>
      <Klang ab={M.supermarkt} n="pop" v={0.24} /><Klang ab={M.keine} n="ding" v={0.34} />
      <NZ s={s} ab={M.kasse0 + 0.1} bis={M.keine - 0.1} text="beim Einkauf" unter="Bargeld an der Kasse" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.keine - 0.1} bis={M.ende} text="0 € Gebühr" unter="an der Supermarktkasse, bis 200 €" farbe={FARBE.neon} />
      <Quelle s={s} ab={M.kasse0 + 0.2} bis={M.ende} text="Stiftung Warentest, 19.03.2025 · meist nur mit Einkauf und Girocard" />

      {/* 13–14: Dann kostet Geld abheben wieder gar nichts. Folge finanzneo für mehr. */}
      <Szene s={s} ab={M.ende} bis={99}>
        <Zeit s={s} a={M.ende + 0.15} b={99} x={240} g={0.95}><Geldautomat t={z} schild="FREMDE BANK" anzeige="Schade!" anzeigeFarbe={F.amber} laune={s < M.nichts ? 0.2 : -0.7} blick={-1} hand={0.5 * (1 - lauf(s, M.nichts - 0.2, M.nichts + 0.3, 0, 1))} /></Zeit>
        <g transform="translate(-230 0)"><Auf s={s} ab={M.ende + 0.1} g={1.2}><KartenHeld t={z} laune={1} blick={1} scheine={1} sprung={lauf(s, M.nichts, M.nichts + 0.55, 0, 1)} /></Auf></g>
      </Szene>
      <Klang ab={M.nichts} n="ding" v={0.32} /><Klang ab={M.folge} n="stempel" v={0.3} />
      <NZ s={s} ab={M.ende + 0.1} bis={M.folge + 3} text="0 €" unter="Gebühr, wenn du clever abhebst" farbe={FARBE.neon} />

      <Linie s={s} rot={rot} hebung={(x) => (s >= M.geld1 && s < M.geld1 + 0.6 ? Math.max(0, 60 - Math.abs(x - 540) * 0.3) * Math.sin((s - M.geld1) * 40) * Math.exp(-(s - M.geld1) * 6) : 0)} />
      <Titel s={s} kapitel={KAPITEL} /><Untertitel s={s} worte={Z.worte} gruen={GRUEN} rot={ROT} ersatz={ERSATZ} /><Zeichen s={s} />
      <Tonspur ordner="reels/geld-abheben" worte={Z.worte} />
      {ABSCHNITTE.map((a) => <Klang key={a} ab={a} n="whoosh" v={0.22} />)}
    </AbsoluteFill>
  );
};

export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: FARBE.nacht}}>
    <Grund s={3} art="leer" nacht={0.7} eigen={<Bankenstrasse t={3} />} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform={`translate(330 ${BODEN}) scale(1.05)`}><Geldautomat t={1} schild="FREMDE BANK" anzeige={'Gebühr\n6,00 €'} anzeigeFarbe={FARBE.rot} laune={0.95} blick={1} hand={0.55} /></g>
      <g transform={`translate(870 ${BODEN}) scale(1.0)`}><KartenHeld t={1} laune={-0.8} blick={-1} /></g>
      <path d={`M0 ${BODEN}H1080`} stroke={FARBE.neon} strokeWidth={11} />
    </svg>
    <div style={{position: 'absolute', left: 70, right: 40, top: 200, fontFamily: FONT.body, fontWeight: 900, fontSize: 118, lineHeight: 1.06, letterSpacing: '-0.045em', color: FARBE.weiss}}>
      Geld abheben:<br /><span style={{color: FARBE.rot}}>bis 6 €</span><br /><span style={{color: F.amber}}>Gebühr?</span>
    </div>
  </AbsoluteFill>
);
