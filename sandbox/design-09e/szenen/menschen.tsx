import React from 'react';
import {Form, rund, Schlagschatten, Stil, Text} from '../../../src/v2/form';
import {Antlitz, Kopf, Miene, MIENEN, mische, Person, Profil} from '../../../src/v2/gesicht';
import {Figur, gang, GRIFFE, Hand, POSEN} from '../../../src/v2/figur';
import {ton} from '../../../src/v2/rechnen';

export const Feld: React.FC<{x: number; y: number; b: number; h: number; f: string; t: string; tf?: string; children: React.ReactNode}> = ({x, y, b, h, f, t, tf = '#1A1512', children}) => <g transform={`translate(${x} ${y})`}><clipPath id={`f${x}-${y}`}><rect width={b} height={h} /></clipPath><g clipPath={`url(#f${x}-${y})`}><rect width={b} height={h} fill={f} />{children}</g><Text x={18} y={34} g={22} f={tf} a="start" dick={700} eng={0}>{t}</Text></g>;
export const Bogen: React.FC<{b: number; h: number; children: React.ReactNode}> = ({b, h, children}) => <svg viewBox={`0 0 ${b} ${h}`} width={b} height={h} style={{background: '#11161B'}}>{children}</svg>;

const LEUTE: {t: string; f: string; p: Person; m: Partial<Miene>; dreh?: number; neig?: number; profil?: boolean; stil?: object; hut?: React.ReactNode; hals: string}[] = [
  {t: 'Kind, 7, staunt', f: '#F4C95D', hals: '#D2553F', p: {haut: '#F0C39A', haar: '#B5642C', frisur: 'igel', b: 1.02, h: 0.9, kiefer: 0.62, kinn: 0.05, wangen: 1, alter: 0, sprossen: true, nase: {art: 'knopf', breit: 0.1}, iris: '#4F7FA8'}, m: MIENEN.erschrocken},
  {t: 'Rentnerin, 81, misstrauisch', f: '#8FB6B0', hals: '#5B3B63', p: {haut: '#EBC4A6', haar: '#E4E2DC', frisur: 'dutt', b: 0.88, h: 1.04, kiefer: 0.35, kinn: 0.55, wangen: 0.1, alter: 1, augen: 'mandel', brille: 'halb', brilleF: '#7A2E3A', nase: {art: 'voll', lang: 0.8, breit: 0.5}, ring: '#E8C547'}, m: MIENEN.skeptisch, dreh: 0.35},
  {t: 'Schmied, 52, wütend', f: '#D9774A', hals: '#3B3F45', p: {haut: '#C98E66', haar: '#3A2A20', frisur: 'keine', b: 1.18, h: 1.02, kiefer: 1, kinn: 0, alter: 0.6, bart: 'voll', nase: {art: 'voll', lang: 0.6, breit: 1}, brauen: 1.6}, m: MIENEN.wut, dreh: -0.3},
  {t: 'Studentin, 23, froh', f: '#B9D8F2', hals: '#F2F0EA', p: {haut: '#7A4A2E', haar: '#1E1512', frisur: 'locken', b: 0.95, h: 0.98, kiefer: 0.4, kinn: 0.35, alter: 0.3, augen: 'mandel', lippe: '#A84452', nase: {art: 'voll', lang: 0.3, breit: 0.7}, ring: '#F2C94C'}, m: MIENEN.lacht, dreh: 0.2, neig: -6},
  {t: 'Bote, 34, Profil', f: '#5D7B4C', hals: '#E8B93A', p: {haut: '#D8A27A', haar: '#241A14', frisur: 'kurz', kiefer: 0.7, kinn: 0.6, alter: 0.4, bart: 'stoppeln', nase: {lang: 0.9}}, m: MIENEN.ruhig, profil: true},
  {t: 'Ärztin, 45, müde', f: '#E6DFD0', hals: '#FFFFFF', p: {haut: '#C99A72', haar: '#2C2420', frisur: 'tuch', tuch: '#2F6F73', b: 0.92, h: 1.02, kiefer: 0.4, kinn: 0.5, alter: 0.5, augen: 'mandel', lippe: '#9C4A4A', nase: {art: 'strich', lang: 0.6}}, m: MIENEN.muede, dreh: 0.1},
  {t: 'Großvater, 88, Sorge', f: '#43516B', hals: '#B9A07A', p: {haut: '#E8BFA0', haar: '#CFCBC2', frisur: 'kranz', b: 0.94, h: 1.14, kiefer: 0.55, kinn: 0.4, wangen: -0.4, alter: 1, ohr: 1.35, bart: 'schnurr', nase: {art: 'voll', lang: 1, breit: 0.7}, augen: 'mandel'}, m: MIENEN.sorge, neig: 5},
  {t: 'ohne Kontur, Punktaugen', f: '#F3A6A0', hals: '#7D2E46', p: {haut: '#F7DCC6', haar: '#7D2E46', frisur: 'bob', b: 1, h: 0.92, kiefer: 0.5, kinn: 0.2, alter: 0.3, augen: 'punkt', brauen: 0.7, nase: {art: 'strich', lang: 0.1}}, m: MIENEN.froh, stil: {kontur: null, tiefe: 0.12}},
  {t: 'Frau, 60, Profil', f: '#2E2A3F', hals: '#C8463C', p: {haut: '#A56B45', haar: '#8E8A86', frisur: 'dutt', kiefer: 0.4, kinn: 0.3, alter: 0.65, brille: 'rund', nase: {lang: 0.5}}, m: {...MIENEN.ruhig, blick: [0.3, 0.6]}, profil: true},
  {t: 'Teenager, 15, genervt', f: '#9ED0A5', hals: '#22262B', p: {haut: '#EBC6A0', haar: '#2A2230', frisur: 'lang', b: 0.86, h: 1.02, kiefer: 0.25, kinn: 0.6, alter: 0.25, augen: 'voll', r: 24, nase: {art: 'knopf', breit: 0}, brille: 'eckig'}, m: mische(MIENEN.skeptisch, MIENEN.muede, 0.5), dreh: -0.2, neig: 7},
  {t: 'eigener Hut als Zusatz', f: '#C9A36A', hals: '#4A5D3A', p: {haut: '#D9A982', haar: '#6B4A2C', frisur: 'keine', b: 1.05, h: 1, kiefer: 0.8, kinn: 0.1, alter: 0.7, bart: 'kinn', nase: {art: 'knopf', breit: 1}}, m: MIENEN.froh, dreh: 0.3, hut: <g><Form d="M-100 -76Q-104 -190 0 -196Q104 -190 100 -76Z" f="#E9D7A4" /><Form d="M-190 -66Q0 -120 190 -66Q0 -34 -190 -66Z" f="#D9C184" /></g>},
];
export const Gesichter: React.FC = () => (
  <Bogen b={2000} h={1290}>
    {LEUTE.map((l, i) => { const X = (i % 4) * 500, Y = Math.floor(i / 4) * 430, hell = ['#43516B', '#2E2A3F', '#5D7B4C'].includes(l.f); return <Feld key={l.t} x={X} y={Y} b={490} h={420} f={l.f} t={l.t} tf={hell ? 'white' : undefined}><Stil {...l.stil}><g transform="translate(245 232)">{!l.profil && <Kopf p={l.p} dreh={l.dreh} neig={l.neig} teil="haar" />}<Form d="M-190 260Q-180 150 -60 140L-40 90H40L60 140Q180 150 190 260Z" f={l.hals} /><Form d={rund(-36, 70, 72, 84, 30)} f={ton(l.p.haut, -0.14)} />{l.profil ? <Profil p={l.p} m={l.m} neig={l.neig} /> : <Kopf p={l.p} m={l.m} dreh={l.dreh} neig={l.neig} vorn={l.hut} teil="gesicht" />}</g></Stil></Feld>; })}
    <Feld x={1500} y={860} b={490} h={420} f="#DDE3E6" t="Gesicht auf einem Gegenstand"><g transform="translate(245 232)"><Form d="M-120 -150H60L130 -80V150H-120Z" f="#FFFDF6" /><Form d="M60 -150V-80H130Z" f="#D9D2BE" /><path d="M-84 96H92M-84 122H40" stroke="#B9B29C" strokeWidth={10} strokeLinecap="round" /><Antlitz m={MIENEN.sorge} haut="#FFFDF6" r={24} ab={40} mundY={62} mundB={26} /></g></Feld>
  </Bogen>
);

const Muenze = <Form d="M20 -44a34 34 0 1 1 68 0a34 34 0 1 1 -68 0Z" f="#F2C14E" />;
const Schein = <g transform="translate(20 -20) rotate(-8)"><Form d={rund(0, -40, 210, 90, 8)} f="#8FC7A0" /><circle cx={105} cy={5} r={26} fill="#5E9E73" /></g>;
export const Haende: React.FC = () => {
  const H: [string, string, React.ReactNode][] = [
    ['offen', '#F2D2B4', <Hand key="a" haut="#E8B48C" g={GRIFFE.offen} />], ['hält eine Münze', '#3D5A6C', <Hand key="b" haut="#8A5636" g={GRIFFE.pinzette} haelt={Muenze} />], ['greift einen Schein', '#E9E4D4', <Hand key="c" haut="#D9A37C" g={GRIFFE.greift} haelt={Schein} />], ['Faust', '#C65B45', <Hand key="d" haut="#F0C8A8" g={GRIFFE.faust} dick={1.15} />],
    ['zeigt, alt', '#7C8F6A', <Hand key="e" haut="#E3BC9C" g={GRIFFE.zeigt} falten={1} dick={0.86} />], ['Nagellack, halb gebeugt', '#F0B7C0', <Hand key="f" haut="#6B4028" g={mische(GRIFFE.offen, GRIFFE.faust, 0.35)} naegel="#D7263D" lang={1.12} dick={0.9} />], ['Daumen hoch', '#F5D36B', <Hand key="g" haut="#D8A077" g={GRIFFE.daumen} />], ['ohne Kontur, Handschuh', '#24303A', <Stil key="h" kontur={null}><Hand haut="#E9A13B" g={GRIFFE.flach} dick={1.2} /></Stil>],
  ];
  return <Bogen b={2000} h={700}>{H.map(([t, f, n], i) => <Feld key={t} x={(i % 4) * 500} y={Math.floor(i / 4) * 350} b={490} h={340} f={f} t={t} tf={['#3D5A6C', '#24303A', '#C65B45', '#7C8F6A'].includes(f) ? 'white' : undefined}><g transform="translate(170 185) scale(1.7)">{n}</g></Feld>)}</Bogen>;
};

const [KIND, OMA, SCHMIED, STUD, BOTE, ARZT] = LEUTE.map((l) => l.p), OPA = LEUTE[6].p, TEEN = LEUTE[9].p;
const Kiste = <g><Form d={rund(-40, -90, 230, 180, 6)} f="#C99A5B" /><path d="M60 -90V90" stroke="#A87A3C" strokeWidth={26} /></g>;
export const Koerper: React.FC = () => {
  const s = 120, W = [0, 60, 120, 180];
  return (
    <Bogen b={2000} h={1400}>
      <Feld x={0} y={0} b={990} h={690} f="#EFE3CC" t="Fünf Körperbauten, ein Werkzeug"><rect y={610} width={990} height={90} fill="#D9C7A3" />
        <g transform="translate(110 612)"><Figur p={KIND} m={MIENEN.froh} kl={{oben: '#D2553F', unten: '#3C5A8A', aermel: 'kurz', schuhe: '#F2F0EA'}} k={{h: 290, kopf: 0.31, bein: 0.36, schulter: 0.23, huefte: 0.19, arm: 0.085, beinD: 0.11}} pose={POSEN.jubelt} griffL={GRIFFE.offen} griffR={GRIFFE.offen} /></g>
        <g transform="translate(300 612)"><Figur p={OMA} m={MIENEN.skeptisch} dreh={0.3} kl={{oben: '#5B3B63', unten: '#5B3B63', art: 'kleid', lang: 0.75, schuhe: '#2A1E2C'}} k={{h: 440, kopf: 0.22, bein: 0.4, schulter: 0.19, huefte: 0.2, bauch: 0.16}} pose={POSEN.denkt} griffR={GRIFFE.pinzette} /></g>
        <g transform="translate(500 612)"><Figur p={SCHMIED} m={MIENEN.wut} kl={{oben: '#8A8F96', unten: '#2B3340', aermel: 'kurz', vorn: <Form d="M-54 -130H54L64 90H-64Z" f="#6B4226" />}} k={{h: 540, kopf: 0.19, schulter: 0.32, huefte: 0.24, bauch: 0.24, arm: 0.105, beinD: 0.12}} griffL={GRIFFE.faust} griffR={GRIFFE.faust} /></g>
        <g transform="translate(700 612)"><Figur p={ARZT} m={MIENEN.ruhig} kl={{oben: '#FFFFFF', unten: '#7FA9B8', art: 'mantel', lang: 0.4}} k={{h: 530, kopf: 0.16, bein: 0.5, schulter: 0.2, huefte: 0.15}} pose={POSEN.zeigt} griffR={GRIFFE.zeigt} /></g>
        <g transform="translate(900 612)"><Figur p={TEEN} m={MIENEN.muede} kl={{oben: '#22262B', unten: '#5C6B7A', schuhe: '#E4572E'}} k={{h: 500, kopf: 0.19, bein: 0.5, schulter: 0.17, huefte: 0.12, arm: 0.06, beinD: 0.075}} /></g>
      </Feld>
      <Feld x={1000} y={0} b={1000} h={690} f="#F29E4C" t="Gang: vier Zeitpunkte, der Standfuß bleibt stehen"><rect y={590} width={1000} height={110} fill="#7A3E1D" />
        {W.map((w, i) => <g key={w} transform={`translate(${140 + i * 235} 600)`}><Schlagschatten neig={58} lang={0.35} weich={3} o={0.4}><Figur p={BOTE} seite kl={{oben: '#2B3A67', unten: '#1B2238'}} k={{h: 470, kopf: 0.17}} pose={gang(w, s, 470)} /></Schlagschatten><Figur p={BOTE} seite kl={{oben: '#E8B93A', unten: '#2B3A67'}} k={{h: 470, kopf: 0.17}} pose={gang(w, s, 470)} /></g>)}
      </Feld>
      <Feld x={0} y={700} b={990} h={690} f="#22333B" t="Ducken und Sitzen" tf="white"><rect y={610} width={990} height={90} fill="#0F1B21" /><path d="M0 0H520V300L0 380Z" fill="#0F1B21" />
        <g transform="translate(150 612)"><Figur p={STUD} seite m={MIENEN.sorge} kl={{oben: '#EAE0D5', unten: '#C6AC8F'}} k={{h: 430, kopf: 0.18}} pose={gang(40, 90, 430, 0.85)} /></g><g transform="translate(370 612)"><Figur p={STUD} seite m={MIENEN.sorge} kl={{oben: '#EAE0D5', unten: '#C6AC8F'}} k={{h: 430, kopf: 0.18}} pose={gang(110, 90, 430, 0.45)} /></g>
        <g transform="translate(700 612)"><Form d={rund(-80, -130, 130, 130, 10)} f="#7A4B2A" /><Form d={rund(-96, -330, 26, 330, 10)} f="#5E3820" /><Figur p={OPA} seite m={MIENEN.sorge} kl={{oben: '#B9A07A', unten: '#4A4238'}} k={{h: 490, kopf: 0.19, bauch: 0.2}} pose={POSEN.sitzt} haeltR={<Form d={rund(10, -90, 120, 160, 4)} f="#FFFDF6" />} /></g>
      </Feld>
      <Feld x={1000} y={700} b={1000} h={690} f="#BFD7C9" t="Hände erreichen Gegenstände"><rect y={610} width={1000} height={90} fill="#8FB29E" />
        <g transform="translate(230 612)"><Figur p={BOTE} seite kl={{oben: '#D2553F', unten: '#33415C'}} k={{h: 500, kopf: 0.17}} pose={{...POSEN.traegt, neig: -6}} zielL={[120, -250]} zielR={[125, -235]} haeltR={Kiste} gerade /></g>
        <g transform="translate(620 612)"><Form d={rund(40, -300, 300, 24, 6)} f="#7A5230" /><Form d={rund(70, -276, 22, 276, 4)} f="#5E3D22" /><Form d={rund(290, -276, 22, 276, 4)} f="#5E3D22" /><Form d="M150 -300Q140 -380 190 -384Q240 -380 230 -300Z" f="#E88FA0" /><Figur p={OMA} seite m={MIENEN.froh} kl={{oben: '#3E6B5A', unten: '#3E6B5A', art: 'kleid', lang: 0.7}} k={{h: 460, kopf: 0.2, bauch: 0.14}} pose={{...POSEN.steht, neig: 9, handL: [0.1, -0.5]}} zielR={[168, -418]} griffR={GRIFFE.pinzette} drehR={30} haeltR={Muenze} /></g>
      </Feld>
    </Bogen>
  );
};
