"""Mischt die Proben aus proben.ts und legt sie unter das unveränderte Bild.  Aufruf (TTS-Umgebung): npx tsx sandbox/ton-15/proben.ts | python sandbox/ton-15/mischen.py"""
import json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import resample
R = Path(__file__).resolve().parents[2]; Z = Path('/Volumes/FinanzNeo-Arbeit/renders/ton-15'); SR = 48000; (Z / 'proben').mkdir(parents=True, exist_ok=True); (Z / 'wav').mkdir(exist_ok=True)
def lade(p): x, r = sf.read(p, always_2d=True); assert r == SR, p; return x if x.shape[1] == 2 else np.repeat(x, 2, 1) * 2 ** -.5   # Mono wird wie im echten Render 3 dB leiser auf beide Seiten gelegt
def klang(n): p = R / f'public/kanal/klang/{n}.wav'; return lade(p if p.exists() else Z / f'klang/{n}.wav')
db = lambda x: round(float(20 * np.log10(np.sqrt(np.mean(np.square(x))) + 1e-9)), 1)
ff = lambda *a: subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, a)], check=True)
def probe(p):
    n = int((p['bis'] - p['von']) * SR); a0 = int(p['von'] * SR); v = lade(R / p['stimme'])[a0:a0 + n] if p.get('stimme') else np.zeros((n, 2)); v = np.pad(v, ((0, n - len(v)), (0, 0)))
    kurve = lambda k: np.interp(np.arange(n) / SR * p['raster'], np.arange(len(k)), k)[:, None]
    ff('-ss', p['von'], '-t', p['bis'] - p['von'], '-i', p['bild'], '-map', '0:v', '-c:v', 'libx264', '-crf', 17, '-pix_fmt', 'yuv420p', Z / f"wav/{p['id']}.mp4"); z = []
    for f in p['f']:
        w = Z / f"wav/{p['id']}-{f['name']}.wav"
        if f.get('original'): ff('-i', p['bild'], '-map', '0:a', '-af', f"aresample={SR},atrim={p['von']}:{p['bis']},asetpts=PTS-STARTPTS", '-ac', 2, w); y = lade(w)[:n]; rest = y - v[:len(y)]
        else:
            rest = np.zeros((n, 2))
            if f.get('musik'): m = lade(R / f['musik']); m = np.resize(m, (a0 + n, 2))[a0:]; rest += m * kurve(f['musikkurve'])
            for x in f['flaechen']: k = klang(x['n']); rest += np.resize(k, (n, 2)) * kurve(x['kurve'])
            for e in f.get('e', []):
                k = klang(e['n']); r = e.get('rate', 1); k = resample(k, int(len(k) / r)) if r != 1 else k; i = int((e['ab'] - p['von']) * SR)
                if 0 <= i < n: m = min(len(k), n - i); rest[i:i + m] += k[:m] * e['v']
            if not p.get('stimme'): rest *= 2   # stumme Proben: alle Fassungen gleich um 6 dB angehoben, sonst sind sie einzeln kaum zu hören
            y = v + rest; sf.write(w, y, SR, subtype='PCM_16')
        ff('-i', Z / f"wav/{p['id']}.mp4", '-i', w, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', Z / f"proben/{p['id']}-{f['name']}.mp4")
        spr = np.abs(v[:len(y)]).max(1) > .02; z.append((p['id'], f['name'], 'Spitze dBFS', round(20 * np.log10(np.abs(y).max() + 1e-9), 1), 'Stimme', db(v[:len(y)][spr]) if spr.any() else None, 'Rest unter Stimme', db(rest[spr]) if spr.any() else None, 'Rest gesamt', db(rest), 'je Minute', round(f['blick']['jeMinute'])))
    return z
with ThreadPoolExecutor(4) as ex:
    for z in ex.map(probe, json.load(sys.stdin)): print(*(' '.join(map(str, q)) for q in z), sep='\n')
