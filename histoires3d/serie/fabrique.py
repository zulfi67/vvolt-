"""Prépare une ou plusieurs histoires de la série : spec.js, lignes.json, index.html, voix + minutage, bande son.
Usage : python3 fabrique.py dossier_tmp id [id...]   (id = 01, 02… ou all)"""
import importlib, json, os, subprocess, sys
ICI = os.path.dirname(os.path.abspath(__file__)); RAC = os.path.dirname(ICI)
sys.path.insert(0, ICI); sys.path.insert(0, os.path.join(ICI, "specs"))
from spec import jaunes, nu

def toutes():
    H = []
    for m in sorted(f[:-3] for f in os.listdir(os.path.join(ICI, "specs")) if f.endswith(".py") and not f.startswith("_")):
        H += importlib.import_module(m).HISTOIRES
    return {h["id"]: h for h in H}

MODELE = os.environ.get("VOIX", "/tmp/claude-0/-home-user-vvolt-/f88de244-fa96-5e14-b8a1-c81f7de2491e/scratchpad/voix/vits-piper-fr_FR-tom-medium/fr_FR-tom-medium.onnx")
def prepare(h, tmp):
    d = os.path.join(ICI, h["id"]); os.makedirs(d, exist_ok=True)
    lignes = []
    for i, p in enumerate(h["plans"]):
        pause = p.get("pause", .3 if i < len(h["plans"]) - 1 else 2.2)
        lignes.append(["p%d" % i, nu(p["t"]), jaunes(p["t"]), pause])
    json.dump(dict(titre=h["titre"], lignes=lignes, duree_min=h.get("duree_min", 61.5), prononce=h.get("prononce", {})), open(os.path.join(d, "lignes.json"), "w"), ensure_ascii=False, indent=0)
    spec = {k: v for k, v in h.items()}
    open(os.path.join(d, "spec.js"), "w").write("window.SPEC=" + json.dumps(spec, ensure_ascii=False) + ";\n")
    html = open(os.path.join(RAC, "modele", "index.html")).read().replace("__TITRE__", h["titre"])
    html = html.replace('<script src="minutage.js"></script>', '<script src="minutage.js"></script>\n<script src="spec.js"></script>')
    html = html.replace('<script type="module" src="histoire.js"></script>', '<script type="module" src="../lecteur.js"></script>').replace('"../lib/', '"../../lib/').replace("'../lib/", "'../../lib/").replace('src="../lib/', 'src="../../lib/').replace('url("../lib/', 'url("../../lib/')
    open(os.path.join(d, "index.html"), "w").write(html)
    vt = os.path.join(tmp, "vx_" + h["id"])
    if not os.path.exists(os.path.join(vt, "voix.wav")) or os.environ.get("REVOIX"):
        subprocess.run([sys.executable, os.path.join(RAC, "outils", "narration.py"), d, MODELE, vt], check=True)
    subprocess.run([sys.executable, os.path.join(ICI, "son_serie.py"), d, os.path.join(vt, "voix.wav"), os.path.join(vt, "bande.wav")], check=True)

if __name__ == "__main__":
    tmp = sys.argv[1]; ids = sys.argv[2:]; H = toutes()
    if ids == ["all"]: ids = sorted(H)
    for i in ids: print("==", i, H[i]["titre"]); prepare(H[i], tmp)
