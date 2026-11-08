import React from 'react';
import {Easing, interpolate, interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {DATEN, DatenBuehne, euroText, useFlaeche} from '../../../../../../src/design-system/daten';

export const MECHANIC_ID = 'month-box-timeline-old-years-expire-claimable-months-count-green-flow-into-claim-bar';
export const VISUAL_TECHNIQUE_ID = 'year-grouped-month-boxes-grey-strike-2019-2022-green-count-46-boxes-fly-into-value-exact-184-bar-2023-share-orange-deadline';
export const COMPOSITION_FAMILY_ID = 'timeline';

/**
 * ANIMATION_NARRATIVE
 * START: Ein Zeitstrahl aus acht Jahresblöcken (2019 bis 2026). Jeder Block hat ein Kästchen pro Monat,
 *   jedes Kästchen ist ein rotes 4-€-Stück (Bridge: dasselbe Rot wie das Stück „nie zugestimmt“ in visual-25,
 *   und „2023“ aus dem Marker „1. Januar 2023“ im Beleg visual-29). 2026 endet im Oktober.
 * MECHANISM: Bei „Von Januar“ werden 2019 bis 2022 grau, liegen auf einer Fläche, werden durchgestrichen und
 *   heißen „verjährt“. Bei „sechsundvierzig Monate“ werden ab Januar 2023 Kästchen für Kästchen grün, die Zahl
 *   zählt bis „46 Monate“. Bei „Sechsundvierzig mal“ steht „× 4 € =“ daneben.
 * CONSEQUENCE: Bei „hundertvierundachtzig“ fliegen die 46 grünen Kästchen in einen Balken, der genau 46 gleiche
 *   Stücke lang ist: „184 €“, darunter „zurückfordern“.
 * RESULT: Bei „dringend“ werden der Block 2023 und sein Stück im Balken (12 von 46, „48 €“) orange. Bei
 *   „einunddreißigsten“ erscheint „verjährt am 31.12.2026“. Bei „für immer“ legt sich eine graue Schraffur über
 *   den Block 2023: „sonst für immer weg“.
 *
 * EDITORIAL_VISUAL_NARRATIVE
 * HERO: die 46 grünen Monatskästchen und der Balken „184 €“ mit dem orangen Stück 2023
 * SUPPORT: graue verjährte Jahre, Jahreszahlen, Jahressummen, Datum der Frist
 * SURFACE: Fläche des Videos über DatenBuehne und useFlaeche (Regel V3: durchgehend weiß)
 * SHAPE_LANGUAGE: gleich große flache Kästchen, ein Kästchen = ein Monat = 4 €, ein Balken auf derselben Stückzahl
 */
export const ANIMATION_NARRATIVE = {
  START: 'Zeitstrahl Januar 2019 bis Oktober 2026: 94 rote Monatskästchen zu je 4 €',
  MECHANISM: '2019 bis 2022 werden grau und verjährt, ab Januar 2023 zählen 46 Kästchen grün und fliegen in einen Balken',
  RESULT: '184 € zurückfordern; das Stück 2023 (48 €) ist orange und verjährt am 31.12.2026',
};

// Rechenbeispiel Tom (Annahme aus visual-index.json → story): 4 € pro Monat zu viel seit Januar 2019.
// Stand Oktober 2026; zurückforderbar ab 1. Januar 2023 (Verbraucherzentrale Hamburg, visual-29).
const BETRAG = 4;
const JAHRE = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
const MONATE_IM_JAHR = JAHRE.map((jahr) => (jahr === 2026 ? 10 : 12));
const ERSTES_JAHR = 2023;
const ERSTER_BLOCK = JAHRE.indexOf(ERSTES_JAHR);
const KAESTCHEN = MONATE_IM_JAHR.reduce((s, n) => s + n, 0); // 94
const OFFEN = MONATE_IM_JAHR.slice(ERSTER_BLOCK).reduce((s, n) => s + n, 0); // 46
const SUMME = OFFEN * BETRAG; // 184 €
const DRINGEND = MONATE_IM_JAHR[ERSTER_BLOCK] * BETRAG; // 48 €
if (KAESTCHEN !== 94 || OFFEN !== 46 || SUMME !== 184 || DRINGEND !== 48) {
  throw new Error('Zeitstrahl muss 94 Monate, 46 offene Monate, 184 € und 48 € für 2023 ergeben.');
}

const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const weich = Easing.bezier(0.33, 0, 0.2, 1);
const p = (frame: number, von: number, bis: number, easing: (t: number) => number = weich) =>
  interpolate(frame, [von, bis], [0, 1], {...CLAMP, easing});
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// beats: [„Für Tom heißt das“, „Von Januar“, „sechsundvierzig Monate“, „Sechsundvierzig mal“,
//         „hundertvierundachtzig“, „dringend“, „einunddreißigsten“, „für immer“] — Frames ab Visual-Start.
// Schätzung bis zum echten Voiceover: 160 Wörter/Min. = 11,25 Frames pro Wort, 48 Wörter ≈ 540 Frames.
const PREVIEW_BEATS = [0, 45, 124, 146, 214, 326, 405, 518];

// Raster: acht Jahresblöcke à 184 px mit 18 px Abstand = 1.598 px Inhaltsbreite ab x = 160.
// Ein Block: 3 Spalten × 4 Reihen, Kästchen 54,7 px, Abstand 10 px.
const LINKS = 160;
const BLOCK = 184;
const BLOCK_ABSTAND = 18;
const INNEN = 10;
const KASTEN = (BLOCK - 2 * INNEN) / 3;
const KOPF_Y = 180;
const JAHR_Y = 290;
const RASTER_OBEN = 330;
const RASTER_HOEHE = 4 * KASTEN + 3 * INNEN;
const blockX = (j: number) => LINKS + j * (BLOCK + BLOCK_ABSTAND);

// Balken: 46 gleiche Stücke unter den Jahren 2023 bis 2026, 1 Stück = 1 Monat = 4 €.
const BALKEN_LINKS = blockX(ERSTER_BLOCK);
const BALKEN_BREITE = blockX(JAHRE.length - 1) + BLOCK - BALKEN_LINKS; // 790 px
const STUECK = BALKEN_BREITE / OFFEN;
const BALKEN_OBEN = 670;
const BALKEN_HOEHE = 170;
const STUECK_2023 = MONATE_IM_JAHR[ERSTER_BLOCK] * STUECK;
const RUNDUNG = 14;

const GRUEN_TIEF = '#35664A';
const ORANGE_TEXT = '#B5532F';
const ROT_TEXT = '#A9413B';

const UEBERBLENDEN = 8;
const LETZTE_DAUER = 12;
const MIN_HALTEN = 15;
const ZAEHL_TAKT = 0.65;
const FLUG_TAKT = 0.6;
const FLUG_DAUER = 18;

type Kasten = {jahr: number; block: number; monat: number; x: number; y: number; offenIndex: number};
const KAESTEN: Kasten[] = JAHRE.flatMap((jahr, block) => {
  const vorher = MONATE_IM_JAHR.slice(ERSTER_BLOCK, block).reduce((s, n) => s + n, 0);
  return Array.from({length: MONATE_IM_JAHR[block]}, (_, monat) => ({
    jahr,
    block,
    monat,
    x: blockX(block) + (monat % 3) * (KASTEN + INNEN),
    y: RASTER_OBEN + Math.floor(monat / 3) * (KASTEN + INNEN),
    offenIndex: block >= ERSTER_BLOCK ? vorher + monat : -1,
  }));
});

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

const SCHRAFFUR = 'repeating-linear-gradient(135deg, rgba(104,116,109,0.78) 0px, rgba(104,116,109,0.78) 9px, rgba(255,255,255,0.15) 9px, rgba(255,255,255,0.15) 20px)';

export const YouTubeVisual30Animation: React.FC<{beats?: number[]}> = ({beats}) => {
  const frame = useCurrentFrame();
  const flaeche = useFlaeche();
  const {durationInFrames} = useVideoConfig();
  const at = (step: number) => beats?.[step] ?? PREVIEW_BEATS[step];
  const sichtbarBis = durationInFrames - UEBERBLENDEN;

  // „Von Januar“: 2019 bis 2022 werden Block für Block grau, dann Fläche, Strich und „verjährt“.
  const grauAb = at(1);
  const grau = (block: number) => p(frame, grauAb + block * 5, grauAb + block * 5 + 12);
  const flaecheVerjaehrt = p(frame, grauAb, grauAb + 14);
  const strich = p(frame, grauAb + 14, grauAb + 30);
  const verjaehrtText = p(frame, grauAb + 20, grauAb + 32);

  // „sechsundvierzig Monate“: Kästchen ab Januar 2023 werden nacheinander grün, die Zahl zählt mit.
  const zaehlAb = Math.max(at(2), grauAb + 24);
  const gruen = (k: number) => p(frame, zaehlAb + k * ZAEHL_TAKT, zaehlAb + k * ZAEHL_TAKT + 8);
  const zaehlEnde = zaehlAb + (OFFEN - 1) * ZAEHL_TAKT + 8;
  const gezaehlt = KAESTEN.filter((k) => k.offenIndex >= 0 && gruen(k.offenIndex) >= 0.5).length;
  const zahlSicht = p(frame, zaehlAb, zaehlAb + 8);
  // Jahressumme erscheint, sobald das letzte Kästchen des Jahres grün ist.
  const blockSumme = (block: number) => {
    const letztes = MONATE_IM_JAHR.slice(ERSTER_BLOCK, block + 1).reduce((s, n) => s + n, 0) - 1;
    return p(frame, zaehlAb + letztes * ZAEHL_TAKT + 4, zaehlAb + letztes * ZAEHL_TAKT + 14);
  };

  // „Sechsundvierzig mal“: „× 4 € =“ ergänzt die Zahl.
  const malAb = Math.max(at(3), zaehlAb + 10);
  const mal = p(frame, malAb, malAb + 12);

  // „hundertvierundachtzig“: Die 46 grünen Kästchen fliegen als Kopien in den Balken.
  const flugAb = Math.max(at(4), zaehlEnde, malAb + 12);
  const flugEnde = flugAb + (OFFEN - 1) * FLUG_TAKT + FLUG_DAUER;
  const balken = p(frame, flugEnde - 4, flugEnde + 4);
  const summe = p(frame, flugEnde, flugEnde + 12);

  // „dringend“, „einunddreißigsten“, „für immer“ — der letzte Schritt kommt notfalls früher,
  // damit er mindestens 15 Frames fertig steht.
  const letzteAb = Math.min(Math.max(at(7), flugEnde + 36), sichtbarBis - LETZTE_DAUER - MIN_HALTEN);
  const dringendAb = Math.min(Math.max(at(5), flugEnde + 4), letzteAb - 24);
  const datumAb = Math.min(Math.max(at(6), dringendAb + 12), letzteAb - 12);
  const orange = p(frame, dringendAb, dringendAb + 12);
  const datum = p(frame, datumAb, datumAb + 12);
  const schraffur = p(frame, letzteAb, letzteAb + LETZTE_DAUER);

  const verjaehrtRechts = blockX(ERSTER_BLOCK - 1) + BLOCK;
  const block2023Links = blockX(ERSTER_BLOCK);

  return (
    <DatenBuehne>
      {/* Kopfzeile: Wer und was, rechts die Legende (1 Kästchen = 4 €) */}
      <T x={LINKS} y={KOPF_Y} groesse={44} gewicht={700} farbe={DATEN.leise}>
        Toms 4 € zu viel, Monat für Monat
      </T>
      <div style={{position: 'absolute', left: LINKS + BLOCK * 8 + BLOCK_ABSTAND * 7, top: KOPF_Y, transform: 'translate(-100%, -50%)', display: 'flex', alignItems: 'center', gap: 16, whiteSpace: 'nowrap'}}>
        <div style={{width: 44, height: 44, borderRadius: 8, backgroundColor: DATEN.rot}} />
        <span style={{fontSize: 40, fontWeight: 800, color: DATEN.text}}>= 1 Monat, {euroText(BETRAG)}</span>
      </div>

      {/* Fläche hinter den verjährten Jahren */}
      <div
        style={{
          position: 'absolute',
          left: LINKS - 16,
          top: JAHR_Y - 32,
          width: verjaehrtRechts - LINKS + 32,
          height: RASTER_OBEN + RASTER_HOEHE + 16 - (JAHR_Y - 32),
          borderRadius: 22,
          backgroundColor: flaeche.karte,
          opacity: flaecheVerjaehrt,
        }}
      />

      {/* Jahreszahlen */}
      {JAHRE.map((jahr, j) => {
        const alt = j < ERSTER_BLOCK;
        const farbe = alt
          ? interpolateColors(grau(j), [0, 1], [DATEN.text, DATEN.leise])
          : j === ERSTER_BLOCK
            ? interpolateColors(orange, [0, 1], [DATEN.text, ORANGE_TEXT])
            : DATEN.text;
        return (
          <T key={jahr} x={blockX(j) + BLOCK / 2} y={JAHR_Y} groesse={42} gewicht={900} farbe={farbe} ausrichtung="mitte">
            {jahr}
          </T>
        );
      })}

      {/* Monatskästchen */}
      {KAESTEN.map((k) => {
        const alt = k.offenIndex < 0;
        let farbe: string;
        if (alt) farbe = interpolateColors(grau(k.block), [0, 1], [DATEN.rot, DATEN.neutral]);
        else {
          farbe = interpolateColors(gruen(k.offenIndex), [0, 1], [DATEN.rot, DATEN.gruen]);
          if (k.jahr === ERSTES_JAHR) farbe = interpolateColors(orange, [0, 1], [farbe, DATEN.orange]);
        }
        return (
          <div
            key={`${k.jahr}-${k.monat}`}
            style={{position: 'absolute', left: k.x, top: k.y, width: KASTEN, height: KASTEN, borderRadius: 8, backgroundColor: farbe}}
          />
        );
      })}

      {/* Rahmen um den Block 2023 bei „dringend“ */}
      <div
        style={{
          position: 'absolute',
          left: block2023Links - 10,
          top: RASTER_OBEN - 10,
          width: BLOCK + 20,
          height: RASTER_HOEHE + 20,
          boxSizing: 'border-box',
          borderRadius: 14,
          border: `6px solid ${DATEN.orange}`,
          opacity: orange,
        }}
      />

      {/* Graue Schraffur über 2023 bei „für immer“: so sähe der Block nach Silvester aus. */}
      <div
        style={{
          position: 'absolute',
          left: block2023Links - 4,
          top: RASTER_OBEN - 4,
          width: BLOCK + 8,
          height: RASTER_HOEHE + 8,
          borderRadius: 10,
          backgroundImage: SCHRAFFUR,
          opacity: schraffur,
        }}
      />

      {/* Durchgestrichen: ein Strich über 2019 bis 2022 */}
      <div
        style={{
          position: 'absolute',
          left: LINKS - 8,
          top: RASTER_OBEN + RASTER_HOEHE / 2 - 4,
          width: (verjaehrtRechts - LINKS + 16) * strich,
          height: 8,
          borderRadius: 4,
          backgroundColor: DATEN.text,
        }}
      />

      {/* Unter den Blöcken: „verjährt“ bzw. Jahressummen */}
      <T x={(LINKS + verjaehrtRechts) / 2} y={RASTER_OBEN + RASTER_HOEHE + 60} groesse={44} gewicht={800} farbe={DATEN.leise} ausrichtung="mitte" sicht={verjaehrtText} heben={(1 - verjaehrtText) * 10}>
        verjährt
      </T>
      {JAHRE.map((jahr, j) =>
        j < ERSTER_BLOCK ? null : (
          <T
            key={`summe-${jahr}`}
            x={blockX(j) + BLOCK / 2}
            y={RASTER_OBEN + RASTER_HOEHE + 34}
            groesse={34}
            gewicht={800}
            farbe={j === ERSTER_BLOCK ? interpolateColors(orange, [0, 1], [GRUEN_TIEF, ORANGE_TEXT]) : GRUEN_TIEF}
            ausrichtung="mitte"
            sicht={blockSumme(j)}
          >
            {euroText(MONATE_IM_JAHR[j] * BETRAG)}
          </T>
        ),
      )}

      {/* Rechnung links vom Balken: „46 Monate × 4 € =“ */}
      <div
        style={{
          position: 'absolute',
          left: BALKEN_LINKS - 32,
          top: BALKEN_OBEN + BALKEN_HOEHE / 2,
          transform: 'translate(-100%, -50%)',
          display: 'flex',
          alignItems: 'baseline',
          gap: 18,
          whiteSpace: 'nowrap',
          fontVariantNumeric: 'tabular-nums',
          opacity: zahlSicht,
        }}
      >
        <span style={{fontSize: 72, fontWeight: 900, color: GRUEN_TIEF, letterSpacing: -1}}>{gezaehlt}</span>
        <span style={{fontSize: 52, fontWeight: 800, color: GRUEN_TIEF}}>Monate</span>
        <span style={{fontSize: 52, fontWeight: 800, color: DATEN.text, opacity: mal}}>× {euroText(BETRAG)} =</span>
      </div>

      {/* Balken: genau 46 Stücke. Die fliegenden Kopien legen sich hinein, dann wird er eine Fläche. */}
      <div
        style={{
          position: 'absolute',
          left: BALKEN_LINKS,
          top: BALKEN_OBEN,
          width: BALKEN_BREITE,
          height: BALKEN_HOEHE,
          borderRadius: RUNDUNG,
          overflow: 'hidden',
          backgroundColor: DATEN.gruen,
          opacity: balken,
        }}
      >
        <div style={{position: 'absolute', left: 0, top: 0, width: STUECK_2023, height: BALKEN_HOEHE, backgroundColor: DATEN.orange, opacity: orange}} />
        <div style={{position: 'absolute', left: STUECK_2023 - 1.5, top: 0, width: 3, height: BALKEN_HOEHE, backgroundColor: '#FFFFFF', opacity: orange}} />
      </div>
      {KAESTEN.filter((k) => k.offenIndex >= 0).map((k) => {
        const ab = flugAb + k.offenIndex * FLUG_TAKT;
        const flug = p(frame, ab, ab + FLUG_DAUER, Easing.bezier(0.45, 0, 0.2, 1));
        if (flug <= 0 || balken >= 1) return null;
        // Als Kästchen fliegen, erst am Ziel in das eigene Stück des Balkens strecken.
        const strecken = p(flug, 0.6, 1);
        const breite = mix(KASTEN, STUECK + 0.6, strecken);
        const hoehe = mix(KASTEN, BALKEN_HOEHE, strecken);
        const mitteX = mix(k.x + KASTEN / 2, BALKEN_LINKS + (k.offenIndex + 0.5) * STUECK, flug);
        const mitteY = mix(k.y + KASTEN / 2, BALKEN_OBEN + BALKEN_HOEHE / 2, flug);
        return (
          <div
            key={`flug-${k.jahr}-${k.monat}`}
            style={{
              position: 'absolute',
              left: mitteX - breite / 2,
              top: mitteY - hoehe / 2,
              width: breite,
              height: hoehe,
              borderRadius: mix(8, 0, strecken),
              backgroundColor: DATEN.gruen,
            }}
          />
        );
      })}

      {/* Summe im Balken (rechts vom Stück 2023), darunter „zurückfordern“ */}
      <div
        style={{
          position: 'absolute',
          left: BALKEN_LINKS + STUECK_2023 + (BALKEN_BREITE - STUECK_2023) / 2,
          top: BALKEN_OBEN + BALKEN_HOEHE / 2,
          transform: `translate(-50%, -50%) translateY(${((1 - summe) * 12).toFixed(1)}px)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 4,
          color: '#FFFFFF',
          whiteSpace: 'nowrap',
          opacity: summe,
        }}
      >
        <span style={{fontSize: 100, fontWeight: 900, lineHeight: 1, letterSpacing: -1.5}}>{euroText(SUMME)}</span>
        <span style={{fontSize: 40, fontWeight: 800, lineHeight: 1.1}}>zurückfordern</span>
      </div>
      <T x={BALKEN_LINKS + STUECK_2023 / 2} y={BALKEN_OBEN + BALKEN_HOEHE / 2} groesse={48} gewicht={900} farbe="#FFFFFF" ausrichtung="mitte" sicht={orange}>
        {euroText(DRINGEND)}
      </T>

      {/* Frist für das Stück 2023 */}
      <div
        style={{
          position: 'absolute',
          left: BALKEN_LINKS,
          top: BALKEN_OBEN + BALKEN_HOEHE + 22,
          width: 4,
          height: 50 * datum,
          borderRadius: 2,
          backgroundColor: DATEN.orange,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: BALKEN_LINKS + 20,
          top: BALKEN_OBEN + BALKEN_HOEHE + 50,
          transform: `translateY(-50%) translateY(${((1 - datum) * 12).toFixed(1)}px)`,
          display: 'flex',
          alignItems: 'baseline',
          gap: 14,
          whiteSpace: 'nowrap',
          color: ORANGE_TEXT,
          opacity: datum,
        }}
      >
        <span style={{fontSize: 40, fontWeight: 800}}>verjährt am</span>
        <span style={{fontSize: 56, fontWeight: 900, letterSpacing: -0.5}}>31.12.2026</span>
      </div>
      <T x={BALKEN_LINKS + 20} y={BALKEN_OBEN + BALKEN_HOEHE + 112} groesse={40} gewicht={800} farbe={ROT_TEXT} sicht={schraffur} heben={(1 - schraffur) * 10}>
        sonst für immer weg
      </T>

      <T x={LINKS} y={BALKEN_OBEN + BALKEN_HOEHE + 112} groesse={34} gewicht={600} farbe={DATEN.leise}>
        Beispiel, vereinfacht
      </T>
    </DatenBuehne>
  );
};
