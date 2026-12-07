import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import {FONT} from '../../../src/brand/fonts';
import {Auf, Beleg, BODEN, c, EXPO, FARBE, Grund, Kapitel, Klang, lauf, Linie, Quelle, rein, schwung, Szene, Timing, Titel, Tonspur, Untertitel, useSekunde, weg, Zahl, Zeichen, zeiten, zweier} from '../../../src/shorts/kern';
import {Auto, Brief, F, Kalender, Muenze} from '../../../src/shorts/motive';
import {Briefkasten, Buero, Feuerwerk, Finanzamt, FO, Formular, Silvesterstadt, SteuerLaptop} from './Zeichnungen';

// SHORT „Steuererklärung 2022: nur noch bis Silvester“ (07.12.2026). Stil Mix 2D, Skript „Präzise und direkt“. Fakten: ./quellen.md
// Regel: Musst du keine Steuererklärung abgeben, darfst du sie freiwillig bis zu vier Jahre später einreichen, für 2022 bis 31.12.2026.
// Durchlaufend: die Steuererklärung 2022 als Blatt mit Gesicht, verstaubt, und das Finanzamt mit deinem Geld im Tresor.
// Signatur: Lohnsteuer fliegt Monat für Monat als Münze vom Arbeitgeber in den Tresor; das Formular steigt die Jahrestreppe 2022 → 2026
// hoch, oben fällt das Gitter vor den Tresor; der Brief an Silvester prallt am Gitter ab, der Laptop schafft es um 23:59.
// Hintergrund: Altstadt in der Silvesternacht mit Rathausuhr, die auf Mitternacht zugeht. Übergang: Kalenderblatt reißt ab.
const {t, frames} = zeiten(Z as Timing);
export const FRAMES = frames;

const M = {
  silvester0: t(0, 'silvester'), danach1: t(1), finanzamt1: t(1, 'finanzamt'), weg1: t(1, 'weg'),
  frage: t(2) - 0.2,
  bsp0: t(3) - 0.2, angestellt: t(3, 'angestellt'), auto3: t(3, 'auto'), arbeit3: t(3, 'arbeit'),
  lohn0: t(4), monat4: t(4, 'monat'), lohnsteuer4: t(4, 'lohnsteuer'), fahrten4: t(4, 'fahrten'), kennt: t(4, 'kennt'),
  senken: t(5), steuer5: t(5, 'steuererklärung'), angibst: t(5, 'angibst'),
  nie6: t(6, 'nie'), viel6: t(6, 'viel'),
  regel0: t(7) - 0.2, regel7: t(7, 'regel'),
  musst8: t(8), freiwillig: t(8, 'freiwillig'), vier8: t(8, 'vier'), einreichen: t(8, 'einreichen'),
  heisst9: t(9), dezember9: t(9, 'dezember'), jahr9: t(9, 'zweitausendsechsundzwanzig'),
  danach10: t(10), nichts10: t(10, 'nichts'),
  lohnt0: t(11) - 0.2, neun: t(12, 'neun'), zurueck12: t(12, 'zurückbekommen'),
  schnitt: t(13), euro13: t(13, 'tausendzweihundertvierzig'),
  haken0: t(14) - 0.2, ankommt: t(14, 'ankommt'), abschickst: t(14, 'abschickst'),
  brief15: t(15), einwirfst: t(15, 'einwirfst'), spaet: t(15, 'spät'),
  online: t(16), mitternacht: t(16, 'mitternacht'), konto16: t(16, 'neues'), brief16: t(16, 'brief'),
  tipp0: t(17) - 0.2, melde: t(17, 'melde'), elster17: t(17, 'elster'), zeit17: t(17, 'zeit'),
  ende0: t(18) - 0.15, holen: t(18, 'holen'), folge: t(19) - 0.1,
};
const ABSCHNITTE = [M.bsp0, M.regel0, M.lohnt0, M.haken0, M.tipp0];
const KAPITEL: Kapitel[] = [
  {ab: -1, a: 'Steuererklärung', b: 'für 2022'},
  {ab: M.bsp0, a: 'Ein Beispiel:', b: 'mit dem Auto zur Arbeit'},
  {ab: M.regel0, a: 'Die Regel', b: 'im Gesetz'},
  {ab: M.lohnt0, a: 'Lohnt sich', b: 'das?'},
  {ab: M.haken0, a: 'Jetzt kommt', b: 'der Haken'},
  {ab: M.tipp0, a: 'Steuer 2022:', b: 'So gehst du vor'},
];
const GRUEN = ['zurückbekommen', 'zurückzahlen', 'lohnt', 'elster', 'freiwillig', 'holen', 'geld', 'regel'];
const ROT = ['weg', 'spät', 'nie', 'nichts', 'viel'];
const ERSATZ: Record<string, string> = {zweitausendzweiundzwanzig: '2022', zweitausendsechsundzwanzig: '2026', einunddreißigsten: '31.', tausendzweihundertvierzig: '1.240', neun: '9', zehn: '10', vier: '4'};
const ROT_F = FARBE.rot;

const NZ: React.FC<React.ComponentProps<typeof Zahl>> = (p) => <Zahl {...p} ab={p.ab > 0.5 ? p.ab + 0.14 : p.ab} />;
const Zeit: React.FC<{s: number; a: number; b: number; x?: number; g?: number; children: React.ReactNode}> = ({s, a, b, x = 0, g = 1, children}) => {
  if (s < a || s > b + 0.2) return null;
  const r = weg(s, b, 0.18);
  return <g transform={`translate(${x} 0) scale(${1 - r})`}><Auf s={s} ab={a} g={g}>{children}</Auf></g>;
};
/** Stempel quer über ein Motiv */
const Stempel: React.FC<{k: number; text: string; farbe: string}> = ({k, text, farbe}) => k <= 0.01 ? null : (
  <g transform={`rotate(-12) scale(${1 + (1 - k) * 0.8})`} opacity={c(k * 2)}>
    <rect x={-170} y={-46} width={340} height={92} rx={12} fill="none" stroke={farbe} strokeWidth={10} />
    <text y={20} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={56} fill={farbe} letterSpacing="0.04em">{text}</text>
  </g>
);
/** Übergang: Kalenderblatt reißt beim Abschnittswechsel über die Bühne ab */
const Abriss: React.FC<{s: number; ab: number}> = ({s, ab}) => {
  const k = lauf(s, ab - 0.05, ab + 0.45, 0, 1, EXPO);
  if (k <= 0.001 || k >= 0.999) return null;
  const zack = new Array(19).fill(0).map((_, i) => `L${1080 - i * 60} ${740 + (i % 2) * 22}`).join(' ');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', clipPath: `inset(${600}px 0 ${1920 - BODEN}px 0)`}}>
      <g transform={`translate(${k * 300} ${-k * 900}) rotate(${-k * 14} 540 1340)`} opacity={1 - c((k - 0.7) * 3.3)}>
        <path d={`M0 1340 H1080 V740 ${zack} L0 740 Z`} fill={FO.papier} stroke={F.k} strokeWidth={6} />
        <path d="M0 740 H1080 V800 H0 Z" fill={FARBE.rot} opacity={0.85} />
      </g>
    </svg>
  );
};

export const Short: React.FC = () => {
  const s = useSekunde(), z = zweier(s);
  const rot = s >= M.weg1 - 0.1 && s < M.frage ? 0.3 * rein(s, M.weg1 - 0.1, 0.3) : s >= M.spaet - 0.1 && s < M.online ? 0.3 * rein(s, M.spaet - 0.1, 0.3) : 0;
  const uhr = lauf(s, 0, M.folge, 40, 0.5);
  return (
    <AbsoluteFill style={{background: FARBE.nacht}}>
      <Grund s={s} art="leer" abschnitte={ABSCHNITTE} rot={rot} nacht={0.8} eigen={<Silvesterstadt t={s} uhr={uhr} feuer={s > M.mitternacht - 0.2 && s < M.tipp0 ? 1 : 0.35} />} />

      {/* 0–2: Deine Steuererklärung für 2022 kannst du nur noch bis Silvester abgeben. Danach ist das Geld, das dir das Finanzamt zurückzahlen müsste, für immer weg. Aber was hat es damit auf sich? */}
      <Szene s={s} ab={0} bis={M.bsp0}>
        <Zeit s={s} a={0.1} b={M.bsp0} x={-280} g={1.2}><Formular t={z} staub={0.8} laune={s > M.weg1 ? -0.6 : 0.1} schreck={s > M.weg1 - 0.1 && s < M.frage ? 1 : 0} blick={s > M.danach1 ? 1 : 0} huepf={lauf(s, M.frage, M.frage + 0.5, 0, 1)} /></Zeit>
        {s < M.danach1 + 0.3 && <Zeit s={s} a={M.silvester0 - 0.4} b={M.danach1 + 0.1} x={270} g={1.3}><Kalender tag={s < M.silvester0 ? 7 : 31} blatt={lauf(s, M.silvester0 - 0.3, M.silvester0, 0, 1)} monat="DEZ" rot={s > M.silvester0} /></Zeit>}
        <Zeit s={s} a={M.danach1 + 0.1} b={M.bsp0} x={235} g={0.88}><Finanzamt t={z} laune={0.3} blick={-1} geld={0.85} gitter={lauf(s, M.weg1 - 0.2, M.weg1 + 0.2, 0, 1, EXPO)} /></Zeit>
      </Szene>
      <Klang ab={0.15} n="pop" v={0.22} /><Klang ab={M.silvester0} n="schnipp" v={0.26} /><Klang ab={M.finanzamt1} n="pop" v={0.22} /><Klang ab={M.weg1} n="stempel" v={0.4} /><Klang ab={M.frage} n="tick" v={0.2} />
      <NZ s={s} ab={0} bis={M.danach1 - 0.1} text="bis Silvester" unter="Steuererklärung für 2022" farbe={F.amber} />
      <NZ s={s} ab={M.danach1 - 0.1} bis={M.bsp0} text="dann weg" unter="dein Geld beim Finanzamt" farbe={ROT_F} />

      {/* 3–6: Beispiel: angestellt, mit dem Auto zur Arbeit. Arbeitgeber zieht Lohnsteuer ab, kennt die Fahrten nicht. Die senken die Steuer nur mit Steuererklärung. Nie gemacht, also wohl zu viel bezahlt. */}
      <Szene s={s} ab={M.bsp0} bis={M.regel0}>
        <Zeit s={s} a={M.bsp0 + 0.15} b={M.senken - 0.25} x={310} g={0.95}><Buero t={z} laune={0.4} blick={-1} frage={c(schwung(z, M.fahrten4 + 0.1)) * (s < M.senken ? 1 : 0)} /></Zeit>
        {s < M.lohn0 + 0.6 && (() => { const k = ((s - M.bsp0) * 0.55) % 1; return <g transform={`translate(${-560 + k * 820} 0) scale(0.78)`} opacity={s > M.lohn0 + 0.3 ? 1 - c((s - M.lohn0 - 0.3) * 4) : 1}><Auto t={z} fahrt={1} licht={0.6} /></g>; })()}
        <Zeit s={s} a={M.lohn0 - 0.1} b={M.regel0} x={-285} g={0.7}><Finanzamt t={z} laune={0.5} blick={1} geld={lauf(s, M.monat4, M.kennt, 0.15, 0.85) - (s > M.viel6 ? 0 : 0)} /></Zeit>
        {s > M.monat4 - 0.1 && s < M.senken && new Array(12).fill(0).map((_, i) => { const a = M.monat4 + i * 0.16, k = lauf(s, a, a + 0.55, 0, 1, EXPO); return k > 0.01 && k < 0.99 ? <g key={i} transform={`translate(${310 - k * 595} ${-520 - Math.sin(k * Math.PI) * 220 + k * 260}) rotate(${k * 360})`}><Muenze r={40} /></g> : null; })}
        {s > M.senken - 0.2 && <Zeit s={s} a={M.senken - 0.1} b={M.regel0} x={270} g={0.88}><Formular t={z} staub={lauf(s, M.nie6 - 0.2, M.nie6 + 0.4, 0, 0.9)} haken={s < M.nie6 ? lauf(s, M.steuer5, M.angibst + 0.3, 0, 1) : 0} laune={s > M.nie6 ? -0.5 : 0.7} blick={-1} /></Zeit>}
        {s > M.angibst - 0.2 && s < M.nie6 + 0.3 && (() => { const k = lauf(s, M.angibst - 0.1, M.angibst + 0.5, 0, 1, EXPO), r = lauf(s, M.nie6, M.nie6 + 0.3, 0, 1, EXPO); return <g transform={`translate(${-285 + k * 555 - r * 555} ${-460 - Math.sin(k * Math.PI) * 160})`}><Muenze r={46} /></g>; })()}
        {s > M.viel6 - 0.1 && <g transform="translate(-285 -300) scale(0.95)"><Stempel k={rein(s, M.viel6 - 0.1, 0.25)} text="ZU VIEL" farbe={FARBE.rot} /></g>}
      </Szene>
      <Klang ab={M.auto3} n="whoosh" v={0.2} /><Klang ab={M.lohnsteuer4} n="ding" v={0.24} /><Klang ab={M.fahrten4 + 0.1} n="pop" v={0.22} /><Klang ab={M.angibst} n="ding" v={0.3} /><Klang ab={M.nie6} n="minus" v={0.28} /><Klang ab={M.viel6} n="stempel" v={0.4} />
      <NZ s={s} ab={M.bsp0 + 0.1} bis={M.lohn0 - 0.1} text="jeden Tag" unter="mit dem Auto zur Arbeit" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.lohn0 - 0.1} bis={M.fahrten4 - 0.1} text="Lohnsteuer" unter="jeden Monat abgezogen" farbe={F.amber} />
      <NZ s={s} ab={M.fahrten4 - 0.1} bis={M.senken - 0.1} text="Fahrten?" unter="kennt dein Arbeitgeber nicht" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.senken - 0.1} bis={M.nie6 - 0.1} text="nur mit Erklärung" unter="senken die Fahrten deine Steuer" farbe={FARBE.neon} />
      <NZ s={s} ab={M.nie6 - 0.1} bis={M.regel0} text="zu viel bezahlt" unter="wahrscheinlich, ohne Erklärung" farbe={ROT_F} />

      {/* 7–10: Regel: freiwillig bis zu vier Jahre später, für 2022 bis 31.12.2026. Danach keine Festsetzung, keine Erstattung. */}
      <Beleg s={s} ab={M.regel0} bis={M.heisst9 - 0.1} bild="reels/steuer-2022/beleg-ao169.png" w={960} h={612} marker={[[136, 352, 160]]} markerAb={M.vier8 - 0.1} markerBis={M.vier8 + 0.4} markerHoehe={36} />
      <Szene s={s} ab={M.heisst9 - 0.1} bis={M.lohnt0}>
        {(() => {
          const stufe = lauf(s, M.heisst9 + 0.1, M.jahr9 + 0.2, 0, 4);
          const fx = (i: number) => -450 + i * 140, fy = (i: number) => -40 - i * 85;
          const i0 = Math.floor(stufe), f = stufe - i0, x = fx(i0) + (fx(i0 + 1) - fx(i0)) * f, y = fy(i0) + (fy(i0 + 1) - fy(i0)) * f - Math.sin(f * Math.PI) * 60;
          return <>
            {[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={1 - c((s - M.danach10 + 0.25) * 4)}>
              <rect x={fx(i) - 70} y={fy(i) - 0} width={140} height={-fy(i) + 2} fill={i === 4 ? FARBE.rot : '#1A5A40'} opacity={i === 4 ? 0.85 : 1} stroke={F.k} strokeWidth={5} />
              <text x={fx(i)} y={fy(i) + 32} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={34} fill={i === 0 ? F.amberH : FARBE.weiss}>{2022 + i}</text>
            </g>)}
            {s < M.danach10 + 0.2 && <g transform={`translate(${s > M.danach10 ? x : x} ${y - (i0 === 0 && f === 0 ? 0 : 0)}) scale(0.52)`}><Formular t={z} laune={0.8} blick={1} huepf={0} /></g>}
            <Zeit s={s} a={M.dezember9 - 0.3} b={M.lohnt0} x={370} g={0.62}><g transform="translate(0 -360)"><Kalender tag={31} monat="DEZ 2026" rot /></g></Zeit>
            {s > M.danach10 - 0.3 && <Zeit s={s} a={M.danach10 - 0.2} b={M.lohnt0} x={-150} g={0.8}><Finanzamt t={z} laune={-0.3} blick={1} geld={0.85} gitter={lauf(s, M.nichts10 - 0.2, M.nichts10 + 0.2, 0, 1, EXPO)} /></Zeit>}
          </>;
        })()}
      </Szene>
      <Klang ab={M.regel7} n="tick" v={0.22} /><Klang ab={M.vier8} n="ding" v={0.3} />{[0, 1, 2, 3].map((i) => <Klang key={i} ab={lauf(i / 4, 0, 1, M.heisst9 + 0.1, M.jahr9 + 0.2)} n="pop" v={0.18} />)}<Klang ab={M.dezember9} n="stempel" v={0.34} /><Klang ab={M.nichts10} n="minus" v={0.3} />
      <NZ s={s} ab={M.regel0 + 0.1} bis={M.vier8 - 0.1} text="freiwillig" unter="wenn du nicht abgeben musst" farbe={FARBE.neon} />
      <NZ s={s} ab={M.vier8 - 0.1} bis={M.heisst9 - 0.1} text="4 Jahre" unter="später einreichen erlaubt" farbe={FARBE.neon} />
      <NZ s={s} ab={M.heisst9 - 0.1} bis={M.danach10 - 0.1} text="31.12.2026" unter="Frist für 2022" farbe={F.amber} />
      <NZ s={s} ab={M.danach10 - 0.1} bis={M.lohnt0} text="keine Erstattung" unter="nach der Frist" farbe={ROT_F} />
      <Quelle s={s} ab={M.regel0 + 0.2} bis={M.lohnt0} text="§ 46 Abs. 2 Nr. 8 EStG · § 169 Abs. 2 AO · gesetze-im-internet.de" />

      {/* 11–13: Und das lohnt sich meistens. Für 2022 bekamen fast neun von zehn Geld zurück. Im Schnitt 1.240 Euro. */}
      <Szene s={s} ab={M.lohnt0} bis={M.schnitt - 0.1}>
        {new Array(10).fill(0).map((_, i) => {
          const x = -430 + (i % 5) * 200, reihe = Math.floor(i / 5), y = reihe ? 0 : -340, a = M.lohnt0 + 0.2 + i * 0.07, geld = i !== 7 && s > M.neun - 0.1 + i * 0.05;
          return <g key={i} transform={`translate(${x + reihe * 40} ${y})`}>
            <Auf s={s} ab={a} g={0.42}><Formular t={z + i * 0.4} laune={geld ? 0.9 : -0.2} blick={0} /></Auf>
            {geld && <g transform={`translate(${75} ${-170 - schwung(z, M.neun - 0.1 + i * 0.05) * 20})`}><Muenze r={34} /></g>}
          </g>;
        })}
      </Szene>
      <Beleg s={s} ab={M.schnitt - 0.1} bis={M.haken0} bild="reels/steuer-2022/beleg-destatis.png" w={960} h={352} marker={[[578, 166, 252], [468, 300, 206]]} markerAb={M.schnitt} markerBis={M.euro13 + 0.6} markerHoehe={34} />
      <Klang ab={M.neun} n="ding" v={0.3} /><Klang ab={M.euro13} n="ding" v={0.34} />
      <NZ s={s} ab={M.lohnt0 + 0.1} bis={M.neun - 0.1} text="lohnt sich" unter="meistens" farbe={FARBE.neon} />
      <NZ s={s} ab={M.neun - 0.1} bis={M.schnitt - 0.1} text="9 von 10" unter="bekamen für 2022 Geld zurück" farbe={FARBE.neon} />
      <NZ s={s} ab={M.schnitt - 0.1} bis={M.haken0} text="1.240 €" unter="im Schnitt zurück" farbe={F.amber} />
      <Quelle s={s} ab={M.lohnt0 + 0.2} bis={M.haken0} text="Statistisches Bundesamt, 10.06.2026 · 13,2 von 15,2 Mio. Veranlagten, Steuerjahr 2022" />

      {/* 14–16: Haken: Eingang zählt, nicht Abschicken. Brief an Silvester zu spät. Online mit Elster bis Mitternacht, aber neues Konto: Code per Brief. */}
      <Szene s={s} ab={M.haken0} bis={M.tipp0}>
        {s < M.online + 0.3 && <>
          <Zeit s={s} a={M.haken0 + 0.15} b={M.online + 0.1} x={-330} g={1.1}><Briefkasten t={z} einwurf={lauf(s, M.einwirfst - 0.3, M.einwirfst + 0.2, 0, 1)} /></Zeit>
          <Zeit s={s} a={M.haken0 + 0.25} b={M.online + 0.1} x={235} g={0.82}><Finanzamt t={z} laune={s > M.spaet ? -0.4 : 0.2} blick={-1} geld={0.85} gitter={lauf(s, M.spaet - 0.5, M.spaet - 0.1, 0, 1, EXPO)} /></Zeit>
          {s > M.einwirfst + 0.1 && s < M.online + 0.1 && (() => { const k = lauf(s, M.einwirfst + 0.1, M.spaet - 0.05, 0, 1), r = lauf(s, M.spaet - 0.05, M.spaet + 0.4, 0, 1, EXPO); return <g transform={`translate(${-330 + k * 470 - r * 180} ${-Math.sin(r * Math.PI) * 140}) scale(0.72) rotate(${-r * 20})`}><Brief t={z} betrag="2022" lauf={k < 1 ? 1 : 0} laune={s > M.spaet ? -0.7 : 0.5} blick={1} /></g>; })()}
          {s > M.spaet - 0.1 && <g transform="translate(180 -540) scale(0.95)"><Stempel k={rein(s, M.spaet - 0.1, 0.25)} text="ZU SPÄT" farbe={FARBE.rot} /></g>}
        </>}
        {s > M.online - 0.2 && <>
          <Zeit s={s} a={M.online} b={M.tipp0} x={-130} g={1.08}><SteuerLaptop t={z} titel="Elster" uhr={s < M.mitternacht ? '23:58' : '23:59'} fortschritt={lauf(s, M.online + 0.2, M.mitternacht, 0, 1)} fertig={lauf(s, M.mitternacht, M.mitternacht + 0.3, 0, 1)} /></Zeit>
          {s > M.mitternacht && <g transform="translate(-130 -600)"><Feuerwerk k={lauf(s, M.mitternacht, M.mitternacht + 1.4, 0, 1)} farbe={FARBE.neon} r={150} /></g>}
          {s > M.konto16 - 0.3 && <g transform={`translate(${lauf(s, M.konto16 - 0.3, M.tipp0, 640, 330)} 0) scale(0.85)`}><Brief t={z} betrag="CODE" lauf={1} laune={0.4} blick={-1} /></g>}
        </>}
      </Szene>
      <Klang ab={M.ankommt} n="tick" v={0.22} /><Klang ab={M.einwirfst} n="pop" v={0.24} /><Klang ab={M.spaet - 0.3} n="minus" v={0.3} /><Klang ab={M.spaet} n="stempel" v={0.42} /><Klang ab={M.online + 0.1} n="whoosh" v={0.22} /><Klang ab={M.mitternacht} n="ding" v={0.34} /><Klang ab={M.brief16} n="tick" v={0.2} />
      <NZ s={s} ab={M.haken0 + 0.1} bis={M.brief15 - 0.1} text="Eingang zählt" unter="nicht das Abschicken" farbe={F.amber} />
      <NZ s={s} ab={M.brief15 - 0.1} bis={M.online - 0.1} text="zu spät" unter="Brief an Silvester eingeworfen" farbe={ROT_F} />
      <NZ s={s} ab={M.online - 0.1} bis={M.konto16 - 0.1} text="bis 24 Uhr" unter="online mit Elster" farbe={FARBE.neon} />
      <NZ s={s} ab={M.konto16 - 0.1} bis={M.tipp0} text="Code per Post" unter="für ein neues Elster-Konto" farbe={F.amber} />
      <Quelle s={s} ab={M.haken0 + 0.2} bis={M.tipp0} text="maßgeblich ist der Eingang beim Finanzamt bis 31.12.2026, 24 Uhr" />

      {/* 17: Melde dich heute bei Elster an und mach deine Steuererklärung für 2022, solange noch Zeit ist. */}
      <Szene s={s} ab={M.tipp0} bis={M.ende0}>
        <Zeit s={s} a={M.tipp0 + 0.15} b={M.ende0} x={150} g={1.12}><SteuerLaptop t={z} titel="Elster" knopf="Anmelden" fortschritt={lauf(s, M.elster17, M.zeit17, 0, 1)} fertig={lauf(s, M.zeit17, M.zeit17 + 0.3, 0, 1)} /></Zeit>
        {(() => { const k = lauf(s, M.melde, M.zeit17 - 0.2, 0, 1, EXPO); return <g transform={`translate(${-310 + k * 430} ${-Math.sin(k * Math.PI) * 280 - k * 260}) scale(${0.75 - k * 0.5})`} opacity={1 - c((k - 0.85) * 7)}><Formular t={z} laune={0.9} blick={1} huepf={lauf(s, M.tipp0 + 0.3, M.melde, 0, 1)} /></g>; })()}
      </Szene>
      <Klang ab={M.melde} n="whoosh" v={0.24} /><Klang ab={M.zeit17} n="ding" v={0.34} />
      <NZ s={s} ab={M.tipp0 + 0.1} bis={M.ende0} text="heute anmelden" unter="Elster, dann Erklärung für 2022" farbe={FARBE.neon} />

      {/* 18–19: Das Finanzamt hat dein Geld. || Holen musst du es dir selbst. Folge finanzneo für mehr. */}
      <Szene s={s} ab={M.ende0} bis={99}>
        <Zeit s={s} a={M.ende0 + 0.1} b={99} x={220} g={0.9}><Finanzamt t={z} laune={0.3} blick={-1} geld={s < M.holen ? 0.85 : 0.85 - lauf(s, M.holen, M.holen + 1.2, 0, 0.6)} tuer={lauf(s, M.holen - 0.4, M.holen, 0, 1)} /></Zeit>
        <Zeit s={s} a={M.ende0 + 0.2} b={99} x={-310} g={1.05}><Formular t={z} laune={s > M.holen ? 1 : 0.3} blick={1} huepf={lauf(s, M.holen + 0.2, M.holen + 0.7, 0, 1)} /></Zeit>
        {s > M.holen && [0, 1, 2, 3].map((i) => { const k = lauf(s, M.holen + i * 0.15, M.holen + 0.7 + i * 0.15, 0, 1, EXPO); return <g key={i} transform={`translate(${220 - k * 520} ${-240 - Math.sin(k * Math.PI) * 280 - i * 30}) rotate(${k * 360})`} opacity={1 - c((k - 0.9) * 10)}><Muenze r={44} /></g>; })}
      </Szene>
      <Klang ab={M.ende0 + 0.2} n="pop" v={0.22} /><Klang ab={M.holen} n="ding" v={0.34} /><Klang ab={M.folge} n="stempel" v={0.3} />
      <NZ s={s} ab={M.ende0 + 0.1} bis={M.holen - 0.1} text="dein Geld" unter="liegt beim Finanzamt" farbe={F.amber} />
      <NZ s={s} ab={M.holen - 0.1} bis={M.folge + 3} text="selbst holen" unter="bis 31.12.2026" farbe={FARBE.neon} />

      {ABSCHNITTE.map((a) => <Abriss key={a} s={s} ab={a} />)}
      <Linie s={s} rot={rot} />
      <Titel s={s} kapitel={KAPITEL} /><Untertitel s={s} worte={Z.worte} gruen={GRUEN} rot={ROT} ersatz={ERSATZ} /><Zeichen s={s} />
      <Tonspur ordner="reels/steuer-2022" worte={Z.worte} />
      {ABSCHNITTE.map((a) => <Klang key={a} ab={a} n="schnipp" v={0.2} />)}
    </AbsoluteFill>
  );
};

export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: FARBE.nacht}}>
    <Grund s={3} art="leer" nacht={0.8} rot={0.15} eigen={<Silvesterstadt t={3} uhr={3} feuer={0.8} />} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform={`translate(540 ${BODEN})`}>
        <g transform="translate(-270 0) scale(0.85)"><Formular t={1} staub={0.7} laune={-0.6} schreck={1} blick={1} /></g>
        <g transform="translate(250 0) scale(0.72)"><Finanzamt t={1} laune={0.3} blick={-1} geld={0.85} gitter={0.55} /></g>
      </g>
      <path d={`M0 ${BODEN}H1080`} stroke={FARBE.neon} strokeWidth={11} />
    </svg>
    <div style={{position: 'absolute', left: 70, right: 40, top: 200, fontFamily: FONT.body, fontWeight: 900, fontSize: 112, lineHeight: 1.06, letterSpacing: '-0.045em', color: FARBE.weiss}}>
      Steuer 2022:<br /><span style={{color: F.amber}}>nur bis Silvester</span><br /><span style={{color: FARBE.rot}}>sonst Geld weg</span>
    </div>
  </AbsoluteFill>
);
