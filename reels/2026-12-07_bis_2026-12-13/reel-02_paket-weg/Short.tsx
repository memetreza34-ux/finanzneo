import React from 'react';
import {AbsoluteFill} from 'remotion';
import Z from './timing.json';
import {FONT} from '../../../src/brand/fonts';
import {Auf, Beleg, BODEN, c, EXPO, FARBE, Grund, Kapitel, Klang, lauf, Linie, Quelle, rein, schwung, Szene, Timing, Titel, Tonspur, Untertitel, useSekunde, weg, Zahl, Zeichen, zeiten, zweier} from '../../../src/shorts/kern';
import {F} from '../../2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/Zeichnungen';
import {Muenze} from '../../2026-11-23_bis_2026-11-29/reel-03_girokonto-zinsen/Zeichnungen';
import {Adventsgasse, Greifhand, Haustuer, Hecke, Karton, Kopfhoerer, Lieferwagen, PaketHandy, RisikoSack, Shop} from './Zeichnungen';

// SHORT „Paket weg: Wer zahlt?“ (06.12.2026). Stil Mix 2D, Skript nach „Präzise und direkt“ (Vorbild-Messung 06.12.2026). Fakten: ./quellen.md
// Regel: Kaufst du online bei einem Händler, trägt der Händler das Risiko, bis das Paket bei dir ankommt, und muss neu liefern oder das Geld zurückgeben.
// Durchlaufend: Kopfhörer für 80 € im Karton mit Gesicht, vom Zusteller ohne Erlaubnis vor die Haustür gestellt.
// Signatur: Sendungsverfolgung hakt „Zugestellt“ ab, aber die Fußmatte ist leer; der Risiko-Sack bleibt am Shop hängen, bis das Paket
// ankommt; mit Abstellgenehmigung fällt er auf deine Fußmatte und eine Hand aus der Hecke holt den Karton. Hintergrund: Reihenhäuser im Advent.
const {t, frames} = zeiten(Z as Timing);
export const FRAMES = frames;

const M = {
  paket0: t(0, 'paket'), weg0: t(0, 'weg'), verfolgung: t(0, 'sendungsverfolgung'), zugestellt0: t(0, 'zugestellt'),
  musst: t(1), hinterher: t(1, 'hinterherlaufen'), geld1: t(1, 'geld'), weg1: t(1, 'weg'),
  frage: t(2) - 0.2,
  bsp0: t(3) - 0.2, kopfhoerer3: t(3, 'kopfhörer'), achtzig3: t(3, 'achtzig'), shop3: t(3, 'online'),
  liefer0: t(4) - 0.15, paketdienst4: t(4, 'paketdienst'), zusteller: t(4, 'zusteller'), haustuer: t(4, 'haustür'), obwohl: t(4, 'obwohl'), erlaubt4: t(4, 'erlaubt'),
  heim: t(5, 'heimkommst'), weg5: t(5, 'weg'),
  regel0: t(6) - 0.2, gesetz: t(6, 'gesetz'),
  haendler7: t(7, 'händler'), risiko7: t(7, 'risiko'), ankommt: t(7, 'ankommt'),
  auftrag0: t(8) - 0.15, shop8: t(8, 'shop'), nicht8: t(8, 'nicht'),
  dich0: t(9) - 0.2, liefern9: t(9, 'liefern'), oder9: t(9, 'oder'), achtzig9: t(9, 'achtzig'), zurueck9: t(9, 'zurückgeben'),
  mit10: t(10), sache: t(10, 'sache'),
  haken0: t(11) - 0.2, erlaubt11: t(11, 'erlaubt'), abzulegen: t(11, 'abzulegen'), zugestellt11: t(11, 'zugestellt'),
  gestohlen: t(12, 'gestohlen'), risiko12: t(12, 'risiko'),
  privat0: t(13) - 0.15, privat: t(13, 'privat'), risiko13: t(13, 'risiko'), verschickt: t(13, 'verschickt'),
  tipp0: t(14) - 0.2, schreib: t(14, 'schreib'), paketdienst14: t(14, 'paketdienst'), verlange: t(14, 'verlange'), geld14: t(14, 'geld'),
  ende0: t(15) - 0.15, haendler15: t(15, 'händler'), geliefert15: t(15, 'geliefert'), folge: t(16) - 0.1,
};
const ABSCHNITTE = [M.frage, M.bsp0, M.regel0, M.dich0, M.haken0, M.tipp0];
const KAPITEL: Kapitel[] = [
  {ab: -1, a: 'Paket weg:', b: 'Wer zahlt?'},
  {ab: M.bsp0, a: 'Ein Beispiel:', b: 'Kopfhörer, 80 €'},
  {ab: M.regel0, a: 'Die Regel', b: 'im Gesetz'},
  {ab: M.dich0, a: 'Was das für', b: 'dich heißt'},
  {ab: M.haken0, a: 'Jetzt kommt', b: 'der Haken'},
  {ab: M.tipp0, a: 'Paket weg?', b: 'So gehst du vor'},
];
const GRUEN = ['händler', 'shop', 'shops', 'liefern', 'zurückgeben', 'zurück', 'neue', 'schreib', 'geliefert', 'gesetz'];
const ROT = ['weg', 'gestohlen', 'risiko', 'nie', 'privat', 'hinterherlaufen'];
const ERSATZ: Record<string, string> = {achtzig: '80'};
const ROT_F = FARBE.rot;

const NZ: React.FC<React.ComponentProps<typeof Zahl>> = (p) => <Zahl {...p} ab={p.ab > 0.5 ? p.ab + 0.14 : p.ab} />;
const Zeit: React.FC<{s: number; a: number; b: number; x?: number; g?: number; children: React.ReactNode}> = ({s, a, b, x = 0, g = 1, children}) => {
  if (s < a || s > b + 0.2) return null;
  const r = weg(s, b, 0.18);
  return <g transform={`translate(${x} 0) scale(${1 - r})`}><Auf s={s} ab={a} g={g}>{children}</Auf></g>;
};
/** Stempel „ZUGESTELLT“ (Farbe grün = wirklich übergeben) */
const Stempel: React.FC<{k: number; text: string; farbe: string}> = ({k, text, farbe}) => k <= 0.01 ? null : (
  <g transform={`rotate(-12) scale(${1 + (1 - k) * 0.8})`} opacity={c(k * 2)}>
    <rect x={-170} y={-46} width={340} height={92} rx={12} fill="none" stroke={farbe} strokeWidth={10} />
    <text y={20} textAnchor="middle" fontFamily={FONT.body} fontWeight={900} fontSize={56} fill={farbe} letterSpacing="0.04em">{text}</text>
  </g>
);

export const Short: React.FC = () => {
  const s = useSekunde(), z = zweier(s);
  const rot = s >= M.weg5 - 0.1 && s < M.regel0 ? 0.35 * rein(s, M.weg5 - 0.1, 0.3) : s >= M.gestohlen && s < M.privat0 ? 0.3 * rein(s, M.gestohlen, 0.3) : 0;
  return (
    <AbsoluteFill style={{background: FARBE.nacht}}>
      <Grund s={s} art="leer" abschnitte={ABSCHNITTE} rot={rot} nacht={0.75} eigen={<Adventsgasse t={s} />} />

      {/* 0–1: Dein Paket ist weg, aber in der Sendungsverfolgung steht „zugestellt“. Musst du jetzt dem Paketdienst hinterherlaufen, oder ist dein Geld einfach weg? */}
      <Szene s={s} ab={0} bis={M.frage}>
        <Zeit s={s} a={0.1} b={M.frage} x={-230} g={0.95}><Haustuer t={z} /></Zeit>
        {s > 0.3 && <g transform="translate(-230 0) scale(0.5)"><Karton t={z} geist={1} /></g>}
        {s < M.musst + 0.2 && <Zeit s={s} a={M.verfolgung - 0.4} b={M.musst + 0.1} x={270} g={1}><PaketHandy t={z} schritt={lauf(s, M.verfolgung - 0.2, M.zugestellt0 + 0.1, 0, 3)} frage={c(schwung(z, M.zugestellt0 + 0.45))} /></Zeit>}
        {s > M.musst && <g transform={`translate(${lauf(s, M.musst, M.hinterher + 0.1, 900, 230, EXPO) + lauf(s, M.hinterher + 0.2, M.geld1, 0, 800, EXPO)} 0) scale(0.78)`}><Lieferwagen t={z} rad={-s * 1.4} /></g>}
        {s > M.geld1 - 0.1 && [0, 1, 2].map((i) => { const k = lauf(s, M.geld1 - 0.1 + i * 0.12, M.weg1 + 0.5 + i * 0.12, 0, 1); return <g key={i} transform={`translate(${-60 + k * 700} ${-420 - Math.sin(k * Math.PI) * 120 + i * 50}) rotate(${k * 500})`} opacity={1 - c((k - 0.8) * 5)}><Muenze r={40} /></g>; })}
      </Szene>
      <Klang ab={0.15} n="pop" v={0.22} /><Klang ab={M.zugestellt0} n="ding" v={0.3} /><Klang ab={M.zugestellt0 + 0.45} n="minus" v={0.26} /><Klang ab={M.musst + 0.1} n="whoosh" v={0.22} /><Klang ab={M.geld1} n="schnipp" v={0.24} />
      <NZ s={s} ab={0} bis={M.zugestellt0 - 0.1} text="Paket weg" unter="vor der Tür liegt nichts" farbe={ROT_F} />
      <NZ s={s} ab={M.zugestellt0 - 0.1} bis={M.musst} text="„zugestellt“?" unter="sagt die Sendungsverfolgung" farbe={F.amber} />
      <NZ s={s} ab={M.musst} bis={M.geld1 - 0.1} text="hinterher?" unter="dem Paketdienst nachlaufen?" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.geld1 - 0.1} bis={M.frage} text="Geld weg?" farbe={ROT_F} />

      {/* 2: Aber was hat es damit auf sich? */}
      <Szene s={s} ab={M.frage} bis={M.bsp0}>
        <Auf s={s} ab={M.frage + 0.1} g={1.25}><Karton t={z} laune={-0.3} blick={1} huepf={lauf(s, M.frage + 0.4, M.frage + 0.9, 0, 1)} /></Auf>
      </Szene>
      <NZ s={s} ab={M.frage} bis={M.bsp0} text="Wer zahlt?" farbe={FARBE.weiss} />

      {/* 3: Nimm ein Beispiel: Du bestellst Kopfhörer für achtzig Euro bei einem Online-Shop. */}
      <Szene s={s} ab={M.bsp0} bis={M.liefer0}>
        <Zeit s={s} a={M.bsp0 + 0.15} b={M.liefer0} x={-230} g={0.82}><Shop t={z} laune={s < M.shop3 ? 0.4 : 0.95} blick={1} /></Zeit>
        <Zeit s={s} a={M.kopfhoerer3 - 0.1} b={M.liefer0} x={180} g={1.25}><Kopfhoerer preis={s > M.achtzig3 - 0.1 ? '80 €' : undefined} /></Zeit>
      </Szene>
      <Klang ab={M.kopfhoerer3} n="pop" v={0.24} /><Klang ab={M.achtzig3} n="ding" v={0.3} /><Klang ab={M.shop3} n="tick" v={0.2} />
      <NZ s={s} ab={M.bsp0 + 0.1} bis={M.achtzig3 - 0.1} text="Kopfhörer" unter="online bestellt" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.achtzig3 - 0.1} bis={M.liefer0} text="80 €" unter="bei einem Online-Shop" farbe={F.amber} />

      {/* 4–5: Der Shop gibt das Paket an den Paketdienst, und der Zusteller stellt es vor deine Haustür, obwohl du das nie erlaubt hast. Als du heimkommst, ist es weg. */}
      <Szene s={s} ab={M.liefer0} bis={M.regel0}>
        {(() => {
          const wagenX = lauf(s, M.liefer0, M.zusteller, 900, 240, EXPO);
          const k = lauf(s, M.zusteller + 0.2, M.haustuer + 0.2, 0, 1, EXPO);
          const kx = 240 - 100 + k * (-280 + 100 - 240 + 100), ky = -170 * (1 - k) - Math.sin(k * Math.PI) * 120;
          return <>
            <Zeit s={s} a={M.liefer0 + 0.1} b={M.regel0} x={-280} g={0.92}><Haustuer t={z} schild={s > M.obwohl ? 'nein' : ''} /></Zeit>
            <g transform={`translate(${wagenX + lauf(s, M.heim - 0.3, M.heim + 0.4, 0, 700, EXPO)} 0) scale(0.75)`}><Lieferwagen t={z} rad={-wagenX / 300 - s * 0.2} tuer={lauf(s, M.zusteller - 0.2, M.zusteller + 0.2, 0, 1) * (1 - lauf(s, M.haustuer + 0.3, M.haustuer + 0.6, 0, 1))} wackel={s > M.zusteller - 0.3 && s < M.zusteller + 0.4 ? 1 : 0} /></g>
            {s > M.zusteller + 0.2 && <g transform={`translate(${kx} ${ky}) scale(0.5)`}><Karton t={z} laune={s < M.obwohl ? 0.5 : -0.4} blick={-1} schreck={s > M.heim ? 1 : 0} geist={lauf(s, M.weg5 - 0.15, M.weg5 + 0.15, 0, 1)} /></g>}
          </>;
        })()}
      </Szene>
      <Klang ab={M.liefer0 + 0.1} n="whoosh" v={0.22} /><Klang ab={M.haustuer + 0.2} n="pop" v={0.24} /><Klang ab={M.erlaubt4} n="minus" v={0.26} /><Klang ab={M.weg5 - 0.1} n="schnipp" v={0.3} />
      <NZ s={s} ab={M.liefer0 + 0.1} bis={M.obwohl - 0.1} text="vor die Tür" unter="Zusteller stellt ab" farbe={F.amber} />
      <NZ s={s} ab={M.obwohl - 0.1} bis={M.heim - 0.1} text="nie erlaubt" unter="keine Abstellgenehmigung" farbe={ROT_F} />
      <NZ s={s} ab={M.heim - 0.1} bis={M.regel0} text="weg" unter="80 € bezahlt, kein Paket" farbe={ROT_F} />

      {/* 6–7: Genau dafür gibt es eine klare Regel im Gesetz. Kaufst du online bei einem Händler, trägt der Händler das Risiko, bis das Paket bei dir ankommt. */}
      <Beleg s={s} ab={M.regel0} bis={M.auftrag0} bild="reels/paket-weg/beleg-bgb475.png" w={960} h={525} marker={[[514, 264, 268], [83, 302, 757], [83, 341, 787], [83, 379, 784], [83, 417, 343]]} markerAb={M.haendler7} markerBis={M.ankommt + 0.3} markerHoehe={30} />
      <Quelle s={s} ab={M.regel0 + 0.2} bis={M.auftrag0} text="§ 475 Abs. 2 BGB · gesetze-im-internet.de · Kauf als Verbraucher beim Händler" />
      <Klang ab={M.gesetz} n="tick" v={0.2} /><Klang ab={M.risiko7} n="ding" v={0.32} />
      <NZ s={s} ab={M.regel0 + 0.1} bis={M.risiko7 - 0.1} text="§ 475 BGB" unter="Kauf beim Händler" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.risiko7 - 0.1} bis={M.auftrag0} text="Händler" unter="trägt das Risiko, bis das Paket ankommt" farbe={FARBE.neon} />

      {/* 8: Der Paketdienst arbeitet nämlich für den Shop, nicht für dich. */}
      <Szene s={s} ab={M.auftrag0} bis={M.dich0}>
        <Zeit s={s} a={M.auftrag0 + 0.1} b={M.dich0} x={-250} g={0.78}><Shop t={z} laune={0.6} blick={1} /><g transform="translate(0 -540) scale(0.9)"><RisikoSack t={z} wackel={1} /></g></Zeit>
        <Zeit s={s} a={M.auftrag0 + 0.3} b={M.dich0} x={280} g={0.72}><Lieferwagen t={z} auftrag={lauf(s, M.shop8 - 0.3, M.shop8, 0, 1)} /></Zeit>
        {s > M.shop8 - 0.2 && <path d={`M-100 -370 Q-15 ${-450 + Math.sin(s * 3) * 10} 70 -360`} stroke={FARBE.neon} strokeWidth={6} strokeDasharray="16 12" fill="none" opacity={rein(s, M.shop8 - 0.2, 0.3)} />}
      </Szene>
      <Klang ab={M.shop8} n="pop" v={0.24} /><Klang ab={M.nicht8} n="tick" v={0.2} />
      <NZ s={s} ab={M.auftrag0 + 0.1} bis={M.nicht8 - 0.1} text="Auftrag" unter="vom Shop an den Paketdienst" farbe={FARBE.neon} />
      <NZ s={s} ab={M.nicht8 - 0.1} bis={M.dich0} text="nicht von dir" unter="darum ist es Sache des Shops" farbe={FARBE.weiss} />

      {/* 9–10: Das heißt für deine Kopfhörer: Der Händler muss noch einmal liefern oder dir die achtzig Euro zurückgeben. Mit dem Paketdienst musst du dich nicht herumschlagen, das ist Sache des Shops. */}
      <Szene s={s} ab={M.dich0} bis={M.haken0}>
        <Zeit s={s} a={M.dich0 + 0.1} b={M.haken0} x={-260} g={0.78}><Shop t={z} laune={s < M.liefern9 ? 0.2 : 0.7} blick={1} tor={lauf(s, M.liefern9 - 0.5, M.liefern9 - 0.1, 0, 1)} /><g transform="translate(0 -540) scale(0.9)"><RisikoSack t={z} wackel={0.5} /></g></Zeit>
        {s > M.liefern9 - 0.2 && s < M.mit10 + 0.2 && (() => { const k = lauf(s, M.liefern9 - 0.2, M.liefern9 + 0.4, 0, 1, EXPO); return <g transform={`translate(${-260 + k * 470} ${-Math.sin(k * Math.PI) * 140}) scale(0.5)`} opacity={1 - lauf(s, M.mit10 - 0.1, M.mit10 + 0.2, 0, 1)}><Karton t={z} laune={0.9} blick={1} /></g>; })()}
        {s > M.achtzig9 - 0.2 && s < M.mit10 + 0.2 && [0, 1, 2].map((i) => { const k = lauf(s, M.achtzig9 - 0.2 + i * 0.1, M.achtzig9 + 0.5 + i * 0.1, 0, 1, EXPO); return <g key={i} transform={`translate(${-200 + k * (560 + i * 60)} ${-120 - Math.sin(k * Math.PI) * 200 - i * 40}) rotate(${k * 360})`} opacity={1 - lauf(s, M.mit10 - 0.1, M.mit10 + 0.2, 0, 1)}><Muenze r={44} /></g>; })}
        {s > M.mit10 && (() => { const k = lauf(s, M.mit10, M.sache - 0.1, 0, 1, EXPO), x = 900 - k * 570; return <g transform={`translate(${x} 0) scale(0.62)`} opacity={1 - lauf(s, M.sache + 0.2, M.sache + 0.5, 0, 1)}><Lieferwagen t={z} rad={k * 4} /></g>; })()}
      </Szene>
      <Klang ab={M.liefern9} n="whoosh" v={0.22} /><Klang ab={M.achtzig9} n="ding" v={0.32} /><Klang ab={M.mit10 + 0.1} n="whoosh" v={0.2} /><Klang ab={M.sache} n="tick" v={0.2} />
      <NZ s={s} ab={M.dich0 + 0.1} bis={M.oder9 - 0.1} text="neu liefern" unter="Pflicht des Händlers" farbe={FARBE.neon} />
      <NZ s={s} ab={M.oder9 - 0.1} bis={M.mit10} text="oder 80 €" unter="zurück an dich" farbe={FARBE.neon} />
      <NZ s={s} ab={M.mit10} bis={M.haken0} text="Sache des Shops" unter="nicht dem Paketdienst nachlaufen" farbe={FARBE.weiss} />
      <Quelle s={s} ab={M.dich0 + 0.2} bis={M.haken0} text="Europäisches Verbraucherzentrum: Händler haftet bei Paketverlust" />

      {/* 11–12: Jetzt kommt der Haken: Hast du dem Paketdienst erlaubt, Pakete vor der Tür abzulegen, gilt dein Paket dort als zugestellt. Wird es danach gestohlen, ist das dein Risiko. */}
      <Szene s={s} ab={M.haken0} bis={M.privat0}>
        {(() => {
          const griff = lauf(s, M.gestohlen - 0.5, M.gestohlen - 0.1, 0, 1, EXPO), zieh = lauf(s, M.gestohlen, M.gestohlen + 0.5, 0, 1, EXPO);
          const fall = lauf(s, M.risiko12 - 0.35, M.risiko12, 0, 1, EXPO);
          return <>
            <Zeit s={s} a={M.haken0 + 0.1} b={M.privat0} x={-170} g={0.95}><Haustuer t={z} schild={s > M.erlaubt11 - 0.1 ? 'ja' : ''} /></Zeit>
            {s > M.abzulegen - 0.3 && <g transform={`translate(${-170 + zieh * 620} ${-Math.sin(zieh * Math.PI) * 60}) scale(0.5)`} opacity={1 - c((zieh - 0.7) * 4)}><Karton t={z} laune={s < M.gestohlen ? 0.5 : -0.8} schreck={s > M.gestohlen - 0.2 ? 1 : 0} blick={1} huepf={lauf(s, M.abzulegen - 0.3, M.abzulegen + 0.2, 0, 1)} /></g>}
            {griff > 0.01 && <g transform={`translate(${380 - 470 * griff + zieh * 470} -100) scale(-0.8 0.8)`} opacity={1 - c((zieh - 0.75) * 5)}><Greifhand greif={c((s - (M.gestohlen - 0.15)) * 5)} /></g>}
            <Zeit s={s} a={M.haken0 + 0.2} b={M.privat0} x={380} g={0.9}><Hecke t={z} raschel={s > M.gestohlen - 0.6 && s < M.gestohlen + 0.6 ? 1 : 0} /></Zeit>
            {s > M.zugestellt11 - 0.1 && s < M.gestohlen - 0.3 && <g transform="translate(-170 -180)"><Stempel k={rein(s, M.zugestellt11 - 0.1, 0.25)} text="ZUGESTELLT" farbe="#14A866" /></g>}
            {fall > 0.01 && <g transform={`translate(-170 ${-700 + fall * 700})`}><RisikoSack t={z} wackel={1 - fall} farbe="#F0B4B9" /></g>}
          </>;
        })()}
      </Szene>
      <Klang ab={M.erlaubt11} n="tick" v={0.22} /><Klang ab={M.abzulegen} n="pop" v={0.22} /><Klang ab={M.zugestellt11} n="stempel" v={0.42} /><Klang ab={M.gestohlen} n="whoosh" v={0.26} /><Klang ab={M.risiko12} n="minus" v={0.3} />
      <NZ s={s} ab={M.haken0 + 0.1} bis={M.zugestellt11 - 0.1} text="Abstellen erlaubt?" unter="Abstellgenehmigung gegeben" farbe={F.amber} />
      <NZ s={s} ab={M.zugestellt11 - 0.1} bis={M.gestohlen - 0.1} text="zugestellt" unter="sobald es vor der Tür liegt" farbe={FARBE.weiss} />
      <NZ s={s} ab={M.gestohlen - 0.1} bis={M.privat0} text="dein Risiko" unter="wird es danach gestohlen" farbe={ROT_F} />
      <Quelle s={s} ab={M.haken0 + 0.2} bis={M.privat0} text="Europäisches Verbraucherzentrum Deutschland · Abstellgenehmigung" />

      {/* 13: Und kaufst du von privat, trägst meist du das Risiko, sobald das Paket verschickt ist. */}
      <Szene s={s} ab={M.privat0} bis={M.tipp0}>
        {(() => {
          const rein13 = lauf(s, M.verschickt - 0.3, M.verschickt + 0.1, 0, 1, EXPO), sack = lauf(s, M.risiko13 - 0.2, M.risiko13 + 0.4, 0, 1, EXPO);
          return <>
            <g transform={`translate(${-250 + rein13 * 440} ${-Math.sin(rein13 * Math.PI) * 120}) scale(${0.62 - rein13 * 0.2})`} opacity={1 - c((rein13 - 0.85) * 7)}><Karton t={z} etikett="VON PRIVAT" laune={0.4} blick={1} /></g>
            <Zeit s={s} a={M.privat0 + 0.2} b={M.tipp0} x={250} g={0.72}><Lieferwagen t={z} tuer={lauf(s, M.privat0 + 0.4, M.privat0 + 0.8, 0, 1)} /></Zeit>
            {s > M.risiko13 - 0.25 && <g transform={`translate(${-250 + sack * 0} ${-420 + Math.sin(sack * Math.PI) * -80 + sack * 120}) scale(0.75)`}><RisikoSack t={z} wackel={1} farbe="#F0B4B9" /></g>}
          </>;
        })()}
      </Szene>
      <Klang ab={M.privat} n="tick" v={0.2} /><Klang ab={M.risiko13} n="minus" v={0.26} /><Klang ab={M.verschickt} n="whoosh" v={0.22} />
      <NZ s={s} ab={M.privat0 + 0.1} bis={M.risiko13 - 0.1} text="von privat?" unter="kein Händler" farbe={F.amber} />
      <NZ s={s} ab={M.risiko13 - 0.1} bis={M.tipp0} text="dein Risiko" unter="meist schon ab dem Verschicken" farbe={ROT_F} />
      <Quelle s={s} ab={M.privat0 + 0.2} bis={M.tipp0} text="§ 447 BGB · gilt, wenn kein Händler verkauft" />

      {/* 14: Also: Ist dein Paket weg, schreib dem Shop, nicht dem Paketdienst, und verlange neue Kopfhörer oder dein Geld zurück. */}
      <Szene s={s} ab={M.tipp0} bis={M.ende0}>
        <Zeit s={s} a={M.tipp0 + 0.15} b={M.ende0} x={-230} g={0.98}><PaketHandy t={z} art="mail" senden={lauf(s, M.paketdienst14, M.verlange, 0, 1, EXPO)} /></Zeit>
        <Zeit s={s} a={M.schreib - 0.1} b={M.ende0} x={270} g={0.72}><Shop t={z} laune={s < M.verlange ? 0.2 : 0.8} blick={-1} schreck={s > M.verlange - 0.2 && s < M.verlange + 0.4 ? 1 : 0} tor={lauf(s, M.geld14 - 0.4, M.geld14, 0, 1)} /></Zeit>
      </Szene>
      <Klang ab={M.schreib} n="tick" v={0.2} /><Klang ab={M.paketdienst14 + 0.2} n="whoosh" v={0.24} /><Klang ab={M.verlange} n="ding" v={0.32} />
      <NZ s={s} ab={M.tipp0 + 0.1} bis={M.verlange - 0.1} text="Shop anschreiben" unter="nicht den Paketdienst" farbe={FARBE.neon} />
      <NZ s={s} ab={M.verlange - 0.1} bis={M.ende0} text="neu oder Geld" unter="das verlangst du vom Händler" farbe={FARBE.neon} />

      {/* 15–16: Für dich ist das Paket weg. || Für den Händler ist es noch gar nicht geliefert. Folge finanzneo für mehr. */}
      <Szene s={s} ab={M.ende0} bis={99}>
        <Zeit s={s} a={M.ende0 + 0.1} b={99} x={-270} g={0.78}><Haustuer t={z} /></Zeit>
        {s > M.ende0 + 0.3 && <g transform="translate(-270 0) scale(0.4)"><Karton t={z} geist={1} /></g>}
        <Zeit s={s} a={M.haendler15 - 0.2} b={99} x={240} g={0.72}><Shop t={z} laune={0.2} blick={-1} geliefert={s > M.geliefert15 - 0.2 ? 0 : -1} /><g transform="translate(0 -540) scale(0.9)"><RisikoSack t={z} wackel={0.6} /></g></Zeit>
      </Szene>
      <Klang ab={M.ende0 + 0.2} n="minus" v={0.24} /><Klang ab={M.geliefert15} n="ding" v={0.32} /><Klang ab={M.folge} n="stempel" v={0.3} />
      <NZ s={s} ab={M.ende0 + 0.1} bis={M.haendler15 - 0.1} text="für dich: weg" farbe={ROT_F} />
      <NZ s={s} ab={M.haendler15 - 0.1} bis={M.folge + 3} text="nicht geliefert" unter="für den Händler, also zahlt er" farbe={FARBE.neon} />

      <Linie s={s} rot={rot} />
      <Titel s={s} kapitel={KAPITEL} /><Untertitel s={s} worte={Z.worte} gruen={GRUEN} rot={ROT} ersatz={ERSATZ} /><Zeichen s={s} />
      <Tonspur ordner="reels/paket-weg" worte={Z.worte} />
      {ABSCHNITTE.map((a) => <Klang key={a} ab={a} n="whoosh" v={0.22} />)}
    </AbsoluteFill>
  );
};

export const Cover: React.FC = () => (
  <AbsoluteFill style={{background: FARBE.nacht}}>
    <Grund s={3} art="leer" nacht={0.75} rot={0.2} eigen={<Adventsgasse t={3} />} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <g transform={`translate(540 ${BODEN})`}>
        <g transform="translate(-250 0) scale(0.95)"><Haustuer t={1} schild="nein" /></g>
        <g transform="translate(-250 0) scale(0.5)"><Karton t={1} geist={1} /></g>
        <g transform="translate(330 0) scale(0.7)"><Karton t={1} laune={-0.7} schreck={1} blick={-1} /></g>
      </g>
      <path d={`M0 ${BODEN}H1080`} stroke={FARBE.neon} strokeWidth={11} />
    </svg>
    <div style={{position: 'absolute', left: 70, right: 40, top: 200, fontFamily: FONT.body, fontWeight: 900, fontSize: 118, lineHeight: 1.06, letterSpacing: '-0.045em', color: FARBE.weiss}}>
      Paket weg,<br /><span style={{color: FARBE.rot}}>80 € futsch?</span><br /><span style={{color: F.amber}}>Wer zahlt?</span>
    </div>
  </AbsoluteFill>
);
