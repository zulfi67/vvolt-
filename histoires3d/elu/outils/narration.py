"""Fabrique la voix off (voix de synthèse) et le minutage mot par mot de « L'élu ».
Sortie : voix.wav + minutage.js (window.NARR, window.PLANS, window.DUREE)."""
import json, os, re, subprocess, sys, wave
import numpy as np

ICI = os.path.dirname(os.path.abspath(__file__)); RAC = os.path.dirname(ICI)
MODELE = sys.argv[1]            # chemin du modèle .onnx (voix fr_FR-tom-medium)
TMP = sys.argv[2]               # dossier de travail
SR = 22050
# (scène, texte, mots en jaune, pause après en s)
LIGNES = [
 ("village", "Dans le village de Kumo, chaque enfant reçoit un super pouvoir le jour de ses dix ans.", ["Kumo", "super", "pouvoir"], .35),
 ("hana", "Hana lance des boules de feu.", ["Hana", "feu"], .2),
 ("riku", "Riku commande la foudre.", ["Riku", "foudre"], .2),
 ("boulanger", "Même le vieux boulanger fait voler ses brioches.", ["brioches"], .35),
 ("kai", "Tout le monde… sauf Kaï.", ["sauf", "Kaï"], .45),
 ("essai", "Il a essayé. Encore et encore. Rien. Pas une étincelle.", ["Rien"], .3),
 ("moque", "Au village, tout le monde l'appelle « Zéro ».", ["Zéro"], .5),
 ("ciel", "Puis un soir, le ciel devient rouge.", ["rouge"], .2),
 ("monstre", "Un monstre géant brise la grande porte du village.", ["monstre", "géant"], .4),
 ("feu", "Hana lance toutes ses flammes. Le monstre les avale.", ["avale"], .25),
 ("foudre", "Riku frappe avec la foudre. Le monstre éclate de rire.", ["rire"], .3),
 ("fuite", "Aucun pouvoir ne marche. Tout le monde s'enfuit.", ["Aucun"], .25),
 ("fille", "Une petite fille tombe, juste devant le monstre.", ["tombe"], .2),
 ("course", "Kaï court vers elle. Sans pouvoir. Sans réfléchir.", ["Kaï", "Sans"], .2),
 ("poing", "Le poing du monstre s'abat…", ["poing"], .5),
 ("eveil", "Et là… les yeux de Kaï s'allument.", ["s'allument"], .4),
 ("secret", "Son pouvoir n'avait jamais disparu. Il attendait le bon moment.", ["attendait"], .3),
 ("tous", "Kaï n'avait pas un pouvoir. Il les avait tous.", ["tous"], .4),
 ("coup", "D'un seul coup, il renvoie le monstre dans le ciel.", ["coup"], .5),
 ("fete", "Ce soir-là, plus personne ne l'appelle « Zéro ».", ["Zéro"], .4),
 ("elu", "Zéro… était l'élu.", ["l'élu"], 2.6),
]
INTRO = .25

def lit(p):
    global SR
    with wave.open(p) as w:
        SR = w.getframerate(); return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768

def segments(x, seuil=.02, trou=.09):
    """Morceaux de parole séparés par des silences d'au moins `trou` s."""
    n = int(SR * .01); e = np.array([np.sqrt(np.mean(x[i:i + n] ** 2)) for i in range(0, len(x) - n, n)])
    parle = e > seuil * e.max() * 4 if e.max() > 0 else e > 0
    segs = []; deb = None; dernier = 0
    for i, p in enumerate(parle):
        if p:
            if deb is None: deb = i
            elif (i - dernier) * .01 >= trou: segs.append([deb * .01, (dernier + 1) * .01]); deb = i
            dernier = i
    if deb is not None: segs.append([deb * .01, (dernier + 1) * .01])
    return segs

def poids(m): return max(1, len(re.sub(r"[^\wÀ-ÿ]", "", m)))

voix = []; NARR = []; PLANS = []; t = INTRO
for k, (scene, txt, jaunes, pause) in enumerate(LIGNES):
    p = os.path.join(TMP, f"l{k:02d}.wav")
    dit = txt.replace("«", "").replace("»", "").replace("Kaï", "Kaille")
    subprocess.run([sys.executable, "-m", "piper", "-m", MODELE, "-f", p, "--length-scale", "0.93", "--sentence-silence", "0"],
                   input=dit.encode(), check=True, capture_output=True)
    x = lit(p)
    # on coupe le silence au début et à la fin
    ix = np.nonzero(np.abs(x) > .01)[0]; x = x[max(0, ix[0] - 200): ix[-1] + 800]
    d = len(x) / SR
    morceaux = [m.strip() for m in re.split(r"(?<=[,.…!?])\s+", txt) if m.strip()]
    segs = segments(x)
    while len(segs) > len(morceaux):          # trop de silences : on fusionne les plus courts
        j = min(range(len(segs) - 1), key=lambda i: segs[i + 1][0] - segs[i][1]); segs[j][1] = segs[j + 1][1]; del segs[j + 1]
    if len(segs) < len(morceaux):             # pas assez : un seul bloc
        segs = [[segs[0][0], segs[-1][1]]]; morceaux = [txt]
    mots = []
    for (a, b), m in zip(segs, morceaux):
        ws = m.split(); tot = sum(poids(w) for w in ws); c = a
        for w in ws:
            dw = (b - a) * poids(w) / tot
            nu = re.sub(r"[«»]", "", w).strip()
            if not nu: c += dw; continue
            base = re.sub(r"[,.…!?]", "", nu)
            mots.append([nu, round(t + c, 3), round(t + c + dw, 3), 1 if base in jaunes else 0]); c += dw
    NARR.append(dict(a=round(t, 3), b=round(t + d, 3), mots=mots))
    PLANS.append(dict(scene=scene, a=round(t - (INTRO if k == 0 else .12), 3)))
    voix.append((t, x)); t += d + pause
DUREE = round(t, 2)
for i, p in enumerate(PLANS): p["b"] = PLANS[i + 1]["a"] if i + 1 < len(PLANS) else DUREE
PLANS[0]["a"] = 0
out = np.zeros(int(SR * (DUREE + .5)))
for a, x in voix: i = int(a * SR); out[i:i + len(x)] += x
with wave.open(os.path.join(TMP, "voix.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out, -1, 1) * 32767).astype(np.int16).tobytes())
open(os.path.join(RAC, "minutage.js"), "w").write(
    "window.DUREE=%s;\nwindow.NARR=%s;\nwindow.PLANS=%s;\n" % (DUREE, json.dumps(NARR, ensure_ascii=False), json.dumps(PLANS, ensure_ascii=False)))
for p in PLANS: print(f"{p['scene']:10s} {p['a']:6.2f} → {p['b']:6.2f}  ({p['b']-p['a']:.2f})")
print("durée", DUREE)
