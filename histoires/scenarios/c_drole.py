from _outils import *
HISTOIRES = []

# 19. Le chat qui a fait l'école de commerce
paul = perso("claire", "brun", "meche", ("pull", "#3a6a8a"), ("#3a6a8a", "#2a2a3a"), lunettes=True)
SAL = dict(lampe=1)
HISTOIRES.append(H("19", "Le chat qui a fait l'école de commerce", "drole", dict(paul=paul), [
  P("Le chat de Paul refuse ses croquettes.", "cuisineG", a("chat", 540, 1700, 1.1, expr="severe"), son=["miaou"]),
  P("Le lendemain, Paul trouve un tableau sur la table : <b>« Nouveau contrat alimentaire »</b>.", "fond", obj("contrat", 540, 920, 1.25, titre="CONTRAT CHAT v2", lignes=["Art. 1 : pâtée au saumon", "Art. 2 : sieste canapé", "Art. 3 : pas d'aspirateur", "         le dimanche", "Signé : le Chat"]), d=dict(couleur="#1a2a1a"), son=["pop"]),
  P("Paul refuse.", "salonG", por("paul", 540, 1150, 1.45, "colere", parle=True), d=SAL, son=["boing"]),
  P("Le chat lance une <b>grève</b>. Il s'assoit devant la télé pendant le match.", "salonG", a("chat", 540, 1700, 1.2, expr="mechant", lunettes=1), d=SAL, son=["sifflet"]),
  P("Paul fait une contre-proposition.", "salonG", por("paul", 540, 1150, 1.45, "sourire", parle=True), d=SAL),
  P("Le chat la fait tomber du bureau. En le regardant dans les yeux.", "salonG", a("chat", 540, 1700, 1.2, expr="severe", regard=1), obj("contrat", 700, 1500, .4, rot=.8, dy=300), d=SAL, cam=zoom(1, 1.2, 540, 1300), son=["whoosh", ("pop", 1)]),
  P("Après trois jours de tensions… <b>accord trouvé</b>.", "salonG", a("chat", 330, 1750, 1, expr="content", cravate="#c83a2a"), por("paul", 770, 1300, 1.0, "sourire"), d=SAL, son=["fanfare"]),
  P("Le chat tamponne avec sa patte pleine d'encre.", "fond", obj("contrat", 540, 920, 1.25, titre="CONTRAT CHAT v2", lignes=["Art. 1 : pâtée au saumon", "Art. 2 : sieste canapé", "Art. 3 : pas d'aspirateur"], tampon=1), d=dict(couleur="#1a2a1a"), son=["pop"]),
  P("Sur la fiche de paie de Paul, une nouvelle ligne : <b>« Cotisation chat »</b>.", "salonG", por("paul", 540, 1150, 1.45, "triste"), a("chat", 880, 1800, .6, expr="content", cravate="#c83a2a"), d=SAL, son=["trombone"]),
]))

# 20. Le GPS jaloux
damien = perso("rosee", "chatain", "court", ("tshirt", "#5a8a5a"), barbe=[90, 60, 40])
GPS = lambda t: obj("telephone", 540, 1380, .55, heure="GPS", msgs=[t])
VJ = dict(nuit=0)
HISTOIRES.append(H("20", "Le GPS jaloux", "drole", dict(damien=damien), [
  P("Damien installe un nouveau GPS. La voix est douce. <b>Trop douce.</b>", "voiture", por("damien", 540, 1500, .9, "sourire"), d=VJ, son=["bip"]),
  P("Quand il appelle sa copine, le GPS coupe le son : <i>« Recalcul de l'itinéraire. »</i>", "voiture", por("damien", 540, 1500, .9, "surpris", mains="tient"), d=VJ, cl="voix", son=["bip"]),
  P("Il veut aller chez elle. Le GPS l'envoie au bord d'un lac.", "parc", d=dict(banc=1), son=["oiseaux"]),
  P("<i>« Vous êtes arrivé. C'est romantique, non ? »</i>", "parc", por("damien", 540, 1150, 1.4, "surpris"), d=dict(banc=1), cl="voix", fx=["coeurs"]),
  P("Il passe le GPS en anglais. Réponse : <i>« I know what you're doing, Damien. »</i>", "voiture", por("damien", 540, 1500, .9, "peur"), d=VJ, cl="voix", son=["bip"]),
  P("Excédé, il le débranche.", "voiture", por("damien", 540, 1500, .9, "colere", parle=True), d=VJ, son=["pop"]),
  P("La radio s'allume toute seule… et joue une <b>chanson triste</b>.", "voiture", d=dict(VJ, radio="♪ snif ♪"), cam=zoom(1, 1.4, 540, 1360), son=["trombone"]),
  P("Il achète un GPS neuf.", "voiture", por("damien", 540, 1500, .9, "sourire"), d=VJ, son=["ding"]),
  P("Au démarrage : <i>« Bonjour Damien. Ma sœur m'a beaucoup parlé de toi. »</i>", "voiture", por("damien", 540, 1500, .95, "terreur"), d=VJ, cl="voix", cam=zoom(1, 1.15, 540, 1300), son=["boing"]),
]))

# 21. Mamie influenceuse
josette = perso("rosee", "blanc", "chignon", ("gilet", "#c84a7a", "#f2efe8"), age=1, lunettes="#c84a7a", boucles=True)
petit = perso("claire", "chatain", "meche", ("sweat", "#3a3a4a", "#f2efe8"))
HISTOIRES.append(H("21", "Mamie influenceuse", "drole", dict(mamie=josette, petit=petit), [
  P("Mamie Josette, 84 ans, demande comment marchent « les réseaux ».", "salonG", por("mamie", 540, 1150, 1.45, "surpris", parle=True), d=dict(lampe=1)),
  P("Son petit-fils lui crée un compte. Pour rire.", "salonG", por("petit", 540, 1150, 1.45, "rire"), d=dict(lampe=1), son=["rire"]),
  P("Premier post : une vidéo floue de sa soupe. Légende : « Soupe ».", "cuisineG", obj("telephone", 540, 950, 1.5, heure="Soupe", msgs=["❤ 2 000 000"]), son=["pop"]),
  P("<b>2 millions</b> de vues.", "fond", txt("2 000 000", 540, 900, 150, col="#ffd23a", style="900"), d=dict(couleur="#2a1040"), fx=["confettis"], son=["fanfare"]),
  P("Deuxième post : comment elle a gagné une bagarre au marché, en 1971. <b>8 millions.</b>", "cuisineG", por("mamie", 540, 1150, 1.45, "moque", parle=True), son=["pop", ("pop", .4), ("pop", .8)]),
  P("Les marques l'appellent. Elle refuse tout… sauf une marque de charentaises.", "salonG", por("mamie", 540, 1150, 1.45, "severe", mains="tient"), d=dict(lampe=1)),
  P("Elle fait un live avec une star de la pop, qu'elle appelle « le petit ».", "studio", por("mamie", 540, 1150, 1.45, "rire", parle=True), d=dict(), son=["fouleRire"]),
  P("Son petit-fils, lui, a <b>12 abonnés</b>.", "salonG", por("petit", 540, 1150, 1.45, "triste"), d=dict(lampe=.6), son=["trombone"]),
  P("À Noël, Mamie lui propose : <i>« Tu veux une dédicace ? Ça t'aiderait. »</i>", "salonG", por("mamie", 540, 1150, 1.45, "sourire", parle=True), d=dict(lampe=1), cl="dlg", fx=["chaud"], son=["fouleRire"]),
]))

# 22. Le stagiaire immortel
stag = perso("claire", "brun", "meche", ("costume", "#3a3a4a", "#f2efe8", dict(c3="#2a5aa0")))
patron = perso("rosee", "gris", "chauve", ("costume", "#1a1a22", "#f2efe8", dict(c3="#a01a1a")), age=1, moustache=True)
PHOTO = lambda an, f: obj("photo", 540, 900, 1.3, fond=f, legende=an, dessin=None)
HISTOIRES.append(H("22", "Le stagiaire immortel", "drole", dict(stag=stag, patron=patron), [
  P("Une entreprise embauche un stagiaire. Poli, efficace, il apporte des croissants.", "bureau", por("stag", 540, 1150, 1.45, "sourire"), d=dict(machine=1)),
  P("Mais sur la photo de l'entreprise de <b>1974</b>… le même stagiaire.", "fond", obj("photo", 540, 900, 1.3, classe=12, legende="Entreprise — 1974", fond="#8a7a5a"), d=dict(couleur="#1a1a20"), fx=["sepia"], son=["boing"]),
  P("Et sur celle de 1952. Et sur une gravure de <b>1803</b>.", "fond", obj("photo", 540, 900, 1.3, classe=8, legende="Gravure — 1803", fond="#c8b890"), d=dict(couleur="#1a1a20"), fx=["sepia"], son=["boing"]),
  P("Le patron le convoque : <i>« Qui êtes-vous ? »</i>", "bureau", por("patron", 540, 1150, 1.45, "colere", parle=True), cl="dlg"),
  P("<i>« Je suis maudit. Je ne peux pas mourir tant que je ne suis pas embauché en CDI. »</i>", "bureau", por("stag", 540, 1150, 1.45, "triste", parle=True), cl="dlg"),
  P("<i>« Ça fait trois siècles. »</i>", "bureau", por("stag", 540, 1100, 1.6, "triste"), cam=zoom(1, 1.2, 540, 1000), cl="dlg", son=["gong"]),
  P("Silence dans le bureau.", "bureau", por("patron", 540, 1150, 1.45, "surpris"), son=["tic"]),
  P("Le patron tend une feuille : <i>« On peut vous proposer… un nouveau stage de six mois. »</i>", "bureau", por("patron", 540, 1150, 1.45, "sourire", parle=True), cl="dlg"),
  P("Le stagiaire hoche la tête, épuisé : <i>« Comme d'habitude. »</i>", "bureau", por("stag", 540, 1150, 1.45, "triste"), cl="dlg", son=["trombone"]),
]))

# 23. Le mariage et le pigeon
thomas = perso("claire", "brun", "court", ("costume", "#1a1a22", "#f2efe8", dict(c3="#1a1a1a")), ("#1a1a22", "#1a1a22"))
mariee = perso("mate", "noir", "chignon", ("robe", "#f6f4f0", "#f6f4f0", dict(collier=1)), ("#f6f4f0", "#f6f4f0", dict(robe=1)), levres=True)
maire = perso("rosee", "gris", "chauve", ("costume", "#2a2a3a", "#f2efe8"), ("#2a2a3a", "#2a2a3a"), age=1, lunettes=True)
HISTOIRES.append(H("23", "Le mariage et le pigeon", "drole", dict(thomas=thomas, mariee=mariee, maire=maire), [
  P("Le jour de son mariage, au moment de dire « oui »…", "mairie", pied("thomas", 380, 1720, .78, "sourire"), pied("mariee", 700, 1720, .78, "sourire"), fx=["coeurs"]),
  P("…un pigeon lui <b>vole l'alliance</b>.", "mairie", a("oiseau", 540, 900, .9, type="pigeon", vol=1, dx=500, dy=-500), obj("bague", 560, 870, .3, dx=500, dy=-500), son=["whoosh", "boing"]),
  P("Toute la noce se lance à sa poursuite.", "rueJour", pied("thomas", 330, 1700, .7, "colere", marche=1.5, bras="haut"), pied("mariee", 560, 1700, .7, "colere", marche=1.5), pied("maire", 800, 1700, .7, "peur", marche=1.5), son=[("pas", .1, 10)]),
  P("Le maire, les témoins… et la grand-mère en fauteuil électrique.", "rueJour", pied("maire", 540, 1700, .8, "terreur", marche=2, bras="haut", dx=-400), son=["klaxon"]),
  P("Le pigeon se pose sur la statue du parc.", "parc", a("oiseau", 590, 790, .35, type="pigeon"), d=dict(statue=1), cam=zoom(1, 1.4, 560, 850), son=["boing"]),
  P("La mariée enlève ses talons. Et grimpe sur la statue.", "parc", pied("mariee", 540, 1500, .6, "colere", bras="haut", dy=-400), d=dict(statue=1), son=["whoosh"]),
  P("Elle récupère la bague. Les passants <b>applaudissent</b>.", "parc", por("mariee", 540, 1150, 1.45, "rire"), obj("bague", 800, 1300, .4), d=dict(statue=1), son=["applaudir"]),
  P("Le maire, essoufflé, improvise la cérémonie sur place.", "parc", por("maire", 540, 1150, 1.45, "sourire", parle=True), d=dict(statue=1)),
  P("Le pigeon se pose sur son épaule. Il est sur <b>toutes les photos</b>.", "parc", pied("thomas", 330, 1720, .78, "rire"), pied("mariee", 620, 1720, .78, "rire"), a("oiseau", 860, 1600, .35, type="pigeon"), d=dict(statue=1), fx=["confettis", "flash"], son=["fanfare"]),
]))

# 24. L'ado et le fantôme ringard
lucas = perso("rosee", "blond", "meche", ("sweat", "#6a3a8a", "#f2efe8"))
fant = perso("grise", "brun", "meche", ("veste", "#c83a8a", "#5ae0ff"), alpha=.75, moustache=True)
HISTOIRES.append(H("24", "L'ado et le fantôme ringard", "drole", dict(lucas=lucas, fant=fant), [
  P("Lucas emménage dans une maison hantée.", "maisonNuit", son=["chuchote"]),
  P("Le fantôme : un homme des années 80, en blouson à épaulettes.", "salonG", por("fant", 540, 1150, 1.45, "mechant"), d=dict(lampe=.4), fx=["froid"], son=["glitch"]),
  P("Il fait clignoter les lumières. Lucas le filme : <i>« Trop bien, refais-le ! »</i>", "salonG", por("lucas", 540, 1150, 1.45, "rire", parle=True, mains="tient"), d=dict(lampe=1), cl="dlg", fx=["glitch"]),
  P("Le fantôme se vexe. Il hurle dans les murs.", "salonG", por("fant", 540, 1150, 1.5, "colere", parle=True, tremble=4), d=dict(lampe=.4), son=["chuchote"], secoue=4),
  P("Lucas met le cri en musique. La vidéo <b>cartonne</b>.", "fond", obj("telephone", 540, 900, 1.5, heure="♪", msgs=["❤ 1 200 000"]), d=dict(couleur="#2a1040"), son=["fanfare"]),
  P("Le fantôme découvre le smartphone. Il veut un compte, lui aussi.", "salonG", por("fant", 540, 1150, 1.45, "sourire", mains="tient"), d=dict(lampe=1)),
  P("Trois semaines plus tard : <b>5 millions</b> d'abonnés. Il passe ses nuits à danser.", "studio", por("fant", 540, 1150, 1.45, "rire", saute=2), son=["fouleRire"]),
  P("Lucas n'arrive plus à dormir. Il appelle un exorciste.", "chambreEnfant", por("lucas", 540, 1150, 1.45, "triste", mains="tient"), d=dict(nuit=1), fx=["zzz"]),
  P("L'exorciste arrive, voit le fantôme… et demande un <b>selfie</b>.", "salonG", por("fant", 330, 1250, 1.0, "rire"), por("lucas", 780, 1250, 1.0, "triste"), d=dict(lampe=1), fx=["flash"], son=["pop", "trombone"]),
]))

# 25. La machine à café qui sait tout
kevin = perso("claire", "roux", "court", ("costume", "#3a4a5a", "#f2efe8"), barbe=[150, 70, 30])
dir_ = perso("brune", "noir", "carre", ("veste", "#1a1a1a", "#f2efe8"), lunettes=True, levres=True)
HISTOIRES.append(H("25", "La machine à café qui sait tout", "drole", dict(kevin=kevin, dir=dir_), [
  P("Au bureau, la nouvelle machine à café <b>parle</b>.", "bureau", d=dict(machine=1, texteMachine="BONJOUR !"), cam=zoom(1, 1.3, 860, 1150), son=["bip"]),
  P("Elle salue chaque employé par son prénom.", "bureau", d=dict(machine=1, texteMachine="SALUT KEVIN"), cam=zoom(1.3, 1.6, 900, 1050), son=["bip"]),
  P("Puis elle donne des conseils : <i>« Kevin, ton chef va te demander le dossier. »</i>", "bureau", por("kevin", 400, 1250, 1.1, "surpris"), d=dict(machine=1, texteMachine="DOSSIER !!"), cl="voix"),
  P("Elle a raison. <b>Toujours.</b>", "bureau", por("kevin", 540, 1150, 1.45, "peur"), son=["ding"]),
  P("Elle prédit les pannes, les ruptures, les promotions.", "bureau", d=dict(machine=1, texteMachine="PROMO : LISA"), cam=zoom(1.3, 1.6, 900, 1050)),
  P("Tout le monde lui demande son avis avant de décider.", "bureau", pied("kevin", 300, 1720, .7, "sourire"), pied("dir", 560, 1720, .7, "sourire"), d=dict(machine=1, texteMachine="OUI"), son=["bip", ("bip", .6)]),
  P("Un jour, la direction veut la remplacer par un modèle moins cher.", "bureau", por("dir", 540, 1150, 1.45, "severe", parle=True), d=dict(machine=1)),
  P("<i>« Si je pars, je dis à tout le monde qui mange les yaourts du frigo. »</i>", "bureau", d=dict(machine=1, texteMachine="J'AI DES NOMS", ecranMachine="#ff3a2a"), cam=zoom(1.4, 1.7, 900, 1050), cl="voix", son=["gong"]),
  P("Aujourd'hui, la machine a un <b>badge</b>, un parking… et une place à la réunion du lundi.", "fond", obj("badge", 540, 900, 1.6, titre="DIRECTION", nom="M. Café"), d=dict(couleur="#1a2030"), son=["fanfare"]),
]))

# 26. Le super-héros de quartier
momo = perso("brune", "noir", "rase", ("tshirt", "#2a5aa0", "#e8d040", dict(motif="M")), ("#2a5aa0", "#2a2a3a", dict(cape="#c83a2a")))
fille = perso("claire", "blond", "tresses", ("pull", "#e07a9a"), ("#e07a9a", "#4a4a6a", dict(robe=1)), age=2)
HISTOIRES.append(H("26", "Le super-héros de quartier", "drole", dict(momo=momo, fille=fille), [
  P("Momo découvre qu'il a un super-pouvoir : il peut <b>arrêter le temps</b>.", "rueJour", pied("momo", 540, 1700, .85, "surpris", bras="haut"), fx=["flash"], son=["whoosh"]),
  P("Pendant exactement… <b>3 secondes</b>.", "fond", led("0:03", 540, 860, 520, 220, "#5ae0ff"), d=dict(couleur="#0a1020"), son=["bip", ("bip", 1), ("bip", 2)]),
  P("Il essaie d'arrêter un voleur. 3 secondes : juste assez pour courir un mètre.", "rueJour", pied("momo", 300, 1700, .8, "colere", marche=2, dx=120), a("ombre", 800, 1700, .7, dx=200), son=["boing"]),
  P("Il essaie de rattraper un vase qui tombe. Il le touche du bout du doigt.", "salonG", pied("momo", 540, 1750, .85, "peur", bras="avant"), d=dict(lampe=1), son=["verre"]),
  P("Ses amis se moquent : <i>« Super Momo, trois secondes de gloire ! »</i>", "rueJour", por("momo", 540, 1150, 1.45, "triste"), cl="dlg", son=["fouleRire"]),
  P("Un jour, une petite fille lâche la main de sa mère. Un <b>bus</b> arrive.", "rueJour", pied("fille", 540, 1800, .9, "surpris"), son=["klaxon"], secoue=4),
  P("Trois secondes. Momo bondit, la prend dans ses bras, roule sur le trottoir.", "rueJour", pied("momo", 300, 1720, .85, "severe", bras="porte", dx=400), fx=["froid"], son=["whoosh", ("whoosh", 1)]),
  P("Le temps repart. Le bus passe.", "rueJour", fx=["flash"], son=["klaxon", ("whoosh", .4)], secoue=6),
  P("La petite fille le regarde : <i>« T'es un super-héros ? »</i>", "rueJour", por("fille", 540, 1150, 1.45, "surpris", parle=True), cl="dlg"),
  P("Momo sourit : <i>« À temps partiel. »</i>", "rueJour", por("momo", 540, 1150, 1.45, "sourire"), cl="dlg", fx=["chaud"], son=["fanfare"]),
]))

# 27. Le perroquet témoin
comm = perso("rosee", "chatain", "court", ("costume", "#3a3a3a", "#f2efe8", dict(c3="#5a2a2a")), age=1, moustache=True)
jeuneP = perso("foncee", "noir", "court", ("uniforme", "#1a2a5a", "#d8d2c4"), casquette="#1a2a5a")
HISTOIRES.append(H("27", "Le perroquet témoin", "drole", dict(comm=comm, jp=jeuneP), [
  P("Un perroquet est le <b>seul témoin</b> d'un cambriolage.", "salonG", a("oiseau", 540, 1600, 1.4), d=dict(lampe=1), son=["sifflet"]),
  P("La police l'interroge.", "bureau", por("comm", 330, 1250, 1.0, "severe", parle=True), a("oiseau", 800, 1750, .9)),
  P("Il répète tout… dans le désordre, avec la voix de tous ceux qu'il connaît.", "bureau", a("oiseau", 540, 1700, 1.4, parle=True), son=["rire"]),
  P("<i>« Où sont les clés ? »</i> avec la voix de la boulangère.", "bureau", a("oiseau", 540, 1700, 1.4, parle=True), cl="voix", son=["boing"]),
  P("<i>« Chérie, tu as éteint le four ? »</i> avec celle du voisin.", "bureau", a("oiseau", 540, 1700, 1.4, parle=True), cl="voix", son=["boing"]),
  P("Le commissaire veut abandonner.", "bureau", por("comm", 540, 1150, 1.45, "triste")),
  P("Puis le perroquet siffle une sonnerie. Une vieille chanson très particulière.", "bureau", a("oiseau", 540, 1700, 1.4, parle=True), son=["sonnerie"]),
  P("Le jeune policier pâlit. C'est la sonnerie… <b>du commissaire</b>.", "bureau", por("jp", 540, 1150, 1.45, "surpris"), son=["gong"]),
  P("Le perroquet ajoute, avec sa voix : <i>« Le butin est dans le coffre de ma voiture. »</i>", "bureau", por("comm", 330, 1250, 1.0, "terreur"), a("oiseau", 800, 1750, .9, parle=True), cl="voix", son=["trombone"]),
]))
