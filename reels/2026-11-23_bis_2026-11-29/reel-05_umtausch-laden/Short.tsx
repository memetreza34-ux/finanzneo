import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import U from './umsatz.json';
import {FONT} from '../../../src/brand/fonts';
import {Auf, Beleg, BODEN, c, EXPO, FARBE, Grund, Kapitel, Klang, lauf, Linie, LinienChart, mix, Quelle, rein, schwung, Szene, Timing, Titel, Tonspur, Untertitel, useSekunde, weg, Zahl, Zeichen, zeiten, zweier} from '../../../src/shorts/kern';
import {Buendel, F, Motte, Schild} from '../../../src/shorts/motive';
import {Einkaufsstrasse, Gutschein, Handschlag, Handy, Kalender, Kasse, Laden, P, Paket, Pulli, Schnee, Schrank} from './Zeichnungen';

// SHORT „Geschenk umtauschen? Im Laden kein Recht darauf“ (29.11.2026). Stil Mix 2D, Anleitung: docs/SHORTS-ANLEITUNG.md · Fakten: ./quellen.md
// Held: lila Pulli mit Gesicht. Signatur: Pulli läuft ein (gestrichelter Umriss), springt ins Paket und fliegt zurück, Ladentür knallt zu.
// Hintergrund: Einkaufsstraße mit Lichterketten und Schnee.
const {t, frames} = zeiten(Z as Timing);
export const FRAMES = frames;

const M = {
  passt: t(0, 'passt'), online: t(1) - 0.1, zurueck: t(1, 'zurück'), laden: t(2, 'laden'), kein: t(2, 'kein'),
  frage: t(3) - 0.2,
  beleg: t(4) - 0.2, vierzehn: t(4, 'vierzehn'),
  handy: t(5) - 0.2, anfassen: t(5, 'anfassen'), anprobieren: t(5, 'anprobieren'),
  laden2: t(6) - 0.2, gekauft: t(6, 'gekauft'), fest: t(6, 'fest'),
  chart: t(7) - 0.2, dezember: t(7, 'dezember'),
  schrank: t(8) - 0.2, allein: t(8, 'allein'), freunde: t(8, 'freunde'),
  abzocke: t(9) - 0.2, nicht: t(9, 'nicht'), viele: t(10) - 0.2, freiwillig: t(10, 'freiwillig'), regeln: t(11, 'regeln'), manchmal: t(11, 'manchmal'), gutschein: t(11, 'gutschein'), geld: t(11, 'geld'),
  kaputt: t(12) - 0.2, kaputtW: t(12, 'kaputt'), zwei: t(13, 'zwei'), auch: t(13, 'auch'),
  deshalb: t(14) - 0.2, frag: t(14, 'frag'), bon: t(15) - 0.2, schreiben: t(15, 'schreiben'), zettel: t(15, 'kassenzettel'), online3: t(16) - 0.2, vierzehn2: t(16, 'vierzehn'), erhalt: t(16, 'paket'),
  sonst: t(17) - 0.2, schrankW: t(17, 'schrank'), fuenfzig: t(17, 'fünfzig'), folge: t(18) - 0.1,
};
const ABSCHNITTE = [M.frage, M.beleg, M.handy, M.laden2, M.chart, M.schrank, M.abzocke, M.kaputt, M.deshalb, M.online3, M.sonst];
const KAPITEL: Kapitel[] = [
  {ab: -1, a: 'Pulli passt nicht?', b: 'Zurück damit!'},
  {ab: M.beleg, a: 'Online:', b: '14 Tage zurück'},
  {ab: M.laden2, a: 'Im Laden:', b: 'kein Recht'},
  {ab: M.chart, a: 'Dezember:', b: 'Kauf-Monat Nr. 1'},
  {ab: M.abzocke, a: 'Abzocke?', b: 'Nicht ganz.'},
  {ab: M.kaputt, a: 'Pulli kaputt?', b: 'Dann 2 Jahre'},
  {ab: M.deshalb, a: 'Was du', b: 'tun kannst'},
  {ab: M.sonst, a: 'Sonst hängt er', b: 'im Schrank'},
];
const GRUEN = ['online', 'vierzehn', 'freiwillig', 'zwei', 'jahre', 'gewährleistung', 'kassenzettel', 'umtausch', 'paket'];
const ROT = ['kein', 'recht', 'abzocke', 'gutschein', 'kaputt', 'schrank', 'fünfzig'];
const ERSATZ: Record<string, string> = {fünfzig: '50', vierzehn: '14', zwei: '2'};
const KURVE: [number, number][] = U.werte.map((w, i) => [i + 1, w.index]);
const MONAT = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];

/** Zahl wechselt erst, wenn die vorige weg ist (kein Überblenden zweier Zahlen) */
const NZ: React.FC<React.ComponentProps<typeof Zahl>> = (p) => <Zahl {...p} ab={p.ab > 0.5 ? p.ab + 0.14 : p.ab} />;

/** Ein Motiv innerhalb einer Szene von a bis b: wächst mit Schwung, schrumpft am Ende schnell weg */
const Zeit: React.FC<{s: number; a: number; b: number; x?: number; g?: number; children: React.ReactNode}> = ({s, a, b, x = 0, g = 1, children}) => {
  if (s < a || s > b + 0.2) return null;
  const r = weg(s, b, 0.18);
  return <g transform={`translate(${x} 0) scale(${1 - r})`}><Auf s={s} ab={a} g={g}>{children}</Auf></g>;
};
/** Sprechblase links oben auf der Bühne */
const Blase: React.FC<{s: number; ab: number; text: string; x: number; y: number}> = ({s, ab, text, x, y}) => {
  const k = schwung(zweier(s), ab);
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M-170 -70 H170 Q196 -70 196 -44 V28 Q196 54 170 54 H-60 L-110 100 L-100 54 H-170 Q-196 54 -196 28 V-44 Q-196 -70 -170 -70 Z" fill={F.hell} stroke={F.k} strokeWidth={6} strokeLinejoin="round" />
      <text y={8} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={46} fill={F.k}>{text}</text>
    </g>
  );
};

export const Short: React.FC = () => {
  const s = useSekunde(), z = zweier(s);
  // Hook: Pulli läuft ein, springt ins Paket, Paket fliegt zurück, dann knallt die Ladentür zu
  const klein = lauf(s, M.passt, M.passt + 0.5, 1, 0.74, EXPO);
  const sprung = c((s - M.online - 0.2) / 0.6);
  const flug = lauf(s, M.zurueck, M.zurueck + 0.7, 0, 1);
  const zu = schwung(z, M.kein);
  const rotHook = s >= M.kein && s < M.frage + 0.3 ? rein(s, M.kein, 0.2) * (1 - weg(s, M.frage, 0.3)) : 0;
  const rotEnde = s >= M.fuenfzig ? rein(s, M.fuenfzig, 0.3) * (1 - weg(s, M.folge, 0.4)) : 0;
  const rot = Math.max(rotHook, rotEnde, s >= M.kaputtW && s < M.zwei ? 0.6 * rein(s, M.kaputtW, 0.2) : 0);
  const bisX = lauf(s, M.chart + 0.3, M.dezember + 0.3, 1, 12);
  return (
    <AbsoluteFill style={{background: FARBE.nacht}}>
      <Grund s={s} art="leer" abschnitte={ABSCHNITTE} rot={rot * 0.8} nacht={0.6} eigen={<Einkaufsstrasse t={s} licht={1 - rot * 0.6} />} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}><Schnee t={s} /></svg>

      {/* 0: Fünfzig Euro für deinen neuen Pulli. Er passt nicht. Online schickst du ihn zurück. Aber im Laden nebenan? Kein Recht darauf. */}
      <Szene s={s} ab={0} bis={M.frage}>
        {s < M.laden - 0.1 && <g transform={`translate(${mix(-60, 230, sprung) - 0} 0)`}>
          {s >= M.passt && s < M.online + 0.5 && <g transform="translate(0 0) scale(1.05)" opacity={rein(s, M.passt, 0.3) * (1 - sprung)}><Pulli t={z} geist /></g>}
          {sprung < 1 && <g transform={`translate(0 ${-Math.sin(sprung * Math.PI) * 300 - sprung * 40}) scale(${klein * (1 - sprung * 0.6)})`}><Auf s={s} ab={0.05}><Pulli t={z} laune={s < M.passt ? 0.8 : -0.8} blick={s > M.online ? 1 : 0} /></Auf></g>}
        </g>}
        {s >= M.online && s < M.laden && <g transform={`translate(${230 + flug * 700} ${-flug * 360}) rotate(${flug * 25})`}><Auf s={s} ab={M.online}><Paket t={z} offen={sprung < 0.85 ? 1 : 1 - lauf(s, M.online + 0.85, M.online + 1.1, 0, 1)} laune={0.8} /></Auf></g>}
        <Zeit s={s} a={M.laden - 0.05} b={M.frage} x={120} g={0.9}><Laden t={z} tuer={1 - zu} schild={s < M.kein ? 'OFFEN' : 'KEIN UMTAUSCH'} rot={zu} /></Zeit>
        <Zeit s={s} a={M.laden + 0.1} b={M.frage} x={-330} g={0.62}><Pulli t={z} laune={s < M.kein ? -0.2 : -1} blick={1} /></Zeit>
      </Szene>
      <Klang ab={M.passt} n="minus" v={0.26} /><Klang ab={M.online + 0.2} n="pop" v={0.24} /><Klang ab={M.zurueck} n="whoosh" v={0.28} /><Klang ab={M.kein} n="stempel" v={0.46} />
      <NZ s={s} ab={0} bis={M.laden} text="50 €" unter="für deinen neuen Pulli" farbe={F.amber} />
      <NZ s={s} ab={M.laden} bis={M.frage} text={s < M.kein ? '?' : 'Kein Recht'} unter={s < M.kein ? 'und im Laden nebenan?' : 'auf Umtausch im Laden'} farbe={s < M.kein ? FARBE.weiss : FARBE.rot} />

      {/* 1: Aber was hat es damit auf sich? */}
      <Szene s={s} ab={M.frage} bis={M.beleg}>
        <Auf s={s} ab={M.frage + 0.08}><Pulli t={z} laune={-0.2} blick={Math.sin(z * 4)} /></Auf>
        <g transform={`translate(0 ${-470 - Math.abs(Math.sin(z * 5)) * 30}) scale(${schwung(z, M.frage + 0.45)})`}><text textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={170} fill={F.amber} stroke={F.k} strokeWidth={8} paintOrder="stroke">?</text></g>
      </Szene>
      <NZ s={s} ab={M.frage} bis={M.beleg} text="Warum?" farbe={FARBE.weiss} />

      {/* 2: Online hast du vierzehn Tage Widerrufsrecht. (Beleg) Denn beim Bestellen … weder anfassen noch anprobieren. */}
      <Beleg s={s} ab={M.beleg} bis={M.handy} bild="reels/umtausch-laden/beleg-bgb355.png" w={960} h={440} marker={[[98, 248, 560]]} markerAb={M.vierzehn - 0.3} markerBis={M.vierzehn + 0.5} markerHoehe={50} grund="#EEF0F5" />
      <Quelle s={s} ab={M.beleg + 0.2} bis={M.laden2} text="§ 355 Abs. 2 BGB · gesetze-im-internet.de" />
      <Szene s={s} ab={M.handy} bis={M.laden2}>
        <Auf s={s} ab={M.handy + 0.12} g={0.95}><Handy t={z} tipp={lauf(s, M.anfassen - 0.35, M.anfassen, 0, 1, EXPO)} /></Auf>
        <g transform={`translate(-300 0) scale(${schwung(z, M.anprobieren)})`}><Paket t={z} laune={0.4} pfeil={false} /></g>
      </Szene>
      <Klang ab={M.anfassen} n="tick" v={0.2} /><Klang ab={M.anprobieren} n="pop" v={0.22} />
      <NZ s={s} ab={M.beleg + 0.1} bis={M.laden2} text="14 Tage" unter="Widerrufsrecht beim Online-Kauf" farbe={FARBE.neon} />

      {/* 3: Im Laden schon. Deshalb gilt dort: gekauft ist gekauft. Fest wie ein Handschlag. */}
      <Szene s={s} ab={M.laden2} bis={M.chart}>
        <Zeit s={s} a={M.laden2 + 0.12} b={M.gekauft - 0.25} g={0.95}><Laden t={z} tuer={1} schild="OFFEN" /></Zeit>
        <Zeit s={s} a={M.gekauft - 0.1} b={M.fest - 0.2} g={1}><Kasse t={z} bon={lauf(s, M.gekauft, M.gekauft + 0.5, 0, 0.7)} laune={0.6} /></Zeit>
        {s >= M.gekauft + 0.5 && s < M.fest - 0.1 && <g transform={`translate(-60 -560) rotate(-14) scale(${schwung(z, M.gekauft + 0.5)})`}><rect x={-120} y={-44} width={240} height={78} rx={10} fill="none" stroke={FARBE.rot} strokeWidth={9} /><text y={18} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={48} fill={FARBE.rot}>GEKAUFT</text></g>}
        {s >= M.fest - 0.15 && <g transform="translate(0 -40) scale(1.3)"><Handschlag t={z} druck={lauf(s, M.fest - 0.15, M.fest + 0.35, 0, 1, EXPO)} schuettel={c((s - M.fest - 0.35) * 2)} /></g>}
      </Szene>
      <Klang ab={M.gekauft + 0.5} n="stempel" v={0.45} /><Klang ab={M.fest + 0.3} n="pop" v={0.24} />
      <NZ s={s} ab={M.laden2 + 0.35} bis={M.chart} text="0 Tage" unter="Umtauschrecht im Laden" farbe={FARBE.rot} />

      {/* 4: Kein Monat bringt dem Handel so viel Umsatz wie der Dezember. Dein Pulli ist nicht allein. Er hat Freunde im Schrank. */}
      <LinienChart s={s} ab={M.chart} bis={M.schrank} punkte={KURVE} bisX={bisX} yVon={100} yBis={140} yTicks={[100, 110, 120, 130, 140]} yText={(v) => String(v)} xTicks={[[1, 'Jan'], [3, 'Mär'], [5, 'Mai'], [7, 'Jul'], [9, 'Sep'], [12, 'Dez']]} farbe={(x) => (x > 11 ? F.amber : FARBE.neon)} />
      <Quelle s={s} ab={M.chart + 0.2} bis={M.schrank} text="Eurostat · Einzelhandel DE 2025 · Umsatz-Index 2021 = 100, unbereinigt" />
      <NZ s={s} ab={M.chart + 0.1} bis={M.schrank} text={MONAT[Math.min(11, Math.floor(bisX + 0.02) - 1)]} unter="umsatzstärkster Monat 2025: Dezember" farbe={bisX > 11.9 ? F.amber : FARBE.weiss} />
      <Szene s={s} ab={M.schrank} bis={M.abzocke}>
        <Auf s={s} ab={M.schrank + 0.12} g={0.95}><Schrank t={z} tuer={lauf(s, M.allein - 0.1, M.allein + 0.4, 0, 1, EXPO)} pullis={4} /></Auf>
        <g transform={`translate(${lauf(s, M.allein, M.freunde, 640, 380)} 0) scale(0.55)`}><Pulli t={z} laune={s < M.freunde ? -0.4 : 0.9} blick={-1} winke={s > M.freunde ? 1 : 0} /></g>
      </Szene>
      <Klang ab={M.allein} n="schnipp" v={0.24} />
      <NZ s={s} ab={M.schrank + 0.3} bis={M.abzocke} text="50 €" unter="hängen jetzt im Schrank" farbe={F.amber} />

      {/* 5: Abzocke? Nicht ganz. Viele Läden tauschen trotzdem um. Freiwillig. Aber dann bestimmen sie die Regeln … Gutschein statt Geld. */}
      <Szene s={s} ab={M.abzocke} bis={M.kaputt}>
        <Zeit s={s} a={M.abzocke + 0.3} b={M.manchmal - 0.2} x={90} g={0.88}><Laden t={z} tuer={s < M.viele ? 0 : lauf(s, M.freiwillig - 0.3, M.freiwillig + 0.2, 0, 1, EXPO)} schild={s < M.nicht ? 'KEIN UMTAUSCH' : s < M.regeln ? 'FREIWILLIG' : 'NUR MIT BON'} rot={s < M.nicht ? 1 : 0} /></Zeit>
        <Zeit s={s} a={M.abzocke + 0.4} b={M.manchmal - 0.2} x={-350} g={0.58}><Pulli t={z} laune={s < M.viele ? -0.6 : 0.9} blick={1} /></Zeit>
        <Zeit s={s} a={M.manchmal} b={M.kaputt} x={-250} g={1.15}><g opacity={s > M.gutschein ? 0.35 : 1}><Buendel i={1} /><g transform="translate(0 -52)"><Buendel i={2} /></g><g transform="translate(0 -104)"><Buendel i={3} /></g></g>{s > M.gutschein && <path d="M-150 -170 L150 30 M150 -170 L-150 30" stroke={FARBE.rot} strokeWidth={20} strokeLinecap="round" />}</Zeit>
        <Zeit s={s} a={M.gutschein - 0.1} b={M.kaputt} x={210} g={0.95}><Gutschein t={z} /></Zeit>
      </Szene>
      <Klang ab={M.nicht} n="ding" v={0.3} /><Klang ab={M.freiwillig} n="pop" v={0.24} /><Klang ab={M.gutschein} n="minus" v={0.24} />
      <NZ s={s} ab={M.abzocke + 0.1} bis={M.viele} text={s < M.nicht ? 'Abzocke?' : 'Nicht ganz.'} farbe={s < M.nicht ? FARBE.rot : FARBE.neon} />
      <NZ s={s} ab={M.viele} bis={M.regeln} text="Kulanz" unter="freiwillig, nicht Pflicht" farbe={FARBE.neon} />
      <NZ s={s} ab={M.regeln} bis={M.gutschein} text="Laden-Regeln" unter="wie lange, welche Ware" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.gutschein} bis={M.kaputt} text="Gutschein" unter="manchmal statt Geld" farbe={F.amber} />
      <Quelle s={s} ab={M.viele} bis={M.kaputt} text="Verbraucherzentrale Hamburg · vzhh.de" />

      {/* 6: Ist der Pulli kaputt, sieht das anders aus. Dann hast du zwei Jahre Gewährleistung. Auch im Laden. */}
      <Szene s={s} ab={M.kaputt} bis={M.deshalb}>
        <g transform={`translate(${lauf(s, M.zwei - 0.2, M.zwei + 0.3, 0, -200)} 0)`}><Auf s={s} ab={M.kaputt + 0.3} g={0.95}><Pulli t={z} loch={lauf(s, M.kaputtW, M.kaputtW + 0.6, 0, 1)} laune={s < M.kaputtW ? 0.4 : s < M.zwei ? -1 : 0.8} blick={s > M.zwei ? 1 : 0} /></Auf></g>
        {s < M.zwei + 0.3 && <g transform={`translate(${lauf(s, M.kaputt + 0.4, M.kaputtW, 420, 70)} ${-120 - Math.abs(Math.sin(z * 6)) * 20 - lauf(s, M.kaputtW + 0.6, M.zwei, 0, 600)})`}><Motte schlag={Math.sin(z * 20)} s={1.2} /></g>}
        <Zeit s={s} a={M.zwei} b={M.deshalb} x={250} g={0.95}><Schild haken={lauf(s, M.zwei + 0.3, M.zwei + 0.8, 0, 1)} /></Zeit>
      </Szene>
      <Klang ab={M.kaputtW} n="minus" v={0.24} /><Klang ab={M.zwei + 0.3} n="ding" v={0.34} />
      <NZ s={s} ab={M.kaputt + 0.1} bis={M.zwei} text="kaputt?" farbe={FARBE.rot} />
      <NZ s={s} ab={M.zwei} bis={M.deshalb} text="2 Jahre" unter="Gewährleistung, auch im Laden" farbe={FARBE.neon} />
      <Quelle s={s} ab={M.zwei} bis={M.deshalb} text="§ 438 Abs. 1 Nr. 3 BGB" />

      {/* 7: Deshalb: Frag schon beim Kauf nach dem Umtausch. Lass es dir auf den Bon schreiben. */}
      <Szene s={s} ab={M.deshalb} bis={M.online3}>
        <g transform="translate(130 0)"><Auf s={s} ab={M.deshalb + 0.12} g={1.08}><Kasse t={z} bon={lauf(s, M.bon, M.bon + 0.8, 0, 1)} schrift={lauf(s, M.zettel - 0.05, M.zettel + 0.6, 0, 1)} laune={s > M.zettel ? 1 : 0.4} /></Auf></g>
        {s < M.bon + 0.2 && <g opacity={1 - weg(s, M.bon, 0.2)}><Blase s={s} ab={M.frag} text="Umtausch?" x={-230} y={-560} /></g>}
      </Szene>
      <Klang ab={M.frag} n="pop" v={0.24} /><Klang ab={M.zettel} n="schnipp" v={0.22} />
      <NZ s={s} ab={M.deshalb + 0.1} bis={M.bon} text="1." unter="beim Kauf nach Umtausch fragen" farbe={FARBE.neon} />
      <NZ s={s} ab={M.bon} bis={M.online3} text="2." unter="auf den Kassenzettel schreiben lassen" farbe={FARBE.neon} />
      <Quelle s={s} ab={M.deshalb + 0.2} bis={M.online3} text="Tipp: Verbraucherzentrale Niedersachsen" />

      {/* 8: Und online gilt: vierzehn Tage ab Erhalt. */}
      <Szene s={s} ab={M.online3} bis={M.sonst}>
        <Auf s={s} ab={M.online3 + 0.3} x={-230} g={0.95}><Paket t={z} laune={0.8} offen={lauf(s, M.erhalt, M.erhalt + 0.4, 0, 1)} /></Auf>
        <Auf s={s} ab={M.online3 + 0.45} x={230} g={1}><Kalender tag={Math.max(1, Math.min(14, Math.floor(lauf(s, M.vierzehn2 - 0.2, M.vierzehn2 + 0.9, 1, 14.99))))} blatt={(lauf(s, M.vierzehn2 - 0.2, M.vierzehn2 + 0.9, 0, 14) % 1)} monat="TAG" /></Auf>
      </Szene>
      <Klang ab={M.vierzehn2} n="tick" v={0.18} /><Klang ab={M.vierzehn2 + 0.45} n="tick" v={0.18} /><Klang ab={M.vierzehn2 + 0.9} n="ding" v={0.3} />
      <NZ s={s} ab={M.online3 + 0.1} bis={M.sonst} text="3. 14 Tage" unter="online, ab dem Tag der Lieferung" farbe={FARBE.neon} />
      <Quelle s={s} ab={M.online3 + 0.2} bis={M.sonst} text="§ 356 Abs. 2 BGB" />

      {/* 9: Sonst bleibt der Pulli im Schrank. Und mit ihm deine fünfzig Euro. Folge finanzneo für mehr. */}
      <Szene s={s} ab={M.sonst} bis={99}>
        <g transform={`translate(${lauf(s, M.folge, M.folge + 0.5, 0, -170)} 0)`}><Auf s={s} ab={M.sonst + 0.12} g={0.95}><Schrank t={z} tuer={1 - lauf(s, M.folge - 0.4, M.folge + 0.1, 0, 1, EXPO)} pullis={0} geld={schwung(z, M.fuenfzig)} innen={<g transform="translate(0 -110) scale(0.8)"><Pulli t={z} laune={-0.9} blick={1} farbe={P} /></g>} /></Auf></g>
        {s > M.folge && <g transform={`translate(${lauf(s, M.folge, M.folge + 0.6, 700, 250)} 0) scale(0.62)`}><Pulli t={z} laune={1} winke={1} blick={-1} /></g>}
      </Szene>
      <Klang ab={M.fuenfzig} n="minus" v={0.26} /><Klang ab={M.folge} n="stempel" v={0.3} />
      <NZ s={s} ab={M.sonst + 0.1} bis={M.folge} text="50 €" unter="hängen im Schrank" farbe={FARBE.rot} />

      <Linie s={s} rot={rot} hebung={(x) => (s >= M.kein && s < M.kein + 0.6 ? Math.max(0, 60 - Math.abs(x - 700) * 0.3) * Math.sin((s - M.kein) * 40) * Math.exp(-(s - M.kein) * 6) : 0)} />
      <Titel s={s} kapitel={KAPITEL} /><Untertitel s={s} worte={Z.worte} gruen={GRUEN} rot={ROT} ersatz={ERSATZ} /><Zeichen s={s} />
      <Tonspur ordner="reels/umtausch-laden" worte={Z.worte} />
      {ABSCHNITTE.map((a) => <Klang key={a} ab={a} n="whoosh" v={0.22} />)}
    </AbsoluteFill>
  );
};

export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: FARBE.nacht}}>
    <Grund s={3} art="leer" nacht={0.6} eigen={<Einkaufsstrasse t={3} />} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <Schnee t={3} />
      <g transform={`translate(300 ${BODEN}) scale(0.95)`}><Paket t={1} laune={0.9} /></g>
      <g transform={`translate(760 ${BODEN}) scale(0.62)`}><Laden t={1} schild="KEIN UMTAUSCH" rot={1} /></g>
      <g transform={`translate(540 ${BODEN}) scale(0.7)`}><Pulli t={1} laune={-1} blick={1} /></g>
      <text x={300} y={BODEN - 380} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={130} fill={FARBE.neon} stroke={F.k} strokeWidth={10} paintOrder="stroke">14</text>
      <text x={790} y={BODEN - 470} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={130} fill={FARBE.rot} stroke={F.k} strokeWidth={10} paintOrder="stroke">0</text>
      <path d={`M0 ${BODEN}H1080`} stroke={FARBE.neon} strokeWidth={11} />
    </svg>
    <div style={{position: 'absolute', left: 70, right: 40, top: 230, fontFamily: FONT.body, fontWeight: 900, fontSize: 118, lineHeight: 1.08, letterSpacing: '-0.045em', color: FARBE.weiss}}>
      Umtausch?<br /><span style={{color: FARBE.neon}}>Online 14 Tage.</span><br /><span style={{color: FARBE.rot}}>Laden: 0.</span>
    </div>
  </AbsoluteFill>
);
