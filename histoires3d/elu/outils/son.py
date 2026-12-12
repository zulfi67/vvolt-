"""Bande son de « L'élu » : musique (tambours, cordes pincées, nappes), bruitages calés sur l'image, voix off.
Tout est calculé ici (numpy / scipy), sans fichier son externe.
Usage : python3 son.py voix.wav sortie.wav"""
import json, os, re, sys, wave
import numpy as np
from scipy.signal import butter, sosfilt, resample_poly

SR = 48000
ICI = os.path.dirname(os.path.abspath(__file__)); RAC = os.path.dirname(ICI)
src = open(os.path.join(RAC, "minutage.js"), encoding="utf-8").read()
DUREE = float(re.search(r"DUREE=([\d.]+)", src).group(1))
NARR = json.loads(re.search(r"NARR=(.*);", src).group(1))
PLANS = json.loads(re.search(r"PLANS=(.*);", src).group(1))
PL = {p["scene"]: p for p in PLANS}
def motT(debut, scene, defaut=.5):
    p = PL[scene]
    for n in NARR:
        for m in n["mots"]:
            if p["a"] - .01 <= m[1] < p["b"] and m[0].lower().startswith(debut.lower()): return m[1]
    return p["a"] + defaut * (p["b"] - p["a"])
tTorii = PL["monstre"]["a"] + 1.05; tAllume = motT("s'allument", "eveil", .6); tTous = motT("tous", "tous", .8)
tCoup = motT("coup", "coup", .2); tCiel = motT("ciel", "coup", .85); tAvale = motT("avale", "feu", .8); tRire = motT("éclate", "foudre", .6)
tRien = motT("Rien", "essai", .55); tTombe = motT("tombe", "fille", .3); tTitre = motT("l'élu", "elu", .5)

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
def melodie(a, b, gamme, pas=.5, g=.3, graine=1, oct=0, dens=.8):
    r = np.random.default_rng(graine); i = 3; t = a
    while t < b - .1:
        if r.random() < dens:
            i = int(np.clip(i + r.choice([-2, -1, -1, 1, 1, 2, 0]), 0, len(gamme) - 1))
            pose(MUS, t, koto(note(gamme[i] + oct), 1.6), g * (.8 + .2 * r.random()), pan=r.uniform(-.4, .4))
        t += pas * B
def tambours(a, b, motif, g=1.0, f=62):
    t = a; k = 0
    while t < b - .05:
        c = motif[k % len(motif)]
        if c == "X": pose(MUS, t, taiko(f), g)
        elif c == "x": pose(MUS, t, taiko(f * 1.25, .5), g * .55)
        elif c == "s": pose(MUS, t, shime(), g * .35, pan=.3)
        t += B / 2; k += 1

S = {k: (p["a"], p["b"]) for k, p in PL.items()}
# 1. le village : joyeux
a1, b1 = 0, S["moque"][0]
melodie(a1 + .2, b1, YO, .5, .32, 3)
melodie(a1 + 2 * B, b1, YO, 2, .2, 4, -12, 1)
tambours(a1, b1, "XsxsXsxs", .55)
t = a1
while t < b1: pose(MUS, t, basse(note(38), B * 1.8), .35); pose(MUS, t + 2 * B, basse(note(45), B * 1.8), .3); t += 4 * B
pose(MUS, a1, nappe([note(62), note(66), note(69)], b1 - a1, 1400, 1.5, 1.5), .16)
# 2. la moquerie : triste
a2, b2 = S["moque"][0], S["ciel"][0]
melodie(a2, b2, MIN, 1, .28, 7, 0, .7)
pose(MUS, a2, nappe([note(50), note(53), note(57)], b2 - a2 + .5, 900, .8, 1), .2)
# 3. le ciel devient rouge, le monstre, la fuite : danger
a3, b3 = S["ciel"][0], S["poing"][0]
pose(MUS, a3, nappe([note(38), note(39), note(45)], b3 - a3 + .5, 600, 2.0, 1.0), .35)
pose(MUS, a3 + .2, montee(S["monstre"][0] - a3 - .1), .25)
t = S["monstre"][0]
while t < b3: pose(MUS, t, taiko(48, 1.2), .9); pose(MUS, t + 1.5 * B, taiko(48, 1.2), .6); t += 4 * B
tambours(S["feu"][0], b3, "X.sxX.sx".replace(".", "s"), .45, 70)
t = S["monstre"][0]
while t < b3:
    for k in range(8): pose(MUS, t + k * B / 2, basse(note(38 if k % 4 < 3 else 39), B / 2 * .9), .3)
    t += 4 * B
melodie(S["fuite"][0], b3, IN, 1, .2, 11, 12, .6)
# 4. le poing s'abat : tout se suspend
a4 = S["poing"][0]
pose(MUS, a4, nappe([note(38), note(44)], tAllume - a4 + .3, 500, .3, .3), .3)
pose(MUS, a4, montee(tAllume - a4), .45)
for k in range(4): pose(MUS, a4 + k * .75, taiko(40, .8), .5)
# 5. l'éveil, la puissance, le coup : épique
a5, b5 = tAllume, S["fete"][0]
pose(MUS, a5, impact(2.5, 42), 1.0)
pose(MUS, a5, nappe([note(50), note(57), note(62), note(66)], b5 - a5, 2400, .1, 1.5), .28)
pose(MUS, a5, scintille(b5 - a5), .12)
tambours(S["secret"][0], b5, "XsXsxsXX", .7, 66)
t = S["secret"][0]; acc = [38, 34, 36, 38]; k = 0
while t < b5:
    pose(MUS, t, nappe([note(acc[k % 4] + 12), note(acc[k % 4] + 19), note(acc[k % 4] + 24)], 4 * B, 2600, .05, .3), .16)
    for j in range(8): pose(MUS, t + j * B / 2, basse(note(acc[k % 4]), B / 2 * .9), .3)
    t += 4 * B; k += 1
melodie(S["tous"][0], b5, MIN, .25, .22, 17, 12, .9)
# 6. la fête et l'élu : triomphe
a6 = S["fete"][0]
melodie(a6, DUREE - 2.5, YO, .5, .34, 21, 0, .9)
tambours(a6, DUREE - 2.5, "XsxsXsXs", .6)
pose(MUS, a6, nappe([note(50), note(54), note(57), note(62)], DUREE - a6 + .5, 2200, .5, 3.5), .26)
t = a6
while t < DUREE - 2.5: pose(MUS, t, basse(note(38), B * 1.8), .32); pose(MUS, t + 2 * B, basse(note(45), B * 1.8), .3); t += 4 * B
pose(MUS, tTitre + .4, impact(2.5, 50), .6); pose(MUS, tTitre + .4, scintille(3.5), .2)
for k, n_ in enumerate([62, 66, 69, 74]): pose(MUS, DUREE - 2.6 + k * .08, koto(note(n_), 2.5), .35)

# --- bruitages ---
for p in PLANS[1:]: pose(SFX, p["a"] - .2, souffle(.42), .12, pan=R.uniform(-.5, .5))
pose(SFX, S["hana"][0], feu_son(S["hana"][1] - S["hana"][0]), .25)
for k in range(6): pose(SFX, S["riku"][0] + k * .3, eclair_son()[:int(SR * .25)], .14, pan=-.3)
pose(SFX, S["boulanger"][0], scintille(2.5), .08)
for k in range(5): pose(SFX, S["essai"][0] + .2 + k * .75, souffle(.3, 200, 900), .08)
pose(SFX, tRien + .05, souffle(.5, 900, 300), .1)
pose(SFX, S["moque"][0] + .2, foule_son(2.6, True), .18)
pose(SFX, S["ciel"][0], lp(R.standard_normal(int(SR * 3)), 500) * env(int(SR * 3), 1, 1), .25)
t = S["monstre"][0] + .3
while t < S["poing"][0]: pose(SFX, t, pas(), .55); t += np.pi / 2.2
pose(SFX, tTorii, craque(), .7)
pose(SFX, S["monstre"][0] + 1.6, rugit(2.0), .5)
pose(SFX, S["feu"][0] + .1, feu_son(tAvale - S["feu"][0] + .3), .4)
pose(SFX, tAvale + .2, rugit(.8, 45), .4)
for f in (.12, .26, .40): pose(SFX, S["foudre"][0] + f * (S["foudre"][1] - S["foudre"][0]), eclair_son(), .55, pan=R.uniform(-.3, .3))
pose(SFX, tRire, rire_monstre(S["foudre"][1] - tRire), .55)
pose(SFX, S["fuite"][0], foule_son(3), .3)
pose(SFX, tTombe, pas()[:int(SR * .3)], .3)
pose(SFX, S["fille"][0] + 2, rugit(1.6, 52), .45)
t = S["course"][0]
while t < S["course"][0] + 3.4: pose(SFX, t, shime() * .6, .25); t += .19
pose(SFX, S["poing"][0], souffle(2.0, 120, 600), .35)
pose(SFX, tAllume, scintille(2.0), .25)
pose(SFX, S["secret"][0], impact(2.2, 44), .9)
pose(SFX, S["secret"][0], craque()[:int(SR * 1.2)], .3)
for k in range(3): pose(SFX, S["tous"][0] + .3 + k * .9, souffle(.8, 300, 1800), .15, pan=(-1) ** k * .5)
pose(SFX, S["tous"][0] + .5, feu_son(1.5), .15); pose(SFX, S["tous"][0] + 1.2, eclair_son()[:int(SR * .4)], .2)
pose(SFX, tTous - .1, montee(.5), .3)
pose(SFX, tCoup, rayon_son(tCiel - tCoup + .3), .5)
pose(SFX, tCoup, impact(1.5, 60), .5)
pose(SFX, tCiel, explosion_son(), .75)
pose(SFX, S["fete"][0], foule_son(S["elu"][0] - S["fete"][0] + .5), .32)

# --- voix ---
with wave.open(sys.argv[1]) as w:
    vsr = w.getframerate(); v = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
v = resample_poly(v, SR, vsr) if vsr != SR else v
v = hp(v, 90); v = np.tanh(v * 1.6) / np.tanh(1.6); v = v / (np.abs(v).max() + 1e-9) * .85
V = np.zeros(N); V[:min(N, len(v))] = v[:N]
# la musique baisse quand la voix parle
e = np.sqrt(np.maximum(lp(V ** 2, 6), 0)); e = np.clip(e / (e.max() + 1e-9) * 4, 0, 1); duck = 1 - .45 * lp(e, 3)
mix = MUS * duck[:, None] * .55 + SFX * .6 + np.stack([V, V], 1) * 1.0
mix = mix[:int(SR * DUREE)]
mix[-int(SR * 1.5):] *= np.linspace(1, 0, int(SR * 1.5))[:, None] ** .7
pk = np.abs(mix).max(); mix = np.tanh(mix / pk * 1.3) / np.tanh(1.3) * .95
with wave.open(sys.argv[2], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("ok", sys.argv[2], f"{DUREE:.1f}s", "rms", np.sqrt((mix ** 2).mean()).round(3))
