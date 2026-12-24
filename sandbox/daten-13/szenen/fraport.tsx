import React from 'react';
import {achse, bruecke, schreibe} from '../../../src/v2/daten';
import {Form, rund, Text} from '../../../src/v2/form';
import {c01, mix, zufall} from '../../../src/v2/rechnen';
import {Bild, Fuss, lauf} from '../../design-09c2/v2';
import {useT} from '../kern';

// Unternehmen: Der Umsatz ist die Landebahn. Was nicht übrig bleibt, geht dunkel. Längen maßstäblich ab null, Beträge aus der Kennzahlentafel
const U = 4432.2, E = 1436.9, G = 468.1, SCHRITTE = bruecke(U, [E - U, G - E], G), A = achse([U], [180, 1760], {bis: U}), Y = 560, HB = 92;
const ZEILEN: [string, number][] = [['Umsatzerlöse', U], ['EBITDA', E], ['Konzern-Ergebnis', G]], m = (w: number) => schreibe(w, '', {stellen: 1}).text, an = (w: number) => schreibe((w / U) * 100, '%', {stellen: 1}).text;
const Flieger: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-120 26L150 40" stroke="#02070F" strokeWidth={30} opacity={0.4} strokeLinecap="round" /><Form d="M-20 -10L-78 -150H-44L52 -10ZM-20 10L-78 150H-44L52 10Z" f="#C9D6E6" /><Form d="M-128 -8L-156 -58H-134L-88 -8ZM-128 8L-156 58H-134L-88 8Z" f="#C9D6E6" /><Form d="M-150 0Q-150 -20 -110 -22H110Q160 -18 172 0Q160 18 110 22H-110Q-150 20 -150 0Z" f="#F4F8FC" s="#AEBED2" /><path d="M136 -9Q148 0 136 9" stroke="#1B2B44" strokeWidth={8} fill="none" /></g>;
export const Fraport: React.FC = () => {
  const t = useT(), roll = lauf(t, 0.4, 2.2), kante = t < 3.6 ? lauf(t, 2.7, 3.7, U, SCHRITTE[0].bis) : lauf(t, 4.6, 5.4, E, SCHRITTE[1].bis), stufe = t < 2.7 ? 0 : t < 4.6 ? 1 : 2, xk = A.p(kante), papier = lauf(t, 0, 0.6), ende = t > 5.3;
  return (
    <Bild b={1920} h={1080} grund="#0B1B33">
      <defs><linearGradient id="fr-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#152C4C" /><stop offset="1" stopColor="#0A1930" /></linearGradient><radialGradient id="fr-l"><stop offset="0" stopColor="#FFE7A6" stopOpacity={0.9} /><stop offset="1" stopColor="#FFE7A6" stopOpacity={0} /></radialGradient></defs>
      <rect width={1920} height={1080} fill="url(#fr-g)" />
      <path d="M0 716H1920M300 716L420 1080M1180 716L1080 1080" stroke="#24405F" strokeWidth={60} /><path d="M0 716H1920" stroke="#D9B64B" strokeWidth={4} strokeDasharray="26 20" opacity={0.6} />
      {Array.from({length: 33}, (_, i) => i * 60).map((x) => [680, 752].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r={5} fill="#5FA8FF" opacity={0.75 + zufall(`${x}`) * 0.2} />))}{[[60, 60, 250, 150], [1590, 40, 270, 190], [30, 270, 150, 110], [1680, 290, 210, 90]].map(([x, y, b, h]) => <path key={x} d={rund(x, y, b, h, 40)} fill="#11304A" opacity={0.7} />)}
      {/* Landebahn = Umsatz */}
      <path d={rund(168, Y - HB, 1604, HB * 2, 8)} fill="#060D18" /><rect x={180} y={Y - HB + 10} width={A.laenge(U)} height={HB * 2 - 20} fill="#1B2433" /><rect x={180} y={Y - HB + 10} width={A.laenge(kante)} height={HB * 2 - 20} fill={stufe === 2 && t > 5.2 ? '#1F6B4E' : '#46536A'} />
      {[-60, -36, -12, 12, 36, 60].map((d) => <rect key={d} x={196} y={Y + d - 7} width={52} height={14} fill="white" opacity={0.85} />)}
      {Array.from({length: 16}, (_, i) => 290 + i * 92).map((x) => <rect key={x} x={x} y={Y - 5} width={52} height={10} fill="white" opacity={x + 52 < xk ? 0.85 : stufe ? 0.04 : 0.12} />)}
      {Array.from({length: 41}, (_, i) => 180 + (i * 1580) / 40).map((x) => { const a = c01((xk - x) / 24 + 1) * c01((roll * 1800 + 60 - (x - 180)) / 90); return [Y - HB, Y + HB].map((y) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={26} fill="url(#fr-l)" opacity={a * 0.8} /><circle cx={x} cy={y} r={6.5} fill={a > 0.5 ? '#FFF3CF' : '#3A485E'} /></g>); })}
      {[[E, 0], [G, 1]].map(([w, i]) => t > (i ? 5.2 : 3.5) && <path key={w} d={`M${A.p(w)} ${Y - HB - 16}V${Y + HB + 16}`} stroke={i ? '#5CF5A9' : '#FFC25A'} strokeWidth={7} strokeDasharray={stufe === 2 && !i ? '6 12' : undefined} strokeLinecap="round" />)}
      <g opacity={lauf(t, 3.5, 3.9)}><Text x={(A.p(E) + A.p(U)) / 2} y={Y + 2} g={42} dick={800} f="#8FA3C0">{m(U - E)} Mio. €</Text><Text x={(A.p(E) + A.p(U)) / 2} y={Y + 46} g={29} dick={600} eng={0} f="#8FA3C0">laufender Betrieb: Löhne, Material und mehr (Saldo)</Text></g>
      <g opacity={lauf(t, 5.3, 5.7)}><Text x={(A.p(G) + A.p(E)) / 2 + 4} y={Y - 22} g={38} dick={800} f="#8FA3C0">{m(E - G)} Mio. €</Text><Text x={(A.p(G) + A.p(E)) / 2 + 4} y={Y + 22} g={29} dick={600} eng={0} f="#8FA3C0">Abschreibung,</Text><Text x={(A.p(G) + A.p(E)) / 2 + 4} y={Y + 58} g={29} dick={600} eng={0} f="#8FA3C0">Zinsen, Steuern</Text></g>
      <Flieger x={mix(120, 2300, lauf(t, 0.4, 2.5))} y={Y} s={1} />
      {ende && <g opacity={lauf(t, 5.3, 5.7)}><path d={`M180 ${Y + 124}V${Y + 142}H${A.p(G)}V${Y + 124}M${(180 + A.p(G)) / 2} ${Y + 142}V${Y + 196}`} stroke="#5CF5A9" strokeWidth={6} fill="none" /><Text x={180} y={Y + 250} g={56} a="start" f="#B9FFD9">{an(G)} vom Umsatz</Text></g>}
      {/* Kennzahlentafel: Zahlen wie im Original, Tabelle nachgesetzt */}
      <g transform={`translate(0 ${mix(-420, 0, papier)}) rotate(-0.6 960 230)`}><path d={rund(422, 62, 1100, 340, 8)} fill="#030914" opacity={0.5} /><Form d={rund(410, 46, 1100, 340, 8)} f="#F8F6EF" s="#DAD6C8" w={5} licht={[-6, -8]} /><Text x={450} y={104} g={34} a="start" dick={800} eng={-0.01} f="#1B2B44">Kennzahlen 2025 Fraport-Konzern</Text><Text x={1470} y={104} g={27} a="end" dick={600} eng={0} f="#5D687A">in Mio. €</Text><path d="M450 126H1470" stroke="#1B2B44" strokeWidth={5} />
        {ZEILEN.map(([n, w], i) => { const y = 190 + i * 76; return <g key={n}>{stufe === i && <rect x={440} y={y - 48} width={1040} height={68} rx={8} fill={i === 2 ? '#A8F0C8' : '#FFE08A'} opacity={lauf(t, [0.4, 2.7, 4.6][i], [0.8, 3, 4.9][i])} />}<Text x={456} y={y} g={42} a="start" dick={700} eng={-0.01} f="#1B2430">{n}{i === 1 && <tspan fontSize={27} fontWeight={600} fill="#5D687A"> Gewinn vor Zinsen, Steuern, Abschreibung</tspan>}</Text><Text x={1464} y={y} g={42} a="end" dick={800} eng={0} f="#1B2430" o={1}>{m(w)}</Text>{i < 2 && <path d={`M450 ${y + 24}H1470`} stroke="#C9C5B6" strokeWidth={2} />}</g>; })}
      </g>
      <Fuss quer grund="7,16,31" wort={t < 2.7 ? 'So lang ist der Umsatz.' : t < 4.6 ? 'Der laufende Betrieb frisst zwei Drittel.' : 'Vom Umsatz bleibt gut ein Zehntel Gewinn.'} quelle="Fraport AG, Kennzahlen 2025 (Konzern), Tabelle nachgesetzt · Längen maßstäblich" />
    </Bild>
  );
};
