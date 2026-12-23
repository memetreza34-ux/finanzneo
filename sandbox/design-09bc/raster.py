"""Macht aus einem eigenen 3D-Bild einen Rasterdruck. python3 raster.py ein.png aus.png [zelle] [farbe] [winkel]"""
import sys, json, subprocess, numpy as np
ein, aus = sys.argv[1:3]; z = float(sys.argv[3]) if len(sys.argv) > 3 else 7; f = sys.argv[4] if len(sys.argv) > 4 else '1b1a19'; w = float(sys.argv[5]) if len(sys.argv) > 5 else 45
m = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'stream=width,height', '-of', 'json', ein]))['streams'][0]; B, H = m['width'], m['height']
a = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', ein, '-f', 'rawvideo', '-pix_fmt', 'rgba', '-']), np.uint8).reshape(H, B, 4).astype(float)/255
g = a[..., :3] @ [.3, .59, .11]; al = a[..., 3]; m = al > .5
lo, hi = np.percentile(g[m], [2, 97]); g = np.clip((g-lo)/(hi-lo), 0, 1)**.85
h, b = g.shape; yy, xx = np.mgrid[0:h, 0:b]; r = np.radians(w)
u, v = (xx*np.cos(r)+yy*np.sin(r))/z, (-xx*np.sin(r)+yy*np.cos(r))/z
s = (np.cos(2*np.pi*u)+np.cos(2*np.pi*v))/4+.5
tinte = np.clip(((1-g)-(1-s)*.98)*6+.5, 0, 1); tinte = np.where(g < .07, 1, tinte)
rgb = np.array([int(f[i:i+2], 16) for i in (0, 2, 4)])/255; papier = np.array([.965, .945, .9])
o = papier*(1-tinte[..., None])+rgb*tinte[..., None]
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', f'{B}x{H}', '-i', '-', '-frames:v', '1', '-update', '1', aus], input=(np.dstack([o, al])*255).astype('uint8').tobytes(), check=True)
