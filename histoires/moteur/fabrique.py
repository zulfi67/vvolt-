"""Fabrique les pages HyperFrames des histoires à partir des scénarios.
Usage : python3 fabrique.py [ids...]   (sans argument : toutes les histoires)
"""
import json, os, re, shutil, subprocess, sys, importlib.util, glob

ICI = os.path.dirname(os.path.abspath(__file__))
RACINE = os.path.dirname(ICI)
SORTIE = os.path.join(RACINE, "videos")
LIBS = [("gsap.min.js", os.path.join(RACINE, "..", "episode3", "gsap.min.js")),
        ("commun.js", os.path.join(RACINE, "..", "episode3", "commun.js")),
        ("lib.js", os.path.join(RACINE, "..", "episode3", "lib.js")),
        ("lib2.js", os.path.join(RACINE, "..", "episode3", "lib2.js"))] + \
       [(f, os.path.join(ICI, f)) for f in ("perso.js", "animaux.js", "decors.js", "objets.js", "moteur.js")]

GENRES = {"horreur": ("HORREUR", "#ff3b2f"), "survie": ("SURVIE", "#ffb020"), "drole": ("COMÉDIE", "#ffd23a"),
          "mystere": ("FANTASTIQUE", "#9ad0ff"), "sf": ("SCIENCE-FICTION", "#5ae0ff"), "thriller": ("THRILLER", "#ff7a3a"),
          "emotion": ("ÉMOTION", "#ffb0c8")}

def nmots(s):
    return len(re.sub(r"<[^>]+>", "", s or "").split())

def charge_scenarios():
    out = []
    for f in sorted(glob.glob(os.path.join(RACINE, "scenarios", "[!_]*.py"))):
        spec = importlib.util.spec_from_file_location(os.path.basename(f)[:-3], f)
        m = importlib.util.module_from_spec(spec); sys.path.insert(0, os.path.join(RACINE, "scenarios")); spec.loader.exec_module(m)
        out += m.HISTOIRES
    return out

def calcule(h):
    t = 0.0; plans = []; S = []; T = []; sons = []
    intro = 3.0
    p0 = dict(h["plans"][0]); plans.append(dict(a=0, b=intro, decor=p0["decor"], d=p0.get("d", {}), el=[e for e in p0.get("el", []) if e.get("intro", True)],
                                               cam=[1.12, 1.02, 540, 960], fx=p0.get("fx", [])))
    T.append([h["titre"], .35, intro - .1, "titreH"]); T.append([GENRES[h["genre"]][0], .25, intro - .1, "genreH"])
    sons.append(["titre", .3])
    t = intro
    for p in h["plans"]:
        st = p.get("st")
        dur = p.get("dur") or max(2.5, 1.0 + 0.36 * nmots(st))
        a, b = t, t + dur
        q = dict(a=round(a, 3), b=round(b, 3), decor=p["decor"], d=p.get("d", {}), el=p.get("el", []), fx=p.get("fx", []))
        if "cam" in p: q["cam"] = p["cam"]
        if p.get("secoue"): q["secoue"] = p["secoue"]
        plans.append(q)
        if st: S.append([round(a + .15, 3), round(b - .1, 3), st] + ([p["cl"]] if p.get("cl") else []))
        for ti in p.get("titres", []):
            txt, cl = ti[0], ti[1]; off = ti[2] if len(ti) > 2 else .1; dd = ti[3] if len(ti) > 3 else dur - off - .05
            T.append([txt, round(a + off, 3), round(a + off + dd, 3), cl])
        for so in p.get("son", []):
            if isinstance(so, str): sons.append([so, round(a + .05, 3)])
            else: sons.append([so[0], round(a + so[1], 3)] + list(so[2:]))
        t = b
    # fin : on prolonge le dernier plan
    last = dict(plans[-1]); last["fx"] = list(last.get("fx", [])) + ["fondFin"]; last["a"] = round(t, 3); last["b"] = round(t + 3.0, 3); last["cam"] = (last.get("cam") or [1, 1.06, 540, 960])[:]; last["cam"][0] = last["cam"][1]; last["cam"][1] = last["cam"][1] + .04
    plans.append(last); T.append(["FIN", round(t + .3, 3), round(t + 2.95, 3), "finH"]); sons.append(["fin", round(t + .3, 3)])
    duree = round(t + 3.0, 2)
    return dict(plans=plans, S=S, T=T, sons=sons, duree=duree)

CSS = """
  .gt.titreH{top:560px;left:50px;right:50px;font-size:108px;line-height:1.08;font-weight:900;letter-spacing:2px;color:#fff6e8;text-shadow:0 6px 0 #000,0 0 40px rgba(0,0,0,.95),0 0 90px rgba(0,0,0,.8)}
  .gt.genreH{top:450px;font-size:42px;letter-spacing:14px;font-weight:900;color:%COUL%;text-shadow:0 0 20px rgba(0,0,0,.9)}
  .gt.finH{top:760px;font-size:180px;letter-spacing:24px;font-weight:900;color:#fff;text-shadow:0 0 40px rgba(0,0,0,.9),0 0 90px %COUL%}
  .gt.grand{top:300px;left:40px;right:40px;font-size:130px;font-weight:900;color:#fff;text-shadow:0 6px 0 #000,0 0 40px rgba(0,0,0,.9)}
  .gt.grandRouge{top:300px;left:40px;right:40px;font-size:130px;font-weight:900;color:#ff3b2f;text-shadow:0 6px 0 #000,0 0 50px rgba(255,0,0,.6)}
  .gt.moyen{top:320px;left:40px;right:40px;font-size:84px;font-weight:900;color:#fff;text-shadow:0 5px 0 #000,0 0 30px rgba(0,0,0,.9)}
  .gt.date{top:330px;font-size:110px;font-family:'Courier New',monospace;font-weight:700;color:%COUL%;text-shadow:0 0 30px rgba(0,0,0,.9)}
  .gt.haut{top:200px}
  .st.dlg{color:#ffeec0} .st.dlg i{color:#ffe6a8}
  .st.voix{color:#ffd0c8}
"""

def page(h, c):
    g = GENRES[h["genre"]]
    Hjs = dict(cast=h.get("cast", {}), plans=c["plans"])
    return f"""<!doctype html>
<html lang="fr"><head><meta charset="UTF-8" /><meta name="viewport" content="width=1080, height=1920" />
<title>{h['titre']}</title>
<script src="gsap.min.js"></script>
<style>html,body{{margin:0;background:#000}} #root{{position:relative;width:1080px;height:1920px;overflow:hidden;background:#000}} #scene{{position:absolute;inset:0;width:100%;height:100%;display:block}}
{CSS.replace('%COUL%', g[1])}</style></head>
<body>
<div id="root" data-composition-id="main" data-width="1080" data-height="1920" data-duration="{c['duree']}">
  <canvas id="scene" width="1080" height="1920"></canvas>
</div>
<script>
window.EP_DUREE = {c['duree']};
window.EP_S = {json.dumps(c['S'], ensure_ascii=False)};
window.EP_T = {json.dumps(c['T'], ensure_ascii=False)};
window.HIST = {json.dumps(Hjs, ensure_ascii=False)};
</script>
<script src="commun.js"></script>
<script src="lib.js"></script>
<script src="lib2.js"></script>
<script src="perso.js"></script>
<script src="animaux.js"></script>
<script src="decors.js"></script>
<script src="objets.js"></script>
<script src="moteur.js"></script>
</body></html>
"""

def slug(s):
    import unicodedata
    s = unicodedata.normalize("NFD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "_", s.lower()).strip("_")[:40]

def fabrique(h, audio=True):
    c = calcule(h)
    d = os.path.join(SORTIE, f"{h['id']}_{slug(h['titre'])}")
    os.makedirs(d, exist_ok=True)
    for nom, src in LIBS: shutil.copyfile(src, os.path.join(d, nom))
    open(os.path.join(d, "index.html"), "w").write(page(h, c))
    json.dump(dict(id=h["id"], titre=h["titre"], genre=h["genre"], duree=c["duree"], sons=c["sons"],
                   plans=[dict(a=p["a"], b=p["b"], decor=p["decor"], fx=p.get("fx", []), d=p.get("d", {})) for p in c["plans"]]),
              open(os.path.join(d, "histoire.json"), "w"), ensure_ascii=False, indent=0)
    if audio:
        env = dict(os.environ, DUR=str(c["duree"] + .5))
        subprocess.run([sys.executable, os.path.join(ICI, "son_histoire.py"), os.path.join(d, "histoire.json"), os.path.join(d, "bande_son.wav")], env=env, check=True)
    return d, c["duree"]

if __name__ == "__main__":
    ids = sys.argv[1:]
    no_audio = "--sans-son" in ids; ids = [i for i in ids if not i.startswith("--")]
    for h in charge_scenarios():
        if ids and h["id"] not in ids: continue
        d, du = fabrique(h, audio=not no_audio)
        print(f"{h['id']} {du:5.1f}s {d}")
