"""Sprachschnitt (Phase 21C): aus einzelnen Takes eine zusammenhängende Erzählung. Benutzt von stimme.py (Führung „erzaehlend“). Regeln: docs/FINANZNEO-SKRIPT-UND-STIMME.md
Warum: In den sieben Shorts der Woche 04.01.2027 war jede lange Pause der Stimme auf genau 0,45 s gekappt und jede Abschnittsgrenze rund 0,70 s lang. Dieser feste Takt klingt montiert.
Hier bleiben lange Pausen länger als kurze, und die Grenze richtet sich nach der Stimme selbst.
Alles reine Rechnung ohne Modell: gleiche Takes ergeben immer dieselbe Fassung."""
import difflib, importlib.util, re
from pathlib import Path
import numpy as np
_s = importlib.util.spec_from_file_location('sprachfluss', Path(__file__).resolve().parent / 'sprachfluss.py'); FLUSS = importlib.util.module_from_spec(_s); _s.loader.exec_module(FLUSS)
MESS = FLUSS.MESS
glatt = lambda w: re.sub(r'[^a-zäöüß0-9]', '', w.lower())

# ── Sprechabschnitte: nach dem Gedanken, nicht nach der Bildszene ──
ANSCHLUSS = {'aber', 'also', 'dann', 'deshalb', 'denn', 'doch', 'dadurch', 'damit', 'danach', 'darum', 'trotzdem', 'genauso', 'und', 'oder', 'sonst', 'außerdem', 'dafür', 'dabei', 'nur', 'deswegen', 'stattdessen'}
MAX_WOERTER, MAX_SILBEN = 85, 150   # längster bisher fehlerfrei gesprochener Abschnitt: 87 Wörter, 22 s. Darüber wird das Modell unzuverlässig
def sprechbloecke(ab, silben=FLUSS.silben):
    """Leerzeilen bleiben Gedankengrenzen. Knüpft der nächste Gedanke an („Dann“, „Aber“, „Deshalb“) oder ist einer sehr kurz, werden beide in einem Atemzug gesprochen.
    Eine gesetzte Pause (|| oder |||) am Ende trennt immer."""
    aus = []
    for ws in ab:
        if aus:
            v = aus[-1]; kurz = min(len(v), len(ws)) < 22
            passt = len(v) + len(ws) <= MAX_WOERTER and sum(silben(w[0]) for w in v + ws) <= MAX_SILBEN
            if passt and not v[-1][2] and (glatt(ws[0][0]) in ANSCHLUSS or kurz): aus[-1] = v + ws; continue
        aus.append(list(ws))
    return aus

# ── Pausen ──
FUGE = {'und', 'oder', 'aber', 'als', 'wie', 'weil', 'dass', 'wenn', 'ob', 'bis', 'für', 'mit', 'von', 'vom', 'bei', 'beim', 'in', 'im', 'an', 'am', 'aus', 'auf', 'nach', 'zu', 'zum', 'zur', 'über', 'unter', 'um', 'durch', 'ohne', 'gegen', 'statt', 'neben', 'nämlich', 'sondern', 'denn'}
def pausenart(art, wort_danach):
    """Mitten im Satz ist nicht gleich Stocken: Vor „und“ oder „mit“ holt jeder Luft. Stocken ist eine Lücke, wo keine Wortgruppe endet."""
    return art if art != 'mitte' else 'fuge' if glatt(wort_danach) in FUGE else 'stocken'
#            bleibt ganz bis · darüber bleibt dieser Anteil · nie länger als
PAUSEN = {'satz': (0.5, 0.4, 0.72), 'komma': (0.32, 0.35, 0.45), 'fuge': (0.25, 0.3, 0.36), 'stocken': (0.12, 0.25, 0.2)}
def zielpause(d, art):
    """Staucht lange Pausen, ohne sie gleich lang zu machen. Die Reihenfolge lang > kurz bleibt erhalten."""
    frei, rest, hoechst = PAUSEN[art]; return d if d <= frei else min(hoechst, frei + rest * (d - frei))
def grenzpause(eigene, naechstes_wort, regie=0.0):
    """Pause zwischen zwei Takes, gesamt von Stimme zu Stimme. Maß ist, wie lange die Stimme in diesen Takes selbst nach Sätzen wartet.
    Vorgelesen ist eine Absatzpause deutlich länger als eine Satzpause; im Short reicht ein Viertel mehr, bei einem Anschlusswort gar nicht."""
    m = float(np.median(eigene)) if len(eigene) else 0.45
    return max(regie, float(np.clip(m * (1.0 if glatt(naechstes_wort) in ANSCHLUSS else 1.25), 0.36, 0.78)))
def raumpegel(x, still):
    """Pegel des Raums, nur aus echten Pausen gemessen. Die alte Messung nahm die leisesten 8 % der Aufnahme; in kurzen Takes ohne Pausen waren das Wortenden, und jede Lücke rauschte"""
    # Seit 01.01.2027 zählt die stillste Stelle jeder Pause, nicht ihr Mittel: Darin steckt oft ein Atemzug, und die Lücke rauschte so laut wie dieser (15 dB über dem Raum)
    r = []
    for a, b in still:
        if b - a < .12: continue
        q = x[int((a + .02) * 24000):int((b - .02) * 24000)]; q = q[:len(q) // 240 * 240].reshape(-1, 240)
        if len(q): r.append(np.percentile(np.sqrt(np.mean(q ** 2, 1) + 1e-12), 15))
    return float(np.clip(np.median(r), 10 ** (-80 / 20), 10 ** (-66 / 20))) if r else 10 ** (-72 / 20)
def sprachpegel(x):
    q = x[:len(x) // 240 * 240].reshape(-1, 240); return float(np.percentile(20 * np.log10(np.sqrt(np.mean(q ** 2, 1)) + 1e-6), 75))
ATEM_BLEIBT, ATEM_ANTEIL, ATEM_HOECHST = -35, .75, 9   # dB unter der Stimme · so viel vom Überschuss geht weg · höchstens so viel dB
def atem_leiser(x, still):
    """Atemzüge bleiben, nur laute werden leiser. Gesucht wird zwischen zwei stillen Stellen einer Pause: Auslaut davor und Anlaut danach gehören zum Wort und bleiben unberührt. → (Ton, Protokoll)"""
    y, s, prot = x.copy(), sprachpegel(x), []
    for a, b in still:
        i, j = int(a * 100), min(int(round(b * 100)), len(x) // 240)
        if j - i < 10: continue
        p = 20 * np.log10(np.sqrt(np.mean(x[i * 240:j * 240].reshape(-1, 240) ** 2, 1)) + 1e-6) - s; tief = np.where(p < -38)[0]
        if len(tief) < 2: continue
        v, n = int(tief[0]), int(tief[-1]) + 1; g = np.zeros(j - i); g[v:n] = np.clip((p[v:n] - ATEM_BLEIBT) * ATEM_ANTEIL, 0, ATEM_HOECHST)
        if g.max() < 1: continue
        hoch = np.array([g[max(0, k - 2):k + 3].max() for k in range(len(g))]); g = np.convolve(np.pad(hoch, 2), np.ones(5) / 5, 'valid'); g[:v] = 0; g[n:] = 0   # weich ein und aus, kein Pumpen
        y[i * 240:j * 240] *= 10 ** (-np.interp(np.arange((j - i) * 240), np.arange(j - i) * 240 + 120, g) / 20); prot.append(dict(zeit=round(a, 2), vorher=round(float(p[v:n].max())), leiser=round(float(g.max()), 1)))
    return y, prot

# ── Aufzählungen ──
ZAHL = re.compile(r'^(\d[\d.]*|null|eins?|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|.*(zehn|zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig|hundert|tausend))$')
REIHE = .3   # so viel Abstand brauchen zwei Zahlen einer Reihe mindestens, um einzeln anzukommen
def zahlenreihe(worte):
    """→ Wortindizes, nach denen in einer Zahlenreihe Luft nötig ist („vierundzwanzig, fünfundzwanzig, sechsundzwanzig und dreißig“). Erst ab drei Zahlen, zwei sind keine Aufzählung"""
    aus, i, W = set(), 0, [glatt(w) for w in worte]
    while i < len(W):
        if not ZAHL.match(W[i]): i += 1; continue
        k, kette_ = i, [i]
        while True:
            n = k + 1
            if n < len(W) and W[n] in ('und', 'oder'): n += 1
            elif not worte[k].rstrip().endswith(','): break
            if n >= len(W) or not ZAHL.match(W[n]): break
            kette_.append(n); k = n
        if len(kette_) >= 3: aus |= set(kette_[:-1])
        i = k + 1
    return aus
def rauschen(n, von, bis):
    """Leises Rauschen, das von einem Raumpegel zum anderen übergeht"""
    if n <= 0: return np.zeros(0)
    w = np.convolve(np.random.default_rng(n).standard_normal(n + 64), np.ones(24) / 24, 'same')[32:32 + n]
    return w / (np.sqrt(np.mean(w ** 2)) + 1e-9) * np.linspace(von, bis, n)

def atmen(x, sr, worte, plan_regie=(), reihe=()):
    """Eigene Pausen eines Takes stauchen. worte = [{w, s, e}]. → (neuer Ton, neue Wortzeiten, Satzpausen, Protokoll). plan_regie = Wortindizes, nach denen das Skript eine Pause will: bleiben unberührt"""
    x16 = MESS.resample_poly(x, 2, 3) if sr == 24000 else x; f = int(.02 * sr); weg, satz, prot = [], [], []
    for a, b, i, art in FLUSS.pausen(x16, worte, mind=.09):
        art = pausenart(art, worte[i + 1]['w']); d = b - a; z = d if i in plan_regie else max(min(d, .55), zielpause(d, art)) if i in reihe else zielpause(d, art)
        if art == 'satz': satz.append(z)
        if d - z > .03: m = (a + b) / 2; weg.append((m - (d - z) / 2, m + (d - z) / 2)); prot.append(dict(nach=worte[i]['w'], art=art, vorher=round(d, 2), nachher=round(z, 2)))
    teile, p0 = [], 0
    for a, b in weg: teile.append(x[p0:int(a * sr)]); p0 = int(b * sr)
    teile.append(x[p0:]); y = teile[0]; k = np.sin(np.linspace(0, np.pi / 2, f)) ** 2
    for t in teile[1:]: y = np.concatenate([y[:-f], y[-f:] * (1 - k) + t[:f] * k, t[f:]])
    neu = lambda q: q - sum(max(0, min(b, q) - a) + (f / sr if q >= b else 0) for a, b in weg if q > a)
    return y, [[neu(w['s']), neu(w['e'])] for w in worte], satz, prot
def raender(x, sr):
    """Stille am Anfang und Ende eines Takes. Sie zählt zur Grenzpause, sonst ist die Pause doppelt"""
    p = np.where(MESS.pegel(MESS.resample_poly(x, 2, 3) if sr == 24000 else x) > -38)[0]
    return (p[0] * .01, max(0.0, len(x) / sr - (p[-1] + 1) * .01)) if len(p) else (0.0, 0.0)

# ── Take-Auswahl: Die Folge muss passen, nicht nur der einzelne Take ──
def abweichungen(soll, ist):
    """Wörter, die Whisper anders verstanden hat als geschrieben. Oft nur Schreibweise, manchmal ein Versprecher: von Hand hören"""
    zahl = lambda w: re.sub(r'^ein(hundert|tausend)', r'\1', 'tausend' if w == '000' else w)   # „hundert“ und „einhundert“, „70 000“ und „siebzigtausend“ klingen gleich
    A, B = [zahl(w) for w in map(glatt, soll) if w], [zahl(w) for w in map(glatt, ist) if w]
    return [(' '.join(A[a:b]), ' '.join(B[c:d])) for op, a, b, c, d in difflib.SequenceMatcher(None, A, B, autojunk=False).get_opcodes() if op != 'equal' and ''.join(A[a:b]) != ''.join(B[c:d])]
def merkmale(x16, worte, text, anders=0):
    """Was man an einem Take hört. text = Übereinstimmung mit dem Skript 0…1, anders = Zahl der Stellen, die anders klingen als geschrieben"""
    P = FLUSS.pausen(x16, worte); S = FLUSS.saetze_von(worte, set()); M = [m for m in (FLUSS.stueck(x16, worte[v]['s'], worte[b]['e']) for v, b in S) if m]
    f = MESS.grundton(x16); u = MESS.ht(f[f > 0]); fall = []
    for v, b in S:
        if worte[b]['w'].rstrip('”"“\')').endswith('?'): continue
        g = MESS.grundton(x16[int(worte[v]['s'] * MESS.SR):int((worte[b]['e'] + .05) * MESS.SR)]); g = MESS.ht(g[g > 0])
        if len(g) >= 25: k = max(6, len(g) // 6); fall.append(float(np.median(g[-k:]) - np.median(g)) < -1)
    satztempo = [FLUSS.tempo(x16, worte, v, b, P) for v, b in S]
    return dict(text=text, anders=anders, tempo_an=satztempo[0], tempo_aus=satztempo[-1], stocken=[round(b - a, 2) for a, b, i, k in P if pausenart(k, worte[min(i + 1, len(worte) - 1)]['w']) == 'stocken' and b - a >= .15],
                eng=sum(not any(b - a >= .14 and k in (i, i + 1) for a, b, k, _ in P) for i in zahlenreihe([w['w'] for w in worte]) if worte[i]['w'].endswith(',')),   # Zahlen einer Reihe, die aneinanderkleben
                tempo=FLUSS.tempo(x16, worte, 0, len(worte) - 1, P), ton=float(np.median(u)) if len(u) else 0.0, umfang=float(np.percentile(u, 95) - np.percentile(u, 5)) if len(u) > 20 else 0.0,
                fall=float(np.mean(fall)) if fall else 1.0, schluss=bool(fall[-1]) if fall else True, pause=max([b - a for a, b, _, _ in P] or [0]), an=M[0] if M else None, aus=M[-1] if M else None)
def einzelkosten(m, lage, tempo):
    """0 = nichts auszusetzen. Ein Aussagesatz darf und soll am Ende fallen. Die alte Wertung zog dafür Punkte ab und wählte so öfter Takes mit schwebendem Ende"""
    k = .9 * m['anders'] + (8 if m['text'] < .8 else 0) + sum(.6 + 2 * (d - .15) for d in m['stocken'])
    k += .9 * max(0, abs(m['ton'] - lage) - 1) + (0 if m['schluss'] else .8) + 1.6 * max(0, .6 - m['fall'])
    k += 1.2 * m['eng'] + .35 * max(0, 13 - m['umfang']) + .3 * max(0, m['umfang'] - 18) + 2 * max(0, m['pause'] - 1)
    return k + 10 * max(0, abs(np.log(max(.1, m['tempo']) / tempo)) - .06)
def uebergang(a, b):
    """Kosten eines Wechsels. Frei ist, was auch innerhalb eines Takes zwischen zwei Sätzen vorkommt (gemessen an 91 Satzgrenzen)"""
    k = 8 * max(0, abs(b['tempo'] / a['tempo'] - 1) - .06) + 3 * max(0, abs(np.log(b['tempo_an'] / a['tempo_aus'])) - .22)
    if a['aus'] and b['an']: k += .8 * max(0, abs(b['an']['ton'] - a['aus']['ton']) - 2) + .5 * max(0, abs(b['an']['laut'] - a['aus']['laut']) - 1) + .4 * max(0, float(np.sqrt(np.mean((b['an']['farbe'] - a['aus']['farbe']) ** 2))) - 3.5)
    return k
def kette(M, lage, hand=None):
    """M[i][k] = Merkmale von Take k in Abschnitt i. → beste Folge von Takes über den ganzen Text (kürzester Weg). hand = {Abschnitt: Take}"""
    hand = hand or {}; tempo = float(np.median([m['tempo'] for A in M for m in A])); E = [[einzelkosten(m, lage, tempo) + (1e6 if i in hand and hand[i] != k else 0) for k, m in enumerate(A)] for i, A in enumerate(M)]
    K, Z = [E[0]], []
    for i in range(1, len(M)):
        z = [min(range(len(M[i - 1])), key=lambda j: K[-1][j] + uebergang(M[i - 1][j], M[i][k])) for k in range(len(M[i]))]; Z.append(z)
        K.append([K[-1][z[k]] + uebergang(M[i - 1][z[k]], M[i][k]) + E[i][k] for k in range(len(M[i]))])
    k = int(np.argmin(K[-1])); weg = [k]
    for z in reversed(Z): k = z[k]; weg.append(k)
    return weg[::-1], E

def angleich(tempi):
    """Kleine Tempo-Korrektur je Abschnitt zum gemeinsamen Maß hin, höchstens 3 %. Was schneller oder langsamer gemeint ist, bleibt es: Nur der halbe Abstand wird ausgeglichen, und erst ab 4 %"""
    m = float(np.median(tempi)); return [float(np.clip((m / t) ** .5, .97, 1.03)) if abs(t / m - 1) > .04 else 1.0 for t in tempi]
def tempofaktor(rate, von=5.7, bis=7.0):
    """Gemessen in Silben je Sekunde ohne Pausen. Im üblichen Bereich wird nicht gedreht, außerhalb nur bis zum Rand und höchstens 6 %. Wörter/Min taugen dafür nicht: Ein Text voller Zahlwörter wirkt damit zu langsam, obwohl er schnell gesprochen ist"""
    return float(np.clip(von / rate, 1.0, 1.06)) if rate < von else float(np.clip(bis / rate, .96, 1.0)) if rate > bis else 1.0
