"""Petits outils pour écrire les scénarios de façon compacte."""
def P(st, decor, *el, cl=None, d=None, cam=None, fx=None, son=None, dur=None, titres=None, secoue=None):
    q = dict(st=st, decor=decor, el=list(el), d=d or {}, fx=fx or [], son=son or [])
    if cl: q["cl"] = cl
    if cam: q["cam"] = list(cam)
    if dur: q["dur"] = dur
    if titres: q["titres"] = titres
    if secoue: q["secoue"] = secoue
    return q
def por(p, x=540, y=1080, s=1.5, expr="neutre", **kw): return dict(k="por", p=p, x=x, y=y, s=s, expr=expr, **kw)
def pied(p, x=540, y=1600, s=1.0, expr="neutre", **kw): return dict(k="pied", p=p, x=x, y=y, s=s, expr=expr, **kw)
def a(k, x=540, y=1600, s=1.0, **kw): return dict(k=k, x=x, y=y, s=s, **kw)
def obj(n, x=540, y=900, s=1.0, **kw): return dict(k="obj", n=n, x=x, y=y, s=s, **kw)
def txt(t, x=540, y=600, taille=60, **kw): return dict(k="txt", txt=t, x=x, y=y, s=1, taille=taille, **kw)
def led(t, x=540, y=300, w=300, h=100, col="#ff3b2f", **kw): return dict(k="led", txt=t, x=x, y=y, s=1, w=w, h=h, col=col, **kw)
def perso(peau="rosee", cheveux="brun", coiffure="court", haut=("tshirt", "#3a5a7a"), pied=("#3a5a7a", "#2a2a3a"), chauss="#e8e2d8", **kw):
    h = dict(type=haut[0], c1=haut[1]);
    if len(haut) > 2: h["c2"] = haut[2]
    if len(haut) > 3: h.update(haut[3])
    pd = dict(haut=pied[0], bas=pied[1], chaussures=chauss)
    if len(pied) > 2: pd.update(pied[2])
    return dict(peau=peau, cheveux=cheveux, coiffure=coiffure, haut=h, pied=pd, **kw)
def H(id, titre, genre, cast, plans): return dict(id=id, titre=titre, genre=genre, cast=cast, plans=plans)
# raccourcis caméra
def zoom(z0, z1, x=540, y=960): return (z0, z1, x, y)
FIXE = (1, 1, 540, 960)
