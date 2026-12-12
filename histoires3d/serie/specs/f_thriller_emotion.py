from spec import *
HISTOIRES = []
FIN = ["FIN", "", 2.0]
NUIT = dict(nuit=1)
TEL = lambda **o: X("telephone", rx=-.3, **o)

# ---------- 41. Le passager du covoiturage ----------
julie = P3("claire", "blond", "queue", 0x6a4a8a, 0x2a2a3a, "manteau", face="fille")
marc = P3("rosee", "brun", "court", 0x5a3a2a, 0x2a2a3a, "manteau", face="barbe")
tiers = P3("rosee", "noir", "court", 0x1a1a20, 0x1a1a20, "manteau", sansVisage=True)
VN = dict(nuit=1, gps="♪", vitesse=16)
HISTOIRES.append(H("41", "Le passager du covoiturage", "thriller", dict(julie=julie, cond=marc, tiers=tiers), [
  L("Pendant tout le trajet, il y avait <b>quelqu'un</b> sur la banquette arrière.", "voiture", [A("julie", "passager", "neutre"), A("cond", "conducteur", "neutre"), A("tiers", "arriere", "neutre")], c="large:1", mv="av", o=VN, son=["montee"]),
  L("Julie prend un covoiturage de nuit. Le conducteur est sympa. Il s'appelle Marc.", "voiture", [A("julie", "passager", "sourire"), A("cond", "conducteur", "sourire", "parle")], c="large:0", o=VN),
  L("Ils parlent musique. Il rit fort. Tout va bien.", "voiture", [A("cond", "conducteur", "rire", "rit")], c="gros:cond", o=VN, son=["rire"]),
  L("À la radio : un dangereux criminel vient de s'évader. Dans la région.", "voiture", [A("julie", "passager", "neutre")], c="moyen:julie", o=dict(VN, gps="RADIO"), son=["radio"]),
  L("Signe distinctif : une <b>cicatrice</b> sur la main gauche.", "fond", [], x=[TEL(heure="ALERTE", txt="Évadé. Cicatrice à la main gauche.")], c="insert", mv="av", o=dict(couleur="#0a0a10"), son=["bip"]),
  L("Julie jette un œil. Marc a une cicatrice. Sur la main <b>gauche</b>.", "voiture", [A("julie", "passager", "peur")], c="gros:julie", mv="choc", o=VN, son=["frappe"]),
  L("Elle demande une pause. Station-service. Elle appelle la police.", "parking", [A("julie", "a", "peur", "tient", obj="t")], x=[TEL(id="t", txt="17…")], c="moyen:julie", son=["vibreur"]),
  L("Quand elle revient, Marc est livide.", "voiture", [A("cond", "conducteur", "peur")], c="gros:cond", o=dict(VN, arret=1)),
  L("« Il faut partir. <b>Tout de suite.</b> »", "voiture", [A("cond", "conducteur", "terreur", "parle")], c="tgros:cond", o=dict(VN, arret=1), son=["coeur"]),
  L("Il lui montre le rétroviseur.", "voiture", [A("cond", "conducteur", "peur", "pointe"), A("julie", "passager", "surpris")], c="large:0", o=dict(VN, arret=1)),
  L("La banquette arrière est vide.", "voiture", [], c=dict(p=[.5, 1.9, 1.3], l=[-.4, 1.0, -1.4], p1=[.4, 1.85, 1.0], f=46), o=dict(VN, arret=1), son=["souffle"]),
  L("Le troisième passager. Assis là depuis le départ. Silencieux. <b>Disparu</b>.", "voiture", [A("julie", "passager", "terreur", "mains")], c="gros:julie", mv="choc", o=dict(VN, arret=1), son=["frappe"]),
  L("Sur le siège, il a laissé un mot : « Merci pour le trajet. »", "fond", [], x=[X("lettre", titre="", txt=["Merci", "pour le trajet."])], c="insert", o=dict(couleur="#0a0a10"), son=["plume"]),
  L("Marc démarre en trombe. Ses mains tremblent.", "voiture", [A("cond", "conducteur", "peur", "tremble")], c="moyen:cond", o=dict(VN, vitesse=34), son=["klaxon"]),
  L("Il murmure : « Ma cicatrice ? Un accident de <b>cuisine</b>. »", "voiture", [A("cond", "conducteur", "peur", "parle")], c="gros:cond", o=dict(VN, vitesse=34)),
  L("Au loin, sous les néons de la station, une silhouette les regarde partir.", "parking", [A("tiers", "b2", "neutre")], c="large:0", mv="av", fx=["sombre"], son=["souffle"]),
], fin=FIN))

# ---------- 42. Le colis piégé ----------
kevin = P3("brune", "noir", "court", 0xe8b020, 0x2a2a3a, "tshirt", casquetteCoul=0xe8b020)
comm = P3("rosee", "gris", "court", 0x2a3a5a, 0x2a2a3a, "costume", face="moustache")
COL = X("colis", k=1.0)
HISTOIRES.append(H("42", "Le colis piégé", "thriller", dict(liv=kevin, comm=comm), [
  L("Ce colis fait <b>tic-tac</b>. Et le livreur n'a pas le droit de s'arrêter.", "fond", [], x=[COL], c="insert", mv="av", o=dict(couleur="#14100a"), son=["tic", ("tic", .5), ("tic", 1), ("tic", 1.5)]),
  L("Kevin, livreur. Une course de plus. Livraison en moins d'une heure.", "rueJour", [A("liv", "trottoir", "neutre", "tient", obj="c")], x=[X("colis", id="c", k=.7)], c="moyen:liv", son=["klaxon"]),
  L("Soudain, le carton se met à faire <b>tic-tac</b>.", "rueJour", [A("liv", "trottoir", "surpris", "tient", obj="c")], x=[X("colis", id="c", k=.7)], c="gros:liv", son=["tic", ("tic", .5), ("tic", 1)]),
  L("Une voix dans son oreillette : « Si tu t'arrêtes, le colis <b>explose</b>. »", "rueJour", [A("liv", "trottoir", "terreur", "tient", obj="c")], x=[X("colis", id="c", k=.7)], c="tgros:liv", mv="choc", son=["glitch"]),
  L("Il traverse la ville. Il slalome. Il grille trois feux rouges.", "rueJour", [A("liv", "route", "peur", "court", obj="c")], x=[X("colis", id="c", k=.7)], c="large:1", son=["klaxon", ("klaxon", .6), ("sifflet", 1.2)]),
  L("Chaque fois qu'il ralentit, le tic-tac <b>accélère</b>.", "fond", [], x=[COL], c="insert", mv="choc", o=dict(couleur="#14100a"), son=["tic", ("tic", .25), ("tic", .5), ("tic", .75), ("tic", 1), ("tic", 1.2)]),
  L("Adresse finale : un <b>commissariat</b>.", "rueJour", [A("liv", "passage", "determine", "court", obj="c")], x=[X("colis", id="c", k=.7)], c="moyen:liv", son=["sifflet"], g=["COMMISSARIAT", "rouge", .3]),
  L("Il entre en courant. Il pose le colis sur le comptoir.", "bureau", [A("liv", "porte", "peur")], x=[X("colis", at=[1.6, .78, -.4], k=.7)], c="moyen:liv", son=["porte"]),
  L("Les policiers se jettent au sol.", "bureau", [A("comm", "centre", "terreur", "visage")], c="gros:comm", mv="choc", son=["frappe"]),
  L("Le colis s'ouvre…", "fond", [], x=[COL], c="insert", mv="av", o=dict(couleur="#14100a"), son=["grince"]),
  L("Dedans : un réveil, un gâteau… et un mot.", "fond", [], x=[X("lettre", titre="Joyeux anniversaire, papa !", txt=["", "Surprise !", "Léo"])], c="insert", mv="choc", o=dict(couleur="#14100a"), son=["fanfare"]),
  L("Le commissaire se relève. Rouge de honte.", "bureau", [A("comm", "centre", "triste")], c="gros:comm", son=["trombone"]),
  L("C'est son fils. Il voulait lui faire une <b>surprise</b>. Avec un vrai suspense.", "bureau", [A("comm", "centre", "fatigue", "visage")], c="moyen:comm"),
  L("Le livreur s'assoit par terre. Il respire enfin.", "bureau", [A("liv", "poste2", "fatigue")], c="moyen:liv", son=["souffle"]),
  L("« Je prends ma <b>journée</b>. »", "bureau", [A("liv", "poste2", "fatigue", "parle")], c="gros:liv", son=["trombone"]),
], fin=FIN))

# ---------- 43. La chambre 214 ----------
sofia = P3("mate", "noir", "chignon", 0x2a2a3a, 0x2a2a3a, "costume", face="fille")
direct = P3("rosee", "gris", "court", 0x3a3a44, 0x2a2a3a, "costume", face="moustache")
HOT = dict(style="immeuble", etage="2", numeros=["212", "213", "214", "215", "216", "217", "218", "219", "220", "221"])
HISTOIRES.append(H("43", "La chambre 214", "thriller", dict(recep=sofia, dir=direct), [
  L("Dans cet hôtel, la chambre <b>214</b> est réservée chaque nuit. Sous un faux nom.", "couloir", [], c="large:0", mv="av", o=HOT, son=["tic"]),
  L("Personne n'y entre jamais. Pourtant, chaque matin, le lit est défait.", "chambreG", [], c="large:0", o=dict(drap=1)),
  L("Sofia, la réceptionniste, veut comprendre.", "salle", [A("recep", "derriere", "determine")], c="moyen:recep"),
  L("Une nuit, elle se cache dans le placard de la 214.", "chambreG", [A("recep", "placard", "peur")], c="moyen:recep", o=dict(nuit=1, placard=1), son=["grince"]),
  L("2 heures du matin. La porte s'ouvre.", "couloir", [A("dir", "debut", "neutre", "marche", va="porte1")], c="large:0", o=dict(HOT, eteint=0), son=["pas"], g=["2 H 00", "", .2]),
  L("C'est le <b>directeur</b> de l'hôtel.", "chambreG", [A("dir", "porte", "fatigue")], c="gros:dir", mv="choc", o=NUIT, son=["frappe"]),
  L("Épuisé, il s'allonge tout habillé.", "chambreG", [A("dir", "litCouche", "fatigue")], c="moyen:dir", o=NUIT, son=["souffle"]),
  L("Il appelle quelqu'un. Sa voix tremble.", "chambreG", [A("dir", "litAssis", "triste", "tient", obj="t")], x=[TEL(id="t", appel="Maman")], c="gros:dir", o=NUIT),
  L("« Je n'y arrive plus. Je fais <b>semblant</b> depuis des années. »", "chambreG", [A("dir", "litAssis", "pleure", "parle")], c="tgros:dir", o=NUIT),
  L("Le placard grince. Sofia sort.", "chambreG", [A("recep", "placard", "peur")], c="moyen:recep", o=dict(nuit=1, placard=1), son=["grince"]),
  L("Il sursaute. Ils se regardent. Longtemps.", "chambreG", [A("dir", "litAssis", "surpris", r="vers:recep"), A("recep", "centre", "peur", r="vers:dir")], c="deux:dir:recep", o=NUIT),
  L("Elle ne dit rien. Elle s'assoit à côté de lui.", "chambreG", [A("recep", "bord", "triste"), A("dir", "litAssis", "triste")], c="deux:recep:dir", o=NUIT),
  L("Et elle l'écoute. Jusqu'au <b>matin</b>.", "chambreG", [A("recep", "bord", "neutre"), A("dir", "litAssis", "triste", "parle")], c="large:0", son=["oiseaux"]),
  L("Le lendemain, une affiche apparaît dans le hall.", "salle", [A("recep", "derriere", "sourire")], c="large:0"),
  L("<b>« Besoin de parler ? Bureau ouvert à tous. »</b>", "fond", [], x=[X("contrat", titre="BESOIN DE PARLER ?", txt=["Bureau du directeur", "Ouvert à tous", "Jour et nuit"])], c="insert", mv="av", o=dict(couleur="#1a1612"), son=["lumiere"]),
  L("Depuis, la chambre 214 n'est plus jamais réservée.", "couloir", [], c="large:1", o=HOT, son=["tic"]),
], fin=FIN))

# ---------- 44. Le jeu télévisé ----------
cand = P3("rosee", "chatain", "meche", 0x3a6ab0, 0x2a2a3a, "costume")
pres = P3("claire", "blond", "gomina", 0xc83a8a, 0x1a1a24, "costume")
yanis = P3("brune", "noir", "court", 0x5a8a3a, 0x2a2a3a, "sweat", face="barbe")
HISTOIRES.append(H("44", "Le jeu télévisé", "thriller", dict(cand=cand, pres=pres, yanis=yanis), [
  L("Dix questions sur sa propre vie. Pour <b>un million</b>.", "studio", [A("cand", "scene", "sourire")], c="large:0", o=dict(ecran="1 000 000 €"), son=["fanfare", ("applaudir", .5)]),
  L("Les premières questions sont faciles. Son prénom. Sa ville. Son premier chien.", "studio", [A("pres", "scene2", "sourire", "parle", r="vers:cand"), A("cand", "scene3", "rire", r="vers:pres")], c="deux:pres:cand", o=dict(ecran="QUESTION 1"), son=["ding"]),
  L("Huit bonnes réponses. Le public est debout.", "studio", [A("cand", "scene3", "rire", "bras")], c="contre:cand", o=dict(ecran="8 / 10"), son=["applaudir", ("fouleRire", .5)]),
  L("Question neuf.", "studio", [A("pres", "scene2", "moque", "parle")], c="gros:pres", o=dict(ecran="QUESTION 9"), son=["gong"]),
  L("« Qu'avez-vous fait le <b>3 août 2009</b> ? »", "studio", [A("pres", "scene2", "moque", "parle")], c="tgros:pres", mv="choc", o=dict(ecran="3 AOÛT 2009"), son=["frappe"]),
  L("Il pâlit. « Vous avez dix secondes. »", "studio", [A("cand", "scene3", "peur")], c="gros:cand", o=dict(ecran="10", ecranC="#ff4040"), son=["tic", ("tic", .5), ("tic", 1), ("tic", 1.5)]),
  L("Il pourrait mentir. Personne ne saurait.", "studio", [A("cand", "scene3", "peur", "tremble")], c="orbite:cand", o=dict(ecran="5", ecranC="#ff4040"), son=["tic", ("tic", .5), ("tic", 1)]),
  L("Alors il avoue. Ce jour-là, il a laissé tomber son meilleur ami. <b>Yanis</b>.", "studio", [A("cand", "scene3", "pleure", "parle")], c="gros:cand", o=dict(ecran="…")),
  L("Le public se tait.", "studio", [], c="large:1", o=dict(ecran="…"), son=["souffle"]),
  L("Le rideau s'ouvre. Yanis apparaît sur le plateau.", "studio", [A("yanis", "cote", "neutre", "marche", va="scene")], c="moyen:yanis", o=dict(ecran="…"), son=["montee"]),
  L("« Je ne voulais pas l'argent. Je voulais juste que tu le <b>dises</b>. »", "studio", [A("yanis", "scene", "triste", "parle")], c="gros:yanis", o=dict(ecran="…")),
  L("Le candidat a perdu le million.", "studio", [A("cand", "scene3", "triste")], c="moyen:cand", o=dict(ecran="0 €", ecranC="#ff4040"), son=["trombone"]),
  L("Mais il serre Yanis dans ses bras. Et le public se lève.", "studio", [A("cand", "scene3", "pleure", "bras", r="vers:yanis"), A("yanis", "scene2", "sourire", "bras", r="vers:cand")], c="deux:cand:yanis", o=dict(ecran="♥"), son=["applaudir"]),
  L("Ce soir-là, ils sortent du studio ensemble.", "rueNuit", [A("cand", "trottoir", "sourire", "marche"), A("yanis", "trottoir2", "rire", "marche")], c="large:0"),
  L("Comme quand ils avaient <b>quinze ans</b>.", "rueNuit", [A("cand", "trottoir", "rire", "rit"), A("yanis", "trottoir2", "rire", "rit")], c="deux:cand:yanis", son=["rire"]),
], fin=FIN))

# ---------- 45. Le chien de la gare ----------
biscotte = ANIMAL("chien", k=1.1)
fillette = enfant(peau="noire", cheveux="noir", coiffure="couettes", haut=0xe85a8a, face="fille")
contr = P3("rosee", "gris", "court", 0x2a3a6a, 0x2a2a3a, "costume", face="moustache", casquetteCoul=0x2a3a6a)
voy1 = P3("mate", "brun", "court", 0x8a5a3a, 0x2a2a3a, "manteau")
voy2 = P3("claire", "blond", "long", 0x3a8a6a, 0x2a2a3a, "manteau", face="fille")
GS = dict(soir=1, heure=[18, 12], panneau="18 H 12")
HISTOIRES.append(H("45", "Le chien de la gare", "emotion", dict(chien=biscotte, fille=fillette, contr=contr, v1=voy1, v2=voy2), [
  L("Chaque soir à <b>18 h 12</b>, ce chien attend un train. Depuis deux ans.", "gare", [A("chien", "quai", "neutre")], c="large:0", o=GS, son=["cloche"]),
  L("Il s'appelle Biscotte. Il attend son maître.", "gare", [A("chien", "quai", "neutre")], c="gros:chien", o=GS),
  L("Son maître ne reviendra pas. Il est mort il y a deux ans.", "gare", [A("chien", "quai", "triste")], c="large:3", o=GS, fx=["sepia"]),
  L("Mais chaque soir, Biscotte revient. Et il regarde les <b>portes</b>.", "gare", [A("chien", "bord", "neutre")], c="moyen:chien", o=dict(GS, train=[0, 1, 0, .8]), son=["sifflet"]),
  L("Les voyageurs s'habituent à lui.", "gare", [A("chien", "quai", "neutre"), A("v1", "centre", "sourire")], c="large:1", o=GS),
  L("Une petite fille lui apporte des biscuits.", "gare", [A("fille", "quai2", "sourire", "tient", r="vers:chien"), A("chien", "quai", "content", r="vers:fille")], c="deux:fille:chien", o=GS),
  L("Un contrôleur lui garde un vieux coussin.", "gare", [A("contr", "horloge", "sourire")], c="moyen:contr", o=GS),
  L("Un hiver, Biscotte tombe <b>malade</b>.", "gare", [A("chien", "quai", "ferme")], c="moyen:chien", o=dict(GS, nuit=1), fx=["neige"], son=["souffle"]),
  L("Toute la gare se mobilise. Collecte. Vétérinaire. Couvertures.", "gare", [A("fille", "quai2", "triste"), A("contr", "centre", "determine", "parle")], c="deux:fille:contr", o=dict(GS, nuit=1), fx=["neige"]),
  L("Trois semaines plus tard, il va mieux.", "gare", [A("chien", "quai", "content")], c="gros:chien", o=GS, son=["aboie"]),
  L("Et ce soir-là, il retourne sur le quai. À <b>18 h 12</b>.", "gare", [A("chien", "quai", "neutre")], c="large:0", o=GS, g=["18 H 12", "", .3]),
  L("Le train arrive. Les portes s'ouvrent.", "gare", [A("chien", "bord", "neutre")], c="large:2", o=dict(GS, train=[0, 1, 0, .7]), son=["sifflet", ("porte", 1.2)]),
  L("Des dizaines de voyageurs descendent…", "gare", [A("v1", "porte", "sourire", "marche", va="quai2"), A("v2", "bord", "sourire")], c="moyen:v1", o=dict(GS, train=1), son=["pas"]),
  L("… et s'accroupissent tous pour lui dire <b>bonjour</b>.", "gare", [A("chien", "quai", "content"), A("fille", "quai2", "sourire", "penche"), A("v2", "bord", "sourire", "penche"), A("contr", "centre", "sourire")], c="large:0", o=dict(GS, train=1), son=["rire"]),
  L("Pour la première fois depuis deux ans, il ne regarde plus les portes.", "gare", [A("chien", "quai", "content")], c="gros:chien", o=dict(GS, train=1)),
  L("Il regarde <b>ceux qui sont là</b>.", "gare", [A("chien", "quai", "content", r="vers:fille"), A("fille", "quai2", "sourire", "bras", r="vers:chien")], c="deux:fille:chien", o=dict(GS, train=1), son=["lumiere"]),
], fin=FIN))

# ---------- 46. La voix sur le répondeur ----------
mehdi = P3("metisse", "noir", "court", 0x3a4a6a, 0x2a2a3a, "sweat", face="barbe")
odette = vieux(peau="claire", coiffure="chignon", haut=0x8a6a9a, type="robe")
SM = dict(soir=1, lampe=.7)
HISTOIRES.append(H("46", "La voix sur le répondeur", "emotion", dict(mehdi=mehdi, dame=odette), [
  L("Chaque soir, il appelait sa mère. Même après sa <b>mort</b>.", "salonG", [A("mehdi", "canape", "triste", "tient", obj="t")], x=[TEL(id="t", appel="Maman")], c="moyen:mehdi", o=SM, son=["vibreur"]),
  L("Depuis le décès de sa mère, Mehdi compose son ancien numéro.", "salonG", [A("mehdi", "canape", "triste", "tient", obj="t")], x=[TEL(id="t", appel="Maman")], c="gros:mehdi", o=SM),
  L("Juste pour entendre sa voix. Sur le répondeur.", "fond", [], x=[TEL(heure="Maman", txt="Messagerie")], c="insert", mv="av", o=dict(couleur="#14101a"), son=["bip"]),
  L("« Bonjour, c'est Samia. Laissez-moi un message. » Il ne dit rien. Il raccroche.", "salonG", [A("mehdi", "canape", "pleure")], c="gros:mehdi", o=SM),
  L("Un soir, quelqu'un <b>décroche</b>.", "fond", [], x=[TEL(heure="Maman", txt="Appel en cours…")], c="insert", mv="choc", o=dict(couleur="#14101a"), son=["frappe"]),
  L("Une inconnue. « Allô ? » Le numéro a été réattribué.", "cuisineG", [A("dame", "plan", "surpris", "tient", obj="t")], x=[TEL(id="t", txt="Allô ?")], c="gros:dame", o=SM),
  L("Mehdi bégaie. S'excuse. Raccroche.", "salonG", [A("mehdi", "canape", "pleure", "visage")], c="moyen:mehdi", o=SM),
  L("Le lendemain, il rappelle. Sans y croire.", "fond", [], x=[TEL(heure="Maman", txt="Messagerie")], c="insert", o=dict(couleur="#14101a"), son=["bip"]),
  L("La femme a compris. Elle a enregistré une nouvelle annonce.", "cuisineG", [A("dame", "plan", "sourire", "tient", obj="t")], x=[TEL(id="t", txt="Enregistrement…")], c="moyen:dame", o=SM),
  L("« Bonjour Mehdi. Ta maman serait <b>fière</b> de toi. »", "salonG", [A("mehdi", "canape", "pleure", "tient", obj="t")], x=[TEL(id="t", txt="♥")], c="tgros:mehdi", o=SM, son=["coeur"]),
  L("Il rappelle le lendemain. Et le surlendemain. Ils finissent par discuter.", "salonG", [A("mehdi", "canape", "sourire", "tient", obj="t")], x=[TEL(id="t", appel="Odette")], c="moyen:mehdi", o=SM, son=["rire"]),
  L("Elle s'appelle Odette. Elle a 70 ans. Elle vit seule.", "cuisineG", [A("dame", "table", "triste")], c="moyen:dame", o=SM),
  L("Ses enfants ne l'appellent <b>jamais</b>.", "cuisineG", [A("dame", "table", "triste")], c="gros:dame", o=SM),
  L("Le dimanche suivant, Mehdi sonne chez elle. Avec un gâteau.", "jardin", [A("mehdi", "seuil", "sourire", "tient", obj="g")], x=[X("colis", id="g", k=.5)], c="moyen:mehdi", son=["cloche"]),
  L("Elle ouvre. Elle l'attendait déjà.", "jardin", [A("dame", "paillasson", "sourire", r="vers:mehdi"), A("mehdi", "seuil", "sourire", r="vers:dame")], c="deux:dame:mehdi"),
  L("Sur la table, il y a <b>deux tasses</b>.", "cuisineG", [A("dame", "table", "sourire"), A("mehdi", "centre", "sourire")], c="large:0", son=["lumiere"]),
], fin=FIN))

# ---------- 47. Le dernier match ----------
gardien = vieux(peau="rosee", coiffure="court", haut=0x2a8a3a, type="tshirt", face="moustache")
noe = enfant(peau="mate", cheveux="brun", coiffure="meche", haut=0x3a5ac8)
ST = dict(soir=1)
HISTOIRES.append(H("47", "Le dernier match", "emotion", dict(vieux=gardien, gamin=noe), [
  L("À 67 ans, ce gardien rejoue un <b>dernier match</b>.", "stade", [A("vieux", "but", "sourire")], c="large:1", o=ST, son=["sifflet"]),
  L("Il gardait les buts du village. À la retraite depuis vingt ans.", "stade", [A("vieux", "but", "neutre")], c="moyen:vieux", o=ST),
  L("Les jeunes se moquent de ses genoux. Et de son vieux maillot.", "stade", [A("vieux", "but", "triste")], c="gros:vieux", o=ST, son=["fouleRire"]),
  L("Dernière minute. Deux à un pour l'adversaire. <b>Penalty</b>.", "stade", [A("vieux", "but", "determine")], c="large:1", o=ST, son=["sifflet"], g=["2 - 1", "", .2]),
  L("Tout le stade retient son souffle.", "stade", [], c="large:0", o=ST, son=["coeur", ("coeur", .7)]),
  L("Le tireur s'élance. Le vieux gardien <b>plonge</b>…", "stade", [A("vieux", "but", "determine", "saute")], c="contre:vieux", mv="choc", o=ST, son=["coup"]),
  L("… et il arrête le ballon !", "stade", [A("vieux", "but", "rire", "tient", obj="b")], x=[X("ballon", id="b")], c="gros:vieux", mv="choc", o=dict(ST, joie=1), son=["applaudir"]),
  L("Mais au lieu de dégager, il <b>court</b>.", "stade", [A("vieux", "but", "colere", "court", va="terrain", obj="b")], x=[X("ballon", id="b")], c="moyen:vieux", o=dict(ST, joie=1)),
  L("Ses genoux craquent. Le public hurle.", "stade", [A("vieux", "terrain", "colere", "court", obj="b")], x=[X("ballon", id="b")], c="gros:vieux", o=dict(ST, joie=1), son=["craquement", ("fouleRire", .3)]),
  L("Il passe le ballon au petit Noé. Douze ans. Il ne l'a jamais touché de la saison.", "stade", [A("gamin", "terrain2", "surpris", "tient", obj="b")], x=[X("ballon", id="b")], c="moyen:gamin", o=dict(ST, joie=1)),
  L("Le gamin ferme les yeux. Et il tire.", "stade", [A("gamin", "terrain2", "determine", "frappe")], c="contre:gamin", o=ST, son=["coup"]),
  L("<b>But !</b>", "stade", [A("gamin", "terrain2", "rire", "saute")], c="large:1", mv="choc", o=dict(ST, joie=1), fx=["confettis"], son=["fanfare", ("applaudir", .2)], g=["BUT !", "", .1]),
  L("Deux partout. Le stade explose.", "stade", [A("gamin", "terrain2", "rire", "saute")], c="large:0", o=dict(ST, joie=1), son=["fouleRire", "applaudir"]),
  L("Le vieux gardien s'allonge dans l'herbe. À bout de souffle.", "stade", [A("vieux", "terrain", "fatigue")], c="plongee:vieux", o=dict(ST, joie=1), son=["souffle"]),
  L("« Maintenant, je peux vraiment prendre ma <b>retraite</b>. »", "stade", [A("vieux", "terrain", "rire", "parle")], c="gros:vieux", o=dict(ST, joie=1), son=["rire"]),
], fin=FIN))

# ---------- 48. Les lettres sous la porte ----------
huguette = vieux(peau="rosee", coiffure="chignons", haut=0x6a8ac8, type="robe")
tom = enfant(peau="claire", cheveux="chatain", coiffure="meche", haut=0xe86a3a)
CI = dict(style="immeuble", etage="3")
SH = dict(soir=1, lampe=.7)
HISTOIRES.append(H("48", "Les lettres sous la porte", "emotion", dict(mamie=huguette, enf=tom), [
  L("Chaque semaine, une lettre <b>sans signature</b> glisse sous sa porte.", "fond", [], x=[X("enveloppe", titre="Pour vous", txt=["", "♥"])], c="insert", mv="av", o=dict(couleur="#1a1612"), son=["plume"]),
  L("Huguette a 81 ans. Elle ne sort presque plus.", "salonG", [A("mamie", "canape", "triste")], c="moyen:mamie", o=SH, son=["tic"]),
  L("Un matin, une enveloppe. Dedans : un dessin. Un soleil. Une blague.", "fond", [], x=[X("lettre", titre="☀", txt=["Que fait un crocodile", "quand il rencontre", "une superbe femelle ?", "Il Lacoste !"])], c="insert", o=dict(couleur="#1a1612")),
  L("La semaine d'après, une autre. Puis une autre.", "fond", [], x=[X("lettre", titre="Bonjour madame !", txt=["Il fait beau.", "Sortez un peu !"])], c="insert", mv="av", o=dict(couleur="#1a1612"), son=["plume"]),
  L("Elle les garde toutes dans une boîte à biscuits.", "salonG", [A("mamie", "canape", "sourire", "lit", obj="l")], x=[X("lettre", id="l", titre="☀", txt=["…"])], c="gros:mamie", o=SH),
  L("Grâce à elles, elle recommence à sortir. À parler aux voisins.", "rueJour", [A("mamie", "trottoir", "sourire", "marche", va="passage")], c="large:0", son=["oiseaux"]),
  L("Mais elle veut savoir. <b>Qui ?</b>", "salonG", [A("mamie", "centre", "moque")], c="gros:mamie", o=SH),
  L("Le facteur ? La boulangère ? Le voisin du dessus ?", "salonG", [A("mamie", "centre", "moque", "pointe")], c="orbite:mamie", o=SH),
  L("Un mardi, elle guette derrière sa porte.", "couloir", [A("mamie", "seuil1", "determine")], c="moyen:mamie", o=dict(CI, ouvre=[.2, .2])),
  L("Un petit garçon de huit ans glisse une lettre.", "couloir", [A("enf", "porte1", "surpris", "penche")], c="moyen:enf", o=CI, son=["plume"]),
  L("« Pourquoi tu fais ça ? »", "couloir", [A("mamie", "seuil1", "surpris", "parle", r="vers:enf"), A("enf", "porte1", "peur", r="vers:mamie")], c="deux:mamie:enf", o=dict(CI, ouvre=[1, 1])),
  L("« Maman dit que vous êtes seule. Moi aussi, à l'école, je suis seul. »", "couloir", [A("enf", "porte1", "triste", "parle")], c="gros:enf", o=dict(CI, ouvre=[1, 1])),
  L("« Je me suis dit qu'on pouvait être seuls… <b>ensemble</b>. »", "couloir", [A("enf", "porte1", "sourire", "parle")], c="tgros:enf", o=dict(CI, ouvre=[1, 1]), son=["coeur"]),
  L("Le lendemain, il y a une lettre sous la porte du petit garçon.", "couloir", [], c="large:1", o=CI, son=["plume"]),
  L("Écrite par <b>elle</b>.", "fond", [], x=[X("lettre", titre="Pour mon ami", txt=["Merci.", "Goûter chez moi mardi ?", "Huguette"])], c="insert", mv="av", o=dict(couleur="#1a1612"), son=["lumiere"]),
], fin=FIN))

# ---------- 49. Le tatouage ----------
tat = P3("claire", "noir", "pics", 0x1a1a1a, 0x2a2a3a, "tshirt", face="barbe")
cli = vieux(peau="rosee", coiffure="court", haut=0x6a3a5a, type="manteau", cheveux="blanc")
HISTOIRES.append(H("49", "Le tatouage", "emotion", dict(tat=tat, cli=cli), [
  L("Elle a 92 ans. Et elle veut un <b>tatouage</b>.", "boutique", [A("cli", "client", "sourire")], c="gros:cli", o=dict(type="tatoueur"), son=["ding"]),
  L("Le tatoueur croit à une blague. Elle est très sérieuse.", "boutique", [A("tat", "derriere", "surpris", r="vers:cli"), A("cli", "client", "sourire", r="vers:tat")], c="deux:tat:cli", o=dict(type="tatoueur"), son=["rire"]),
  L("Elle relève sa manche. Sur son bras, un vieux numéro. Presque effacé.", "boutique", [A("cli", "client", "neutre", "leve")], c="moyen:cli", o=dict(type="tatoueur")),
  L("Elle veut un nouveau numéro. Juste à côté.", "boutique", [A("cli", "client", "neutre", "parle")], c="gros:cli", o=dict(type="tatoueur")),
  L("Il recule. Il a compris d'où vient le premier. Il <b>refuse</b>.", "boutique", [A("tat", "derriere", "surpris", "recule")], c="gros:tat", o=dict(type="tatoueur"), mv="choc", son=["frappe"]),
  L("Elle explique, calmement. Le premier lui a été <b>imposé</b>. Elle avait douze ans.", "boutique", [A("cli", "client", "triste", "parle")], c="tgros:cli", o=dict(type="tatoueur")),
  L("Le second, c'est une date. Son arrière-petite-fille. Née ce matin.", "boutique", [A("cli", "client", "sourire", "parle")], c="gros:cli", o=dict(type="tatoueur"), son=["lumiere"]),
  L("« Celui-là, c'est moi qui le <b>choisis</b>. »", "boutique", [A("cli", "client", "sourire", "parle")], c="tgros:cli", o=dict(type="tatoueur")),
  L("Le tatoueur prend sa machine. Ses mains tremblent.", "boutique", [A("tat", "derriere", "triste", "tient", "tremble")], c="moyen:tat", o=dict(type="tatoueur"), son=["bourdon"]),
  L("Pendant une heure, elle lui raconte sa vie. Sans haine. Avec des blagues.", "boutique", [A("cli", "client", "rire", "parle"), A("tat", "derriere", "triste")], c="deux:cli:tat", o=dict(type="tatoueur"), son=["rire"]),
  L("Quand il a fini, il pose sa machine.", "boutique", [A("tat", "derriere", "triste")], c="gros:tat", o=dict(type="tatoueur")),
  L("Il refuse son argent. « Ce tatouage-là, c'est un <b>honneur</b>. »", "boutique", [A("tat", "derriere", "sourire", "parle")], c="gros:tat", o=dict(type="tatoueur"), son=["coeur"]),
  L("Dehors, elle regarde ses deux numéros.", "rueJour", [A("cli", "trottoir", "sourire", "leve")], c="moyen:cli", son=["oiseaux"]),
  L("Le passé… et tout ce qu'elle a construit <b>malgré lui</b>.", "rueJour", [A("cli", "trottoir", "sourire")], c="gros:cli", mv="av", son=["lumiere"]),
], fin=FIN))

# ---------- 50. Le dernier jour de l'école ----------
inst = vieux(peau="rosee", coiffure="chignon", haut=0x8a3a4a, type="manteau", lunettes=True)
el1 = enfant(peau="brune", cheveux="noir", coiffure="couettes", haut=0xe8b030, face="fille")
el2 = enfant(peau="claire", cheveux="roux", coiffure="meche", haut=0x3a8ac8)
a1 = P3("mate", "brun", "court", 0xf0f0f0, 0x2a2a3a, "manteau", face="barbe")
a2 = P3("rosee", "blond", "long", 0xc85a3a, 0x2a2a3a, "manteau", face="fille")
a3 = vieux(peau="brune", coiffure="court", haut=0x5a6a3a, type="manteau", face="moustache")
ARD = lambda *t, **o: X("ardoise", txt=list(t), **o)
FOULE = lambda e="sourire", *g: [A("a1", "g1", e, *g), A("a2", "g2", e, *g), A("a3", "g3", e, *g), A("el1", "g5", e, *g), A("el2", "g6", e, *g)]
HISTOIRES.append(H("50", "Le dernier jour de l'école", "emotion", dict(inst=inst, el1=el1, el2=el2, a1=a1, a2=a2, a3=a3), [
  L("Quarante ans dans la même école. Et pour son dernier jour… une <b>surprise</b>.", "cour", [A("inst", "inst", "sourire")], c="large:3", mv="av", son=["oiseaux"]),
  L("Madame Leroy prend sa retraite aujourd'hui.", "ecole", [A("inst", "prof", "sourire")], c="moyen:inst", son=["craie"]),
  L("Elle croit partir dans l'indifférence. Comme tout le monde.", "ecole", [A("inst", "prof", "triste")], c="gros:inst"),
  L("Ce jour-là, la classe est étrangement <b>calme</b>.", "ecole", [A("el1", "eleve2", "sourire"), A("el2", "eleve3", "sourire")], c="large:0", son=["tic"]),
  L("Les élèves lui demandent de les suivre dans la cour.", "ecole", [A("el2", "eleve3", "sourire", "pointe")], c="moyen:el2"),
  L("Dans la cour : quarante ans d'<b>anciens élèves</b>.", "cour", FOULE() + [A("inst", "inst", "surpris")], c="large:0", mv="choc", son=["applaudir"]),
  L("Des médecins. Des boulangers. Des parents. Des grands-parents.", "cour", FOULE("sourire", "salue"), c="large:1"),
  L("Chacun tient une ardoise. La phrase qu'elle lui a dite, un jour.", "cour", [A("a1", "g2", "sourire", "tient", obj="ar")], x=[ARD("Merci !", id="ar")], c="moyen:a1"),
  L("« Les fautes, c'est la preuve que tu <b>essaies</b>. »", "fond", [], x=[ARD("Les fautes,", "c'est la preuve", "que tu essaies.")], c="insert", o=dict(couleur="#1a1612"), son=["craie"]),
  L("« Ton dessin, je le garde. »", "fond", [], x=[ARD("Ton dessin,", "je le garde.")], c="insert", mv="av", o=dict(couleur="#1a1612"), son=["craie"]),
  L("« Tu n'es pas nul. Tu es <b>pas encore</b>. »", "fond", [], x=[ARD("Tu n'es pas nul.", "Tu es", "pas encore.")], c="insert", o=dict(couleur="#1a1612"), son=["craie"]),
  L("Elle ne peut plus parler.", "cour", [A("inst", "inst", "pleure")], c="gros:inst", son=["coeur"]),
  L("Elle sonne la cloche. Une dernière fois.", "cour", [A("inst", "cloche", "pleure", "leve")], c="moyen:inst", o=dict(sonne=1), son=["cloche", ("cloche", .6)]),
  L("Et tous ses élèves, petits et grands, se rangent en silence.", "cour", FOULE("sourire", "marche"), c="large:0", son=["pas"]),
  L("Deux par deux. <b>Comme autrefois</b>.", "cour", FOULE("sourire") + [A("inst", "inst", "sourire")], c="large:1", son=["lumiere"]),
], fin=FIN))
