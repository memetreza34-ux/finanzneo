import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
  A, Balken, Beleg, Buehne, Chip, FolgenKarte, HeroZahl, ICON_NAMEN, IconSvg, Kachel, LinienChart, Person, Pfeil, Schaubild, Schritte, Tacho, Titel, Vergleich, Zeitstrahl,
} from './Arsenal';
import beleg from '../../../public/arsenal/belege/nvidia-ruecktritt.json';

// Katalog aller Arsenal-Bausteine (je 3 s), Werte sind MUSTER, keine Aussagen.
const P = 3;
export const ARSENAL_PANELS = 12;
export const ARSENAL_KATALOG_FRAMES = ARSENAL_PANELS * P * 30;

const Etikett: React.FC<{n: number; text: string}> = ({n, text}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 1390, textAlign: 'center', fontFamily: A.titel, fontSize: 54, color: A.grau}}>
    {String(n).padStart(2, '0')} · {text} <span style={{color: A.gruen}}>(MUSTER)</span>
  </div>
);
const DATEN = [100, 104, 103, 109, 112, 108, 115, 121, 118, 126, 131, 127, 136, 142, 139, 148];

export const ArsenalKatalog: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const i = Math.min(ARSENAL_PANELS - 1, Math.floor(t / P));
  const lt = t - i * P; // lokale Zeit im Panel
  const panels: [string, React.ReactNode][] = [
    ['TITEL + WERT-SCHILDER', <>
      <Titel t={lt} ab={0} text="[NVIDIA] UNTER DRUCK" />
      {['−6,4 %', '−3,8 %', '+2,2 %', '−0,9 %'].map((v, k) => (
        <Kachel key={v} t={lt} ab={0.3 + k * 0.2} x={300 + (k % 2) * 480} y={560 + Math.floor(k / 2) * 380} marke={{text: ['NVIDIA', 'AMD', 'APPLE', 'TSMC'][k], farbe: ['#76B900', '#111', '#555', '#C4161C'][k]}}
          wert={v} wertTon={v.startsWith('+') ? 'gruen' : 'rot'} />
      ))}
    </>],
    ['HERO-ZAHL', <HeroZahl t={lt} ab={0} bis_wert={-1650} vor="" nach=" MRD $" zeile="BÖRSENWERT VERLOREN" ton="gold" size={150} zaehlDauer={1.4} />],
    ['LINIEN-CHART + EREIGNIS', <LinienChart t={lt} ab={0} daten={DATEN} fortschritt={Math.min(1, lt / 2)} min={90} max={150} achse={[{wert: 100, text: '100'}, {wert: 140, text: '140'}]}
      marken={[{i: 9, ab: 1.4, ton: 'rot', text: 'EREIGNIS'}]} endSchild={{klein: 'Kurs', wert: '148 $'}} />],
    ['BALKEN-VERGLEICH', <Balken t={lt} ab={0} max={150} werte={[{label: 'DEPOT A', wert: 122, text: '122.000 €', ton: 'blau'}, {label: 'DEPOT B', wert: 143, text: '143.000 €', ton: 'gruen', ab: 0.6}, {label: 'DEPOT C', wert: 125, text: '125.000 €', ton: 'grau', ab: 1.2}]} />],
    ['TACHO', <Tacho t={lt} ab={0} wert={27} titel="STIMMUNG" />],
    ['ZEITSTRAHL', <Zeitstrahl t={lt} ab={0} stationen={[{pos: 0, oben: '1993', unten: 'GRÜNDUNG', ab: 0.2}, {pos: 0.55, oben: '2018', unten: 'DAX', ab: 0.9}, {pos: 1, oben: '2026', unten: 'HEUTE', ab: 1.6, ton: 'rot'}]} />],
    ['SCHAUBILD / MINDMAP', <Schaubild t={lt} ab={0}
      knoten={[{id: 'a', x: 540, y: 520, text: 'ZENTRALBANK', icon: 'staat', ab: 0}, {id: 'b', x: 260, y: 900, text: 'KREDIT', icon: 'haus', ab: 0.6, ton: 'rot'}, {id: 'c', x: 820, y: 900, text: 'SPAREN', icon: 'muenzen', ab: 1.0, ton: 'gruen'}]}
      kanten={[{von: 'a', nach: 'b', ab: 0.5, text: 'TEURER', ton: 'rot', bogen: 40}, {von: 'a', nach: 'c', ab: 0.9, text: 'MEHR ZINS', ton: 'gruen', bogen: -40}]} fokus={{ab: 2.2, ids: ['a', 'c']}} />],
    ['BELEG (ECHTER SCREENSHOT)', <Beleg t={lt} ab={0} bild={beleg.bild} y={640} breite={940} seitenverh={beleg.seitenverh} marker={beleg.marker.map((m) => ({...m, ab: 0.6}))} quelle={`${beleg.quelle} · abgerufen ${beleg.abgerufenAm}`} />],
    ['PERSONEN + PFEIL', <>
      <Person t={lt} ab={0} x={290} y={760} name="Max Muster" rolle="EX-CEO" grau={lt > 1.4} />
      <Pfeil t={lt} ab={0.8} d="M 420 760 L 650 760" ton="gruen" leuchten />
      <Person t={lt} ab={1.2} x={790} y={760} name="Erika Muster" rolle="INTERIM-CEO" ton="gruen" />
    </>],
    ['VERGLEICH', <Vergleich t={lt} ab={0} links={{titel: 'NORMALES DEPOT', zeilen: [{text: 'jederzeit ran', gut: true, ab: 0.3}, {text: 'keine Zulage', gut: false, ab: 0.6}]}}
      rechts={{titel: 'AV-DEPOT', zeilen: [{text: 'Staat zahlt dazu', gut: true, ab: 0.9}, {text: 'erst ab 65', gut: false, ab: 1.2}]}} />],
    ['SCHRITTE + KACHEL-FLUSS', <>
      <Kachel t={lt} ab={0} x={250} y={470} icon="muenzen" wert="1.800 €" breite={190} />
      <Pfeil t={lt} ab={0.3} d="M 360 470 L 470 470" />
      <Kachel t={lt} ab={0.5} x={580} y={470} icon="korb" wert="ETF" breite={190} />
      <Pfeil t={lt} ab={0.8} d="M 690 470 L 800 470" />
      <Kachel t={lt} ab={1.0} x={900} y={470} icon="lupe" wert="2,70 €" wertTon="gruen" breite={190} />
      <Schritte t={lt} ab={1.2} y={800} schritte={[{text: 'Aufstellung raussuchen', ab: 1.3}, {text: 'Schriftlich fordern', ab: 1.7}, {text: 'Musterbrief nutzen', ab: 2.1, zusatz: 'kostenlos'}]} />
    </>],
    ['ICONS + FOLGEN-KARTE', <>
      {ICON_NAMEN.map((n, k) => (
        <div key={n} style={{position: 'absolute', left: 90 + (k % 7) * 132, top: 300 + Math.floor(k / 7) * 140, opacity: lt > k * 0.04 ? 1 : 0}}><IconSvg name={n} size={100} /></div>
      ))}
      <FolgenKarte t={lt} ab={1.0} y={900} />
      <Chip t={lt} ab={1.6} x={540} y={1110} text="+ 21 ICONS, EIGENE ZEICHNUNG" ton="weiss" size={34} />
    </>],
  ];
  return (
    <Buehne rubrik="ARSENAL" datum="14.11.2026" quelle="FinanzNeo-Arsenal · alle Werte in diesem Katalog sind Muster">
      {panels[i][1]}
      <Etikett n={i + 1} text={panels[i][0]} />
    </Buehne>
  );
};
