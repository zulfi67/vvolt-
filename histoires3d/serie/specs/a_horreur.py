from spec import *
HISTOIRES = []

# ---------- 01. Le dernier passager ----------
lea = P3("claire", "brun", "long", 0x7a2e3a, 0x2a2a3a, "manteau")
chauf = P3("rosee", "gris", "court", 0x2a3a5a, 0x1a2a3a, "costume", casquetteCoul=0x1a2a4a)
sv = dict(chauf, sansVisage=True)
SIEGES = [(-.98, -2.7), (-.5, -2.7), (.5, -2.7), (-.98, -1.55), (.5, -1.55), (.98, -1.55), (-.98, -.4), (-.5, -.4), (-.98, .75), (-.5, .75), (.5, .75), (.98, .75), (-.98, -3.85), (.98, -3.85)]
OMB = {f"o{i}": OMBRE(taille=.92 + (i % 3) * .05) for i in range(len(SIEGES))}
def ombres(vers=None, n=len(SIEGES)):
    return [A(f"o{i}", [x, z, 0, "assis", -.08], "neutre", **({"r": "vers:lea"} if vers else {})) for i, (x, z) in enumerate(SIEGES[:n])]
LED = dict(p=[.75, 1.65, 4.4], l=[.45, 2.06, 5.9], p1=[.65, 1.75, 4.75], f=40)
DEST = dict(p=[-.85, 1.65, 4.4], l=[-.55, 2.06, 5.9], p1=[-.75, 1.75, 4.75], f=40)
N = dict(nuit=1)
HISTOIRES.append(H("01", "Le dernier passager", "horreur", dict(lea=lea, chauf=chauf, sv=sv, **OMB), [
  L("Ne prends jamais le <b>dernier bus</b> de nuit. Jamais.", "bus", [A("lea", "place", "neutre", "bas"), A("chauf", "chauffeur")], c="large:0", o=dict(N, compteur="1 / 40")),
  L("Ce soir-là, Léa rentre tard. Elle monte, s'assoit au fond.", "bus", [A("lea", "place", "neutre", "gauche"), A("chauf", "chauffeur")], c=["large:1", "gros:lea"], o=dict(N, compteur="1 / 40")),
  L("Elle est seule. Juste elle… et le <b>chauffeur</b>.", "bus", [A("lea", "place", "neutre"), A("chauf", "chauffeur")], c="large:2", o=dict(N, compteur="1 / 40")),
  L("À chaque arrêt, les portes s'ouvrent… mais <b>personne</b> ne monte.", "bus", [A("lea", "place", "surpris", "droite")], c="large:3", o=dict(N, compteur="3 / 40", vacille=1), son=["grince", ("grince", 2.2)]),
  L("Pourtant, le compteur de passagers <b>augmente</b>.", "fond", [], x=[X("led", txt="12 / 40", w=1.5, h=.55, col="#ffb020", rx=0)], c="insert", o=dict(couleur="#06060a"), son=["bip", ("bip", .8), ("bip", 1.6)]),
  L("Douze. Vingt. Vingt-sept.", "fond", [], x=[X("led", txt="27 / 40", w=1.5, h=.55, col="#ffb020", rx=0)], c="insert", mv="choc", o=dict(couleur="#06060a"), son=["bip", ("bip", .7), ("bip", 1.4)]),
  L("Elle sent un poids s'asseoir <b>à côté</b> d'elle.", "bus", [A("lea", "place", "peur", "gauche")], c="gros:lea", cote=-1, o=dict(N, compteur="27 / 40", vacille=1), fx=["sombre"], son=["souffle", ("coeur", .3, 6)]),
  L("Le siège s'enfonce. Mais il n'y a <b>personne</b>.", "bus", [A("lea", "place", "peur", "gauche", "tremble")], c=dict(p=[.2, 1.5, .9], l=[.5, .6, -.4], p1=[.3, 1.35, .6], f=42), o=dict(N, compteur="30 / 40"), fx=["froid"], son=["craquement"]),
  L("Puis un <b>souffle froid</b> contre son oreille.", "bus", [A("lea", "place", "terreur", "tremble")], c="tgros:lea", cote=-1, o=dict(N, compteur="33 / 40"), fx=["froid"], son=["chuchote"]),
  L("Elle bondit dans l'allée : « Arrêtez le bus ! »", "bus", [A("lea", "allee", "terreur", "parle", r=3.14)], c=dict(p=[0, 1.6, -2.4], l=[0, 1.5, .4], p1=[0, 1.6, -1.6], f=42), mv="choc", o=dict(N, compteur="38 / 40"), son=["whoosh"]),
  L("Le chauffeur se tourne <b>lentement</b>…", "bus", [A("sv", "chauffeur", "neutre", "tourne", r=3.14, tDe=.1)], c="moyen:sv", o=dict(N, vacille=1), son=["grince"]),
  L("Il n'a <b>pas de visage</b>.", "bus", [A("sv", "chauffeur", "neutre", r=3.14)], c="moyen:sv", mv="choc", o=dict(N, vacille=1), fx=["sombre"], son=["frappe"]),
  L("« Impossible. Le bus est <b>complet</b>. »", "bus", [A("lea", "allee", "terreur", "tremble", r=0, dz=1.4), A("sv", "chauffeur", "neutre", "parle", r=3.14)], c=["gros:lea", "moyen:sv"], o=N, fx=["rouge"], son=["chuchote"]),
  L("Le compteur affiche <b>40 sur 40</b>.", "fond", [], x=[X("led", txt="40 / 40", w=1.5, h=.55, col="#ffb020", rx=0)], c="insert", o=dict(couleur="#06060a"), son=["montee"]),
  L("Dans la vitre, Léa voit enfin les <b>autres passagers</b>.", "bus", [A("lea", "allee", "peur", r=3.14)] + ombres(), c=["gros:lea", "large:0"], o=dict(N, vacille=1), fx=["froid", "sombre"], son=["chuchote"]),
  L("Tous <b>trempés</b>. Tous tournés vers elle.", "bus", [A("lea", "allee", "terreur", "tremble", r=3.14)] + ombres(True), c="large:2", mv="rec", o=N, fx=["pluie", "froid"], son=["montee", ("frappe", 1.6)]),
  L("Sur le panneau, la destination change.", "fond", [], x=[X("led", txt="TERMINUS : LÉA", w=2.6, h=.42, col="#ff3b2f", rx=0)], c="insert", o=dict(couleur="#06060a"), fx=["glitch"], son=["glitch", ("frappe", .6)]),
  L("Ce bus ne s'arrêtera <b>plus jamais</b>.", "bus", [A("lea", "allee", "terreur", "visage", r=3.14)] + ombres(True), c="large:0", mv="rec", o=N, fx=["sombre", "rouge"], son=["frappe"]),
], fin=["FIN", "rouge", 2.0]))

# ---------- 02. Ne regarde pas sous le lit ----------
tom = enfant(peau="rosee", cheveux="chatain", coiffure="meche", haut=0x3a6ab0, bas=0x2a3a6a, type="sweat")
CN = dict(nuit=1)
SOUS = dict(p=[.2, .3, .9], l=[-.9, .2, -.5], p1=[-.05, .28, .55], f=44)
MAIN = dict(p=[-.15, .45, .5], l=[-.6, .08, -.15], p1=[-.3, .35, .3], f=40)
PLAC = dict(p=[-.6, 1.45, 1.6], l=[1.35, 1.2, -2.1], p1=[-.1, 1.4, 1.0], f=42)
HISTOIRES.append(H("02", "Ne regarde pas sous le lit", "horreur", dict(tom=tom), [
  L("Tous les enfants ont peur de ce qu'il y a <b>sous le lit</b>.", "chambreEnfant", [A("tom", "litCouche", "neutre")], c="large:0", o=CN),
  L("Chaque soir, Tom vérifie. Il se penche… <b>Rien.</b>", "chambreEnfant", [A("tom", [-.2, -.4, -1.57], "neutre", "penche")], c=dict(p=[1.4, 1.5, 1.6], l=[-.6, .7, -.6], p1=[1.1, 1.35, 1.2], f=42), o=CN),
  L("Et chaque soir, il entend <b>gratter</b>.", "chambreEnfant", [A("tom", "litCouche", "peur", "droite")], c="plongee:tom", o=CN, son=["craquement", ("craquement", 1.4)]),
  L("Un soir, il décide de ne plus regarder.", "chambreEnfant", [A("tom", "litCouche", "ferme")], c="large:1", o=CN, son=["souffle"]),
  L("Il ferme les yeux. Et là, une petite voix murmure : « <b>Merci</b>. »", "chambreEnfant", [A("tom", "litCouche", "ferme")], c=SOUS, o=dict(CN, mainSousLit=0), son=["chuchote"]),
  L("Tom se redresse d'un coup. « Merci de quoi ? »", "chambreEnfant", [A("tom", "lit", "surpris", "parle", "bas")], c="gros:tom", mv="choc", o=CN),
  L("« De ne plus regarder. Moi aussi, j'ai <b>peur</b>. »", "chambreEnfant", [A("tom", "lit", "surpris", "bas")], c=SOUS, o=dict(CN, mainSousLit=[0, .6, .3, 1]), son=["chuchote"]),
  L("Une petite <b>main grise</b> sort de sous le lit… et tremble.", "chambreEnfant", [A("tom", "lit", "peur", "bas")], c=MAIN, o=dict(CN, mainSousLit=[.6, 1.3, 0, .7]), fx=["froid"], son=[("coeur", .2, 6)]),
  L("« Il y a quelque chose dans ton <b>placard</b>. »", "chambreEnfant", [A("tom", "lit", "peur", "droite")], c=PLAC, o=dict(CN, placard=.05), son=["chuchote"]),
  L("« Ça fait des semaines que je te <b>protège</b>. »", "chambreEnfant", [A("tom", "lit", "terreur", "tremble", "droite")], c="gros:tom", o=dict(CN, placard=.05)),
  L("« Chaque nuit, il essaie de sortir. Chaque nuit, je l'en empêche. »", "chambreEnfant", [A("tom", "lit", "terreur", "visage")], c="large:2", o=dict(CN, placard=.05), son=["chuchote"]),
  L("La porte du placard s'ouvre… <b>toute seule</b>.", "chambreEnfant", [], c=PLAC, mv="fixe", o=dict(CN, placard=[.05, .9, .2, .9]), fx=["sombre"], son=["grince", ("montee", 1)]),
  L("Dans le noir, deux <b>yeux jaunes</b> s'allument.", "chambreEnfant", [], c=dict(p=[-.2, 1.6, .9], l=[1.35, 1.6, -2.0], p1=[.3, 1.6, .1], f=36), o=dict(CN, placard=1, yeuxPlacard=1), fx=["sombre"], son=["frappe"]),
  L("Sous le lit, la petite main serre celle de Tom.", "chambreEnfant", [A("tom", "lit", "terreur", "tremble", "bas")], c=["gros:tom", MAIN], o=dict(CN, mainSousLit=1.3, placard=1, yeuxPlacard=1), fx=["sombre"], son=[("coeur", .2, 6)]),
  L("« Cette nuit… je n'y arriverai pas <b>seul</b>. »", "chambreEnfant", [A("tom", "lit", "terreur", "visage")], c="large:2", mv="rec", o=dict(CN, placard=1, yeuxPlacard=1, mainSousLit=1.3), fx=["rouge"], son=["frappe"]),
  L("Et toi… tu as vérifié ton <b>placard</b> ce soir ?", "chambreEnfant", [], c=PLAC, mv="av", o=dict(CN, placard=1, yeuxPlacard=1), fx=["sombre", "rouge"], son=["chuchote"]),
], fin=["FIN", "rouge", 2.0]))

# ---------- 03. L'appel de 3 h 33 ----------
ines = P3("mate", "noir", "long", 0x8a6ab0, 0x6a5a90, "tshirt")
dbl = dict(ines, yeuxNoirs=True)
TEL = lambda **o: X("telephone", rx=-.3, **o)
CHI = dict(nuit=1, drap="#6a5a90", enfant=False)
HISTOIRES.append(H("03", "L'appel de 3 h 33", "horreur", dict(ines=ines, dbl=dbl), [
  L("Si ton téléphone sonne à <b>3 h 33</b>… ne décroche pas.", "fond", [], x=[TEL(heure="3:33", appel="Numéro inconnu")], c="insert", o=dict(couleur="#06060c"), son=["sonnerie"]),
  L("Cette nuit-là, Inès dort. Le téléphone vibre sur la table de nuit.", "chambreG", [A("ines", "litCouche", "ferme")], c="large:0", o=CHI, son=["vibreur"]),
  L("Elle décroche… et entend sa <b>propre voix</b>.", "chambreG", [A("ines", "lit", "surpris", "tient", obj="t")], x=[TEL(id="t", heure="3:33", appel="Numéro inconnu")], c="gros:ines", o=CHI, son=["radio"]),
  L("« Ne descends pas à la <b>cuisine</b>. »", "fond", [], x=[TEL(heure="3:33", txt="…")], c="insert", mv="av", o=dict(couleur="#06060c"), fx=["froid"], son=["chuchote"]),
  L("La voix raccroche. Inès fixe l'écran. L'appel n'apparaît <b>nulle part</b>.", "chambreG", [A("ines", "lit", "peur", "lit", obj="t")], x=[TEL(id="t", heure="3:34")], c="gros:ines", o=CHI),
  L("Elle a dû rêver… Mais elle a soif.", "chambreG", [A("ines", "lit", "neutre", "droite")], c="large:2", o=CHI),
  L("Elle descend. Une marche. Puis une autre.", "escalierG", [A("ines", "haut", "neutre", va="bas")], c="large:0", o=dict(lum=.35), son=[("pas", .2, 7), "grince"]),
  L("En bas, la lumière de la cuisine est <b>allumée</b>.", "cuisineG", [], c="large:0", fx=["sombre"], son=["bourdon"]),
  L("Une femme lui tourne le dos, téléphone à l'oreille.", "cuisineG", [A("dbl", "plan", "neutre", "tient", obj="t")], x=[TEL(id="t")], c="large:1", fx=["sombre"]),
  L("Elle porte le <b>même pyjama</b> qu'Inès.", "cuisineG", [A("dbl", "plan", "neutre", "tient", obj="t"), A("ines", "porte", "peur", r=-2.0)], x=[TEL(id="t")], c=["dos:ines", "gros:ines"], fx=["sombre"]),
  L("Les mêmes cheveux. La même voix.", "cuisineG", [A("dbl", "plan", "neutre", "tient", obj="t")], x=[TEL(id="t")], c="dos:dbl", fx=["sombre"]),
  L("Elle chuchote : « Ne descends pas à la cuisine… »", "cuisineG", [A("dbl", "plan", "neutre", "tient", "parle", obj="t")], x=[TEL(id="t")], c=dict(p=[-.2, 1.9, -.2], l=[-.5, 1.8, -1.3], p1=[-.3, 1.9, -.5], f=40), fx=["sombre"], son=["chuchote"]),
  L("Puis elle se <b>retourne</b>.", "cuisineG", [A("dbl", "plan", "mechant", "tourne", r=0, tDe=.05)], c="gros:dbl", mv="choc", fx=["sombre", "rouge"], son=["frappe"], secoue=.06),
  L("Ses yeux sont entièrement <b>noirs</b>.", "cuisineG", [A("dbl", "plan", "mechant", r=0)], c="tgros:dbl", fx=["rouge"], son=["montee"]),
  L("« Trop tard. Maintenant, c'est <b>toi</b> qui appelles. »", "cuisineG", [A("dbl", "plan", "mechant", "parle", r=0)], c="gros:dbl", fx=["rouge"], son=["chuchote"]),
  L("Inès court vers l'escalier. Mais à l'étage, son téléphone sonne <b>déjà</b>.", "escalierG", [A("ines", "bas", "terreur", "court", r=0, va="haut")], c="large:1", o=dict(lum=.2), fx=["sombre"], son=["sonnerie", ("frappe", 1.5)]),
  L("Sur l'écran : <b>3 h 33</b>. Appel de… Inès.", "fond", [], x=[TEL(heure="3:33", appel="Inès")], c="insert", mv="choc", o=dict(couleur="#0a0204"), fx=["rouge"], son=["sonnerie"]),
], fin=["FIN", "rouge", 2.0]))

# ---------- 04. La poupée de la brocante ----------
mere = P3("claire", "chatain", "carre", 0x4a6a5a, 0x2a2a3a, "manteau")
jade = enfant(peau="rosee", cheveux="blond", coiffure="couettes", haut=0xe07a9a, bas=0x4a4a6a, type="robe")
vend = vieux(peau="rosee", coiffure="chignons", haut=0x5a3a3a, bas=0x3a2a2a, type="manteau", face="fille", lunettes=True)
margot = ANIMAL("poupee", k=1.0)
BR = dict(type="brocante")
JA = dict(nuit=0, drap="#e07a9a")
HISTOIRES.append(H("04", "La poupée de la brocante", "horreur", dict(mere=mere, jade=jade, vend=vend, margot=margot), [
  L("Il y a des objets qu'on ne devrait <b>jamais</b> acheter.", "boutique", [A("vend", "derriere", "neutre"), A("margot", [.6, -.7, 0, "debout", 1.04])], c="large:0", o=BR, son=["cloche"]),
  L("Dans une brocante, une mère trouve une vieille poupée de porcelaine. <b>Deux euros.</b>", "boutique", [A("mere", "client", "sourire"), A("vend", "derriere", "neutre"), A("margot", [.6, -.7, 0, "debout", 1.04])], c="epaule:mere:vend", o=BR),
  L("La vendeuse attrape son bras : « Ne lui donnez jamais de <b>prénom</b>. »", "boutique", [A("vend", "derriere", "severe", "parle", "pointe"), A("mere", "client", "surpris")], c="gros:vend", o=BR, mv="choc"),
  L("La mère rit. Une superstition de vieille dame.", "boutique", [A("mere", "client", "rire", "rit"), A("vend", "derriere", "severe")], c="gros:mere", o=BR),
  L("Le soir même, la petite Jade serre la poupée et l'appelle <b>Margot</b>.", "chambreEnfant", [A("jade", "lit", "sourire", "parle"), A("margot", [-1.05, -.15, 0, "debout", .62])], c="gros:jade", o=JA),
  L("Le lendemain matin, Margot est assise au <b>bout du lit</b>.", "chambreEnfant", [A("margot", [-1.4, .55, 3.14, "debout", .62])], c="gros:margot", o=JA, son=["souffle"]),
  L("Jade jure qu'elle ne l'a pas bougée.", "chambreEnfant", [A("jade", "centre", "peur", "parle")], c="gros:jade", o=JA),
  L("Le surlendemain, la poupée est sur l'<b>oreiller</b>. Juste à côté de son visage.", "chambreEnfant", [A("jade", "litCouche", "ferme"), A("margot", [-1.75, -1.85, .5, "debout", .72])], c="plongee:margot", o=JA, son=["souffle"]),
  L("Le troisième matin, Jade se réveille <b>par terre</b>…", "chambreEnfant", [A("jade", "sol", "peur", "tremble")], c="plongee:jade", o=JA, son=[("coeur", .2, 6)]),
  L("…et Margot est dans le lit, sous la couverture. Elle <b>sourit</b>.", "chambreEnfant", [A("margot", [-1.4, -1.6, 0, "debout", .66], "sourire")], c="gros:margot", mv="choc", o=JA, son=["frappe"]),
  L("Les parents jettent la poupée à la poubelle. Couvercle fermé.", "jardin", [A("mere", "poubelle", "colere", "porte", obj="p")], x=[X("bebe", id="p", o=dict(coul="#d8a0b0"), k=.8)], c="moyen:mere", son=["porte"]),
  L("La nuit suivante, on frappe <b>trois coups</b> à la porte.", "maisonNuit", [], c="large:1", o=dict(nuit=1), son=["coups3"], g=["TOC. TOC. TOC.", "rouge petit", .3]),
  L("Personne. Juste… sur le paillasson.", "maisonNuit", [A("mere", "seuil", "peur")], c="dos:mere", o=dict(nuit=1)),
  L("<b>Margot.</b>", "maisonNuit", [A("margot", [0, .75, 0, "debout", .13], "sourire")], c="large:3", mv="choc", o=dict(nuit=1), son=["frappe"]),
  L("Autour de son cou, une étiquette écrite en lettres d'enfant…", "fond", [], x=[X("lettre", txt=["Je m'appelle Margot.", "J'habite ici.", "Pour toujours."])], c="insert", o=dict(couleur="#0a0608"), fx=["rouge"], son=["frappe"]),
], fin=["FIN", "rouge", 2.0]))

# ---------- 05. Le miroir de l'ascenseur ----------
karim = P3("mate", "noir", "court", 0x2a3a4a, 0x1a1a22, "costume", face="barbe")
VUE = dict(p=[.62, 1.8, 1.05], l=[-.1, 1.5, -2.3], p1=[.5, 1.78, .9], f=42)
def refl(e=None, ret=0, *g):
    d = dict(p="karimR", miroir="karim", retard=ret)
    if e: d["e"] = e
    if g: d["g"] = list(g)
    return d
RF = lambda e, *g, s=None: dict(p="karimR", s=s or [0, -2.7, 0, "debout"], e=e, g=list(g))
HISTOIRES.append(H("05", "Le miroir de l'ascenseur", "horreur", dict(karim=karim, karimR=dict(karim)), [
  L("Regarde bien ton reflet. Tu es <b>sûr</b> qu'il bouge en même temps que toi ?", "ascenseur", [A("karim", "centre", "neutre", r=3.14), refl()], c=VUE, o=dict(etage="0")),
  L("Chaque matin, Karim prend l'ascenseur de son immeuble.", "ascenseur", [A("karim", "centre", "neutre", r=3.14), refl()], c="large:0", o=dict(etage="1")),
  L("Un jour, il remarque un détail. Son reflet a une seconde de <b>retard</b>.", "ascenseur", [A("karim", "centre", "neutre", "gauche", r=3.14), refl(None, 1.0)], c=VUE, o=dict(etage="2"), son=["bip"]),
  L("Il lève la main. Le reflet lève la main… une seconde <b>après</b>.", "ascenseur", [A("karim", "centre", "surpris", "leve", r=3.14, tLeve=.3), refl(None, 1.0)], c=VUE, mv="fixe", o=dict(etage="3")),
  L("Le lendemain : <b>deux secondes</b>.", "ascenseur", [A("karim", "centre", "peur", "salue", r=3.14), refl("peur", 2.0)], c=VUE, o=dict(etage="2"), son=["tic", ("tic", .5), ("tic", 1)]),
  L("Puis <b>cinq</b>.", "fond", [], x=[X("led", txt="5 s", w=1.0, h=.5, col="#ff3b2f", rx=0)], c="insert", o=dict(couleur="#08080c"), son=["bip"]),
  L("Le cinquième jour, quand les portes s'ouvrent… son reflet est <b>déjà là</b>.", "ascenseur", [RF("joie")], c=dict(p=[.3, 1.7, .9], l=[0, 1.6, -2.7], p1=[.2, 1.7, .3], f=40), o=dict(etage="0"), son=["ding"]),
  L("Il l'attend. Et il <b>sourit</b>.", "ascenseur", [RF("joie")], c=dict(p=[.1, 1.85, .4], l=[0, 1.8, -2.7], p1=[.05, 1.85, -.4], f=34), fx=["froid"], o=dict(etage="0")),
  L("Karim, lui, ne sourit pas.", "ascenseur", [A("karim", "centre", "peur", "tremble", r=3.14), RF("joie")], c="gros:karim", o=dict(etage="0")),
  L("Le reflet articule sans un bruit : « À mon <b>tour</b>. »", "ascenseur", [RF("mechant", "parle")], c=dict(p=[.05, 1.85, -.2], l=[0, 1.8, -2.7], p1=[0, 1.85, -.8], f=34), fx=["rouge"], son=["chuchote"]),
  L("Les lumières clignotent. Les portes se ferment.", "ascenseur", [A("karim", "centre", "terreur", r=3.14), RF("mechant")], c="moyen:karim", o=dict(etage="0", vacille=1), son=["porte", "glitch"]),
  L("Au sixième étage, Karim sort. Il ajuste sa veste…", "couloir", [A("karim", "debut", "moque", va="milieu")], c="large:0", o=dict(style="immeuble", etage=6)),
  L("…et rentre chez lui, comme si de rien n'était.", "couloir", [A("karim", "porte1", "moque", "frappe")], c="large:0", o=dict(style="immeuble", etage=6)),
  L("Mais dans le miroir de l'ascenseur, quelqu'un <b>tape</b> contre la vitre.", "ascenseur", [RF("terreur", "frappe", "tremble", s=[0, -1.5, 0, "debout"])], c=dict(p=[0, 1.75, .9], l=[0, 1.6, -1.5], p1=[0, 1.75, .4], f=40), o=dict(etage="6"), son=["coups3"]),
  L("Le vrai Karim. Il hurle. Mais aucun son ne <b>sort</b>.", "ascenseur", [RF("cri", "tremble", s=[0, -1.5, 0, "debout"])], c=dict(p=[0, 1.75, .9], l=[0, 1.6, -1.5], p1=[0, 1.75, .3], f=40), o=dict(etage="6"), fx=["froid"], son=["montee"]),
], fin=["FIN", "rouge", 2.0]))

# ---------- 06. La maison qui grandit ----------
pere = P3("rosee", "chatain", "court", 0x3a5a8a, 0x3a3a44, "sweat", face="moustache")
mere6 = P3("claire", "roux", "queue", 0x8a4a6a, 0x3a3a44, "tshirt")
CV = dict(style="vieux")
HISTOIRES.append(H("06", "La maison qui grandit", "horreur", dict(pere=pere, mere=mere6), [
  L("Une maison de trois pièces. Pas chère. <b>Trop</b> pas chère.", "jardin", [A("pere", "allee", "sourire"), A("mere", "pelouse", "sourire")], c="large:0"),
  L("Les Morel emménagent. Les enfants sont ravis, le jardin est immense.", "jardin", [A("pere", "allee", "rire", "bras"), A("mere", "pelouse", "rire", "rit")], c="moyen:pere"),
  L("Le premier matin, ils comptent les pièces. Il y en a <b>quatre</b>.", "couloir", [A("pere", "debut", "surpris")], c="large:0", o=CV, son=["souffle"]),
  L("Une porte qui n'existait pas, au <b>bout du couloir</b>.", "couloir", [], c="large:2", mv="av", o=CV, son=["grince"]),
  L("Derrière : une chambre d'enfant. Mais les Morel n'ont pas de bébé.", "chambreEnfant", [], c="large:0", o=dict(nuit=1, berceau=1, berce=0)),
  L("Au milieu, un <b>berceau</b> se balance. Tout seul.", "chambreEnfant", [], c=dict(p=[-.4, 1.2, .8], l=[.9, .6, -.9], p1=[0, 1.05, .2], f=40), o=dict(nuit=1, berceau=1), fx=["sombre"], son=["grince", ("grince", 1.8)]),
  L("Chaque nuit, une nouvelle pièce apparaît.", "couloir", [A("mere", "milieu", "peur", r=0)], c="dos:mere", o=CV, fx=["sombre"]),
  L("Une cave sans fond. Un escalier qui descend, qui descend…", "escalierG", [], c="large:3", mv="av", o=dict(lum=.2), son=["bourdon"]),
  L("Le père dessine le plan pour <b>comprendre</b>.", "fond", [], x=[X("planMaison", pieces=6, titre="MAISON MOREL")], c="insert", o=dict(couleur="#1a1410"), son=["craie"]),
  L("Cinq pièces. Six. <b>Sept.</b>", "fond", [], x=[X("planMaison", pieces=9, titre="MAISON MOREL")], c="insert", mv="choc", o=dict(couleur="#1a1410"), son=["frappe"]),
  L("Il recule. Les pièces forment une silhouette. Un <b>visage</b>.", "fond", [], x=[X("planMaison", visage=True, titre="MAISON MOREL")], c="insert", mv="rec", o=dict(couleur="#0a0806"), fx=["sepia"], son=["montee"]),
  L("Deux pièces pour les yeux. Un couloir pour le nez.", "fond", [], x=[X("planMaison", visage=True)], c="insert", mv="g", o=dict(couleur="#0a0806"), fx=["sepia"]),
  L("Et la septième nuit, la dernière porte apparaît… à la place de la <b>bouche</b>.", "couloir", [A("pere", "milieu", "terreur", r=0), A("mere", [-.4, -5.4, 0], "terreur")], c="large:0", o=CV, fx=["sombre"], son=["grince"]),
  L("Le père l'ouvre.", "couloir", [A("pere", "fond", "peur", "pointe", dz=1.2)], c="dos:pere", o=CV, fx=["sombre"]),
  L("Derrière, il n'y a pas de pièce.", "noir", [], c="large", g=["…", "rouge", .4]),
  L("Juste une gorge sombre et humide… qui <b>respire</b>.", "couloir", [], c="large:2", mv="av", o=dict(CV, vacille=1), fx=["rouge", "sombre"], son=["souffle", ("souffle", 1.2), ("frappe", 2.2)]),
  L("La maison n'a jamais grandi. Elle avait <b>faim</b>.", "jardin", [], c="large:0", o=dict(nuit=1), fx=["sombre", "rouge"], son=["frappe"]),
], fin=["FIN", "rouge", 2.0]))

# ---------- 07. Le chantier de l'autoroute ----------
chef = P3("rosee", "gris", "court", 0xf08a1a, 0x2a3a5a, "manteau", casquetteCoul=0xf0d020, face="moustache")
ouv = P3("metisse", "noir", "court", 0xf0b020, 0x3a3a44, "tshirt", casquetteCoul=0xf0d020)
FAN = {f"f{i}": OMBRE(taille=1.0 + (i % 3) * .04, yeux=0xffd090) for i in range(7)}
def fantomes(n=7, r=14):
    return [A(f"f{i}", [-6 + i * 2.1, -r + abs(i - 3) * 1.2, 0], "neutre", "lanterne") for i in range(n)]
CH = dict(brume=1)
HISTOIRES.append(H("07", "Le chantier de l'autoroute", "horreur", dict(chef=chef, ouv=ouv, **FAN), [
  L("Il y a des pierres qu'on ne doit <b>jamais</b> déplacer.", "chantier", [], c="large:0"),
  L("Une nuit, sur le chantier de l'autoroute, une pelleteuse heurte quelque chose.", "chantier", [A("ouv", "ouvrier", "surpris")], c="large:2", son=["coup"]),
  L("Les ouvriers déterrent une vieille <b>borne</b> en pierre.", "chantier", [A("ouv", "ouvrier", "surpris", "penche")], c="large:3", mv="av"),
  L("Dessus, gravé à la main : <b>KM 0</b>.", "chantier", [], c=dict(p=[.1, .62, .75], l=[0, .55, 0], p1=[.05, .6, .5], f=38)),
  L("Le contremaître hausse les épaules : « Déplacez-la de quelques mètres. »", "chantier", [A("chef", "chef", "severe", "parle", "pointe")], c="gros:chef"),
  L("Ils la déplacent. Aussitôt, la radio <b>crépite</b>.", "chantier", [A("chef", "chef", "surpris", "tient", obj="r")], x=[X("talkie", id="r")], c="gros:chef", fx=["sombre"], son=["radio"]),
  L("Une voix lente compte : « Un… deux… trois… »", "fond", [], x=[X("talkie", rx=-.2)], c="insert", o=dict(couleur="#06080a"), son=["chuchote"]),
  L("Au loin, des lumières s'allument une par une. Sans un bruit.", "chantier", [A("ouv", "ouvrier", "peur", r=3.3)], c="large:2", o=dict(CH, lanternes=3), son=["bourdon"]),
  L("« Quarante-sept… quarante-huit… quarante-neuf… »", "chantier", [], c="large:2", mv="av", o=dict(CH, lanternes=12, lanternesR=16), son=["chuchote"]),
  L("Ce sont des <b>lanternes</b>. Portées par des silhouettes d'un autre siècle.", "chantier", fantomes(), c="large:2", mv="av", o=CH, fx=["brume"]),
  L("Elles avancent. Lentement. Vers la borne.", "chantier", fantomes(r=9), c="large:0", o=CH, fx=["brume"], son=[("pasLourd", .2, 4)]),
  L("« <b>Cinquante</b>. »", "chantier", fantomes(r=5), c="large:1", mv="choc", o=dict(CH, eteint=1), fx=["sombre"], son=["frappe"]),
  L("La première silhouette pose la main sur la borne.", "chantier", [A("f3", [-.5, .2, .9], "neutre", "pointe", "lanterne")], c="large:3", o=dict(CH, eteint=1), fx=["froid"]),
  L("Une voix sort de partout à la fois.", "chantier", [A("chef", "chef", "terreur", "tremble")] + fantomes(r=4), c="gros:chef", o=dict(CH, eteint=1), fx=["sombre"], son=["chuchote"]),
  L("« Vous l'avez déplacée. Alors, c'est <b>vous</b> qui marcherez. »", "chantier", [A("chef", "chef", "terreur", "visage")], c="tgros:chef", o=dict(CH, eteint=1), fx=["rouge"], son=["frappe"]),
  L("Le lendemain matin, le chantier est vide. Les machines sont froides.", "chantier", [], c="large:0", o=dict(CH, lanternes=0), fx=["froid"], son=["souffle"]),
  L("Et au loin, dans la brume, il y a <b>deux lanternes</b> de plus.", "chantier", [], c="large:2", mv="av", o=dict(CH, lanternes=2, lanternesR=20), fx=["brume", "froid"], son=["frappe"]),
], fin=["FIN", "rouge", 2.0]))

# ---------- 08. Le babysitting ----------
chloe = P3("claire", "blond", "queue", 0xe07a5a, 0x3a3a5a, "sweat")
mere8 = P3("mate", "noir", "carre", 0x5a3a6a, 0x2a2a3a, "manteau")
pere8 = P3("mate", "noir", "court", 0x2a3a4a, 0x2a2a3a, "costume")
HISTOIRES.append(H("08", "Le babysitting", "horreur", dict(chloe=chloe, mere=mere8, pere=pere8), [
  L("Chloé a accepté le babysitting le mieux payé de sa vie. Elle aurait dû <b>refuser</b>.", "salonG", [A("chloe", "canape", "sourire")], c="large:0", o=dict(lampe=1)),
  L("Une grande maison. Un bébé de six mois. Et une liste de <b>règles</b>.", "salonG", [A("chloe", "centre", "sourire", "lit", obj="l")], x=[X("lettre", id="l", k=.6)], c="moyen:chloe", o=dict(lampe=1)),
  L("Règle numéro quatre…", "fond", [], x=[X("lettre", titre="RÈGLES", txt=["1. Coucher à 20 h", "2. Pas d'écran", "3. Lumière du couloir allumée", "4. Si le bébé parle, ne réponds pas."])], c="insert", o=dict(couleur="#1a1410"), son=["plume"]),
  L("Elle rit. Un bébé de six mois, ça ne parle pas.", "salonG", [A("chloe", "canape", "rire", "rit")], c="gros:chloe", o=dict(lampe=1)),
  L("À vingt-trois heures, l'écoute-bébé <b>grésille</b>.", "salonG", [A("chloe", "canape", "surpris", "droite")], c="large:2", o=dict(lampe=.6, ecouteBebe=1), son=["radio"]),
  L("Une voix grave. Adulte. « Chloé… viens me <b>voir</b>. »", "salonG", [], c=dict(p=[-.1, .9, .5], l=[-.3, .55, -.3], p1=[-.2, .8, .2], f=40), o=dict(lampe=.4, ecouteBebe=1), fx=["sombre"], son=["chuchote"]),
  L("Elle ne répond pas. Règle numéro quatre.", "salonG", [A("chloe", "canape", "peur", "tremble")], c="gros:chloe", o=dict(lampe=.4, ecouteBebe=1), fx=["sombre"]),
  L("Mais elle monte quand même. Marche après marche.", "escalierG", [A("chloe", "bas", "peur", r=0, va="milieu")], c="large:0", o=dict(lum=.6), son=[("pas", .1, 6), "grince"]),
  L("La chambre du bébé. Le berceau est <b>vide</b>.", "chambreEnfant", [], c=dict(p=[-.4, 1.4, 1.2], l=[.9, .6, -.9], p1=[0, 1.25, .5], f=40), o=dict(nuit=1, berceau=1, berce=0), fx=["froid"]),
  L("La fenêtre est grande ouverte. Le rideau bouge.", "chambreEnfant", [A("chloe", "fenetre", "terreur")], c="gros:chloe", o=dict(nuit=1, berceau=1, berce=0), fx=["froid"], son=["souffle"]),
  L("Derrière elle, l'écoute-bébé parle encore : « Je suis <b>en bas</b>. »", "chambreEnfant", [A("chloe", "fenetre", "terreur", "tremble", r=1.57)], c="gros:chloe", mv="choc", o=dict(nuit=1, berceau=1, berce=0), son=["chuchote", ("frappe", 1.6)]),
  L("En bas, la porte d'entrée s'ouvre. <b>Lentement</b>.", "salonG", [], c="large:3", o=dict(lampe=.5, porteOuverte=1), son=["grince"]),
  L("Ce sont les parents. Ils rentrent en avance… avec le bébé dans les bras.", "salonG", [A("mere", "entree", "sourire", "porte", obj="b", r=-1.57), A("pere", [2.5, .2, 1.57])], x=[X("bebe", id="b")], c="large:0", o=dict(lampe=1, porteOuverte=1)),
  L("« On l'avait emmené avec nous. Tout va bien ? »", "salonG", [A("mere", "entree", "sourire", "parle", "porte", obj="b", r=-1.57)], x=[X("bebe", id="b")], c="gros:mere", o=dict(lampe=1)),
  L("Chloé tremble : « Alors… qui m'a <b>appelée</b> ? »", "salonG", [A("chloe", "centre", "terreur", "parle", r=1.2)], c="gros:chloe", o=dict(lampe=1)),
  L("La mère pâlit. « Chloé… On n'a <b>pas</b> d'écoute-bébé. »", "salonG", [A("mere", "entree", "peur", "porte", obj="b", r=-1.57)], x=[X("bebe", id="b")], c="gros:mere", mv="choc", o=dict(lampe=.6, ecouteBebe=1), fx=["rouge"], son=["frappe"]),
  L("Sur la table basse, la petite lumière rouge clignote encore.", "salonG", [], c=dict(p=[-.1, .85, .45], l=[-.3, .55, -.3], p1=[-.25, .7, .05], f=36), o=dict(lampe=.4, ecouteBebe=1), fx=["rouge", "sombre"], son=["radio"]),
], fin=["FIN", "rouge", 2.0]))

# ---------- 09. La photo de classe ----------
hugo = P3("rosee", "brun", "court", 0x3a6a8a, 0x2a2a3a, "sweat", face="barbe")
PH = lambda **o: X("photo", rx=-.4, **o)
TELM = lambda msgs, **o: X("telephone", rx=-.3, msgs=msgs, groupe="Promo 2006", **o)
HISTOIRES.append(H("09", "La photo de classe", "horreur", dict(hugo=hugo), [
  L("Ressors ta vieille photo de classe. Et compte les <b>élèves</b>.", "fond", [], x=[PH(sepia=True)], c="insert", o=dict(couleur="#1a1410")),
  L("Pour les vingt ans de sa promo, Hugo retrouve la photo dans un carton.", "salonG", [A("hugo", "canape", "sourire", "lit", obj="p")], x=[PH(id="p", k=.6, sepia=True)], c="moyen:hugo", o=dict(lampe=1)),
  L("Vingt-cinq élèves. Il compte. Il recompte. Il y en a <b>vingt-six</b>.", "fond", [], x=[PH(sepia=True, intrus=[.86, .25, 0])], c="insert", mv="av", o=dict(couleur="#1a1410"), son=["tic", ("tic", .5), ("tic", 1)]),
  L("Au dernier rang, une fille au visage <b>flou</b>.", "fond", [], x=[PH(sepia=True, intrus=[.86, .25, 0], zoom=.55)], c="insert", mv="av", o=dict(couleur="#1a1410"), son=["souffle"]),
  L("Personne ne se souvient d'elle. Ni le prénom, ni le visage.", "salonG", [A("hugo", "canape", "neutre", "lit", obj="p")], x=[PH(id="p", k=.6, sepia=True)], c="gros:hugo", o=dict(lampe=1)),
  L("Il poste la photo sur le groupe de la classe : « Quelqu'un la connaît ? »", "fond", [], x=[TELM([">Quelqu'un connaît la fille du dernier rang ?"])], c="insert", o=dict(couleur="#0e0e14"), son=["bip"]),
  L("Les réponses tombent. « Non. » « Jamais vue. » « C'est qui ? »", "fond", [], x=[TELM([">Quelqu'un connaît la fille du dernier rang ?", "Non.", "Jamais vue.", "C'est qui ??"])], c="insert", o=dict(couleur="#0e0e14"), son=["bip", ("bip", .7), ("bip", 1.4)]),
  L("Puis tout le monde répond la même chose. En même temps.", "fond", [], x=[TELM(["Elle est sur ma photo aussi.", "Elle est sur ma photo aussi.", "Elle est sur ma photo aussi.", "Mais elle a bougé."])], c="insert", mv="choc", o=dict(couleur="#0e0e14"), fx=["sombre"], son=["bip", ("bip", .3), ("bip", .6), ("frappe", 1.2)]),
  L("Sur chaque version, elle est un peu plus <b>devant</b>.", "fond", [], x=[PH(sepia=True, intrus=[.55, .5, 0])], c="insert", o=dict(couleur="#1a1410"), fx=["sepia"], son=["montee"]),
  L("Hugo regarde sa propre photo.", "salonG", [A("hugo", "canape", "peur", "lit", obj="p")], x=[PH(id="p", k=.6, sepia=True)], c="gros:hugo", o=dict(lampe=.8)),
  L("Elle est au <b>premier rang</b>. Nette.", "fond", [], x=[PH(sepia=True, intrus=[.5, .82, 1])], c="insert", mv="av", o=dict(couleur="#1a1410"), son=["frappe"]),
  L("Et elle fixe l'<b>objectif</b>.", "fond", [], x=[PH(sepia=True, intrus=[.5, .82, 1], zoom=.45)], c="insert", mv="av", o=dict(couleur="#1a1410"), fx=["froid"], son=["montee"]),
  L("Hugo lâche la photo. Ses mains tremblent.", "salonG", [A("hugo", "canape", "terreur", "tremble", "visage")], c="gros:hugo", o=dict(lampe=.6), fx=["froid"]),
  L("Son téléphone vibre. <b>Nouveau membre</b> dans le groupe.", "fond", [], x=[TELM(["Nouveau membre : ???", "Merci de m'avoir retrouvée, Hugo."], anime="vibre")], c="insert", mv="choc", o=dict(couleur="#0a0606"), fx=["rouge"], son=["vibreur", ("frappe", .8)]),
  L("Derrière lui, quelqu'un s'assoit sur le canapé.", "salonG", [A("hugo", "canape", "terreur", "tremble")], c="large:2", o=dict(lampe=.3, vacille=1), fx=["sombre", "rouge"], son=["craquement", ("frappe", 1.4)]),
], fin=["FIN", "rouge", 2.0]))

# ---------- 10. Le dernier étage ----------
livr = P3("brune", "noir", "court", 0x2a8a4a, 0x2a2a3a, "tshirt", casquetteCoul=0x2a8a4a)
vieille = vieux(coiffure="chignons", haut=0x5a4a6a, bas=0x3a3a44, type="robe", face="fille", lunettes=True)
VX = dict(style="vieux", numeros=["ƐƖƐƖ"] * 10)
HISTOIRES.append(H("10", "Le dernier étage", "horreur", dict(livr=livr, vieille=vieille), [
  L("Si un jour on te demande de livrer un colis au <b>treizième étage</b>… refuse.", "ascenseur", [A("livr", "centre", "neutre", "porte", r=3.14, obj="c")], x=[X("colis", id="c", k=.7)], c="moyen:livr", o=dict(etage="1")),
  L("Samir est livreur. Ce soir, dernier colis : appartement 1313.", "ascenseur", [A("livr", "centre", "neutre", "porte", r=3.14, obj="c")], x=[X("colis", id="c", k=.7)], c="moyen:livr", o=dict(etage="5")),
  L("L'ascenseur s'arrête au douzième. Il n'y a pas de bouton <b>treize</b>.", "ascenseur", [A("livr", "centre", "surpris", "porte", r=3.14, obj="c")], x=[X("colis", id="c", k=.7)], c="pied:livr", o=dict(etage="12"), son=["ding"]),
  L("Alors il prend l'escalier.", "escalierG", [A("livr", "bas", "neutre", "porte", r=0, va="milieu", obj="c")], x=[X("colis", id="c", k=.7)], c="pied:livr", o=dict(lum=.6), son=[("pas", .2, 6)]),
  L("Treizième étage. Un couloir éclairé à la <b>bougie</b>.", "couloir", [A("livr", "debut", "surpris", "porte", obj="c")], x=[X("colis", id="c", k=.7)], c="large:0", o=VX, fx=["sepia"]),
  L("Les numéros des portes sont écrits <b>à l'envers</b>.", "couloir", [], c="large:0", mv="g", o=VX, fx=["sepia"]),
  L("Il frappe. Une vieille dame ouvre.", "couloir", [A("livr", "porte1", "neutre", "frappe"), A("vieille", "seuil1", "sourire")], c="moyen:vieille", o=dict(VX, ouvre=[1, 1]), fx=["sepia"], son=["coups3"]),
  L("« Enfin. Ça fait <b>soixante ans</b> que j'attends ce colis. »", "couloir", [A("vieille", "seuil1", "sourire", "parle")], c="gros:vieille", o=dict(VX, ouvre=[1, 1]), fx=["sepia"]),
  L("Elle l'ouvre. Dedans, une montre à gousset.", "fond", [], x=[X("montre", rx=-.5, anime="aiguilles")], c="insert", o=dict(couleur="#1a120a")),
  L("Dès qu'elle la touche, les aiguilles s'<b>arrêtent</b>.", "fond", [], x=[X("montre", rx=-.5, anime="aiguilles", stop=1.0)], c="insert", mv="av", o=dict(couleur="#1a120a"), son=["tic", ("tic", .5), ("frappe", 1.0)]),
  L("« Merci, jeune homme. Vous pouvez <b>partir</b>, maintenant. »", "couloir", [A("vieille", "seuil1", "mechant", "parle")], c="tgros:vieille", o=dict(VX, ouvre=[1, 1]), fx=["sepia"]),
  L("Samir redescend. Douzième… onzième… dixième…", "escalierG", [A("livr", "haut", "neutre", va="bas")], c="large:0", o=dict(lum=.55), son=[("pas", .2, 8)]),
  L("Il descend pendant des minutes. Puis des <b>heures</b>.", "escalierG", [A("livr", "milieu", "peur", va="bas")], c="large:0", o=dict(lum=.5), son=[("pas", .2, 8)]),
  L("Les étages ne s'arrêtent <b>jamais</b>.", "escalierG", [A("livr", "bas", "terreur", "tremble", r=3.14)], c="moyen:livr", o=dict(lum=.5)),
  L("Sur chaque palier, la même plaque.", "escalierG", [], c=dict(p=[.1, -2.1, -7.3], l=[.69, -2.1, -8.8], p1=[.3, -2.1, -7.9], f=40), o=dict(lum=.55)),
  L("<b>Treize.</b>", "fond", [], x=[X("led", txt="13", w=.8, h=.6, col="#e8d8b0", fond="#2a2018", rx=0)], c="insert", mv="choc", o=dict(couleur="#0a0806"), son=["frappe"]),
  L("Et quelque part en bas… on entend une montre se remettre à <b>battre</b>.", "escalierG", [], c=dict(p=[.1, -2.1, -7.3], l=[.69, -2.1, -8.8], p1=[.4, -2.1, -8.1], f=40), o=dict(lum=.5), fx=["sepia"], son=["tic", ("tic", .5), ("tic", 1), ("tic", 1.5), ("frappe", 2.2)]),
], fin=["FIN", "rouge", 2.0]))
