// Raumprobe: node sandbox/raum-17b/bilder.mjs f-c:0,90 f-c:clip
import {bundle} from '@remotion/bundler';
import {openBrowser, renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {mkdirSync, symlinkSync, existsSync} from 'node:fs';
import {resolve} from 'node:path';
const Z = '/Volumes/FinanzNeo-Arbeit/renders/raum-17b', H = resolve(import.meta.dirname); process.env.TMPDIR = '/Volumes/FinanzNeo-Arbeit/tmp';
for (const o of ['stills', 'clips']) mkdirSync(`${Z}/${o}`, {recursive: true});
mkdirSync(`${H}/public`, {recursive: true}); // leer, Git behält ihn nicht
const serveUrl = await bundle({entryPoint: `${H}/index.tsx`, publicDir: `${H}/public`, outDir: `${Z}/_bundle`});
if (!existsSync(`${Z}/_bundle/public/fonts`)) symlinkSync(resolve(H, '../../public/fonts'), `${Z}/_bundle/public/fonts`);
const b = await openBrowser('chrome', {chromiumOptions: {gl: 'angle'}}), jobs = process.argv.slice(2).flatMap((a) => { const [id, f] = a.split(':'); return f === 'clip' ? [{id, clip: true}] : f.split(',').map((x) => ({id, frame: Number(x)})); });
const los = async () => { for (let j = jobs.shift(); j; j = jobs.shift()) { const c = await selectComposition({serveUrl, id: j.id, puppeteerInstance: b}), t = Date.now();
  if (j.clip) await renderMedia({serveUrl, composition: c, codec: 'h264', muted: true, crf: 18, scale: 2 / 3, concurrency: 5, outputLocation: `${Z}/clips/${j.id}.mp4`, puppeteerInstance: b}); else await renderStill({serveUrl, composition: c, frame: j.frame, output: `${Z}/stills/${j.id}-${String(j.frame).padStart(3, '0')}.png`, puppeteerInstance: b});
  console.log(j.id, j.frame ?? 'clip', `${((Date.now() - t) / 1000).toFixed(1)} s`); } };
await Promise.all(process.argv.some((a) => a.endsWith(':clip')) ? [los()] : [los(), los()]); await b.close({silent: true});
