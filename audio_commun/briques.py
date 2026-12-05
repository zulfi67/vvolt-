"""Bande son de l'épisode 1 (Valombre), entièrement synthétisée : aucun fichier externe.
Usage : python3 bande_son.py sortie.wav
"""
import sys, wave, os
import numpy as np
from scipy.signal import butter, sosfilt

SR = 48000
DUR = float(os.environ.get("DUR", "84.5"))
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

# ---------- briques ajoutées pour les épisodes 2 et 3 ----------
def oiseaux(d, n_ch=10):
    n = int(SR*d); x = np.zeros(n)
    for k in range(n_ch):
        t0 = R.random()*(d-.6); m = int(SR*(.08+R.random()*.12)); t = T(m)
        f = 2800 + R.random()*1800; fm = f*(1 + .25*np.sin(2*np.pi*(18+R.random()*10)*t))
        c = np.sin(2*np.pi*np.cumsum(fm)/SR) * np.sin(np.pi*t/t[-1])**2
        for r in range(R.integers(1, 4)):
            i = int((t0 + r*.14)*SR)
            if i+m < n: x[i:i+m] += c * (.5+.5*R.random())
    return x

def craie(d=.6):
    n = int(SR*d); t = T(n)
    g = bp(R.standard_normal(n), 2500, 9000, 2) * (0.5 + .5*np.sign(np.sin(2*np.pi*35*t + 4*np.sin(2*np.pi*3*t))))
    return g * env(n, .02, .08)

def plume(d=1.5):
    n = int(SR*d); t = T(n)
    g = bp(R.standard_normal(n), 3000, 9000, 2) * (0.4 + .6*np.abs(np.sin(2*np.pi*4.5*t + 2*np.sin(2*np.pi*1.1*t))))
    return g * env(n, .05, .2)

def grince(d=1.6, f0=320, f1=180):
    n = int(SR*d); t = T(n); f = f0*(f1/f0)**(t/d) * (1 + .04*np.sin(2*np.pi*9*t))
    ph = np.cumsum(f)/SR; x = sum(np.sin(2*np.pi*ph*k)/k for k in (1, 2, 3, 5))
    x *= 0.5 + .5*np.abs(np.sin(2*np.pi*13*t + 3*np.sin(2*np.pi*2*t)))
    return bp(x, 150, 3000) * env(n, .1, .4)

def lumiere(d, freqs, brillance=.4):
    n = int(SR*d); t = T(n); x = np.zeros(n)
    for f in freqs:
        for det in (-1.1, 0, 1.3):
            x += np.sin(2*np.pi*(f+det)*t + R.random()*6) * (1/(1+f/600))
            x += brillance*.3*np.sin(2*np.pi*2*(f+det)*t)
    return lp(x * (1 + .12*np.sin(2*np.pi*.2*t)), 3000)

def cloche(f=523.3, d=4):
    n = int(SR*d); t = T(n); x = np.zeros(n)
    for k, a, dd in [(1, 1, 1.8), (2.76, .5, 1.0), (5.4, .25, .5), (.5, .4, 2.5)]:
        x += a*np.sin(2*np.pi*f*k*t)*np.exp(-t/dd)
    return x * env(n, .002, .3)

def cristal(d):
    n = int(SR*d); x = np.zeros(n)
    for k in range(int(d*14)):
        i = int(R.random()*(n-SR*.3)); m = int(SR*.25); t = T(m); f = 2500 + R.random()*4000
        x[i:i+m] += np.sin(2*np.pi*f*t)*np.exp(-t/.04)*R.random()
    return x + .4*bp(R.standard_normal(n), 4000, 10000)*np.linspace(0, 1, n)

def finalise(out, noir=None):
    if noir:
        a, b = noir; cut = int(a*SR); fade = int(.04*SR)
        for ch in (L, Rr):
            seg = ch[cut:cut+fade].copy(); ch[cut:cut+fade] = seg*np.linspace(1, .15, fade); ch[cut+fade:int(b*SR)] *= .15
    st = np.stack([L, Rr], 1); pk = np.abs(st).max(); st = st/pk*.95
    st = np.tanh(st*1.4)/np.tanh(1.4)
    st[-int(SR*1.5):] *= np.linspace(1, 0, int(SR*1.5))[:, None]
    with wave.open(out, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype(np.int16).tobytes())
    print(out, "ok", DUR, "s")
