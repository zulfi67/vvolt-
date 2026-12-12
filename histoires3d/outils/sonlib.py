"""Bibliothèque de sons synthétisés (numpy / scipy) pour les courts métrages 3D.
Une histoire l'utilise ainsi : from sonlib import *; init(dossier); ...; finalise(voix, sortie)."""
import json, os, re, sys, wave
import numpy as np
from scipy.signal import butter, sosfilt, resample_poly

SR = 48000
DUREE = 0; NARR = []; PLANS = []; PL = {}; S = {}; N = 0
MUS = None; SFX = None
def init(dossier):
    global DUREE, NARR, PLANS, PL, S, N, MUS, SFX
    src = open(os.path.join(dossier, "minutage.js"), encoding="utf-8").read()
    DUREE = float(re.search(r"DUREE=([\d.]+)", src).group(1))
    NARR = json.loads(re.search(r"NARR=(.*);", src).group(1))
    PLANS = json.loads(re.search(r"PLANS=(.*);", src).group(1))
    PL.update({p["scene"]: p for p in PLANS}); S.update({k: (p["a"], p["b"]) for k, p in PL.items()})
    N = int(SR * (DUREE + 1)); MUS = np.zeros((N, 2)); SFX = np.zeros((N, 2))
    return DUREE
def motT(debut, scene, defaut=.5):
    p = PL[scene]
    for n in NARR:
        for m in n["mots"]:
            if p["a"] - .01 <= m[1] < p["b"] and m[0].lower().lstrip("«\"").startswith(debut.lower()): return m[1]
    return p["a"] + defaut * (p["b"] - p["a"])
def M(t, x, g=1., pan=0.): pose(MUS, t, x, g, pan)
def X(t, x, g=1., pan=0.): pose(SFX, t, x, g, pan)
R = np.random.default_rng(5)
N = int(SR * (DUREE + 1))
MUS = np.zeros((N, 2)); SFX = np.zeros((N, 2))
def lp(x, f, o=2): return sosfilt(butter(o, f, btype="low", fs=SR, output="sos"), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, btype="high", fs=SR, output="sos"), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, min(b, SR / 2 - 100)], btype="band", fs=SR, output="sos"), x)
def env(n, a, r):
    e = np.ones(n); na = max(1, int(a * SR)); nr = max(1, int(r * SR))
    e[:na] = np.linspace(0, 1, na)[:len(e[:na])]; e[-nr:] *= np.linspace(1, 0, nr)[-len(e[-nr:]):]; return e
def pose(buf, t, x, g=1., pan=0.):
    i = int(t * SR); x = np.asarray(x)
    if x.ndim == 1: x = np.stack([x * np.cos((pan + 1) * np.pi / 4) * 1.41, x * np.sin((pan + 1) * np.pi / 4) * 1.41], 1)
    m = min(len(x), len(buf) - i)
    if m > 0 and i >= 0: buf[i:i + m] += x[:m] * g
def note(n): return 440 * 2 ** ((n - 69) / 12)

# --- instruments ---
def taiko(f=62, d=.9):
    n = int(SR * d); t = np.arange(n) / SR
    corps = np.sin(2 * np.pi * np.cumsum(f * (1 + .9 * np.exp(-t / .03))) / SR) * np.exp(-t / .28)
    peau = lp(R.standard_normal(n), 900) * np.exp(-t / .03) * .6
    return np.tanh((corps + peau) * 1.6)
def shime(): n = int(SR * .12); t = np.arange(n) / SR; return (np.sin(2 * np.pi * 420 * t) * .5 + bp(R.standard_normal(n), 1500, 5000)) * np.exp(-t / .025)
def koto(f, d=1.4, b=.996):
    n = int(SR * d); p = max(2, int(SR / f)); buf = R.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = b * .5 * (buf[i % p] + buf[(i + 1) % p])
    return hp(out, 80) * env(n, .002, .3)
def nappe(fs, d, coupe=1800, att=.6, rel=1.2):
    n = int(SR * d); t = np.arange(n) / SR; s = np.zeros(n)
    for f in fs:
        for k in (-.08, 0, .07): ph = R.uniform(0, 1); s += 2 * ((f * (1 + k / 100) * t + ph) % 1) - 1
    s = lp(s / (len(fs) * 3), coupe, 2) * env(n, att, rel)
    return np.stack([s, np.roll(s, 240)], 1)
def basse(f, d):
    n = int(SR * d); t = np.arange(n) / SR
    return lp(np.tanh(2 * ((f * t) % 1) - 1) * 1.0 + np.sin(2 * np.pi * f * t), 600) * env(n, .01, .15)
def montee(d): n = int(SR * d); t = np.linspace(0, 1, n); x = bp(R.standard_normal(n), 200, 6000) * t ** 2.5; return lp(x, 2000) + np.sin(2 * np.pi * np.cumsum(200 + 900 * t ** 2) / SR) * t ** 3 * .3
def impact(d=1.6, f=48):
    n = int(SR * d); t = np.arange(n) / SR
    return np.tanh(np.sin(2 * np.pi * np.cumsum(f * (1 + 1.5 * np.exp(-t / .05))) / SR) * np.exp(-t / .45) * 1.8) + lp(R.standard_normal(n), 2500) * np.exp(-t / .08) * .5
def souffle(d=.45, f0=300, f1=2400):
    n = int(SR * d); t = np.linspace(0, 1, n); x = R.standard_normal(n); out = np.zeros(n); seg = 2048
    for i in range(0, n, seg // 2):
        u = i / n; f = f0 * (f1 / f0) ** min(1, u / .6) if u < .6 else f1 * (f0 / f1) ** ((u - .6) / .4)
        y = bp(x[i:i + seg], max(80, f * .6), f * 1.6, 2) * np.hanning(len(x[i:i + seg])); out[i:i + seg] += y
    return out * np.sin(np.pi * t) ** 1.5
def eclair_son():
    n = int(SR * 1.8); t = np.arange(n) / SR
    crac = hp(R.standard_normal(n), 1500) * np.exp(-t / .05) * (1 + (R.random(n) > .97) * 3)
    gronde = lp(R.standard_normal(n), 220, 3) * np.exp(-t / .6) * 6
    return crac * .7 + gronde
def feu_son(d):
    n = int(SR * d); x = bp(R.standard_normal(n), 300, 3500); cr = (R.random(n) > .9985) * R.uniform(.5, 1.5, n)
    return (x * (.6 + .4 * np.sin(np.arange(n) / SR * 13)) + hp(cr, 2000) * 2) * env(n, .15, .4)
def rugit(d=2.2, f=58):
    n = int(SR * d); t = np.arange(n) / SR; fm = f * (1 + .15 * np.sin(2 * np.pi * 7 * t)) * (1 + .3 * np.sin(np.pi * t / d))
    s = np.tanh(3 * (2 * ((np.cumsum(fm) / SR) % 1) - 1)) + .5 * lp(R.standard_normal(n), 500)
    return (bp(s, 120, 900) * 1.4 + lp(s, 200)) * env(n, .25, .7)
def rire_monstre(d):
    n = int(SR * d); t = np.arange(n) / SR; puls = np.clip(np.sin(2 * np.pi * 5.5 * t), 0, 1) ** 2
    s = np.tanh(3 * (2 * ((np.cumsum(70 + 20 * puls) / SR) % 1) - 1))
    return bp(s, 100, 1000) * puls * env(n, .05, .3) * 1.5
def pas(): n = int(SR * .7); t = np.arange(n) / SR; return np.sin(2 * np.pi * 38 * t) * np.exp(-t / .18) + lp(R.standard_normal(n), 400) * np.exp(-t / .05)
def craque():
    n = int(SR * 2.2); t = np.arange(n) / SR; x = lp(R.standard_normal(n), 3000) * np.exp(-t / .5)
    for k in range(10): i = int(R.uniform(0, 1.3) * SR); x[i:i + 2400] += bp(R.standard_normal(2400), 300, 2500) * np.exp(-np.arange(2400) / 400) * 2
    return x + impact(2.2, 40) * .8
def scintille(d):
    n = int(SR * d); t = np.arange(n) / SR; s = np.zeros(n)
    for f in (1760, 2217, 2637, 3520): s += np.sin(2 * np.pi * f * t + R.uniform(0, 6)) * (.5 + .5 * np.sin(2 * np.pi * R.uniform(3, 7) * t))
    return s / 4 * env(n, .3, .6)
def rayon_son(d):
    n = int(SR * d); t = np.arange(n) / SR
    s = bp(R.standard_normal(n), 800, 5000) * .6 + np.sin(2 * np.pi * 220 * t) * .3 + np.sin(2 * np.pi * 330 * t + np.sin(2 * np.pi * 6 * t)) * .25
    return s * env(n, .05, .4)
def explosion_son():
    n = int(SR * 4); t = np.arange(n) / SR
    return lp(R.standard_normal(n), 900, 3) * np.exp(-t / .9) * 4 + impact(4, 36) + hp(R.standard_normal(n), 3000) * np.exp(-t / .4) * .3
def foule_son(d, rire=False):
    n = int(SR * d); s = np.zeros(n); t = np.arange(n) / SR
    for k in range(14):
        f = R.uniform(180, 420); s += bp(R.standard_normal(n), f, f * 2.6) * (.5 + .5 * np.sin(2 * np.pi * R.uniform(2, 6 if rire else 3) * t + R.uniform(0, 6))) ** (3 if rire else 1)
    return s / 6 * env(n, .3, .6)

# --- musique ---
BPM = 100; B = 60 / BPM
YO = [62, 64, 67, 69, 71, 74, 76, 79, 81]          # pentatonique majeure (ré)
MIN = [62, 65, 67, 69, 72, 74, 77, 79]              # pentatonique mineure
IN = [62, 63, 67, 69, 70, 74, 75]                   # gamme sombre
def melodie(a, b, gamme, pas=.5, g=.3, graine=1, oct=0, dens=.8, inst=None):
    r = np.random.default_rng(graine); i = 3; t = a
    while t < b - .1:
        if r.random() < dens:
            i = int(np.clip(i + r.choice([-2, -1, -1, 1, 1, 2, 0]), 0, len(gamme) - 1))
            pose(MUS, t, (inst or koto)(note(gamme[i] + oct), 1.6), g * (.8 + .2 * r.random()), pan=r.uniform(-.4, .4))
        t += pas * B
def tambours(a, b, motif, g=1.0, f=62):
    t = a; k = 0
    while t < b - .05:
        c = motif[k % len(motif)]
        if c == "X": pose(MUS, t, taiko(f), g)
        elif c == "x": pose(MUS, t, taiko(f * 1.25, .5), g * .55)
        elif c == "s": pose(MUS, t, shime(), g * .35, pan=.3)
        t += B / 2; k += 1


# --- sons supplémentaires ---
def pas_robot():
    n = int(SR * 1.2); t = np.arange(n) / SR
    clang = sum(np.sin(2 * np.pi * f * t) * np.exp(-t / d) for f, d in ((180, .25), (433, .15), (912, .08))) * .5
    return impact(1.2, 34) * .9 + clang + hp(R.standard_normal(n), 2500) * np.exp(-t / .03) * .4
def coup_poing(): n = int(SR * .5); t = np.arange(n) / SR; return np.tanh(np.sin(2 * np.pi * 90 * t * (1 + 2 * np.exp(-t / .01))) * np.exp(-t / .08) * 3) + lp(R.standard_normal(n), 3000) * np.exp(-t / .02)
def applaudissements(d, dens=1.):
    n = int(SR * d); s = np.zeros(n)
    nb = int(d * 140 * dens); clap = bp(R.standard_normal(1200), 900, 5000) * np.exp(-np.arange(1200) / 150)
    for _ in range(nb):
        i = int(R.uniform(0, n - 1200)); s[i:i + 1200] += clap * R.uniform(.3, 1)
    return s * .35 * env(n, .4, .8)
def miaou(f=700):
    n = int(SR * .5); t = np.arange(n) / SR; fm = f * (1 + .5 * np.sin(np.pi * t / .5))
    s = np.sin(2 * np.pi * np.cumsum(fm) / SR) + .4 * np.sin(4 * np.pi * np.cumsum(fm) / SR)
    return bp(s, 400, 3000) * np.sin(np.pi * t / .5) ** .8
def envol(d=1.2): return souffle(d, 150, 3000) * 1.5 + montee(d) * .4
def tic(f=1800): n = int(SR * .08); t = np.arange(n) / SR; return np.sin(2 * np.pi * f * t) * np.exp(-t / .012)
def horloge(f=110):
    n = int(SR * 1.4); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + .6 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / .3)) * np.exp(-t / .5)
def roucoule():
    n = int(SR * .7); t = np.arange(n) / SR; am = (np.sin(2 * np.pi * 9 * t) * .5 + .5) ** 2
    return lp(np.sin(2 * np.pi * (330 + 40 * np.sin(2 * np.pi * 3 * t)) * t) * am, 1200) * env(n, .05, .2)
def ailes(d, dens=1.):
    n = int(SR * d); s = np.zeros(n); bat = bp(R.standard_normal(2400), 300, 2500) * np.hanning(2400)
    for _ in range(int(d * 60 * dens)): i = int(R.uniform(0, n - 2400)); s[i:i + 2400] += bat * R.uniform(.3, 1)
    return s * env(n, .3, .5)
def hypno_son(d):
    n = int(SR * d); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * (300 + 120 * np.sin(2 * np.pi * 2.2 * t)) * t) + .5 * np.sin(2 * np.pi * (452 + 90 * np.sin(2 * np.pi * 3.1 * t)) * t)
    return s * .4 * env(n, .2, .4)
def sifflet(d=1.0):
    n = int(SR * d); t = np.arange(n) / SR; f = 1900 + 700 * np.clip(t / d * 1.5, 0, 1) - 500 * (t > d * .7)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 + .1 * np.sin(2 * np.pi * 30 * t)) * env(n, .03, .1) * .6
def pluie_son(d): n = int(SR * d); return (bp(R.standard_normal(n), 800, 8000) * .5 + lp(R.standard_normal(n), 300) * .3) * env(n, .5, .5)
def klaxon(d=.8, f=330):
    n = int(SR * d); t = np.arange(n) / SR; s = np.tanh(3 * (np.sin(2 * np.pi * f * t) + np.sin(2 * np.pi * f * 1.26 * t)))
    return lp(s, 2500) * env(n, .02, .08)
def freins(d=1.5):
    n = int(SR * d); t = np.arange(n) / SR; f = 2400 + 300 * np.sin(2 * np.pi * 13 * t)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * .5 + bp(R.standard_normal(n), 1500, 4000) * .6) * env(n, .03, .3)
def gel_son(d=1.2):
    n = int(SR * d); t = np.arange(n) / SR
    return (lp(R.standard_normal(n), 1500) * np.exp(-t / .1) + np.sin(2 * np.pi * np.cumsum(800 * np.exp(-t * 3) + 60) / SR) * np.exp(-t / .5)) * .8
def drone(f, d, g=1.):
    n = int(SR * d); t = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * k * t + R.uniform(0, 6)) / k for k in (1, 2, 3, 5)) * (1 + .3 * np.sin(2 * np.pi * .3 * t))
    return lp(s, 900) * env(n, 1.5, 1.5) * g
def transitions(g=.12):
    for p in PLANS[1:]: X(p["a"] - .2, souffle(.42), g, pan=R.uniform(-.5, .5))
def accords(a, b, suite, bpm_b, g=.16, coupe=2400, basse_g=.3, oct=12):
    t = a; k = 0
    while t < b - .05:
        r = suite[k % len(suite)]; d = min(4 * bpm_b, b - t)
        M(t, nappe([note(r + oct), note(r + oct + 7), note(r + oct + 12 + (3 if k % 2 else 4))], d + .2, coupe, .05, .3), g)
        for j in range(8):
            if t + j * bpm_b / 2 < b: M(t + j * bpm_b / 2, basse(note(r), bpm_b / 2 * .9), basse_g)
        t += 4 * bpm_b; k += 1

def finalise(voix, sortie, gm=.55, gs=.6):
    global MUS, SFX
    with wave.open(voix) as w:
        vsr = w.getframerate(); v = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
    v = resample_poly(v, SR, vsr) if vsr != SR else v
    v = hp(v, 90); v = np.tanh(v * 1.6) / np.tanh(1.6); v = v / (np.abs(v).max() + 1e-9) * .85
    V = np.zeros(N); V[:min(N, len(v))] = v[:N]
    e = np.sqrt(np.maximum(lp(V ** 2, 6), 0)); e = np.clip(e / (e.max() + 1e-9) * 4, 0, 1); duck = 1 - .45 * lp(e, 3)
    mix = MUS * duck[:, None] * gm + SFX * gs + np.stack([V, V], 1) * 1.0
    mix = mix[:int(SR * DUREE)]
    mix[-int(SR * 1.5):] *= np.linspace(1, 0, int(SR * 1.5))[:, None] ** .7
    mix = np.nan_to_num(mix); pk = np.abs(mix).max(); mix = np.tanh(mix / pk * 1.3) / np.tanh(1.3) * .95
    with wave.open(sortie, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
    print("ok", sortie, f"{DUREE:.1f}s", "rms", np.sqrt((mix ** 2).mean()).round(3))
