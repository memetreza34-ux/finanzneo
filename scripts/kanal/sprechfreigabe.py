"""Das eine Tor vor jeder Kanalstimme (Phase 21B, 31.12.2026). Benutzt von stimme.py und youtube-stimme.py, also auch von short.mjs und npm run youtube:stimme.
Grundsatz: gesperrt, bis Skript, Fakten und Redaktion bestanden sind. Der Ordnername spielt keine Rolle, ein unbekannter Ordner ist kein Freibrief.
Einzige Ausnahme: --technischer-test. Der prüft nichts, legt aber alles unter out/technischer-test/ ab und kommt so nie in eine Produktion.
Selbst nachsehen, ohne zu sprechen:  python3 scripts/kanal/sprechfreigabe.py <projekt>"""
import re, subprocess, sys
from pathlib import Path
sys.dont_write_bytecode = True  # kein __pycache__ im Repo

HIER = Path(__file__).resolve().parent; REPO = HIER.parent.parent
TEST = REPO / 'out/technischer-test'

def skript_von(projekt):
    """Neuer Aufbau _stimme/1-script, älterer Langvideo-Aufbau 1-script. Liegt beides da, ist unklar, was gesprochen wird."""
    da = [p for p in (projekt / '_stimme/1-script/script.txt', projekt / '1-script/script.txt') if p.exists()]
    if len(da) != 1: sys.exit(f'✗ {"Zwei Skripte" if da else "Kein Skript"} in {projekt}. Erwartet wird genau eines: _stimme/1-script/script.txt')
    return da[0]

def testordner(projekt):
    """Eigener Platz je Projekt, außerhalb von reels/, youtube/ und public/"""
    p = TEST / re.sub(r'[^\w.-]', '-', projekt.name); p.mkdir(parents=True, exist_ok=True); return p

def freigabe(projekt, test=False):
    """→ None bei einer Produktion (oder Abbruch), Ausgabeordner beim technischen Test"""
    projekt = Path(projekt).resolve(); skript = skript_von(projekt)
    if test:
        aus = testordner(projekt); print(f'⚠ TECHNISCHER TEST: nichts geprüft, keine Produktion. Ergebnis nur in {aus}', flush=True); return aus
    alt = skript.parent.parent == projekt   # älterer Aufbau: Quellen prüft dort npm run validate:youtube, nicht fakten.mjs
    schritte = [('Skript', [sys.executable, HIER / 'skript_pruefen.py', skript]), ('Fakten', ['node', HIER / 'fakten.mjs', projekt]), ('Redaktion und Textfreigabe', ['node', HIER / 'redaktion.mjs', projekt, '--pruefen'])]
    offen = [name for name, befehl in schritte if not (alt and name == 'Fakten') and subprocess.run([str(x) for x in befehl]).returncode]
    if alt: print('⚠ Älterer Aufbau: Fakten hier nicht geprüft, dafür gilt die Prüfung des Langvideo-Ablaufs')
    if offen: sys.exit(f'✗ Die Stimme spricht nicht. Offen: {", ".join(offen)}. Ablauf: docs/FINANZNEO-SKRIPT-UND-STIMME.md, „Redaktion“')

if __name__ == '__main__':
    if len(sys.argv) != 2: sys.exit('Aufruf: python3 scripts/kanal/sprechfreigabe.py <projekt>')
    freigabe(sys.argv[1]); print('✓ Freigegeben. Die Stimme darf sprechen.')
