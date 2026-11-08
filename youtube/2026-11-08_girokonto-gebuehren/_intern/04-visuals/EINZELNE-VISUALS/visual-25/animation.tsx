import React from 'react';
import {Easing, interpolate, interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {DATEN, DatenBuehne, euroText} from '../../../../../../src/design-system/daten';

export const MECHANIC_ID = 'monthly-fee-bar-splits-red-share-lifts-then-copies-twelve-times-into-year-bar';
export const VISUAL_TECHNIQUE_ID = 'value-exact-fee-bar-cut-into-agreed-and-unagreed-rescale-red-share-cloned-into-twelve-month-tiles-merging';
export const COMPOSITION_FAMILY_ID = 'split-bar-multiply';

/**
 * ANIMATION_NARRATIVE
 * START: Über die volle Breite liegt Toms Balken „10,90 €“, darüber „Toms Entgelte im Monat“
 *   (Bridge: dieselbe Zahl wie die Folie „Grundpreis im Monat“ in visual-14).
 * MECHANISM: Bei „gehört gar nicht“ schneidet eine Linie den Balken bei 6,90 €. Das rechte Stück (4,00 €)
 *   wird rot. Bei „nie aktiv zugestimmt“ stehen darunter „vereinbart“ und „nie zugestimmt“. Bei
 *   „vier Euro mehr“ hebt sich das rote Stück leicht ab.
 * CONSEQUENCE: Bei „Vier Euro mal“ wechselt die ganze Zeile auf eine kleinere €-Skala (alle Längen bleiben im
 *   Verhältnis), „× 12“ erscheint, und aus dem roten Stück fliegen zwölf gleich große 4-€-Kacheln (Jan bis Dez)
 *   in eine Reihe darunter.
 * RESULT: Bei „achtundvierzig“ schließen sich die Lücken: ein roter Jahresbalken, exakt zwölf rote Stücke lang,
 *   darin „48 € im Jahr“.
 *
 * EDITORIAL_VISUAL_NARRATIVE
 * HERO: das rote 4-€-Stück und der rote Jahresbalken aus zwölf solchen Stücken
 * SUPPORT: grauer Teil „vereinbart“, Monatsnamen, „× 12“
 * SURFACE: Fläche des Videos über DatenBuehne (Regel V3: durchgehend weiß)
 * SHAPE_LANGUAGE: große flache Balken, alle Längen aus einer €-Skala, keine Kamera
 */
export const ANIMATION_NARRATIVE = {
  START: 'Toms Entgelte: ein Balken von 10,90 € im Monat',
  MECHANISM: 'Der Balken teilt sich wertgenau in 6,90 € vereinbart (grau) und 4,00 € nie zugestimmt (rot); das rote Stück wird zwölfmal kopiert',
  RESULT: 'Zwölf rote 4-€-Stücke schließen sich zu einem Jahresbalken: 48 € im Jahr',
};

// Rechenbeispiel Tom (Annahme aus visual-index.json → story): 2019 von 6,90 € auf 10,90 € erhöht, nie zugestimmt.
const MONAT = 10.9;
const VEREINBART = 6.9;
const ZUVIEL = Math.round((MONAT - VEREINBART) * 100) / 100; // 4,00 €
const MONATE = 12;
const JAHR = ZUVIEL * MONATE; // 48 €
if (ZUVIEL !== 4 || JAHR !== 48) {
  throw new Error('Rechnung muss 4,00 € pro Monat und 48 € im Jahr ergeben.');
}

const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const weich = Easing.bezier(0.33, 0, 0.2, 1);
const p = (frame: number, von: number, bis: number, easing: (t: number) => number = weich) =>
  interpolate(frame, [von, bis], [0, 1], {...CLAMP, easing});
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// beats: [„Jetzt kommt der Teil“, „gehört gar nicht“, „nie aktiv zugestimmt“, „vier Euro mehr“,
//         „Vier Euro mal“, „achtundvierzig“] — Frames ab Visual-Start.
// Schätzung bis zum echten Voiceover: 160 Wörter/Min. = 11,25 Frames pro Wort, 51 Wörter ≈ 574 Frames.
const PREVIEW_BEATS = [0, 146, 270, 338, 461, 529];

// Zwei €-Skalen, zwischen denen die ganze Zeile gleitet; innerhalb jeder Skala sind alle Längen wertgenau.
// Groß: 10,90 € = 1.526 px (1 € = 140 px). Klein: 48 € = 1.536 px (1 € = 32 px), ein 4-€-Stück = 128 px.
const PX_GROSS = 140;
const PX_KLEIN = 32;
const KACHEL = ZUVIEL * PX_KLEIN; // 128 px
const JAHR_BREITE = JAHR * PX_KLEIN; // 1.536 px
const JAHR_LINKS = (1920 - JAHR_BREITE) / 2; // 192 px
const LUECKE = 12;
const REIHE_OBEN = 590;
const REIHE_HOEHE = 180;
const RUNDUNG = 14;
const MONATSNAMEN = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];

const ROT_TEXT = '#A9413B';

// Überblenden in YouTubeVideo: Das Sequence läuft 8 Frames länger als das Visual sichtbar allein steht.
const UEBERBLENDEN = 8;
const ERGEBNIS_DAUER = 12;
const MIN_HALTEN = 15;
const KOPIE_TAKT = 2;
const KOPIE_DAUER = 20;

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
      fontVariantNumeric: 'tabular-nums',
    }}
  >
    {children}
  </div>
);

export const YouTubeVisual25Animation: React.FC<{beats?: number[]}> = ({beats}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const at = (step: number) => beats?.[step] ?? PREVIEW_BEATS[step];

  // „gehört gar nicht“: Schnittlinie bei 6,90 €, rechtes Stück wird rot, Werte wechseln.
  const schnittAb = at(1);
  const schnitt = p(frame, schnittAb, schnittAb + 10);
  const rot = p(frame, schnittAb + 4, schnittAb + 14);
  const werte = p(frame, schnittAb + 8, schnittAb + 18);

  // „nie aktiv zugestimmt“: Beschriftungen der beiden Teile.
  const labelAb = Math.max(at(2), schnittAb + 18);
  const label = p(frame, labelAb, labelAb + 12);

  // „vier Euro mehr“: Das rote Stück hebt sich ab.
  const hebenAb = Math.max(at(3), labelAb + 12);
  const abheben = p(frame, hebenAb, hebenAb + 14);

  // „Vier Euro mal“: Wechsel auf die kleine Skala, dann zwölf Kopien in die Monatsreihe.
  const zoomAb = Math.max(at(4), hebenAb + 14);
  const zoom = p(frame, zoomAb, zoomAb + 20);
  const kopieAb = zoomAb + 16;
  const kopienEnde = kopieAb + (MONATE - 1) * KOPIE_TAKT + KOPIE_DAUER;
  const mal = p(frame, kopieAb, kopieAb + 12);

  // „achtundvierzig“: Lücken schließen sich, Jahresbalken mit Ergebnis. Liegt das Wort zu spät,
  // kommt das Ergebnis früher, damit es mindestens 15 Frames fertig steht.
  const sichtbarBis = durationInFrames - UEBERBLENDEN;
  const zusammenAb = Math.min(Math.max(at(5), kopienEnde), sichtbarBis - 14 - ERGEBNIS_DAUER - MIN_HALTEN);
  const zusammen = p(frame, zusammenAb, zusammenAb + 14);
  const ergebnis = p(frame, zusammenAb + 10, zusammenAb + 10 + ERGEBNIS_DAUER);

  // Geometrie der oberen Zeile zwischen großer und kleiner Skala.
  const pxEuro = mix(PX_GROSS, PX_KLEIN, zoom);
  const balkenLinks = mix((1920 - MONAT * PX_GROSS) / 2, JAHR_LINKS, zoom);
  const balkenOben = mix(400, 320, zoom);
  const balkenHoehe = mix(240, REIHE_HOEHE, zoom);
  const grauBreite = VEREINBART * pxEuro;
  const rotBreite = ZUVIEL * pxEuro;
  const rotLinks = balkenLinks + grauBreite;
  const balkenRechts = rotLinks + rotBreite;
  const hub = abheben * (1 - zoom);
  const rotX = rotLinks + hub * 18;
  const rotY = balkenOben - hub * 30;
  const wertGroesse = mix(96, 44, zoom);
  const stueckFarbe = interpolateColors(rot, [0, 1], [DATEN.neutral, DATEN.rot]);

  // Monatsreihe: Breite mit Lücken → ohne Lücken ist sie exakt 12 × 128 px = 48 € auf der kleinen Skala.
  const luecke = LUECKE * (1 - zusammen);
  const reiheBreite = MONATE * KACHEL + (MONATE - 1) * luecke;
  const reiheLinks = (1920 - reiheBreite) / 2;

  return (
    <DatenBuehne>
      <T x={balkenLinks} y={mix(352, 272, zoom)} groesse={44} gewicht={700} farbe={DATEN.leise}>
        Toms Entgelte im Monat
      </T>

      {/* Grauer Teil (6,90 €). Vor dem Schnitt bildet er mit dem rechten Stück den 10,90-€-Balken. */}
      <div
        style={{
          position: 'absolute',
          left: balkenLinks,
          top: balkenOben,
          width: grauBreite,
          height: balkenHoehe,
          borderRadius: `${RUNDUNG}px 0 0 ${RUNDUNG}px`,
          backgroundColor: DATEN.neutral,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: rotX,
          top: rotY,
          width: rotBreite,
          height: balkenHoehe,
          borderRadius: `${hub > 0 ? RUNDUNG : 0}px ${RUNDUNG}px ${RUNDUNG}px ${hub > 0 ? RUNDUNG : 0}px`,
          backgroundColor: stueckFarbe,
        }}
      />
      {schnitt > 0 && zoom < 1 ? (
        <div
          style={{
            position: 'absolute',
            left: rotLinks - 3,
            top: balkenOben - 14,
            width: 6,
            height: (balkenHoehe + 28) * schnitt,
            borderRadius: 3,
            backgroundColor: DATEN.text,
            opacity: 1 - zoom,
          }}
        />
      ) : null}

      {/* Werte im Balken */}
      <T x={balkenLinks + 40} y={balkenOben + balkenHoehe / 2} groesse={112} gewicht={900} sicht={1 - werte}>
        {euroText(MONAT, 2)}
      </T>
      <T x={balkenLinks + grauBreite / 2} y={balkenOben + balkenHoehe / 2} groesse={wertGroesse} gewicht={900} ausrichtung="mitte" sicht={werte}>
        {euroText(VEREINBART, 2)}
      </T>
      <T x={rotX + rotBreite / 2} y={rotY + balkenHoehe / 2} groesse={wertGroesse} gewicht={900} farbe="#FFFFFF" ausrichtung="mitte" sicht={werte * (1 - p(zoom, 0.35, 0.65))}>
        {euroText(ZUVIEL, 2)}
      </T>
      <T x={rotX + rotBreite / 2} y={rotY + balkenHoehe / 2} groesse={wertGroesse} gewicht={900} farbe="#FFFFFF" ausrichtung="mitte" sicht={p(zoom, 0.35, 0.65)}>
        {euroText(ZUVIEL)}
      </T>

      {/* Beschriftungen: „vereinbart“ verschwindet auf der kleinen Skala, „nie zugestimmt“ wandert neben den Balken. */}
      <T x={balkenLinks + grauBreite / 2} y={balkenOben + balkenHoehe + 50} groesse={48} gewicht={800} farbe={DATEN.leise} ausrichtung="mitte" sicht={label * (1 - p(zoom, 0, 0.4))}>
        vereinbart
      </T>
      <div
        style={{
          position: 'absolute',
          left: mix(rotX + rotBreite / 2, balkenRechts + 36, zoom),
          top: mix(rotY + balkenHoehe + 50, balkenOben + balkenHoehe / 2, zoom),
          transform: `translate(${(-50 * (1 - zoom)).toFixed(2)}%, -50%)`,
          // Während des Skalenwechsels kurz ausgeblendet, damit die Beschriftung nicht über das Stück wandert.
          opacity: label * Math.max(1 - p(zoom, 0, 0.3), p(zoom, 0.75, 1)),
          fontSize: 48,
          fontWeight: 800,
          lineHeight: 1.1,
          color: ROT_TEXT,
          whiteSpace: 'nowrap',
        }}
      >
        nie zugestimmt
      </div>

      {/* „× 12“ rechts oben, über dem Ende der Monatsreihe */}
      <T x={JAHR_LINKS + JAHR_BREITE} y={balkenOben + balkenHoehe / 2} groesse={104} gewicht={900} farbe={ROT_TEXT} ausrichtung="rechts" sicht={mal} heben={(1 - mal) * 14}>
        × 12
      </T>

      {/* Zwölf Kopien des roten Stücks fliegen in die Monatsreihe; danach schließen sich die Lücken. */}
      {MONATSNAMEN.map((name, i) => {
        const ab = kopieAb + i * KOPIE_TAKT;
        const flug = p(frame, ab, ab + KOPIE_DAUER, Easing.linear);
        if (flug <= 0) return null;
        // Erst nach unten aus dem Balken, dann zur Seite in den eigenen Monat: kein Flug über die Beschriftung.
        const fallen = p(flug, 0, 0.5, Easing.bezier(0.45, 0, 0.2, 1));
        const gleiten = p(flug, 0.3, 1, Easing.bezier(0.45, 0, 0.2, 1));
        const zielX = reiheLinks + i * (KACHEL + luecke);
        const x = mix(rotLinks, zielX, gleiten);
        const y = mix(balkenOben, REIHE_OBEN, fallen);
        const links = i === 0 ? RUNDUNG : RUNDUNG * (1 - zusammen);
        const rechts = i === MONATE - 1 ? RUNDUNG : RUNDUNG * (1 - zusammen);
        return (
          <React.Fragment key={name}>
            <div
              style={{
                position: 'absolute',
                left: x,
                top: y,
                width: KACHEL,
                height: REIHE_HOEHE,
                borderRadius: `${links}px ${rechts}px ${rechts}px ${links}px`,
                backgroundColor: DATEN.rot,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontSize: 40,
                fontWeight: 900,
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{opacity: p(flug, 0.8, 1) * (1 - ergebnis)}}>{euroText(ZUVIEL)}</span>
            </div>
            {/* Feine Trennlinie bleibt im Jahresbalken: man sieht weiter zwölf gleiche Stücke. */}
            {i > 0 && zusammen > 0 ? (
              <div style={{position: 'absolute', left: zielX - 1.5, top: REIHE_OBEN, width: 3, height: REIHE_HOEHE, backgroundColor: 'rgba(255,255,255,0.4)', opacity: zusammen}} />
            ) : null}
            <T x={zielX + KACHEL / 2} y={REIHE_OBEN + REIHE_HOEHE + 38} groesse={34} gewicht={700} farbe={DATEN.leise} ausrichtung="mitte" sicht={p(flug, 0.7, 1)}>
              {name}
            </T>
          </React.Fragment>
        );
      })}

      {/* Ergebnis im Jahresbalken */}
      <div
        style={{
          position: 'absolute',
          left: JAHR_LINKS,
          top: REIHE_OBEN,
          width: JAHR_BREITE,
          height: REIHE_HOEHE,
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'center',
          gap: 24,
          paddingTop: 30,
          boxSizing: 'border-box',
          color: '#FFFFFF',
          whiteSpace: 'nowrap',
          opacity: ergebnis,
          transform: `translateY(${((1 - ergebnis) * 14).toFixed(1)}px)`,
        }}
      >
        <span style={{fontSize: 120, fontWeight: 900, lineHeight: 1, letterSpacing: -2}}>{euroText(JAHR)}</span>
        <span style={{fontSize: 56, fontWeight: 800, lineHeight: 1}}>im Jahr</span>
      </div>

      <T x={JAHR_LINKS} y={905} groesse={34} gewicht={600} farbe={DATEN.leise}>
        Beispiel
      </T>
    </DatenBuehne>
  );
};
