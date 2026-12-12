"""Bande son d'une histoire de la série 3D : musique selon le genre, ambiance selon le décor, bruitages (plus discrets), voix.
Usage : python3 son_serie.py dossier_histoire voix.wav sortie.wav"""
import json, os, re, sys, wave
D = sys.argv[1]; VOIX = sys.argv[2]; OUT = sys.argv[3]
mt = open(os.path.join(D, "minutage.js"), encoding="utf-8").read()
DU = float(re.search(r"DUREE=([\d.]+)", mt).group(1)); PLANS = json.loads(re.search(r"PLANS=(.*);", mt).group(1))
NARR = json.loads(re.search(r"NARR=(.*);", mt).group(1))
SP = json.loads(open(os.path.join(D, "spec.js"), encoding="utf-8").read()[len("window.SPEC="):].rstrip().rstrip(";"))
os.environ["DUR"] = str(DU + 1)
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "audio_commun"))
import briques
from briques import *
from scipy.signal import resample_poly
G = SP["genre"]
def E(d, a, r): return env(int(SR*d), a, r)
def note(m): return 440 * 2 ** ((m - 69) / 12)
ALIAS_DEC = {"chambreEnfant": "chambre", "chambreG": "chambre", "salonG": "salon", "cuisineG": "cuisine", "escalierG": "escalier", "maisonNuit": "maison", "jardin": "jardin"}
# ---------- instruments ----------
def piano(f, d=1.6, dur=1.0):
    n = int(SR*d); t = T(n); x = np.zeros(n)
    for k, a in [(1, 1), (2, .45), (3, .22), (4, .12), (5, .06)]:
        x += a*np.sin(2*np.pi*f*k*t*(1+.0004*k))*np.exp(-t*(1.2+k*.8)/dur)
    return x * env(n, .004, .2)
def pizz(f, d=.45):
    n = int(SR*d); t = T(n); x = np.zeros(n)
    for k, a in [(1, 1), (2, .5), (3, .3), (4, .15)]: x += a*np.sin(2*np.pi*f*k*t)*np.exp(-t*(9+k*3))
    return x
def basse(f, d=.5):
    n = int(SR*d); t = T(n); return (np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*2*f*t))*np.exp(-t*4)*env(n, .005, .05)
def synth(f, d=.25):
    n = int(SR*d); t = T(n); ph = (f*t) % 1; x = (2*ph-1) + .5*np.sign(np.sin(2*np.pi*f*1.005*t))
    return lp(x, 1800)*np.exp(-t*7)*env(n, .003, .03)
def tambour(d=.35, f=60):
    n = int(SR*d); t = T(n); return np.sin(2*np.pi*f*t*(1+2*np.exp(-t*30)))*np.exp(-t*10) + .2*bp(R.standard_normal(n), 200, 2000)*np.exp(-t*40)
def charley():
    n = int(SR*.08); t = T(n); return bp(R.standard_normal(n), 6000, 12000)*np.exp(-t*60)
def accord(ms, d, inst=piano, g=-24, t0=0, pan=0, **kw):
    for m in ms: ajoute(inst(note(m), d, **kw) if inst is piano else inst(note(m), d), t0, g, pan, norm=False)

PROG = {"emotion": [[48, 55, 60, 64, 67], [43, 55, 59, 62, 67], [45, 57, 60, 64, 69], [41, 53, 57, 60, 65]],
        "drole":   [[48, 60, 64, 67], [53, 60, 65, 69], [55, 59, 62, 67], [48, 60, 64, 67]],
        "mystere": [[50, 57, 62, 65, 69], [46, 53, 58, 62, 65], [48, 55, 60, 64, 67], [45, 52, 57, 61, 64]],
        "sf":      [[45, 52, 57, 60, 64], [41, 48, 53, 57, 60], [43, 50, 55, 59, 62], [40, 47, 52, 55, 59]]}

def musique():
    fin = DU
    if G == "horreur":
        t = 0
        while t < fin:
            ajoute(nappe(14, [55, 58.3, 82.4] if int(t/14) % 2 else [51.9, 77.8, 110]) * E(14, 3, 3), t, -24); t += 12
        ajoute(vent(fin, 200, 1100) * env(int(SR*fin), 2, 2), 0, -32, .2)
    elif G == "thriller":
        bpm = 112; b = 60/bpm; t = 2.8; k = 0
        while t < fin - 1:
            ajoute(basse(note([38, 38, 41, 36][(k//8) % 4]), b*.9), t, -18, norm=False)
            if k % 2: ajoute(charley(), t, -30, .3, norm=False)
            if k % 4 == 0: ajoute(tambour(), t, -20, norm=False)
            t += b; k += 1
        ajoute(nappe(fin, [73.4, 87.3, 110]) * env(int(SR*fin), 3, 2), 0, -30)
    elif G == "survie":
        b = .62; t = 2.8; k = 0
        while t < fin - 1:
            ajoute(tambour(.5, 50), t, -18 if k % 4 == 0 else -24, norm=False); t += b; k += 1
        t = 0
        while t < fin:
            ajoute(nappe(12, [65.4, 98, 130.8]) * E(12, 3, 3), t, -26); t += 10
        ajoute(lumiere(10, [130.8, 196, 261.6, 329.6], .4) * E(10, 3, 3), max(0, fin - 10), -24)
    elif G == "drole":
        bpm = 128; b = 60/bpm; t = 2.8; k = 0; pr = PROG["drole"]; mel = [72, 76, 79, 76, 74, 77, 81, 77, 79, 76, 72, 74, 76, 79, 84, 79]
        while t < fin - 1:
            ch = pr[(k//8) % 4]
            if k % 2 == 0: ajoute(basse(note(ch[0]-12), b*.8), t, -18, norm=False)
            ajoute(pizz(note(ch[1+(k % 3)])), t, -26, -.3, norm=False)
            if k % 2 == 1: ajoute(pizz(note(mel[(k//2) % 16])), t, -24, .3, norm=False)
            if k % 4 == 2: ajoute(charley(), t, -30, norm=False)
            t += b/2; k += 1
    elif G == "emotion":
        b = 2.4; t = 2.6; k = 0; pr = PROG["emotion"]
        while t < fin - .5:
            ch = pr[k % 4]
            ajoute(piano(note(ch[0]-12), 3.0, 2.0), t, -22, norm=False)
            for j, m in enumerate(ch[1:]): ajoute(piano(note(m), 2.6, 1.6), t + j*.3, -27, (j-2)*.2, norm=False)
            ajoute(piano(note(ch[-1]+12), 2.0, 1.2), t + 1.4, -30, .3, norm=False)
            t += b; k += 1
        ajoute(lumiere(fin, [130.8, 196, 261.6], .3) * env(int(SR*fin), 4, 3), 0, -32)
    elif G in ("mystere", "sf"):
        pr = PROG[G]; t = 0; k = 0
        while t < fin:
            ch = pr[k % 4]; ajoute(lumiere(7, [note(m) for m in ch[:3]], .5 if G == "sf" else .3) * E(7, 2, 2), t, -26); t += 5.5; k += 1
        b = .19 if G == "sf" else .32; t = 2.8; k = 0
        while t < fin - 1:
            ch = pr[int((t)/5.5) % 4]; m = ch[k % len(ch)] + 12
            ajoute(synth(note(m)) if G == "sf" else cloche(note(m+12), .9), t, -30 if G == "sf" else -34, (k % 3-1)*.4, norm=False); t += b; k += 1

# ---------- ambiances par décor ----------
def ambiance(dec, a, b, d, fx):
    dec = {"chambre": "chambreEnfant", "salon": "salonG", "maison": "jardin"}.get(dec, dec)
    L_ = b - a
    if L_ <= .1: return
    e = env(int(SR*L_), min(.3, L_/3), min(.3, L_/3))
    if dec in ("bus", "voiture"): ajoute(lp(R.standard_normal(int(SR*L_)), 140, 4)*e + .3*np.sin(2*np.pi*48*T(int(SR*L_)))*e, a, -26)
    if dec in ("mer", "phare"): n = int(SR*L_); w = bp(R.standard_normal(n), 200, 2500)*(0.5+.5*np.sin(2*np.pi*.12*T(n)))**2; ajoute(w*e, a, -24 if d.get("tempete") else -28)
    if dec in ("foret", "parc", "jardin", "mairie", "stade") and not d.get("nuit"): ajoute(oiseaux(L_, int(L_*1.2)+1), a, -34, .3)
    if dec in ("foret", "desert", "montagne", "telepherique", "chantier", "rueNuit"): ajoute(vent(L_, 200, 1200)*e, a, -30 if not d.get("tempete") else -22, -.2)
    if dec in ("ville", "gare", "centreCommercial", "bureau", "studio"): ajoute(bp(R.standard_normal(int(SR*L_)), 150, 900)*e, a, -36)
    if dec == "studio": ajoute(chuchote(L_, 7)*e, a, -40)
    if dec == "grotte":
        for k in range(int(L_/1.3)): ajoute(pop(1800+R.random()*600), a+k*1.3+R.random()*.5, -34, R.uniform(-.6, .6))
    if "pluie" in fx or d.get("pluie"): ajoute(bp(R.standard_normal(int(SR*L_)), 1500, 8000)*e, a, -30)
    if "neige" in fx: ajoute(vent(L_, 300, 1600)*e, a, -30)
    if "eclair" in fx: ajoute(grondement(min(L_, 4)), a + .2, -22)
    if "alarme" in fx:
        for k in range(int(L_/.5)): ajoute(np.sign(np.sin(2*np.pi*880*T(int(SR*.25))))*.3, a+k*.5, -32)

# ---------- bruitages ----------
def rire():
    n = int(SR*1.2); x = np.zeros(n)
    for k in range(5):
        i = int(k*.2*SR); m = int(.14*SR); t = T(m); f0 = 260 - k*14
        v = np.sin(2*np.pi*np.cumsum(np.full(m, f0)*(1+.1*np.sin(2*np.pi*6*t)))/SR); v = bp(np.sign(v)*.5 + bp(R.standard_normal(m), 600, 3000)*.6, 300, 3000)
        x[i:i+m] += v*np.sin(np.pi*t/t[-1])
    return x
def foule_rire(d=2.0):
    x = np.zeros(int(SR*d))
    for k in range(10):
        r = rire(); i = int(R.random()*(len(x)-len(r))); x[i:i+len(r)] += r*(.4+.6*R.random())
    return x*env(len(x), .1, .6)
def applaudir(d=2.5):
    n = int(SR*d); x = np.zeros(n)
    for k in range(int(d*120)):
        i = int(R.random()*(n-SR*.05)); m = int(SR*.03); x[i:i+m] += bp(R.standard_normal(m), 800, 5000)*np.exp(-T(m)/.006)*R.random()
    return x*env(n, .2, .8)
def miaou():
    n = int(SR*.8); t = T(n); f = 500 + 400*np.sin(np.pi*t/t[-1])
    v = np.sin(2*np.pi*np.cumsum(f)/SR) + .4*np.sin(4*np.pi*np.cumsum(f)/SR)
    return bp(v, 300, 3000)*np.sin(np.pi*t/t[-1])**.7
def aboie():
    x = np.zeros(int(SR*.9))
    for k in range(2):
        m = int(SR*.18); t = T(m); f = 380*np.exp(-t*3)
        v = np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.5 + bp(R.standard_normal(m), 500, 2500)
        i = int(k*.35*SR); x[i:i+m] += bp(v, 250, 3000)*np.exp(-t*10)
    return x
def klaxon(d=.6):
    n = int(SR*d); t = T(n); return lp(np.sign(np.sin(2*np.pi*415*t)) + np.sign(np.sin(2*np.pi*523*t)), 2500)*env(n, .01, .05)
def sifflet():
    n = int(SR*.6); t = T(n); return np.sin(2*np.pi*(2600+120*np.sign(np.sin(2*np.pi*30*t)))*t)*env(n, .01, .05)
def sonnerie(d=1.6):
    n = int(SR*d); t = T(n); return np.sin(2*np.pi*(1300+300*(np.sin(2*np.pi*16*t) > 0))*t)*((t % .5) < .35)*env(n, .01, .05)
def ding():
    return cloche(1318, 1.6)*.7 + cloche(1046, 1.6)*.5
def bip():
    n = int(SR*.15); return np.sin(2*np.pi*1500*T(n))*env(n, .005, .03)
def whoosh(d=.7):
    n = int(SR*d); t = np.linspace(0, 1, n); x = R.standard_normal(n)
    return bp(x, 400, 3000)*np.sin(np.pi*t)**2
def splash():
    n = int(SR*.9); t = T(n); return bp(R.standard_normal(n), 300, 5000)*np.exp(-t*5)
def explosion():
    n = int(SR*2.5); t = T(n); return lp(R.standard_normal(n), 400, 2)*np.exp(-t*1.6)*3 + np.sin(2*np.pi*40*t)*np.exp(-t*2)
def verre():
    n = int(SR*.8); x = np.zeros(n)
    for k in range(12):
        i = int(R.random()*.3*SR); m = int(.3*SR); f = 3000+R.random()*4000; x[i:i+m] += np.sin(2*np.pi*f*T(m))*np.exp(-T(m)*20)
    return x
def porte_claque():
    return coup_bois(1.2)
def fanfare():
    x = np.zeros(int(SR*2.2))
    for j, m in enumerate([60, 64, 67, 72]):
        n = int(SR*(.5 if j < 3 else 1.4)); t = T(n); f = note(m); v = lp(sum(np.sin(2*np.pi*f*k*t)/k for k in range(1, 6)), 3500)*env(n, .02, .2)
        i = int(j*.22*SR); x[i:i+n] += v
    return x
def plouf_tristeTrombone():
    x = np.zeros(int(SR*3.0))
    for j, m in enumerate([62, 61, 60, 59]):
        n = int(SR*(.45 if j < 3 else 1.2)); t = T(n); f = note(m-12)*(1+(.02*np.sin(2*np.pi*5*t) if j == 3 else 0))
        v = lp(sum(np.sin(2*np.pi*np.cumsum(np.broadcast_to(f, n))/SR*k)/k for k in range(1, 6)), 2000)*env(n, .03, .1); i = int(j*.5*SR); x[i:i+n] += v
    return x
def boing():
    n = int(SR*.5); t = T(n); f = 200+300*np.exp(-t*8)*(1+.3*np.sin(2*np.pi*20*t)); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*5)
def glitch_s():
    n = int(SR*.4); return np.sign(np.sin(2*np.pi*T(n)*(200+R.random()*900)))*(R.random(n) > .3)*env(n, .005, .02)

SFX = {
 "coup": lambda: coup_bois(1.0), "coups3": None, "frappe": frappe, "montee": lambda: montee(1.6, 40, 140), "gong": gong_sourd, "coeur": None,
 "pas": None, "pasLourd": None, "grince": lambda: grince(1.4), "porte": porte_claque, "vibreur": lambda: vibreur(1.0), "sonnerie": sonnerie,
 "clac": clac_volet, "chut": chut, "craquement": craquement, "cloche": lambda: cloche(523, 3), "chuchote": lambda: chuchote(2.5, 2.4, voix=True),
 "rire": rire, "fouleRire": foule_rire, "applaudir": applaudir, "miaou": miaou, "aboie": aboie, "klaxon": klaxon, "sifflet": sifflet,
 "ding": ding, "bip": bip, "whoosh": whoosh, "splash": splash, "explosion": explosion, "verre": verre, "pop": pop, "tic": None,
 "fanfare": fanfare, "trombone": plouf_tristeTrombone, "boing": boing, "glitch": glitch_s, "tonnerre": lambda: grondement(3.5),
 "plume": lambda: plume(1.5), "craie": lambda: craie(.8), "cristal": lambda: cristal(2.0), "souffle": lambda: souffle_cam(.8),
 "lumiere": lambda: lumiere(4, [261.6, 329.6, 392, 523.3], .6)*env(int(SR*4), .3, 2), "bourdon": lambda: bourdonnement(2.0)*env(int(SR*2), .05, .3),
 "oiseaux": lambda: oiseaux(3, 6), "radio": lambda: bp(R.standard_normal(int(SR*1.2)), 800, 3000)*np.abs(np.sin(np.arange(int(SR*1.2))/SR*40)),
}
GAIN = {"coup": -8, "frappe": -10, "gong": -14, "porte": -10, "explosion": -10, "chuchote": -16, "montee": -18, "whoosh": -22, "souffle": -24, "bip": -26, "oiseaux": -30, "lumiere": -22, "fanfare": -16, "trombone": -16}

def joue(nom, t, *args):
    pan = 0
    if nom == "coups3":
        for k in range(3): ajoute(coup_bois(1.0), t + k*.7, -8, -.1); return
    if nom == "coeur":
        n = int(args[0]) if args else 6
        for k in range(n): ajoute(coeur(0), t + k*.6, -16)
        return
    if nom in ("pas", "pasLourd"):
        n = int(args[0]) if args else 6
        for k in range(n): ajoute(pas_lourd() if nom == "pasLourd" else pas_gravier(), t + k*(.7 if nom == "pasLourd" else .34), -16 if nom == "pasLourd" else -24, -.4 + k*.1)
        return
    if nom == "tic":
        n = int(args[0]) if args else 6
        for k in range(n): ajoute(tic(), t + k*.5, -26)
        return
    if nom == "titre":
        if G in ("horreur", "thriller"): ajoute(frappe(), t, -14)
        elif G == "drole": ajoute(boing(), t, -18); ajoute(pizz(note(72)), t+.25, -18)
        elif G == "emotion": ajoute(piano(note(72), 3, 2), t, -20)
        else: ajoute(gong_sourd(), t, -16)
        ajoute(whoosh(.6), max(0, t-.3), -22); return
    if nom == "fin":
        if G in ("horreur", "thriller"): ajoute(frappe(), t, -12)
        elif G == "drole": ajoute(fanfare(), t, -16)
        else: ajoute(cloche(261.6, 4), t, -18); ajoute(cloche(392, 3), t + .4, -22)
        return
    f = SFX.get(nom)
    if f is None: return
    ajoute(f(), t, GAIN.get(nom, -16), pan)


def snap():
    x = np.stack([briques.L.copy(), briques.Rr.copy()], 1); briques.L[:] = 0; briques.Rr[:] = 0; return x
musique(); MUS = snap()
for i, p in enumerate(SP["plans"]):
    a, b = PLANS[i]["a"], PLANS[i]["b"]; d = dict(p.get("o", {})); fx = p.get("fx", [])
    dec = p["d"]
    if p.get("o", {}).get("nuit") and dec == "jardin": dec = "maisonNuit"
    ambiance(dec, a, b, d, fx)
    if i: ajoute(whoosh(.5), a - .25, -34, R.uniform(-.5, .5))
    for s in p.get("son", []):
        if isinstance(s, str): joue(s, a + .15)
        else: joue(s[0], a + (s[1] if len(s) > 1 else .15), *s[2:])
joue("titre", .2)
joue("fin", PLANS[-1]["b"] - 2.4)
SFX_ = snap()
with wave.open(VOIX) as w:
    vsr = w.getframerate(); v = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
v = resample_poly(v, SR, vsr) if vsr != SR else v
v = hp(v, 90); v = np.tanh(v * 1.6) / np.tanh(1.6); v = v / (np.abs(v).max() + 1e-9) * .85
NN_ = len(MUS); V_ = np.zeros(NN_); V_[:min(NN_, len(v))] = v[:NN_]
e = np.sqrt(np.maximum(lp(V_ ** 2, 6), 0)); e = np.clip(e / (e.max() + 1e-9) * 4, 0, 1); duck = 1 - .5 * lp(e, 3)
k = .9 / (np.abs(MUS + SFX_).max() + 1e-9)
mix = MUS * k * duck[:, None] * .55 + SFX_ * k * .33 + np.stack([V_, V_], 1)
mix = mix[:int(SR * DU)]; mix[-int(SR * 1.5):] *= np.linspace(1, 0, int(SR * 1.5))[:, None] ** .7
mix = np.nan_to_num(mix); pk = np.abs(mix).max(); mix = np.tanh(mix / pk * 1.3) / np.tanh(1.3) * .95
with wave.open(OUT, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("son ok", OUT, round(DU, 1), "s")
