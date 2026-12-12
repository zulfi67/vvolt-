"""Écriture compacte des histoires de la série 3D.
H(id, titre, genre, cast, plans) ; L(texte, décor, acteurs, ...) ; A(perso, emplacement, expression, gestes...) ; X(objet, ...).
Dans le texte, <b>mot</b> = mot affiché en jaune."""
import re

def P3(peau="rosee", cheveux="brun", coiffure="court", haut=0x3a5a7a, bas=0x2a2a3a, type="tshirt", face=None, taille=1.0, **kw):
    fille = coiffure in ("long", "queue", "couettes", "chignons", "carre", "tresses", "chignon")
    d = dict(peau=peau, cheveux=cheveux, coiffure=coiffure, haut=haut, bas=bas, type=type, face=face or ("fille" if fille else "garcon"), taille=taille)
    d.update(kw); return d
def enfant(**kw): kw.setdefault("taille", .74); return P3(**kw)
def vieux(**kw): kw.setdefault("cheveux", "gris"); kw.setdefault("face", "vieux"); kw.setdefault("taille", .95); return P3(**kw)
def OMBRE(**kw): return dict(ombre=True, **kw)
def ANIMAL(espece, **kw): return dict(animal=espece, **kw)

def A(p, s=None, e="neutre", *g, **kw):
    d = dict(p=p, e=e, g=list(g))
    if s is not None: d["s"] = s
    d.update(kw); return d
def X(n, id=None, **kw):
    d = dict(n=n); d.update(kw)
    if id: d["id"] = id
    return d
def L(texte, decor, acteurs=(), c=None, o=None, x=None, fx=None, son=None, g=None, pause=None, **kw):
    d = dict(t=texte, d=decor, a=list(acteurs))
    if c is not None: d["c"] = c
    if o: d["o"] = o
    if x: d["x"] = x
    if fx: d["fx"] = fx
    if son: d["son"] = son
    if g: d["g"] = g
    if pause is not None: d["pause"] = pause
    d.update(kw); return d
def H(id, titre, genre, cast, plans, **kw):
    d = dict(id=id, titre=titre, genre=genre, cast=cast, plans=plans); d.update(kw); return d

def jaunes(t): return [re.sub(r"[^\wÀ-ÿ'’-]", "", w) for b in re.findall(r"<b>(.*?)</b>", t) for w in b.split()]
def nu(t): return re.sub(r"<[^>]+>", "", t)
