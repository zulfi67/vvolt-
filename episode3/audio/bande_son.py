"""Bande son de l'épisode 3 (Valombre, finale), synthétisée. Usage : python3 bande_son.py sortie.wav"""
import os, sys
os.environ["DUR"] = "88.5"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "audio_commun"))
from briques import *

def E(d, a, r): return env(int(SR*d), a, r)

# Figé : les coups continuent toute la nuit
ajoute(nappe(8, [55, 82.4, 116.5]) * E(8, .5, 2), 0, -22)
for a in (0.6, 1.9, 3.2): ajoute(coup_bois(.7), a, -12, -.1)
ajoute(coeur(0), 1.2, -22); ajoute(coeur(0), 2.0, -22)
# Aube : les coups s'arrêtent, la lumière revient
ajoute(lumiere(10, [146.8, 220, 277.2]) * E(10, 3, 2), 3.7, -27)
ajoute(oiseaux(7, 6), 7.3, -34, .4)
ajoute(souffle_cam(1.0), 7.4, -26, -.3)
# Le grand-père descend
for k in range(6): ajoute(grince(.5, 260 - k*8, 200 - k*6), 11.1 + k*.55, -30, .2)
# Récit
ajoute(nappe(15, [73.4, 110, 174.6]) * E(15, 2, 2), 14.6, -24)
ajoute(montee(1.0, 50, 120), 17.7, -30)
ajoute(lumiere(4, [220, 261.6, 329.6], .2) * E(4, .5, 1.2), 18.6, -32)  # photo de Lise
ajoute(nappe(8, [58.3, 87.3, 138.6]) * E(8, 1, 1), 22.1, -25)
# Registre : plume, papier
ajoute(souffle_cam(.7), 29.4, -26)
for a, d in [(29.7, 1.0), (30.6, .8), (31.3, .6), (31.8, .5), (32.2, .5), (32.95, .3)]:
    ajoute(plume(d), a, -30, .2)
# 1726 : tempête de neige, sept nuits de coups
ajoute(vent(8, 200, 2200) * E(8, 1, 1), 33.1, -20, -.2)
ajoute(nappe(8, [51.9, 77.8, 110]) * E(8, 1, 1), 33.1, -24)
for k in range(7): ajoute(coup_bois(.55), 33.6 + k*.9, -16, R.uniform(-.6, .6))
# Le nom
ajoute(plume(1.1), 40.5, -26, .1)
ajoute(cloche(146.8, 4), 41.6, -24)
ajoute(montee(2.4, 40, 140), 41.8, -20)
# LA SEPTIÈME NUIT
ajoute(frappe(), 44.2, -10)
ajoute(grondement(6) * E(6, .1, 1), 44.2, -20)
# Noah sort : pas sur les pavés
ajoute(grince(1.4, 300, 170), 47.0, -24)
for k in range(7): ajoute(pas_gravier(), 47.8 + k*.34, -26, .3 - k*.08)
ajoute(vent(12, 200, 1200) * E(12, 1, 1), 46.8, -26, .3)
# Face-à-face : la voix
ajoute(nappe(12, [55, 58.3, 82.4]) * E(12, 1, .5), 50.2, -22)
for k in range(5): ajoute(pas_lourd(), 50.4 + k*.8, -18, -.2)
ajoute(chuchote(2.6, 2.3, voix=True), 50.4, -15, -.1)
ajoute(chuchote(2.6, 2.3, voix=True), 53.2, -15, .1)
for k in range(10): ajoute(coeur(0), 56.0 + k*.56, -17 + k*.3)
ajoute(montee(2.6, 35, 130), 58.7, -18)
# ÉLIAS.
ajoute(frappe(), 61.4, -7)
ajoute(cloche(98, 5), 61.4, -16)
# Fissure : givre, craquements
ajoute(cristal(3.5), 64.0, -22, .1)
for a in (64.4, 65.3, 66.1, 66.9): ajoute(craquement(), a, -16, R.uniform(-.4, .4))
ajoute(lumiere(10, [110, 164.8, 220], .2) * E(10, 2, 2), 64.0, -27)
# Élias parle
ajoute(chuchote(2.8, 2.0), 67.7, -22, 0)
# « Moi, je t'ouvre. » : la porte s'ouvre
ajoute(grince(2.2, 340, 160), 70.9, -18, -.1)
ajoute(lumiere(7, [146.8, 220, 293.7, 370], .6) * E(7, 1.5, 2), 71.2, -21)
ajoute(chut(1.5), 72.5, -26)
# Matin : volets qui s'ouvrent, oiseaux
for k in range(10): ajoute(clac_volet(), 73.9 + k*.3 + R.random()*.08, -26 - R.random()*5, R.uniform(-.8, .8))
ajoute(oiseaux(13, 14), 74.0, -30, .2)
ajoute(lumiere(15, [130.8, 196, 261.6, 329.6], .5) * E(15, 2, 4), 73.7, -22)
# Carnet final : plume
ajoute(plume(1.2), 77.4, -26, .2); ajoute(plume(1.6), 78.6, -26, .2)
# FIN
ajoute(cloche(261.6, 5), 84.4, -20)
ajoute(cloche(392, 4), 85.0, -26, .3)
finalise(sys.argv[1] if len(sys.argv) > 1 else "bande_son.wav")
