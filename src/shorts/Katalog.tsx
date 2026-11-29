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
];
export const ShortsMotivkatalog: React.FC = () => (
  <AbsoluteFill style={{background: '#0A2419'}}>
    <svg width={1960} height={3050}>
      {liste.map(([name, props, g, motiv], i) => {
        const x = 175 + (i % 6) * 320, y = 330 + Math.floor(i / 6) * 420;
        return <g key={name}><path d={`M${x - 145} ${y}h290`} stroke={FARBE.neon} strokeWidth={4} /><g transform={`translate(${x} ${y}) scale(${g})`}>{motiv}</g>
          <text x={x} y={y + 38} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={22} fill={FARBE.weiss}>{name}</text><text x={x} y={y + 62} textAnchor="middle" fontFamily={FONT.body} fontWeight={600} fontSize={14} fill={FARBE.grau}>{props}</text></g>;
      })}
    </svg>
  </AbsoluteFill>
);
