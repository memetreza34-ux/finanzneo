import React from 'react';
import {Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {DATEN, DatenBuehne, useFlaeche} from '../../../../../../src/design-system/daten';

export const MECHANIC_ID = 'account-switch-cards-travel-old-to-new-lock-old';
export const VISUAL_TECHNIQUE_ID = 'two-account-panels-labelled-cards-arc-across-snap-in-old-panel-locks-contacts-tick';
export const COMPOSITION_FAMILY_ID = 'account-transfer-panels';

/**
 * ANIMATION_NARRATIVE
 * START: Zwei Konto-Tafeln nebeneinander, jede mit Bank-Icon: links „Altes Konto“ mit drei Karten
 *   (Daueraufträge, Lastschriften, Geldeingänge 13 Monate) und dem grünen „Restguthaben“, rechts
 *   „Neues Konto“ mit vier leeren, gestrichelten Plätzen. Dazwischen ein Pfeil „Kontowechselhilfe“.
 * MECHANISM: Bei „Daueraufträge“, „Lastschriften“ und „dreizehn Monaten“ hebt sich je eine Karte, fliegt
 *   im Bogen über den Pfeil und rastet im neuen Konto ein (grüner Rand + Haken); links bleibt ein leerer Platz.
 *   Bei „Restguthaben“ wandert das grüne Geld genauso hinüber.
 * CONSEQUENCE: Bei „geschlossen“ wird das alte Konto blass und bekommt ein Schloss.
 * RESULT: Bei „nicht jedem einzeln“ verbinden sich die Karten mit Vermieter, Versicherung und Arbeitgeber,
 *   jeder bekommt einen Haken („läuft ohne Tom“). Bei „Angst“ erscheint unten „jedem einzeln Bescheid sagen“ und
 *   wird rot durchgestrichen; bei „Gesetz“ ersetzt es „geregelt im Zahlungskontengesetz“ mit gelbem Marker.
 *
 * EDITORIAL_VISUAL_NARRATIVE
 * HERO: die wandernden Karten und das neue Konto, das sich füllt
 * SUPPORT: leere Plätze links, Schloss am alten Konto, Kontakte mit Haken, Gesetzeszeile
 * SURFACE: Fläche des Videos über DatenBuehne und useFlaeche (Regel V3: durchgehend weiß), Tafeln in .karte
 * SHAPE_LANGUAGE: zwei große flache Tafeln, Karten mit 3D-Icons aus dem Folien-Katalog, keine Kamera
 */
export const ANIMATION_NARRATIVE = {
  START: 'Altes Konto links mit drei Karten und Restguthaben, neues Konto rechts mit leeren Plätzen',
  MECHANISM: 'Jede Karte fliegt beim gesprochenen Wort im Bogen hinüber und rastet im neuen Konto ein',
  RESULT: 'Altes Konto blass mit Schloss, neues Konto voll, Vermieter, Versicherung und Arbeitgeber mit Haken',
};

// beats: [„Daueraufträge“, „Lastschriften“, „dreizehn Monaten“, „Restguthaben“, „geschlossen“,
//         „nicht jedem einzeln“, „Angst“, „Gesetz“] — Frames ab Visual-Start.
// Schätzung bis zum echten Voiceover: 160 Wörter/Min. = 11,25 Frames pro Wort + 8 Frames je Satzende,
// 55 Wörter = rund 675 Frames.
const PREVIEW_BEATS = [11, 42, 151, 272, 339, 392, 546, 644];

const CLAMP = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const weich = Easing.bezier(0.33, 0, 0.2, 1);
const p = (frame: number, von: number, bis: number, easing: (t: number) => number = weich) =>
  interpolate(frame, [von, bis], [0, 1], {...CLAMP, easing});
/** Bogen ohne Dauerwackeln: 0 am Start und Ziel, 1 in der Mitte. */
const bogen = (t: number) => 4 * t * (1 - t);

// Raster: zwei Tafeln je 560 px, dazwischen 240 px Pfeil, rechts die Kontakte.
const TAFEL_B = 560;
const ALT_X = 160;
const NEU_X = 960;
const TAFEL_OBEN = 170;
const TAFEL_UNTEN = 882;
const PLATZ_OBEN = 300;
const PLATZ_H = 120;
const PLATZ_ABSTAND = 142;
const KARTE_EINZUG = 30;
const KARTE_B = TAFEL_B - 2 * KARTE_EINZUG;
const RUNDUNG = 18;
const KONTAKT_X = 1650;
const platzY = (i: number) => PLATZ_OBEN + i * PLATZ_ABSTAND;

const GRUEN_TIEF = '#35664A';
const MARKER = 'rgba(255, 210, 70, 0.72)';
const FLUG = 30;
const UEBERBLENDEN = 8;
const ERGEBNIS_DAUER = 12;
const MIN_HALTEN = 15;

type Posten = {titel: string; zusatz: string; icon: string; geld?: boolean};
// Was die alte Bank laut § 22 ZKG übermittelt (Skript + recherche-quellen.md). Restguthaben ohne Betrag:
// Für Toms Guthaben gibt es keine Zahl, deshalb zeigt die Karte keine.
const POSTEN: Posten[] = [
  {titel: 'Daueraufträge', zusatz: 'z. B. Miete', icon: 'kalender'},
  {titel: 'Lastschriften', zusatz: 'z. B. Versicherung', icon: 'quittung'},
  {titel: 'Geldeingänge', zusatz: 'letzte 13 Monate', icon: 'notiz'},
  {titel: 'Restguthaben', zusatz: 'auf Wunsch', icon: 'euroschein', geld: true},
];
// Wer ohne Toms Zutun mitkommt — jeweils in der Zeile der passenden Karte.
const KONTAKTE = [
  {name: 'Vermieter', icon: 'haus'},
  {name: 'Versicherung', icon: 'schild'},
  {name: 'Arbeitgeber', icon: 'buero'},
];

const Icon3D: React.FC<{name: string; groesse: number; style?: React.CSSProperties}> = ({name, groesse, style}) => (
  <Img src={staticFile(`icons/fluent-3d/${name}.png`)} style={{width: groesse, height: groesse, flex: 'none', ...style}} />
);

const Haken: React.FC<{groesse: number; sicht: number}> = ({groesse, sicht}) => (
  <svg
    width={groesse}
    height={groesse}
    viewBox="0 0 40 40"
    style={{display: 'block', flex: 'none', opacity: sicht, transform: `scale(${(0.5 + 0.5 * sicht).toFixed(3)})`}}
  >
    <circle cx={20} cy={20} r={20} fill={DATEN.gruen} />
    <path d="M11,20.5 L17.5,27 L29,14" fill="none" stroke="#FFFFFF" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Tafel: React.FC<{x: number; titel: string; sicht: number; rand: string}> = ({x, titel, sicht, rand}) => {
  const flaeche = useFlaeche();
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: TAFEL_OBEN,
        width: TAFEL_B,
        height: TAFEL_UNTEN - TAFEL_OBEN,
        boxSizing: 'border-box',
        borderRadius: 28,
        backgroundColor: flaeche.karte,
        border: `4px solid ${rand}`,
        opacity: sicht,
      }}
    >
      <div style={{position: 'absolute', left: 30, top: 22, display: 'flex', alignItems: 'center', gap: 20}}>
        <Icon3D name="bank" groesse={84} />
        <div style={{fontSize: 52, fontWeight: 900, lineHeight: 1.1, color: DATEN.text, whiteSpace: 'nowrap'}}>{titel}</div>
      </div>
      {POSTEN.map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: KARTE_EINZUG,
            top: platzY(i) - TAFEL_OBEN,
            width: KARTE_B,
            height: PLATZ_H,
            boxSizing: 'border-box',
            borderRadius: RUNDUNG,
            border: `3px dashed ${DATEN.neutral}`,
          }}
        />
      ))}
    </div>
  );
};

export const YouTubeVisual48Animation: React.FC<{beats?: number[]}> = ({beats}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const flaeche = useFlaeche();
  const at = (step: number) => beats?.[step] ?? PREVIEW_BEATS[step];

  // Jede Karte startet bei ihrem Wort, frühestens 10 Frames nach der vorigen (keine Kollision im Pfeil).
  const flugAb: number[] = [];
  for (let i = 0; i < POSTEN.length; i++) flugAb.push(Math.max(at(i), i === 0 ? 0 : flugAb[i - 1] + 10));
  const ankunft = flugAb.map((ab) => ab + FLUG);

  const schliessAb = Math.max(at(4), ankunft[3]);
  const schliessen = p(frame, schliessAb, schliessAb + 14);
  const schloss = spring({frame: frame - schliessAb - 4, fps, config: {damping: 13, stiffness: 150}});

  const sichtbarBis = durationInFrames - UEBERBLENDEN;
  const kontakteAb = Math.max(at(5), schliessAb + 10);
  // „Angst“: Was man fürchtet — jedem einzeln Bescheid sagen — wird durchgestrichen.
  const gesetzAb = Math.min(Math.max(at(7), kontakteAb + 80), sichtbarBis - ERGEBNIS_DAUER - MIN_HALTEN);
  const angstAb = Math.min(Math.max(at(6), kontakteAb + 40), gesetzAb - 30);
  const angst = p(frame, angstAb, angstAb + 12);
  const strich = p(frame, angstAb + 10, angstAb + 22);
  const gesetz = p(frame, gesetzAb, gesetzAb + ERGEBNIS_DAUER);

  const altSicht = 1 - 0.6 * schliessen;
  const neuRandGruen = p(frame, ankunft[3], ankunft[3] + 10);
  const pfeilAktiv = p(frame, flugAb[0] - 6, flugAb[0] + 4) * (1 - p(frame, ankunft[3], ankunft[3] + 12));

  return (
    <DatenBuehne>
      {/* Brücke zum Gesetzestext davor: derselbe Begriff steht über dem Weg zwischen den Konten. */}
      <div
        style={{
          position: 'absolute',
          left: (ALT_X + TAFEL_B + NEU_X) / 2,
          top: 112,
          transform: 'translate(-50%, -50%)',
          fontSize: 48,
          fontWeight: 800,
          lineHeight: 1.1,
          color: DATEN.text,
          whiteSpace: 'nowrap',
        }}
      >
        Kontowechselhilfe
      </div>

      <Tafel x={ALT_X} titel="Altes Konto" sicht={altSicht} rand={DATEN.linie} />
      <Tafel x={NEU_X} titel="Neues Konto" sicht={1} rand={neuRandGruen > 0 ? DATEN.gruen : DATEN.linie} />

      {/* Pfeil im Zwischenraum: zeigt die Richtung, wird beim Wandern kräftiger. */}
      <svg
        width={200}
        height={120}
        viewBox="0 0 200 120"
        style={{position: 'absolute', left: (ALT_X + TAFEL_B + NEU_X) / 2 - 100, top: (TAFEL_OBEN + TAFEL_UNTEN) / 2 - 60, opacity: (0.55 + 0.45 * pfeilAktiv) * (1 - 0.5 * schliessen)}}
      >
        <path d="M14,42 L120,42 L120,12 L188,60 L120,108 L120,78 L14,78 Z" fill={pfeilAktiv > 0.5 ? DATEN.gruen : DATEN.neutral} strokeLinejoin="round" />
      </svg>

      {/* Schloss am alten Konto */}
      {schliessen > 0 ? (
        <div
          style={{
            position: 'absolute',
            left: ALT_X + TAFEL_B / 2,
            top: (PLATZ_OBEN + TAFEL_UNTEN) / 2 - 20,
            transform: `translate(-50%, -50%) scale(${(0.6 + 0.4 * schloss).toFixed(3)})`,
            opacity: schliessen,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <Icon3D name="schloss" groesse={180} />
          <div style={{fontSize: 56, fontWeight: 900, lineHeight: 1.1, color: DATEN.text, whiteSpace: 'nowrap'}}>geschlossen</div>
        </div>
      ) : null}

      {/* Die vier Posten: gleiche Objekte, die vom alten ins neue Konto wandern. */}
      {POSTEN.map((posten, i) => {
        const t = p(frame, flugAb[i], ankunft[i], Easing.bezier(0.45, 0, 0.25, 1));
        const eingerastet = p(frame, ankunft[i], ankunft[i] + 8);
        const hub = bogen(t);
        const x = ALT_X + KARTE_EINZUG + (NEU_X - ALT_X) * t;
        const y = platzY(i) - 90 * hub;
        const geld = posten.geld === true;
        const randFarbe = geld ? DATEN.gruen : eingerastet > 0 ? DATEN.gruen : DATEN.linie;
        return (
          <div
            key={posten.titel}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: KARTE_B,
              height: PLATZ_H,
              boxSizing: 'border-box',
              borderRadius: RUNDUNG,
              backgroundColor: geld ? DATEN.gruen : flaeche.grund,
              border: `4px solid ${randFarbe}`,
              boxShadow: hub > 0.02 ? `0 ${(18 * hub).toFixed(1)}px ${(34 * hub).toFixed(1)}px rgba(32, 42, 37, ${(0.16 * hub).toFixed(3)})` : 'none',
              transform: `scale(${(1 + 0.05 * hub).toFixed(3)})`,
              opacity: t === 0 ? altSicht : 1,
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              padding: '0 22px',
              whiteSpace: 'nowrap',
            }}
          >
            <Icon3D name={posten.icon} groesse={72} />
            <div style={{display: 'flex', flexDirection: 'column', gap: 2, flex: 1}}>
              <div style={{fontSize: 42, fontWeight: 900, lineHeight: 1.05, color: geld ? '#FFFFFF' : DATEN.text}}>{posten.titel}</div>
              <div style={{fontSize: 32, fontWeight: 700, lineHeight: 1.1, color: geld ? '#FFFFFF' : DATEN.leise}}>{posten.zusatz}</div>
            </div>
            {/* Haken fest am rechten Kartenrand, unabhängig von der Textlänge */}
            <div style={{position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)'}}>
              {geld ? (
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 23,
                    backgroundColor: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: eingerastet,
                    transform: `scale(${(0.5 + 0.5 * eingerastet).toFixed(3)})`,
                  }}
                >
                  <svg width={34} height={34} viewBox="0 0 40 40">
                    <path d="M9,20.5 L17,28 L31,13" fill="none" stroke={GRUEN_TIEF} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              ) : (
                <Haken groesse={46} sicht={eingerastet} />
              )}
            </div>
          </div>
        );
      })}

      {/* „läuft ohne Tom“ über den Kontakten */}
      <div
        style={{
          position: 'absolute',
          left: KONTAKT_X,
          top: 228,
          transform: `translate(-50%, -50%) translateY(${((1 - p(frame, kontakteAb, kontakteAb + 12)) * 14).toFixed(1)}px)`,
          opacity: p(frame, kontakteAb, kontakteAb + 12),
          textAlign: 'center',
          lineHeight: 1.1,
          whiteSpace: 'nowrap',
        }}
      >
        <div style={{fontSize: 40, fontWeight: 700, color: DATEN.leise}}>läuft</div>
        <div style={{fontSize: 44, fontWeight: 900, color: GRUEN_TIEF}}>ohne Tom</div>
      </div>

      {/* Kontakte: jeder in der Zeile seiner Karte, Verbindung zeichnet sich, dann der Haken. */}
      {KONTAKTE.map((kontakt, i) => {
        const ab = kontakteAb + i * 12;
        const linie = p(frame, ab, ab + 12);
        const sicht = p(frame, ab + 4, ab + 16);
        const haken = p(frame, ab + 16, ab + 26, Easing.out(Easing.back(2)));
        const mitteY = platzY(i) + PLATZ_H / 2;
        const linieVon = NEU_X + KARTE_EINZUG + KARTE_B + 6;
        const linieBis = KONTAKT_X - 50;
        return (
          <React.Fragment key={kontakt.name}>
            <div
              style={{
                position: 'absolute',
                left: linieVon,
                top: mitteY - 3,
                width: (linieBis - linieVon) * linie,
                height: 0,
                borderTop: `6px dotted ${DATEN.gruen}`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: KONTAKT_X,
                top: mitteY,
                transform: `translate(-50%, -50%) scale(${(0.85 + 0.15 * sicht).toFixed(3)})`,
                opacity: sicht,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <div style={{position: 'relative'}}>
                <Icon3D name={kontakt.icon} groesse={76} />
                <div style={{position: 'absolute', right: -22, top: -10}}>
                  <Haken groesse={36} sicht={haken} />
                </div>
              </div>
              <div style={{fontSize: 34, fontWeight: 800, lineHeight: 1.1, color: DATEN.text, whiteSpace: 'nowrap'}}>{kontakt.name}</div>
            </div>
          </React.Fragment>
        );
      })}

      {/* Bei „Angst“: die gefürchtete Arbeit, durchgestrichen; bei „Gesetz“ wird sie von der Gesetzeszeile ersetzt. */}
      <div
        style={{
          position: 'absolute',
          left: 960,
          top: 952,
          transform: `translate(-50%, -50%) translateY(${((1 - angst) * 14 - gesetz * 14).toFixed(1)}px)`,
          opacity: angst * (1 - gesetz),
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          whiteSpace: 'nowrap',
        }}
      >
        <Icon3D name="brief" groesse={60} />
        <span style={{position: 'relative', display: 'inline-block', fontSize: 44, fontWeight: 800, lineHeight: 1.1, color: DATEN.leise}}>
          jedem einzeln Bescheid sagen
          <span
            style={{
              position: 'absolute',
              left: '-0.1em',
              top: '52%',
              height: 6,
              width: `calc((100% + 0.2em) * ${strich.toFixed(3)})`,
              borderRadius: 3,
              backgroundColor: DATEN.rot,
            }}
          />
        </span>
      </div>

      {/* Bei „Gesetz“: Wer das regelt — derselbe Begriff wie auf der Folie davor, mit gelbem Marker. */}
      <div
        style={{
          position: 'absolute',
          left: 960,
          top: 952,
          transform: `translate(-50%, -50%) translateY(${((1 - gesetz) * 14).toFixed(1)}px)`,
          opacity: gesetz,
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          whiteSpace: 'nowrap',
        }}
      >
        <Icon3D name="behoerde" groesse={60} />
        <span style={{fontSize: 44, fontWeight: 700, lineHeight: 1.1, color: DATEN.text}}>geregelt im</span>
        <span style={{position: 'relative', display: 'inline-block', fontSize: 44, fontWeight: 900, lineHeight: 1.1, color: DATEN.text}}>
          <span
            style={{
              position: 'absolute',
              left: '-0.1em',
              top: '0.12em',
              bottom: '0.02em',
              width: `calc((100% + 0.2em) * ${p(frame, gesetzAb + 4, gesetzAb + 16).toFixed(3)})`,
              borderRadius: '0.08em',
              backgroundColor: MARKER,
              transform: 'rotate(-1deg)',
            }}
          />
          <span style={{position: 'relative'}}>Zahlungskontengesetz</span>
        </span>
      </div>
    </DatenBuehne>
  );
};
