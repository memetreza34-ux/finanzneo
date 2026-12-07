import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../brand/fonts';
import * as M from './motive';
import {FARBE} from './kern';

// Motiv-Katalog als Standbild für Agenten und Menschen: docs/shorts/motive.png
const T = 1.2;
const liste: [string, string, number, React.ReactNode][] = [
  ['Bank', 'auf licht druck t · 720×600', 0.36, <M.Bank key="a" auf={1} licht={1} t={T} />],
  ['Zentralbank', 'auf licht druck · 600×640', 0.36, <M.Zentralbank key="a" auf={1} licht={1} />],
  ['BoerseHinten + BoerseVorn', 'offen · 560×400', 0.45, <g key="a"><M.BoerseHinten offen={1} /><M.BoerseVorn offen={1} /></g>],
  ['Motte', 'schlag s · 180×130', 1.1, <g key="a" transform="translate(0 -70)"><M.Motte schlag={0.9} /></g>],
  ['Buendel', 'i · 340×52', 0.75, <M.Buendel key="a" i={3} />],
  ['Muenze', 'r dreh · Mitte', 1.6, <g key="a" transform="translate(0 -40)"><M.Muenze /></g>],
  ['Mond', 'Mitte', 1, <g key="a" transform="translate(0 -80)"><M.Mond /></g>],
  ['Sonne', 't · Mitte', 0.8, <g key="a" transform="translate(0 -130)"><M.Sonne t={T} /></g>],
  ['Haus', 'art 0–3 auf licht · 216×340', 0.7, <M.Haus key="a" art={1} auf={1} licht={1} />],
  ['Filiale', '320×270', 0.75, <M.Filiale key="a" />],
  ['Karte', '300×190', 0.8, <M.Karte key="a" />],
  ['Server', 't · 200×330', 0.7, <M.Server key="a" t={T} />],
  ['Schwein', 'huepf zwinkern · 440×350', 0.6, <M.Schwein key="a" />],
  ['Schild', 'haken · 300×380', 0.6, <M.Schild key="a" haken={1} />],
  ['Waage', 'kipp links rechts · 730×530', 0.4, <M.Waage key="a" kipp={0.4} />],
  ['Schlaefer', 't · 500×280', 0.55, <M.Schlaefer key="a" t={T} />],
  ['Laeufer', 't · 320×240', 0.85, <M.Laeufer key="a" t={T} />],
  ['Schluessel', 'Mitte', 1, <g key="a" transform="translate(-50 -60)"><M.Schluessel /></g>],
  ['Zapfsaeule', 't boese hut zu schwitzt blick · 300×480', 0.48, <g key="a"><g transform="translate(-170 0)"><M.Zapfsaeule t={T} /></g><g transform="translate(200 0)"><M.Zapfsaeule t={T} boese={1} /></g></g>],
  ['Wecker', 't std klingel farbe · 320×370', 0.6, <M.Wecker key="a" t={T} std={11.9} />],
  ['Auto', 't fahrt licht schreck · 480×220', 0.62, <M.Auto key="a" t={T} />],
  ['Preismast', 'blatt wank · 300×640', 0.36, <M.Preismast key="a" blatt={3.2} />],
  ['Schaltkasten', 'schloss fall rauf runter ruettel · 520×560', 0.4, <M.Schaltkasten key="a" schloss={0} rauf={0} runter={0} />],
  ['Lukas', 'puck hammer glocke t · 880×690', 0.31, <M.Lukas key="a" puck={1} hammer={1} glocke={1} t={T} />],
  ['Kanister', 'voll t rot · 440×560', 0.4, <M.Kanister key="a" voll={0.7} t={T} rot={0} />],
  ['Eisblock', 'rest 1–0,2 t · 420×480', 0.45, <M.Eisblock key="a" rest={0.9} t={T} />],
  ['Bescheid', 'stempel weg · 410×560', 0.4, <M.Bescheid key="a" stempel={1} weg={1} />],
  ['Dach', 'licht · 904×620', 0.33, <M.Dach key="a" licht={1} />],
  ['Pulli', 't laune winke loch blick geist farbe · 420×400', 0.6, <M.Pulli key="a" t={T} laune={0.6} />],
  ['Paket', 't offen laune pfeil · 320×300', 0.7, <M.Paket key="a" t={T} />],
  ['Laden', 't tuer schild rot licht · 660×600', 0.36, <M.Laden key="a" t={T} />],
  ['Kasse', 't bon schrift schub laune · 420×500', 0.42, <M.Kasse key="a" t={T} bon={0.6} />],
  ['Handschlag', 't druck schuettel · 760×330 (y −200)', 0.3, <M.Handschlag key="a" t={T} druck={1} />],
  ['Schrank', 't tuer pullis geld innen · 560×680', 0.36, <M.Schrank key="a" t={T} tuer={1} />],
  ['Kalender', 'tag blatt monat rot · 320×400', 0.6, <M.Kalender key="a" tag={14} />],
  ['Gutschein', 't · 420×220', 0.6, <M.Gutschein key="a" t={T} />],
  ['Handy', 't tipp · 300×540', 0.45, <M.Handy key="a" t={T} tipp={1} />],
  ['Brief', 't betrag laune blick duese lauf zu · 260×230', 0.75, <M.Brief key="a" t={T} duese={1} />],
  ['Bus', 't briefe rad schlaf anzeige laune rot · 880×520', 0.42, <M.Bus key="a" t={T} briefe={6} />],
  ['Stoppuhr', 'sek farbe · 340×420', 0.6, <M.Stoppuhr key="a" sek={7} />],
  ['Angel', 't haken schwing text · Haken von oben', 0.6, <M.Angel key="a" t={T} haken={-200} />],
  ['Puzzle', 'zu passt name iban · 640×330', 0.55, <M.Puzzle key="a" zu={1} passt />],
  ['WarnHandy', 't tipp wackel auf · 340×600', 0.45, <M.WarnHandy key="a" t={T} />],
  ['Woche', 'zeig schlaf aktiv · 920×120', 0.5, <M.Woche key="a" zeig={1} schlaf={1} />],
  ['Etikett', 't alt neu strich blase rabatt uvp klein … · 520×470', 0.5, <M.Etikett key="a" t={T} neu="29 €" alt="59 €" strich={1} rabattK={1} />],
  ['Pumpe', 'druck schlauch · 220×520', 0.55, <M.Pumpe key="a" druck={0.3} />],
  ['Elefant', 't laune ruessel denk denkK geh · 640×480', 0.4, <M.Elefant key="a" t={T} denk="29 €" denkK={1} />],
  ['Gericht', 'schlag t · 640×560 (+ Hammer links)', 0.36, <M.Gericht key="a" t={T} schlag={0.5} />],
  ['Lupe', 'glanz · 300×480', 0.55, <M.Lupe key="a" />],
  ['Mauszeiger', 'klick · 190×290', 0.8, <M.Mauszeiger key="a" klick={0.4} />],
  ['Plastikflasche', 't laune blick schloss wackel · 150×400', 0.7, <M.Plastikflasche key="a" t={T} schloss={1} />],
  ['Bierflasche', 't laune blick schein · 140×440', 0.65, <M.Bierflasche key="a" t={T} schein={1} />],
  ['Pfandautomat', 't anzeige farbe schluck bon bonText netz · 440×660', 0.42, <M.Pfandautomat key="a" t={T} anzeige="0,25 €" bon={0.8} bonText="0,25 €" netz={1} />],
  ['Bierkasten', 'flaschen · 380×300', 0.65, <M.Bierkasten key="a" />],
  ['Muelltonne', 'voll deckel · 280×400', 0.6, <M.Muelltonne key="a" />],
  ['Brauerei', 't schild dach · 420×480', 0.55, <M.Brauerei key="a" t={T} schild="8 ct" />],
  ['Geldautomat', 'anzeige hand geld knopfA/B aus · 380×640', 0.42, <M.Geldautomat key="a" t={T} anzeige={'Gebühr\n4,95 €'} hand={0.5} geld={1} />],
  ['KartenHeld', 'geh kreuz arm scheine tuete sprung · 300×330', 0.6, <M.KartenHeld key="a" t={T} scheine={1} arm={0.6} />],
  ['Geldtransporter', 't tuer licht · 590×280', 0.42, <M.Geldtransporter key="a" t={T} />],
  ['RastWC', 't tuer dreh muenze · 420×470', 0.5, <M.RastWC key="a" t={T} />],
  ['Schein', 'wert · 120×60 (Mitte)', 1.2, <g key="a" transform="translate(0 -60)"><M.Schein /></g>],
  ['Sporttasche', 'laune staub muede geh sprung rente hantel · 440×390', 0.55, <M.Sporttasche key="a" t={T} staub={0.6} hantel={1} />],
  ['Studio', 'laune schild licht tuer gier · 560×660', 0.4, <M.Studio key="a" t={T} gier={1} />],
  ['Kette', 'x1 y1 x2 y2 n durchhang rot riss', 0.6, <M.Kette key="a" x1={-220} y1={-200} x2={220} y2={-200} n={7} durchhang={70} />],
  ['Laptop', 'druck popup verbot fertig · 640×440', 0.42, <M.Laptop key="a" t={T} popup={1} verbot={1} />],
  ['Vertrag', 'unterschrift stempel stempelText · 320×420', 0.6, <M.Vertrag key="a" unterschrift={1} stempel={1} stempelText="NEU" stempelFarbe="#14A866" />],
  ['Karton', 'laune schreck offen geist huepf etikett · 380×300', 0.6, <M.Karton key="a" t={T} offen={0.8} />],
  ['Haustuer', 'auf licht schild nummer · 500×640', 0.42, <M.Haustuer key="a" t={T} schild="ja" />],
  ['Lieferwagen', 'rad tuer licht wackel auftrag · 660×380', 0.4, <M.Lieferwagen key="a" t={T} tuer={1} auftrag={1} />],
  ['Shop', 'laune tor schreck geliefert · 600×540', 0.42, <M.Shop key="a" t={T} tor={1} />],
  ['PaketHandy', 'art schritt frage senden · 280×520', 0.5, <M.PaketHandy key="a" t={T} schritt={3} frage={1} />],
  ['RisikoSack', 'wackel farbe · 200×236', 0.9, <M.RisikoSack key="a" t={T} />],
  ['Formular', 'jahr laune staub haken huepf schreck · 300×420', 0.6, <M.Formular key="a" t={T} haken={0.7} />],
  ['Finanzamt', 'laune geld gitter tuer schreck · 680×600', 0.4, <M.Finanzamt key="a" t={T} geld={0.8} tuer={1} />],
  ['Buero', 'laune blick frage · 380×640', 0.42, <M.Buero key="a" t={T} frage={1} />],
  ['Briefkasten', 'einwurf schrift · 220×380', 0.62, <M.Briefkasten key="a" t={T} />],
  ['SteuerLaptop', 'titel knopf fortschritt fertig uhr · 580×400', 0.45, <M.SteuerLaptop key="a" t={T} fortschritt={0.6} uhr="23:59" />],
];
export const ShortsMotivkatalog: React.FC = () => (
  <AbsoluteFill style={{background: '#0A2419'}}>
    <svg width={1960} height={5500}>
      {liste.map(([name, props, g, motiv], i) => {
        const x = 175 + (i % 6) * 320, y = 330 + Math.floor(i / 6) * 420;
        return <g key={name}><path d={`M${x - 145} ${y}h290`} stroke={FARBE.neon} strokeWidth={4} /><g transform={`translate(${x} ${y}) scale(${g})`}>{motiv}</g>
          <text x={x} y={y + 38} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={22} fill={FARBE.weiss}>{name}</text><text x={x} y={y + 62} textAnchor="middle" fontFamily={FONT.body} fontWeight={600} fontSize={14} fill={FARBE.grau}>{props}</text></g>;
      })}
    </svg>
  </AbsoluteFill>
);
