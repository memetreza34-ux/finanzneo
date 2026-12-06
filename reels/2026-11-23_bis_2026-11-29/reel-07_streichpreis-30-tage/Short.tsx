import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import S from './studie.json';
import {FONT} from '../../../src/brand/fonts';
import {Auf, Beleg, BODEN, c, EXPO, FARBE, Grund, Kapitel, Klang, lauf, Linie, Quelle, rein, schwung, Szene, Timing, Titel, Tonspur, Untertitel, useSekunde, weg, Zahl, Zeichen, zeiten, zweier} from '../../../src/shorts/kern';
import {F} from '../../../src/shorts/motive';
import {Elefant, Etikett, Gericht, Lupe, Mauszeiger, Pumpe, Regalwand} from './Zeichnungen';

// SHORT „Minus 50 %? Wovon eigentlich?“ (29.11.2026). Stil Mix 2D, Anleitung: docs/SHORTS-ANLEITUNG.md · Fakten: ./quellen.md
// Held: Preisschild mit Gesicht und Beinen. Signatur: Pumpe bläst den Preis auf, Rabatt-Aufkleber platzt auf 0 %, Elefant erinnert sich an 29 €,
// UVP-Schild bekommt einen Strich und zwinkert, 100 Preisschildchen als echtes Studien-Diagramm. Hintergrund: Ladenregale mit Prozent-Wimpeln.
const {t, frames} = zeiten(Z as Timing);
export const FRAMES = frames;

const M = {
  schild: t(0, 'schild'), fuenfzig: t(0, 'fünfzig'), wovon: t(1, 'wovon'),
  chart: t(2) - 0.15, acht: t(2, 'acht'), oktober: t(2, 'oktober'),
  frage: t(3) - 0.2,
  trick: t(4) - 0.2, hoch: t(4, 'hochziehen'), runter: t(4, 'runtersetzen'),
  beleg: t(5) - 0.2, niedrigsten: t(5, 'niedrigsten'), dreissig: t(5, 'dreißig'),
  gericht: t(6) - 0.2, bestaetigt: t(6, 'bestätigt'),
  blase: t(7) - 0.2, aufblaest: t(7, 'aufbläst'), nichts: t(7, 'nichts'),
  elefant: t(8) - 0.2, elefantW: t(8, 'elefant'), vergisst: t(8, 'vergisst'),
  uvp: t(9) - 0.2, uvpW: t(9, 'uvp'), shop: t(10) - 0.1, kein: t(10, 'kein'), empfehlung: t(11, 'empfehlung'), hersteller: t(11, 'hersteller'), durch: t(11, 'durchgestrichen'), gut: t(11, 'gut'),
  abzocke: t(12) - 0.2, nicht: t(12, 'nicht'), billiger: t(13) - 0.1, meistens: t(13, 'meistens'), haelfte: t(14) - 0.1, haelfteW: t(14, 'hälfte'), november: t(14, 'novembertag'), guenstiger: t(14, 'günstiger'),
  deshalb: t(15) - 0.2, satz: t(15, 'satz'), uvp2: t(16) - 0.1, liegen: t(16, 'liegen'), verlauf: t(17) - 0.1, klickst: t(17, 'klickst'),
  ende: t(18) - 0.2, abgehen: t(18, 'abgehen'), wovonNicht: t(18, 'und'), folge: t(19) - 0.1,
};
const ABSCHNITTE = [M.chart, M.frage, M.trick, M.beleg, M.gericht, M.blase, M.elefant, M.uvp, M.abzocke, M.deshalb, M.ende];
const KAPITEL: Kapitel[] = [
  {ab: -1, a: 'Minus 50 %?', b: 'Wovon eigentlich?'},
  {ab: M.chart, a: 'Black Friday 2025:', b: 'im Schnitt 8 %'},
  {ab: M.trick, a: 'Der alte Trick:', b: 'erst rauf, dann runter'},
  {ab: M.beleg, a: 'Die Regel:', b: '30 Tage zählen'},
  {ab: M.blase, a: 'Aufblasen?', b: 'Bringt nichts.'},
  {ab: M.uvp, a: 'Achtung bei', b: 'UVP'},
  {ab: M.abzocke, a: 'Abzocke?', b: 'Nicht ganz.'},
  {ab: M.deshalb, a: 'Was du', b: 'tun kannst'},
  {ab: M.ende, a: 'Minus 50 %?', b: 'Jetzt weißt du, wovon'},
];
const GRUEN = ['dreißig', 'niedrigsten', 'gerichtshof', 'bestätigt', 'elefant', 'meistens', 'preisverlauf', 'satz'];
const ROT = ['fünfzig', 'acht', 'trick', 'hochziehen', 'aufbläst', 'nichts', 'uvp', 'empfehlung', 'abzocke', 'hälfte'];
const ERSATZ: Record<string, string> = {fünfzig: '50', acht: '8', dreißig: '30'};
const ROT_F = FARBE.rot;
/** Gezeichnete Preiskurve auf der Linie (Symbol für „Preisverlauf“, keine Messwerte); unter dem Preisschild flach */
const verlaufH = (x: number) => (38 * Math.sin(x / 70) + 22 * Math.sin(x / 27 + 1) + 40) * (1 - Math.exp(-(((x - 540) / 190) ** 2)));

/** Zahl wechselt erst, wenn die vorige weg ist */
const NZ: React.FC<React.ComponentProps<typeof Zahl>> = (p) => <Zahl {...p} ab={p.ab > 0.5 ? p.ab + 0.14 : p.ab} />;
/** Motiv innerhalb einer Szene von a bis b: wächst mit Schwung, schrumpft am Ende schnell weg */
const Zeit: React.FC<{s: number; a: number; b: number; x?: number; g?: number; children: React.ReactNode}> = ({s, a, b, x = 0, g = 1, children}) => {
  if (s < a || s > b + 0.2) return null;
  const r = weg(s, b, 0.18);
  return <g transform={`translate(${x} 0) scale(${1 - r})`}><Auf s={s} ab={a} g={g}>{children}</Auf></g>;
};

/** Echter Daten-Vergleich: Balken „Schild 50 %“ gegen „im Schnitt 8 %“ (idealo-Studie 2025) */
const Balken: React.FC<{s: number; ab: number; bis: number; acht: number}> = ({s, ab, bis, acht}) => {
  if (s < ab + 0.1 || s > bis + 0.15) return null;
  const k = rein(s, ab + 0.1, 0.35), r = weg(s, bis - 0.1, 0.22), voll = 560;
  const b1 = voll * lauf(s, ab + 0.2, ab + 0.8, 0, 1, EXPO), b2 = (voll * S.ersparnis_im_schnitt_prozent) / 50 * lauf(s, acht - 0.1, acht + 0.5, 0, 1, EXPO);
  const zeile = (y: number, b: number, farbe: string, titel: string, wert: string, an: number) => (
    <g transform={`translate(0 ${y})`}>
      <text x={150} y={-20} fontFamily={FONT.body} fontWeight={800} fontSize={40} fill={FARBE.grau}>{titel}</text>
      <rect x={150} y={0} width={voll} height={96} rx={18} fill="rgba(244,255,249,0.06)" />
      <rect x={150} y={0} width={Math.max(0, b)} height={96} rx={18} fill={farbe} stroke={F.k} strokeWidth={6} />
      <text x={150 + Math.max(b, 0) + 24} y={68} fontFamily={FONT.body} fontWeight={900} fontSize={64} fill={farbe} opacity={an}>{wert}</text>
    </g>
  );
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', opacity: k, translate: `${-r * 1150}px 0`}}>
      {zeile(780, b1, ROT_F, 'Auf dem Schild', '50 %', c((s - ab - 0.6) * 3))}
      {zeile(1060, b2, F.amber, 'Black Friday 2025, im Schnitt', `${S.ersparnis_im_schnitt_prozent} %`, c((s - acht - 0.2) * 3))}
    </svg>
  );
};

/** Echtes Studien-Diagramm: 100 Preisschildchen = 100 % der Produkte. an = wie viele leuchten, farbe = Leuchtfarbe */
const Hundert: React.FC<{s: number; ab: number; bis: number; an: number; farbe: string}> = ({s, ab, bis, an, farbe}) => {
  if (s < ab + 0.1 || s > bis + 0.15) return null;
  const k = rein(s, ab + 0.1, 0.35), r = weg(s, bis - 0.1, 0.22);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', opacity: k, translate: `${-r * 1150}px 0`}}>
      {new Array(100).fill(0).map((_, i) => {
        const sp = i % 10, ze = Math.floor(i / 10), x = 180 + sp * 76, y = 680 + ze * 64, leuchtet = i < an, auf = c((s - ab - 0.15 - (sp + ze) * 0.018) * 5);
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${auf})`}>
            <path d="M-30 0 L-18 -20 H30 V20 H-18 Z" fill={leuchtet ? farbe : 'rgba(244,255,249,0.12)'} stroke={F.k} strokeWidth={4} strokeLinejoin="round" />
            <circle cx={-16} cy={0} r={4} fill={F.k} />
          </g>
        );
      })}
    </svg>
  );
};

export const Short: React.FC = () => {
  const s = useSekunde(), z = zweier(s);
  // Pumpe bläst den Preis auf (29 → 59), dann Rabatt-Aufkleber −50 % → zurück auf 29
  const pump = s >= M.trick && s < M.beleg ? Math.max(0, Math.sin((s - M.hoch + 0.3) * 9)) * c((s - M.hoch + 0.3) * 4) * (1 - c((s - M.runter + 0.2) * 4)) : 0;
  const hochK = lauf(s, M.hoch, M.hoch + 0.6, 0, 1);
  const blase2 = s >= M.blase ? lauf(s, M.blase + 0.3, M.aufblaest + 0.4, 0, 1) * (1 - lauf(s, M.nichts - 0.05, M.nichts + 0.15, 0, 1)) : 0;
  const rot = Math.max(s >= M.nichts && s < M.elefant + 0.2 ? 0.5 * rein(s, M.nichts, 0.2) * (1 - weg(s, M.elefant, 0.3)) : 0, s >= M.kein && s < M.empfehlung ? 0.4 * rein(s, M.kein, 0.2) : 0);
  return (
    <AbsoluteFill style={{background: FARBE.nacht}}>
      <Grund s={s} art="leer" abschnitte={ABSCHNITTE} rot={rot} nacht={0.5} eigen={<Regalwand t={s} licht={1 - rot} />} />

      {/* 0–1: Minus fünfzig Prozent, liest du auf dem Schild. Aber fünfzig Prozent wovon? */}
      <Szene s={s} ab={0} bis={M.chart}>
        <g transform={`translate(${lauf(s, 0, 0.9, 420, 30, EXPO)} 0) scale(1.2)`}>
          <Etikett t={z} geh={1 - c(s / 0.9)} neu="29 €" alt={s < M.wovon ? '' : '??? €'} strich={lauf(s, M.wovon + 0.1, M.wovon + 0.4, 0, 1)} rabattK={schwung(z, M.fuenfzig)} laune={s < M.wovon ? 0.9 : -0.2} blick={s > M.wovon ? -1 : 0} />
        </g>
        {s > M.wovon && <g transform={`translate(-360 ${-560 - Math.abs(Math.sin(z * 5)) * 24}) scale(${schwung(z, M.wovon + 0.1)})`}><text textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={170} fill={F.amber} stroke={F.k} strokeWidth={8} paintOrder="stroke">?</text></g>}
      </Szene>
      <Klang ab={M.fuenfzig} n="stempel" v={0.46} /><Klang ab={M.wovon + 0.1} n="schnipp" v={0.22} />
      <NZ s={s} ab={0} bis={M.wovon} text="−50 %" unter="steht auf dem Schild" farbe={ROT_F} />
      <NZ s={s} ab={M.wovon} bis={M.chart} text="wovon?" unter="Was ist der alte Preis?" farbe={FARBE.weiss} />

      {/* 2: Am letzten Black Friday lagen die Preise im Schnitt nur acht Prozent unter Oktober. */}
      <Balken s={s} ab={M.chart} bis={M.frage} acht={M.acht} />
      <Quelle s={s} ab={M.chart + 0.2} bis={M.frage} text="idealo-Preisstudie Black Friday 2025 · 10.000 Produkte, Preis gegen Oktober" />
      <NZ s={s} ab={M.chart + 0.1} bis={M.frage} text={s < M.acht ? 'Black Friday' : `${S.ersparnis_im_schnitt_prozent} %`} unter={s < M.acht ? '2025, Preise im Vergleich' : 'im Schnitt unter Oktober'} farbe={s < M.acht ? FARBE.weiss : F.amber} />
      <Klang ab={M.acht} n="minus" v={0.26} />

      {/* 3: Aber was hat es damit auf sich? */}
      <Szene s={s} ab={M.frage} bis={M.trick}>
        <Auf s={s} ab={M.frage + 0.08} g={1.2}><Etikett t={z} neu="29 €" alt="??? €" strich={1} rabattK={1} laune={-0.1} blick={Math.sin(z * 4)} /></Auf>
      </Szene>
      <NZ s={s} ab={M.frage} bis={M.trick} text="Warum?" farbe={FARBE.weiss} />

      {/* 4: Ein alter Trick: Preis kurz hochziehen, dann groß runtersetzen. */}
      <Szene s={s} ab={M.trick} bis={M.beleg}>
        <Zeit s={s} a={M.trick + 0.2} b={M.beleg} x={-360} g={1}><Pumpe druck={pump} schlauch={260} /></Zeit>
        <g transform="translate(140 0)"><Auf s={s} ab={M.trick + 0.1} g={1.08}>
          <Etikett t={z} neu={s < M.hoch + 0.3 ? '29 €' : s < M.runter + 0.2 ? '59 €' : '29 €'} alt={s < M.runter ? '' : '59 €'} strich={lauf(s, M.runter, M.runter + 0.35, 0, 1)} blase={s < M.runter ? hochK * 0.7 : 0.7 * (1 - lauf(s, M.runter, M.runter + 0.3, 0, 1))} rabattK={schwung(z, M.runter + 0.25)} laune={s < M.hoch ? 0.5 : s < M.runter ? -0.6 : 0.9} />
        </Auf></g>
      </Szene>
      <Klang ab={M.hoch} n="whoosh" v={0.24} /><Klang ab={M.runter + 0.25} n="stempel" v={0.45} />
      <NZ s={s} ab={M.trick + 0.1} bis={M.hoch} text="29 €" unter="Preis bisher (Beispiel)" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.hoch} bis={M.runter} text="59 €" unter="kurz hochgezogen" farbe={ROT_F} />
      <NZ s={s} ab={M.runter} bis={M.beleg} text="−50 %" unter="und wieder bei 29 €" farbe={F.amber} />

      {/* 5: Deshalb gilt heute: Dein Rabatt zählt ab dem niedrigsten Preis der letzten dreißig Tage. */}
      <Beleg s={s} ab={M.beleg} bis={M.gericht} bild="reels/streichpreis-30-tage/beleg-pangv11.png" w={960} h={620} marker={[[34, 381, 488], [34, 435, 568]]} markerAb={M.niedrigsten - 0.2} markerBis={M.dreissig + 0.6} markerHoehe={46} grund="#EEF0F5" />
      <Quelle s={s} ab={M.beleg + 0.2} bis={M.gericht} text="§ 11 Abs. 1 Preisangabenverordnung · gesetze-im-internet.de" />
      <NZ s={s} ab={M.beleg + 0.1} bis={M.gericht} text="30 Tage" unter="niedrigster Preis zählt" farbe={FARBE.neon} />

      {/* 6: Das hat auch der Europäische Gerichtshof bestätigt. */}
      <Szene s={s} ab={M.gericht} bis={M.blase}>
        <g transform="translate(130 0)"><Auf s={s} ab={M.gericht + 0.12} g={0.95}><Gericht t={z} schlag={lauf(s, M.bestaetigt - 0.25, M.bestaetigt, 0, 1, (x) => x * x)} /></Auf></g>
      </Szene>
      <Klang ab={M.bestaetigt} n="stempel" v={0.48} />
      <NZ s={s} ab={M.gericht + 0.1} bis={M.blase} text="EuGH" unter="Urteil vom 26.09.2024" farbe={FARBE.neon} />
      <Quelle s={s} ab={M.gericht + 0.2} bis={M.blase} text="EuGH, Rechtssache C-330/23 · curia.europa.eu" />

      {/* 7: Wer den Preis kurz vorher aufbläst, hat davon also nichts. */}
      <Szene s={s} ab={M.blase} bis={M.elefant}>
        <Zeit s={s} a={M.blase + 0.15} b={M.elefant} x={-360} g={1}><Pumpe druck={s < M.nichts ? Math.max(0, Math.sin((s - M.blase) * 9)) : 0} schlauch={250} /></Zeit>
        <g transform={`translate(140 0) rotate(${s > M.nichts ? Math.sin((s - M.nichts) * 30) * 8 * Math.exp(-(s - M.nichts) * 4) : 0})`}><Auf s={s} ab={M.blase + 0.1} g={1.08}>
          <Etikett t={z} neu="29 €" alt="59 €" strich={1} blase={blase2} rabatt={s < M.nichts ? '−50 %' : '0 %'} rabattK={1} laune={s < M.nichts ? 0.7 : -1} rot={s > M.nichts ? 0.6 : 0} />
        </Auf></g>
      </Szene>
      <Klang ab={M.aufblaest} n="whoosh" v={0.24} /><Klang ab={M.nichts} n="minus" v={0.3} />
      <NZ s={s} ab={M.blase + 0.1} bis={M.nichts} text="−50 %" unter="vom aufgeblasenen Preis" farbe={F.amber} />
      <NZ s={s} ab={M.nichts} bis={M.elefant} text="0 %" unter="gemessen am 30-Tage-Preis" farbe={ROT_F} />

      {/* 8: Der günstige Preis von früher zählt weiter, wie ein Elefant, der nichts vergisst. */}
      <Szene s={s} ab={M.elefant} bis={M.uvp}>
        {s > M.elefantW - 0.6 && <g transform={`translate(${lauf(s, M.elefantW - 0.6, M.elefantW + 0.4, 900, 110, EXPO)} 0) scale(0.95)`}><Elefant t={z} geh={1 - c((s - M.elefantW - 0.3) * 2)} laune={0.8} ruessel={lauf(s, M.vergisst, M.vergisst + 0.5, 0, 1, EXPO)} denk="29 €" denkK={lauf(s, M.vergisst - 0.1, M.vergisst + 0.5, 0, 1)} /></g>}
        <g transform={`translate(${lauf(s, M.elefantW - 0.6, M.elefantW + 0.3, 30, -340, EXPO)} 0) scale(${lauf(s, M.elefantW - 0.6, M.elefantW + 0.3, 1.2, 0.66, EXPO)})`}><Auf s={s} ab={M.elefant + 0.1}><Etikett t={z} neu="29 €" klein="vor 30 Tagen: 29 €" kleinK={lauf(s, M.elefant + 0.5, M.elefant + 0.9, 0, 1) * (1 - lauf(s, M.elefantW - 0.6, M.elefantW - 0.3, 0, 1))} laune={s < M.elefantW ? 0.6 : 0.9} blick={s > M.elefantW ? 1 : 0} /></Auf></g>
      </Szene>
      <Klang ab={M.elefantW} n="pop" v={0.24} /><Klang ab={M.vergisst + 0.2} n="ding" v={0.32} />
      <NZ s={s} ab={M.elefant + 0.1} bis={M.uvp} text="29 €" unter="niedrigster Preis der letzten 30 Tage" farbe={FARBE.neon} />

      {/* 9–11: Aber Achtung bei drei Buchstaben: UVP. Das ist kein alter Preis von deinem Shop. Nur eine Empfehlung vom Hersteller. || Durchgestrichen sieht sie trotzdem gut aus. */}
      <Szene s={s} ab={M.uvp} bis={M.abzocke}>
        <g transform={`translate(${lauf(s, M.hersteller - 0.2, M.hersteller + 0.4, 20, -180)} 0)`}><Auf s={s} ab={M.uvp + 0.15} g={1.15}>
          <Etikett t={z} uvp neu="99 €" alt="UVP" strich={lauf(s, M.durch, M.durch + 0.4, 0, 1)} laune={s < M.kein ? 0.4 : s < M.gut ? -0.3 : 1} zwinker={s > M.gut ? 1 : 0} blick={s > M.hersteller && s < M.durch ? 1 : 0} />
        </Auf></g>
        <Zeit s={s} a={M.hersteller - 0.1} b={M.abzocke} x={300} g={0.74}><g transform="translate(0 0)"><FabrikMini t={z} /></g></Zeit>
      </Szene>
      <Klang ab={M.uvpW} n="ding" v={0.3} /><Klang ab={M.kein} n="minus" v={0.24} /><Klang ab={M.hersteller} n="pop" v={0.24} /><Klang ab={M.durch} n="schnipp" v={0.24} />
      <NZ s={s} ab={M.uvp + 0.1} bis={M.shop} text="UVP" unter="unverbindliche Preisempfehlung" farbe={F.amber} />
      <NZ s={s} ab={M.shop} bis={M.empfehlung} text="kein" unter="alter Preis von deinem Shop" farbe={ROT_F} />
      <NZ s={s} ab={M.empfehlung} bis={M.abzocke} text="Empfehlung" unter="vom Hersteller, mehr nicht" farbe={FARBE.weiss} />

      {/* 12–14: Abzocke? Nicht ganz. Billiger wird es für dich meistens. Aber bei gut der Hälfte … war ein anderer Novembertag sogar günstiger. */}
      <Szene s={s} ab={M.abzocke} bis={M.billiger}>
        <Auf s={s} ab={M.abzocke + 0.15} g={1.15}><Etikett t={z} neu="29 €" alt="59 €" strich={1} rabattK={1} laune={s < M.nicht ? -0.6 : 0.7} blick={s < M.nicht ? -1 : 0} /></Auf>
      </Szene>
      <Hundert s={s} ab={M.billiger} bis={M.deshalb} an={s < M.haelfteW ? Math.round(S.anteil_guenstiger_als_oktober_prozent * lauf(s, M.billiger + 0.3, M.meistens + 0.2, 0, 1)) : Math.round(S.anteil_anderer_novembertag_guenstiger_prozent * lauf(s, M.haelfteW - 0.1, M.november + 0.2, 0, 1))} farbe={s < M.haelfteW ? FARBE.neon : F.amber} />
      <Klang ab={M.nicht} n="ding" v={0.3} /><Klang ab={M.meistens} n="pop" v={0.22} /><Klang ab={M.november} n="tick" v={0.2} />
      <NZ s={s} ab={M.abzocke + 0.1} bis={M.billiger} text={s < M.nicht ? 'Abzocke?' : 'Nicht ganz.'} farbe={s < M.nicht ? ROT_F : FARBE.neon} />
      <NZ s={s} ab={M.billiger} bis={M.haelfteW - 0.1} text={`${S.anteil_guenstiger_als_oktober_prozent} %`} unter="der Produkte waren billiger als im Oktober" farbe={FARBE.neon} />
      <NZ s={s} ab={M.haelfteW - 0.1} bis={M.deshalb} text={`${S.anteil_anderer_novembertag_guenstiger_prozent} %`} unter="an einem anderen Novembertag noch billiger" farbe={F.amber} />
      <Quelle s={s} ab={M.billiger + 0.2} bis={M.deshalb} text="idealo-Preisstudie Black Friday 2025 · 1 Schildchen = 1 % der Produkte" />

      {/* 15–17: Deshalb: Such den Satz mit den dreißig Tagen. Lass die UVP links liegen. Und schau dir den Preisverlauf an, bevor du klickst. */}
      <Szene s={s} ab={M.deshalb} bis={M.verlauf}>
        <g transform="translate(40 0)"><Auf s={s} ab={M.deshalb + 0.1} g={1.15}><Etikett t={z} neu="29 €" alt="59 €" strich={1} rabattK={1} klein="30 Tage vorher: 29 €" kleinK={lauf(s, M.satz - 0.2, M.satz + 0.3, 0, 1)} laune={0.8} /></Auf></g>
        {s < M.uvp2 + 0.1 && <g transform={`translate(${lauf(s, M.satz - 0.4, M.satz + 0.1, 700, 75, EXPO)} ${-118 + Math.sin(z * 3) * 6}) rotate(-80) scale(0.72) translate(20 300)`}><Lupe glanz={c((s - M.satz) * 2)} /></g>}
        {s >= M.uvp2 && <g transform={`translate(${lauf(s, M.liegen - 0.4, M.liegen + 0.2, 640, -300, EXPO)} 0) rotate(${lauf(s, M.liegen - 0.1, M.liegen + 0.3, 0, -90, EXPO)} -120 0) scale(0.6)`}><Etikett t={z} uvp neu="99 €" alt="UVP" strich={1} laune={-0.5} /></g>}
      </Szene>
      <Szene s={s} ab={M.verlauf} bis={M.ende}>
        <Auf s={s} ab={M.verlauf + 0.12} g={1.1}><Etikett t={z} neu="29 €" laune={s < M.klickst ? 0.5 : 1} blick={lauf(s, M.verlauf + 0.4, M.klickst - 0.4, -1, 1)} /></Auf>
        {s < M.klickst - 0.2 && <g transform={`translate(${lauf(s, M.verlauf + 0.2, M.klickst - 0.4, -480, 470)} ${-60 - verlaufH(lauf(s, M.verlauf + 0.2, M.klickst - 0.4, 60, 1020))}) rotate(-80) scale(0.6) translate(20 300)`}><Lupe glanz={(s * 0.7) % 1} /></g>}
        {s > M.klickst - 0.6 && <g transform={`translate(${lauf(s, M.klickst - 0.6, M.klickst - 0.05, 560, 130, EXPO)} ${lauf(s, M.klickst - 0.6, M.klickst - 0.05, -900, -250, EXPO)})`}><g transform="translate(0 290)"><Mauszeiger klick={c((s - M.klickst) * 2.5)} /></g></g>}
      </Szene>
      <Klang ab={M.satz} n="ding" v={0.3} /><Klang ab={M.liegen} n="whoosh" v={0.24} /><Klang ab={M.klickst} n="tick" v={0.2} />
      <NZ s={s} ab={M.deshalb + 0.1} bis={M.uvp2} text="1." unter="30-Tage-Preis suchen" farbe={FARBE.neon} />
      <NZ s={s} ab={M.uvp2} bis={M.verlauf} text="2." unter="UVP links liegen lassen" farbe={FARBE.neon} />
      <NZ s={s} ab={M.verlauf} bis={M.ende} text="3." unter="Preisverlauf ansehen, dann klicken" farbe={FARBE.neon} />

      {/* 18–19: Dann weißt du, wovon deine fünfzig Prozent abgehen. || Und wovon nicht. Folge finanzneo für mehr. */}
      <Szene s={s} ab={M.ende} bis={99}>
        <g transform={`translate(${lauf(s, M.wovonNicht - 0.1, M.wovonNicht + 0.4, 30, 170) - lauf(s, M.folge, M.folge + 0.6, 0, 400)} 0)`}><Auf s={s} ab={M.ende + 0.1} g={1.15}><Etikett t={z} neu="29 €" alt="58 €" strich={1} rabattK={1} klein="30 Tage vorher: 58 €" kleinK={lauf(s, M.abgehen - 0.4, M.abgehen, 0, 1)} laune={1} /></Auf></g>
        {s > M.wovonNicht - 0.1 && s < M.folge + 0.4 && <g transform={`translate(-330 0) scale(${0.55 * schwung(z, M.wovonNicht) * (1 - weg(s, M.folge, 0.3))})`}><Etikett t={z} uvp neu="99 €" alt="UVP" strich={1} laune={-0.8} /></g>}
        {s > M.folge && <g transform={`translate(${lauf(s, M.folge, M.folge + 0.6, 800, 290)} 0) scale(0.5)`}><Elefant t={z} laune={1} ruessel={0.8 + Math.sin(z * 6) * 0.2} /></g>}
      </Szene>
      <Klang ab={M.abgehen} n="ding" v={0.32} /><Klang ab={M.wovonNicht} n="minus" v={0.24} /><Klang ab={M.folge} n="stempel" v={0.3} />
      <NZ s={s} ab={M.ende + 0.1} bis={M.wovonNicht} text="−50 %" unter="vom 30-Tage-Preis: echt" farbe={FARBE.neon} />
      <NZ s={s} ab={M.wovonNicht} bis={M.folge} text="UVP" unter="ist kein alter Preis" farbe={ROT_F} />

      <Linie s={s} rot={rot} hebung={(x) => (s >= M.verlauf && s < M.ende + 0.3 ? verlaufH(x) * lauf(s, M.verlauf, M.verlauf + 0.5, 0, 1) * (1 - lauf(s, M.ende - 0.1, M.ende + 0.3, 0, 1)) : 0) + (s >= M.hoch && s < M.beleg ? 160 * hochK * (1 - lauf(s, M.runter, M.runter + 0.4, 0, 1)) * Math.exp(-(((x - 690) / 170) ** 2)) : 0) + (s >= M.nichts && s < M.nichts + 0.6 ? Math.max(0, 60 - Math.abs(x - 690) * 0.3) * Math.sin((s - M.nichts) * 40) * Math.exp(-(s - M.nichts) * 6) : 0)} />
      <Titel s={s} kapitel={KAPITEL} /><Untertitel s={s} worte={Z.worte} gruen={GRUEN} rot={ROT} ersatz={ERSATZ} /><Zeichen s={s} />
      <Tonspur ordner="reels/streichpreis-30-tage" worte={Z.worte} />
      {ABSCHNITTE.map((a) => <Klang key={a} ab={a} n="whoosh" v={0.22} />)}
    </AbsoluteFill>
  );
};

/** Kleine Fabrik „Hersteller“ (560 × 520), Rauch zieht */
const FabrikMini: React.FC<{t: number}> = ({t}) => (
  <g>
    {[0, 1, 2].map((i) => { const k = ((t * 0.6 + i / 3) % 1); return <circle key={i} cx={170 + k * 40} cy={-560 - k * 160} r={30 + k * 40} fill={F.mint} opacity={0.35 * (1 - k)} />; })}
    <rect x={140} y={-560} width={64} height={260} fill={F.d3} stroke={F.k} strokeWidth={6} />
    <path d="M-260 -300 L-260 -420 L-160 -340 L-160 -420 L-60 -340 L-60 -420 L40 -340 L40 -420 L140 -340 V-300 Z" fill={F.d3} stroke={F.k} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-270} y={-310} width={540} height={310} fill={F.h} stroke={F.k} strokeWidth={6} />
    <path d="M200 -306 H266 V-4 H220 Q236 -150 200 -306 Z" fill={F.m} />
    {[-200, -90, 20].map((x) => <rect key={x} x={x} y={-250} width={80} height={80} rx={8} fill={F.amberH} stroke={F.k} strokeWidth={5} opacity={0.75 + 0.25 * Math.sin(t * 3 + x)} />)}
    <rect x={-210} y={-140} width={300} height={70} rx={12} fill={F.hell} stroke={F.k} strokeWidth={5} />
    <text x={-60} y={-92} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={40} fill={F.d2}>HERSTELLER</text>
    <rect x={130} y={-150} width={90} height={150} fill={F.d2} stroke={F.k} strokeWidth={6} />
  </g>
);

export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: FARBE.nacht}}>
    <Grund s={3} art="leer" nacht={0.5} eigen={<Regalwand t={3} />} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform={`translate(330 ${BODEN}) scale(1.05)`}><Etikett t={1} neu="29 €" alt="59 €" strich={1} rabattK={1} laune={-0.4} blick={1} /></g>
      <g transform={`translate(800 ${BODEN}) scale(0.62)`}><Elefant t={1} laune={0.9} denk="29 €" denkK={1} /></g>
      <path d={`M0 ${BODEN}H1080`} stroke={FARBE.neon} strokeWidth={11} />
    </svg>
    <div style={{position: 'absolute', left: 70, right: 40, top: 230, fontFamily: FONT.body, fontWeight: 900, fontSize: 124, lineHeight: 1.06, letterSpacing: '-0.045em', color: FARBE.weiss}}>
      <span style={{color: FARBE.rot}}>−50 %?</span><br />Wovon<br /><span style={{color: FARBE.neon}}>eigentlich?</span>
    </div>
  </AbsoluteFill>
);
