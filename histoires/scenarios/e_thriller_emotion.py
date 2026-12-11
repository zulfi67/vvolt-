from _outils import *
HISTOIRES = []

# 41. Le passager du covoiturage
julie = perso("claire", "brun", "carre", ("veste", "#3a5a6a", "#f2efe8"), ("#3a5a6a", "#2a2a3a"))
cond = perso("rosee", "chatain", "court", ("veste", "#4a3a2a", "#e8e0d8"), ("#4a3a2a", "#2a2a2a"), barbe=[80, 56, 40], cicatrice=True)
HISTOIRES.append(H("41", "Le passager du covoiturage", "thriller", dict(julie=julie, cond=cond), [
  P("Julie prend un covoiturage de nuit. Le conducteur est sympa.", "voiture", por("cond", 540, 1500, .9, "sourire", parle=True), d=dict(radio="FM 98.2")),
  P("À la radio : un dangereux criminel s'est évadé dans la région.", "voiture", d=dict(radio="FLASH INFO"), cam=zoom(1, 1.4, 540, 1360), son=["radio"]),
  P("Signe distinctif : une <b>cicatrice</b> sur la main gauche.", "fond", led("CICATRICE MAIN GAUCHE", 540, 860, 960, 140, "#ff7a3a"), d=dict(couleur="#0a0a0e"), son=["montee"]),
  P("Elle regarde discrètement. Le conducteur a une cicatrice… sur la main gauche.", "voiture", por("julie", 540, 1500, .9, "peur", regard=[-1, .5]), d=dict(), son=["coeur"]),
  P("Elle prétexte une pause à la station-service. Elle appelle la police.", "gare", por("julie", 540, 1150, 1.45, "peur", mains="tient"), d=dict(nuit=1), son=["sonnerie"]),
  P("Quand elle revient, le conducteur est pâle : <i>« Il faut partir. Tout de suite. »</i>", "voiture", por("cond", 540, 1500, .9, "peur", parle=True), cl="dlg"),
  P("Il lui montre le rétroviseur.", "voiture", d=dict(retro=1), cam=zoom(1.3, 1.9, 540, 245), son=["frappe"]),
  P("Le troisième passager, assis à l'arrière depuis le début, n'est plus là.", "voiture", por("julie", 540, 1500, .95, "terreur"), d=dict(), fx=["sombre"]),
  P("Sur le siège : un <b>couteau</b>.", "fond", obj("couteau", 540, 950, 1.8), d=dict(couleur="#0a0a0e"), fx=["rouge"], son=["frappe"]),
  P("Le conducteur murmure : <i>« Moi, la cicatrice, c'est un accident de cuisine. »</i>", "voiture", por("cond", 540, 1500, .95, "peur", parle=True), cl="dlg", son=["montee"]),
]))

# 42. Le colis piégé
livr42 = perso("mate", "brun", "court", ("veste", "#2a6a3a", "#f2efe8"), ("#2a6a3a", "#2a2a2a"), casque=False, casquette="#2a6a3a")
commis = perso("rosee", "gris", "court", ("uniforme", "#1a2a5a", "#d8d2c4"), age=1, moustache=True)
HISTOIRES.append(H("42", "Le colis piégé", "thriller", dict(liv=livr42, comm=commis), [
  P("Un livreur doit livrer un colis en moins d'une heure.", "rueJour", pied("liv", 540, 1700, .85, "neutre"), son=["tic", ]),
  P("Le colis fait <b>tic-tac</b>.", "fond", obj("colis", 540, 950, 1.4, tic=1, etiquette="URGENT"), d=dict(couleur="#14100a"), son=[("tic", .1, 6)]),
  P("Une voix dans son oreillette : <i>« Si tu t'arrêtes, le colis explose. »</i>", "rueJour", por("liv", 540, 1150, 1.45, "terreur"), cl="voix", son=["chuchote"]),
  P("Il traverse la ville en scooter. Il slalome. Il grille des feux.", "ville", d=dict(), secoue=6, cam=zoom(1, 1.3), son=["klaxon", ("whoosh", .8), ("klaxon", 1.6)]),
  P("Adresse finale : un <b>commissariat</b>.", "mairie", txt("COMMISSARIAT", 540, 480, 60, col="#1a2a5a", style="900", ombre=False)),
  P("Il entre, pose le colis sur le comptoir. Les policiers se jettent au sol.", "bureau", por("comm", 540, 1150, 1.45, "terreur"), secoue=8, son=["frappe"]),
  P("Le colis s'ouvre…", "fond", obj("colis", 540, 950, 1.4, ouvert=1), d=dict(couleur="#14100a"), son=["montee"]),
  P("Un réveil, un gâteau et un mot : <b>« Joyeux anniversaire, papa. »</b>", "fond", obj("enveloppe", 540, 900, 1.3, txt="Joyeux anniversaire, papa !"), d=dict(couleur="#2a1a10"), fx=["confettis"], son=["fanfare"]),
  P("Le commissaire se relève, rouge de honte. C'est la blague de son fils.", "bureau", por("comm", 540, 1150, 1.45, "triste")),
  P("Le livreur s'assoit : <i>« Je prends ma journée. »</i>", "bureau", por("liv", 540, 1150, 1.45, "triste", parle=True), cl="dlg", son=["trombone"]),
]))

# 43. La chambre 214
recep = perso("mate", "noir", "chignon", ("uniforme", "#5a1a2a", "#d8d2c4", dict(badge="#e8c060")))
direc = perso("claire", "gris", "court", ("costume", "#1a1a22", "#f2efe8"), lunettes=True)
NUM = ["210", "211", "212", "213", "214", "215", "216", "217", "218", "219"]
HISTOIRES.append(H("43", "La chambre 214", "thriller", dict(recep=recep, dir=direc), [
  P("Dans un hôtel de luxe, la chambre <b>214</b> est réservée chaque nuit. Sous un faux nom.", "couloir", d=dict(style="hotel", numeros=NUM), cam=zoom(1, 1.2, 540, 880), son=["bourdon"]),
  P("Personne n'y entre jamais. Pourtant, le lit est défait chaque matin.", "chambreG", fx=["froid"]),
  P("Une réceptionniste curieuse se cache dans le placard.", "chambreEnfant", por("recep", 540, 1150, 1.4, "peur"), d=dict(nuit=1, placard=.2), fx=["sombre"]),
  P("À 2 h, la porte s'ouvre.", "couloir", d=dict(style="hotel", numeros=NUM), titres=[("02:00", "date", .1, 2.4)], fx=["sombre"], son=["grince"]),
  P("C'est le <b>directeur</b> de l'hôtel. Épuisé. Il s'allonge tout habillé.", "chambreG", por("dir", 540, 1150, 1.45, "triste"), fx=["sombre"]),
  P("Il appelle quelqu'un : <i>« Je n'y arrive plus. Je fais semblant depuis des années. »</i>", "chambreG", por("dir", 540, 1150, 1.45, "pleure", parle=True, mains="tient"), fx=["sombre"], cl="dlg"),
  P("Elle sort du placard. Il sursaute.", "chambreG", por("dir", 330, 1250, 1.0, "surpris"), por("recep", 770, 1250, 1.0, "peur"), son=["frappe"]),
  P("Ils se regardent longtemps.", "chambreG", por("recep", 540, 1150, 1.45, "triste"), fx=["sombre"]),
  P("Elle s'assoit à côté de lui. Et l'écoute jusqu'au matin.", "chambreG", por("dir", 330, 1250, 1.0, "triste", parle=True), por("recep", 770, 1250, 1.0, "neutre"), fx=["chaud"]),
  P("Le lendemain, une affiche dans le hall : <b>« Besoin de parler ? Bureau ouvert à tous. »</b>", "salle", dict(k="panneau", txt="Besoin de parler ?", x=540, y=800, s=1, w=760, h=160, fond="#f2efe8", col="#5a1a2a", taille=64), fx=["chaud"], son=["lumiere"]),
]))

# 44. Le jeu télévisé
cand = perso("rosee", "brun", "court", ("veste", "#2a4a6a", "#f2efe8"), lunettes=True)
pres = perso("claire", "blond", "meche", ("costume", "#6a1a5a", "#f2efe8", dict(c3="#ffd23a")))
yanis = perso("foncee", "noir", "rase", ("pull", "#c8702a"), barbe=[30, 24, 20])
HISTOIRES.append(H("44", "Le jeu télévisé", "thriller", dict(cand=cand, pres=pres, yanis=yanis), [
  P("Un candidat doit répondre à 10 questions sur sa propre vie. Pour <b>un million</b>.", "studio", por("cand", 540, 1150, 1.4, "sourire"), d=dict(ecran="1 000 000 €"), son=["fanfare"]),
  P("Les premières questions sont faciles.", "studio", por("pres", 540, 1150, 1.45, "sourire", parle=True), d=dict(ecran="QUESTION 3"), son=["ding"]),
  P("Puis : <i>« Qu'avez-vous fait le 3 août 2009 ? »</i>", "studio", por("pres", 540, 1150, 1.45, "moque", parle=True), d=dict(ecran="03/08/2009"), cl="dlg", son=["gong"]),
  P("Il pâlit. <i>« Vous avez 10 secondes. »</i>", "studio", por("cand", 540, 1150, 1.5, "peur"), d=dict(ecran="10"), cl="dlg", son=[("tic", .1, 6)]),
  P("Il avoue en direct : ce jour-là, il a laissé tomber son meilleur ami. Yanis.", "studio", por("cand", 540, 1150, 1.5, "pleure", parle=True), d=dict(ecran="…"), fx=["sombre"]),
  P("Le public se tait.", "studio", d=dict(), cam=zoom(1, 1.2, 540, 1600), fx=["sombre"], son=["souffle"]),
  P("Le rideau s'ouvre. Yanis apparaît sur le plateau.", "studio", pied("yanis", 540, 1300, .7, "neutre", ap=[0, .5]), fx=["flash"], son=["whoosh"]),
  P("<i>« Je ne voulais pas l'argent. Je voulais juste que tu le dises. »</i>", "studio", por("yanis", 540, 1150, 1.45, "triste", parle=True), cl="dlg"),
  P("Le candidat perd le million.", "studio", d=dict(ecran="0 €"), son=["trombone"]),
  P("Ils sortent du studio ensemble. Comme quand ils avaient <b>15 ans</b>.", "rueNuit", pied("cand", 400, 1700, .8, "sourire", marche=1), pied("yanis", 680, 1700, .8, "rire", marche=1), fx=["chaud"], son=["lumiere"]),
]))

# 45. Le chien de la gare
pfille = perso("rosee", "roux", "tresses", ("pull", "#5a8ac0"), age=2)
contr = perso("brune", "noir", "court", ("uniforme", "#2a3a5a", "#d8d2c4"), casquette="#2a3a5a", moustache=True)
G6 = dict(heure=[18, 12], soir=1)
HISTOIRES.append(H("45", "Le chien de la gare", "emotion", dict(fille=pfille, contr=contr), [
  P("Chaque soir à 18 h 12, un vieux chien attend son maître devant la gare.", "gare", a("chien", 540, 1700, 1.0, couleur="#8a6a4a", queue=.3), d=G6, son=["sifflet"]),
  P("Son maître est mort il y a deux ans.", "gare", a("chien", 540, 1700, 1.1, couleur="#8a6a4a", queue=0, langue=False), d=dict(G6, soir=0, nuit=1), fx=["sombre"]),
  P("Les voyageurs s'habituent à lui. Une petite fille lui apporte des biscuits.", "gare", pied("fille", 360, 1750, .85, "sourire", bras="avant"), a("chien", 740, 1750, .8, couleur="#8a6a4a"), d=G6),
  P("Un contrôleur lui garde un coussin.", "gare", por("contr", 540, 1150, 1.45, "sourire"), d=G6),
  P("Un hiver, le chien tombe malade.", "gare", a("chien", 540, 1700, 1.0, couleur="#8a6a4a", expr="dort", queue=0, langue=False), d=dict(G6, soir=0), fx=["neige", "froid"]),
  P("Toute la gare se mobilise. Collecte, vétérinaire, couvertures.", "gare", pied("fille", 300, 1750, .8, "triste"), pied("contr", 760, 1750, .8, "severe"), d=dict(G6, soir=0), fx=["neige"]),
  P("Le jour où il va mieux, il retourne à la gare. À <b>18 h 12</b>.", "gare", a("chien", 540, 1700, 1.0, couleur="#8a6a4a", queue=.5), d=G6, titres=[("18:12", "date", .2, 2.5)]),
  P("Le train arrive. Les portes s'ouvrent.", "gare", d=dict(G6, train=1), son=["sifflet", ("grince", 1)]),
  P("Des dizaines de voyageurs descendent… et s'accroupissent tous pour lui dire bonjour.", "gare", a("chien", 540, 1750, .9, couleur="#8a6a4a"), *[pied(k, x, 1780, .7, "sourire") for k, x in [("fille", 220), ("contr", 860)]], d=G6, fx=["chaud"], son=["applaudir"]),
  P("Pour la première fois depuis deux ans, il ne regarde plus les portes. Il regarde ceux qui sont là.", "gare", a("chien", 540, 1700, 1.15, couleur="#8a6a4a", queue=1.5), d=G6, fx=["chaud", "coeurs"], son=["lumiere"]),
]))

# 46. La voix sur le répondeur
mehdi = perso("mate", "noir", "court", ("pull", "#3a4a5a"), barbe=[30, 24, 20])
dame46 = perso("rosee", "blanc", "carre", ("gilet", "#8a5a6a", "#e8e0d8"), age=1, lunettes=True)
HISTOIRES.append(H("46", "La voix sur le répondeur", "emotion", dict(mehdi=mehdi, dame=dame46), [
  P("Depuis le décès de sa mère, Mehdi appelle chaque soir son ancien numéro.", "salonG", por("mehdi", 540, 1150, 1.45, "triste", mains="tient"), d=dict(lampe=.6)),
  P("Juste pour entendre l'annonce du répondeur.", "fond", obj("telephone", 540, 900, 1.5, appel="Maman ❤", sous="Répondeur"), d=dict(couleur="#14101a"), son=["sonnerie"]),
  P("Un jour, le numéro est réattribué. Une inconnue décroche : <i>« Allô ? »</i>", "salonG", por("dame", 540, 1150, 1.45, "surpris", mains="tient"), d=dict(lampe=1), cl="dlg"),
  P("Mehdi bégaie, s'excuse, raccroche.", "salonG", por("mehdi", 540, 1150, 1.45, "pleure"), d=dict(lampe=.6)),
  P("Le lendemain, il rappelle. La femme a compris. Elle a enregistré une nouvelle annonce…", "fond", obj("telephone", 540, 900, 1.5, appel="Répondeur", sous="Nouveau message"), d=dict(couleur="#14101a"), son=["bip"]),
  P("<i>« Bonjour Mehdi. Ta maman serait fière de toi. »</i>", "salonG", por("mehdi", 540, 1150, 1.5, "pleure", mains="tient"), d=dict(lampe=.8), cl="dlg", fx=["chaud"]),
  P("Il rappelle chaque soir. Ils finissent par discuter.", "salonG", por("mehdi", 330, 1250, 1.0, "sourire", parle=True, mains="tient"), por("dame", 770, 1250, 1.0, "rire", mains="tient"), d=dict(lampe=1)),
  P("Elle a 70 ans. Elle vit seule. Ses enfants ne l'appellent <b>jamais</b>.", "salonG", por("dame", 540, 1150, 1.45, "triste"), d=dict(lampe=.6)),
  P("Le dimanche suivant, Mehdi sonne chez elle avec un gâteau.", "jardin", pied("mehdi", 540, 1700, .85, "sourire", bras="porte"), son=["ding"]),
  P("Elle l'attend déjà. Avec <b>deux tasses</b>.", "cuisineG", por("dame", 540, 1150, 1.45, "sourire", larmes=1), fx=["chaud"], son=["lumiere"]),
]))

# 47. Le dernier match
vieux = perso("rosee", "gris", "court", ("tshirt", "#c83a2a", "#f2efe8", dict(motif="1")), ("#c83a2a", "#f2efe8"), age=1, moustache=True)
gamin = perso("brune", "noir", "boucles", ("tshirt", "#c83a2a", "#f2efe8", dict(motif="14")), ("#c83a2a", "#f2efe8"), age=2)
ST = dict(soir=1)
HISTOIRES.append(H("47", "Le dernier match", "emotion", dict(vieux=vieux, gamin=gamin), [
  P("Un vieux gardien, à la retraite depuis 20 ans, rejoue une dernière fois.", "stade", pied("vieux", 540, 1700, .85, "sourire"), d=ST, son=["sifflet"]),
  P("Tout le monde se moque de ses genoux et de son vieux maillot.", "stade", por("vieux", 540, 1150, 1.45, "triste"), d=ST, son=["fouleRire"]),
  P("Dernière minute. 2 à 1 pour l'adversaire. <b>Penalty.</b>", "stade", d=dict(ST, but=1), titres=[("2 - 1", "date", .1, 2.5)], son=["sifflet"]),
  P("Le vieux gardien plonge…", "stade", pied("vieux", 400, 1150, .7, "severe", bras="haut", dx=-180, dy=-60), d=dict(ST, but=1), son=["whoosh"]),
  P("…et <b>arrête</b> le ballon.", "stade", obj("ballon", 540, 900, .8), d=dict(ST, but=1), fx=["flash"], son=["applaudir"]),
  P("Mais au lieu de dégager, il court. Ses genoux craquent. Le public hurle.", "stade", pied("vieux", 200, 1700, .8, "colere", marche=2, dx=500), d=ST, son=["craquement", "applaudir"]),
  P("Il passe le ballon au gamin de 12 ans. Celui qui ne l'avait jamais touché de la saison.", "stade", pied("gamin", 540, 1750, .9, "surpris"), obj("ballon", 700, 1720, .5), d=ST),
  P("Le gamin tire.", "stade", obj("ballon", 540, 1500, .9, dy=-600, ds=-.6), d=dict(ST, but=1), son=["whoosh"]),
  P("<b>BUT !</b>", "stade", pied("gamin", 540, 1750, .9, "rire", bras="haut", saute=2), d=ST, fx=["confettis"], titres=[("BUT !", "grand", .1, 2.4)], son=["applaudir", "fanfare"]),
  P("Le vieux gardien s'allonge dans l'herbe : <i>« Maintenant, je peux vraiment prendre ma retraite. »</i>", "stade", por("vieux", 540, 1150, 1.45, "rire"), d=ST, cl="dlg", fx=["chaud"]),
]))

# 48. Les lettres sous la porte
mamie48 = perso("rosee", "blanc", "chignon", ("gilet", "#4a6a8a", "#e8e0d8"), age=1, lunettes=True)
enf = perso("mate", "brun", "court", ("pull", "#e8b030"), age=2)
HISTOIRES.append(H("48", "Les lettres sous la porte", "emotion", dict(mamie=mamie48, enf=enf), [
  P("Chaque semaine, une vieille dame trouve une lettre glissée sous sa porte. Sans signature.", "couloir", obj("enveloppe", 540, 1700, .5), d=dict(style="immeuble"), son=["whoosh"]),
  P("Des petits mots gentils. Des dessins. Des blagues.", "fond", obj("lettre", 540, 900, 1.1, lignes=["Bonjour Madame !", "Aujourd'hui il fait", "beau. Voici un soleil :", "      ☀", "Bonne journée !"], prog=1, encre="#c83a2a"), d=dict(couleur="#1a1410"), son=["plume"]),
  P("Elle les garde toutes dans une boîte.", "salonG", por("mamie", 540, 1150, 1.45, "sourire"), d=dict(lampe=1)),
  P("Grâce à elles, elle recommence à sortir. À parler aux voisins.", "rueJour", pied("mamie", 540, 1700, .85, "sourire", marche=1), son=["oiseaux"]),
  P("Elle mène l'enquête. Le facteur ? La boulangère ? Le voisin du dessus ?", "salonG", por("mamie", 540, 1150, 1.45, "moque"), d=dict(lampe=1), son=["tic"]),
  P("Un jour, elle surprend un petit garçon de 8 ans, en train de glisser une lettre.", "couloir", pied("enf", 540, 1750, .9, "surpris"), d=dict(style="immeuble"), son=["pop"]),
  P("<i>« Pourquoi tu fais ça ? »</i>", "couloir", por("mamie", 540, 1150, 1.45, "surpris", parle=True), d=dict(style="immeuble"), cl="dlg"),
  P("<i>« Maman dit que vous êtes seule. Moi aussi, à l'école, je suis seul. »</i>", "couloir", por("enf", 540, 1150, 1.4, "triste", parle=True), d=dict(style="immeuble"), cl="dlg"),
  P("<i>« Je me suis dit qu'on pouvait être seuls… ensemble. »</i>", "couloir", por("enf", 540, 1150, 1.4, "sourire", parle=True), d=dict(style="immeuble"), cl="dlg", fx=["chaud"]),
  P("Le lendemain, il y a une lettre sous la porte du petit garçon. Écrite par <b>elle</b>.", "couloir", obj("enveloppe", 540, 1700, .5, txt="Pour toi"), d=dict(style="immeuble"), fx=["chaud", "coeurs"], son=["lumiere"]),
]))

# 49. Le tatouage
tat = perso("claire", "noir", "meche", ("tshirt", "#1a1a1a"), barbe=[30, 24, 20])
cli = perso("porcelaine", "blanc", "chignon", ("gilet", "#5a5a7a", "#e8e0d8"), age=1)
HISTOIRES.append(H("49", "Le tatouage", "emotion", dict(tat=tat, cli=cli), [
  P("Un tatoueur reçoit une cliente très âgée.", "boutique", por("cli", 540, 1150, 1.45, "sourire"), d=dict(type="tatoueur"), son=["cloche"]),
  P("Elle veut un numéro sur l'avant-bras. À côté d'un autre, très ancien, presque effacé.", "boutique", por("cli", 540, 1150, 1.45, "neutre", parle=True), d=dict(type="tatoueur")),
  P("Il refuse d'abord. Choqué.", "boutique", por("tat", 540, 1150, 1.45, "surpris"), d=dict(type="tatoueur")),
  P("Elle explique : le premier lui a été <b>imposé</b>.", "boutique", por("cli", 540, 1150, 1.45, "triste", parle=True), d=dict(type="tatoueur"), fx=["sepia"]),
  P("Le second, c'est la date de naissance de son arrière-petite-fille. Née ce matin.", "boutique", por("cli", 540, 1150, 1.45, "sourire", parle=True), d=dict(type="tatoueur"), fx=["chaud"]),
  P("<i>« Celui-là, c'est moi qui le choisis. »</i>", "boutique", por("cli", 540, 1100, 1.6, "sourire"), d=dict(type="tatoueur"), cam=zoom(1, 1.2, 540, 1000), cl="dlg"),
  P("Le tatoueur prend sa machine. Ses mains tremblent.", "boutique", por("tat", 540, 1150, 1.45, "triste", tremble=1), d=dict(type="tatoueur"), son=["bourdon"]),
  P("Pendant une heure, elle lui raconte sa vie. Sans haine.", "boutique", por("cli", 330, 1250, 1.0, "sourire", parle=True), por("tat", 770, 1250, 1.0, "triste", larmes=1), d=dict(type="tatoueur")),
  P("Quand il a fini, il refuse son argent.", "boutique", por("tat", 540, 1150, 1.45, "sourire"), d=dict(type="tatoueur")),
  P("Dehors, elle regarde les deux numéros. Le passé… et ce qu'elle a construit <b>malgré lui</b>.", "rueJour", por("cli", 540, 1150, 1.45, "sourire", larmes=1), fx=["chaud"], son=["lumiere"]),
]))

# 50. Le dernier jour de l'école
inst = perso("rosee", "gris", "carre", ("gilet", "#7a3a4a", "#e8e0d8"), age=1, lunettes=True)
el1 = perso("claire", "blond", "tresses", ("pull", "#e07a9a"), ("#e07a9a", "#3a3a6a"), age=2)
el2 = perso("brune", "noir", "court", ("pull", "#3a7ab0"), ("#3a7ab0", "#2a2a3a"), age=2)
anc1 = perso("mate", "noir", "rase", ("costume", "#2a2a3a", "#f2efe8"), ("#2a2a3a", "#2a2a3a"), barbe=[30, 24, 20])
anc2 = perso("claire", "roux", "longlisse", ("veste", "#4a7a5a", "#f2efe8"), ("#4a7a5a", "#2a2a3a"))
anc3 = perso("rosee", "blanc", "chauve", ("pull", "#8a6a3a"), ("#8a6a3a", "#2a2a3a"), age=1)
HISTOIRES.append(H("50", "Le dernier jour de l'école", "emotion", dict(inst=inst, el1=el1, el2=el2, a1=anc1, a2=anc2, a3=anc3), [
  P("Une institutrice prend sa retraite. 40 ans dans la même école de village.", "ecole", por("inst", 540, 1150, 1.45, "sourire"), d=dict(tableau=["Dernier jour"])),
  P("Elle croit partir dans l'indifférence.", "ecole", por("inst", 540, 1150, 1.45, "triste"), d=dict(tableau=["Dernier jour"])),
  P("Ce jour-là, la classe est étrangement calme.", "ecole", pied("el1", 380, 1750, .85, "sourire"), pied("el2", 700, 1750, .85, "sourire"), d=dict(tableau=["Dernier jour"]), son=["tic"]),
  P("Les élèves lui demandent de les suivre dans la cour.", "ecole", por("el2", 540, 1150, 1.4, "sourire", parle=True), d=dict(tableau=["Dernier jour"])),
  P("Dans la cour : 40 ans d'<b>anciens élèves</b>. Médecins, boulangers, parents, grands-parents.", "ecole", pied("a1", 220, 1760, .7, "sourire"), pied("a2", 420, 1760, .7, "sourire"), pied("a3", 640, 1760, .7, "sourire"), pied("el1", 860, 1760, .7, "sourire"), d=dict(cour=1), son=["applaudir"]),
  P("Chacun tient une ardoise. La phrase qu'elle lui a dite un jour. Et qu'il n'a jamais oubliée.", "ecole", obj("ardoise", 540, 950, 1.3, lignes=["« Tu n'es pas nul.", "Tu es pressé. »"]), d=dict(cour=1)),
  P("« Les fautes, c'est la preuve que tu essaies. »", "ecole", obj("ardoise", 540, 950, 1.3, lignes=["« Les fautes, c'est", "la preuve que", "tu essaies. »"]), d=dict(cour=1)),
  P("« Ton dessin, je le garde. »", "ecole", obj("ardoise", 540, 950, 1.3, lignes=["« Ton dessin,", "je le garde. »"]), d=dict(cour=1), fx=["chaud"]),
  P("Elle ne peut plus parler.", "ecole", por("inst", 540, 1150, 1.5, "pleure"), d=dict(cour=1)),
  P("Elle sonne la cloche une dernière fois.", "ecole", obj("cloche", 540, 900, 1.2, sonne=1), d=dict(cour=1), son=["cloche"]),
  P("Et tous ses élèves, petits et grands, se rangent en silence. Deux par deux. Comme autrefois.", "ecole", *[pied(k, x, 1780 - (i % 2) * 60, .62, "sourire") for i, (k, x) in enumerate([("a1", 200), ("a2", 330), ("a3", 470), ("el1", 610), ("el2", 750), ("a2", 890)])], d=dict(cour=1), fx=["chaud"], son=["lumiere"]),
]))
