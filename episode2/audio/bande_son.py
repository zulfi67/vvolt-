"""Bande son de l'épisode 2 (Valombre), synthétisée. Usage : python3 bande_son.py sortie.wav"""
import os, sys
os.environ["DUR"] = "84.5"
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "audio_commun"))
from briques import *

def E(d, a, r): return env(int(SR*d), a, r)

# Matin : nappe claire mais inquiète, oiseaux lointains
ajoute(lumiere(12, [146.8, 220, 293.7]) * E(12, 2, 3), 0, -26)
ajoute(oiseaux(11, 9), 0.5, -34, .4)
ajoute(vent(12, 300, 1400) * E(12, 1.5, 2), 0, -34, -.3)
ajoute(souffle_cam(1.0), 0.2, -28)
# Cuisine : tasse posée, horloge discrète
ajoute(pop(1400), 8.2, -26, .2); ajoute(coup_bois(.15), 9.0, -30, .1)
for k in range(int((19.7-7.6)/.5)):
    ajoute(tic(), 7.7 + k*.5, -38, -.6)
# Le grand-père parle : nappe qui s'assombrit
ajoute(nappe(13, [73.4, 110, 174.6]) * E(13, 2, 2), 11.0, -24)
ajoute(montee(1.4, 40, 90), 21.6, -28)
# Le carnet : bougie, plume
ajoute(nappe(13, [69.3, 103.8, 164.8]) * E(13, 1.5, 1.5), 23.2, -25)
for a, d in [(23.4, 2.2), (26.4, 1.6), (27.9, 1.1), (29.6, 1.6), (32.4, 1.5), (33.8, 1.0)]:
    ajoute(plume(d), a, -30, .2)
ajoute(coeur(0), 34.0, -22); ajoute(coeur(0), 34.6, -21)
# Souvenir : flash de la créature
ajoute(montee(1.1, 50, 160), 35.5, -22)
ajoute(frappe(), 36.6, -11)
ajoute(chuchote(1.0, 3.5, voix=True), 36.6, -20)
# Village de jour : vent et craie
ajoute(vent(11, 250, 1300) * E(11, 1, 1.5), 39.0, -28, .2)
ajoute(nappe(11, [58.3, 87.3, 138.6]) * E(11, 1, 1), 39.0, -27)
for a in (43.2, 43.8, 44.4, 45.0):
    ajoute(craie(.42), a, -24, R.uniform(-.5, .5))
ajoute(cloche(196, 4), 41.0, -32, -.4)
# Retour : la porte de Noah, le nom s'écrit tout seul
ajoute(grondement(8) * E(8, 1.5, 1), 46.6, -22)
ajoute(craie(2.0), 50.0, -18, .1)
ajoute(montee(1.6, 40, 110), 51.6, -22)
ajoute(frappe(), 53.0, -17)
# 21:00
ajoute(gong_sourd(), 53.6, -15)
for k in range(4): ajoute(tic(), 53.8 + k*.5, -30, -.5)
# Les trois coups
for a in (55.6, 56.3, 57.0): ajoute(coup_bois(1.0), a, -6, -.1)
# La voix derrière la porte
ajoute(nappe(7, [55, 58.3, 82.4]) * E(7, .5, 1), 57.4, -24)
ajoute(chuchote(4.2, 2.3, voix=True), 57.8, -16, -.15)
# Chambre vide, chuchotement à l'étage
ajoute(souffle_cam(.8), 62.3, -22, .3)
ajoute(bourdonnement(3) * E(3, .1, .5), 62.4, -36, .4)
ajoute(chuchote(4.0, 2.6, voix=True), 65.6, -18, .35)
ajoute(grince(1.4), 66.2, -26, .3)
# Escalier : cœur qui accélère
for k in range(14): ajoute(coeur(0), 65.5 + k*.62 - k*k*.008, -18 + k*.3)
ajoute(grondement(8) * E(8, 1, .2), 70, -20)
ajoute(montee(2.4, 35, 120), 75.2, -18)
ajoute(frappe(), 77.6, -8)
# Fin
ajoute(nappe(6.5, [36.7, 55, 73.4]) * E(6.5, .2, 3), 78.0, -20)
ajoute(cloche(110, 5), 78.6, -26)
finalise(sys.argv[1] if len(sys.argv) > 1 else "bande_son.wav", noir=(77.95, 78.4))
