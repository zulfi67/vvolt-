"""Voix off (voix de synthèse Piper) et minutage mot par mot d'une histoire 3D.
Usage : python3 narration.py dossier_histoire modele.onnx dossier_tmp
Lit dossier/lignes.json, écrit dossier/minutage.js et tmp/voix.wav.
Si le film fait moins de `duree_min` secondes, les pauses sont allongées."""
import json, os, re, subprocess, sys, wave
import numpy as np

DOSSIER = os.path.abspath(sys.argv[1]); MODELE = sys.argv[2]; TMP = sys.argv[3]
os.makedirs(TMP, exist_ok=True)
CFG = json.load(open(os.path.join(DOSSIER, "lignes.json"), encoding="utf-8"))
LIGNES = [tuple(l) for l in CFG["lignes"]]
PRONONCE = {"K.O.": "kao", "Kaï": "Kaille", **CFG.get("prononce", {})}
MINI = CFG.get("duree_min", 62.5)
INTRO = .25
SR = 22050

def lit(p):
    global SR
    with wave.open(p) as w:
        SR = w.getframerate(); return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768

def segments(x, seuil=.02, trou=.09):
    n = int(SR * .01); e = np.array([np.sqrt(np.mean(x[i:i + n] ** 2)) for i in range(0, len(x) - n, n)])
    parle = e > seuil * e.max() * 4
    segs = []; deb = None; dernier = 0
    for i, p in enumerate(parle):
        if p:
            if deb is None: deb = i
            elif (i - dernier) * .01 >= trou: segs.append([deb * .01, (dernier + 1) * .01]); deb = i
            dernier = i
    if deb is not None: segs.append([deb * .01, (dernier + 1) * .01])
    return segs

def poids(m): return max(1, len(re.sub(r"[^\wÀ-ÿ]", "", m)))

# 1. synthèse de chaque ligne (une seule fois)
AUDIO = []
for k, (scene, txt, jaunes, pause) in enumerate(LIGNES):
    p = os.path.join(TMP, f"l{k:02d}.wav")
    dit = txt.replace("«", "").replace("»", "")
    for a_, b_ in PRONONCE.items(): dit = dit.replace(a_, b_)
    subprocess.run([sys.executable, "-m", "piper", "-m", MODELE, "-f", p, "--length-scale", "0.93", "--sentence-silence", "0"],
                   input=dit.encode(), check=True, capture_output=True)
    x = lit(p); ix = np.nonzero(np.abs(x) > .01)[0]; x = x[max(0, ix[0] - 200): ix[-1] + 800]
    # minutage relatif des mots dans la ligne
    morceaux = [m.strip() for m in re.split(r"(?<=[,.…!?:])\s+", txt) if m.strip()]
    segs = segments(x)
    while len(segs) > len(morceaux):
        j = min(range(len(segs) - 1), key=lambda i: segs[i + 1][0] - segs[i][1]); segs[j][1] = segs[j + 1][1]; del segs[j + 1]
    if len(segs) < len(morceaux): segs = [[segs[0][0], segs[-1][1]]]; morceaux = [txt]
    mots = []
    for (a, b), m in zip(segs, morceaux):
        ws = m.split(); tot = sum(poids(w) for w in ws); c = a
        for w in ws:
            dw = (b - a) * poids(w) / tot; nu = re.sub(r"[«»]", "", w).strip()
            if nu and nu not in ":": mots.append([nu, c, c + dw, 1 if re.sub(r"[,.…!?:]", "", nu) in jaunes else 0])
            c += dw
    AUDIO.append((x, mots))

# 2. placement dans le temps (pauses allongées si besoin)
def place(bonus):
    t = INTRO; NARR = []; PLANS = []; pos = []
    for k, ((scene, txt, jaunes, pause), (x, mots)) in enumerate(zip(LIGNES, AUDIO)):
        d = len(x) / SR
        NARR.append(dict(a=round(t, 3), b=round(t + d, 3), mots=[[m[0], round(t + m[1], 3), round(t + m[2], 3), m[3]] for m in mots]))
        PLANS.append(dict(scene=scene, a=round(t - (INTRO if k == 0 else .12), 3)))
        pos.append(t); t += d + pause + (bonus if k < len(LIGNES) - 1 else 0)
    return t, NARR, PLANS, pos
bonus = 0
t, NARR, PLANS, pos = place(0)
if t < MINI: bonus = (MINI - t) / (len(LIGNES) - 1); t, NARR, PLANS, pos = place(bonus)
DUREE = round(t, 2)
for i, p in enumerate(PLANS): p["b"] = PLANS[i + 1]["a"] if i + 1 < len(PLANS) else DUREE
PLANS[0]["a"] = 0
out = np.zeros(int(SR * (DUREE + .5)))
for a, (x, _) in zip(pos, AUDIO): i = int(a * SR); out[i:i + len(x)] += x
with wave.open(os.path.join(TMP, "voix.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out, -1, 1) * 32767).astype(np.int16).tobytes())
open(os.path.join(DOSSIER, "minutage.js"), "w", encoding="utf-8").write(
    "window.DUREE=%s;\nwindow.NARR=%s;\nwindow.PLANS=%s;\n" % (DUREE, json.dumps(NARR, ensure_ascii=False), json.dumps(PLANS, ensure_ascii=False)))
for p in PLANS: print(f"{p['scene']:10s} {p['a']:6.2f} → {p['b']:6.2f}  ({p['b']-p['a']:.2f})")
print("durée", DUREE, "pause ajoutée", round(bonus, 2))
