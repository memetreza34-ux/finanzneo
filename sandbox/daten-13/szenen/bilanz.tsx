import React from 'react';
import {huelle, mitlesen, setze, Wortlaut} from '../../../src/v2/dokument';
import {Form, rund, Text} from '../../../src/v2/form';
import {mix, zufall} from '../../../src/v2/rechnen';
import {Bild, Fuss, lauf} from '../../design-09c2/v2';
import {useT} from '../kern';

// Skandal: Das Dokument ist das Diagramm. Die Blattfläche steht für die Bilanzsumme, das herausgerissene Stück ist genau ein Viertel davon
const X = 150, Y = 90, B = 900, H = 660, ZX = X + B / 2, ZY = Y + H / 2, N = 15;
const riss = (sx: number, sy: number, ex: number, ey: number, s: string) => Array.from({length: N - 1}, (_, i) => { const k = (i + 1) / N, d = (i % 2 ? 1 : -1) * (4 + zufall(`${s}${Math.floor(i / 2)}`) * 9); return [sx + (ex - sx) * k + (sy === ey ? 0 : d), sy + (ey - sy) * k + (sy === ey ? d : 0)]; });
const R1 = riss(ZX, Y + H, ZX, ZY, 'a'), R2 = riss(ZX, ZY, X + B, ZY, 'b'), L = (p: number[][]) => p.map(([x, y]) => `L${x.toFixed(1)} ${y.toFixed(1)}`).join('');
/** Zacken heben sich paarweise auf: Die Fläche bleibt ein Viertel (nachgerechnet) */
export const STUECK = `M${ZX} ${Y + H}${L(R1)}L${ZX} ${ZY}${L(R2)}L${X + B} ${ZY}V${Y + H}Z`, BLATT = `M${X} ${Y}H${X + B}V${Y + H}H${X}Z`;
const REST = `M${X} ${Y}H${X + B}V${ZY}${L([...R2].reverse())}L${ZX} ${ZY}${L([...R1].reverse())}L${ZX} ${Y + H}H${X}Z`;
const M = setze('… mit überwiegender Wahrscheinlichkeit nicht bestehen.', {x: 1190, y: 300, breite: 560, g: 50, dick: 600}), F = M.finde('nicht bestehen');
const Zeilen: React.FC<{x: number; y: number; n: number; s: string}> = ({x, y, n, s}) => <g fill="#B9B29F">{Array.from({length: n}, (_, i) => <g key={i}><rect x={x} y={y + i * 42} width={130 + zufall(`${s}${i}`) * 110} height={13} rx={6} /><rect x={x + 300} y={y + i * 42} width={70} height={13} rx={6} /></g>)}</g>;
export const Bilanz: React.FC = () => {
  const t = useT(), auf = lauf(t, 0, 0.6), rot = lauf(t, 0.9, 1.5), ab = lauf(t, 2.4, 3.6), dr = lauf(t, 2.1, 2.5), brief = lauf(t, 3.6, 4.2), mk = mitlesen(lauf(t, 4.6, 5.2), F), h = huelle(F);
  const inhalt = <g><Text x={X + 44} y={Y + 62} g={40} a="start" dick={800} f="#1B2430">Konzernbilanz</Text><path d={`M${X + 44} ${Y + 84}H${X + B - 44}`} stroke="#1B2430" strokeWidth={4} /><Zeilen x={X + 44} y={Y + 118} n={5} s="q" /><Zeilen x={ZX + 40} y={Y + 118} n={5} s="w" /><Zeilen x={X + 44} y={ZY + 40} n={6} s="e" /></g>;
  const stueck = <g><Form d={STUECK} f="#FBF7EC" s="#E0D7C0" w={5} licht={[-6, -8]} /><path d={STUECK} fill="#E8503F" opacity={rot * 0.22} /><Text x={ZX + 225} y={ZY + 128} g={78} dick={900} f="#A3261A">1,9 Mrd. €</Text><Text x={ZX + 225} y={ZY + 184} g={34} dick={700} eng={0} f="#A3261A">auf Treuhandkonten</Text><Text x={ZX + 225} y={ZY + 246} g={30} dick={600} eng={0} f="#7B3A30">etwa ein Viertel</Text></g>;
  return (
    <Bild b={1920} h={1080} grund="#20302F">
      <defs><radialGradient id="bi-l" cx="0.36" cy="0.36" r="0.8"><stop offset="0" stopColor="#4C6B66" /><stop offset="0.5" stopColor="#2A403D" /><stop offset="1" stopColor="#0E1918" /></radialGradient></defs><rect width={1920} height={1080} fill="url(#bi-l)" />
      <path d="M0 800H1920" stroke="#0E1918" strokeWidth={10} opacity={0.5} />
      <g transform={`translate(0 ${mix(-820, 0, auf)}) rotate(${mix(5, -1.4, auf)} ${ZX} ${ZY})`}>
        <path d={ab > 0 ? REST : BLATT} fill="#0A1211" opacity={0.45} transform="translate(16 22)" /><Form d={dr > 0 ? REST : BLATT} f="#FBF7EC" s="#E0D7C0" w={5} licht={[-6, -8]} />{inhalt}
        {ab > 0 && <g opacity={lauf(t, 3.1, 3.6)}><path d={STUECK} fill="none" stroke="#FF8A7C" strokeWidth={5} strokeDasharray="14 12" /><Text x={ZX + 225} y={ZY + 200} g={110} f="#FF8A7C">?</Text></g>}
        <g transform={`translate(${dr * 8 + ab * 130} ${dr * 12 + ab * ab * 980}) rotate(${dr * 2 + ab * 24} ${ZX + 225} ${ZY + 165})`} opacity={1 - lauf(t, 3.3, 3.6)}>{dr > 0 && <path d={STUECK} fill="#0A1211" opacity={0.4} transform="translate(14 18)" />}{stueck}</g>
      </g>
      {brief > 0 && <g transform={`translate(${mix(820, 0, brief)} 0) rotate(${mix(6, 1.6, brief)} 1470 400)`}><path d={rund(1156, 186, 640, 480, 8)} fill="#0A1211" opacity={0.45} /><Form d={rund(1140, 166, 640, 480, 8)} f="#FFFDF6" s="#E0D7C0" w={5} licht={[-6, -8]} /><Text x={1190} y={236} g={34} a="start" dick={800} eng={-0.01} f="#1B2430">Mitteilung vom 22. Juni 2020</Text><path d="M1190 262H1730" stroke="#1B2430" strokeWidth={4} />{F.map((r, i) => <rect key={i} x={r.x - 6} y={r.y} width={(r.b + 12) * mk[i]} height={r.h} rx={6} fill="#FFB3A8" />)}<Wortlaut satz={M} /><Text x={1190} y={Math.max(h.y + h.h + 70, 600)} g={28} a="start" dick={600} eng={0} f="#6B6655">Wirecard-Vorstand über das Geld</Text></g>}
      <Fuss quer grund="10,20,19" wort={t < 2.2 ? 'Ein Viertel sollte auf Treuhandkonten liegen.' : t < 3.6 ? 'Dann war dieses Viertel weg.' : 'Das Geld gab es wohl gar nicht.'} quelle="Wirecard-Mitteilungen vom 18. und 22.06.2020 · Blatt vereinfacht nachgezeichnet, Fläche = Bilanzsumme" />
    </Bild>
  );
};
