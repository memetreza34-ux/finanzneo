"""FinanzNeo-Shorts-Stimme v2: Skript → voiceover.wav + timing.json in einem Lauf. Regeln: docs/FINANZNEO-SKRIPT-UND-STIMME.md
Aufruf (TTS-Umgebung):  HF_HOME=~/finanzneo-tts/hf HF_HUB_OFFLINE=1 ~/finanzneo-tts/.venv/bin/python scripts/kanal/stimme.py <reel>/_stimme [--takes 3] [--ohne-klang] [--nur-messen]

Gleiche Kanalstimme wie bisher (youtube/_kanal/stimme/), aber anders geführt:
- ein Sinnabschnitt (bis zur Leerzeile) wird am Stück gesprochen, nicht jeder Satz einzeln → kein gleicher Bogen pro Satz
- mehrere Takes je Abschnitt; gewählt wird nach Messwerten (Text stimmt, Melodie, Tempo, keine Hänger)
- Regie im Skript:  |  kurze Pause · ||  Pause vor der Pointe · Zeile = Bildtakt · Leerzeile = neuer Abschnitt
- Klangkette: Entdröhnen, Klarheit, De-Esser, Kompressor, −16 LUFS / −1,5 dBTP"""
import argparse, difflib, glob, importlib.util, json, os, re, shutil, subprocess, sys, zlib
from pathlib import Path
import numpy as np, soundfile as sf

HIER = Path(__file__).resolve().parent; REPO = HIER.parent.parent; KANAL = REPO / 'youtube/_kanal/stimme'
def modul(pfad, name):
    s = importlib.util.spec_from_file_location(name, pfad); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
YT = modul(REPO / 'scripts/youtube-stimme.py', 'yt_stimme'); MESS = modul(HIER / 'stimme_messen.py', 'stimme_messen'); TOR = modul(HIER / 'sprechfreigabe.py', 'sprechfreigabe'); SCHNITT = modul(HIER / 'sprachschnitt.py', 'sprachschnitt')
SR = 24000
PAUSE = {'|': 0.34, '||': 0.8, '|||': 1.4}; ABSCHNITT_PAUSE = 0.5
ATEM = 0.2             # so lang bleiben Pausen, die die Stimme selbst macht; länger nur per Regie
ZIEL_WPM = 175          # fertiges Voiceover mit Pausen; seit 07.12.2026 (Armans Hörprobe „Nummer 1“: natürliche Pausen, 175 W/min), vorher 185
LAGE_HZ = 118           # Stimmlage der Kanalstimme (Referenz 121 Hz, freigegebener Short 113 Hz)
TEMPO = (1.0, 1.16)     # ein Faktor für das ganze Skript, sonst gehen schnelle und langsame Stellen verloren; mehr hört man
KLANG_WEICH = ('highpass=f=70,equalizer=f=220:t=q:w=1.1:g=-1.5,equalizer=f=3000:t=q:w=1.0:g=1.8,treble=f=8500:g=0.8,'
              'deesser=i=0.3:m=0.5:f=0.5,acompressor=threshold=-22dB:ratio=2:attack=18:release=220:makeup=1.4')   # nur bei --fluessig
# Standard: Arman hat am 24.12.2026 im Hörvergleich diese Kette gewählt (A Original), nicht die weiche
KLANG = ('highpass=f=70,equalizer=f=220:t=q:w=1.1:g=-2,equalizer=f=3200:t=q:w=0.9:g=3.2,treble=f=8500:g=1.2,'
         'deesser=i=0.35:m=0.5:f=0.5,acompressor=threshold=-20dB:ratio=2.4:attack=8:release=140:makeup=1.6')
RAUM = [0.0]          # Pegel des Raumrauschens; Pausen werden damit gefüllt statt mit digitaler Stille
def atem_ziel(d):
    """Standard (flüssig): eigene Pause der Stimme nur stauchen, nicht gleichmachen (0,31 s → 0,27 s, 0,53 s → 0,38 s, höchstens 0,42 s)"""
    return min(d, 0.1 + 0.45 * d, 0.36)
IM_SATZ = 0.05          # so lang bleibt eine Pause der Stimme mitten im Satz (ohne Satzzeichen und ohne Regie)
def raum(n):
    """Leises Raumrauschen statt harter Stille, damit Pausen wie in einer Aufnahme klingen"""
    if n <= 0 or RAUM[0] <= 0: return np.zeros(max(0, n))
    w = np.random.default_rng(n).standard_normal(n + 64); w = np.convolve(w, np.ones(24) / 24, 'same')[32:32 + n]
    return (w / (np.sqrt(np.mean(w ** 2)) + 1e-9) * RAUM[0]).astype(np.float64)
def raumpegel(x):
    fr = int(.05 * SR); r = [np.sqrt(np.mean(x[i:i + fr] ** 2)) for i in range(0, len(x) - fr, fr)]
    return float(np.percentile(r, 8)) if r else 0.0
norm = lambda x: re.sub(r'[^a-zäöüß0-9]', '', x.lower())

def lies_skript(p):
    """→ Abschnitte: [[(wort, zeile, pause_danach)]], Zeilen zählen durch"""
    ab, zeile = [], 0
    for block in re.split(r'\n\s*\n', p.read_text(encoding='utf-8').strip()):
        ws = []
        for z in block.splitlines():
            z = z.strip()
            if not z or z.startswith('#') or re.fullmatch(r'\[.*\]', z): continue
            neu = False
            for tok in z.split():
                if tok in PAUSE:
                    if ws: ws[-1][2] = max(ws[-1][2], PAUSE[tok])
                else: ws.append([tok, zeile, 0.0]); neu = True
            zeile += neu
        if ws: ab.append(ws)
    return ab

def whisper_befehl():
    """Der Befehl „whisper“ startet mit dem neuesten Python, installiert ist er aber für ein bestimmtes. Deshalb das passende suchen."""
    w = shutil.which('whisper')
    if not w: sys.exit('✗ whisper fehlt. brew install openai-whisper')
    for p in [None, *sorted({q for d in os.environ.get('PATH', '').split(os.pathsep) for q in glob.glob(os.path.join(d, 'python3.*')) if re.fullmatch(r'python3\.\d+', os.path.basename(q))}, key=lambda q: -int(q.rsplit('.', 1)[1]))]:
        if p is None:
            if subprocess.run([w, '--help'], capture_output=True).returncode == 0: return [w]
        elif subprocess.run([p, '-c', 'import importlib.util,sys; sys.exit(importlib.util.find_spec("whisper") is None)'], capture_output=True).returncode == 0: return [p, w]
    sys.exit('✗ whisper ist da, aber kein Python kann es starten. brew reinstall openai-whisper')

def whisper(dateien, ziel):
    if not dateien: return
    r = subprocess.run([*whisper_befehl(), *map(str, dateien), '--model', 'small', '--language', 'de', '--word_timestamps', 'True', '--output_format', 'json', '--fp16', 'False', '--output_dir', str(ziel)], capture_output=True, text=True)
    if r.returncode: sys.exit('✗ Whisper: ' + r.stderr[-300:])

def woerter_aus(js):
    return [w for seg in json.load(open(js))['segments'] for w in seg.get('words', [])]

def zu_wort(x):
    x = x.strip()
    m = re.fullmatch(r'(\d[\d.]*)\D*', x)
    return norm(YT.sprechtext(m.group(1), {})) if m else norm(x)

def bewerte(wav, js, soll):
    x = MESS.lade(str(wav)); L = len(x) / MESS.SR; ws = woerter_aus(js)
    # Bindestrich-Wörter getrennt vergleichen: Whisper schreibt „MSCI-World-ETF“ als „MSCI World ETF“ (07.12.2026)
    r = difflib.SequenceMatcher(None, [norm(t) for s in soll for t in s.split('-') if norm(t)], [zu_wort(w['word']) for w in ws]).ratio()
    S = [s for s in MESS.stille(x) if s[0] > .05 and s[1] < L - .05]; pausen = [b - a for a, b in S]
    rate = len(soll) / max(.5, L - sum(p for p in pausen if p > .12)) * 60
    an, en = [], []
    for a, b in MESS.saetze(x):
        f = MESS.grundton(x[int(a * MESS.SR):int(b * MESS.SR)]); u = f[f > 0]
        if len(u) >= 12: u = MESS.ht(u); k = max(3, len(u) // 4); an.append(u[:k].mean()); en.append(u[-k:].mean())
    f = MESS.grundton(x); u = MESS.ht(f[f > 0]); umf = np.percentile(u, 95) - np.percentile(u, 5) if len(u) > 20 else 0
    fall = np.mean([e < a - 1 for a, e in zip(an, en)]) if an else 1
    p = 6 * min(1, max(0, (r - .8) / .2)) + 1.6 * (1 - fall) + .22 * min(6, np.std(en) if en else 0) + 1.2 * np.exp(-((umf - 14) / 4) ** 2) + 1.2 * np.exp(-((rate - 195) / 35) ** 2)
    hz = float(np.median(f[f > 0])) if (f > 0).any() else LAGE_HZ; lage = 12 * np.log2(hz / LAGE_HZ)
    p -= .9 * max(0, abs(lage) - 1)      # alle Abschnitte auf derselben Stimmlage, sonst klingt es nach zwei Sprechern
    p -= 2.5 * max(0, (max(pausen) if pausen else 0) - .95)
    stocker = sum(1 for v, w in zip(ws, ws[1:]) if w['start'] - v['end'] > .14 and not re.search(r'[.,?!:;]$', v['word'].strip()))
    p -= 1.4 * stocker   # Pause mitten im Satz = Hänger (Arman 29.11.2026)
    return dict(punkte=round(float(p), 2), stocker=stocker, text=round(r, 3), wpm=round(rate), hz=round(hz), fall=round(float(fall), 2), umfang=round(float(umf), 1), sek=round(L, 1))

def wortzeiten(js, ws, x, tempo=1.0):
    """Whisper-Zeiten auf Skriptwörter legen, Lücken verteilen. → [[von, bis]] je Skriptwort"""
    ww = woerter_aus(js); A = [norm(w) for w, _, _ in ws]; W = [zu_wort(w['word']) for w in ww]; z = [None] * len(ws)
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, A, W, autojunk=False).get_opcodes():
        if op == 'equal':
            for q in range(i2 - i1): z[i1 + q] = [ww[j1 + q]['start'] / tempo, ww[j1 + q]['end'] / tempo]
        elif op == 'replace':
            s0, e0 = ww[j1]['start'] / tempo, ww[j2 - 1]['end'] / tempo; g = np.cumsum([0] + [len(x_) + 1 for x_ in A[i1:i2]]) / max(1, sum(len(x_) + 1 for x_ in A[i1:i2]))
            for q in range(i2 - i1): z[i1 + q] = [s0 + (e0 - s0) * g[q], s0 + (e0 - s0) * g[q + 1]]
    for q in range(len(z)):
        if z[q] is None: v = z[q - 1][1] if q and z[q - 1] else 0.0; z[q] = [v, v + .12]
    st16 = MESS.stille(MESS.resample_poly(x, 2, 3), mind=.07)
    for q in range(len(z)):   # Wort nach einer Pause beginnt dort, wo die Stimme wieder einsetzt
        for s0, s1 in st16:
            if s0 - .12 < z[q][0] < s1 + .02 and z[q][1] > s1: z[q][0] = s1 - .02
        if q and z[q - 1][1] > z[q][0]: z[q - 1][1] = z[q][0]
    return z, st16

def erzaehle(plan, hand, wpm, cache):
    """Führung „erzaehlend“: Takes als Folge wählen, eigene Pausen behalten, Grenzen nach der Stimme. → (Teile, Worte, Länge, Protokoll)"""
    T = []
    for ws, text, kr, fs in plan:
        A = []
        for f in fs:
            x, sr = sf.read(f)
            if sr != SR: sys.exit(f'✗ Take mit {sr} Hz statt {SR}')
            b = bewerte(f, f.with_suffix('.json'), text.split()); z, still = wortzeiten(f.with_suffix('.json'), ws, x); w = [dict(w=t, s=v0, e=v1) for (t, _, _), (v0, v1) in zip(ws, z)]
            anders = SCHNITT.abweichungen(text.split(), [zu_wort(q['word']) for q in woerter_aus(f.with_suffix('.json'))])
            A.append(dict(x=x, w=w, still=still, b=b, m=SCHNITT.merkmale(MESS.resample_poly(x, 2, 3), w, b['text'], len(anders)), anders=anders))
        T.append(A)
    weg, E = SCHNITT.kette([[t['m'] for t in A] for A in T], 12 * np.log2(LAGE_HZ / 100), hand)
    rate = sum(SCHNITT.FLUSS.silben(w['w']) for A, k in zip(T, weg) for w in A[k]['w']) / sum(sum(SCHNITT.FLUSS.silben(w['w']) for w in A[k]['w']) / A[k]['m']['tempo'] for A, k in zip(T, weg))
    tempo = SCHNITT.tempofaktor(rate) if wpm is None else float(np.clip(wpm / (sum(len(p[0]) for p in plan) / (sum(len(A[k]['x']) for A, k in zip(T, weg)) / SR + .6 * (len(plan) - 1)) * 60), .94, 1.06))
    eigen = SCHNITT.angleich([A[k]['m']['tempo'] for A, k in zip(T, weg)]) if wpm is None else [1.0] * len(plan)
    print(f'Tempo-Faktor {tempo:.3f} · {rate:.1f} Silben/s ohne Pausen'); teile, worte, pos, prot, vor = [], [], 0.0, [], None
    for i, ((ws, text, kr, fs), A, k) in enumerate(zip(plan, T, weg)):
        t = A[k]; pegel = SCHNITT.raumpegel(t['x'], t['still']); xa, atem = SCHNITT.atem_leiser(t['x'], t['still']); reihe = SCHNITT.zahlenreihe([w for w, _, _ in ws]); regie = {q: pw for q, (_, _, pw) in enumerate(ws[:-1]) if pw}
        y, z, satz, kurz = SCHNITT.atmen(xa, SR, t['w'], regie, reihe)
        for q, pw in sorted({**{q: SCHNITT.REIHE for q in reihe if ws[q][0].endswith(',')}, **regie}.items(), reverse=True):   # Regie-Pausen an der leisesten Stelle verlängern, von hinten, damit vorn nichts wandert
            lo, hi = max(0, z[q][1] - .1), min(len(y) / SR, z[q + 1][0] + .06); da = max([b - a for a, b in MESS.stille(MESS.resample_poly(y, 2, 3), mind=.05) if b > lo and a < hi] or [0])
            if pw - da < .05: continue
            n = int(.01 * SR); c = int(min(np.arange(lo, hi, .004), key=lambda v: (y[max(0, int(v * SR) - n):int(v * SR) + n] ** 2).mean()) * SR)
            if q not in regie and 20 * np.log10(np.sqrt((y[max(0, c - n):c + n] ** 2).mean()) + 1e-6) > SCHNITT.sprachpegel(y) - 16: continue   # kein Einschnitt in einen klingenden Laut
            d = int((pw - da) * SR); f = int(.02 * SR); a, b = y[:c].copy(), y[c:].copy(); a[-f:] *= np.linspace(1, 0, f); b[:f] *= np.linspace(0, 1, f)
            y = np.concatenate([a, SCHNITT.rauschen(d, pegel, pegel), b]); z = [v if r <= q else [v[0] + d / SR, v[1] + d / SR] for r, v in enumerate(z)]
        faktor = tempo * eigen[i]
        if abs(faktor - 1) > .002:
            p, q = cache / '_a.wav', cache / '_b.wav'; sf.write(p, y, SR); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(p), '-af', f'atempo={faktor:.4f}', str(q)], check=True); y, _ = sf.read(q); p.unlink(); q.unlink(); z = [[a / faktor, b / faktor] for a, b in z]
        an, ende = SCHNITT.raender(y, SR); luecke = 0.0
        if vor:
            ziel = SCHNITT.grenzpause(vor['satz'] + satz, ws[0][0], vor['regie']); luecke = max(0.0, ziel - vor['ende'] - an); f = int(.02 * SR); teile[-1][-f:] *= np.linspace(1, 0, f); y = y.copy(); y[:f] *= np.linspace(0, 1, f)
            teile.append(SCHNITT.rauschen(int(luecke * SR), vor['pegel'], pegel)); pos += len(teile[-1]) / SR
        b = t['b']; m = t['m']; anders = '; '.join(f'„{a}“ → „{c}“' for a, c in t['anders'])
        print(f"Abschnitt {i}: Take {k} · Kosten {E[i][k]:.1f} (beste {min(E[i]):.1f}) · {m['tempo']:.1f} Silben/s · Text {b['text']}" + (f' · ⚠ anhören: {anders}' if anders else ''), flush=True)
        prot.append(dict(abschnitt=i, take=k, fuehrung='erzaehlend', **b, kosten=round(float(E[i][k]), 2), silben=round(m['tempo'], 2), stocken=m['stocken'], anders=t['anders'], pausen=kurz, atem=atem, tempo_eigen=round(eigen[i], 3), pause_davor=round(luecke, 2), von=round(pos, 2), bis=round(pos + len(y) / SR, 2), alle=[dict(q['b'], kosten=round(float(e), 2)) for q, e in zip(A, E[i])]))
        worte += [dict(w=w, s=round(pos + v0, 3), e=round(pos + v1, 3), zeile=zl) for (w, zl, _), (v0, v1) in zip(ws, z)]; teile.append(y); pos += len(y) / SR; vor = dict(satz=satz, ende=ende, pegel=pegel, regie=ws[-1][2])
    return teile, worte, pos, prot

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('ordner'); ap.add_argument('--takes', type=int, default=3); ap.add_argument('--nachlegen', type=int, default=2, help='weitere Takes, wo keiner überzeugt'); ap.add_argument('--temperatur', type=float, default=0.9)
    ap.add_argument('--ohne-klang', action='store_true'); ap.add_argument('--wpm', type=int, help='Zieltempo mit Pausen, nur wenn ausdrücklich gewünscht: Langvideo 160. Ohne Angabe bleibt das Tempo der Stimme'); ap.add_argument('--erzaehlend', action='store_true', help='Standard für neue Skripte seit 01.01.2027: Takes als Folge gewählt, eigene Pausen bleiben verschieden lang, Abschnitte nach Gedanken'); ap.add_argument('--einzeln', action='store_true', help='jede Leerzeile ist ein eigener Take, auch wenn der nächste Gedanke anknüpft'); ap.add_argument('--natuerlich', action='store_true', help='Führung 07.12.2026–01.01.2027: eigene Pausen höchstens 0,45 s, Abschnitte fest 0,65 s. Gilt von selbst, wo schon so gesprochen wurde'); ap.add_argument('--fluessig', action='store_true', help='Führung 29.11.–06.12.2026: eigene Pausen gestaucht (klang Arman gehetzt)'); ap.add_argument('--take', action='append', default=[], help='Abschnitt:Take von Hand wählen, z. B. 3:1')
    ap.add_argument('--hart', action='store_true', help='alte Führung bis 29.11.2026: alle eigenen Pausen auf 0,2 s, harte Schnitte, Stille, härterer Klang')
    ap.add_argument('--bis', type=int, help='nur die ersten N Gedanken sprechen (Anfangssequenz zur Abnahme). Die Takes bleiben für den ganzen Film')
    ap.add_argument('--technischer-test', action='store_true', help='prüft nichts, legt alles unter out/technischer-test/ ab, nie in der Produktion')
    global ATEM, ABSCHNITT_PAUSE
    a = ap.parse_args()
    ordner = Path(a.ordner).resolve()
    if ordner.name != '_stimme': sys.exit(f'✗ Erwartet wird der Ordner _stimme eines Projekts, nicht {ordner.name}')
    test = TOR.freigabe(ordner.parent, a.technischer_test); aus = test or ordner; zeit = (test or ordner.parent) / 'timing.json'
    # Schon gesprochene Projekte behalten ihre Führung: Ein zweiter Lauf soll dieselbe Stimme ergeben, nicht eine andere
    alt = ordner / 'takes.json'; bestand = alt.exists() and not any('fuehrung' in q for q in json.loads(alt.read_text()))
    if bestand and not (a.erzaehlend or a.natuerlich or a.hart or a.fluessig): print('⚠ Dieses Projekt wurde mit der alten Führung gesprochen und behält sie. Neue Führung nur mit --erzaehlend', flush=True)
    erz = a.erzaehlend or not (a.hart or a.fluessig or a.natuerlich or bestand)
    a.natuerlich = not (a.hart or a.fluessig)   # Standard seit 07.12.2026: Arman fand die gestauchten Pausen gehetzt, wählte „Nummer 1“ (natürlich, 175 W/min)
    if a.fluessig: PAUSE.update({'|': 0.0, '||': 0.6, '|||': 1.1}); ABSCHNITT_PAUSE = 0.38   # | klang wie Stocken (29.11.2026)
    if a.natuerlich: PAUSE.update({'|': 0.0, '||': 0.55, '|||': 1.0}); ATEM, ABSCHNITT_PAUSE = 0.45, 0.65
    skript = ordner / '1-script/script.txt'; cache = aus / '_takes'; cache.mkdir(exist_ok=True)
    if not erz and a.wpm is None: a.wpm = ZIEL_WPM
    ab = lies_skript(skript); st = json.loads((KANAL / 'stimme.json').read_text()); ers = json.loads((KANAL / 'aussprache.json').read_text())['ersetzungen']
    if a.bis: print(f'Nur die ersten {a.bis} von {len(ab)} Gedanken', flush=True); ab = ab[:a.bis]
    if erz and not a.einzeln: n0 = len(ab); ab = SCHNITT.sprechbloecke(ab); print(f'{n0} Gedanken, {len(ab)} Sprechabschnitte', flush=True)
    plan = []
    for ws in ab:
        text = YT.sprechtext(' '.join(w for w, _, _ in ws), ers); plan.append((ws, text, zlib.crc32(f"{st['id']}|v2|{a.temperatur}|{text}".encode()), []))
    modell = None
    def erzeuge(auswahl, n):   # Takes auf n Stück auffüllen, dann Whisper über alle neuen
        nonlocal modell
        for i in auswahl:
            _, text, kr, fs = plan[i]; fs[:] = [cache / f'{kr:08x}-{k}.wav' for k in range(n)]
            for k, f in enumerate(fs):
                if f.exists(): continue
                import mlx.core as mx
                if modell is None:
                    from mlx_audio.tts.utils import load_model
                    mx.set_cache_limit(128 * 1024 * 1024); modell = load_model(st['engine']['modell'])
                mx.random.seed((kr + k) & 0xffffffff)
                r = list(modell.generate(text=text, ref_audio=str(KANAL / st['referenz']['datei']), ref_text=st['referenz']['text'], language='german', temperature=a.temperatur))
                sf.write(f, YT.beschneide(np.concatenate([np.array(x.audio) for x in r]).astype(np.float32), modell.sample_rate), modell.sample_rate); mx.clear_cache(); print('  Take', i, k, flush=True)
        whisper([f for i in auswahl for f in plan[i][3] if not f.with_suffix('.json').exists()], cache)
    note = lambda i: [bewerte(f, f.with_suffix('.json'), plan[i][1].split()) for f in plan[i][3]]
    erzeuge(range(len(plan)), a.takes)
    schwach = []   # Abschnitte, bei denen kein Take überzeugt, bekommen zwei weitere
    for i in range(len(plan)):
        b = max(note(i), key=lambda q: q['punkte'])
        if b['text'] < .95 or b.get('stocker', 0) > 0 or abs(12 * np.log2(b['hz'] / LAGE_HZ)) > 1.8 or (not erz and b['fall'] > .75 and len(plan[i][1].split()) > 8): schwach.append(i)
    if schwach and a.nachlegen: print('Nachlegen für Abschnitt', schwach, flush=True); erzeuge(schwach, a.takes + a.nachlegen)
    hand = dict(map(int, t.split(':')) for t in a.take)
    teile, worte, pos, protokoll, fertig = [], [], 0.0, [], []
    if erz: teile, worte, pos, protokoll = erzaehle(plan, hand, a.wpm, cache)
    for i, (ws, text, kr, fs) in enumerate([] if erz else plan):
        B = note(i)
        k = hand.get(i, max(range(len(B)), key=lambda q: B[q]['punkte'])); b = B[k]
        print(f"Abschnitt {i}: Take {k} {b}" + ('  ⚠ Text prüfen' if b['text'] < .92 else ''), flush=True)
        x, sr0 = sf.read(fs[k]); tempo = 1.0
        if sr0 != SR: sys.exit(f'✗ Take mit {sr0} Hz statt {SR}')
        L = len(x) / SR
        z, st16 = wortzeiten(fs[k].with_suffix('.json'), ws, x, tempo)
        # Eigene Pausen der Stimme auf ATEM kürzen (aus der Mitte der Stille)
        def ziel_pause(s0, s1):
            for q in range(len(z) - 1):   # liegt die Stille zwischen zwei Wörtern eines Satzes?
                if z[q][1] - .12 <= s0 + .05 and z[q + 1][0] >= s1 - .12 and not re.search(r'[.,?!:;]$', ws[q][0]) and not ws[q][2]: return min(s1 - s0, IM_SATZ)
            return atem_ziel(s1 - s0)
        if a.fluessig: weg = [((s0 + s1) / 2 - (s1 - s0 - ziel_pause(s0, s1)) / 2, (s0 + s1) / 2 + (s1 - s0 - ziel_pause(s0, s1)) / 2) for s0, s1 in st16 if s1 - s0 - ziel_pause(s0, s1) > .03 and s0 > .03 and s1 < L - .03]
        else: weg = [((s0 + s1) / 2 - (s1 - s0 - ATEM) / 2, (s0 + s1) / 2 + (s1 - s0 - ATEM) / 2) for s0, s1 in st16 if s1 - s0 > ATEM + .03 and s0 > .03 and s1 < L - .03]
        weich = a.natuerlich or a.fluessig
        f = int((.025 if a.fluessig else .02 if a.natuerlich else .006) * SR); out, p0 = [], 0
        if weich: RAUM[0] = max(RAUM[0] * 0.7 + raumpegel(x) * 0.3, raumpegel(x) * 0.5)
        for s0, s1 in weg: out.append(x[p0:int(s0 * SR)]); p0 = int(s1 * SR)
        out.append(x[p0:]); y = out[0]
        for o in out[1:]: g = np.linspace(0, 1, f); y = np.concatenate([y[:-f], y[-f:] * (1 - g) + o[:f] * g, o[f:]])
        neu = lambda q: q - sum(max(0, min(s1, q) - s0) + (f / SR if q >= s1 else 0) for s0, s1 in weg if q > s0)
        fertig.append((ws, y, [[neu(v0), neu(v1)] for v0, v1 in z])); protokoll.append(dict(abschnitt=i, take=k, **b, alle=B))
    # Pass 2: ein Tempo für alles, dann Regie-Pausen an der leisesten Stelle einsetzen
    if not erz:
        anzahl = sum(len(ws) for ws, _, _ in fertig); sprech = sum(len(y) for _, y, _ in fertig) / SR
        regie = sum(max(0, pw - (0.25 if a.fluessig else ATEM)) for ws, _, _ in fertig for _, _, pw in ws[:-1]) + sum(max(ABSCHNITT_PAUSE, ws[-1][2]) for ws, _, _ in fertig[:-1])
        tempo = float(np.clip(sprech / max(1, anzahl / a.wpm * 60 - regie), 0.94 if a.wpm < 175 else TEMPO[0], TEMPO[1])); print(f'Tempo-Faktor {tempo:.3f} · Sprache {sprech:.1f} s · Regie-Pausen {regie:.1f} s')
    for i, (ws, y, z) in enumerate(fertig):
        tmp, tmp2 = cache / '_a.wav', cache / '_b.wav'; sf.write(tmp, y, SR)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tmp), '-af', f'atempo={tempo:.4f}', str(tmp2)], check=True)
        x, _ = sf.read(tmp2); tmp.unlink(); tmp2.unlink(); L = len(x) / SR; z = [[v0 / tempo, v1 / tempo] for v0, v1 in z]
        st16 = MESS.stille(MESS.resample_poly(x, 2, 3), mind=.05); schnitte = []
        for q, (w, zl, pw) in enumerate(ws[:-1]):
            if not pw: continue
            lo, hi = max(0, z[q][1] - .1), min(L, z[q + 1][0] + .06); da = max([s1 - s0 for s0, s1 in st16 if s1 > lo and s0 < hi] or [0])
            if pw - da < .05: continue
            g = np.arange(lo, hi, .004); n = int(.01 * SR); t0 = float(min(g, key=lambda v: (x[max(0, int(v * SR) - n):int(v * SR) + n] ** 2).mean())); schnitte.append((t0, pw - da, q))
        out, p0, f = [], 0, int((.025 if a.fluessig else .02 if a.natuerlich else .006) * SR); x = x.copy()
        for t0, d, q in schnitte:
            c = int(t0 * SR); seg = x[p0:c].copy(); n = min(f, len(seg)); seg[-n:] *= np.linspace(1, 0, n); out += [seg, raum(int(d * SR)) if (a.natuerlich or a.fluessig) else np.zeros(int(d * SR))]; x[c:c + f] *= np.linspace(0, 1, len(x[c:c + f])); p0 = c
            for r in range(q + 1, len(z)): z[r] = [z[r][0] + d, z[r][1] + d]
        out.append(x[p0:]); x = np.concatenate(out)
        if i:
            d = max(ABSCHNITT_PAUSE, fertig[i - 1][0][-1][2]); teile.append(raum(int(d * SR)) if (a.natuerlich or a.fluessig) else np.zeros(int(d * SR))); pos += d
        worte += [dict(w=w, s=round(pos + zz[0], 3), e=round(pos + zz[1], 3), zeile=zl) for (w, zl, _), zz in zip(ws, z)]
        teile.append(x); pos += len(x) / SR
    roh = aus / 'voiceover-roh.wav'; sf.write(roh, np.concatenate(teile), SR); ziel = aus / ('TECHNISCHER-TEST.wav' if test else 'voiceover.wav')
    vor = '' if a.ohne_klang else (KLANG_WEICH if a.fluessig else KLANG) + ','
    e1 = YT.ffmpeg('-i', str(roh), '-af', f'{vor}loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-').stderr; j = json.loads(re.findall(r'\{[^{}]*\}', e1)[-1])
    r = YT.ffmpeg('-i', str(roh), '-af', f"{vor}loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true", '-ar', '48000', '-ac', '1', str(ziel))
    if r.returncode: sys.exit(r.stderr[-400:])
    n = max(w['zeile'] for w in worte) + 1
    zeilen = [dict(s=min(w['s'] for w in worte if w['zeile'] == q), e=max(w['e'] for w in worte if w['zeile'] == q)) for q in range(n)]
    grenzen = [] if not erz else [int(q) - 1 for q in np.cumsum([len(p[0]) for p in plan])[:-1]]   # letzte Wörter der Sprechabschnitte, für sprachfluss.py
    json.dump(dict(worte=worte, zeilen=zeilen, ende=max(w['e'] for w in worte), **(dict(sprechgrenzen=grenzen) if erz else {})), open(zeit, 'w'), ensure_ascii=False, indent=1)
    json.dump(protokoll, open(aus / 'takes.json', 'w'), ensure_ascii=False, indent=1)
    print(f'✓ {ziel} · {pos:.1f} s · {len(worte) / pos * 60:.0f} Wörter/Min mit Pausen · timing.json geschrieben'); print()
    subprocess.run([sys.executable, str(HIER / 'stimme_messen.py'), str(ziel), str(zeit)])

if __name__ == '__main__': main()
