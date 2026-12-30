import {glow} from '@remotion/effects/glow';
import {noise} from '@remotion/effects/noise';
import {paper} from '@remotion/effects/paper';
import {regionBlur} from '@remotion/effects/region-blur';
import React from 'react';
import {HtmlInCanvas, isHtmlInCanvasSupported} from 'remotion';
import {AutomatB} from './automat-b';
import {HalleB} from './flowtex-b';
import {KreditB} from './kredit';
// Vorhandene Remotion-Effekte auf unseren SVG-Szenen
const P: React.FC<{b: number; h: number; e: React.ComponentProps<typeof HtmlInCanvas>['effects']; children: React.ReactNode}> = ({b, h, e, children}) => isHtmlInCanvasSupported() ? <HtmlInCanvas width={b} height={h} effects={e}>{children}</HtmlInCanvas> : <div style={{fontSize: 80, color: 'red'}}>HtmlInCanvas fehlt</div>;
export const EPapier: React.FC = () => <P b={1920} h={1080} e={[paper({amount: 0.22, folds: 0, crumples: 0.1, drops: 0, contrast: 0.2, scale: 0.5})]}><HalleB /></P>;
export const EKorn: React.FC = () => <P b={1080} h={1920} e={[noise({amount: 0.09, seed: 3})]}><AutomatB /></P>;
export const EGlow: React.FC = () => <P b={1080} h={1920} e={[glow({radius: 26, intensity: 0.5, threshold: 0.75})]}><KreditB /></P>;
void regionBlur;
