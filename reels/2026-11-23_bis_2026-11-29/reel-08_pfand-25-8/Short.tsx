import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import D from './mehrweg.json';
import {FONT} from '../../../src/brand/fonts';
import {Auf, Beleg, BODEN, c, EXPO, FARBE, Grund, Kapitel, Klang, lauf, Linie, Quelle, rein, schwung, Szene, Timing, Titel, Tonspur, Untertitel, useSekunde, weg, Zahl, Zeichen, zeiten, zweier} from '../../../src/shorts/kern';
import {F} from '../../../src/shorts/motive';
import {Handschlag, Laden} from '../reel-05_umtausch-laden/Zeichnungen';
import {Bierflasche, Bierkasten, Brauerei, Kistenberg, Muelltonne, Pfandautomat, Plastikflasche} from './Zeichnungen';

// SHORT „Pfand: 25 Cent oder 8 Cent?“ (29.11.2026). Stil Mix 2D, erstes Skript nach „Faden statt Stakkato“. Fakten: ./quellen.md
// Faden: Warum 25 Cent für Plastik und nur 8 für die Bierflasche? Einweg-Pfand ist Gesetz (bremst Einweg), Bierpfand Absprache der Brauereien.
// Durchlaufend: deine zwei Flaschen am Pfandautomaten. Signatur: Plastikflasche hüpft in den Automaten, Bierflasche bekommt 8 ct und einen
// Heiligenschein, Kautions-Schloss, Brauereien per Handschlag, Spinnennetz auf der 8-ct-Anzeige. Hintergrund: Kistenstapel mit Laternen.
const {t, frames} = zeiten(Z as Timing);
export const FRAMES = frames;

const M = {
  automat: t(0, 'automaten'), plastik: t(1, 'plastikflasche'), fuenf: t(1, 'fünfundzwanzig'), bier: t(1, 'bierflasche'), acht: t(1, 'acht'), gute: t(2, 'gute'), oder: t(2, 'oder'),
  frage: t(3) - 0.2,
  gesetz: t(4) - 0.2, absicht: t(4, 'absicht'), pflicht: t(5) - 0.1, muell: t(5, 'müll'), mehrweg: t(5, 'mehrweg'), kaution0: t(6) - 0.1, viertel: t(6, 'vierteleuro'), kaution: t(6, 'kaution'),
  bier2: t(7) - 0.2, kein: t(7, 'kein'), brauereien: t(8, 'brauereien'), euro: t(8, 'euro'), festgelegt: t(8, 'festgelegt'),
  chart: t(9) - 0.2, halb: t(9, 'halb'), siebzig: t(10, 'siebzig'), haelfte: t(10, 'hälfte'),
  dich: t(11) - 0.2, zurueck: t(11, 'zurücknehmen'), egal: t(11, 'egal'), glas: t(12) - 0.1, trotzdem: t(12, 'trotzdem'), marke: t(12, 'marke'),
  ende: t(13) - 0.2, urteil: t(13, 'urteil'), gute2: t(14, 'gute'), angefasst: t(14, 'angefasst'), folge: t(15) - 0.1,
};
const ABSCHNITTE = [M.frage, M.gesetz, M.bier2, M.chart, M.dich, M.ende];
const KAPITEL: Kapitel[] = [
  {ab: -1, a: 'Pfand:', b: '25 ct oder 8 ct?'},
  {ab: M.gesetz, a: 'Einweg:', b: '25 ct per Gesetz'},
  {ab: M.bier2, a: 'Glasflasche:', b: '8 ct per Absprache'},
  {ab: M.chart, a: 'Ziel 70 % Mehrweg:', b: 'knapp die Hälfte'},
  {ab: M.dich, a: 'Was das für', b: 'dich heißt'},
  {ab: M.ende, a: 'Die gute Flasche', b: 'bekommt 8 ct'},
];
const GRUEN = ['mehrweg', 'gute', 'pflicht', 'zurücknehmen', 'egal', 'trotzdem', 'glasflasche'];
const ROT = ['fünfundzwanzig', 'müll', 'kein', 'halb', 'hälfte', 'angefasst', 'nicht'];
const ERSATZ: Record<string, string> = {fünfundzwanzig: '25', acht: '8', siebzig: '70'};
const ROT_F = FARBE.rot;

const NZ: React.FC<React.ComponentProps<typeof Zahl>> = (p) => <Zahl {...p} ab={p.ab > 0.5 ? p.ab + 0.14 : p.ab} />;
const Zeit: React.FC<{s: number; a: number; b: number; x?: number; g?: number; children: React.ReactNode}> = ({s, a, b, x = 0, g = 1, children}) => {
  if (s < a || s > b + 0.2) return null;
  const r = weg(s, b, 0.18);
  return <g transform={`translate(${x} 0) scale(${1 - r})`}><Auf s={s} ab={a} g={g}>{children}</Auf></g>;
};

/** Echte UBA-Werte: Mehrweg-Anteil 2022–2024 als Säulen, Ziel 70 % als Linie */
const Mehrweg: React.FC<{s: number; ab: number; bis: number; fuell: number; ziel: number}> = ({s, ab, bis, fuell, ziel}) => {
  if (s < ab + 0.1 || s > bis + 0.15) return null;
  const k = rein(s, ab + 0.1, 0.35), r = weg(s, bis - 0.1, 0.22), y = (p: number) => BODEN - 40 - (p / 80) * 640;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', opacity: k, translate: `${-r * 1150}px 0`}}>
      {[0, 20, 40, 60, 80].map((v) => <g key={v}><line x1={150} x2={980} y1={y(v)} y2={y(v)} stroke="rgba(244,255,249,0.1)" strokeWidth={2} /><text x={130} y={y(v) + 9} textAnchor="end" fontFamily={FONT.body} fontWeight={700} fontSize={26} fill="rgba(244,255,249,0.55)">{v} %</text></g>)}
      {D.werte.map((w, i) => {
        const x = 240 + i * 250, h = (y(0) - y(w.prozent)) * c(fuell * 1.3 - i * 0.15);
        return <g key={w.jahr}>
          <rect x={x} y={y(0) - h} width={150} height={h} rx={12} fill={F.amber} stroke={F.k} strokeWidth={6} />
          <text x={x + 75} y={y(0) - h - 18} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={38} fill={F.amber} opacity={c(fuell * 2 - 1)}>{w.prozent.toLocaleString('de-DE')} %</text>
          <text x={x + 75} y={BODEN + 2} textAnchor="middle" fontFamily={FONT.body} fontWeight={700} fontSize={30} fill="rgba(244,255,249,0.7)">{w.jahr}</text>
        </g>;
      })}
      <line x1={150} x2={150 + 830 * c(ziel * 1.5)} y1={y(D.ziel_prozent)} y2={y(D.ziel_prozent)} stroke={FARBE.neon} strokeWidth={8} strokeDasharray="26 16" />
      <text x={975} y={y(D.ziel_prozent) - 20} textAnchor="end" fontFamily={FONT.body} fontWeight={900} fontSize={40} fill={FARBE.neon} opacity={c(ziel * 2 - 0.6)}>Ziel {D.ziel_prozent} %</text>
    </svg>
  );
};

export const Short: React.FC = () => {
  const s = useSekunde(), z = zweier(s);
  // Hook: Plastikflasche hüpft in den Automaten (0,25 €), Bierflasche wird mit 0,08 € bewertet
  const hopp = lauf(s, M.fuenf - 0.35, M.fuenf + 0.15, 0, 1);
  const anzeige = s < M.fuenf ? '' : s < M.acht ? '0,25 €' : '0,08 €';
  const rot = s >= M.kein && s < M.brauereien ? 0.4 * rein(s, M.kein, 0.2) * (1 - weg(s, M.brauereien - 0.2, 0.3)) : 0;
  return (
    <AbsoluteFill style={{background: FARBE.nacht}}>
      <Grund s={s} art="leer" abschnitte={ABSCHNITTE} rot={rot} nacht={0.7} eigen={<Kistenberg t={s} licht={1 - rot} />} />

      {/* 0–2: Du bringst deine leeren Flaschen zum Automaten. Für die Plastikflasche gibt's 25 Cent, für die Bierflasche aus Glas nur 8. Dabei ist doch die Glasflasche die gute, oder? */}
      <Szene s={s} ab={0} bis={M.frage}>
        <Zeit s={s} a={M.automat - 0.5} b={M.frage} x={270} g={1.02}><Pfandautomat t={z} anzeige={anzeige} farbe={s < M.acht ? FARBE.neon : F.amber} schluck={s > M.fuenf - 0.3 && s < M.fuenf + 0.4 ? 1 : 0} bon={lauf(s, M.fuenf + 0.2, M.fuenf + 0.8, 0, 1)} bonText="0,25 €" /></Zeit>
        {hopp < 1 && <g transform={`translate(${lauf(s, 0, 0.9, -700, -400, EXPO) + hopp * 670} ${-Math.sin(hopp * Math.PI) * 300 - hopp * 300}) rotate(${hopp * 100}) scale(${1.3 * (1 - hopp * 0.6)})`}><Plastikflasche t={z} laune={0.8} blick={s > M.plastik ? 1 : 0} /></g>}
        <g transform={`translate(${lauf(s, 0.2, 1.1, -700, -140, EXPO)} 0) scale(1.3)`}>
          <Bierflasche t={z} laune={s < M.acht ? 0.5 : s < M.gute ? -0.8 : -0.2} blick={s > M.bier && s < M.gute ? 1 : 0} schein={schwung(z, M.gute)} />
        </g>
        {s > M.oder && <g transform={`translate(-140 ${-680 - Math.abs(Math.sin(z * 5)) * 20}) scale(${schwung(z, M.oder)})`}><text textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={130} fill={F.amber} stroke={F.k} strokeWidth={8} paintOrder="stroke">?</text></g>}
      </Szene>
      <Klang ab={M.automat} n="pop" v={0.22} /><Klang ab={M.fuenf} n="ding" v={0.34} /><Klang ab={M.acht} n="minus" v={0.26} /><Klang ab={M.gute} n="schnipp" v={0.22} />
      <NZ s={s} ab={0} bis={M.fuenf} text="Pfand" unter="deine leeren Flaschen" farbe={FARBE.weiss} />
      <Zahl s={s} ab={M.fuenf + 0.14} bis={M.frage} text="25 ct" unter="Plastik" farbe={FARBE.neon} links={0} breite={540} />
      <Zahl s={s} ab={M.acht} bis={M.frage} text="8 ct" unter="Glas" farbe={F.amber} links={540} breite={540} />

      {/* 3: Aber was hat es damit auf sich? */}
      <Szene s={s} ab={M.frage} bis={M.gesetz}>
        <g transform="translate(-190 0)"><Auf s={s} ab={M.frage + 0.08} g={1.5}><Plastikflasche t={z} laune={0.7} blick={1} /></Auf></g>
        <g transform="translate(190 0)"><Auf s={s} ab={M.frage + 0.16} g={1.5}><Bierflasche t={z} laune={-0.3} blick={-1} /></Auf></g>
      </Szene>
      <NZ s={s} ab={M.frage} bis={M.gesetz} text="Warum?" farbe={FARBE.weiss} />

      {/* 4: Die 25 Cent stehen im Gesetz, und zwar mit Absicht. */}
      <Beleg s={s} ab={M.gesetz} bis={M.pflicht} bild="reels/pfand-25-8/beleg-verpackdg46.png" w={960} h={500} marker={[[392, 326, 522], [32, 380, 170]]} markerAb={M.gesetz + 0.6} markerBis={M.absicht + 0.2} markerHoehe={44} grund="#EEF0F5" />
      <Quelle s={s} ab={M.gesetz + 0.2} bis={M.pflicht} text="§ 46 Abs. 1 Verpackungsrecht-Durchführungsgesetz · gesetze-im-internet.de" />
      <NZ s={s} ab={M.gesetz + 0.1} bis={M.pflicht} text="25 ct" unter="Pflicht für jede Einwegflasche" farbe={FARBE.neon} />
      {/* 5: Als das Pflichtpfand kam, wollte der Staat weniger Müll und mehr Mehrweg. */}
      <Szene s={s} ab={M.pflicht} bis={M.kaution0}>
        <Zeit s={s} a={M.pflicht + 0.15} b={M.kaution0} x={-250} g={1.35}><Muelltonne voll={1 - lauf(s, M.muell - 0.1, M.muell + 0.5, 0, 0.85)} deckel={1 - lauf(s, M.muell + 0.2, M.muell + 0.6, 0, 1, EXPO)} /></Zeit>
        <Zeit s={s} a={M.pflicht + 0.3} b={M.kaution0} x={250} g={1.2}><Bierkasten flaschen={Math.round(lauf(s, M.mehrweg - 0.2, M.mehrweg + 0.5, 4, 20))} /></Zeit>
      </Szene>
      <Klang ab={M.muell + 0.4} n="tick" v={0.2} /><Klang ab={M.mehrweg + 0.2} n="pop" v={0.24} />
      <NZ s={s} ab={M.pflicht} bis={M.mehrweg - 0.1} text="weniger Müll" farbe={ROT_F} />
      <NZ s={s} ab={M.mehrweg - 0.1} bis={M.kaution0} text="mehr Mehrweg" farbe={FARBE.neon} />
      <Quelle s={s} ab={M.pflicht} bis={M.kaution0} text="Pflichtpfand seit 2003 · bpb, „10 Jahre Dosenpfand“" />
      {/* 6: Deshalb zahlst du für die Plastikflasche erst mal einen Vierteleuro drauf, wie eine Kaution. */}
      <Szene s={s} ab={M.kaution0} bis={M.bier2}>
        <Auf s={s} ab={M.kaution0 + 0.1} g={1.65}><Plastikflasche t={z} laune={s < M.kaution ? 0.2 : 0.6} schloss={schwung(z, M.viertel)} wackel={s > M.viertel && s < M.viertel + 0.4 ? 1 : 0} /></Auf>
      </Szene>
      <Klang ab={M.viertel} n="stempel" v={0.45} />
      <NZ s={s} ab={M.kaution0 + 0.1} bis={M.bier2} text="Kaution" unter="25 ct zurück, wenn du sie abgibst" farbe={F.amber} />

      {/* 7–8: Und die Bierflasche? Für sie gibt es gar kein solches Gesetz. Ihre acht Cent haben die Brauereien beim Umstieg auf den Euro selbst festgelegt. */}
      <Szene s={s} ab={M.bier2} bis={M.chart}>
        <g transform={`translate(0 0) scale(${lauf(s, M.brauereien - 0.3, M.brauereien + 0.3, 1.55, 1.05, EXPO)})`}><Auf s={s} ab={M.bier2 + 0.1}><Bierflasche t={z} laune={s < M.kein ? 0.3 : s < M.festgelegt ? -0.5 : 0.2} blick={s > M.brauereien ? -1 : 0} /></Auf></g>
        {s > M.kein && s < M.brauereien && <g transform={`translate(250 -430) scale(${schwung(z, M.kein)})`}><text textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={150} fill={ROT_F} stroke={F.k} strokeWidth={8} paintOrder="stroke">§</text><path d="M-70 -110 L70 20" stroke={ROT_F} strokeWidth={16} strokeLinecap="round" /></g>}
        <Zeit s={s} a={M.brauereien - 0.1} b={M.chart} x={-320} g={0.85}><Brauerei t={z} schild={s < M.festgelegt - 0.2 ? '' : '8 ct'} /></Zeit>
        <Zeit s={s} a={M.brauereien + 0.05} b={M.chart} x={320} g={0.85}><Brauerei t={z + 1} schild={s < M.festgelegt - 0.2 ? '' : '8 ct'} dach={F.br1} /></Zeit>
        {s > M.euro - 0.2 && <g transform="translate(0 -560) scale(0.45)"><Handschlag t={z} druck={lauf(s, M.euro - 0.2, M.festgelegt, 0, 1, EXPO)} schuettel={c((s - M.festgelegt) * 2)} /></g>}
      </Szene>
      <Klang ab={M.kein} n="minus" v={0.26} /><Klang ab={M.festgelegt} n="stempel" v={0.42} />
      <NZ s={s} ab={M.bier2 + 0.1} bis={M.brauereien} text="kein Gesetz" unter="fürs Pfand auf Mehrwegflaschen" farbe={ROT_F} />
      <NZ s={s} ab={M.brauereien} bis={M.chart} text="8 ct" unter="Absprache der Brauereien, seit dem Euro" farbe={F.amber} />
      <Quelle s={s} ab={M.bier2 + 0.2} bis={M.chart} text="Verbraucherzentrale, Stand 21.04.2026 · Verband Private Brauereien" />

      {/* 9–10: Und hat das hohe Pfand geklappt? Nur halb. Das Gesetz will siebzig Prozent …, geschafft ist knapp die Hälfte davon. */}
      <Mehrweg s={s} ab={M.chart} bis={M.dich} fuell={lauf(s, M.halb - 0.3, M.halb + 0.6, 0, 1)} ziel={lauf(s, M.siebzig - 0.3, M.siebzig + 0.5, 0, 1)} />
      <Klang ab={M.siebzig} n="whoosh" v={0.22} /><Klang ab={M.haelfte} n="minus" v={0.26} />
      <NZ s={s} ab={M.chart + 0.1} bis={M.siebzig - 0.1} text={s < M.halb ? 'geklappt?' : 'Nur halb.'} farbe={s < M.halb ? FARBE.weiss : ROT_F} />
      <NZ s={s} ab={M.siebzig - 0.1} bis={M.haelfte - 0.1} text="70 %" unter="Ziel: Getränke in Mehrweg" farbe={FARBE.neon} />
      <NZ s={s} ab={M.haelfte - 0.1} bis={M.dich} text="34,5 %" unter="geschafft 2024" farbe={F.amber} />
      <Quelle s={s} ab={M.chart + 0.2} bis={M.dich} text="Umweltbundesamt 2026 · Anteil aller Getränke in Mehrweg · Ziel: § 44 VerpackDG" />

      {/* 11–12: Das heißt für dich: Die Plastikflasche muss jeder größere Supermarkt zurücknehmen … Für die Bierflasche gilt das nicht, die meisten nehmen sie trotzdem, wenn sie die Marke führen. */}
      <Szene s={s} ab={M.dich} bis={M.ende}>
        <Zeit s={s} a={M.dich + 0.15} b={M.ende} x={160} g={1.0}><Laden t={z} tuer={s < M.glas ? lauf(s, M.zurueck - 0.3, M.zurueck + 0.2, 0, 1, EXPO) : lauf(s, M.trotzdem - 0.3, M.trotzdem + 0.2, 0, 1, EXPO)} schild={s < M.glas ? 'PFAND' : 'UNSERE MARKEN'} pulli={false} /></Zeit>
        {s < M.glas + 0.3 && <g transform={`translate(${lauf(s, M.zurueck - 0.2, M.egal, -380, 60)} ${-Math.abs(Math.sin(z * 9)) * 20 * (s > M.zurueck - 0.2 && s < M.egal ? 1 : 0)}) scale(${1.05 * (1 - lauf(s, M.egal - 0.2, M.egal + 0.1, 0, 1))})`}><Plastikflasche t={z} laune={0.9} blick={1} /></g>}
        {s > M.glas - 0.1 && <g transform={`translate(${lauf(s, M.trotzdem - 0.2, M.marke + 0.2, -380, 60)} ${-Math.abs(Math.sin(z * 9)) * 20 * (s > M.trotzdem - 0.2 && s < M.marke ? 1 : 0)}) scale(${1.0 * schwung(z, M.glas)})`}><Bierflasche t={z} laune={s < M.trotzdem ? -0.3 : 0.8} blick={1} /></g>}
      </Szene>
      <Klang ab={M.zurueck} n="ding" v={0.3} /><Klang ab={M.trotzdem} n="pop" v={0.24} />
      <NZ s={s} ab={M.dich + 0.1} bis={M.glas} text="Pflicht" unter="jeder Laden ab 200 m², der Plastikflaschen verkauft" farbe={FARBE.neon} />
      <NZ s={s} ab={M.glas} bis={M.ende} text="freiwillig" unter="meist, wenn er die Marke führt" farbe={F.amber} />
      <Quelle s={s} ab={M.dich + 0.2} bis={M.ende} text="§ 46 Abs. 2 VerpackDG · Verbraucherzentrale" />

      {/* 13–15: Die acht Cent sind also kein Urteil über die Flasche. Die Glasflasche ist die gute. Nur ihr Pfand hat seit dem Euro keiner angefasst. Folge finanzneo für mehr. */}
      <Szene s={s} ab={M.ende} bis={99}>
        <Zeit s={s} a={M.ende + 0.15} b={99} x={240} g={1.02}><Pfandautomat t={z} anzeige="0,08 €" farbe={F.amber} netz={lauf(s, M.angefasst - 0.4, M.angefasst + 0.4, 0, 1)} /></Zeit>
        <g transform="translate(-250 0)"><Auf s={s} ab={M.ende + 0.1} g={1.45}><Bierflasche t={z} laune={s < M.urteil ? 0 : 0.9} blick={s > M.angefasst ? 1 : 0} schein={schwung(z, M.gute2)} /></Auf></g>
      </Szene>
      <Klang ab={M.gute2} n="ding" v={0.32} /><Klang ab={M.angefasst} n="schnipp" v={0.22} /><Klang ab={M.folge} n="stempel" v={0.3} />
      <NZ s={s} ab={M.ende + 0.1} bis={M.gute2 - 0.1} text="kein Urteil" unter="über die Glasflasche" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.gute2 - 0.1} bis={M.folge} text="8 ct" unter="seit dem Euro nicht erhöht" farbe={F.amber} />

      <Linie s={s} rot={rot} hebung={(x) => (s >= M.kein && s < M.kein + 0.6 ? Math.max(0, 60 - Math.abs(x - 540) * 0.3) * Math.sin((s - M.kein) * 40) * Math.exp(-(s - M.kein) * 6) : 0)} />
      <Titel s={s} kapitel={KAPITEL} /><Untertitel s={s} worte={Z.worte} gruen={GRUEN} rot={ROT} ersatz={ERSATZ} /><Zeichen s={s} />
      <Tonspur ordner="reels/pfand-25-8" worte={Z.worte} />
      {ABSCHNITTE.map((a) => <Klang key={a} ab={a} n="whoosh" v={0.22} />)}
    </AbsoluteFill>
  );
};

export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: FARBE.nacht}}>
    <Grund s={3} art="leer" nacht={0.7} eigen={<Kistenberg t={3} />} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform={`translate(330 ${BODEN}) scale(1.15)`}><Plastikflasche t={1} laune={0.9} /></g>
      <g transform={`translate(750 ${BODEN}) scale(1.15)`}><Bierflasche t={1} laune={-0.7} schein={1} /></g>
      <text x={330} y={BODEN - 490} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={150} fill={FARBE.neon} stroke={F.k} strokeWidth={10} paintOrder="stroke">25</text>
      <text x={750} y={BODEN - 580} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={150} fill={F.amber} stroke={F.k} strokeWidth={10} paintOrder="stroke">8</text>
      <path d={`M0 ${BODEN}H1080`} stroke={FARBE.neon} strokeWidth={11} />
    </svg>
    <div style={{position: 'absolute', left: 70, right: 40, top: 200, fontFamily: FONT.body, fontWeight: 900, fontSize: 118, lineHeight: 1.06, letterSpacing: '-0.045em', color: FARBE.weiss}}>
      Pfand:<br /><span style={{color: FARBE.neon}}>Warum 25</span><br /><span style={{color: F.amber}}>und nur 8?</span>
    </div>
  </AbsoluteFill>
);
