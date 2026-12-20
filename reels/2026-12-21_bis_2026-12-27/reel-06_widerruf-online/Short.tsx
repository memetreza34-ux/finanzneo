import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import {FONT} from '../../../src/brand/fonts';
import {Auf, Beleg, BODEN, FARBE, Grund, Kapitel, Klang, lauf, Linie, Quelle, rein, Szene, Timing, Titel, Tonspur, Untertitel, useSekunde, weg, Zahl, Zeichen, zeiten} from '../../../src/shorts/kern';
import {F, Kalender, Laden, Paket, Pulli} from '../../../src/shorts/motive';
import {Geldboerse, Paketzentrum, Porto, ShopFenster, Widerrufsknopf} from './Zeichnungen';

// SHORT „Online bestellt: 14 Tage ab Erhalt“ (20.12.2026). Stil Mix 2D, Skript „Präzise und direkt“.
// Regel: Online gekaufte Ware kannst du innerhalb von vierzehn Tagen widerrufen, und die Frist beginnt, wenn die Ware bei dir ankommt.
// Held: der Pulli im Paket. Durchlaufend: Kalender 10. → 24. Dezember und der neue Pflicht-Knopf „Vertrag widerrufen“.
// Echte Quellen: § 355 Abs. 1 und 2, § 356 Abs. 2 Nr. 1a, § 356a, § 357 BGB (gesetze-im-internet.de).
// Hintergrund: Paketzentrum bei Nacht. Eigene Musik: musik.py „hell“.
const {t, frames} = zeiten(Z as Timing);
export const FRAMES = frames;

const M = {
  geschenke0: t(0, 'geschenke'), recht0: t(0, 'widerrufsrecht'), laden1: t(1) - 0.1, online1: t(1, 'online'), vierzehn1: t(1, 'vierzehn'), wann2: t(2, 'wann'), tun2: t(2, 'tun'),
  regel0: t(3) - 0.2, vierzehn3: t(3, 'vierzehn'), ankommt3: t(3, 'ankommt'), grund4: t(4, 'grund'),
  bsp0: t(5) - 0.2, zehnten5: t(5, 'zehnten'), endet6: t(6) - 0.1, vierund6: t(6, 'vierundzwanzigsten'), feier7: t(7) - 0.1, spaet7: t(7, 'spät'), manche8: t(8) - 0.1, freiwillig8: t(8, 'freiwillig'),
  haken0: t(9) - 0.2, nicht9: t(9, 'nicht'), sagen10: t(10) - 0.1, widerrufst10: t(10, 'widerrufst'), knopf11: t(11) - 0.1, vertrag11: t(11, 'vertrag'), porto12: t(12) - 0.1, informiert12: t(12, 'informiert'),
  geld0: t(13) - 0.2, vierzehn13: t(13, 'vierzehn'), warten14: t(14) - 0.1, nachweist14: t(14, 'nachweist'),
  also0: t(15) - 0.2, erst15: t(15, 'erst'), paket15: t(15, 'paket'), folge16: t(16) - 0.1,
};
const ABSCHNITTE = [M.regel0, M.bsp0, M.haken0, M.geld0, M.also0];
const KAPITEL: Kapitel[] = [
  {ab: -1, a: 'Online bestellt:', b: 'zurückgeben?'},
  {ab: M.regel0, a: '14 Tage', b: 'ab Erhalt'},
  {ab: M.bsp0, a: 'Pulli kam', b: 'am 10.12.'},
  {ab: M.haken0, a: 'Jetzt kommt', b: 'der Haken'},
  {ab: M.geld0, a: 'Und dein', b: 'Geld?'},
  {ab: M.also0, a: 'Widerruf:', b: 'so geht es'},
];
const GRUEN = ['widerrufsrecht', 'vierzehn', 'freiwillig', 'widerrufen', 'zurückzahlen'];
const ROT = ['nicht', 'spät', 'porto', 'reicht'];
const ERSATZ: Record<string, string> = {vierzehn: '14', zehnten: '10.', vierundzwanzigsten: '24.'};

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
  const rot = lauf(s, M.spaet7, M.spaet7 + 0.3, 0, 0.45) * (1 - lauf(s, M.manche8, M.manche8 + 0.4, 0, 1)) + lauf(s, M.nicht9, M.nicht9 + 0.3, 0, 0.45) * (1 - lauf(s, M.sagen10, M.sagen10 + 0.4, 0, 1));
  const tag = Math.round(lauf(s, M.endet6, M.vierund6 + 0.3, 10, 24));
  return (
    <AbsoluteFill style={{background: FARBE.nacht}}>
      <Grund s={s} art="leer" abschnitte={ABSCHNITTE} nacht={0.6} rot={rot} eigen={<Paketzentrum t={s} />} />

      {/* Abschnitt 0: Paket mit Pulli kommt an. Laden: kein Recht (Kreuz), online: 14 Tage. Frage */}
      <Szene s={s} ab={-1} bis={M.regel0}>
        <Zeit s={s} a={0.05} b={M.laden1 - 0.05} g={1.7}><Paket t={s} offen={lauf(s, M.recht0 - 0.3, M.recht0 + 0.4, 0, 1)} laune={0.8} pfeil={false} /></Zeit>
        <Zeit s={s} a={M.laden1} b={M.wann2 - 0.05} x={-240} g={0.8}><Laden t={s} schild="LADEN" pulli />{s > M.laden1 + 0.3 && <g transform="translate(0 -280)"><Kreuz k={lauf(s, M.laden1 + 0.3, M.online1, 0, 1)} g={0.8} /></g>}</Zeit>
        <Zeit s={s} a={M.online1} b={M.wann2 - 0.05} x={250} g={0.75}><ShopFenster t={s} /></Zeit>
        <Zeit s={s} a={M.wann2} b={M.regel0} g={1.62}><Pulli t={s} laune={0.3} blick={Math.sin(s * 2)} /></Zeit>
        {s > M.wann2 && <g transform={`translate(${540 + 260} ${BODEN - 600})`}><Frage s={s} ab={M.wann2 + 0.1} /></g>}
      </Szene>
      <NZ s={s} ab={M.recht0} bis={M.laden1 - 0.05} text="Widerrufsrecht" unter="für online gekaufte Geschenke" farbe={FARBE.neon} />
      <NZ s={s} ab={M.laden1 + 0.2} bis={M.vierzehn1 - 0.05} text="im Laden: nein" farbe={FARBE.rot} />
      <NZ s={s} ab={M.vierzehn1} bis={M.wann2 - 0.05} text="online: 14 Tage" farbe={FARBE.neon} />
      <NZ s={s} ab={M.wann2} bis={M.regel0} text="ab wann?" unter="und was musst du tun?" />

      {/* Abschnitt 1, Regel: Paket landet vor der Tür, Kalender startet. Echter Gesetzestext */}
      <Szene s={s} ab={M.regel0} bis={M.grund4 - 0.15}>
        <Zeit s={s} a={M.regel0 + 0.2} b={M.grund4 - 0.2} x={-220} g={1.35}><Paket t={s} laune={0.8} pfeil={false} /></Zeit>
        <Zeit s={s} a={M.regel0 + 0.35} b={M.grund4 - 0.2} x={230} g={1.22}><Kalender tag={s > M.ankommt3 ? 1 : 0} monat="TAG" blatt={lauf(s, M.ankommt3 - 0.2, M.ankommt3 + 0.3, 0, 1)} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.vierzehn3} bis={M.ankommt3 - 0.05} text="14 Tage" unter="widerrufen, ohne Grund" farbe={FARBE.neon} />
      <NZ s={s} ab={M.ankommt3} bis={M.grund4 - 0.15} text="ab Erhalt" unter="wenn die Ware bei dir ankommt" farbe={FARBE.neon} />
      <Beleg s={s} ab={M.grund4 - 0.15} bis={M.bsp0 - 0.05} bild="reels/widerruf-online/beleg-frist.png" h={424} marker={[[69, 64, 457], [247, 325, 559], [247, 393, 266]]} markerAb={M.grund4} markerBis={M.bsp0 - 0.3} markerHoehe={32} grund="#EEF1F6" />
      <NZ s={s} ab={M.grund4 - 0.15} bis={M.bsp0 - 0.05} text="kein Grund nötig" />

      {/* Abschnitt 2, Beispiel: Pulli kommt am 10.12. → Frist endet am 24.12. Nach den Feiertagen = zu spät. Manche Shops verlängern */}
      <Szene s={s} ab={M.bsp0} bis={M.haken0}>
        <Zeit s={s} a={M.bsp0 + 0.2} b={M.feier7 - 0.05} x={-230} g={1.35}><Pulli t={s} laune={0.7} winke={Math.sin(s * 4)} /></Zeit>
        <Zeit s={s} a={M.bsp0 + 0.35} b={M.feier7 - 0.05} x={230} g={1.35}><Kalender tag={tag} monat="DEZ" rot={s > M.vierund6} blatt={(s * 3) % 1 * (s > M.endet6 && s < M.vierund6 ? 1 : 0)} /></Zeit>
        <Zeit s={s} a={M.feier7} b={M.manche8 - 0.05} x={-150} g={1.35}><Pulli t={s} laune={-0.6} /></Zeit>
        <Zeit s={s} a={M.feier7 + 0.1} b={M.manche8 - 0.05} x={240} g={1.22}><Kalender tag={27} monat="DEZ" rot /><g transform="translate(0 -190)"><Kreuz k={lauf(s, M.spaet7 - 0.2, M.spaet7 + 0.4, 0, 1)} g={0.8} /></g></Zeit>
        <Zeit s={s} a={M.manche8} b={M.haken0} g={0.85}><ShopFenster t={s} knopf="Rückgabe bis 31.01." /></Zeit>
      </Szene>
      <NZ s={s} ab={M.zehnten5} bis={M.endet6 - 0.05} text="10. Dezember" unter="Pulli kommt an" />
      <NZ s={s} ab={M.vierund6} bis={M.feier7 - 0.05} text="bis 24. Dezember" unter="läuft die Frist" farbe={FARBE.neon} />
      <NZ s={s} ab={M.spaet7} bis={M.manche8 - 0.05} text="zu spät" unter="nach den Feiertagen" farbe={FARBE.rot} />
      <NZ s={s} ab={M.freiwillig8} bis={M.haken0} text="manche verlängern" unter="freiwillig, steht in den Bedingungen" farbe={FARBE.neon} />

      {/* Abschnitt 3, Haken: Paket allein reicht nicht (Kreuz). Klar sagen: Knopf „Vertrag widerrufen“ (echter § 356a). Porto */}
      <Szene s={s} ab={M.haken0} bis={M.geld0}>
        <Zeit s={s} a={M.haken0 + 0.2} b={M.sagen10 - 0.05} g={1.62}><Paket t={s} laune={-0.2} /><g transform="translate(0 -200)"><Kreuz k={lauf(s, M.nicht9 - 0.1, M.nicht9 + 0.5, 0, 1)} g={0.9} /></g></Zeit>
        <Zeit s={s} a={M.sagen10} b={M.knopf11 - 0.05} g={1}><ShopFenster t={s} maus={lauf(s, M.sagen10 + 0.2, M.widerrufst10 + 0.2, 0, 1)} gedrueckt={lauf(s, M.widerrufst10 + 0.1, M.widerrufst10 + 0.4, 0, 1)} /></Zeit>
        <Zeit s={s} a={M.porto12} b={M.geld0} x={-200} g={1.35}><Paket t={s} laune={0.5} /></Zeit>
        <Zeit s={s} a={M.porto12 + 0.15} b={M.geld0} x={250} g={1.49}><Porto betrag="Porto" wer={s > M.informiert12 - 0.2 ? 'zahlst du' : undefined} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.nicht9} bis={M.sagen10 - 0.05} text="Paket allein: nein" farbe={FARBE.rot} />
      <NZ s={s} ab={M.widerrufst10} bis={M.knopf11 - 0.05} text="Widerruf erklären" unter="klar und deutlich" farbe={FARBE.neon} />
      <Beleg s={s} ab={M.knopf11} bis={M.porto12 - 0.05} bild="reels/widerruf-online/beleg-356a.png" h={375} marker={[[552, 273, 381], [23, 308, 398]]} markerAb={M.vertrag11 - 0.3} markerBis={M.porto12 - 0.3} markerHoehe={32} grund="#EEF1F6" />
      <NZ s={s} ab={M.knopf11} bis={M.porto12 - 0.05} text="Pflicht-Knopf" unter="„Vertrag widerrufen“ in jedem Onlineshop" farbe={FARBE.neon} />
      <NZ s={s} ab={M.porto12 + 0.1} bis={M.geld0} text="Porto zahlst du" unter="wenn der Shop dich vorher informiert hat" farbe={FARBE.rot} />

      {/* Abschnitt 4: Geld zurück in 14 Tagen, Shop darf warten, bis Ware da ist oder du die Rücksendung nachweist */}
      <Szene s={s} ab={M.geld0} bis={M.also0}>
        <Zeit s={s} a={M.geld0 + 0.2} b={M.warten14 - 0.05} g={1.7}><Geldboerse t={s} voll={lauf(s, M.vierzehn13 + 0.2, M.vierzehn13 + 0.8, 0, 1)} fliegt={lauf(s, M.vierzehn13 - 0.3, M.vierzehn13 + 0.4, 0, 1)} /></Zeit>
        <Zeit s={s} a={M.warten14} b={M.also0} x={-230} g={1.22}><Paket t={s} laune={0.6} /></Zeit>
        <Zeit s={s} a={M.warten14 + 0.15} b={M.also0} x={240} g={1.22}><Geldboerse t={s} voll={lauf(s, M.nachweist14, M.nachweist14 + 0.6, 0, 1)} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.vierzehn13} bis={M.warten14 - 0.05} text="Geld in 14 Tagen" unter="nach deinem Widerruf" farbe={FARBE.neon} />
      <NZ s={s} ab={M.warten14 + 0.1} bis={M.also0} text="erst Ware zurück" unter="oder Nachweis der Rücksendung" />

      {/* Abschnitt 5, Rückgriff: Kalender 14, Knopf drücken, dann Paket los. Finale */}
      <Szene s={s} ab={M.also0} bis={99}>
        <Zeit s={s} a={M.also0 + 0.2} b={M.erst15 - 0.05} g={1.35}><Kalender tag={14} monat="TAGE" /></Zeit>
        <Zeit s={s} a={M.erst15} b={M.paket15 + 0.2} g={1.49}><Widerrufsknopf druck={lauf(s, M.erst15 + 0.2, M.erst15 + 0.4, 0, 1) * (1 - lauf(s, M.erst15 + 0.6, M.erst15 + 0.8, 0, 1))} fertig={lauf(s, M.erst15 + 0.6, M.erst15 + 1, 0, 1)} /></Zeit>
        <Zeit s={s} a={M.paket15 + 0.2} b={99} x={-300 + 500 * lauf(s, M.paket15 + 0.3, M.folge16 + 1.5, 0, 1)} g={1.49}><Paket t={s} laune={1} /></Zeit>
      </Szene>
      <NZ s={s} ab={M.also0 + 0.1} bis={M.erst15 - 0.05} text="14 Tage ab Erhalt" farbe={FARBE.neon} />
      <NZ s={s} ab={M.erst15} bis={M.folge16 - 0.05} text="1. widerrufen" unter="2. Paket losschicken" farbe={FARBE.neon} />
      <NZ s={s} ab={M.folge16} bis={99} text="finanzneo" unter="Folge für mehr" farbe={FARBE.neon} />

      <Linie s={s} rot={rot} />
      <Quelle s={s} ab={M.regel0} bis={M.bsp0} text="§ 355 Abs. 2 und § 356 Abs. 2 BGB, gesetze-im-internet.de" />
      <Quelle s={s} ab={M.haken0} bis={M.knopf11} text="§ 355 Abs. 1 BGB: Widerruf durch Erklärung" />
      <Quelle s={s} ab={M.knopf11} bis={M.porto12} text="§ 356a BGB, gesetze-im-internet.de" />
      <Quelle s={s} ab={M.porto12} bis={M.also0} text="§ 357 Abs. 1, 4 und 5 BGB" />
      <Titel s={s} kapitel={KAPITEL} /><Untertitel s={s} worte={Z.worte} gruen={GRUEN} rot={ROT} ersatz={ERSATZ} /><Zeichen s={s} />
      <Tonspur ordner="reels/widerruf-online" worte={Z.worte} musik="reels/widerruf-online/musik.wav" pegel={1.3} />
      {ABSCHNITTE.map((a) => <Klang key={a} ab={a} n="whoosh" v={0.22} />)}
      <Klang ab={M.recht0} n="pop" v={0.26} />
      <Klang ab={M.vierzehn1} n="ding" v={0.28} />
      <Klang ab={M.ankommt3} n="tick" v={0.26} />
      <Klang ab={M.vierund6} n="ding" v={0.3} />
      <Klang ab={M.spaet7} n="minus" v={0.3} />
      <Klang ab={M.nicht9} n="minus" v={0.3} />
      <Klang ab={M.widerrufst10 + 0.1} n="schnipp" v={0.3} />
      <Klang ab={M.vierzehn13} n="ding" v={0.3} />
      <Klang ab={M.erst15 + 0.25} n="schnipp" v={0.3} />
    </AbsoluteFill>
  );
};

export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: FARBE.nacht}}>
    <Grund s={3} art="leer" nacht={0.6} eigen={<Paketzentrum t={3} />} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform={`translate(290 ${BODEN}) scale(1.1)`}><Paket t={1} laune={0.8} pfeil={false} /></g>
      <g transform={`translate(780 ${BODEN}) scale(1.0)`}><Kalender tag={14} monat="TAGE" /></g>
      <path d={`M0 ${BODEN}H1080`} stroke={FARBE.neon} strokeWidth={11} />
    </svg>
    <div style={{position: 'absolute', left: 70, right: 40, top: 240, fontFamily: FONT.body, fontWeight: 900, fontSize: 118, lineHeight: 1.06, letterSpacing: '-0.045em', color: FARBE.weiss}}>Zurückgeben:<br /><span style={{color: FARBE.neon}}>14 Tage</span> ab Erhalt</div>
  </AbsoluteFill>
);
