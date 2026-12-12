"""Bande son de « Le pouvoir le plus nul ». Usage : python3 son.py voix.wav sortie.wav"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "outils"))
from sonlib import *
DUREE = init(os.path.dirname(os.path.abspath(__file__)))
B = 60 / 118
MAJ = [60, 62, 64, 67, 69, 72, 74, 76]; MINE = [57, 60, 62, 64, 67, 69, 72]; BIZ = [60, 61, 64, 66, 67, 70, 72]
tSiffle = motT("siffle", "siffle", .7); tExpl = motT("explose", "explose", .25); tVol = motT("Voler", "pouvoirs", .1); tInv = motT("invisible", "pouvoirs", .4); tCam = motT("camions", "pouvoirs", .75)
# 1. ville joyeuse et sautillante
a, b = 0, S["ecole"][0]
tambours(a, b, "XsxsXsxs", .45, 70); accords(a, b, [48, 53, 55, 48], B, .14)
melodie(a + 2 * B, b, MAJ, .5, .28, 4, 12)
# 2. école, moquerie : triste et un peu ridicule
a, b = S["ecole"][0], S["hypno"][0]
melodie(a, b, MINE, 1, .24, 8, 0, .7); M(a, nappe([note(45), note(48), note(52)], b - a + .5, 900, .8, 1), .2)
# 3. Hypno : étrange, menaçant
a, b = S["hypno"][0], S["siffle"][0]
M(a, drone(41.2, b - a + 1), .3); M(a, hypno_son(b - a), .12)
t = S["rayon"][0]
while t < b: M(t, taiko(50, 1.0), .7); M(t + 1.5 * B, taiko(50, 1.0), .45); t += 4 * B
melodie(S["rayon"][0], b, BIZ, 1, .18, 13, 0, .7)
t = S["zombies"][0]
while t < S["seul"][0]:
    for k in range(8): M(t + k * B / 2, basse(note(41 if k % 4 < 3 else 42), B / 2 * .9), .28)
    t += 4 * B
# 4. le sifflet : silence tendu puis montée
a = S["siffle"][0]; M(a, nappe([note(41), note(48)], S["dixmille"][0] - a, 600, .5, .3), .3); M(tSiffle, montee(S["dixmille"][0] - tSiffle), .45)
# 5. dix mille pigeons : épique
a, b = S["dixmille"][0], S["cadeaux"][0]
M(a, impact(2.5, 44), .9); tambours(a, b, "XsXsxsXX", .75, 64); accords(a, b, [41, 37, 39, 41], B, .2, 2600, .32)
melodie(a, b, MINE, .25, .2, 17, 12, .9); M(tExpl, impact(3, 40), 1.0)
# 6. cadeaux (comique) puis triomphe
a = S["cadeaux"][0]; melodie(a, S["premier"][0], BIZ, .5, .22, 19, 12, .6)
a = S["premier"][0]
tambours(a, DUREE - 2.5, "XsxsXsXs", .6); accords(a, DUREE - 2, [48, 53, 55, 53], B, .2, 2400, .3); melodie(a, DUREE - 2.5, MAJ, .5, .32, 23, 12, .9)
M(S["fin"][0] + 3.2, impact(2.5, 50), .5); M(S["fin"][0] + 3.2, scintille(3.5), .18)
for k, n_ in enumerate([60, 64, 67, 72]): M(DUREE - 2.6 + k * .08, koto(note(n_), 2.5), .35)
# bruitages
transitions()
X(tVol - .1, envol(1.0), .35); X(tInv, scintille(1), .2); X(tCam, pas_robot(), .35); X(tCam - .2, souffle(.5, 200, 800), .2)
for k in range(8): X(S["leo"][0] + .3 + k * .62, roucoule(), .2, pan=R.uniform(-.6, .6))
for k in range(4): X(S["ragots"][0] + .2 + k * .6, roucoule(), .25, pan=.3)
X(S["moque"][0], foule_son(2.2, True), .3)
X(S["hypno"][0], souffle(2.5, 100, 800), .3); X(S["hypno"][0] + 2, rire_monstre(1.2), .3)
X(motT("rayon", "rayon", .2), rayon_son(2.5), .4)
for k in range(5): X(motT("rayon", "rayon", .2) + k * .35, souffle(.6, 400, 2500), .12)
X(S["zombies"][0], rayon_son(3), .2)
t = S["zombies"][0]
while t < S["seul"][0]: X(t, pas()[:int(SR * .25)], .2); t += .66
X(S["seul"][0], lp(R.standard_normal(int(SR * 2.5)), 600) * env(int(SR * 2.5), .5, 1), .25)
X(S["rire"][0] + .3, rire_monstre(3), .45)
X(tSiffle, sifflet(1.1), .6)
X(S["gris"][0] + .3, ailes(1.5, 1.5), .4); X(S["dixmille"][0], ailes(3, 6), .9); X(S["attaque"][0], ailes(3.2, 5), .8)
for k in range(14): X(S["attaque"][0] + .2 + k * .2, tic(2600), .3, pan=R.uniform(-.7, .7))
for k in range(10): X(S["attaque"][0] + .4 + k * .27, roucoule(), .15, pan=R.uniform(-.7, .7))
X(tExpl, explosion_son(), .9); X(tExpl, eclair_son()[:int(SR * .6)], .3)
X(S["cadeaux"][0], ailes(3, 1.5), .35)
for k in range(9): X(S["cadeaux"][0] + .4 + k * .3, coup_poing()[:int(SR * .12)] * .4, .2, pan=R.uniform(-.5, .5))
X(S["premier"][0], applaudissements(S["fin"][0] - S["premier"][0] + 1.5, 1.3), .5)
for k in range(3): X(S["fin"][0] + .3 + k * .5, roucoule(), .3, pan=.4)
X(S["fin"][0] + .3, ailes(1.2, 1), .3)
finalise(sys.argv[1], sys.argv[2])
