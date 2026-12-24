import React from 'react';
import {Form, rund, Text, Verlauf} from '../../../src/v2/form';
import {Blick, blickZwischen, einstellung, sicht} from '../../../src/v2/kamera';
import {mix, P} from '../../../src/v2/rechnen';
import {cent, euro} from '../../../src/v2/rechnung';
import {Bild, Fuss, lauf} from '../../design-09c2/v2';
import {Probe, QUER, useT} from '../kern';

// Harte Schnitte als Argument: Jeder Schalter sieht für sich in Ordnung aus. Erst die Totale zeigt, dass alle in dieselbe Kasse greifen. Stark vereinfachtes Cum-Ex
const SX = [300, 960, 1620], TISCH = 700, KASSE: P = [960, 190], TOTAL: Blick = {x: 960, y: 410, z: 1}, STEUER = cent(25);
export const SCHNITTE = [0, 2, 3.7, 5.4];
const wann = [0.6, 2.4, 4.1];
export const kasse = (t: number) => (t > wann[0] + 0.8 ? STEUER : 0) - (t > wann[1] + 0.8 ? STEUER : 0) - (t > wann[2] + 0.8 ? STEUER : 0);
const Schein: React.FC<{p: P; dreh?: number}> = ({p, dreh = 0}) => <g transform={`translate(${p[0]} ${p[1]}) rotate(${dreh})`}><Form d={rund(-66, -34, 132, 68, 6)} f="#5FBF7F" w={5} licht={[-5, -5]} /><ellipse rx={44} ry={23} fill="#DDF5E2" stroke="#03110B" strokeWidth={4} /><Text x={0} y={9} g={25} f="#12402A">25 €</Text></g>;
export const CumEx: Probe = ({fest}) => {
  const t = useT(), e = einstellung(t, SCHNITTE, 9), nahe = (i: number): Blick => ({x: SX[i], y: 556, z: 2.4}), schub: Blick = {...nahe(Math.min(e.nr, 2)), z: 2.4 + 0.07 * e.k};
  const b = fest ? TOTAL : e.nr < 3 ? schub : blickZwischen({...nahe(2), z: 2.47}, TOTAL, lauf(e.t, 0, 1.7)), stand = kasse(t), rot = lauf(t, 7.3, 7.8);
  return (
    <Bild b={1920} h={1080} grund="#1E3440">
      <Verlauf id="cu-w" stufen={[[0, '#35586A'], [1, '#27414F']]} /><Verlauf id="cu-t" stufen={[[0, '#B9794A'], [1, '#7C4B2B']]} />
      <g transform={sicht(b, QUER)}>
        <rect x={-600} y={-600} width={3120} height={2200} fill="url(#cu-w)" />{new Array(16).fill(0).map((_, i) => <path key={i} d={`M${-540 + i * 200} -600V${TISCH}`} stroke="#1C303B" strokeWidth={5} opacity={0.5} />)}
        {/* Rohrpost zwischen Kasse und Schaltern */}
        {SX.map((x, i) => { const d = i === 1 ? `M960 ${KASSE[1] + 90}V400` : `M${KASSE[0] + (i ? 210 : -210)} ${KASSE[1]}H${x}V400`; return <g key={x} fill="none" strokeLinejoin="round"><path d={d} stroke="#03110B" strokeWidth={48} /><path d={d} stroke={i === 0 ? '#3E8C6A' : rot > 0 ? '#B4473F' : '#5F8596'} strokeWidth={35} /><path d={d} stroke="white" strokeWidth={5} opacity={0.25} transform="translate(-8 -8)" /></g>; })}
        {/* Eine Kasse für alle */}
        <Form d={rund(KASSE[0] - 220, KASSE[1] - 116, 440, 232, 20)} f="#8C99A3" /><Form d={rund(KASSE[0] - 180, KASSE[1] - 46, 360, 128, 10)} f={stand < 0 ? '#4A1A1E' : '#0D1A2B'} w={6} /><Text x={KASSE[0]} y={KASSE[1] - 66} g={34} dick={800} f="#1B2430">Staatskasse</Text><Text x={KASSE[0]} y={KASSE[1] + 46} g={86} f={stand < 0 ? '#FF8B7E' : '#F4FFF9'}>{stand > 0 ? '+' : ''}{euro(stand)}</Text>
        {SX.map((x, i) => { const s = lauf(t, wann[i], wann[i] + 0.8), rein = i === 0, p: P = [x, mix(rein ? TISCH - 60 : 440, rein ? 440 : TISCH - 60, s)]; return <g key={x}>
          <Form d={rund(x - 240, 400, 480, 60, 12)} f={rein ? '#2F8F68' : '#C98A3A'} /><Text x={x} y={444} g={38} dick={800}>{rein ? 'Steuer zahlen' : `Erstattung ${i}`}</Text>
          <path d={rund(x - 210, 464, 420, 236, 4)} fill="#12242E" stroke="#03110B" strokeWidth={7} /><path d={`M${x - 206} 468h412v10h-412Z`} fill="#03110B" opacity={0.5} /><path d={`M${x - 150} 690L${x - 40} 474M${x - 90} 690L${x + 20} 474`} stroke="#8FD0DC" strokeWidth={14} opacity={0.13} />
          <clipPath id={`cu-${i}`}><rect x={x - 206} y={466} width={412} height={300} /></clipPath><g clipPath={`url(#cu-${i})`}>{(rein ? s < 1 : s > 0) && <Schein p={[p[0] + (rein ? 0 : 92), p[1]]} dreh={(1 - s) * (rein ? -4 : 6)} />}</g>
          {!rein && <g transform={`translate(${x - 92} ${mix(TISCH + 130, TISCH - 72, lauf(t, wann[i] - 0.45, wann[i]))}) rotate(-4)`}><Form d={rund(-82, -100, 164, 160, 5)} f="#FBF7EC" w={5} licht={[-5, -5]} /><Text x={0} y={-64} g={20} dick={800} eng={0} f="#1B2430">Bescheinigung</Text><path d="M-60 -44h120M-60 -26h96" stroke="#C9BEA3" strokeWidth={6} /><Text x={0} y={12} g={18} dick={700} eng={0} f="#1B2430">gezahlte Steuer</Text><Text x={0} y={46} g={34} f="#1B2430">25 €</Text></g>}
          <Form d={rund(x - 270, TISCH, 540, 40, 8)} f="#E0A56B" /><path d={`M${x - 256} ${TISCH + 40}h512V1500h-512Z`} fill="url(#cu-t)" stroke="#03110B" strokeWidth={7} /></g>; })}
        <path d={`M-600 1180H2520V1700H-600Z`} fill="#14242C" />
      </g>
      <Fuss quer grund="8,18,25" wort={t < 2 ? 'Einmal Steuer gezahlt.' : t < 3.7 ? 'Mit Nachweis zurückgeholt.' : t < 5.6 ? 'Und noch einmal zurückgeholt.' : 'Das Minus zahlt die Allgemeinheit.'} quelle="Cum-Ex, stark vereinfacht, Beispielbetrag · strafbar als Steuerhinterziehung: BGH, 28.07.2021, 1 StR 519/20" />
    </Bild>
  );
};
