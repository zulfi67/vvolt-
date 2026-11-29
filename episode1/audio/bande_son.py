"""Bande son de l'épisode 1 (Valombre), entièrement synthétisée : aucun fichier externe.
Usage : python3 bande_son.py sortie.wav
"""
import sys, wave
import numpy as np
from scipy.signal import butter, sosfilt

SR = 48000
DUR = 84.5
N = int(SR * DUR)
R = np.random.default_rng(3)
L = np.zeros(N); Rr = np.zeros(N)

def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, min(hi, SR/2-200)], btype="band", fs=SR, output="sos"), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, btype="low", fs=SR, output="sos"), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, btype="high", fs=SR, output="sos"), x)
def db(g): return 10 ** (g / 20)
def T(n): return np.arange(n) / SR

def ajoute(x, t, g=-18, pan=0.0, norm=True):
    if norm: x = x / (np.abs(x).max() + 1e-9)
    x = x * db(g); i = int(t * SR); m = min(len(x), N - i)
    if m <= 0: return
    gl, gr = np.cos((pan + 1) * np.pi / 4) * 1.41, np.sin((pan + 1) * np.pi / 4) * 1.41
    L[i:i+m] += x[:m] * gl; Rr[i:i+m] += x[:m] * gr

def env(n, a=.01, r=.3):
    e = np.ones(n); na = max(1, int(a*SR)); nr = max(1, int(r*SR))
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e

# ---------- briques sonores ----------
def vent(d, lo=150, hi=900):
    n = int(SR*d); x = bp(R.standard_normal(n), lo, hi, 2)
    mod = lp(R.standard_normal(n), 0.4); mod = (mod - mod.min()) / (np.ptp(mod) + 1e-9)
    return x * (0.3 + 0.7 * mod)

def nappe(d, freqs, trem=0.15):
    n = int(SR*d); t = T(n); x = np.zeros(n)
    for f in freqs:
        for det in (-0.6, 0, 0.7):
            x += np.sin(2*np.pi*(f+det)*t + R.random()*6) * (1/(1+f/200))
    x *= 1 + trem*np.sin(2*np.pi*0.13*t)
    return lp(x, 900)

def coup_bois(force=1.0):
    n = int(SR*.45); t = T(n)
    corps = np.sin(2*np.pi*95*t) * np.exp(-t/.07) + .6*np.sin(2*np.pi*170*t) * np.exp(-t/.05)
    choc = bp(R.standard_normal(n), 300, 2500, 2) * np.exp(-t/.012) * 1.6
    porte = bp(R.standard_normal(n), 120, 600, 2) * np.exp(-t/.15) * .6
    return (corps + choc + porte) * force

def clac_volet():
    n = int(SR*.25); t = T(n)
    return bp(R.standard_normal(n), 600, 4000, 2) * np.exp(-t/.02) + .5*np.sin(2*np.pi*220*t)*np.exp(-t/.04)

def pas_lourd():
    n = int(SR*.7); t = T(n)
    x = np.sin(2*np.pi*45*t + 3*np.exp(-t/.05)) * np.exp(-t/.18) + .4*bp(R.standard_normal(n), 80, 400)*np.exp(-t/.08)
    craque = bp(R.standard_normal(n), 1500, 5000) * np.exp(-((t-.06)/.01)**2) * .3
    return x + craque

def pas_gravier():
    n = int(SR*.18); t = T(n)
    return bp(R.standard_normal(n), 900, 6000, 2) * np.exp(-t/.04) * (1 + .5*np.sin(2*np.pi*90*t))

def tic():
    n = int(SR*.06); t = T(n)
    return bp(R.standard_normal(n), 2000, 7000, 2) * np.exp(-t/.006) + .4*np.sin(2*np.pi*1800*t)*np.exp(-t/.01)

def gong_sourd():
    n = int(SR*3.5); t = T(n); x = np.zeros(n)
    for f, a, d in [(110, 1, 1.4), (220.7, .5, 1.0), (331, .3, .7), (163, .25, .9)]:
        x += a*np.sin(2*np.pi*f*t)*np.exp(-t/d)
    return lp(x, 1200) * env(n, .005, .5)

def coeur(bpm_t):
    n = int(SR*.5); t = T(n)
    a = np.sin(2*np.pi*50*t)*np.exp(-t/.06); b = np.zeros(n); i = int(.16*SR)
    b[i:] = np.sin(2*np.pi*42*t[:n-i])*np.exp(-t[:n-i]/.07)*.7
    return lp(a + b, 200)

def chuchote(d, debit=4.0, voix=False):
    """Texture de chuchotement : bruit filtré par des formants qui changent à chaque syllabe (inintelligible)."""
    n = int(SR*d); t = T(n); x = np.zeros(n)
    base = hp(R.standard_normal(n), 300)
    syl = int(d * debit)
    form = [(700, 1200), (400, 2000), (300, 2400), (600, 1000), (500, 1700)]
    for k in range(syl):
        a = int(k/syl*n); b = int((k+1)/syl*n); f1, f2 = form[R.integers(len(form))]
        seg = bp(base[a:b], f1*.8, f1*1.25) + .7*bp(base[a:b], f2*.85, f2*1.2) + .25*bp(base[a:b], 3500, 7000)
        e = np.sin(np.linspace(0, np.pi, b-a)) ** 1.5
        x[a:b] += seg * e
    if voix:  # voix « maternelle » déformée : une hauteur instable sous le souffle
        f0 = 210 + 25*np.sin(2*np.pi*.7*t) + 10*lp(R.standard_normal(n), 3)*30
        ph = np.cumsum(f0)/SR; v = np.sign(np.sin(2*np.pi*ph)) * .25
        v = bp(v, 300, 2600) * (np.abs(lp(x, 30)) > 0)
        x += bp(v, 500, 1400) * np.abs(lp(x, 20)) * 6
    return x

def montee(d, f0=60, f1=240):
    n = int(SR*d); t = T(n); f = f0*(f1/f0)**(t/d)
    ph = np.cumsum(f)/SR; x = np.zeros(n)
    for k, a in [(1, 1), (1.06, .7), (1.5, .4), (2.12, .3)]:
        x += a*np.sin(2*np.pi*ph*k)
    x += .5*bp(R.standard_normal(n), 400, 3000)
    return x * (t/d)**2.5

def frappe():  # coup de tension (orchestre synthétique dissonant)
    n = int(SR*3); t = T(n); x = np.zeros(n)
    for f in [55, 58.3, 82.4, 116.5, 174.6, 233, 311]:
        x += np.sin(2*np.pi*f*t + 2*np.exp(-t/.05)) * np.exp(-t/1.1)
    x += bp(R.standard_normal(n), 200, 5000) * np.exp(-t/.25) * 1.5
    x += np.sin(2*np.pi*36*t) * np.exp(-t/.6) * 2
    return x

def craquement():
    n = int(SR*.8); x = np.zeros(n)
    for k in range(9):
        i = int((k/9*.6 + R.random()*.05) * SR); m = int(.02*SR)
        x[i:i+m] += bp(R.standard_normal(m), 800, 5000) * np.exp(-np.arange(m)/SR/.004) * (0.4+R.random())
    return x + .3*lp(R.standard_normal(n), 200)*env(n, .1, .3)

def vibreur(d):
    n = int(SR*d); t = T(n)
    x = np.sign(np.sin(2*np.pi*170*t)) * (0.6+.4*np.sin(2*np.pi*12*t))
    return lp(x, 900) * env(n, .01, .03) + .3*bp(R.standard_normal(n), 2000, 5000)*env(n, .01, .03)

def pop(f=900):
    n = int(SR*.15); t = T(n); fi = f*(1+.5*np.exp(-t/.012))
    return np.sin(2*np.pi*np.cumsum(fi)/SR) * np.exp(-t/.03)

def souffle_cam(d=.5):
    n = int(SR*d); t = np.linspace(0, 1, n)
    return bp(R.standard_normal(n), 300, 2500) * np.sin(np.pi*t)**2

def chut(d=1.0):
    n = int(SR*d); return bp(R.standard_normal(n), 2500, 8000, 3) * env(n, .05, .4)

def rideau():
    n = int(SR*.9); t = np.linspace(0, 1, n)
    return bp(R.standard_normal(n), 800, 6000) * np.sin(np.pi*t)**1.5 * (1+.4*np.sin(2*np.pi*14*t))

def bourdonnement(d):
    n = int(SR*d); t = T(n); x = np.sin(2*np.pi*100*t) + .5*np.sin(2*np.pi*200*t) + .3*np.sin(2*np.pi*300*t)
    return x * (0.6 + .4*np.sign(np.sin(2*np.pi*7*t + 3*np.sin(2*np.pi*1.3*t))))

def grondement(d):
    n = int(SR*d); t = T(n)
    x = lp(R.standard_normal(n), 120, 4) * 3 + np.sin(2*np.pi*38*t + np.sin(2*np.pi*.5*t))
    am = .5 + .5*np.sin(2*np.pi*.35*t)
    return x * am

# ---------- partition ----------
# Nappe musicale (ré mineur sombre) qui évolue
ajoute(nappe(12, [73.4, 110, 174.6]) * env(int(SR*12), 2, 3), 0, -22)
ajoute(vent(14, 200, 1200) * env(int(SR*14), 1.5, 2), 0, -24, .2)
ajoute(nappe(10, [69.3, 103.8, 164.8]) * env(int(SR*10), 2, 2), 10, -23)
ajoute(grondement(12) * env(int(SR*12), 2, 2), 11, -22)
ajoute(nappe(14, [58.3, 87.3, 138.6, 233]) * env(int(SR*14), 3, 1), 18, -23)
ajoute(nappe(8, [73.4, 87.3, 130.8]) * env(int(SR*8), .5, 1.5), 23.3, -26)
ajoute(vent(7, 300, 1500) * env(int(SR*7), 1, 1), 23.3, -30, -.3)
ajoute(nappe(16, [55, 82.4, 116.5]) * env(int(SR*16), 1, 1), 30.2, -26)
ajoute(grondement(10) * env(int(SR*10), 1, 2), 35.4, -21)
ajoute(nappe(12, [51.9, 77.8, 110, 155.6]) * env(int(SR*12), 1, 1), 46, -24)
ajoute(grondement(10) * env(int(SR*10), 1, 1), 54, -19)
ajoute(nappe(9, [58.3, 87.3, 123.5]) * env(int(SR*9), 1, 1), 58.3, -25)
ajoute(nappe(6, [55, 58.3, 82.4]) * env(int(SR*6), .5, 1), 66.4, -24)
ajoute(grondement(6) * env(int(SR*6), 1, .1), 72.4, -18)
ajoute(nappe(6.5, [36.7, 55, 73.4]) * env(int(SR*6.5), .2, 3), 78.0, -20)

# Plan 1-2 : vent, souffle de caméra, volets qui claquent
ajoute(souffle_cam(1.2), 0.1, -26, -.4)
for k in range(14):
    ajoute(clac_volet(), 5.45 + k*.42 + R.random()*.1, -21 - R.random()*6, R.uniform(-.8, .8))
ajoute(souffle_cam(.8), 11.8, -26, .5)
# Plan 3 : pas lourds de la créature qui traverse
for k in range(10):
    ajoute(pas_lourd(), 12.75 + k*.715, -15 + min(k, 5)*.8, -.7 + k*.14)
ajoute(chuchote(3.0, 2.5), 15.6, -30, -.2)
# Plan 4 : les yeux s'allument
ajoute(montee(1.4, 50, 160), 19.0, -20)
ajoute(frappe(), 20.3, -12)
# Plan 5 : arrivée de Noah sur les pavés
for k in range(8):
    ajoute(pas_gravier(), 23.5 + k*.3, -26, .5 - k*.06)
ajoute(coup_bois(.4), 25.9, -28)
# Horloge : tic-tac + coup sourd de 21h
for k in range(int((35.4-30.2)/.5)):
    ajoute(tic(), 30.25 + k*.5, -30 if k % 2 else -28, -.5)
ajoute(gong_sourd(), 30.4, -16)
# Les trois coups
for a in (32.5, 33.3, 34.1):
    ajoute(coup_bois(1.0), a, -6, -.1)
ajoute(montee(1.0, 40, 90), 34.6, -24)
# La voix derrière la porte
ajoute(chuchote(4.0, 2.2, voix=True), 35.6, -18, -.15)
ajoute(np.concatenate([bp(R.standard_normal(int(SR*.8)), 1500, 6000) * (0.5+.5*np.sign(np.sin(np.arange(int(SR*.8))/SR*2*np.pi*22)))]), 37.5, -24)  # poignée
# Battements de cœur
for k in range(16):
    ajoute(coeur(0), 40.2 + k*.62, -16 + k*.2)
ajoute(chut(1.1), 46.4, -20, .3)
ajoute(rideau(), 50.55, -18, .3)
# La silhouette
ajoute(montee(2.0, 35, 110), 52.3, -20)
ajoute(frappe(), 54.2, -13)
ajoute(craquement(), 56.4, -16, .1)
# Téléphone
ajoute(vibreur(1.0), 58.4, -14); ajoute(vibreur(.4), 60.5, -14); ajoute(pop(950), 60.6, -20)
ajoute(vibreur(.4), 63.3, -14); ajoute(pop(800), 63.4, -20); ajoute(frappe(), 63.45, -16)
# Il se retourne / fauteuil vide
ajoute(souffle_cam(.6), 66.5, -18, -.3)
ajoute(bourdonnement(3.1) * env(int(SR*3.1), .05, .3), 69.5, -30, .4)
ajoute(np.concatenate([bp(R.standard_normal(int(SR*.12)), 2000, 8000)]), 71.0, -18, .4)  # ampoule
# Derrière lui
ajoute(montee(1.0, 50, 120), 72.6, -24)
ajoute(chuchote(4.2, 2.6, voix=True), 73.4, -14, .25)
ajoute(frappe(), 77.6, -9)
ajoute(montee(3.0, 30, 60) * 0 + grondement(3.0), 80.0, -26)
ajoute(pop(300), 81.6, -30)

# silence net au noir (77.9 -> 78.4) sauf la traîne grave
cut = int(77.95*SR); fade = int(.04*SR)
for ch in (L, Rr):
    seg = ch[cut:cut+fade].copy(); ch[cut:cut+fade] = seg * np.linspace(1, .15, fade); ch[cut+fade:int(78.4*SR)] *= .15

# petite pièce + limiteur doux
st = np.stack([L, Rr], 1)
pk = np.abs(st).max(); st = st / pk * .95
st = np.tanh(st * 1.4) / np.tanh(1.4)
st[-int(SR*1.5):] *= np.linspace(1, 0, int(SR*1.5))[:, None]
out = sys.argv[1] if len(sys.argv) > 1 else "bande_son.wav"
with wave.open(out, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype(np.int16).tobytes())
print(out, "ok", DUR, "s")
