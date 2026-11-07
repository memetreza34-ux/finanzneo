import React from 'react';
import {Easing, interpolate, interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {DATEN, DatenBuehne, euroText, skala, useFlaeche} from '../../../../../../src/design-system/daten';

export const MECHANIC_ID = 'tax-slice-cut-falls-off-compare-kept-bar';
export const VISUAL_TECHNIQUE_ID = 'two-equal-interest-bars-red-slice-drops-leaving-labelled-gap-green-bar-keeps-it';
export const COMPOSITION_FAMILY_ID = 'cut-bar-comparison';

/**
 * ANIMATION_NARRATIVE
 * START: Zwei gleich lange Balken „Ohne Auftrag“ und „Mit Auftrag“, beide 500 € Zinsen. Neben „Mit Auftrag“
 *   steht „Freistellungsauftrag“ im selben gelben Marker wie im Gesetzestext davor (Bridge).
 * MECHANISM: Bei „hundertdreißig“ schneidet eine Linie den oberen Balken bei 368,13 €. Das Stück rechts davon
 *   (131,87 €, „Steuerabzug“, „rund 130 €“) wird rot und fällt aus dem Bild; im Balken bleibt eine leere,
 *   rot gestrichelte Lücke mit derselben Beschriftung stehen.
 * CONSEQUENCE: Bei „vollen“ läuft Grün über den unteren Balken, er bleibt bei 500 €. Beim zweiten
 *   „hundertdreißig“ zieht die Schnittlinie nach unten und markiert im grünen Balken genau das behaltene Stück.
 * RESULT: Bei „Formular“ steht „rund +130 €“ im markierten Stück, darunter „mehr im Jahr“, und am Formular ein Haken.
 *
 * EDITORIAL_VISUAL_NARRATIVE
 * HERO: das rote Stück, das abfällt, und danach das gleich breite dunkelgrüne Stück im unteren Balken
 * SUPPORT: Werte im Balken, Zeilen-Beschriftung, Formular-Symbol mit gelbem Marker
 * SURFACE: Fläche des Videos über DatenBuehne und useFlaeche (Regel V3: durchgehend weiß)
 * SHAPE_LANGUAGE: zwei große flache Balken, alle Längen aus einer €-Skala, keine Kamera
 */
export const ANIMATION_NARRATIVE = {
  START: 'Zwei gleich lange Balken mit je 500 € Zinsen: Ohne Auftrag und Mit Auftrag',
  MECHANISM: 'Der obere Balken wird bei 368,13 € geschnitten, das Stück von 131,87 € wird rot und fällt ab',
  RESULT: 'Unterer Balken bleibt grün bei 500 €, das gleich breite Stück zeigt rund +130 € mehr im Jahr',
};

// Beispielrechnung aus dem Skript: 20.000 € × 2,5 % = 500 € Zinsen, ohne Kirchensteuer.
const ZINSEN = 500;
const ABGELTUNG = ZINSEN * 0.25; // 125 €
// § 4 SolzG: Bruchteile eines Cents bleiben außer Ansatz, der Soli wird also abgerundet (6,875 € → 6,87 €).
const SOLI = Math.floor(ABGELTUNG * 0.055 * 100) / 100; // 6,87 €
const STEUER = Math.round((ABGELTUNG + SOLI) * 100) / 100; // 131,87 €
const NETTO = Math.round((ZINSEN - STEUER) * 100) / 100; // 368,13 €
if (SOLI !== 6.87 || STEUER !== 131.87 || NETTO !== 368.13) {
  throw new Error('Rechnung muss 6,87 € Soli, 131,87 € Steuer und 368,13 € Rest ergeben.');
}

const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const weich = Easing.bezier(0.33, 0, 0.2, 1);
const p = (frame: number, von: number, bis: number, easing: (t: number) => number = weich) =>
  interpolate(frame, [von, bis], [0, 1], {...CLAMP, easing});

// beats: [„Schau dir Lena an“, „Ohne Auftrag“, „hundertdreißig“, „Mit Auftrag“, „vollen“,
//         „hundertdreißig“ (das zweite), „Formular“] — Frames ab Visual-Start.
// Schätzung bis zum echten Voiceover: 142 Wörter/Min. = 12,68 Frames pro Wort, 32 Wörter = 406 Frames.
const PREVIEW_BEATS = [0, 51, 139, 165, 228, 292, 393];

// Eine gemeinsame €-Skala für beide Balken: 500 € = 1.600 px (1 € = 3,2 px).
const LINKS = 160;
const BREITE = 1600;
const px = skala(ZINSEN, BREITE);
const X_SCHNITT = LINKS + px(NETTO); // 1.338 px
const STUECK = px(STEUER); // 422 px
const HOEHE = 200;
const A_OBEN = 300;
const B_OBEN = 635;
const RUNDUNG = 14;
const WERT_X = LINKS + 36;
const STUECK_MITTE = X_SCHNITT + STUECK / 2;

// Der Marker aus dem Gesetzestext davor (BelegVisual), damit derselbe Begriff weiterläuft.
const MARKER = 'rgba(255, 210, 70, 0.72)';
const GRUEN_TIEF = '#35664A';
const ROT_TEXT = '#A9413B';

// Überblenden in YouTubeVideo: Das Sequence läuft 8 Frames länger als das Visual sichtbar allein steht.
const UEBERBLENDEN = 8;
const ERGEBNIS_DAUER = 10;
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
}> = ({x, y, groesse, gewicht = 800, farbe = DATEN.text, ausrichtung = 'links', sicht = 1, heben = 0, children}) => (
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
    }}
  >
    {children}
  </div>
);

/** Das Formular als kleines Blatt; der Haken erscheint, wenn „Formular“ gesprochen wird. */
const Formular: React.FC<{haken: number}> = ({haken}) => (
  <svg width={60} height={72} viewBox="0 0 60 72" style={{display: 'block', flexShrink: 0, overflow: 'visible'}}>
    <path d="M4,4 L38,4 L52,18 L52,68 L4,68 Z" fill="#FFFFFF" stroke={DATEN.text} strokeWidth={4} strokeLinejoin="round" />
    <path d="M38,4 L38,18 L52,18" fill="none" stroke={DATEN.text} strokeWidth={4} strokeLinejoin="round" />
    <path d="M13,30 L43,30 M13,41 L43,41 M13,52 L30,52" stroke={DATEN.leise} strokeWidth={4} strokeLinecap="round" />
    <g opacity={haken} transform={`translate(46 50) scale(${0.5 + 0.5 * haken}) translate(-46 -50)`}>
      <circle cx={46} cy={50} r={16} fill={DATEN.gruen} />
      <path d="M38,50 L44,56 L54,44" fill="none" stroke="#FFFFFF" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
);

export const YouTubeVisual11Animation: React.FC<{beats?: number[]}> = ({beats}) => {
  const frame = useCurrentFrame();
  const flaeche = useFlaeche();
  const {durationInFrames} = useVideoConfig();
  const at = (step: number) => beats?.[step] ?? PREVIEW_BEATS[step];

  // Blick führen: Bei „Ohne Auftrag“ tritt die untere Zeile zurück, bei „Mit Auftrag“ die obere.
  const fokusOhne = p(frame, at(1), at(1) + 12);
  const fokusMit = p(frame, at(3), at(3) + 12);

  // Schnitt beim ersten „hundertdreißig“: Linie, Rot, Abfallen. Der Wert zählt exakt auf 368,13 €.
  const schnittAb = at(2);
  const schnitt = p(frame, schnittAb, schnittAb + 8);
  const rot = p(frame, schnittAb + 2, schnittAb + 10);
  const zaehlen = p(frame, schnittAb + 6, schnittAb + 26);
  const fallAb = schnittAb + 12;
  const fallEnde = fallAb + 22;
  const fall = p(frame, fallAb, fallEnde, Easing.in(Easing.quad));
  const luecke = p(frame, fallAb, fallAb + 8);
  const lueckeText = p(frame, fallAb + 6, fallAb + 16);

  // Der untere Balken wird grün, erst wenn das rote Stück weg ist.
  const gruenAb = Math.max(at(4), fallEnde);
  const gruen = p(frame, gruenAb, gruenAb + 18);

  // Zweites „hundertdreißig“: Die Schnittlinie läuft nach unten, das behaltene Stück wird markiert.
  const stueckAb = Math.max(at(5), gruenAb + 18);
  const stueck = p(frame, stueckAb, stueckAb + 14);

  // „Formular“ ist das letzte Wort. Liegt es zu nah am Schnitt, kommt das Ergebnis früher,
  // damit es immer mindestens 15 Frames fertig steht.
  const sichtbarBis = durationInFrames - UEBERBLENDEN;
  const ergebnisAb = Math.min(Math.max(at(6), stueckAb + 14), sichtbarBis - ERGEBNIS_DAUER - MIN_HALTEN);
  const ergebnis = p(frame, ergebnisAb, ergebnisAb + ERGEBNIS_DAUER);

  const sichtOhne = 1 - fokusMit * 0.35 + stueck * 0.35;
  const sichtMit = 1 - fokusOhne * 0.55 + fokusMit * 0.55;
  const wertOhne = ZINSEN - STEUER * zaehlen;
  const stueckFarbe = interpolateColors(rot, [0, 1], [DATEN.neutral, DATEN.rot]);
  const wertMitFarbe = interpolateColors(gruen, [0, 0.35], [DATEN.text, '#FFFFFF']);
  const A_UNTEN = A_OBEN + HOEHE;
  const B_UNTEN = B_OBEN + HOEHE;

  return (
    <DatenBuehne>
      <T x={LINKS} y={170} groesse={44} gewicht={700} farbe={DATEN.leise}>
        Lenas Zinsen im Jahr
      </T>

      {/* Das Stück liegt hinter dem unteren Balken: Es fällt hinter ihm durch und aus dem Bild. */}
      {fall < 1 ? (
        <div
          style={{
            position: 'absolute',
            left: X_SCHNITT,
            top: A_OBEN + fall * 900,
            width: STUECK,
            height: HOEHE,
            borderRadius: `0 ${RUNDUNG}px ${RUNDUNG}px 0`,
            backgroundColor: stueckFarbe,
            transform: `rotate(${(fall * 7).toFixed(2)}deg)`,
            opacity: sichtOhne,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            color: '#FFFFFF',
            whiteSpace: 'nowrap',
          }}
        >
          <div style={{fontSize: 46, fontWeight: 800, lineHeight: 1.1, opacity: rot}}>Steuerabzug</div>
          <div style={{fontSize: 68, fontWeight: 900, lineHeight: 1.1, opacity: rot}}>rund 130 €</div>
        </div>
      ) : null}

      {/* Zeile „Ohne Auftrag“: Der Balken hat immer die Länge von 368,13 €; das Stück ergänzt ihn bis 500 €. */}
      <T x={LINKS} y={260} groesse={52} sicht={sichtOhne}>
        Ohne Auftrag
      </T>
      <div
        style={{
          position: 'absolute',
          left: LINKS,
          top: A_OBEN,
          width: px(NETTO),
          height: HOEHE,
          borderRadius: `${RUNDUNG}px 0 0 ${RUNDUNG}px`,
          backgroundColor: DATEN.neutral,
          opacity: sichtOhne,
        }}
      />
      {luecke > 0 ? (
        <div
          style={{
            position: 'absolute',
            left: X_SCHNITT,
            top: A_OBEN,
            width: STUECK,
            height: HOEHE,
            boxSizing: 'border-box',
            borderRadius: `0 ${RUNDUNG}px ${RUNDUNG}px 0`,
            border: `4px dashed ${DATEN.rot}`,
            backgroundColor: flaeche.karte,
            opacity: luecke * sichtOhne,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            color: ROT_TEXT,
            whiteSpace: 'nowrap',
          }}
        >
          <div style={{fontSize: 46, fontWeight: 800, lineHeight: 1.1, opacity: lueckeText}}>Steuerabzug</div>
          <div style={{fontSize: 68, fontWeight: 900, lineHeight: 1.1, opacity: lueckeText}}>rund 130 €</div>
        </div>
      ) : null}
      {schnitt > 0 ? (
        <div
          style={{
            position: 'absolute',
            left: X_SCHNITT - 3,
            top: A_OBEN - 14,
            width: 6,
            height: (HOEHE + 28) * schnitt,
            borderRadius: 3,
            backgroundColor: DATEN.text,
            opacity: sichtOhne,
          }}
        />
      ) : null}
      <T x={WERT_X} y={A_OBEN + HOEHE / 2} groesse={84} gewicht={900} sicht={sichtOhne}>
        <span style={{fontVariantNumeric: 'tabular-nums'}}>{zaehlen > 0 ? euroText(wertOhne, 2) : euroText(ZINSEN)}</span>
      </T>

      {/* Zeile „Mit Auftrag“ mit dem Bridge-Begriff aus dem Gesetzestext */}
      <T x={LINKS} y={595} groesse={52} sicht={sichtMit}>
        Mit Auftrag
      </T>
      <div
        style={{
          position: 'absolute',
          left: 480,
          top: 590,
          transform: `translateY(-50%) scale(${(1 + 0.06 * ergebnis).toFixed(3)})`,
          transformOrigin: 'left center',
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          whiteSpace: 'nowrap',
        }}
      >
        <Formular haken={ergebnis} />
        <span style={{position: 'relative', display: 'inline-block', fontSize: 40, fontWeight: 800, lineHeight: 1.1, color: DATEN.text}}>
          <span style={{position: 'absolute', left: '-0.1em', right: '-0.1em', top: '0.12em', bottom: '0.02em', borderRadius: '0.08em', backgroundColor: MARKER, transform: 'rotate(-1deg)'}} />
          <span style={{position: 'relative'}}>Freistellungsauftrag</span>
        </span>
      </div>
      {/* Deckende Fläche unter dem Balken: Das fallende Stück scheint auch beim zurückgenommenen Balken nicht durch. */}
      <div style={{position: 'absolute', left: LINKS, top: B_OBEN, width: BREITE, height: HOEHE, borderRadius: RUNDUNG, backgroundColor: flaeche.grund}} />
      <div
        style={{
          position: 'absolute',
          left: LINKS,
          top: B_OBEN,
          width: BREITE,
          height: HOEHE,
          borderRadius: RUNDUNG,
          overflow: 'hidden',
          backgroundColor: DATEN.neutral,
          opacity: sichtMit,
        }}
      >
        <div style={{position: 'absolute', left: 0, top: 0, width: BREITE * gruen, height: HOEHE, backgroundColor: DATEN.gruen}} />
        {/* Wertgenau dasselbe Stück wie oben: 131,87 € = 422 px. */}
        <div style={{position: 'absolute', left: px(NETTO), top: 0, width: STUECK, height: HOEHE, backgroundColor: GRUEN_TIEF, opacity: stueck}} />
      </div>
      <T x={WERT_X} y={B_OBEN + HOEHE / 2} groesse={84} gewicht={900} farbe={wertMitFarbe} sicht={sichtMit}>
        {euroText(ZINSEN)}
      </T>

      {/* Die Schnittlinie von oben läuft bis in den grünen Balken. */}
      {stueck > 0 ? (
        <div
          style={{
            position: 'absolute',
            left: X_SCHNITT - 3,
            top: A_UNTEN,
            width: 6,
            height: (B_UNTEN + 14 - A_UNTEN) * stueck,
            borderRadius: 3,
            backgroundColor: DATEN.text,
          }}
        />
      ) : null}

      {/* Ergebnis im markierten Stück, genau unter der Lücke */}
      <T x={STUECK_MITTE} y={B_OBEN + 40} groesse={44} gewicht={700} farbe="#FFFFFF" ausrichtung="mitte" sicht={ergebnis} heben={(1 - ergebnis) * 14}>
        rund
      </T>
      <T x={STUECK_MITTE} y={B_OBEN + 122} groesse={112} gewicht={900} farbe="#FFFFFF" ausrichtung="mitte" sicht={ergebnis} heben={(1 - ergebnis) * 14}>
        {euroText(130, 0, true)}
      </T>
      <T x={STUECK_MITTE} y={B_UNTEN + 48} groesse={48} gewicht={800} farbe={GRUEN_TIEF} ausrichtung="mitte" sicht={ergebnis} heben={(1 - ergebnis) * 14}>
        mehr im Jahr
      </T>

      <T x={LINKS} y={B_UNTEN + 48} groesse={34} gewicht={600} farbe={DATEN.leise}>
        Beispiel, ohne Kirchensteuer
      </T>
    </DatenBuehne>
  );
};
