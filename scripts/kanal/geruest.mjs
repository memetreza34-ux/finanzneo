// Gerüst für einen neuen Short (short.mjs bau). Liefert nur Technik und Zeiten.
// Bewusst ohne Beispielmotiv, Zahl oder Klang: Bis 22.12.2026 stand in jedem Abschnitt dieselbe drehende Münze
// vor derselben Nachtstadt, und genau dieser Look kam in jeden neuen Short zurück. Wächter: tests/shorts-geruest.test.ts
export const ORTE = ['stadt', 'huegel', 'strand', 'park', 'bahnhof', 'berge', 'kueche', 'buero', 'wohnzimmer', 'supermarkt'];
export const ZEITEN = ['morgen', 'tag', 'abend', 'nacht'];

export const pruefeWelt = (ort, zeit) => {
  if (ort === 'eigen' || ort === 'frei') return null;
  if (!ORTE.includes(ort)) return `--ort fehlt oder ist unbekannt. Möglich: ${ORTE.join(', ')} eigen (selbst gezeichneter Hintergrund) oder frei (nichts vorgegeben)`;
  if (!ZEITEN.includes(zeit)) return `--zeit fehlt oder ist unbekannt. Möglich: ${ZEITEN.join(', ')}`;
  return null;
};

// Freies Gerüst (Standard seit 23.12.2026): nur Zeiten, Untertitel, Quelle und Ton. Bühne, Farbe, Figuren, Bewegung und Übergänge entscheidet die Geschichte.
const frei = ({slug, abschnitte, shorts}) => {
  const rein = (t) => t.replaceAll('*/', '');
  return `import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import {Quelle, Timing, Tonspur, useSekunde, zeiten} from '${shorts}/kern';
import {Sprechtext} from '${shorts}/untertitel';

// SHORT „${slug}“, freies Gerüst. Fakten: ./quellen.md · Werkzeuge: docs/V2-WERKZEUGE.md · Ablauf: docs/SHORTS-ANLEITUNG.md
// Nichts am Aussehen ist vorgegeben. Fest sind nur: Quellen (beleg="A1"), Lesbarkeit, Untertitel, Ton.
const {t, frames} = zeiten(Z as Timing);
export const FRAMES = frames;

// Zeitpunkte: t(zeile) oder t(zeile, 'wortanfang')
${abschnitte.map((a) => `//   t(${a[0].nr})  ${rein(a.map((z) => z.text).join(' '))}`).join('\n')}

export const Short: React.FC = () => {
  const s = useSekunde();
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">{/* PLATZHALTER Szenen. Beispiel für einen Zeitpunkt: s >= t(${abschnitte.at(-1)[0].nr}) */}{s >= t(${abschnitte[0][0].nr}) && <g />}</svg>
      <Quelle s={s} ab={0.4} bis={3} text="PLATZHALTER" beleg="PLATZHALTER" />
      <Sprechtext s={s} worte={Z.worte} />
      <Tonspur ordner="reels/${slug}" worte={Z.worte} />
    </AbsoluteFill>
  );
};

export const Cover: React.FC = () => <AbsoluteFill>{/* PLATZHALTER Cover */}</AbsoluteFill>;
`;
};

export function geruest({slug, abschnitte, shorts, ort, zeit}) {
  const fehler = pruefeWelt(ort, zeit);
  if (fehler) throw new Error(fehler);
  if (ort === 'frei') return frei({slug, abschnitte, shorts});
  const eigen = ort === 'eigen', rein = (t) => t.replaceAll('*/', '');
  const satz = (a) => rein(a.map((z) => z.text).join(' '));
  const zeiten = abschnitte.map((a, i) => `  s${i}: ${i === 0 ? '-1' : `t(${a[0].nr}) - 0.2`}, // ${a.map((z) => `[${z.nr}] ${z.text}`).join(' ')}`).join('\n');
  const szenen = abschnitte.map((a, i) => `      {/* Abschnitt ${i} sagt: ${satz(a)}
          PLATZHALTER Sichtbare Veränderung (vorher → nachher): …${i === 0 ? '\n          Bild 0: Der zentrale Gegenstand steht schon da, sonst ist die Bühne leer.' : ''} */}
      <Szene s={s} ab={M.s${i}} bis={${i + 1 < abschnitte.length ? `M.s${i + 1}` : '99'}}><g /></Szene>`).join('\n');
  const flaeche = eigen
    ? `      {/* PLATZHALTER eigener Hintergrund: hier zeichnen, die leere Fläche allein reicht nicht */}\n      <Grund s={s} art="leer" abschnitte={ABSCHNITTE} />`
    : `      <Welt s={s} ort="${ort}" zeit="${zeit}" abschnitte={ABSCHNITTE} />`;
  const kern = ['BODEN', 'FARBE', ...(eigen ? ['Grund'] : []), 'Kapitel', 'Linie', 'Quelle', 'Szene', 'Timing', 'Titel', 'Tonspur', 'Untertitel', 'useSekunde', 'Zeichen', 'zeiten'];
  return `import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import {${kern.join(', ')}} from '${shorts}/kern';
${eigen ? '' : `import {Welt} from '${shorts}/welt';\n`}
// SHORT „${slug}“. Bauanleitung: docs/SHORTS-ANLEITUNG.md · Fakten: ./quellen.md
// Bei Bedarf dazuholen: kern (Zahl, Beleg, LinienChart, Klang, Auf), figuren (Mensch, FIGUREN), bewegung (kamera, Schwenk, Springtext), motive.
// Eigene Motive kommen in ./Zeichnungen.tsx. Alles mit PLATZHALTER muss ersetzt werden, sonst schlägt „pruefen“ fehl.
// Abschnitte sind Sinnabschnitte, keine Schnittvorgabe: Szenen zusammenlegen oder teilen, wie es die Geschichte braucht.
const {t, frames} = zeiten(Z as Timing);
export const FRAMES = frames;

// Alle Zeitpunkte an einer Stelle: t(zeile) oder t(zeile, 'wortanfang')
const M = {
${zeiten}
};
const ABSCHNITTE: number[] = [${abschnitte.slice(1).map((_, i) => `M.s${i + 1}`).join(', ')}];
const KAPITEL: Kapitel[] = [{ab: -1, a: 'PLATZHALTER', b: 'Kapitel-Titel'}];
const GRUEN: string[] = [], ROT: string[] = []; // Schlüsselwörter klein geschrieben
const ERSATZ: Record<string, string> = {}; // {fünfzehn: '15'}

export const Short: React.FC = () => {
  const s = useSekunde();
  return (
    <AbsoluteFill style={{background: FARBE.nacht}}>
${flaeche}
${szenen}
      <Linie s={s} />
      <Quelle s={s} ab={0.4} bis={3} text="Quelle: PLATZHALTER" beleg="PLATZHALTER" />
      <Titel s={s} kapitel={KAPITEL} /><Untertitel s={s} worte={Z.worte} gruen={GRUEN} rot={ROT} ersatz={ERSATZ} /><Zeichen s={s} />
      <Tonspur ordner="reels/${slug}" worte={Z.worte} />
    </AbsoluteFill>
  );
};

export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: FARBE.nacht}}>
    ${eigen ? '<Grund s={3} art="leer" />' : `<Welt s={3} ort="${ort}" zeit="${zeit}" />`}
    <svg width={1080} height={1920} style={{position: 'absolute'}}>{/* PLATZHALTER Cover-Motiv: groß, darf den ganzen Rahmen füllen, Ort und Aufbau frei. Instagram zeigt im Profil nur y 240 bis 1680 */}</svg>
    <div style={{position: 'absolute', left: 70, right: 40, top: 300, fontFamily: 'Inter', fontWeight: 900, fontSize: 122, lineHeight: 1.06, letterSpacing: '-0.045em', color: FARBE.weiss}}>PLATZHALTER</div>
  </AbsoluteFill>
);
`;
}
