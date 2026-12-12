"""Bande son de « Le vrai héros ». Usage : python3 son.py voix.wav sortie.wav"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "outils"))
from sonlib import *
DUREE = init(os.path.dirname(os.path.abspath(__file__)))
B = 60 / 112
MAJ = [60, 62, 64, 67, 69, 72, 74, 76]; MINE = [57, 60, 62, 64, 67, 69, 72]; SOMBRE = [50, 51, 55, 56, 58, 62, 63]
tKO = motT("K.O.", "combat", .8); tFuite = motT("s'envole", "fuite", .55); tViolet = motT("violets", "arrivee", .85)
tCoup = motT("coup", "coup", .55); tApp = motT("applaudir", "silence", .7); tChute = S["tombe"][0] + 1.25; tImpact = S["chute"][0] + 2.15

# 1. héroïque et un peu kitsch
a, b = 0, S["secret"][0]
tambours(a, b, "XsxsXxXs", .55, 66); accords(a, b, [48, 53, 55, 48], B, .17)
melodie(a + 4 * B, b, MAJ, .5, .3, 3, 12)
M(tKO - .3, montee(.3), .3); M(tKO, impact(2, 55), .7)
# 2. le secret : pizzicati mineurs, discrets
a, b = S["secret"][0], S["chats"][0]
melodie(a, b, MINE, .5, .22, 9, 0, .65)
M(a, nappe([note(45), note(48), note(52)], b - a + .5, 800, 1, 1), .22)
t = a
while t < b: M(t, basse(note(33), B * .9), .25); M(t + 1.5 * B, basse(note(33), B * .45), .18); t += 2 * B
# 3. les chats : tendre
a, b = S["chats"][0], S["chute"][0]
melodie(a, b, MAJ, 1, .2, 12, 0, .8); M(a, nappe([note(48), note(52), note(55), note(59)], b - a + .5, 1500, 1, 1), .2); M(a, scintille(b - a), .05)
# 4. chute et robot : menace
a, b = S["chute"][0], S["arrivee"][0]
M(a, drone(36.7, b - a + 1), .35); M(a, montee(tImpact - a), .3)
t = S["robot"][0]
while t < b: M(t, taiko(46, 1.2), .9); M(t + 1.5 * B, taiko(46, 1.2), .6); t += 4 * B
tambours(S["fuite"][0], b, "XsxsXsxx", .45, 70)
t = S["robot"][0]
while t < b:
    for k in range(8): M(t + k * B / 2, basse(note(38 if k % 4 < 3 else 39), B / 2 * .9), .3)
    t += 4 * B
melodie(S["panique"][0], b, SOMBRE, 1, .18, 11, 12, .6)
M(tFuite, nappe([note(72), note(76)], .8, 2000, .02, .5), .15)  # petit effet comique
# 5. arrivée : tension suspendue
a = S["arrivee"][0]; b = S["vrai"][0]
M(a, nappe([note(38), note(45), note(50)], b - a + .3, 700, .3, .3), .32); M(a + .8, montee(b - a - .8), .4)
M(tViolet - .1, scintille(2), .2)
# 6. combat épique
a, b = S["vrai"][0], S["silence"][0]
M(a, impact(2.5, 42), .8); tambours(a, b, "XsXsxsXX", .75, 64); accords(a, b, [38, 34, 36, 38], B, .2, 2600, .32)
melodie(a, b, MINE, .25, .2, 17, 12, .9)
M(tCoup, impact(3, 40), 1.0)
# 7. silence puis triomphe
a = S["silence"][0]
M(tApp, nappe([note(48), note(55), note(64)], 4, 1200, 1.2, 2), .2)
a = S["foule2"][0]
tambours(a, DUREE - 2.5, "XsxsXsXs", .6); accords(a, DUREE - 2, [48, 53, 55, 53], B, .2, 2400, .3)
melodie(a, DUREE - 2.5, MAJ, .5, .32, 21, 12, .9)
tT = S["fin"][0] + 2.4; M(tT, impact(2.5, 50), .6); M(tT, scintille(3.5), .18)
for k, n_ in enumerate([60, 64, 67, 72]): M(DUREE - 2.6 + k * .08, koto(note(n_), 2.5), .35)

# bruitages
transitions()
X(S["ville"][0] + 1.0, eclair_son(), .3); X(S["ville"][0] + 1.5, foule_son(2.5), .25)
X(S["combat"][0] + .2, envol(tKO - S["combat"][0]), .3); X(tKO, coup_poing(), .9); X(tKO, eclair_son(), .4); X(tKO + .55, pas(), .5)
X(S["foule"][0], applaudissements(3, 1.2), .5); X(S["foule"][0], foule_son(3), .25)
for k in range(10): X(S["foule"][0] + .2 + k * .27, tic(4000), .15, pan=R.uniform(-.6, .6))
t = S["secret"][0] + .2
while t < S["ruelle"][0]: X(t, pas()[:int(SR * .2)], .12); t += .4
X(motT("enveloppe", "ruelle", .4), souffle(.3, 2000, 4000), .1)
for k in range(5): X(S["paye"][0] + 1.5 + k * .35, souffle(.12, 3000, 5000), .06)
for k, f in enumerate((700, 900, 620)): X(S["chats"][0] + 2.3 + k * .7, miaou(f), .22, pan=(k - 1) * .4)
X(S["chute"][0], souffle(2.2, 100, 1500), .5); X(tImpact, explosion_son(), .9)
X(S["robot"][0] + .3, craque(), .4); X(S["robot"][0] + 1.6, rugit(1.4, 70), .35); X(S["robot"][0] + 1.6, rayon_son(.6), .2)
X(tFuite, envol(1.4), .45)
t = S["panique"][0]
while t < S["enfant"][0]: X(t + .3, pas_robot(), .6); t += 1.2
X(S["panique"][0], foule_son(3.6), .35); X(S["panique"][0] + 1.1, craque(), .45); X(S["panique"][0] + .5, klaxon(), .1)
X(S["panique"][0], feu_son(7), .15)
X(S["enfant"][1] - 1.2, pas_robot(), .5)
X(S["arrivee"][0], souffle(.6, 2000, 200), .4); X(S["arrivee"][0] + .55, impact(1.4, 60), .6)
X(S["vrai"][0], rayon_son(S["vrai"][1] - S["vrai"][0]), .3); X(S["vrai"][0] + .6, rugit(1.6, 66), .45)
for k in range(4): X(S["vrai"][0] + .3 + k * .6, eclair_son()[:int(SR * .3)], .2, pan=R.uniform(-.4, .4))
X(S["coup"][0], envol(tCoup - S["coup"][0]), .4); X(tCoup, coup_poing(), 1.0); X(tCoup, explosion_son(), .6)
X(S["tombe"][0] + .2, craque(), .3); X(tChute, explosion_son(), 1.0)
X(tApp + .2, applaudissements(S["foule2"][0] - tApp, .06), .9)
X(S["foule2"][0], applaudissements(DUREE - S["foule2"][0], 1.5), .55); X(S["foule2"][0], foule_son(DUREE - S["foule2"][0]), .3)
finalise(sys.argv[1], sys.argv[2])
