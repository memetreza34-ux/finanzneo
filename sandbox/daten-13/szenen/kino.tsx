import React from 'react';
import {staticFile} from 'remotion';
import {schreibe} from '../../../src/v2/daten';
import {Bildausschnitt, einpassen, lageText, zwischenlage, type Kasten} from '../../../src/v2/dokument';
import {Form, rund, Text, useUid} from '../../../src/v2/form';
import {mix, verteile} from '../../../src/v2/rechnen';
import {Bild, Fuss, lauf} from '../../design-09c2/v2';
import {useT} from '../kern';

// ETF: echtes Factsheet auf der Kinoleinwand, der Saal darunter ist der Index. 100 Plätze = 100 %, auf ganze Plätze gerundet
const TOP = [5.99, 4.04, 3.96, 2.89, 2.0, 1.69, 1.6, 1.57, 1.36, 1.29], SITZE = verteile(100, [...TOP, 100 - TOP.reduce((a, b) => a + b, 0)]), WER = SITZE.flatMap((n, i) => new Array<number>(n).fill(i));
const BILD: [number, number] = [1690, 800], SRC = 'reels/etf-nvidia/beleg-msci-top10.png', ZEILE: Kasten = {x: 40, y: 268, b: 1230, h: 52}, WERT: Kasten = {x: 1160, y: 270, b: 96, h: 48}, WAND: Kasten = {x: 90, y: 230, b: 900, h: 426};
const TOP10 = SITZE.slice(0, 10).reduce((a, b) => a + b, 0);
const Sitz: React.FC<{x: number; y: number; s: number; f: string; licht: number}> = ({x, y, s, f, licht}) => <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})`}>{licht > 0 && <ellipse cx={0} cy={-6} rx={58} ry={50} fill={f} opacity={licht * 0.35} />}<Form d="M-36 34V-20Q-36 -44 -12 -44H12Q36 -44 36 -20V34Z" f={f} w={6} licht={[-6, -8]} /><Form d="M-44 6H-32V38H-44ZM32 6H44V38H32Z" f={f} w={5} licht={[-3, -4]} /></g>;
export const Kino: React.FC = () => {
  const t = useT(), id = useUid(), nah = lauf(t, 1, 2), a = einpassen({x: 0, y: 0, b: BILD[0], h: BILD[1]}, {x: 110, y: 240, b: 860, h: 406}), b = einpassen({x: 30, y: 120, b: 1235, h: 330}, {x: 110, y: 240, b: 860, h: 406}), l = zwischenlage(a, b, nah), mk = lauf(t, 2, 2.5), heb = lauf(t, 2.5, 3.2), w0 = l, w1 = einpassen(WERT, {x: 330, y: 392, b: 420, h: 190}), wl = zwischenlage(w0, w1, heb), an = (i: number) => (i === 1 ? lauf(t, 3.2, 3.7) : i < 10 ? lauf(t, 4.6 + i * 0.05, 5 + i * 0.05) : 0);
  return (
    <Bild grund="#1A0E22">
      <defs><linearGradient id="ki-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1433" /><stop offset="1" stopColor="#120918" /></linearGradient><linearGradient id="ki-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CFE6FF" stopOpacity={0.36} /><stop offset="1" stopColor="#CFE6FF" stopOpacity={0} /></linearGradient><clipPath id={id}><path d={rund(WAND.x, WAND.y, WAND.b, WAND.h, 8)} /></clipPath></defs>
      <rect width={1080} height={1920} fill="url(#ki-w)" />
      {[0, 1].map((s) => <g key={s} transform={s ? 'translate(1080 0) scale(-1 1)' : undefined}><Form d="M-20 60H96Q70 420 84 760Q40 790 -20 780Z" f="#A3263B" s="#6B1428" w={8} />{[14, 44, 70].map((x) => <path key={x} d={`M${x} 70Q${x - 12} 420 ${x - 4} 770`} stroke="#6B1428" strokeWidth={8} fill="none" />)}</g>)}
      <Form d="M-20 40H1100V120Q1000 176 900 126Q800 176 700 126Q600 176 540 126Q440 176 360 126Q260 176 180 126Q90 176 -20 120Z" f="#B92C43" s="#7A1830" w={8} />
      <path d="M90 656L-120 1290H1200L990 656Z" fill="url(#ki-s)" />
      <path d={rund(WAND.x - 12, WAND.y - 12, WAND.b + 24, WAND.h + 24, 12)} fill="#07040A" /><rect {...{x: WAND.x, y: WAND.y, width: WAND.b, height: WAND.h}} fill="#FFFFFF" />
      <g clipPath={`url(#${id})`}><g transform={lageText(l)}><Bildausschnitt src={staticFile(SRC)} bild={BILD} />{mk > 0 && <rect x={ZEILE.x} y={ZEILE.y} width={ZEILE.b * mk} height={ZEILE.h} fill="#2CF08F" opacity={0.42} />}</g>
        {heb > 0 && <g><rect x={WAND.x} y={WAND.y} width={WAND.b} height={WAND.h} fill="#FFFFFF" opacity={heb} /><g transform={lageText(wl)}><Bildausschnitt src={staticFile(SRC)} bild={BILD} von={WERT} /></g><g opacity={lauf(t, 3, 3.3)}><Text x={540} y={326} g={48} dick={800} f="#0E2A22">Nvidias Gewicht im Index</Text><Text x={540} y={628} g={36} dick={700} eng={0} f="#3D5A50">Prozent am MSCI World</Text></g></g>}</g>
      {/* Saal: vordere Reihen größer */}
      {Array.from({length: 10}, (_, r) => r).map((r) => { const q = r / 9, s = mix(0.62, 1.02, q), y = mix(738, 1252, q ** 1.18); return <g key={r}>{Array.from({length: 10}, (_, c) => { const n = r * 10 + c, i = WER[n], k = an(i), f = k < 0.5 ? '#4A3A66' : i === 1 ? '#2CF08F' : '#FFB648'; return <Sitz key={c} x={540 + (c - 4.5) * mix(62, 100, q)} y={y - (k > 0 && k < 1 ? Math.sin(k * Math.PI) * 14 : 0)} s={s} f={f} licht={i === 1 ? k : 0} />; })}</g>; })}
      <Fuss grund="16,8,22" wort={t < 2.6 ? '100 Plätze, der ganze Index.' : t < 4.6 ? `Nvidia sitzt auf ${SITZE[1]} davon.` : `Zehn Aktien, ${TOP10} Plätze.`} quelle={`MSCI World Factsheet, 30.11.2026 · auf ganze Plätze gerundet (Nvidia ${schreibe(TOP[1], '%', {stellen: 2}).text})`} />
    </Bild>
  );
};
