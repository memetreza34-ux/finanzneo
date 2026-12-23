import React from 'react';
import {GRIFFE} from '../../../src/v2/figur';
import {Form, rund, Stil, Text, V2} from '../../../src/v2/form';
import {MIENEN, Person} from '../../../src/v2/gesicht';
import {ausgleich, Leib, schreite, STAND, V2_BAU} from '../../../src/v2/leib';
import {P} from '../../../src/v2/rechnen';
import {useT} from '../kern';

export const LENA: Person = {haut: '#F0BE96', haar: '#7A4122', frisur: 'zopf', iris: '#3C8C6A', kinn: 0.25, kiefer: 0.45};
export const BEN: Person = {haut: '#8F5C3C', haar: '#1C1310', frisur: 'locken', iris: '#3A2415', kiefer: 0.65};
export const OMA: Person = {haut: '#F2CDAE', haar: '#D9DDE2', frisur: 'dutt', alter: 0.9, brille: 'halb', b: 0.94, h: 0.94, nase: {art: 'knopf', breit: 0.5}};
export const KIND: Person = {haut: '#E3B48F', haar: '#C2592F', frisur: 'igel', alter: 0.08, h: 0.94, kiefer: 0.6, nase: {art: 'knopf'}, sprossen: true};
/** Prüfblatt der Haltungen, keine Szene */
export const Koerperblatt: React.FC = () => {
  const t = useT(), F = (x: number): P => [x, 960], kiste = (x: number, y: number) => <Form d={rund(x - 75, y - 60, 150, 120, 8)} f="#D79A54" />;
  const zug = ausgleich(V2_BAU, F(820), {...STAND, fL: [-95, 0], fR: [60, 0]}, 0.6, {an: [1010, 640], zug: 0.22}), last = ausgleich({...V2_BAU, bauch: 0.16, schulter: 0.28}, F(1220), STAND, 0.6, {an: [1370, 640], last: 0.3});
  return <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{background: '#2B6F6A'}}><rect y={960} width={1920} height={120} fill="#123F3B" /><Stil {...V2}>
    <Leib p={LENA} wo={F(190)} k={{h: 760}} H={{gewicht: 0.8, fL: [-50, 0], fR: [50, 0], ferseL: 12}} kl={{oben: '#FFB83F', unten: '#2F3E6B', kragen: '#FFCB66'}} m={MIENEN.froh} />
    <Leib p={KIND} wo={F(480)} k={{h: 540, kopf: 0.36, bein: 0.32}} H={{gewicht: -0.5}} kl={{oben: '#E8604F', unten: '#3D5A9E', aermel: 'kurz'}} m={MIENEN.lacht} zL={{p: [330, 480]}} zR={{p: [620, 470]}} gL={GRIFFE.offen} gR={GRIFFE.offen} />
    <Leib p={BEN} wo={F(820)} H={zug.H} dreh={0.6} kl={{oben: '#4C8FD6', unten: '#3A3F55'}} m={MIENEN.sorge} zL={{p: [1000, 640]}} zR={{p: [1040, 640]}} gL={GRIFFE.faust} gR={GRIFFE.faust} />
    <Leib p={{...BEN, frisur: 'keine', bart: 'voll', kiefer: 1}} wo={F(1220)} k={{bauch: 0.16, schulter: 0.28}} H={last.H} dreh={0.6} kl={{oben: '#8A5BB0', unten: '#2D3440', schuhe: '#5A3A22'}} zL={{p: [1330, 690], winkel: 10}} zR={{p: [1430, 700], winkel: 0}} zwischen={kiste(1385, 630)} />
    <Leib p={OMA} wo={F(1660 + ((t * 150) % 1))} k={{h: 700, bauch: 0.12}} dreh={0.7} H={{...schreite(t * 150, 110), rund: 14}} kl={{oben: '#2C8F64', unten: '#5A3A5E', kragen: '#F4E8D0', saum: 0.5}} m={MIENEN.ruhig} />
  </Stil><Text x={60} y={1036} g={36} a="start">Gewicht auf einem Bein · Kind · Zug nach rechts · Last vor dem Bauch · Gehen</Text></svg>;
};
