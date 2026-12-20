import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import {FONT} from '../../../src/brand/fonts';
import {Auf, Beleg, BODEN, FARBE, Grund, Kapitel, Klang, lauf, Linie, Quelle, rein, Szene, Timing, Titel, Tonspur, Untertitel, useSekunde, weg, Zahl, Zeichen, zeiten} from '../../../src/shorts/kern';
import {Bank, F} from '../../../src/shorts/motive';
import {Autohof, Gebrauchtwagen, Geldkoffer, Kartenterminal, Meldeakte, Schlagbaum, Sternkreis} from './Zeichnungen';

// SHORT „Bargeld-Obergrenze: 10.000 € ab 2027“ (20.12.2026). Stil Mix 2D, Skript „Präzise und direkt“.
// Regel: Ab dem zehnten Juli zwanzigsiebenundzwanzig dürfen Händler und Dienstleister höchstens zehntausend Euro in bar annehmen.
// Held: ein Geldkoffer mit Gesicht. Durchlaufend: ein Schlagbaum bei 10.000 €, der beim Händler zugeht und unter Privatleuten offen bleibt.
// Echte Quelle: Verordnung (EU) 2024/1624, Art. 80 Abs. 1 und 4, Art. 90 (gilt ab 10.07.2027), EUR-Lex.
// Hintergrund: Autohof bei Nacht mit Lichterkette. Eigene Musik: musik.py „hell“.
const {t, frames} = zeiten(Z as Timing);
export const FRAMES = frames;

const M = {
  juli0: t(0, 'juli'), eu0: t(0, 'eu'), bisher1: t(1) - 0.1, ohne1: t(1, 'ohne'), teures2: t(2, 'teures'),
  regel0: t(3) - 0.2, zehnten3: t(3, 'zehnten'), haendler3: t(3, 'händler'), hoechstens3: t(3, 'höchstens'), zehnt3: t(3, 'zehntausend'),
  verord4: t(4) - 0.1, geldw4: t(4, 'geldwäsche'), direkt5: t(5, 'direkt'),
  bsp0: t(6) - 0.2, zwoelf6: t(6, 'zwölftausend'), bar7: t(7) - 0.1, zehnt7: t(7, 'zehntausend'), rest8: t(8) - 0.1, karte8: t(8, 'karte'), zwei9: t(9) - 0.1, zusammen9: t(9, 'zusammen'),
  haken0: t(10) - 0.2, nur10: t(10, 'nur'), privat11: t(11) - 0.1, weiter11: t(11, 'weiter'), bank12: t(12) - 0.1, erlaubt12: t(12, 'erlaubt'), ueber13: t(13) - 0.1, meldet13: t(13, 'meldet'),
  also0: t(14) - 0.2, haendler14: t(14, 'händler'), privat14: t(14, 'privatleuten'), planst15: t(15) - 0.1, ueberw15: t(15, 'überweisung'), folge16: t(16) - 0.1,
};
const ABSCHNITTE = [M.regel0, M.bsp0, M.haken0, M.also0];
const KAPITEL: Kapitel[] = [
  {ab: -1, a: 'Bargeld-Grenze', b: 'ab Juli 2027'},
  {ab: M.regel0, a: 'Beim Händler:', b: 'max. 10.000 € bar'},
  {ab: M.bsp0, a: 'Beispiel:', b: 'Gebrauchtwagen'},
  {ab: M.haken0, a: 'Jetzt kommt', b: 'der Haken'},
  {ab: M.also0, a: 'Bargeld-Grenze', b: 'kurz gesagt'},
];
const GRUEN = ['privatperson', 'privatleuten', 'erlaubt', 'überweisung', 'karte', 'weiter'];
const ROT = ['höchstens', 'obergrenze', 'bargeld-obergrenze', 'zusammen', 'meldet', 'geldwäsche', 'schluss'];
const ERSATZ: Record<string, string> = {zwanzigsiebenundzwanzig: '2027', zehntausend: '10.000', zwölftausend: '12.000', zehnten: '10.', zwei: '2'};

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
/** Plus-Zeichen zwischen zwei Motiven */
const Plus: React.FC<{s: number; ab: number}> = ({s, ab}) => {
  const k = rein(s, ab, 0.3);
  return k <= 0.01 ? null : <g transform={`translate(0 -190) scale(${k})`}><circle r={44} fill={F.hell} stroke={F.k} strokeWidth={6} /><path d="M-22 0 H22 M0 -22 V22" stroke={F.k} strokeWidth={10} strokeLinecap="round" /></g>;
};

export const Short: React.FC = () => {
  const s = useSekunde();
  const rot = lauf(s, M.zusammen9, M.zusammen9 + 0.4, 0, 0.5) * (1 - lauf(s, M.haken0, M.haken0 + 0.4, 0, 1)) + lauf(s, M.meldet13, M.meldet13 + 0.3, 0, 0.4) * (1 - lauf(s, M.also0, M.also0 + 0.4, 0, 1));
  const zuRegel = lauf(s, M.hoechstens3 - 0.2, M.hoechstens3 + 0.4, 0, 1);
  return (
    <AbsoluteFill style={{background: FARBE.nacht}}>
      <Grund s={s} art="leer" abschnitte={ABSCHNITTE} nacht={0.7} rot={rot} eigen={<Autohof t={s} />} />

      {/* Abschnitt 0: Sternenkreis EU leuchtet auf. Bisher: Schranke offen, Koffer läuft durch. Frage */}
      <Szene s={s} ab={-1} bis={M.regel0}>
        <Zeit s={s} a={0.1} b={M.bisher1 - 0.05} g={1.25}><Sternkreis t={s} p={lauf(s, 0.2, M.eu0 + 0.3, 0, 1)} text="2027" /></Zeit>
        <Zeit s={s} a={M.bisher1} b={M.regel0} x={250} g={0.9}><Schlagbaum t={s} zu={0} schild="keine Grenze" /></Zeit>
        <Zeit s={s} a={M.bisher1 + 0.15} b={M.regel0} x={-380 + 50 * lauf(s, M.bisher1, M.teures2, 0, 1)} g={0.9}><Geldkoffer t={s} packs={6} offen={0.4} laune={0.8} /></Zeit>
        {s > M.teures2 && <g transform={`translate(${540 - 200 + 220} ${BODEN - 560})`}><Frage s={s} ab={M.teures2} /></g>}
      </Szene>
      <NZ s={s} ab={M.juli0} bis={M.bisher1 - 0.05} text="ab Juli 2027" unter="Bargeld-Obergrenze in der ganzen EU" />
      <NZ s={s} ab={M.ohne1} bis={M.teures2 - 0.05} text="bisher: ohne Grenze" farbe={FARBE.neon} />
      <NZ s={s} ab={M.teures2} bis={M.regel0} text="etwas Teures bar?" />

      {/* Abschnitt 1, Regel: Schranke geht beim Händler zu, Koffer bleibt stehen. Dann der echte Verordnungstext */}
      <Szene s={s} ab={M.regel0} bis={M.verord4}>
        <Zeit s={s} a={M.regel0 + 0.2} b={M.verord4 - 0.05} x={250} g={0.9}><Schlagbaum t={s} zu={zuRegel} schild="max. 10.000 €" /></Zeit>
        <Zeit s={s} a={M.regel0 + 0.3} b={M.verord4 - 0.05} x={-330} g={0.9}><Geldkoffer t={s} packs={6} offen={0.4} laune={s > M.zehnt3 ? -0.4 : 0.5} schreck={s > M.hoechstens3 && s < M.hoechstens3 + 0.8 ? 0.6 : 0} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.zehnten3} bis={M.hoechstens3 - 0.05} text="10. Juli 2027" unter="Händler und Dienstleister" />
      <NZ s={s} ab={M.hoechstens3} bis={M.verord4 - 0.05} text="max. 10.000 €" unter="in bar annehmen" farbe={FARBE.rot} />
      <Beleg s={s} ab={M.verord4} bis={M.bsp0 - 0.05} bild="reels/bargeld-obergrenze/beleg-art80.png" h={165} marker={[[731, 3, 210], [20, 36, 382], [448, 101, 258]]} markerAb={M.verord4 + 0.5} markerBis={M.bsp0 - 0.4} markerHoehe={32} />
      <NZ s={s} ab={M.verord4} bis={M.direkt5 - 0.05} text="EU-Verordnung" unter="gegen Geldwäsche, Art. 80" />
      <NZ s={s} ab={M.direkt5} bis={M.bsp0 - 0.05} text="gilt direkt" unter="ohne neues deutsches Gesetz" farbe={FARBE.neon} />

      {/* Abschnitt 2, Beispiel: Auto 12.000 € beim Händler = 10.000 € bar + 2.000 € mit Karte. Zwei Koffer zählen zusammen */}
      <Szene s={s} ab={M.bsp0} bis={M.haken0}>
        <Zeit s={s} a={M.bsp0 + 0.2} b={M.bar7 - 0.05} g={1.3}><Gebrauchtwagen t={s} preis="12.000 €" laune={0.7} huepf={rein(s, M.zwoelf6, 0.3) * (1 - rein(s, M.zwoelf6 + 0.6, 0.3))} /></Zeit>
        <Zeit s={s} a={M.bar7} b={M.zwei9 - 0.05} x={-230} g={0.95}><Geldkoffer t={s} packs={5} offen={0.5} text="10.000 €" laune={0.6} /></Zeit>
        {s > M.rest8 && s < M.zwei9 + 0.2 && <g transform={`translate(540 ${BODEN})`}><Plus s={s} ab={M.rest8} /></g>}
        <Zeit s={s} a={M.rest8 + 0.1} b={M.zwei9 - 0.05} x={260} g={1.25}><Kartenterminal betrag="2.000 €" bezahlt={lauf(s, M.karte8 - 0.2, M.karte8 + 0.6, 0, 1)} /></Zeit>
        <Zeit s={s} a={M.zwei9} b={M.haken0} x={-270} g={0.75}><Geldkoffer t={s} packs={3} text="6.000 €" laune={0.4} /></Zeit>
        <Zeit s={s} a={M.zwei9 + 0.15} b={M.haken0} x={-20} g={0.75}><Geldkoffer t={s + 1} packs={3} text="6.000 €" laune={0.4} schreck={s > M.zusammen9 ? 0.5 : 0} /></Zeit>
        <Zeit s={s} a={M.zwei9 + 0.3} b={M.haken0} x={330} g={0.7}><Schlagbaum t={s} zu={1} schild="12.000 €" /></Zeit>
      </Szene>
      <NZ s={s} ab={M.zwoelf6} bis={M.bar7 - 0.05} text="12.000 €" unter="Gebrauchtwagen beim Autohändler" />
      <NZ s={s} ab={M.zehnt7} bis={M.rest8 - 0.05} text="10.000 € bar" farbe={FARBE.neon} />
      <NZ s={s} ab={M.rest8} bis={M.zwei9 - 0.05} text="+ 2.000 €" unter="per Überweisung oder Karte" farbe={FARBE.neon} />
      <NZ s={s} ab={M.zusammen9} bis={M.haken0} text="6.000 + 6.000" unter="zählt zusammen: 12.000 € bar, zu viel" farbe={FARBE.rot} />

      {/* Abschnitt 3, Haken: Privatverkauf = Schranke bleibt offen. Bank: Einzahlen erlaubt, über 10.000 € geht eine Meldung raus */}
      <Szene s={s} ab={M.haken0} bis={M.also0}>
        <Zeit s={s} a={M.haken0 + 0.2} b={M.bank12 - 0.05} x={250} g={0.9}><Schlagbaum t={s} zu={1 - lauf(s, M.weiter11 - 0.3, M.weiter11 + 0.3, 0, 1)} schild={s > M.privat11 ? 'privat' : 'Händler'} /></Zeit>
        <Zeit s={s} a={M.privat11} b={M.bank12 - 0.05} x={-330} g={0.9}><Geldkoffer t={s} packs={6} offen={0.4} laune={s > M.weiter11 ? 0.9 : 0.2} /></Zeit>
        <Zeit s={s} a={M.bank12} b={M.also0} x={-220} g={0.95}><Bank t={s} auf={rein(s, M.bank12 + 0.2, 0.6)} licht={1} /></Zeit>
        <Zeit s={s} a={M.bank12 + 0.2} b={M.ueber13 - 0.05} x={260} g={0.8}><Geldkoffer t={s} packs={6} offen={0.4} text="über 10.000 €" laune={0.6} /></Zeit>
        <Zeit s={s} a={M.ueber13} b={M.also0} x={270} g={1.15}><Meldeakte stempel={lauf(s, M.meldet13, M.meldet13 + 0.5, 0, 1)} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.nur10} bis={M.privat11 - 0.05} text="nur beim Händler" unter="oder Dienstleister" farbe={FARBE.rot} />
      <NZ s={s} ab={M.weiter11} bis={M.bank12 - 0.05} text="privat: bar ok" unter="von Privatperson zu Privatperson" farbe={FARBE.neon} />
      <NZ s={s} ab={M.erlaubt12} bis={M.ueber13 - 0.05} text="Einzahlen: ok" unter="bei deiner Bank" farbe={FARBE.neon} />
      <NZ s={s} ab={M.meldet13} bis={M.also0} text="über 10.000 €" unter="Bank meldet an die Meldestelle" farbe={FARBE.rot} />

      {/* Abschnitt 4, Rückgriff: Händler = Schranke zu, privat = offen. Planen: Karte mit einrechnen. Finale */}
      <Szene s={s} ab={M.also0} bis={99}>
        <Zeit s={s} a={M.also0 + 0.2} b={M.planst15 - 0.05} x={-10} g={0.85}><Schlagbaum t={s} zu={s > M.privat14 - 0.1 ? 1 - rein(s, M.privat14 - 0.1, 0.5) : 1} schild={s > M.privat14 - 0.1 ? 'privat: offen' : 'Händler: 10.000 €'} /></Zeit>
        <Zeit s={s} a={M.planst15} b={M.folge16 - 0.05} x={-220} g={1.1}><Gebrauchtwagen t={s} preis="2027" laune={0.8} /></Zeit>
        <Zeit s={s} a={M.planst15 + 0.2} b={M.folge16 - 0.05} x={320} g={1.15}><Kartenterminal betrag="Rest" bezahlt={lauf(s, M.ueberw15 - 0.2, M.ueberw15 + 0.6, 0, 1)} /></Zeit>
        <Zeit s={s} a={M.folge16} b={99} g={1.15}><Geldkoffer t={s} packs={4} offen={0.4} laune={1} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.haendler14} bis={M.privat14 - 0.05} text="Händler: 10.000 €" farbe={FARBE.rot} />
      <NZ s={s} ab={M.privat14} bis={M.planst15 - 0.05} text="privat: keine Grenze" farbe={FARBE.neon} />
      <NZ s={s} ab={M.ueberw15} bis={M.folge16 - 0.05} text="Rest überweisen" unter="beim großen Kauf gleich einplanen" farbe={FARBE.neon} />
      <NZ s={s} ab={M.folge16} bis={99} text="finanzneo" unter="Folge für mehr" farbe={FARBE.neon} />

      <Linie s={s} rot={rot} />
      <Quelle s={s} ab={M.regel0} bis={M.bsp0} text="Verordnung (EU) 2024/1624, Art. 80 Abs. 1, gilt ab 10.07.2027 (Art. 90)" />
      <Quelle s={s} ab={M.zwei9} bis={M.haken0} text="Art. 80 Abs. 1: auch mehrere verbundene Vorgänge" />
      <Quelle s={s} ab={M.haken0} bis={M.also0} text="Verordnung (EU) 2024/1624, Art. 80 Abs. 4" />
      <Titel s={s} kapitel={KAPITEL} /><Untertitel s={s} worte={Z.worte} gruen={GRUEN} rot={ROT} ersatz={ERSATZ} /><Zeichen s={s} />
      <Tonspur ordner="reels/bargeld-obergrenze" worte={Z.worte} musik="reels/bargeld-obergrenze/musik.wav" pegel={1.3} />
      {ABSCHNITTE.map((a) => <Klang key={a} ab={a} n="whoosh" v={0.22} />)}
      <Klang ab={M.eu0} n="ding" v={0.28} />
      <Klang ab={M.hoechstens3} n="stempel" v={0.44} />
      <Klang ab={M.zwoelf6} n="pop" v={0.26} />
      <Klang ab={M.karte8} n="ding" v={0.3} />
      <Klang ab={M.zusammen9} n="minus" v={0.3} />
      <Klang ab={M.weiter11} n="pop" v={0.26} />
      <Klang ab={M.meldet13} n="stempel" v={0.42} />
      <Klang ab={M.ueberw15} n="ding" v={0.3} />
    </AbsoluteFill>
  );
};

export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: FARBE.nacht}}>
    <Grund s={3} art="leer" nacht={0.7} eigen={<Autohof t={3} />} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform={`translate(800 ${BODEN}) scale(1.0)`}><Schlagbaum t={0.3} zu={1} schild="max. 10.000 €" /></g>
      <g transform={`translate(190 ${BODEN}) scale(0.95)`}><Geldkoffer t={1} packs={6} offen={0.5} laune={-0.5} schreck={0.7} /></g>
      <path d={`M0 ${BODEN}H1080`} stroke={FARBE.neon} strokeWidth={11} />
    </svg>
    <div style={{position: 'absolute', left: 70, right: 40, top: 240, fontFamily: FONT.body, fontWeight: 900, fontSize: 118, lineHeight: 1.06, letterSpacing: '-0.045em', color: FARBE.weiss}}>Bar nur noch<br />bis <span style={{color: FARBE.rot}}>10.000 €</span></div>
  </AbsoluteFill>
);
