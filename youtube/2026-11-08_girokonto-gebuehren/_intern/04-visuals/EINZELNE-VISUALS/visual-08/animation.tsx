import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {DATEN, DatenBuehne, euroText, skala, useFlaeche} from '../../../../../../src/design-system/daten';

export const MECHANIC_ID = 'price-range-scale-with-thresholds-and-protagonist-marker';
export const VISUAL_TECHNIQUE_ID = 'euro-scale-grows-0-to-780-free-accounts-stack-thresholds-drop-tom-jumps-onto-scale';
export const COMPOSITION_FAMILY_ID = 'value-scale-with-markers';

/**
 * ANIMATION_NARRATIVE
 * START: Tom (Bridge: dieselbe Figur wie in den Bildern, dunkles Haar, grüner Pullover) steht groß mit
 *   „130,80 € im Jahr – genau im Schnitt“ (Fortsetzung der Folie davor).
 * MECHANISM: Bei „null Euro“ rückt Tom nach oben rechts, links erscheint ein grüner Punkt „0 €“. Bei
 *   „siebenhundertachtzig“ wächst eine €-Skala wertgenau bis „780 €“ (rot). Bei „Gehalt“ und „Miete“ zeigen
 *   zwei Symbole „dieselbe Leistung“. Bei „zwölf Konten“ fallen genau zwölf grüne Punkte auf 0 €.
 * CONSEQUENCE: Bei „sechzig Euro“ färbt sich die Skala bis 60 € grün („günstig bis 60 €“), bei „dreißig Euro“
 *   bis 30 € dunkelgrün („junge Leute bis 30 €“).
 * RESULT: Bei „mehr als doppelt“ springt Tom auf 130,80 €; eine rote Klammer zeigt den Abstand zu 60 € (+70,80 €),
 *   daneben „mehr als 2 × 60 €“.
 *
 * EDITORIAL_VISUAL_NARRATIVE
 * HERO: die lange €-Skala von 0 € bis 780 € und Toms Marker kurz hinter der grünen Grenze
 * SUPPORT: zwölf grüne Punkte bei 0 €, Grenzlinien 30 € / 60 €, Symbole Gehalt und Miete, Quelle
 * SURFACE: Fläche des Videos über DatenBuehne und useFlaeche (Regel V3: durchgehend weiß)
 * SHAPE_LANGUAGE: ein dicker flacher Skalenbalken, runde Punkte, alle Positionen aus einer €-Skala; Kamera still
 */
export const ANIMATION_NARRATIVE = {
  START: 'Tom zahlt 130,80 € im Jahr – genau im Schnitt',
  MECHANISM: 'Die €-Skala wächst von 0 € bis 780 €, zwölf kostenlose Konten liegen bei 0 €, Grenzen bei 30 € und 60 €',
  RESULT: 'Tom springt auf 130,80 €: mehr als doppelt so viel wie die Grenze für günstig (60 €)',
};

// Stiftung Warentest, Girokonto-Vergleich, Stand 31.08.2026 (Skript): günstigstes Konto 0 €, teuerstes 780 € im Jahr,
// zwölf Konten wirklich kostenlos, günstig bis 60 € im Jahr, für junge Leute bis 30 €.
// Tom ist ein Rechenbeispiel: 10,90 € × 12 = 130,80 € im Jahr.
const MIN = 0;
const MAX = 780;
const GUENSTIG = 60;
const JUNG = 30;
const KOSTENLOS = 12;
const TOM = Math.round(1090 * 12) / 100; // 130,80 €
const ABSTAND = Math.round((TOM - GUENSTIG) * 100) / 100; // 70,80 €
if (TOM !== 130.8 || ABSTAND !== 70.8 || !(TOM > 2 * GUENSTIG)) {
  throw new Error('Tom muss 130,80 € zahlen, 70,80 € über 60 € und mehr als doppelt so viel.');
}

const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const weich = Easing.bezier(0.33, 0, 0.2, 1);
const p = (frame: number, von: number, bis: number, easing: (t: number) => number = weich) =>
  interpolate(frame, [von, Math.max(von + 1, bis)], [0, 1], {...CLAMP, easing});

// beats: [„Aber der Durchschnitt verdeckt“, „null Euro“, „siebenhundertachtzig“, „Gehalt“, „Miete“,
//         „zwölf Konten“, „sechzig Euro“, „dreißig Euro“, „mehr als doppelt“] — Frames ab Visual-Start.
// Schätzung bis zum echten Voiceover: 160 Wörter/Min. = 11,25 Frames pro Wort plus ca. 8 Frames je Satzende;
// 83 Wörter ≈ 1.000 Frames.
const PREVIEW_BEATS = [0, 154, 219, 366, 433, 587, 708, 806, 870];

// Eine €-Skala für alles: 780 € = 1.480 px (1 € = 1,897 px). 30 € = 57 px, 60 € = 114 px, 130,80 € = 248 px.
const LINKS = 240;
const BREITE = 1480;
const px = skala(MAX, BREITE);
const X = (wert: number) => LINKS + px(wert - MIN);
const ACHSE_Y = 600;
const ACHSE_DICKE = 34;
const ACHSE_OBEN = ACHSE_Y - ACHSE_DICKE / 2;
const ACHSE_UNTEN = ACHSE_Y + ACHSE_DICKE / 2;
const STRICHE = [200, 400, 600];

const GRUEN_TIEF = '#35664A';
const ROT_TEXT = '#A9413B';

// Punkte der zwölf kostenlosen Konten: 2 Spalten × 6 Reihen direkt über 0 €.
const PUNKT = 36;
const PUNKT_ABSTAND = 44;
const punktLage = (k: number) => ({
  x: LINKS + (k % 2 === 0 ? -PUNKT_ABSTAND / 2 : PUNKT_ABSTAND / 2),
  y: ACHSE_OBEN - 38 - Math.floor(k / 2) * PUNKT_ABSTAND,
});

// Toms Platz: groß in der Mitte → geparkt oben rechts → auf der Skala bei 130,80 €.
const TOM_START = {x: 960, y: 330, d: 210};
const TOM_PARK = {x: 1380, y: 150, d: 84};
const TOM_ZIEL = {x: X(TOM), y: 430, d: 92};

// Überblenden in YouTubeVideo: Das Sequence läuft 8 Frames länger als das Visual sichtbar allein steht.
const UEBERBLENDEN = 8;
const ERGEBNIS_DAUER = 30;
const MIN_HALTEN = 15;

type Ausrichtung = 'links' | 'mitte' | 'rechts';
const T: React.FC<{
  x: number;
  y: number;
  groesse: number;
  gewicht?: number;
  farbe?: string;
  ausrichtung?: Ausrichtung;
  sicht?: number;
  heben?: number;
  children: React.ReactNode;
}> = ({x, y, groesse, gewicht = 800, farbe = DATEN.text, ausrichtung = 'links', sicht = 1, heben = 0, children}) =>
  sicht <= 0 ? null : (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(${ausrichtung === 'mitte' ? '-50%' : ausrichtung === 'rechts' ? '-100%' : '0'}, -50%) translateY(${heben.toFixed(1)}px)`,
        opacity: sicht,
        fontSize: Math.max(DATEN.minText, groesse),
        fontWeight: gewicht,
        color: farbe,
        lineHeight: 1.1,
        whiteSpace: 'nowrap',
        letterSpacing: groesse >= 80 ? -1.5 : 0,
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      {children}
    </div>
  );

/** Tom wie in den Bildern: kurzes dunkles Haar, dunkelgrüner Pullover. */
const TomKopf: React.FC<{d: number; grund: string}> = ({d, grund}) => (
  <svg width={d} height={d} viewBox="0 0 100 100" style={{display: 'block', overflow: 'visible'}}>
    <defs>
      <clipPath id="tom-kreis">
        <circle cx={50} cy={50} r={46} />
      </clipPath>
    </defs>
    <circle cx={50} cy={50} r={49} fill={DATEN.text} />
    <circle cx={50} cy={50} r={46} fill={grund} />
    <g clipPath="url(#tom-kreis)">
      <path d="M12,104 C14,76 30,68 50,68 C70,68 86,76 88,104 Z" fill={GRUEN_TIEF} />
      <path d="M42,62 L58,62 L58,72 C55,76 45,76 42,72 Z" fill="#E2B08C" />
      <ellipse cx={50} cy={44} rx={17} ry={20} fill="#E8B894" />
      <path d="M32,42 C31,26 40,20 51,20 C62,20 70,27 68,42 C65,33 58,30 50,31 C42,31 36,34 32,42 Z" fill="#3A2E28" />
      <path d="M36,50 C38,62 44,66 50,66 C56,66 62,62 64,50 C61,58 56,61 50,61 C44,61 39,58 36,50 Z" fill="#6B5A4E" opacity={0.35} />
    </g>
  </svg>
);

/** Gehalt: grüner Geldschein mit Pfeil hinein. */
const GehaltSymbol: React.FC = () => (
  <svg width={150} height={120} viewBox="0 0 150 120" style={{display: 'block'}}>
    <rect x={10} y={46} width={130} height={70} rx={10} fill={DATEN.gruen} />
    <circle cx={75} cy={81} r={20} fill="#7FAE91" />
    <path d="M75,4 L75,36 M62,24 L75,37 L88,24" fill="none" stroke={DATEN.text} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Miete: Haus mit Pfeil hinaus. */
const MieteSymbol: React.FC = () => (
  <svg width={150} height={120} viewBox="0 0 150 120" style={{display: 'block'}}>
    <path d="M22,62 L75,22 L128,62 L118,62 L118,116 L32,116 L32,62 Z" fill={DATEN.orange} strokeLinejoin="round" />
    <rect x={64} y={80} width={22} height={36} rx={3} fill="#FFFFFF" opacity={0.85} />
    <path d="M128,40 L128,6 M115,18 L128,5 L141,18" fill="none" stroke={DATEN.text} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const YouTubeVisual08Animation: React.FC<{beats?: number[]}> = ({beats}) => {
  const frame = useCurrentFrame();
  const flaeche = useFlaeche();
  const {durationInFrames} = useVideoConfig();
  const at = (step: number) => beats?.[step] ?? PREVIEW_BEATS[step];

  // „null Euro“: Tom rückt beiseite, grüner Punkt 0 € erscheint.
  const parken = p(frame, at(1), at(1) + 18);
  const nullPunkt = p(frame, at(1) + 4, at(1) + 14, Easing.out(Easing.back(1.6)));
  const kopf = p(frame, at(1) + 6, at(1) + 18);

  // „siebenhundertachtzig“: Die Skala wächst bis 780 €.
  const wachsAb = Math.max(at(2), at(1) + 14);
  const wachsen = p(frame, wachsAb, wachsAb + 30, Easing.inOut(Easing.cubic));
  const achsenEnde = LINKS + BREITE * wachsen;
  const endPunkt = p(frame, wachsAb + 26, wachsAb + 36, Easing.out(Easing.back(1.6)));
  const strichSicht = (wert: number) => p(frame, wachsAb + 30 * ((wert - MIN) / (MAX - MIN)) - 2, wachsAb + 30 * ((wert - MIN) / (MAX - MIN)) + 8);

  // „Gehalt“ / „Miete“: dieselbe Leistung. Ab „zwölf Konten“ treten die Symbole zurück.
  const gehalt = p(frame, at(3), at(3) + 12);
  const miete = p(frame, Math.max(at(4), at(3) + 8), Math.max(at(4), at(3) + 8) + 12);
  const dieselbe = p(frame, Math.max(at(4), at(3) + 8) + 8, Math.max(at(4), at(3) + 8) + 20);
  const symbolSicht = 1 - 0.5 * p(frame, at(5), at(5) + 12);

  // „zwölf Konten“: genau zwölf Punkte fallen nacheinander auf 0 €.
  // Das Label kommt erst, wenn die Punkte liegen: Kein Punkt fällt durch den Text.
  const punktFall = (k: number) => p(frame, at(5) + k * 2, at(5) + k * 2 + 12, Easing.out(Easing.cubic));
  const kostenlosText = p(frame, at(5) + 30, at(5) + 42);

  // „sechzig Euro“ und „dreißig Euro“: Grenzen ziehen sich über die Skala und nach unten zum Label.
  const g60 = p(frame, at(6), at(6) + 16);
  const g60Text = p(frame, at(6) + 10, at(6) + 22);
  const g30Ab = Math.max(at(7), at(6) + 16);
  const g30 = p(frame, g30Ab, g30Ab + 16);
  const g30Text = p(frame, g30Ab + 10, g30Ab + 22);

  // „mehr als doppelt“: Tom springt auf 130,80 €. Kommt das Wort spät, startet der Sprung früher,
  // damit das Ergebnis mindestens 15 Frames fertig steht.
  const sichtbarBis = durationInFrames - UEBERBLENDEN;
  const sprungAb = Math.min(Math.max(at(8), g30Ab + 16), sichtbarBis - ERGEBNIS_DAUER - MIN_HALTEN);
  const sprung = p(frame, sprungAb, sprungAb + 18, Easing.inOut(Easing.quad));
  const stiel = p(frame, sprungAb + 14, sprungAb + 22);
  const klammer = p(frame, sprungAb + 18, sprungAb + 26);
  const tomText = p(frame, sprungAb + 18, sprungAb + ERGEBNIS_DAUER);

  // Toms Kopf: eine Figur, drei Plätze. Der Sprung ist eine gerade, schnelle Bahn unter der Kopfzeile hindurch.
  const vonPark = (a: number, b: number) => a + (b - a) * parken;
  const zumZiel = (a: number, b: number) => a + (b - a) * sprung;
  const tomX = zumZiel(vonPark(TOM_START.x, TOM_PARK.x), TOM_ZIEL.x);
  const tomY = zumZiel(vonPark(TOM_START.y, TOM_PARK.y), TOM_ZIEL.y);
  const tomD = zumZiel(vonPark(TOM_START.d, TOM_PARK.d), TOM_ZIEL.d);
  const startText = 1 - p(frame, at(1), at(1) + 10);
  const parkText = Math.min(p(frame, at(1) + 12, at(1) + 22), 1 - p(frame, sprungAb, sprungAb + 6));

  return (
    <DatenBuehne>
      <T x={LINKS} y={130} groesse={44} gewicht={700} farbe={DATEN.leise} sicht={kopf}>
        Was ein Girokonto im Jahr kostet
      </T>

      {/* Start: Fortsetzung der Folie „Tom: genau im Schnitt“ */}
      <div
        style={{
          position: 'absolute',
          left: 960,
          top: 590,
          transform: 'translate(-50%, -50%)',
          opacity: startText,
          display: startText <= 0 ? 'none' : 'flex',
          alignItems: 'baseline',
          gap: 26,
          whiteSpace: 'nowrap',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        <span style={{fontSize: 140, fontWeight: 900, letterSpacing: -3, lineHeight: 1}}>{euroText(TOM, 2)}</span>
        <span style={{fontSize: 60, fontWeight: 700, lineHeight: 1, color: DATEN.leise}}>im Jahr</span>
      </div>
      <T x={960} y={720} groesse={52} gewicht={800} farbe={DATEN.leise} ausrichtung="mitte" sicht={startText}>
        Tom: genau im Schnitt
      </T>

      {/* Tom geparkt */}
      <T x={TOM_PARK.x + TOM_PARK.d / 2 + 18} y={TOM_PARK.y} groesse={44} gewicht={800} sicht={parkText}>
        Tom: {euroText(TOM, 2)}
      </T>

      {/* Ticks über der Skala */}
      {STRICHE.map((wert) => (
        <React.Fragment key={wert}>
          <div style={{position: 'absolute', left: X(wert) - 2, top: ACHSE_OBEN - 14, width: 4, height: 14, borderRadius: 2, backgroundColor: DATEN.neutral, opacity: strichSicht(wert)}} />
          <T x={X(wert)} y={ACHSE_OBEN - 40} groesse={34} gewicht={700} farbe={DATEN.leise} ausrichtung="mitte" sicht={strichSicht(wert)}>
            {euroText(wert)}
          </T>
        </React.Fragment>
      ))}

      {/* Die Skala 0 € → 780 € */}
      <div style={{position: 'absolute', left: LINKS, top: ACHSE_OBEN, width: achsenEnde - LINKS, height: ACHSE_DICKE, borderRadius: ACHSE_DICKE / 2, backgroundColor: DATEN.neutral}} />
      {/* Grenzen auf der Skala: bis 60 € grün, bis 30 € dunkelgrün — wertgenau */}
      <div style={{position: 'absolute', left: LINKS, top: ACHSE_OBEN - 4, width: px(GUENSTIG) * g60, height: ACHSE_DICKE + 8, borderRadius: `${ACHSE_DICKE}px 4px 4px ${ACHSE_DICKE}px`, backgroundColor: DATEN.gruen}} />
      <div style={{position: 'absolute', left: LINKS, top: ACHSE_OBEN - 4, width: px(JUNG) * g30, height: ACHSE_DICKE + 8, borderRadius: `${ACHSE_DICKE}px 4px 4px ${ACHSE_DICKE}px`, backgroundColor: GRUEN_TIEF}} />

      {/* Linie nach unten zum Label */}
      <div style={{position: 'absolute', left: X(GUENSTIG) - 3, top: ACHSE_UNTEN, width: 6, height: (790 - ACHSE_UNTEN) * g60, borderRadius: 3, backgroundColor: DATEN.gruen}} />
      <T x={X(GUENSTIG) + 18} y={790} groesse={46} gewicht={800} farbe={GRUEN_TIEF} sicht={g60Text} heben={(1 - g60Text) * 10}>
        günstig bis {euroText(GUENSTIG)}
      </T>
      <div style={{position: 'absolute', left: X(JUNG) - 3, top: ACHSE_UNTEN, width: 6, height: (880 - ACHSE_UNTEN) * g30, borderRadius: 3, backgroundColor: GRUEN_TIEF}} />
      <T x={X(JUNG) + 18} y={880} groesse={46} gewicht={800} farbe={GRUEN_TIEF} sicht={g30Text} heben={(1 - g30Text) * 10}>
        junge Leute bis {euroText(JUNG)}
      </T>

      {/* 0 € */}
      <div
        style={{
          position: 'absolute',
          left: LINKS - 28,
          top: ACHSE_Y - 28,
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: DATEN.gruen,
          border: `6px solid ${flaeche.grund}`,
          boxSizing: 'border-box',
          transform: `scale(${nullPunkt.toFixed(3)})`,
        }}
      />
      <T x={LINKS - 40} y={ACHSE_Y} groesse={80} gewicht={900} farbe={GRUEN_TIEF} ausrichtung="rechts" sicht={Math.min(1, nullPunkt)}>
        {euroText(MIN)}
      </T>

      {/* 780 € */}
      <div
        style={{
          position: 'absolute',
          left: X(MAX) - 28,
          top: ACHSE_Y - 28,
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: DATEN.rot,
          border: `6px solid ${flaeche.grund}`,
          boxSizing: 'border-box',
          transform: `scale(${endPunkt.toFixed(3)})`,
        }}
      />
      <T x={X(MAX) + 26} y={ACHSE_UNTEN + 76} groesse={96} gewicht={900} farbe={DATEN.rot} ausrichtung="rechts" sicht={Math.min(1, endPunkt)}>
        {euroText(MAX)}
      </T>

      {/* Zwölf kostenlose Konten, genau zwölf Punkte bei 0 € */}
      {Array.from({length: KOSTENLOS}, (_, k) => {
        const fall = punktFall(k);
        const lage = punktLage(k);
        return fall > 0 ? (
          <div
            key={k}
            style={{
              position: 'absolute',
              left: lage.x - PUNKT / 2,
              top: lage.y - PUNKT / 2 - (1 - fall) * 90,
              width: PUNKT,
              height: PUNKT,
              borderRadius: PUNKT / 2,
              backgroundColor: DATEN.gruen,
              opacity: Math.min(1, fall * 2),
            }}
          />
        ) : null;
      })}
      <T x={LINKS - PUNKT_ABSTAND / 2 - PUNKT / 2} y={punktLage(KOSTENLOS - 1).y - 96} groesse={52} gewicht={900} farbe={GRUEN_TIEF} sicht={kostenlosText} heben={(1 - kostenlosText) * 10}>
        {KOSTENLOS} Konten
      </T>
      <T x={LINKS - PUNKT_ABSTAND / 2 - PUNKT / 2} y={punktLage(KOSTENLOS - 1).y - 48} groesse={38} gewicht={700} farbe={DATEN.text} sicht={kostenlosText} heben={(1 - kostenlosText) * 10}>
        wirklich kostenlos
      </T>

      {/* Gehalt und Miete: dieselbe Leistung für 0 € wie für 780 € */}
      <div style={{position: 'absolute', left: 1200, top: 300, transform: `translate(-50%, -50%) translateY(${((1 - gehalt) * 16).toFixed(1)}px)`, opacity: gehalt * symbolSicht}}>
        <GehaltSymbol />
      </div>
      <T x={1200} y={405} groesse={44} gewicht={800} ausrichtung="mitte" sicht={gehalt * symbolSicht}>
        Gehalt rein
      </T>
      <div style={{position: 'absolute', left: 1540, top: 300, transform: `translate(-50%, -50%) translateY(${((1 - miete) * 16).toFixed(1)}px)`, opacity: miete * symbolSicht}}>
        <MieteSymbol />
      </div>
      <T x={1540} y={405} groesse={44} gewicht={800} ausrichtung="mitte" sicht={miete * symbolSicht}>
        Miete raus
      </T>
      <T x={1370} y={470} groesse={44} gewicht={700} farbe={DATEN.leise} ausrichtung="mitte" sicht={dieselbe * symbolSicht}>
        dieselbe Leistung
      </T>

      {/* Toms Marker auf der Skala: Stiel, Spitze, Klammer zu 60 € */}
      {stiel > 0 ? (
        <>
          <div style={{position: 'absolute', left: TOM_ZIEL.x - 3, top: TOM_ZIEL.y + TOM_ZIEL.d / 2, width: 6, height: (ACHSE_OBEN - 8 - TOM_ZIEL.y - TOM_ZIEL.d / 2) * stiel, borderRadius: 3, backgroundColor: DATEN.rot}} />
          <div
            style={{
              position: 'absolute',
              left: TOM_ZIEL.x - 14,
              top: ACHSE_OBEN - 20,
              width: 0,
              height: 0,
              borderLeft: '14px solid transparent',
              borderRight: '14px solid transparent',
              borderTop: `20px solid ${DATEN.rot}`,
              opacity: stiel,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: TOM_ZIEL.x - 6,
              top: ACHSE_OBEN - 4,
              width: 12,
              height: ACHSE_DICKE + 8,
              borderRadius: 4,
              backgroundColor: DATEN.rot,
              opacity: stiel,
            }}
          />
        </>
      ) : null}
      {klammer > 0 ? (
        <div
          style={{
            position: 'absolute',
            left: X(GUENSTIG),
            top: ACHSE_UNTEN + 14,
            width: (X(TOM) - X(GUENSTIG)) * klammer,
            height: 26,
            boxSizing: 'border-box',
            borderLeft: `6px solid ${DATEN.rot}`,
            borderRight: klammer >= 1 ? `6px solid ${DATEN.rot}` : 'none',
            borderBottom: `6px solid ${DATEN.rot}`,
            borderRadius: '0 0 6px 6px',
          }}
        />
      ) : null}
      <T x={X(TOM) + 20} y={ACHSE_UNTEN + 40} groesse={46} gewicht={900} farbe={ROT_TEXT} sicht={klammer} heben={(1 - klammer) * 8}>
        {euroText(ABSTAND, 2, true)}
      </T>

      <div style={{position: 'absolute', left: tomX - tomD / 2, top: tomY - tomD / 2}}>
        <TomKopf d={tomD} grund={flaeche.karte} />
      </div>
      <T x={TOM_ZIEL.x + TOM_ZIEL.d / 2 + 22} y={TOM_ZIEL.y - 20} groesse={58} gewicht={900} farbe={DATEN.rot} sicht={tomText} heben={(1 - tomText) * 12}>
        Tom: {euroText(TOM, 2)}
      </T>
      <T x={TOM_ZIEL.x + TOM_ZIEL.d / 2 + 22} y={TOM_ZIEL.y + 40} groesse={42} gewicht={800} sicht={tomText} heben={(1 - tomText) * 12}>
        mehr als 2 × {euroText(GUENSTIG)}
      </T>

      <T x={LINKS} y={975} groesse={32} gewicht={600} farbe={DATEN.leise} sicht={kopf}>
        Quelle: Stiftung Warentest, Stand 31.08.2026 · Tom: Beispiel
      </T>
    </DatenBuehne>
  );
};
