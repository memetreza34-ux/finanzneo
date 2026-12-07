import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import D from './mitglieder.json';
import {FONT} from '../../../src/brand/fonts';
import {Auf, Beleg, BODEN, c, EXPO, FARBE, Grund, Kapitel, Klang, lauf, Linie, LinienChart, Quelle, rein, schwung, Szene, Timing, Titel, Tonspur, Untertitel, useSekunde, weg, Zahl, zahlDe, Zeichen, zeiten, zweier} from '../../../src/shorts/kern';
import {F} from '../../../src/shorts/motive';
import {Kalender} from '../../2026-11-23_bis_2026-11-29/reel-05_umtausch-laden/Zeichnungen';
import {Mauszeiger} from '../../2026-11-23_bis_2026-11-29/reel-07_streichpreis-30-tage/Zeichnungen';
import {Zzz} from '../../2026-11-23_bis_2026-11-29/reel-06_ueberweisung-echtzeit/Zeichnungen';
import {Fitnessmeile, Kette, Laptop, Liegestuhl, Richterhammer, Sporttasche, Studio, Vertrag} from './Zeichnungen';

// SHORT „Fitnessstudio: Wie kommst du raus?“ (06.12.2026). Stil Mix 2D, Skript „Faden statt Stakkato“. Fakten: ./quellen.md
// Faden: Hängst du nach dem Studio-Vertrag wieder ein Jahr fest? Nein, bei neueren Verträgen (ab 1. März 2022) jeden Monat kündbar, online per Knopf.
// Durchlaufend: deine verstaubte Sporttasche hängt an einer Kette am Studio. Signatur: Kette wächst auf zwölf Glieder und wird rot,
// Studiotür knallt zu, Kette schrumpft auf ein Glied, Kündigungsknopf, BGH-Hammer kreuzt „Lieber pausieren?“ durch, Kette reißt,
// Tasche geht mit Sonnenhut in Rente. Hintergrund: Fitness-Meile mit flackernden Neon-Hanteln.
const {t, frames} = zeiten(Z as Timing);
export const FRAMES = frames;

const M = {
  januar: t(0, 'januar'), unterschrieben: t(0, 'unterschrieben'), maerz: t(0, 'märz'), aufgehoert: t(0, 'aufgehört'),
  ecke0: t(1) - 0.15, ecke: t(1, 'ecke'), vertrag1: t(1, 'vertrag'), jetzt: t(1, 'jetzt'),
  haengst: t(2, 'hängst'), jahr2: t(2, 'jahr'), fest2: t(2, 'fest'),
  frage: t(3) - 0.2,
  chart0: t(4) - 0.2, allein: t(4, 'allein'), zwoelf: t(4, 'zwölf'), vertrag4: t(4, 'vertrag'),
  falle0: t(5) - 0.15, falle: t(5, 'falle'), verpasst: t(5, 'verpasst'), jahr5: t(5, 'jahr'), dran: t(5, 'dran'),
  neu0: t(6) - 0.2, geaendert: t(6, 'geändert'), neueren: t(6, 'neueren'),
  beleg0: t(7) - 0.15, laufzeit: t(7, 'laufzeit'), weiter: t(7, 'weiter'), monat7: t(7, 'monat'), ticket: t(7, 'deutschlandticket'),
  dich0: t(8) - 0.2, kette: t(8, 'kette'), glied: t(8, 'glied'),
  knopf0: t(9) - 0.15, online: t(9, 'online'), knopf: t(9, 'knopf'), kuendigen9: t(9, 'kündigen'),
  bgh0: t(10) - 0.15, bgh: t(10, 'bundesgerichtshof'), entschieden: t(10, 'entschieden'), keiner: t(10, 'keiner'), pausieren: t(10, 'pausieren'), umstimmen: t(10, 'umstimmen'),
  tipp0: t(11) - 0.2, endet: t(11, 'endet'), spaetestens: t(11, 'spätestens'), monat11: t(11, 'monat'),
  ende0: t(12) - 0.2, kein12: t(12, 'kein'), rente: t(12, 'rente'), folge: t(13) - 0.1,
};
const ABSCHNITTE = [M.frage, M.chart0, M.neu0, M.dich0, M.tipp0];
const KAPITEL: Kapitel[] = [
  {ab: -1, a: 'Fitnessstudio:', b: 'Wie komm ich raus?'},
  {ab: M.chart0, a: 'Du bist', b: 'nicht allein'},
  {ab: M.falle0, a: 'Früher eine', b: 'echte Falle'},
  {ab: M.neu0, a: 'Neue Regel', b: 'ab März 2022'},
  {ab: M.dich0, a: 'Was das für', b: 'dich heißt'},
  {ab: M.tipp0, a: 'So kommst', b: 'du raus'},
  {ab: M.ende0, a: 'Sporttasche', b: 'geht in Rente'},
];
const GRUEN = ['monat', 'kündigen', 'knopf', 'rente', 'geändert', 'glied', 'spätestens'];
const ROT = ['jahr', 'falle', 'verpasst', 'fest', 'kette', 'pausieren', 'dran'];
const ERSATZ: Record<string, string> = {zwölf: '12'};
const ROT_F = FARBE.rot;

const NZ: React.FC<React.ComponentProps<typeof Zahl>> = (p) => <Zahl {...p} ab={p.ab > 0.5 ? p.ab + 0.14 : p.ab} />;
const Zeit: React.FC<{s: number; a: number; b: number; x?: number; g?: number; children: React.ReactNode}> = ({s, a, b, x = 0, g = 1, children}) => {
  if (s < a || s > b + 0.2) return null;
  const r = weg(s, b, 0.18);
  return <g transform={`translate(${x} 0) scale(${1 - r})`}><Auf s={s} ab={a} g={g}>{children}</Auf></g>;
};
/** Studio links (x, g) und Tasche (bx, bg): Kette vom Haken des Studios zur linken Seite der Tasche */
const haken = (x: number, g: number) => [x + 290 * g, -136 * g] as const;
const griff = (bx: number, bg: number, hub = 0) => [bx - 214 * bg, -150 * bg - hub] as const;
/** Echte DSSV-Reihe: Mitglieder in Mio., 2022 aus der 2023er-Angabe abgeleitet */
const PUNKTE = D.werte.map((w, i) => [i, w.wert] as [number, number]);

export const Short: React.FC = () => {
  const s = useSekunde(), z = zweier(s);
  const rot = s >= M.falle - 0.2 && s < M.neu0 ? 0.42 * rein(s, M.falle - 0.2, 0.3) : s >= M.jahr2 && s < M.frage ? 0.3 * rein(s, M.jahr2, 0.3) : 0;
  // Szene 1–2: Kette wächst auf „ganzes Jahr“ von 4 auf 12 Glieder und wird rot
  const glieder2 = lauf(s, M.jahr2 - 0.1, M.fest2 + 0.2, 4, 12, EXPO);
  // Szene 5: Tasche läuft zur Tür, Tür knallt zu, Kette wird lang
  const tuer5 = 1 - lauf(s, M.verpasst - 0.05, M.verpasst + 0.2, 0, 1, EXPO);
  const glieder5 = lauf(s, M.jahr5 - 0.1, M.dran + 0.2, 5, 12, EXPO);
  // Szene 8: Kette schrumpft auf ein Glied, Tasche rückt ans Studio
  const zug = lauf(s, M.glied - 0.5, M.glied + 0.2, 0, 1, EXPO);
  // Schluss: Glied reißt auf „kein“, Tasche springt auf „Rente“ in den Liegestuhl
  const riss = lauf(s, M.kein12, M.kein12 + 0.5, 0, 1);
  const flug = lauf(s, M.rente - 0.45, M.rente + 0.05, 0, 1, EXPO);
  return (
    <AbsoluteFill style={{background: FARBE.nacht}}>
      <Grund s={s} art="leer" abschnitte={ABSCHNITTE} rot={rot} nacht={0.75} eigen={<Fitnessmeile t={s} />} />

      {/* 0: Im Januar unterschrieben, im März aufgehört. */}
      <Szene s={s} ab={0} bis={M.ecke0}>
        <Zeit s={s} a={0.1} b={M.ecke0} x={-200} g={1.05}><Vertrag unterschrift={lauf(s, M.unterschrieben - 0.2, M.unterschrieben + 0.5, 0, 1)} stempel={0} /></Zeit>
        <Zeit s={s} a={0.25} b={M.ecke0} x={240} g={0.92}><Kalender tag={s < M.maerz - 0.05 ? 2 : 15} monat={s < M.maerz - 0.05 ? 'JANUAR' : 'MÄRZ'} blatt={lauf(s, M.maerz - 0.3, M.maerz - 0.05, 0, 1)} /></Zeit>
        {s > M.aufgehoert - 0.1 && <g transform={`translate(240 ${-430 + Math.abs(Math.sin(z * 4)) * 8}) scale(${schwung(z, M.aufgehoert - 0.1)})`}><path d="M-60 -60 L60 60 M60 -60 L-60 60" stroke={ROT_F} strokeWidth={18} strokeLinecap="round" /></g>}
      </Szene>
      <Klang ab={0.15} n="pop" v={0.22} /><Klang ab={M.unterschrieben} n="schnipp" v={0.22} /><Klang ab={M.maerz - 0.1} n="whoosh" v={0.22} /><Klang ab={M.aufgehoert} n="minus" v={0.26} />
      <NZ s={s} ab={0} bis={M.maerz - 0.1} text="Januar" unter="unterschrieben" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.maerz - 0.1} bis={M.ecke0} text="März" unter="aufgehört" farbe={ROT_F} />

      {/* 1–2: Deine Sporttasche liegt in der Ecke, der Vertrag läuft bald aus, und jetzt? Hängst du gleich wieder ein ganzes Jahr fest? */}
      <Szene s={s} ab={M.ecke0} bis={M.frage}>
        {(() => {
          const [hx, hy] = haken(-270, 0.78), [gx, gy] = griff(340, 0.82);
          return <>
            <Zeit s={s} a={M.vertrag1 - 0.35} b={M.frage} x={-270} g={0.78}><Studio t={z} laune={s < M.jahr2 ? 0.5 : 0.95} blick={1} /></Zeit>
            {s > M.vertrag1 - 0.1 && <g opacity={rein(s, M.vertrag1 - 0.1, 0.3)}><Kette x1={hx} y1={hy} x2={gx} y2={gy} n={glieder2} durchhang={40 + (glieder2 - 4) * 4} rot={c((s - M.jahr2) * 3)} t={z} /></g>}
            <Zeit s={s} a={M.ecke0 + 0.1} b={M.frage} x={340} g={0.82}><Sporttasche t={z} staub={1} muede={s < M.jetzt ? 0.6 : 0} laune={s < M.jetzt ? 0.1 : -0.7} blick={-1} /></Zeit>
            {s < M.vertrag1 && <g transform="translate(420 -380)"><Zzz t={s} /></g>}
          </>;
        })()}
        {s > M.jetzt && s < M.haengst && <g transform={`translate(340 ${-420 - Math.abs(Math.sin(z * 5)) * 16}) scale(${schwung(z, M.jetzt)})`}><text textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={120} fill={F.amber} stroke={F.k} strokeWidth={8} paintOrder="stroke">?</text></g>}
      </Szene>
      <Klang ab={M.ecke0 + 0.1} n="pop" v={0.22} /><Klang ab={M.vertrag1} n="tick" v={0.2} /><Klang ab={M.jetzt} n="schnipp" v={0.22} /><Klang ab={M.jahr2} n="minus" v={0.28} />
      <NZ s={s} ab={M.ecke0 + 0.1} bis={M.vertrag1 - 0.1} text="in der Ecke" unter="seit März" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.vertrag1 - 0.1} bis={M.jahr2 - 0.1} text="läuft aus" unter="und jetzt?" farbe={F.amber} />
      <NZ s={s} ab={M.jahr2 - 0.1} bis={M.frage} text="+1 Jahr?" unter="wieder festhängen?" farbe={ROT_F} />

      {/* 3: Aber was hat es damit auf sich? */}
      <Szene s={s} ab={M.frage} bis={M.chart0}>
        <Auf s={s} ab={M.frage + 0.1} g={1.15}><Sporttasche t={z} staub={0.6} laune={-0.3} blick={0} hantel={lauf(s, M.frage + 0.3, M.frage + 0.8, 0, 1, EXPO)} /></Auf>
      </Szene>
      <NZ s={s} ab={M.frage} bis={M.chart0} text="Warum?" farbe={FARBE.weiss} />

      {/* 4: Damit bist du nicht allein: Über zwölf Millionen Menschen in Deutschland haben so einen Vertrag. */}
      <LinienChart s={s} ab={M.chart0} bis={M.falle0} punkte={PUNKTE} bisX={lauf(s, M.allein - 0.2, M.vertrag4 + 0.2, 0, 3)} yVon={9.5} yBis={13} yTicks={[10, 11, 12]} yText={(v) => `${zahlDe(v)} Mio.`} xTicks={[[0, '2022 ≈'], [1, '2023'], [2, '2024'], [3, '2025']]} />
      <Klang ab={M.allein} n="whoosh" v={0.22} /><Klang ab={M.zwoelf} n="ding" v={0.32} />
      <NZ s={s} ab={M.chart0 + 0.1} bis={M.zwoelf - 0.1} text="nicht allein" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.zwoelf - 0.1} bis={M.falle0} text="12,36 Mio." unter="Studio-Mitglieder in Deutschland, Ende 2025" farbe={FARBE.neon} />
      <Quelle s={s} ab={M.chart0 + 0.2} bis={M.falle0} text="DSSV, Eckdaten 2025 und 2026 · je 31.12. · 2022 aus 2023 abgeleitet" />

      {/* 5: Und früher war das eine echte Falle: Wer die Kündigung verpasst hat, hing oft noch ein Jahr dran. */}
      <Szene s={s} ab={M.falle0} bis={M.neu0}>
        {(() => {
          const bx = lauf(s, M.falle + 0.1, M.verpasst, 400, 300, EXPO) - lauf(s, M.verpasst + 0.1, M.verpasst + 0.5, 0, 50), [hx, hy] = haken(-270, 0.78), [gx, gy] = griff(bx, 0.8);
          return <>
            <Zeit s={s} a={M.falle0 + 0.1} b={M.neu0} x={-270} g={0.78}><Studio t={z} laune={s < M.verpasst ? 0.6 : 0.95} blick={1} tuer={tuer5} /></Zeit>
            <Kette x1={hx} y1={hy} x2={gx} y2={gy} n={glieder5} durchhang={40 + (glieder5 - 5) * 5} rot={c((s - M.falle) * 3)} t={z} />
            <g transform={`translate(${bx} 0) scale(0.8)`}><Sporttasche t={z} staub={0.5} geh={s > M.falle + 0.1 && s < M.verpasst ? 1 : 0} laune={s < M.verpasst ? 0.2 : -0.9} blick={-1} /></g>
          </>;
        })()}
        {s > M.verpasst && s < M.jahr5 && <g transform={`translate(-60 -560) scale(${schwung(z, M.verpasst)})`}><text textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={64} fill={ROT_F} stroke={F.k} strokeWidth={8} paintOrder="stroke">ZU SPÄT</text></g>}
      </Szene>
      <Klang ab={M.falle} n="minus" v={0.26} /><Klang ab={M.verpasst + 0.05} n="stempel" v={0.42} /><Klang ab={M.jahr5} n="tick" v={0.2} /><Klang ab={M.dran} n="minus" v={0.24} />
      <NZ s={s} ab={M.falle0 + 0.1} bis={M.jahr5 - 0.1} text="Falle" unter="Kündigung verpasst?" farbe={ROT_F} />
      <NZ s={s} ab={M.jahr5 - 0.1} bis={M.neu0} text="+1 Jahr" unter="bei Verträgen vor März 2022" farbe={ROT_F} />
      <Quelle s={s} ab={M.jahr5} bis={M.neu0} text="Bundesregierung, 30.05.2022 · Altverträge: bis 1 Jahr Verlängerung, bis 3 Monate Frist" />

      {/* 6: Genau das wurde geändert, für alle neueren Verträge. */}
      <Szene s={s} ab={M.neu0} bis={M.beleg0}>
        <Auf s={s} ab={M.neu0 + 0.1} g={1.45}><Vertrag unterschrift={1} zeile="Abschluss: 2026" stempel={lauf(s, M.geaendert - 0.1, M.geaendert + 0.25, 0, 1, EXPO)} stempelText="NEUE REGEL" stempelFarbe="#14A866" /></Auf>
      </Szene>
      <Klang ab={M.geaendert + 0.15} n="stempel" v={0.45} />
      <NZ s={s} ab={M.neu0 + 0.1} bis={M.beleg0} text="neu" unter="für Verträge ab 1. März 2022" farbe={FARBE.neon} />

      {/* 7: Nach der ersten Laufzeit läuft dein Vertrag zwar weiter, aber du kannst jeden Monat kündigen, wie bei deinem Deutschlandticket. */}
      <Beleg s={s} ab={M.beleg0} bis={M.dich0} bild="reels/fitnessstudio-kuendigen/beleg-bgb309-9b.png" w={960} h={513} marker={[[282, 383, 606], [530, 445, 345], [184, 476, 450]]} markerAb={M.laufzeit + 0.1} markerBis={M.monat7 + 0.4} markerHoehe={34} grund="#EEF0F5" />
      <Quelle s={s} ab={M.beleg0 + 0.2} bis={M.dich0} text="§ 309 Nr. 9 b BGB · gesetze-im-internet.de · gilt für Verträge ab 1. März 2022" />
      <Klang ab={M.weiter} n="tick" v={0.2} /><Klang ab={M.monat7} n="ding" v={0.34} />
      <NZ s={s} ab={M.beleg0 + 0.1} bis={M.monat7 - 0.1} text="läuft weiter" unter="nach der ersten Laufzeit" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.monat7 - 0.1} bis={M.dich0} text="jeden Monat" unter="kündbar, höchstens 1 Monat Frist" farbe={FARBE.neon} />

      {/* 8: Das heißt für deine Sporttasche: Statt an einer langen Kette hängt sie nur noch an einem Glied. */}
      <Szene s={s} ab={M.dich0} bis={M.knopf0}>
        {(() => {
          const bx = 380 - zug * 200, [hx, hy] = haken(-270, 0.78), [gx, gy] = griff(bx, 0.82), n = 12 - zug * 11;
          return <>
            <Zeit s={s} a={M.dich0 + 0.1} b={M.knopf0} x={-270} g={0.78}><Studio t={z} laune={s < M.glied ? 0.9 : -0.4} blick={1} /></Zeit>
            {s > M.dich0 + 0.2 && <Kette x1={hx} y1={hy} x2={gx} y2={gy} n={n} durchhang={10 + (n - 1) * 8} rot={0} t={z} />}
            <g transform={`translate(${bx} 0) scale(0.82)`}><Sporttasche t={z} staub={0.3 * (1 - zug)} laune={s < M.glied ? -0.2 : 0.9} blick={-1} sprung={lauf(s, M.glied + 0.1, M.glied + 0.6, 0, 1)} /></g>
          </>;
        })()}
      </Szene>
      <Klang ab={M.kette} n="tick" v={0.2} /><Klang ab={M.glied - 0.3} n="whoosh" v={0.24} /><Klang ab={M.glied + 0.15} n="ding" v={0.34} />
      <NZ s={s} ab={M.dich0 + 0.1} bis={M.glied - 0.2} text="12 Glieder" unter="ein ganzes Jahr dran" farbe={ROT_F} />
      <NZ s={s} ab={M.glied - 0.2} bis={M.knopf0} text="1 Glied" unter="nur noch ein Monat dran" farbe={FARBE.neon} />

      {/* 9: Und kannst du online abschließen, muss das Studio dir dort auch einen Knopf zum Kündigen geben. */}
      <Szene s={s} ab={M.knopf0} bis={M.bgh0}>
        <Zeit s={s} a={M.knopf0 + 0.1} b={M.bgh0} x={-30} g={1.25}><Laptop t={z} druck={s > M.kuendigen9 ? 0.6 + 0.4 * Math.sin(s * 10) : 0} /></Zeit>
        {s > M.knopf - 0.4 && <g transform={`translate(${lauf(s, M.knopf - 0.4, M.knopf + 0.1, 520, 120, EXPO)} ${lauf(s, M.knopf - 0.4, M.knopf + 0.1, 0, -60, EXPO)}) scale(0.7)`}><Mauszeiger klick={lauf(s, M.kuendigen9, M.kuendigen9 + 0.5, 0, 1)} /></g>}
      </Szene>
      <Klang ab={M.online} n="pop" v={0.22} /><Klang ab={M.kuendigen9} n="ding" v={0.32} />
      <NZ s={s} ab={M.knopf0 + 0.1} bis={M.knopf - 0.1} text="online" unter="Vertrag im Netz abschließbar?" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.knopf - 0.1} bis={M.bgh0} text="Knopf" unter="„Verträge hier kündigen“ ist Pflicht" farbe={FARBE.neon} />
      <Quelle s={s} ab={M.knopf} bis={M.bgh0} text="§ 312k BGB · seit 1. Juli 2022" />

      {/* 10: Im Sommer hat der Bundesgerichtshof sogar entschieden: Danach darf dich keiner mehr mit „Lieber pausieren?“ umstimmen. */}
      <Szene s={s} ab={M.bgh0} bis={M.tipp0}>
        <g transform="translate(70 0)"><Auf s={s} ab={M.bgh0 + 0.1} g={1.25}><Laptop t={z} druck={1} popup={lauf(s, M.bgh0 + 0.2, M.bgh0 + 0.7, 0, 1, EXPO) * (1 - lauf(s, M.umstimmen + 0.1, M.umstimmen + 0.5, 0, 1))} verbot={lauf(s, M.keiner - 0.1, M.pausieren, 0, 1)} fertig={lauf(s, M.umstimmen + 0.3, M.umstimmen + 0.7, 0, 1)} /></Auf></g>
        {s > M.bgh - 0.3 && <g transform={`translate(${lauf(s, M.bgh - 0.3, M.bgh + 0.2, -800, -470, EXPO)} -250)`}><Richterhammer schlag={c(schwung(z, M.keiner - 0.15)) * (s > M.keiner - 0.15 ? 1 : 0)} /></g>}
      </Szene>
      <Klang ab={M.bgh0 + 0.3} n="pop" v={0.22} /><Klang ab={M.keiner - 0.05} n="stempel" v={0.48} /><Klang ab={M.umstimmen + 0.35} n="ding" v={0.32} />
      <NZ s={s} ab={M.bgh0 + 0.1} bis={M.keiner - 0.15} text="BGH" unter="Urteil vom 16.07.2026" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.keiner - 0.15} bis={M.tipp0} text="kein Trick" unter="beim Kündigen kein Pausen-Hinweis" farbe={FARBE.neon} />
      <Quelle s={s} ab={M.bgh0 + 0.2} bis={M.tipp0} text="BGH, Urteil vom 16.07.2026, I ZR 200/25 · vzbv" />

      {/* 11: Und deshalb schau nach, wann deine erste Laufzeit endet, und kündige spätestens einen Monat vorher. */}
      <Szene s={s} ab={M.tipp0} bis={M.ende0}>
        <Zeit s={s} a={M.tipp0 + 0.15} b={M.ende0} x={-220} g={1.3}><Kalender tag={31} monat={s < M.spaetestens - 0.05 ? 'LAUFZEIT-ENDE' : 'KÜNDIGEN BIS'} rot={s < M.spaetestens - 0.05} blatt={lauf(s, M.spaetestens - 0.3, M.spaetestens - 0.05, 0, 1)} /></Zeit>
        <g transform={`translate(${lauf(s, M.tipp0, M.endet, 760, 270, EXPO)} 0) scale(0.85)`}><Sporttasche t={z} geh={s < M.endet ? 1 : 0} laune={s < M.monat11 ? 0.4 : 0.95} blick={-1} sprung={lauf(s, M.monat11, M.monat11 + 0.55, 0, 1)} /></g>
      </Szene>
      <Klang ab={M.endet} n="tick" v={0.2} /><Klang ab={M.spaetestens - 0.2} n="whoosh" v={0.22} /><Klang ab={M.monat11} n="ding" v={0.34} />
      <NZ s={s} ab={M.tipp0 + 0.1} bis={M.spaetestens - 0.1} text="Laufzeit-Ende?" unter="steht im Vertrag" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.spaetestens - 0.1} bis={M.ende0} text="1 Monat vorher" unter="spätestens kündigen" farbe={FARBE.neon} />

      {/* 12–13: Dann hängst du kein Jahr mehr fest, und deine Sporttasche darf endlich in Rente. Folge finanzneo für mehr. */}
      <Szene s={s} ab={M.ende0} bis={99}>
        {(() => {
          const bx0 = 190, bx = bx0 + flug * 130, hub = Math.sin(flug * Math.PI) * 260, [hx, hy] = haken(-270, 0.78), [gx, gy] = griff(bx0, 0.82);
          return <>
            <Zeit s={s} a={M.ende0 + 0.1} b={99} x={-270} g={0.78}><Studio t={z} laune={s < M.kein12 ? 0.6 : -0.8} blick={1} licht={s < M.rente ? 1 : 0.3} /></Zeit>
            <Kette x1={hx} y1={hy} x2={gx} y2={gy} n={1} durchhang={6} riss={riss} t={z} />
            <g transform="translate(330 0) scale(0.95)"><Auf s={s} ab={M.rente - 0.6} g={1}><Liegestuhl /></Auf></g>
            <g transform={`translate(${bx} ${-hub - flug * 150}) rotate(${-flug * 16}) scale(${0.82 - flug * 0.14})`}><Sporttasche t={z} laune={s < M.kein12 ? 0.3 : 1} blick={s < M.rente ? -1 : 0} rente={lauf(s, M.rente, M.rente + 0.5, 0, 1, EXPO)} /></g>
          </>;
        })()}
      </Szene>
      <Klang ab={M.kein12 + 0.1} n="schnipp" v={0.26} /><Klang ab={M.rente} n="whoosh" v={0.24} /><Klang ab={M.rente + 0.4} n="ding" v={0.34} /><Klang ab={M.folge} n="stempel" v={0.3} />
      <NZ s={s} ab={M.ende0 + 0.1} bis={M.rente - 0.1} text="kein Jahr" unter="mehr festhängen" farbe={FARBE.neon} />
      <NZ s={s} ab={M.rente - 0.1} bis={M.folge + 3} text="frei" unter="jeden Monat kündbar" farbe={FARBE.neon} />

      <Linie s={s} rot={rot} hebung={(x) => (s >= M.jahr2 && s < M.jahr2 + 0.6 ? Math.max(0, 60 - Math.abs(x - 540) * 0.3) * Math.sin((s - M.jahr2) * 40) * Math.exp(-(s - M.jahr2) * 6) : 0)} />
      <Titel s={s} kapitel={KAPITEL} /><Untertitel s={s} worte={Z.worte} gruen={GRUEN} rot={ROT} ersatz={ERSATZ} /><Zeichen s={s} />
      <Tonspur ordner="reels/fitnessstudio-kuendigen" worte={Z.worte} />
      {ABSCHNITTE.map((a) => <Klang key={a} ab={a} n="whoosh" v={0.22} />)}
    </AbsoluteFill>
  );
};

export const Cover: React.FC = () => {
  const [hx, hy] = haken(-310, 0.78), [gx, gy] = griff(345, 0.85);
  return (
    <AbsoluteFill style={{background: FARBE.nacht}}>
      <Grund s={3} art="leer" nacht={0.75} rot={0.25} eigen={<Fitnessmeile t={3} />} />
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(540 ${BODEN})`}>
          <g transform="translate(-310 0) scale(0.78)"><Studio t={1} laune={0.95} blick={1} /></g>
          <Kette x1={hx} y1={hy} x2={gx} y2={gy} n={12} durchhang={70} rot={1} />
          <g transform="translate(345 0) scale(0.85)"><Sporttasche t={1} staub={1} laune={-0.8} blick={-1} /></g>
        </g>
        <path d={`M0 ${BODEN}H1080`} stroke={FARBE.rot} strokeWidth={11} />
      </svg>
      <div style={{position: 'absolute', left: 70, right: 40, top: 200, fontFamily: FONT.body, fontWeight: 900, fontSize: 118, lineHeight: 1.06, letterSpacing: '-0.045em', color: FARBE.weiss}}>
        Fitnessstudio:<br /><span style={{color: FARBE.rot}}>noch 1 Jahr</span><br /><span style={{color: F.amber}}>festhängen?</span>
      </div>
    </AbsoluteFill>
  );
};
