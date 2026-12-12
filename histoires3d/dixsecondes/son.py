"""Bande son de « Dix secondes ». Usage : python3 son.py voix.wav sortie.wav"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "outils"))
from sonlib import *
DUREE = init(os.path.dirname(os.path.abspath(__file__)))
B = 60 / 96
MINE = [57, 60, 62, 64, 67, 69, 72]; MAJ = [60, 62, 64, 67, 69, 72, 74]; SOMBRE = [50, 51, 55, 56, 58, 62, 63]
Tf = motT("fige", "claque", .7); Tr = motT("repart", "repart", .2); KC = (14 - (196 - 104) ** .5) / 4
Tf2 = S["lendemain"][0] + 1.4; tMain = motT("lève", "main", .1) + .3; tSuite = motT("suite", "suite", .3)
NB = [Tf] + [motT(m, s, d) for m, s, d in [("Neuf", "c9", .05), ("Huit", "c9", .3), ("Sept", "c7", .05), ("Six", "c7", .25), ("Cinq", "c5", .05), ("Quatre", "c5", .35), ("Trois", "c3", .05), ("Deux", "c3", .25), ("Un", "c1", .1)]]
def bulle(a, b, g):
    """passage figé : nappe aiguë et étouffée"""
    M(a, nappe([note(69), note(76), note(81)], b - a, 1600, .3, .3), g); M(a, drone(55, b - a), g * .6)
# 1. intro mystérieuse, pizzicati
a, b = 0, S["danger"][0]
melodie(a, b, MINE, .5, .22, 2, 12, .7); M(a, nappe([note(45), note(52), note(57)], b - a + .5, 1200, 1, .8), .18)
t = a
while t < b: M(t, basse(note(33), B * .9), .22); t += 2 * B
bulle(1.2, 4.2, .12)
# 2. danger : pulsation rapide
a = S["danger"][0]
tambours(a, Tf, "XsxsXsxs", .55, 70); M(a, montee(Tf - a), .35)
t = a
while t < Tf:
    for k in range(8): M(t + k * B / 4, basse(note(38), B / 4 * .9), .28)
    t += 2 * B
# 3. temps figé : horloge au rythme du compte à rebours
bulle(Tf, Tr, .2)
for k, tt in enumerate(NB): M(tt, horloge(110 + k * 6), .55); M(tt, taiko(46, .9), .35 + k * .03)
M(NB[-1], montee(Tr - NB[-1]), .5)
# 4. le temps repart : impact puis douceur
M(Tr, impact(2.5, 44), .9)
a, b = S["sauves"][0], S["lendemain"][0]
melodie(a, b, MAJ, .5, .26, 7, 12, .8); accords(a, b, [48, 53, 55, 48], B, .14)
# 5. le lendemain soir : léger puis inquiétant
a = S["lendemain"][0]; melodie(a, S["bouge"][0], MAJ, .5, .2, 9, 12, .7)
bulle(Tf2, DUREE, .14)
a, b = S["bouge"][0], S["main"][0]
M(a, drone(36.7, DUREE - a, 1.2), .35); melodie(S["homme"][0], b, SOMBRE, 1, .18, 11, 0, .5)
t = S["homme"][0]
while t < b: M(t, taiko(40, 1.3), .55); t += 2 * B
M(tMain - .6, montee(.6), .4); M(tMain, impact(3, 36), .9); M(tMain, gel_son(1.5), .5)
M(tSuite - .2, impact(2.5, 40), .6)
for k, n_ in enumerate([57, 60, 64, 69]): M(tSuite + .5 + k * .12, koto(note(n_), 2.5), .3)
# bruitages
transitions(.1)
X(0, pluie_son(Tf), .35); X(Tr, pluie_son(S["lendemain"][0] - Tr), .35)
X(1.2, gel_son(), .4); X(Tf, gel_son(1.4), .6); X(Tf2, gel_son(), .4)
X(1.15, tic(3000), .5); X(Tf - .05, tic(3000), .6); X(Tf2 - .05, tic(3000), .5)
X(motT("verre", "petits", .4) - .7, souffle(.3, 2000, 3000), .15)
X(motT("foot", "petits", .8) + .2, coup_poing(), .35); X(motT("foot", "petits", .8) + .5, foule_son(1.5), .25)
X(S["danger"][0] + .4, klaxon(1.4, 220), .35); X(S["danger"][0] + 1.0, freins(2), .2); X(Tf - .8, klaxon(.8, 220), .35)
X(S["claque"][0], souffle(1.2, 200, 900), .3)
t = S["c9"][0] + .2
while t < S["c7"][0]: X(t, pas()[:int(SR * .15)], .3); t += .25
X(S["c7"][0] + .3, souffle(2.5, 100, 400), .25); X(S["c5"][0] + .5, craque()[:int(SR * .8)], .25)
X(S["c3"][0] + .3, pas()[:int(SR * .3)], .3); X(S["c3"][1] - 1.2, freins(.6), .15)
X(Tr, klaxon(1.0, 220), .35); X(Tr, freins(1.4), .35); X(Tr + KC, explosion_son(), .55); X(Tr + KC, pluie_son(2.5) * 3, .3)
X(S["sauves"][0] + .2, foule_son(2.5, True), .25)
t = S["homme"][0]
while t < S["sourit"][0]: X(t, pas()[:int(SR * .35)], .4); t += .62
X(tMain, rayon_son(.8), .35)
finalise(sys.argv[1], sys.argv[2])
