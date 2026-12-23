import React from 'react';
import {Fuellung, rund, Text} from '../../../src/v2/form';
import {P, schraeg, zufall} from '../../../src/v2/rechnen';
import {Quader} from '../../../src/v2/raum';
import {buche, Buchung, cent, euro, Ziffern} from '../../../src/v2/rechnung';
import {bogen, strecke} from '../../../src/v2/verbindung';
import {Verblassen} from '../../../src/v2/wandel';
import {auf, Bild, useT} from '../kern';

// MENGE + LEBENDE RECHNUNG, Langvideo. Thema: Wie eine Versicherung funktioniert. Welt: verschneites Dorf als Modell, schräg von oben
const S = 20, Z = 10, an = schraeg([830, 210], 34, 0.62), o0 = schraeg([0, 0], 34, 0.62);
const ROH: P[] = Array.from({length: S * Z}, (_, i): P => { const x = (i % S) * 62 - 560 + (zufall(`h${i}`) - 0.5) * 12, z = -Math.floor(i / S) * 84 - 60 + (zufall(`z${i}`) - 0.5) * 14, q = an(x + Math.floor((i % S) / 5) * 34, 0, z); return [q[0], q[1]]; });
// In die Bildfläche einpassen: 60–1370 breit, darunter Platz für die Fußzeile
const GR = 1290 / (Math.max(...ROH.map((p) => p[0])) - Math.min(...ROH.map((p) => p[0]))), HAUS = ROH.map((p): P => [80 + (p[0] - Math.min(...ROH.map((q) => q[0]))) * GR, 250 + (p[1] - Math.min(...ROH.map((q) => q[1]))) * GR]);
const BRENNT = [68, 131], TOPF: P = [1660, 620], DACH = ['#D9583F', '#B9432F', '#E27A4C', '#8D3B3B'];
const BUCH: Buchung[] = [...HAUS.map((_, i): Buchung => ({t: 0.8 + zufall(`t${i}`) * 2.2, dauer: 0.9, von: `h${i}`, nach: 'topf', betrag: cent(50), stueck: 1})), ...BRENNT.map((i): Buchung => ({t: 5.2, dauer: 2, von: 'topf', nach: `h${i}`, betrag: cent(5000), stueck: 25}))];
const ANFANG = Object.fromEntries([...HAUS.map((_, i) => [`h${i}`, cent(50)]), ['topf', 0]]) as Record<string, number>;
const pq = (x: number, y: number, z: number): P => { const q = o0(x, y, z); return [q[0], q[1]]; };
const Haus: React.FC<{i: number; glut?: number}> = ({i, glut = 0}) => { const d = DACH[Math.floor(zufall(`f${i}`) * 4)], a = pq(-19, -26, -15), b = pq(19, -26, -15), c = pq(-19, -26, 15), e = pq(19, -26, 15), f = pq(-19, -50, 0), g = pq(19, -50, 0);
  return <g><path d={`M${pq(-19, 0, -15)}L${pq(19, 0, -15)}L${pq(56, 0, 6)}L${pq(20, 0, 18)}Z`} fill="#8FA9C4" opacity={0.5} /><Quader an={o0} ort={[-19, -26, -15]} mass={[38, 26, 30]} f="#F4E7D3" farben={{vorn: '#F4E7D3', rechts: '#D9C3A5', links: '#D9C3A5'}} />
    <path d={`M${a}L${f}L${c}Z`} fill="#D9C3A5" /><path d={`M${b}L${g}L${e}Z`} fill="#D9C3A5" /><path d={`M${c}L${e}L${g}L${f}Z`} fill={d} /><path d={`M${a}L${b}L${g}L${f}Z`} fill={d} /><path d={`M${f}L${g}L${pq(19, -43, -4.5)}L${pq(-19, -43, -4.5)}Z`} fill="white" opacity={0.9} />
    {[-9, 9].map((x) => <path key={x} d={`M${pq(x - 4, -17, -15)}L${pq(x + 4, -17, -15)}L${pq(x + 4, -8, -15)}L${pq(x - 4, -8, -15)}Z`} fill={glut > 0 ? '#FF7A1A' : '#F7B733'} />)}</g>; };
const Flamme: React.FC<{t: number; k: number}> = ({t, k}) => <g transform={`translate(0 -34) scale(${k * 1.5})`}>{[-16, 0, 16].map((x, j) => { const h = 62 + Math.sin(t * 11 + j * 2) * 12 + (j === 1 ? 24 : 0); return <g key={x}><path d={`M${x - 15} 6Q${x - 20} ${-h * 0.5} ${x + Math.sin(t * 9 + j) * 7} ${-h}Q${x + 20} ${-h * 0.4} ${x + 15} 6Z`} fill="#F2541B" /><path d={`M${x - 8} 6Q${x - 9} ${-h * 0.3} ${x} ${-h * 0.58}Q${x + 10} ${-h * 0.25} ${x + 8} 6Z`} fill="#FFD23F" /></g>; })}</g>;
const Muenze: React.FC<{p: P; r?: number}> = ({p, r = 10}) => <g transform={`translate(${p[0]} ${p[1]})`}><circle r={r} fill="#C98A1E" /><circle cx={-1.5} cy={-1.5} r={r - 1.5} fill="#FFD35A" /></g>;
export const Dorf: React.FC = () => {
  const t = useT(), s = buche(ANFANG, BUCH, t, {weg: 0.55}), k = s.konten.topf / cent(10000), brand = auf(t, 3.9, 0.4) * (1 - auf(t, 6.6, 0.6)), glas = rund(TOPF[0] - 150, TOPF[1] - 260, 300, 520, [40, 40, 70, 70]), folge = HAUS.map((_, i) => i).sort((a, b) => HAUS[a][1] - HAUS[b][1]);
  const weg = (b: Buchung) => { const haus = HAUS[Number((b.von === 'topf' ? b.nach : b.von).slice(1))], h: P = [haus[0], haus[1] - 40], o: P = [TOPF[0], TOPF[1] - 275]; return b.von === 'topf' ? bogen(o, h, -125, 110, 0.4) : bogen(h, o, -60, 80, 0.34); };
  return <Bild b={1920} h={1080} f="#C9DCEB">
    <path d="M0 0H1920V1080H0Z" fill="#DCE9F2" /><path d="M0 150Q420 40 860 110T1920 60V0H0Z" fill="#AFC8DC" /><ellipse cx={TOPF[0]} cy={TOPF[1] + 262} rx={220} ry={38} fill="#8FA9C4" opacity={0.5} />
    {folge.map((i) => { const b = BRENNT.includes(i), ru = b ? auf(t, 4.2, 0.8) * (1 - auf(t, 6.9, 0.7)) : 0; return <g key={i} transform={`translate(${HAUS[i][0].toFixed(1)} ${HAUS[i][1].toFixed(1)}) scale(${GR.toFixed(3)})`} opacity={b || t < 3.9 ? 1 : 1 - 0.45 * brand}><Verblassen k={ru} zu="flaeche" f="#3A2A2A"><Haus i={i} glut={brand} /></Verblassen>{b && brand > 0 && <Flamme t={t} k={brand} />}</g>; })}
    <path d={glas} fill="white" opacity={0.5} /><Fuellung d={glas} k={k} f="#FFC93C" /><path d={glas} fill="none" stroke="#5F7F9C" strokeWidth={12} /><path d={`M${TOPF[0] - 112} ${TOPF[1] - 200}V${TOPF[1] + 120}`} stroke="white" strokeWidth={16} strokeLinecap="round" opacity={0.75} /><ellipse cx={TOPF[0]} cy={TOPF[1] - 262} rx={162} ry={24} fill="#2F4B66" /><ellipse cx={TOPF[0]} cy={TOPF[1] - 266} rx={136} ry={14} fill="#A9C0D4" />
    {s.laufend.flatMap(({i, b, wo}) => { const w = strecke(weg(b)); return wo.map((q, j) => <Muenze key={`${i}-${j}`} p={w.bei(q).p} r={b.von === 'topf' ? 13 : 10} />); })}
    <Ziffern x={TOPF[0]} y={TOPF[1] + 30} g={66} f="#1D3246" neu={euro(s.konten.topf, {nachkomma: 0})} />
    <Text x={70} y={112} g={64} a="start" f="#1D3246">{t < 3.9 ? '200 Haushalte zahlen je 50 €' : t < 7 ? 'Bei zweien brennt es.' : 'Jeder zahlt wenig. Zwei brauchen viel.'}</Text>
    <Text x={70} y={1036} g={28} a="start" f="#4F6C86" eng={0} dick={600}>Erfundenes Modell: 2 Schäden zu je 5.000 €, ohne Kosten und Gewinn der Versicherung</Text>
  </Bild>;
};
