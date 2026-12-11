from _outils import *

HISTOIRES = []

# 1. Le dernier passager
lea = perso("claire", "brun", "long", ("veste", "#7a2e3a", "#e8e0d8"), ("#7a2e3a", "#2a2a3a"))
chauf = perso("rosee", "gris", "court", ("uniforme", "#2a3a5a", "#d8d2c4"), casquette="#1a2a4a")
chaufSV = dict(chauf, sansVisage=True)
B = dict(nuit=1)
HISTOIRES.append(H("01", "Le dernier passager", "horreur", dict(lea=lea, chauf=chauf, sv=chaufSV), [
  P("Léa prend le <b>dernier bus</b> de nuit.", "bus", por("lea", 540, 1150, 1.45, "neutre", regard=[-.6, 0]), d=dict(B, compteur="1 / 40"), son=["souffle"]),
  P("Elle est seule. Juste elle et le chauffeur.", "bus", por("chauf", 540, 830, .5, dos=True), por("lea", 860, 1250, 1.15, "neutre", regard=[-1, -.3]), d=dict(B, compteur="1 / 40"), cam=zoom(1, 1.08, 540, 900)),
  P("À chaque arrêt, les portes s'ouvrent… mais <b>personne</b> ne monte.", "bus", por("lea", 540, 1150, 1.45, "surpris", regard=[1, 0]), d=dict(B, compteur="3 / 40", vacille=1), son=["grince", ("grince", 2.2)]),
  P("Pourtant, le compteur de passagers <b>augmente</b>.", "fond", led("12 / 40", 540, 820, 640, 230, "#ffb020"), d=dict(couleur="#05060a"), cam=zoom(1, 1.25, 540, 820), son=["bip", ("bip", .8), ("bip", 1.6)]),
  P("Elle sent un poids s'asseoir à côté d'elle.", "bus", por("lea", 420, 1150, 1.45, "peur", regard=[1, 0]), d=dict(B, compteur="27 / 40", vacille=1), fx=["sombre"], son=["souffle", "coeur"]),
  P("Puis un <b>souffle froid</b> contre son oreille.", "bus", por("lea", 540, 1100, 1.6, "terreur", regard=[1, -.2], tremble=3), d=dict(B, compteur="33 / 40"), cam=zoom(1.2, 1.45, 540, 1040), fx=["froid"], son=["chuchote"]),
  P("<i>« Arrêtez le bus ! »</i>", "bus", por("lea", 540, 1150, 1.5, "terreur", parle=True, mains="visage"), cl="dlg", d=dict(B, compteur="38 / 40"), secoue=8, son=["whoosh"]),
  P("Le chauffeur se tourne lentement… Il n'a <b>pas de visage</b>.", "bus", por("sv", 540, 1080, 1.55, "neutre", ap=[0, .4]), d=dict(B, vacille=1), cam=zoom(1, 1.15, 540, 1000), fx=["sombre"], son=["frappe"]),
  P("<i>« Impossible. Le bus est complet. »</i>", "bus", por("sv", 540, 1060, 1.7, "neutre"), cl="voix", d=dict(B, vacille=1), cam=zoom(1.15, 1.25, 540, 1000), fx=["rouge"], son=["chuchote"]),
  P("Le compteur affiche <b>40 sur 40</b>.", "fond", led("40 / 40", 540, 820, 640, 230, "#ff3b2f"), d=dict(couleur="#0a0204"), cam=zoom(1.3, 1.1, 540, 820), son=["montee"]),
  P("Dans la vitre, elle voit enfin les autres passagers.", "bus",
    *[a("ombre", x, y, s, alpha=.75) for x, y, s in [(170, 1560, .45), (900, 1560, .45), (300, 1360, .32), (780, 1360, .32), (380, 1240, .24), (700, 1240, .24)]],
    d=dict(B, vacille=1), fx=["froid", "sombre"], son=["chuchote"]),
  P("Tous <b>trempés</b>. Tous tournés vers elle.", "bus",
    *[a("ombre", x, y, s, alpha=.9, yeux="rgba(220,240,255,.9)") for x, y, s in [(170, 1560, .45), (900, 1560, .45), (300, 1360, .32), (780, 1360, .32), (380, 1240, .24), (700, 1240, .24)]],
    d=dict(B), cam=zoom(1, 1.12, 540, 1200), fx=["pluie", "froid"], son=["montee", ("frappe", 1.6)]),
  P("Sur le panneau, la destination change.", "fond", led("TERMINUS : LÉA", 540, 820, 900, 170, "#ff3b2f"), d=dict(couleur="#0a0204"), cam=zoom(1, 1.15, 540, 820), fx=["glitch"], son=["glitch", ("frappe", .6)]),
]))

# 2. Ne regarde pas sous le lit
tom = perso("rosee", "chatain", "court", ("pull", "#3a6ab0"), age=2)
CN = dict(nuit=1)
HISTOIRES.append(H("02", "Ne regarde pas sous le lit", "horreur", dict(tom=tom), [
  P("Chaque soir, Tom vérifie sous son lit. <b>Rien.</b>", "chambreEnfant", por("tom", 540, 1150, 1.35, "neutre", regard=[0, 1]), d=CN),
  P("Et chaque soir, il entend <b>gratter</b>.", "chambreEnfant", por("tom", 540, 1150, 1.35, "peur", regard=[-.5, 1]), d=CN, son=["craquement", ("craquement", 1.4)]),
  P("Un soir, il décide de ne plus regarder.", "chambreEnfant", d=CN, cam=zoom(1, 1.1, 400, 1300), son=["souffle"]),
  P("Une petite voix murmure, sous le lit : <i>« Merci. »</i>", "chambreEnfant", d=dict(CN, mainSousLit=0), cam=zoom(1.3, 1.6, 380, 1560), cl="voix", son=["chuchote"]),
  P("<i>« Merci de quoi ? »</i>", "chambreEnfant", por("tom", 540, 1120, 1.45, "surpris", parle=True), d=CN, cl="dlg"),
  P("<i>« De ne plus regarder. Moi aussi, j'ai peur. »</i>", "chambreEnfant", d=dict(CN, mainSousLit=.6), cam=zoom(1.5, 1.7, 380, 1560), cl="voix", son=["chuchote"]),
  P("Une petite <b>main grise</b> sort de sous le lit… et tremble.", "chambreEnfant", d=dict(CN, mainSousLit=1.3), cam=zoom(1.6, 1.9, 360, 1540), fx=["froid"], son=["coeur"]),
  P("<i>« Il y a quelque chose dans ton placard. »</i>", "chambreEnfant", d=dict(CN, placard=.05), cam=zoom(1.2, 1.35, 820, 760), cl="voix", son=["chuchote"]),
  P("<i>« Ça fait des semaines que je te protège. »</i>", "chambreEnfant", por("tom", 540, 1150, 1.4, "peur", regard=[1, 0], tremble=2), d=CN, cl="voix"),
  P("La porte du placard s'ouvre… <b>toute seule</b>.", "chambreEnfant", d=dict(CN, placard=.75, yeuxPlacard=1), cam=zoom(1, 1.2, 800, 800), fx=["sombre"], son=["grince", ("montee", 1)]),
  P("La petite main serre celle de Tom.", "chambreEnfant", por("tom", 540, 1150, 1.45, "terreur"), d=dict(CN, mainSousLit=1.3, placard=1, yeuxPlacard=1), fx=["sombre"], son=["coeur"]),
  P("<i>« Cette nuit… je n'y arriverai pas seul. »</i>", "chambreEnfant", d=dict(CN, placard=1, yeuxPlacard=1), cam=zoom(1.2, 1.6, 770, 720), cl="voix", fx=["rouge"], son=["frappe"]),
]))

# 3. L'appel de 3 h 33
ines = perso("mate", "noir", "long", ("tshirt", "#8a6ab0"), ("#8a6ab0", "#6a5a90"))
double = dict(ines, yeuxNoirs=True)
HISTOIRES.append(H("03", "L'appel de 3 h 33", "horreur", dict(ines=ines, dbl=double), [
  P("3 h 33. Le téléphone d'Inès <b>sonne</b>.", "fond", obj("telephone", 540, 900, 1.6, heure="3:33", appel="Numéro inconnu"), d=dict(couleur="#06060c"), son=["sonnerie"]),
  P("Elle décroche… et entend sa <b>propre voix</b>.", "chambreEnfant", por("ines", 540, 1150, 1.45, "surpris", mains="tient"), d=dict(nuit=1, drap="#6a5a90"), son=["radio"]),
  P("<i>« Ne descends pas à la cuisine. »</i>", "fond", obj("telephone", 540, 900, 1.8, heure="3:33", sous="…"), d=dict(couleur="#06060c"), cl="voix", cam=zoom(1, 1.2, 540, 900), son=["chuchote"]),
  P("Elle raccroche. Elle a dû rêver… Mais elle a soif.", "chambreEnfant", por("ines", 540, 1150, 1.45, "neutre", regard=[-.6, 0]), d=dict(nuit=1, drap="#6a5a90")),
  P("Elle descend.", "escalierG", d=dict(lum=.35), son=[("pas", .2, 5), "grince"]),
  P("La lumière de la cuisine est <b>allumée</b>.", "cuisineG", fx=["sombre"], son=["bourdon"]),
  P("Une femme lui tourne le dos, téléphone à l'oreille.", "cuisineG", pied("dbl", 540, 1700, .85, dos=True), fx=["sombre"], cam=zoom(1, 1.1, 540, 1100)),
  P("Elle porte le <b>même pyjama</b> qu'Inès.", "cuisineG", pied("dbl", 540, 1700, .85, dos=True), por("ines", 820, 1500, 1.0, "peur", regard=[-1, 0]), fx=["sombre"]),
  P("Elle chuchote : <i>« Ne descends pas à la cuisine… »</i>", "cuisineG", por("dbl", 540, 1100, 1.5, dos=True), fx=["sombre"], cam=zoom(1, 1.15, 540, 1000), son=["chuchote"]),
  P("Puis elle se retourne.", "cuisineG", por("dbl", 540, 1100, 1.5, "mechant", ap=[.2, .5]), fx=["sombre", "rouge"], son=["frappe"], secoue=5),
  P("<i>« Trop tard. Maintenant, c'est toi qui appelles. »</i>", "cuisineG", por("dbl", 540, 1080, 1.7, "mechant", parle=True), cl="voix", fx=["rouge"], cam=zoom(1.1, 1.3, 540, 1000), son=["chuchote"]),
  P("À l'étage, son téléphone sonne <b>déjà</b>.", "escalierG", d=dict(lum=.2), fx=["sombre"], son=["sonnerie", ("frappe", 1.5)]),
]))

# 4. La poupée de la brocante
mere = perso("claire", "chatain", "carre", ("veste", "#4a6a5a", "#f2efe8"), ("#4a6a5a", "#2a2a3a"))
jade = perso("rosee", "blond", "tresses", ("pull", "#e07a9a"), ("#e07a9a", "#4a4a6a", dict(robe=1)), age=2)
vend = perso("rosee", "gris", "chignon", ("gilet", "#5a3a3a", "#d8d0c0"), age=1, lunettes=True)
HISTOIRES.append(H("04", "La poupée de la brocante", "horreur", dict(mere=mere, jade=jade, vend=vend), [
  P("Une mère achète une vieille poupée de porcelaine. <b>2 euros.</b>", "boutique", pied("mere", 330, 1700, .8, "sourire"), a("poupee", 760, 1290, .45), d=dict(type="brocante"), son=["cloche"]),
  P("La vendeuse insiste : <i>« Ne lui donnez jamais de prénom. »</i>", "boutique", por("vend", 540, 1120, 1.45, "severe", parle=True), d=dict(type="brocante"), cl="dlg"),
  P("Le soir même, la petite Jade l'appelle <b>Margot</b>.", "chambreEnfant", por("jade", 380, 1200, 1.1, "sourire", parle=True), a("poupee", 780, 1650, .6), d=dict(nuit=0, drap="#e07a9a")),
  P("Le lendemain, la poupée est assise au bout du lit.", "chambreEnfant", a("poupee", 600, 1480, .55), d=dict(nuit=0, drap="#e07a9a"), cam=zoom(1, 1.1, 500, 1300), son=["souffle"]),
  P("Le surlendemain, sur l'oreiller.", "chambreEnfant", a("poupee", 220, 1260, .5), d=dict(nuit=0, drap="#e07a9a"), cam=zoom(1.1, 1.3, 300, 1200), son=["souffle"]),
  P("Le troisième matin, Jade se réveille <b>par terre</b>…", "chambreEnfant", pied("jade", 540, 1800, .8, "peur"), d=dict(nuit=0, drap="#e07a9a"), son=["coeur"]),
  P("…et Margot est dans le lit, sous la couverture.", "chambreEnfant", a("poupee", 220, 1300, .5, expr="sourire"), d=dict(nuit=0, drap="#e07a9a"), cam=zoom(1.3, 1.6, 230, 1150), son=["frappe"]),
  P("Les parents jettent la poupée à la poubelle.", "jardin", pied("mere", 540, 1700, .85, "colere", bras="porte"), son=["porte"]),
  P("La nuit suivante, on frappe <b>trois coups</b> à la porte.", "maisonNuit", d=dict(), son=["coups3"], titres=[("TOC.", "grand", .1, 2.0)]),
  P("Sur le paillasson : Margot.", "maisonNuit", a("poupee", 540, 1650, .7), cam=zoom(1.3, 1.6, 540, 1450), son=["montee"]),
  P("Une étiquette autour du cou, écrite en lettres d'enfant…", "fond", obj("enveloppe", 540, 900, 1.3, txt="Je m'appelle Margot. J'habite ici."), d=dict(couleur="#0a0608"), cam=zoom(1, 1.15, 540, 900), fx=["rouge"], son=["frappe"]),
]))

# 5. Le miroir de l'ascenseur
karim = perso("mate", "noir", "court", ("veste", "#2a3a4a", "#e8e0d8"), ("#2a3a4a", "#1a1a22"), barbe=[40, 30, 26])
def refl(expr="neutre", **kw): return por("karim", 540, 1050, 1.25, expr, alpha=.85, **kw)
HISTOIRES.append(H("05", "Le miroir de l'ascenseur", "horreur", dict(karim=karim), [
  P("Dans l'ascenseur, Karim remarque un détail.", "ascenseur", refl(), d=dict(etage="0")),
  P("Son reflet a <b>une seconde de retard</b>.", "ascenseur", refl("neutre", entre="d"), d=dict(etage="1"), son=["bip"]),
  P("Il lève la main. Le reflet lève la main… une seconde après.", "ascenseur", refl("surpris", mains="tient", ap=[.4, .55]), d=dict(etage="2")),
  P("Le lendemain : deux secondes. Puis cinq.", "fond", led("+ 5 s", 540, 820, 520, 200, "#ff3b2f"), d=dict(couleur="#08080c"), son=["tic"]),
  P("Le cinquième jour, son reflet est déjà là. Il l'<b>attend</b>.", "ascenseur", refl("sourire"), d=dict(etage="0"), cam=zoom(1, 1.15, 540, 1000), son=["montee"]),
  P("Il sourit. Karim, lui, ne sourit pas.", "ascenseur", refl("moque"), d=dict(etage="0"), cam=zoom(1.15, 1.3, 540, 1000), fx=["froid"]),
  P("Le reflet articule sans un bruit : <i>« À mon tour. »</i>", "ascenseur", refl("mechant", parle=True), d=dict(etage="0"), cl="voix", cam=zoom(1.3, 1.5, 540, 1000), fx=["rouge"], son=["chuchote"]),
  P("Les portes se ferment.", "noir", son=["porte"], dur=2.2),
  P("Au 6ᵉ étage, Karim sort, ajuste sa veste… et rentre chez lui.", "couloir", pied("karim", 540, 1700, .85, "moque", marche=1), d=dict(style="immeuble"), son=[("pas", .2, 6)]),
  P("Dans le miroir, quelqu'un tape contre la vitre.", "ascenseur", refl("terreur", parle=True, mains="visage", tremble=4), d=dict(etage="6"), son=["coups3"], secoue=4),
  P("Il hurle. Mais <b>aucun son</b> ne sort.", "ascenseur", refl("terreur", mains="visage"), d=dict(etage="6"), cam=zoom(1.2, 1.5, 540, 1000), fx=["froid", "sombre"]),
]))

# 6. La maison qui grandit
pere = perso("claire", "brun", "court", ("pull", "#6a4a3a"), ("#6a4a3a", "#2a2a3a"), lunettes=True)
mere6 = perso("brune", "noir", "queue", ("veste", "#5a7a8a", "#f2efe8"), ("#5a7a8a", "#2a2a3a"))
HISTOIRES.append(H("06", "La maison qui grandit", "horreur", dict(pere=pere, mere=mere6), [
  P("Les Morel emménagent dans une maison de <b>trois pièces</b>.", "jardin", pied("pere", 380, 1700, .8, "sourire"), pied("mere", 700, 1700, .8, "sourire"), son=["oiseaux"]),
  P("Le premier matin, ils en comptent <b>quatre</b>.", "couloir", d=dict(style="vieux"), titres=[("4", "grand", .3, 2.2)], son=["montee"]),
  P("Une porte qui n'existait pas, au bout du couloir.", "couloir", d=dict(style="vieux"), cam=zoom(1, 1.5, 540, 880), son=["grince"]),
  P("Derrière : une chambre d'enfant. Un berceau se balance <b>tout seul</b>.", "chambreEnfant", d=dict(nuit=1), fx=["sombre"], son=["grince", ("chuchote", 1.5)]),
  P("Chaque nuit, une nouvelle pièce apparaît.", "couloir", d=dict(style="vieux", bougies=1), cam=zoom(1, 1.3, 540, 880), fx=["sombre"]),
  P("Une cave sans fond. Un couloir <b>infini</b>.", "escalierG", d=dict(lum=.2), cam=zoom(1, 1.4, 540, 800), son=["grondement" if False else "bourdon"]),
  P("Le père dessine le plan pour comprendre.", "fond", por("pere", 540, 1150, 1.4, "severe", regard=[0, 1]), obj("contrat", 540, 1550, .6, titre="PLAN", lignes=["salon","cuisine","chambre","?","?","?","?"]), d=dict(couleur="#1a1410")),
  P("Les pièces forment une silhouette. Un <b>visage</b>.", "fond", a("creatureVisage", 540, 900, 1.2, yeux=0, bouche=.1, alpha=.5), d=dict(couleur="#0a0806"), fx=["sepia"], son=["montee"]),
  P("La septième nuit, la dernière porte apparaît… à la place de la bouche.", "couloir", d=dict(style="vieux"), cam=zoom(1.2, 1.7, 540, 880), fx=["sombre"]),
  P("Derrière, il n'y a pas de pièce.", "noir", son=["souffle"], dur=2.4),
  P("Juste une gorge sombre et humide… qui <b>respire</b>.", "fond", a("creatureVisage", 540, 900, 1.6, yeux=1, bouche=.9), d=dict(couleur="#000"), cam=zoom(1, 1.3, 540, 1000), fx=["rouge"], son=["frappe", ("souffle", 1.2)]),
]))

# 7. Le chantier de l'autoroute
chef = perso("rosee", "brun", "court", ("veste", "#e06a1a", "#f2efe8"), ("#e06a1a", "#2a2a3a"), casquette="#e8d040", moustache=True)
ouv = perso("brune", "noir", "rase", ("veste", "#e06a1a", "#f2efe8"), ("#e06a1a", "#2a2a3a"), casquette="#e8d040")
HISTOIRES.append(H("07", "Le chantier de l'autoroute", "horreur", dict(chef=chef, ouv=ouv), [
  P("Sur un chantier de nuit, les ouvriers déterrent une <b>borne en pierre</b>.", "chantier", pied("ouv", 300, 1750, .8, "surpris"), d=dict(borne=1), son=["craquement"]),
  P("Elle indique : <b>KM 0</b>.", "chantier", d=dict(borne=1), cam=zoom(1.4, 1.8, 720, 1350)),
  P("Le contremaître ordonne de la déplacer de quelques mètres.", "chantier", por("chef", 540, 1150, 1.45, "severe", parle=True), d=dict(borne=1)),
  P("Aussitôt, la radio crépite. Une voix compte : <i>« 1… 2… 3… »</i>", "chantier", obj("talkie", 540, 1100, 1.2, actif=1, canal="??"), d=dict(), cl="voix", fx=["sombre"], son=["radio", ("chuchote", 1)]),
  P("Au loin, des lumières s'allument une par une. <b>Sans un bruit.</b>", "chantier", d=dict(borne=1, lanternes=3), cam=zoom(1, 1.15, 540, 1050), son=["bourdon"]),
  P("<i>« 47… 48… 49… »</i>", "chantier", d=dict(borne=1, lanternes=8), cl="voix", cam=zoom(1.15, 1.3, 540, 1050), son=["coeur"]),
  P("Ce sont des <b>lanternes</b>. Portées par des silhouettes d'un autre siècle.", "chantier", *[a("ombre", 200 + i * 170, 1500 + (i % 2) * 60, .38, chapeau=1, alpha=.92) for i in range(5)], *[dict(k="glow", x=230 + i * 170, y=1180 + (i % 2) * 60, s=1, r=60, col="rgba(255,200,120,.9)", a=.9) for i in range(5)], d=dict(), fx=["brume"], son=["pasLourd"]),
  P("<i>« 50. »</i>", "chantier", a("ombre", 540, 1700, .7, chapeau=1, yeux="rgba(255,200,120,.9)"), d=dict(borne=1), cl="voix", fx=["sombre"], son=["frappe"]),
  P("La première pose la main sur la borne.", "chantier", a("ombre", 640, 1560, .55, chapeau=1), d=dict(borne=1), cam=zoom(1.2, 1.4, 700, 1300)),
  P("<i>« Vous l'avez déplacée. Alors, c'est <b>vous</b> qui marcherez. »</i>", "chantier", por("chef", 540, 1150, 1.5, "terreur", tremble=3), cl="voix", fx=["rouge"], son=["chuchote", ("frappe", 2.5)]),
  P("Le lendemain, le chantier est vide. Il y a <b>deux lanternes</b> de plus.", "chantier", d=dict(borne=1, lanternes=2), fx=["brume", "froid"], son=["souffle"]),
]))

# 8. Le babysitting
chloe = perso("claire", "roux", "queue", ("sweat", "#4a7a6a", "#f2efe8"), ("#4a7a6a", "#2a2a3a"))
mere8 = perso("mate", "brun", "chignon", ("robe", "#2a2a3a", "#f2efe8"), levres=True)
HISTOIRES.append(H("08", "Le babysitting", "horreur", dict(chloe=chloe, mere=mere8), [
  P("Chloé garde un bébé dans une grande maison.", "salonG", por("chloe", 540, 1150, 1.45, "sourire"), d=dict(lampe=1)),
  P("Les parents ont laissé une liste. Règle 4 :", "fond", obj("lettre", 540, 900, 1.2, lignes=["1. Couche à 21 h", "2. Biberon tiède", "3. Pas de télé", "4. Si le bébé parle,", "    ne réponds pas."], prog=1), d=dict(couleur="#1a1410"), cam=zoom(1, 1.2, 540, 1000)),
  P("Elle rit. Un bébé de six mois ne parle pas.", "salonG", por("chloe", 540, 1150, 1.45, "rire"), d=dict(lampe=1), son=["rire"]),
  P("À 23 h, l'écoute-bébé grésille.", "salonG", obj("talkie", 540, 1050, 1.1, actif=1, canal="BÉBÉ"), d=dict(lampe=.6), son=["radio"]),
  P("Une voix grave, adulte : <i>« Chloé… viens me voir. »</i>", "salonG", obj("talkie", 540, 1050, 1.3, actif=1, canal="BÉBÉ"), d=dict(lampe=.4), cl="voix", cam=zoom(1, 1.2, 540, 1000), fx=["sombre"], son=["chuchote"]),
  P("Elle ne répond pas. Elle monte quand même.", "escalierG", d=dict(lum=.3), son=[("pas", .1, 5)]),
  P("Le berceau est <b>vide</b>. La fenêtre est ouverte.", "chambreEnfant", d=dict(nuit=1), fx=["froid"], son=["souffle", "montee"]),
  P("Derrière elle, l'écoute-bébé parle encore : <i>« Je suis en bas. »</i>", "chambreEnfant", por("chloe", 540, 1150, 1.5, "terreur"), d=dict(nuit=1), cl="voix", son=["chuchote"]),
  P("Puis la porte d'entrée s'ouvre.", "salonG", d=dict(lampe=.5), son=["grince", ("porte", 1)]),
  P("Ce sont les parents. Ils rentrent en avance… avec le bébé dans les bras.", "salonG", pied("mere", 540, 1700, .85, "sourire", bras="porte"), d=dict(lampe=1)),
  P("<i>« On l'avait emmené avec nous. Qui t'a appelée ? »</i>", "salonG", por("mere", 540, 1120, 1.5, "peur", parle=True), d=dict(lampe=1), cl="dlg", son=["frappe"]),
]))

# 9. La photo de classe
hugo = perso("claire", "chatain", "meche", ("pull", "#5a6a8a"), ("#5a6a8a", "#2a2a3a"), barbe=[90, 60, 40])
HISTOIRES.append(H("09", "La photo de classe", "horreur", dict(hugo=hugo), [
  P("Pour les 20 ans de sa promo, Hugo ressort la photo de classe.", "salonG", por("hugo", 540, 1150, 1.45, "sourire", regard=[0, .8]), d=dict(lampe=1)),
  P("25 élèves. Il en compte <b>26</b>.", "fond", obj("photo", 540, 900, 1.35, classe=25, intrus=[200, -150, 0], legende="Promo 2006"), d=dict(couleur="#1a1410"), cam=zoom(1, 1.2, 540, 900), son=["bip"]),
  P("Au dernier rang, une fille au visage <b>flou</b>.", "fond", obj("photo", 540, 900, 1.35, classe=25, intrus=[200, -150, 0], legende="Promo 2006"), d=dict(couleur="#1a1410"), cam=zoom(1.6, 2.2, 810, 700), son=["montee"]),
  P("Il poste la photo sur le groupe de la classe. Personne ne la connaît.", "fond", obj("telephone", 540, 900, 1.5, groupe="Promo 2006", msgs=["C'est qui ?", "Aucune idée", "Bizarre…"]), d=dict(couleur="#0e0e14"), son=["bip", ("bip", .7), ("bip", 1.4)]),
  P("Puis tout le monde répond : <i>« Elle est sur ma photo aussi. Mais elle a bougé. »</i>", "fond", obj("telephone", 540, 900, 1.5, groupe="Promo 2006", msgs=["Elle est sur", "ma photo aussi", "Elle a BOUGÉ"]), d=dict(couleur="#0e0e14"), fx=["sombre"], son=["vibreur"]),
  P("Sur chaque version, elle est un peu plus <b>devant</b>.", "fond", obj("photo", 540, 900, 1.35, classe=25, intrus=[0, -60, 0], legende="Promo 2006"), d=dict(couleur="#1a1410"), cam=zoom(1, 1.3, 540, 860), fx=["sepia"], son=["coeur"]),
  P("Hugo regarde sa photo. Elle est au premier rang. Nette.", "fond", obj("photo", 540, 900, 1.35, classe=25, intrus=[0, 30, 1], legende="Promo 2006"), d=dict(couleur="#1a1410"), cam=zoom(1.5, 2.1, 540, 940), son=["frappe"]),
  P("Et elle fixe l'objectif.", "salonG", por("hugo", 540, 1150, 1.5, "terreur", regard=[0, .8]), d=dict(lampe=.6), fx=["froid"]),
  P("Son téléphone vibre. <b>Nouveau membre</b> dans le groupe.", "fond", obj("telephone", 540, 900, 1.5, groupe="Promo 2006", msgs=["« Je suis là,", "moi aussi.", "On se voit ce soir ? »"]), d=dict(couleur="#0a0606"), cam=zoom(1, 1.2, 540, 900), fx=["rouge"], son=["vibreur", ("frappe", 1.2)]),
]))

# 10. Le dernier étage
livr = perso("brune", "noir", "court", ("tshirt", "#e8c030"), ("#e8c030", "#2a2a3a"), casquette="#c83a2a")
vieille = perso("porcelaine", "blanc", "chignon", ("robe", "#3a2a3a", "#e8e0d8", dict(collier=1)), age=1)
HISTOIRES.append(H("10", "Le dernier étage", "horreur", dict(livr=livr, vieille=vieille), [
  P("Un livreur doit déposer un colis au <b>13ᵉ étage</b>.", "ascenseur", por("livr", 540, 1100, 1.4, "neutre"), d=dict(etage="1"), son=["ding"]),
  P("Mais l'ascenseur s'arrête au 12ᵉ. Il prend l'escalier.", "escalierG", d=dict(lum=.5), son=[("pas", .1, 6)]),
  P("13ᵉ étage : un couloir éclairé à la <b>bougie</b>. Les numéros sont à l'envers.", "couloir", d=dict(style="vieux", bougies=1, numeros=["ƐƖƐƖ", "ƐƖƐƖ", "ƐƖƐƖ", "ƐƖƐƖ", "ƐƖƐƖ", "ƐƖƐƖ", "ƐƖƐƖ", "ƐƖƐƖ", "ƐƖƐƖ", "ƐƖƐƖ"]), fx=["sepia"], cam=zoom(1, 1.2, 540, 880)),
  P("Il frappe. Une vieille dame ouvre.", "couloir", pied("vieille", 540, 1700, .85, "sourire"), d=dict(style="vieux", bougies=1), fx=["sepia"], son=["coups3"]),
  P("<i>« Enfin. Ça fait 60 ans que j'attends ce colis. »</i>", "couloir", por("vieille", 540, 1120, 1.5, "sourire", parle=True), d=dict(style="vieux", bougies=1), cl="dlg", fx=["sepia"]),
  P("Dedans, une montre à gousset. Elle <b>s'arrête</b> dès qu'elle la touche.", "fond", obj("montre", 540, 900, 1.6, arret=1), d=dict(couleur="#1a120a"), cam=zoom(1, 1.2, 540, 900), son=["tic", ("frappe", 2.2)]),
  P("Le livreur redescend. 12ᵉ… 11ᵉ… 10ᵉ…", "escalierG", d=dict(lum=.4), son=[("pas", .1, 8)]),
  P("Il descend pendant des heures.", "escalierG", d=dict(lum=.25), cam=zoom(1, 1.4, 540, 800), fx=["sombre"], son=[("pas", .1, 8)]),
  P("Les étages ne s'arrêtent jamais.", "escalierG", por("livr", 540, 1150, 1.45, "terreur"), d=dict(lum=.3), fx=["sombre"], son=["coeur"]),
  P("Sur chaque palier, la même plaque : <b>13</b>.", "fond", dict(k="panneau", txt="13", x=540, y=850, s=1, w=360, h=300, fond="#c8a040", col="#1a1a1a", taille=220), d=dict(couleur="#0a0806"), cam=zoom(1, 1.3, 540, 850), fx=["vignette"], son=["frappe"]),
]))
