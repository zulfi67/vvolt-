from spec import *
HISTOIRES = []
FIN = ["FIN", "", 2.0]
NUIT = dict(nuit=1)
TEL = lambda **o: X("telephone", rx=-.3, **o)
ECRAN = lambda txt, col="#40ff80", fond="#001008", w=None: X("led", txt=txt, w=w or max(1.5, len(txt) * .24 + .3), h=.6, col=col, fond=fond, rx=0)

# ---------- 28. La bibliothèque de minuit ----------
ines = P3("brune", "noir", "long", 0x6a4a8a, 0x2a2a3a, "sweat", face="fille", lunettes=True)
bib = vieux(peau="rosee", cheveux="blanc", coiffure="court", haut=0x3a2a4a, type="manteau", face="barbe")
MIN = dict(minuit=1)
LIV = lambda titre, txt, **o: X("livre", titre=titre, txt=txt, **o)
HISTOIRES.append(H("28", "La bibliothèque de minuit", "mystere", dict(ines=ines, bib=bib), [
  L("Dans cette bibliothèque, il existe un livre avec <b>ton nom</b> dessus.", "bibliotheque", [], c="large:1", mv="av", o=dict(minuit=1, allee=1, livres=1), son=["chuchote"]),
  L("Inès révise tard. Trop tard. Elle s'endort sur ses cahiers.", "bibliotheque", [A("ines", "tableDort", "ferme")], c="moyen:ines", son=["tic"]),
  L("Quand elle rouvre les yeux, il est <b>minuit</b>. Tout est éteint.", "bibliotheque", [A("ines", "table", "surpris")], c="gros:ines", mv="choc", o=MIN, son=["cloche"], g=["00:00", "", .2]),
  L("Les portes sont verrouillées. Personne ne répond.", "bibliotheque", [A("ines", "fond", "peur", "frappe")], c="moyen:ines", o=MIN, son=["coups3"]),
  L("Puis les livres se mettent à <b>chuchoter</b>.", "bibliotheque", [A("ines", "allee", "terreur")], c="large:0", o=dict(minuit=1, livres=1), son=["chuchote", ("chuchote", 1.2)]),
  L("Au fond, une allée qu'elle n'avait jamais vue s'illumine.", "bibliotheque", [A("ines", "allee", "surpris", r=0)], c="large:0", o=dict(minuit=1, allee=1), son=["lumiere"]),
  L("Sur chaque livre, un nom. Et dedans… la <b>vie entière</b> de quelqu'un.", "fond", [], x=[LIV("Marc D.", ["Né en 1987", "Premier vélo à 6 ans", "Marié en 2015"])], c="insert", o=dict(couleur="#1a0e06"), son=["plume"]),
  L("Elle cherche. Longtemps. Puis elle trouve le sien.", "bibliotheque", [A("ines", "rayon", "surpris", "tient", obj="l")], x=[LIV("Inès", ["…"], id="l")], c="gros:ines", o=dict(minuit=1, allee=1)),
  L("Tout y est. Sa naissance. Ses chutes. Cette nuit, ici.", "fond", [], x=[LIV("Inès", ["Née un mardi", "Tombée du toboggan", "Ce soir : la bibliothèque"])], c="insert", mv="av", o=dict(couleur="#1a0e06")),
  L("Les pages suivantes sont <b>blanches</b>.", "fond", [], x=[LIV("Inès", [" "])], c="insert", mv="choc", o=dict(couleur="#1a0e06"), son=["frappe"]),
  L("Un vieux bibliothécaire sort de l'ombre. Il lui tend un stylo.", "bibliotheque", [A("bib", "bib", "sourire", "tient"), A("ines", "rayon", "surpris", r="vers:bib")], c="deux:bib:ines", o=dict(minuit=1, allee=1), son=["pas"]),
  L("« Ici, on a le droit d'écrire <b>une seule phrase</b>. Choisis bien. »", "bibliotheque", [A("bib", "bib", "sourire", "parle")], c="gros:bib", o=dict(minuit=1, allee=1)),
  L("Elle pense à tout. L'argent. La gloire. Ses examens.", "bibliotheque", [A("ines", "rayon", "fatigue", "tient", obj="l")], x=[LIV("Inès", [" "], id="l")], c="orbite:ines", o=dict(minuit=1, allee=1, livres=1)),
  L("Puis elle écrit. Une seule ligne.", "fond", [], x=[LIV("Inès", ["…"])], c="insert", o=dict(couleur="#1a0e06"), son=["plume", ("plume", .8)]),
  L("Le matin, on la réveille. Elle est à sa table. Tout est normal.", "bibliotheque", [A("ines", "tableDort", "surpris")], c="moyen:ines", son=["oiseaux"]),
  L("Un rêve, sûrement. Sauf qu'au fond de son sac… il y a le <b>stylo</b>.", "bibliotheque", [A("ines", "table", "surpris")], c="gros:ines", mv="av"),
  L("Personne ne saura ce qu'elle a écrit. Mais depuis, elle <b>sourit</b>.", "bibliotheque", [A("ines", "table", "sourire")], c="tgros:ines", son=["lumiere"]),
], fin=FIN))

# ---------- 29. L'horloger ----------
horl = vieux(peau="rosee", cheveux="blanc", coiffure="court", haut=0x3a2a1a, type="manteau", face="moustache", lunettes=True)
hugo = P3("claire", "brun", "meche", 0x4a5a6a, 0x2a2a3a, "costume")
hugoV = P3("claire", "blanc", "meche", 0x4a5a6a, 0x2a2a3a, "costume")
petite = enfant(peau="brune", cheveux="noir", coiffure="tresses", haut=0xe8b030, face="fille")
BOC = [X("bocal", at=[-1.0 + i * .5, 1.08, -.75], lueur=0x8ad8ff) for i in range(5)]
HISTOIRES.append(H("29", "L'horloger", "mystere", dict(horl=horl, hugo=hugo, hugoV=hugoV, petite=petite), [
  L("Cet horloger répare ta montre gratuitement. Le prix ? <b>Une minute de ta vie</b>.", "boutique", [A("horl", "derriere", "sourire")], c="moyen:horl", o=dict(type="horloger"), son=["tic", ("tic", .5), ("tic", 1)]),
  L("Dans une petite ville, sa boutique ne désemplit jamais.", "rueJour", [A("hugo", "trottoir", "sourire", "marche", va="passage")], c="large:0"),
  L("Une minute ? Franchement, qui s'en soucie ?", "rueJour", [A("hugo", "centre", "rire", "rit")], c="gros:hugo", son=["rire"]),
  L("Hugo, 25 ans, apporte sa montre cassée. Une minute.", "boutique", [A("hugo", "client", "sourire"), A("horl", "derriere", "sourire", "tient", obj="m")], x=[X("montre", id="m", anime="aiguilles")], c="deux:hugo:horl", o=dict(type="horloger"), son=["tic"]),
  L("La semaine suivante, il revient. Dix minutes. Pour son téléphone.", "boutique", [A("hugo", "client", "sourire", "tient", obj="t"), A("horl", "derriere", "neutre")], x=[TEL(id="t", heure="10 min")], c="moyen:hugo", o=dict(type="horloger")),
  L("Puis une heure. Puis une journée. Il revient <b>chaque semaine</b>.", "boutique", [A("hugo", "client", "rire")], c="gros:hugo", o=dict(type="horloger"), mv="tourne", son=["tic", ("tic", .5), ("tic", 1), ("tic", 1.5)]),
  L("Un matin, ses amis ne le reconnaissent plus.", "rueJour", [A("hugoV", "centre", "surpris")], c="moyen:hugoV"),
  L("Il a des <b>cheveux blancs</b>. Il a 25 ans.", "rueJour", [A("hugoV", "centre", "terreur", "visage")], c="gros:hugoV", mv="choc", son=["frappe"]),
  L("Il déboule dans la boutique : « Rendez-moi mon temps ! »", "boutique", [A("hugoV", "client", "colere", "poings", "parle"), A("horl", "derriere", "triste")], c="deux:hugoV:horl", o=dict(type="horloger"), son=["porte"]),
  L("Sans un mot, l'horloger soulève un rideau. Derrière : des dizaines de <b>bocaux</b>.", "boutique", [A("horl", "derriere", "neutre", "pointe")], c="large:0", o=dict(type="bocaux"), son=["lumiere"]),
  L("Dans chacun, une petite lumière qui pulse. Du temps.", "fond", [], x=[X("bocal", lueur=0x8ad8ff)], c="insert", mv="av", o=dict(couleur="#120c06"), son=["coeur"]),
  L("« Je ne vole personne. Je le garde… pour ceux qui en manquent. »", "boutique", [A("horl", "derriere", "triste", "parle")], c="gros:horl", o=dict(type="bocaux")),
  L("La porte s'ouvre. Une petite fille entre. Très pâle.", "boutique", [A("petite", "entree", "triste")], c="moyen:petite", o=dict(type="bocaux"), son=["cloche"]),
  L("L'horloger ouvre un bocal. Et le lui tend.", "boutique", [A("horl", "derriere", "sourire", "tient", obj="b"), A("petite", "client", "triste")], x=[X("bocal", id="b", lueur=0x8ad8ff)], c="deux:horl:petite", o=dict(type="bocaux"), son=["lumiere"]),
  L("La lumière l'enveloppe. Elle reprend des <b>couleurs</b>.", "boutique", [A("petite", "client", "sourire", "bras")], c="gros:petite", o=dict(type="bocaux"), fx=["coeurs"], son=["cristal"]),
  L("Hugo regarde ses mains ridées.", "boutique", [A("hugoV", "entree", "triste")], c="gros:hugoV", o=dict(type="bocaux")),
  L("Et pour la première fois… il ne regrette <b>rien</b>.", "boutique", [A("hugoV", "entree", "sourire"), A("petite", "client", "sourire", "salue")], c="moyen:hugoV", o=dict(type="bocaux"), son=["tic"]),
], fin=FIN))

# ---------- 30. La lettre de 2046 ----------
nadia = P3("mate", "brun", "long", 0x8a3a3a, 0x2a2a3a, "manteau", face="fille")
homme = P3("claire", "chatain", "meche", 0x3a5a4a, 0x2a2a3a, "sweat", face="barbe")
nadiaV = vieux(peau="mate", cheveux="gris", coiffure="long", haut=0x8a3a3a, type="manteau")
hommeV = vieux(peau="claire", coiffure="meche", haut=0x3a5a4a, type="sweat", face="barbe")
LET = X("lettre", titre="12 mars 2046", txt=["Demain, ne prends pas", "ta voiture.", "Train de 8 h 14,", "place 42."])
ENV = X("enveloppe", titre="Pour Nadia", txt=["", "12 mars 2046"])
HISTOIRES.append(H("30", "La lettre de 2046", "mystere", dict(nadia=nadia, homme=homme, nadiaV=nadiaV, hommeV=hommeV), [
  L("Nadia reçoit une lettre écrite de sa main. Datée de <b>2046</b>.", "fond", [], x=[ENV], c="insert", mv="choc", o=dict(couleur="#14101a"), son=["whoosh"]),
  L("Elle ne l'a jamais écrite. Pourtant, c'est bien son écriture.", "salonG", [A("nadia", "centre", "surpris", "lit", obj="l")], x=[X("lettre", id="l", titre="2046", txt=["…"])], c="gros:nadia", o=dict(soir=1)),
  L("« Demain, ne prends pas ta voiture. Prends le train de 8 h 14. <b>Place 42</b>. »", "fond", [], x=[LET], c="insert", mv="av", o=dict(couleur="#14101a"), son=["plume"]),
  L("Une blague ? Elle n'en dort pas de la nuit.", "chambreG", [A("nadia", "litAssis", "fatigue")], c="moyen:nadia", o=NUIT, son=["tic"]),
  L("8 h 14. Elle est sur le quai.", "gare", [A("nadia", "quai", "surpris")], c="large:0", o=dict(heure=[8, 14], train=[0, 1, 0, .9]), son=["sifflet"]),
  L("Place 42. À côté d'elle, un homme lit son livre préféré.", "train", [A("nadia", "place", "neutre"), A("homme", "voisin", "sourire", "lit", obj="b")], x=[X("livre", id="b", titre="Les Îles", txt=["…"])], c="deux:nadia:homme"),
  L("Un livre que <b>personne</b> ne connaît. Tiré à cent exemplaires.", "train", [A("homme", "voisin", "sourire", "lit", obj="b")], x=[X("livre", id="b", titre="Les Îles", txt=["…"])], c="gros:homme"),
  L("Ils discutent. Ils rient. Elle rate son arrêt. Puis le suivant.", "train", [A("nadia", "place", "rire", "rit"), A("homme", "voisin", "rire", "rit")], c="large:1", son=["rire"]),
  L("Le soir, aux infos : un énorme carambolage.", "salonG", [A("nadia", "canape", "peur")], c="moyen:nadia", o=dict(soir=1), son=["montee"]),
  L("Sur l'autoroute qu'elle prend <b>chaque matin</b>. À l'heure exacte.", "salonG", [A("nadia", "canape", "terreur", "mains")], c="gros:nadia", mv="choc", o=dict(soir=1), son=["frappe"]),
  L("Elle relit la lettre. Il n'y a rien d'autre. Juste… la place 42.", "salonG", [A("nadia", "canape", "triste", "lit", obj="l")], x=[X("lettre", id="l", titre="2046", txt=["…"])], c="moyen:nadia", o=dict(soir=1)),
  L("Vingt ans plus tard.", "noir", [], c="large", son=["tic", ("tic", .6)], g=["2046", "", .2]),
  L("Nadia s'installe à son bureau. Elle prend une feuille blanche.", "salonG", [A("nadiaV", "table", "neutre")], c="moyen:nadiaV", o=dict(soir=1, lampe=1)),
  L("Derrière elle, l'homme du train lui apporte un café. « Tu écris à qui ? »", "salonG", [A("nadiaV", "table", "sourire"), A("hommeV", "centre", "sourire", "parle", r="vers:nadiaV")], c="deux:nadiaV:hommeV", o=dict(soir=1, lampe=1)),
  L("Elle sourit : « À moi. »", "salonG", [A("nadiaV", "table", "sourire", "parle")], c="gros:nadiaV", o=dict(soir=1, lampe=1)),
  L("« Pour qu'on se <b>rencontre</b>. »", "fond", [], x=[ENV], c="insert", mv="av", o=dict(couleur="#14101a"), son=["lumiere"]),
], fin=FIN))

# ---------- 31. Le village où personne ne vieillit ----------
theo = P3("rosee", "chatain", "court", 0x5a6a3a, 0x2a2a3a, "manteau", lunettes=True)
mado = P3("claire", "brun", "chignon", 0x8a3a5a, 0x3a2a3a, "robe", face="fille")
HISTOIRES.append(H("31", "Le village où personne ne vieillit", "mystere", dict(theo=theo, mado=mado), [
  L("Dans ce village, la doyenne a <b>112 ans</b>. Elle en paraît quarante.", "rueJour", [A("mado", "trottoir", "sourire")], c="gros:mado", mv="choc", son=["ding"]),
  L("Théo est journaliste. Il est venu vérifier une rumeur.", "rueJour", [A("theo", "passage", "neutre", "marche", va="centre")], c="large:0"),
  L("Ici, personne ne vieillit. Pas une ride. Pas un cheveu blanc.", "rueJour", [A("theo", "centre", "surpris")], c="moyen:theo"),
  L("La doyenne, Madeleine, l'aborde en souriant.", "rueJour", [A("mado", "trottoir", "sourire", "parle", r="vers:theo"), A("theo", "centre", "surpris", r="vers:mado")], c="deux:mado:theo"),
  L("« Tu veux connaître le <b>secret</b> ? Suis-moi. »", "rueJour", [A("mado", "trottoir", "moque", "parle")], c="gros:mado"),
  L("Au fond d'une grotte : une source qui brille.", "grotte", [A("mado", "a", "sourire"), A("theo", "b", "surpris")], c="large:1", o=dict(eau=.2, lum=1.2), son=["lumiere"]),
  L("Théo en boit une gorgée. Il se sent… <b>neuf</b>.", "grotte", [A("theo", "b", "sourire", "penche")], c="moyen:theo", o=dict(eau=.2, lum=1.2), son=["splash"]),
  L("Il tient déjà son titre : « Le secret de la jeunesse éternelle ».", "grotte", [A("theo", "b", "rire", "tient", obj="t")], x=[TEL(id="t", txt="SCOOP")], c="gros:theo", o=dict(eau=.2, lum=1.2)),
  L("Madeleine l'arrête : « Viens d'abord voir le cimetière. »", "rueJour", [A("mado", "centre", "severe", "parle")], c="gros:mado"),
  L("Pas une seule tombe. Seulement des pierres… avec des <b>dates de départ</b>.", "foret", [A("theo", "sentier", "surpris")], c="large:0", o=dict(croix=1, soir=1), fx=["brume"], son=["souffle"]),
  L("« Ici, on ne meurt pas. On finit par s'<b>ennuyer</b>. »", "rueJour", [A("mado", "centre", "triste", "parle")], c="tgros:mado"),
  L("« Au bout de deux siècles, on monte au sommet. Et on ne redescend pas. »", "montagne", [], c="large:0", fx=["neige"], son=["souffle"]),
  L("Théo rentre chez lui. Il relit son article toute la nuit.", "bureau", [A("theo", "poste2", "fatigue")], c="moyen:theo", o=dict(vacille=.2)),
  L("Puis il appuie sur <b>Supprimer</b>.", "fond", [], x=[ECRAN("SUPPRIMER", col="#ff5040", fond="#140404")], c="insert", mv="choc", o=dict(couleur="#14161a"), son=["clac"]),
  L("Mais chaque année, il revient au village. Il boit à la source.", "grotte", [A("theo", "b", "sourire", "penche")], c="large:1", o=dict(eau=.2, lum=1.2)),
  L("Et chaque année, il hésite un peu plus à <b>rester</b>.", "rueJour", [A("theo", "centre", "sourire"), A("mado", "trottoir", "sourire", "salue")], c="deux:theo:mado", son=["oiseaux"]),
], fin=FIN))

# ---------- 32. Le jeu vidéo ----------
rayan = P3("mate", "noir", "pics", 0x2a6ac8, 0x2a2a3a, "sweat")
petitF = enfant(peau="mate", cheveux="noir", coiffure="court", haut=0xe8a030)
HISTOIRES.append(H("32", "Le jeu vidéo", "mystere", dict(rayan=rayan, frere=petitF), [
  L("Ce jeu vidéo connaissait <b>son avenir</b>. Jusqu'au dernier niveau.", "fond", [], x=[ECRAN("NIVEAU FINAL", col="#ff4060", fond="#140008")], c="insert", mv="choc", o=dict(couleur="#0a0e14"), son=["glitch"]),
  L("Rayan trouve une vieille console dans un vide-grenier. Deux euros.", "rueJour", [A("rayan", "trottoir", "sourire", "tient", obj="c")], x=[X("console", id="c", heure="2 €")], c="moyen:rayan", son=["oiseaux"]),
  L("Le soir, il la branche. Le héros du jeu porte <b>son prénom</b>.", "chambreEnfant", [A("rayan", "litAssis", "surpris", "tient", obj="c")], x=[X("console", id="c", txt="RAYAN")], c="moyen:rayan", o=NUIT, son=["bip"]),
  L("Il a son visage. Sa coiffure. Son sweat bleu.", "fond", [], x=[ECRAN("RAYAN", col="#40e0ff", fond="#000a14")], c="insert", mv="av", o=dict(couleur="#0a0e14"), son=["bip", ("bip", .4)]),
  L("Le jeu reproduit sa maison. Sa rue. Son lycée.", "chambreEnfant", [A("rayan", "litAssis", "peur", "tient", obj="c")], x=[X("console", id="c", txt="NIVEAU 2")], c="moyen:rayan", o=NUIT),
  L("Et chaque soir, il montre ce qui va arriver <b>le lendemain</b>.", "fond", [], x=[ECRAN("DEMAIN", col="#ffd040", fond="#140e00")], c="insert", o=dict(couleur="#0a0e14"), son=["glitch"]),
  L("Il évite une chute dans l'escalier. Une dispute. Un contrôle surprise.", "ecole", [A("rayan", "eleve2", "rire")], c="large:0", son=["craie"]),
  L("En un mois, il devient le <b>roi du lycée</b>.", "cour", [A("rayan", "centre", "rire", "bras")], c="contre:rayan", son=["applaudir"]),
  L("Un soir, un nouveau niveau apparaît.", "chambreEnfant", [A("rayan", "litAssis", "neutre", "tient", obj="c")], x=[X("console", id="c", txt="???")], c="moyen:rayan", o=NUIT, son=["bip"]),
  L("<b>« Niveau final — Demain. »</b>", "fond", [], x=[ECRAN("FINAL : DEMAIN", col="#ff4060", fond="#140008")], c="insert", mv="choc", o=dict(couleur="#0a0e14"), son=["frappe"]),
  L("Son personnage traverse la rue. L'écran devient noir. <b>Game over.</b>", "fond", [], x=[ECRAN("GAME OVER", col="#ff2030", fond="#000000")], c="insert", o=dict(couleur="#000000"), son=["glitch", ("gong", .8)]),
  L("Le lendemain, il refuse de sortir. Il ne quitte plus son lit.", "chambreEnfant", [A("rayan", "litAssis", "peur", "tremble")], c="moyen:rayan"),
  L("À 8 heures, un cri dehors. Son petit frère court vers la route.", "rueJour", [A("frere", "trottoir", "rire", "court", va=[-.4, 4.4, 1.57])], c="large:0", son=["rire"]),
  L("Une voiture arrive. Rayan ne réfléchit pas. Il <b>s'élance</b>.", "rueJour", [A("rayan", "trottoir2", "determine", "court", va="route")], c="moyen:rayan", mv="choc", son=["klaxon"]),
  L("Il attrape son frère. La voiture pile. À un mètre.", "rueJour", [A("rayan", "route", "peur", "bras"), A("frere", [-.6, 4.6, 1.57, "debout"], "surpris")], c="deux:rayan:frere", son=["craquement"]),
  L("Plus tard, sur la console restée allumée, un message clignote.", "chambreEnfant", [], x=[X("console", at=[.0, .7, .3], txt="…")], c="large:0", son=["bip"]),
  L("<b>« Héros : une vie bonus. »</b>", "fond", [], x=[ECRAN("+1 VIE", col="#40ff80", fond="#001008")], c="insert", mv="choc", o=dict(couleur="#0a0e14"), son=["fanfare"]),
], fin=FIN))

# ---------- 33. Le phare ----------
gaspard = vieux(peau="rosee", cheveux="gris", coiffure="court", haut=0x2a3a5a, type="manteau", face="barbe")
marin = lambda c, f="garcon": P3("claire", "brun", "court", c, 0x2a2a3a, "manteau", face=f, transparent=True)
grandpere = vieux(peau="rosee", coiffure="court", haut=0x3a3a4a, type="manteau", face="barbe", transparent=True)
HISTOIRES.append(H("33", "Le phare", "mystere", dict(gard=gaspard, m1=marin(0x3a4a6a), m2=marin(0x4a3a2a, "barbe"), m3=marin(0x2a4a4a, "moustache"), gp=grandpere), [
  L("Chaque nuit, ce gardien de phare reçoit un message en <b>morse</b>. Depuis la mer.", "phare", [], c="large:0", o=dict(morse=1), son=["bip", ("bip", .3), ("bip", .9)]),
  L("Gaspard vit seul ici depuis trente ans.", "phare", [A("gard", "seuil", "neutre")], c="moyen:gard", son=["souffle"]),
  L("Une nuit, une lumière clignote au large. Court. Long. Court.", "phare", [A("gard", "rocher", "surpris", "pointe")], c="dos:gard", o=dict(morse=1), son=["bip", ("bip", .5), ("bip", .8)]),
  L("Il n'y a <b>aucun bateau</b>.", "phare", [A("gard", "rocher", "peur")], c="gros:gard", o=dict(morse=1), son=["frappe"]),
  L("Il déchiffre le message : « Où est la lumière ? »", "fond", [], x=[X("lettre", titre="MORSE", txt=["· — —   · · · ·", "OÙ EST", "LA LUMIÈRE ?"])], c="insert", o=dict(couleur="#0a1424"), son=["plume"]),
  L("Il répond avec la lampe du phare : « <b>Ici.</b> »", "phare", [A("gard", "seuil", "determine", "leve")], c="gros:gard", son=["bip", ("bip", .4)]),
  L("Chaque nuit, la lumière s'approche un peu plus.", "phare", [], c="large:1", o=dict(lueurs=2, approche=[0, 1]), son=["souffle"]),
  L("Puis, une nuit, des dizaines de lueurs pâles sortent de l'eau.", "phare", [A("gard", "seuil", "terreur")], c="large:0", o=dict(lueurs=12, approche=[.2, .8]), son=["souffle", ("lumiere", .8)]),
  L("Des marins d'autrefois. Perdus en mer depuis des <b>siècles</b>.", "phare", [A("m1", "mer1", "neutre", "marche"), A("m2", "mer2", "neutre", "marche"), A("m3", "mer3", "neutre", "marche")], c="large:0", o=dict(lueurs=12, approche=.8), fx=["froid"]),
  L("Grâce au phare, ils ont enfin retrouvé le chemin.", "phare", [A("m1", "rocher", "sourire")], c="moyen:m1", o=dict(lueurs=6, approche=.8), fx=["froid"]),
  L("Un à un, ils passent devant lui. Et ils le saluent.", "phare", [A("gard", "seuil", "surpris"), A("m2", "quai", "sourire", "salue", r="vers:gard")], c="deux:gard:m2", o=dict(lueurs=6, approche=.8), fx=["froid"]),
  L("Le dernier est un vieil homme. Il s'arrête devant Gaspard.", "phare", [A("gp", "quai", "neutre", r="vers:gard"), A("gard", "seuil", "surpris", r="vers:gp")], c="moyen:gp", o=dict(lueurs=2, approche=.8), fx=["froid"]),
  L("C'est son <b>grand-père</b>. Disparu en mer en 1952.", "phare", [A("gard", "seuil", "pleure")], c="gros:gard", mv="choc", son=["coeur"]),
  L("Le vieil homme pose une main sur son épaule.", "phare", [A("gp", "quai", "sourire", "pointe", r="vers:gard"), A("gard", "seuil", "pleure", r="vers:gp")], c="deux:gp:gard", fx=["froid"]),
  L("Gaspard murmure : « Merci de m'avoir <b>attendu</b>. »", "phare", [A("gard", "seuil", "pleure", "parle")], c="tgros:gard"),
  L("Au matin, la mer est calme. Et pour la première fois, le phare peut s'éteindre.", "phare", [A("gard", "rocher", "sourire")], c="large:1", o=dict(aube=1), son=["oiseaux"]),
], fin=FIN))

# ---------- 34. L'objet perdu ----------
zoe = enfant(peau="claire", cheveux="roux", coiffure="couettes", haut=0xe86a8a, face="fille")
doudou = ANIMAL("poupee", k=1.1)
HISTOIRES.append(H("34", "L'objet perdu", "mystere", dict(zoe=zoe, doudou=doudou), [
  L("Il existe une ville où finissent tous les <b>objets perdus</b>.", "fond", [], x=[X("boussole"), X("montre", at=[-.35, 1.12, .1]), X("bague", at=[.35, 1.12, .1])], c="insert", mv="av", o=dict(couleur="#1a1430"), son=["cristal"]),
  L("Zoé a perdu son doudou. Elle le cherche partout. Même sous son lit.", "chambreEnfant", [A("zoe", "sol", "triste", "penche")], c="moyen:zoe", o=NUIT),
  L("Elle passe le bras… puis la tête… et elle <b>tombe</b>.", "chambreEnfant", [A("zoe", "sol", "terreur", "bras")], c="gros:zoe", mv="choc", o=NUIT, son=["whoosh"]),
  L("Elle atterrit dans une ville immense. Faite de chaussettes, de clés et de parapluies.", "rueJour", [A("zoe", "centre", "surpris")], c="large:2", o=dict(soir=1), son=["cristal"]),
  L("Des montagnes de stylos. Des rivières de boutons.", "desert", [A("zoe", "marche", "surpris", "marche")], c="large:0", o=dict(soir=1)),
  L("Un vieux parapluie lui sert de guide.", "rueJour", [A("zoe", "trottoir", "sourire", "marche", va="passage")], c="moyen:zoe", o=dict(soir=1), son=["pas"]),
  L("Au bout de la rue, la mairie. Et dans le fauteuil du maire…", "mairie", [A("zoe", "porte", "surpris")], c="large:0"),
  L("Son doudou. Il est devenu le <b>maire</b> de la ville.", "mairie", [A("doudou", [0, -2.65, 0, "debout", .98], "neutre")], c="moyen:doudou", mv="choc", son=["fanfare"]),
  L("« Zoé ? Tu es venue me chercher ? »", "mairie", [A("doudou", [0, -2.65, 0, "debout", .98], "neutre"), A("zoe", "centre", "joie", r="vers:doudou")], c="deux:zoe:doudou"),
  L("Il hésite. Ici, tout le monde le respecte. Là-bas, il n'est qu'un doudou.", "mairie", [A("doudou", [0, -2.65, 0, "debout", .98], "neutre")], c="gros:doudou"),
  L("Zoé s'approche. Et le serre très fort.", "mairie", [A("zoe", "centre", "sourire", "bras")], c="gros:zoe", son=["coeur"]),
  L("« Là-bas, tu n'es pas un doudou. Tu es <b>mon</b> doudou. »", "mairie", [A("zoe", "centre", "sourire", "parle")], c="tgros:zoe"),
  L("Le lendemain matin, Zoé se réveille dans son lit.", "chambreEnfant", [A("zoe", "litCouche", "ferme")], c="large:0", son=["oiseaux"]),
  L("Le doudou est là, sous son bras.", "chambreEnfant", [A("zoe", "litCouche", "sourire"), A("doudou", [-.8, .4, 3.14, "debout", .55], "neutre")], c="moyen:zoe"),
  L("Avec une toute petite <b>écharpe de maire</b>.", "chambreEnfant", [A("doudou", [-.8, .4, 3.14, "debout", .55], "neutre")], c="gros:doudou", mv="av", son=["fanfare"]),
], fin=FIN))
