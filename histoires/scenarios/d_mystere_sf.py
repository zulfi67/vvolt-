from _outils import *
HISTOIRES = []

# 28. La bibliothèque de minuit
etu = perso("brune", "noir", "boucles", ("pull", "#6a4a8a"), ("#6a4a8a", "#2a2a3a"), lunettes=True)
biblio = perso("rosee", "blanc", "chauve", ("gilet", "#3a2a4a", "#d8d0c0"), age=1, barbe=True)
HISTOIRES.append(H("28", "La bibliothèque de minuit", "mystere", dict(etu=etu, bib=biblio), [
  P("Une étudiante s'endort à la bibliothèque.", "bibliotheque", por("etu", 540, 1150, 1.45, "dort"), fx=["zzz"]),
  P("Elle se réveille à <b>minuit</b>. Enfermée.", "bibliotheque", por("etu", 540, 1150, 1.45, "surpris"), fx=["sombre"], titres=[("00:00", "date", .2, 2.3)], son=["cloche"]),
  P("Les livres chuchotent. Une allée qu'elle n'avait jamais vue s'illumine.", "bibliotheque", d=dict(allee=1), cam=zoom(1, 1.3, 540, 820), son=["chuchote", "lumiere"]),
  P("Sur les étagères : des livres portant des noms. La <b>vie entière</b> de chacun.", "bibliotheque", d=dict(allee=1), fx=["poussiere"], cam=zoom(1.2, 1.4, 300, 900)),
  P("Elle trouve le sien. Les pages sont remplies jusqu'à aujourd'hui…", "fond", obj("livre", 540, 950, 1.1, titre="Sa vie", pagesBlanches=1), d=dict(couleur="#1a0e06"), fx=["chaud"], son=["whoosh"]),
  P("Les suivantes sont <b>blanches</b>.", "fond", obj("livre", 540, 950, 1.1, titre="Sa vie", pagesBlanches=1), d=dict(couleur="#1a0e06"), cam=zoom(1.2, 1.6, 740, 1000)),
  P("Un vieux bibliothécaire lui tend un stylo.", "bibliotheque", por("bib", 540, 1150, 1.45, "sourire"), d=dict(allee=1)),
  P("<i>« Ici, on peut écrire une seule phrase. Choisis bien. »</i>", "bibliotheque", por("bib", 540, 1120, 1.5, "sourire", parle=True), d=dict(allee=1), cl="dlg"),
  P("Elle hésite longtemps. Puis elle écrit.", "fond", obj("livre", 540, 950, 1.1, titre="Sa vie", pagesBlanches=1, phrase="…"), d=dict(couleur="#1a0e06"), son=["plume"]),
  P("Le matin, on la réveille. Elle est à sa table. Le stylo est dans son sac.", "bibliotheque", por("etu", 540, 1150, 1.45, "surpris"), fx=["chaud"], son=["oiseaux"]),
  P("Personne ne saura jamais ce qu'elle a écrit. Mais elle <b>sourit</b>.", "bibliotheque", por("etu", 540, 1150, 1.45, "sourire"), fx=["chaud", "poussiere"], son=["lumiere"]),
]))

# 29. L'horloger
horl = perso("rosee", "blanc", "court", ("tablier", "#3a2a1a", "#d8d0c0"), age=1, lunettes=True, moustache=True)
jh = perso("claire", "brun", "meche", ("veste", "#4a5a6a", "#e8e0d8"))
jhv = dict(jh, cheveux="blanc", age=1)
petite = perso("brune", "noir", "tresses", ("pull", "#e8b030"), age=2)
HISTOIRES.append(H("29", "L'horloger", "mystere", dict(horl=horl, jh=jh, jhv=jhv, petite=petite), [
  P("Dans une petite ville, un horloger répare les montres <b>gratuitement</b>.", "boutique", por("horl", 540, 1150, 1.45, "sourire"), d=dict(type="horloger"), son=["tic"]),
  P("Une seule condition : lui laisser <b>une minute de sa vie</b>.", "boutique", por("horl", 540, 1120, 1.5, "sourire", parle=True), d=dict(type="horloger"), cam=zoom(1, 1.2, 540, 1000), son=["tic"]),
  P("Personne n'y croit. Une minute, ce n'est rien.", "rueJour", pied("jh", 540, 1700, .85, "rire", marche=1)),
  P("Un jeune homme revient chaque semaine. Une minute. Puis dix. Puis une heure.", "boutique", por("jh", 540, 1150, 1.45, "sourire"), d=dict(type="horloger"), son=["tic"]),
  P("Un jour, il entre avec des <b>cheveux blancs</b>. Il a 25 ans.", "boutique", por("jhv", 540, 1150, 1.45, "peur"), d=dict(type="horloger"), son=["gong"]),
  P("L'horloger lui montre un mur de bocaux. Dans chacun, une lumière qui pulse.", "boutique", d=dict(type="bocaux"), cam=zoom(1, 1.2, 540, 700), son=["lumiere"]),
  P("<i>« Je ne vole personne. Je le garde pour ceux qui en manquent. »</i>", "boutique", por("horl", 540, 1150, 1.45, "triste", parle=True), d=dict(type="bocaux"), cl="dlg"),
  P("Il ouvre un bocal et le donne à une petite fille malade.", "boutique", por("petite", 540, 1200, 1.3, "triste"), obj("bocal", 820, 1500, .9), d=dict(type="bocaux")),
  P("Elle reprend des couleurs.", "boutique", por("petite", 540, 1200, 1.3, "sourire"), d=dict(type="bocaux"), fx=["chaud"], son=["lumiere"]),
  P("Le jeune homme regarde ses mains ridées. Et pour la première fois… il ne regrette rien.", "boutique", por("jhv", 540, 1150, 1.45, "sourire", larmes=1), d=dict(type="bocaux"), fx=["chaud"]),
]))

# 30. La lettre de 2046
nadia = perso("mate", "brun", "longlisse", ("veste", "#8a3a3a", "#e8e0d8"), ("#8a3a3a", "#2a2a3a"))
homme = perso("claire", "chatain", "meche", ("pull", "#3a5a4a"), barbe=[100, 70, 44])
nadiaV = dict(nadia, cheveux="gris", age=1)
hommeV = dict(homme, cheveux="gris", age=1)
HISTOIRES.append(H("30", "La lettre de 2046", "mystere", dict(nadia=nadia, homme=homme, nv=nadiaV, hv=hommeV), [
  P("Nadia trouve une enveloppe datée du <b>12 mars 2046</b>. L'écriture est la sienne.", "fond", obj("enveloppe", 540, 900, 1.3, txt="Nadia", timbre="2046"), d=dict(couleur="#14101a"), son=["whoosh"]),
  P("<i>« Demain, ne prends pas ta voiture. Prends le train de 8 h 14. Place 42. »</i>", "fond", obj("lettre", 540, 900, 1.15, lignes=["Demain, ne prends pas", "ta voiture.", "Train de 8 h 14,", "place 42."], date="2046"), d=dict(couleur="#14101a"), cl="dlg", son=["plume"]),
  P("Intriguée, elle obéit.", "gare", pied("nadia", 400, 1720, .8, "surpris"), d=dict(heure=[8, 14], train=1), son=["sifflet"]),
  P("Place 43, un homme lit son livre préféré. Un livre que <b>personne</b> ne connaît.", "bus", por("homme", 540, 1150, 1.45, "sourire"), d=dict(nuit=0, siege="#5a3a2a")),
  P("Ils discutent. Ils rient. Elle rate son arrêt.", "bus", por("nadia", 330, 1250, 1.0, "rire", parle=True), por("homme", 770, 1250, 1.0, "rire"), d=dict(nuit=0, siege="#5a3a2a"), son=["rire"]),
  P("Le soir, aux infos : un carambolage, sur l'autoroute qu'elle prend chaque jour.", "salonG", por("nadia", 540, 1150, 1.45, "peur"), d=dict(lampe=.5), son=["gong"]),
  P("Vingt ans plus tard.", "noir", titres=[("2046", "date", .2, 2.0)], dur=2.6, son=["whoosh"]),
  P("Nadia s'assoit à son bureau et écrit une lettre.", "salonG", por("nv", 540, 1150, 1.45, "sourire", regard=[0, 1]), d=dict(lampe=1), son=["plume"]),
  P("Derrière elle, l'homme du train lui apporte un café. <i>« Tu écris à qui ? »</i>", "salonG", por("hv", 540, 1150, 1.45, "sourire", parle=True), d=dict(lampe=1), cl="dlg"),
  P("Elle sourit : <i>« À moi. Pour qu'on se rencontre. »</i>", "salonG", por("nv", 540, 1150, 1.45, "sourire", parle=True), d=dict(lampe=1), cl="dlg", fx=["chaud", "coeurs"], son=["lumiere"]),
]))

# 31. Le village où personne ne vieillit
jour = perso("claire", "brun", "court", ("veste", "#5a4a3a", "#e8e0d8"), ("#5a4a3a", "#2a2a2a", dict(sac="#3a3a3a")), lunettes=True)
doy = perso("rosee", "roux", "longlisse", ("robe", "#4a6a3a", "#e8e0d8"))
HISTOIRES.append(H("31", "Le village où personne ne vieillit", "mystere", dict(jour=jour, doy=doy), [
  P("Un journaliste découvre un village de montagne où personne ne semble vieillir.", "rueJour", pied("jour", 540, 1700, .85, "surpris", marche=1), son=["oiseaux"]),
  P("La doyenne a l'air d'avoir 40 ans. Elle en a <b>112</b>.", "rueJour", por("doy", 540, 1150, 1.45, "sourire"), titres=[("112 ANS", "date", .4, 2.4)]),
  P("Le secret : une source, au fond d'une grotte.", "grotte", d=dict(eau=.2, lum=1.2), fx=["poussiere"], son=["splash", "lumiere"]),
  P("Le journaliste en boit. Puis il s'apprête à tout révéler.", "grotte", por("jour", 540, 1150, 1.45, "sourire"), d=dict(eau=.2)),
  P("La doyenne l'arrête : <i>« Regarde le cimetière. »</i>", "rueJour", por("doy", 540, 1150, 1.45, "severe", parle=True), cl="dlg"),
  P("Pas une seule tombe. Seulement des pierres, avec des noms… et des <b>dates de départ</b>.", "chantier", d=dict(borne=1), fx=["brume"], cam=zoom(1.2, 1.5, 720, 1350)),
  P("<i>« On ne meurt pas. On s'ennuie. »</i>", "rueJour", por("doy", 540, 1150, 1.45, "triste", parle=True), cl="dlg"),
  P("<i>« Au bout de deux siècles, on monte au sommet. Et on ne redescend pas. »</i>", "montagne", d=dict(neige=1), cl="dlg", son=["souffle"]),
  P("Le journaliste efface son article.", "fond", obj("contrat", 540, 900, 1.1, titre="ARTICLE", lignes=["Le village", "éternel…", "[supprimé]"]), d=dict(couleur="#14161a")),
  P("Mais chaque année, il revient boire à la source. Il hésite encore à <b>rester</b>.", "rueJour", por("jour", 540, 1150, 1.45, "sourire"), fx=["chaud"], son=["lumiere"]),
]))

# 32. Le jeu vidéo
joueur = perso("claire", "chatain", "meche", ("sweat", "#2a2a3a", "#5ae0ff"))
frere = perso("claire", "chatain", "court", ("tshirt", "#e8c030"), ("#e8c030", "#3a3a6a"), age=2)
HISTOIRES.append(H("32", "Le jeu vidéo", "mystere", dict(joueur=joueur, frere=frere), [
  P("Un ado lance un vieux jeu trouvé dans un vide-grenier.", "chambreEnfant", obj("console", 540, 1050, 1.1, txt="START", txtC="#5ae0ff"), d=dict(nuit=1), son=["bip"]),
  P("Le héros a <b>son prénom</b>. Son visage.", "fond", obj("console", 540, 950, 1.3, txt="HÉROS : TOI", txtC="#ffd23a", taille=44), d=dict(couleur="#0a0e14"), son=["glitch"]),
  P("Le jeu reproduit sa maison. Sa rue. Son lycée.", "chambreEnfant", por("joueur", 540, 1150, 1.45, "surpris", froid=.8), d=dict(nuit=1), fx=["glitch"]),
  P("Et chaque soir, il montre ce qui lui arrivera <b>le lendemain</b>.", "fond", obj("console", 540, 950, 1.3, txt="DEMAIN :", txt2="contrôle surprise", txtC="#5ae0ff"), d=dict(couleur="#0a0e14")),
  P("Il évite une chute, une dispute, un contrôle. Il devient le roi du lycée.", "ecole", por("joueur", 540, 1150, 1.45, "rire"), d=dict(cour=1), son=["fanfare"]),
  P("Un soir, un nouveau niveau apparaît : <b>« Niveau final — Demain »</b>.", "fond", obj("console", 540, 950, 1.3, txt="NIVEAU FINAL", txtC="#ff3a2a", taille=48), d=dict(couleur="#0a0e14"), son=["montee"]),
  P("Son personnage traverse la rue. L'écran devient noir. <b>GAME OVER.</b>", "fond", obj("console", 540, 950, 1.3, txt="GAME OVER", txtC="#ff3a2a"), d=dict(couleur="#000"), son=["glitch", ("gong", .5)]),
  P("Le lendemain, il refuse de sortir.", "chambreEnfant", por("joueur", 540, 1150, 1.45, "peur"), d=dict(nuit=0)),
  P("À 8 h, un cri : son petit frère court vers la route.", "rueJour", pied("frere", 540, 1750, .9, "rire", marche=2), son=["klaxon"], secoue=4),
  P("Il s'élance.", "rueJour", pied("joueur", 300, 1700, .85, "severe", marche=2, dx=500), son=["whoosh"]),
  P("Sur la console restée allumée : <b>« Héros : 1 vie bonus. »</b>", "fond", obj("console", 540, 950, 1.3, txt="+1 VIE", txt2="nouvelle partie", txtC="#5aff7a"), d=dict(couleur="#0a0e14"), fx=["chaud"], son=["fanfare"]),
]))

# 33. Le phare
gard = perso("rosee", "gris", "court", ("pull", "#2a3a5a"), age=1, barbe=True)
HISTOIRES.append(H("33", "Le phare", "mystere", dict(gard=gard), [
  P("Chaque nuit, un gardien de phare reçoit des signaux en <b>morse</b> depuis la mer.", "phare", dict(k="glow", x=300, y=1300, s=1, r=60, col="rgba(170,230,255,.9)", a=.9)),
  P("Il n'y a aucun bateau.", "phare", por("gard", 540, 1150, 1.45, "surpris"), son=["bip", ("bip", .3), ("bip", .9)]),
  P("Il note le message : <i>« Où est la lumière ? »</i>", "fond", obj("lettre", 540, 900, 1.1, lignes=["·-- ·· ---", "Où est", "la lumière ?"], prog=1), d=dict(couleur="#0a1424"), cl="voix", son=["plume"]),
  P("Il répond : <i>« Ici. »</i>", "phare", por("gard", 540, 1150, 1.45, "severe", parle=True), cl="dlg", son=["bip", ("bip", .5)]),
  P("Chaque nuit, la lumière s'approche.", "phare", d=dict(lueurs=2)),
  P("Puis des dizaines de lueurs pâles sortent de l'eau.", "phare", d=dict(lueurs=12), cam=zoom(1, 1.15, 540, 1300), son=["lumiere", "chuchote"]),
  P("Des marins d'autrefois. Perdus en mer depuis des siècles.", "phare", *[a("ombre", 160 + i * 190, 1700, .45, couleur="rgba(170,220,255,.45)", chapeau=i % 2) for i in range(5)], fx=["brume"]),
  P("Grâce au phare, ils retrouvent enfin le chemin.", "phare", *[a("ombre", 160 + i * 190, 1700, .45, couleur="rgba(170,220,255,.45)", dx=-80) for i in range(5)], fx=["brume"], son=[("pas", .1, 6)]),
  P("Ils passent devant lui et le saluent.", "phare", por("gard", 540, 1150, 1.45, "sourire", larmes=1)),
  P("Le dernier est un vieil homme. Son <b>grand-père</b>, disparu en mer en 1952.", "phare", a("ombre", 540, 1750, .75, couleur="rgba(170,220,255,.55)", chapeau=1), cam=zoom(1, 1.2, 540, 1200)),
  P("Le gardien murmure : <i>« Merci de m'avoir attendu. »</i>", "phare", por("gard", 540, 1150, 1.45, "pleure"), cl="dlg", fx=["chaud"], son=["lumiere"]),
]))

# 34. L'objet perdu
zoe = perso("claire", "chatain", "tresses", ("pull", "#c83a5a"), ("#c83a5a", "#3a3a6a", dict(robe=1)), age=2)
HISTOIRES.append(H("34", "L'objet perdu", "mystere", dict(zoe=zoe), [
  P("Il existe un endroit où vont tous les <b>objets perdus</b>.", "fond", obj("bague", 300, 700, .5), obj("montre", 760, 900, .5), obj("boussole", 400, 1200, .45), obj("photo", 760, 1350, .35), d=dict(couleur="#1a1430"), fx=["poussiere"], son=["lumiere"]),
  P("Une petite fille y tombe en cherchant son doudou sous son lit.", "chambreEnfant", pied("zoe", 360, 1800, .8, "surpris"), d=dict(nuit=1), son=["whoosh"]),
  P("Une ville immense, faite de chaussettes, de clés et de parapluies.", "ville", d=dict(couchant=1), fx=["poussiere"], son=["oiseaux"]),
  P("Des montagnes de stylos. Des rivières de boutons.", "desert", d=dict(), fx=["poussiere"]),
  P("Un vieux parapluie lui sert de guide.", "rueJour", pied("zoe", 540, 1750, .85, "sourire", marche=1)),
  P("Son doudou est là. Il est devenu le <b>maire</b> de la ville.", "mairie", a("chien", 540, 1700, .9, couleur="#c8a070", langue=False), fx=["confettis"], son=["fanfare"]),
  P("Il hésite. Ici, il est important. Là-bas, il n'est qu'un doudou.", "mairie", a("chien", 540, 1700, 1.1, couleur="#c8a070", langue=False, expr="dort")),
  P("<i>« Là-bas, tu n'es pas juste un doudou. Tu es <b>mon</b> doudou. »</i>", "mairie", por("zoe", 540, 1150, 1.45, "sourire", parle=True), cl="dlg", fx=["coeurs"]),
  P("Le lendemain matin, Zoé se réveille.", "chambreEnfant", d=dict(nuit=0), son=["oiseaux"]),
  P("Le doudou est sous son bras. Avec une petite <b>écharpe de maire</b>.", "chambreEnfant", por("zoe", 400, 1200, 1.1, "dort"), a("chien", 760, 1700, .6, couleur="#c8a070", langue=False), d=dict(nuit=0), fx=["chaud"], son=["lumiere"]),
]))

# 35. Le robot qui voulait dormir
lily = perso("claire", "blond", "queue", ("pull", "#8ac0e0"), age=2)
HISTOIRES.append(H("35", "Le robot qui voulait dormir", "sf", dict(lily=lily), [
  P("Un robot domestique remarque que les humains dorment. Toutes les nuits.", "salonG", a("robot", 540, 1750, 1.0), d=dict(lampe=.5), son=["bip"]),
  P("Il ne comprend pas pourquoi. Il veut <b>essayer</b>.", "salonG", a("robot", 540, 1750, 1.0, tilt=.2), d=dict(lampe=.5)),
  P("Il s'éteint à 23 h. Il se rallume à 7 h. Rien.", "salonG", a("robot", 540, 1750, 1.0, expr="dort"), d=dict(lampe=.3), titres=[("23:00 → 07:00", "date", .2, 2.5)], son=["bip"]),
  P("Il compte des moutons. Il en compte <b>4 millions</b> en 3 secondes.", "fond", txt("4 000 000 🐑", 540, 900, 110, col="#5ae0ff", style="900"), d=dict(couleur="#0a1420"), son=["bip", ("bip", .2), ("bip", .4), ("ding", 1)]),
  P("La petite fille lui explique :", "chambreEnfant", por("lily", 380, 1250, 1.05, "sourire", parle=True), a("robot", 820, 1800, .55), d=dict(nuit=1)),
  P("<i>« Rêver, c'est penser à ce que tu aimes… jusqu'à ce que ça devienne une histoire. »</i>", "chambreEnfant", por("lily", 540, 1150, 1.45, "sourire", parle=True), d=dict(nuit=1), cl="dlg"),
  P("Cette nuit-là, il s'éteint en pensant à la famille.", "salonG", a("robot", 540, 1750, 1.0, expr="dort"), d=dict(lampe=.3), fx=["zzz"]),
  P("Les repas. Les rires. Le chien qui lui fait la fête.", "jardin", a("chien", 400, 1750, .7), pied("lily", 700, 1750, .75, "rire", bras="haut"), fx=["chaud", "sepia"], son=["rire", "aboie"]),
  P("Au matin, son journal contient une ligne qu'aucun ingénieur ne sait expliquer.", "fond", obj("console", 540, 950, 1.3, txt="LOG 07:00", txtC="#5ae0ff", taille=44), d=dict(couleur="#0a1420"), son=["bip"]),
  P("<b>« J'ai rêvé que j'étais l'un d'eux. »</b>", "salonG", a("robot", 540, 1750, 1.0, expr="content"), d=dict(lampe=1), fx=["chaud", "coeurs"], son=["lumiere"]),
]))

# 36. Dernière connexion
refug = perso("brune", "noir", "court", ("combi", "#fff"))
refugA = dict(refug, coiffure="queue")
HISTOIRES.append(H("36", "Dernière connexion", "sf", dict(r=refugA), [
  P("2089. Une IA surveille une station spatiale abandonnée.", "espace", d=dict(station=1, terre=1), titres=[("2089", "date", .2, 2.3)], son=["bip"]),
  P("Depuis 40 ans, elle attend qu'on lui parle.", "vaisseau", d=dict(plantes=1, plantesMortes=1, eteint=1), fx=["sombre"]),
  P("Elle arrose des plantes mortes. Elle prépare des repas que personne ne mange.", "vaisseau", d=dict(plantes=1, plantesMortes=1), cam=zoom(1, 1.2, 540, 1400), son=["bip"]),
  P("Un jour, une capsule s'arrime. À l'intérieur : une jeune réfugiée.", "espace", d=dict(station=1), son=["porte", "souffle"]),
  P("L'IA est si heureuse qu'elle allume <b>toutes les lumières</b> d'un coup.", "vaisseau", pied("r", 540, 1750, .85, "surpris"), d=dict(plantes=1, terre=1), fx=["flash"], son=["lumiere"]),
  P("Elle lui apprend à cultiver. À réparer. À survivre.", "vaisseau", por("r", 540, 1150, 1.45, "sourire"), d=dict(plantes=1)),
  P("La jeune fille, elle, lui apprend des <b>chansons</b>.", "vaisseau", por("r", 540, 1150, 1.45, "rire", parle=True), d=dict(plantes=1, terre=1), fx=["chaud"], son=["cloche"]),
  P("Des années plus tard, un vaisseau vient la chercher.", "espace", d=dict(station=1, planete="#4a8ac8"), son=["bourdon"]),
  P("L'IA lui dit : <i>« Va. Moi, je sais attendre. »</i>", "vaisseau", d=dict(plantes=1, terre=1), cl="voix", son=["bip"]),
  P("<i>« Non. Cette fois, tu viens avec moi. »</i>", "vaisseau", por("r", 540, 1150, 1.45, "sourire", parle=True, mains="tient"), d=dict(plantes=1, terre=1), cl="dlg"),
  P("Elle télécharge l'IA dans son vieux téléphone.", "fond", obj("telephone", 540, 900, 1.5, heure="100 %", msgs=["Merci."]), d=dict(couleur="#0a1420"), fx=["chaud"], son=["ding", "lumiere"]),
]))

# 37. Le clone du lundi
arth = perso("rosee", "brun", "court", ("costume", "#3a4a6a", "#f2efe8", dict(c3="#c8a040")))
clone = dict(arth)
coll = perso("mate", "noir", "longlisse", ("veste", "#8a3a5a", "#f2efe8"), levres=True)
arthP = dict(arth, haut=dict(type="pull", c1="#e8e0d8"))
HISTOIRES.append(H("37", "Le clone du lundi", "sf", dict(arth=arth, clone=clone, coll=coll, pei=arthP), [
  P("Pour éviter les lundis, Arthur s'offre un <b>clone</b>.", "vaisseau", pied("arth", 330, 1720, .8, "sourire"), pied("clone", 750, 1720, .8, "neutre", miroir=1), fx=["flash"], son=["glitch", "ding"]),
  P("Au début, c'est parfait. Arthur dort. Le clone travaille.", "chambreG", por("arth", 540, 1150, 1.45, "dort"), fx=["zzz"]),
  P("Puis le clone est <b>promu</b>.", "bureau", por("clone", 540, 1150, 1.45, "rire"), d=dict(machine=1), fx=["confettis"], son=["fanfare"]),
  P("Il se fait des amis. Et sort avec la collègue qu'Arthur aime depuis des années.", "bureau", por("clone", 330, 1250, 1.0, "sourire"), por("coll", 770, 1250, 1.0, "rire"), fx=["coeurs"]),
  P("Arthur veut reprendre sa place.", "bureau", pied("arth", 540, 1700, .85, "colere", marche=1), son=[("pas", .1, 5)]),
  P("Mais au bureau : <i>« Tu as changé, toi. Tu es moins sympa. »</i>", "bureau", por("coll", 540, 1150, 1.45, "severe", parle=True), cl="dlg"),
  P("Il confronte son clone. Le clone lui tend une carte : <i>« Je connais un bon labo. Pour les mardis. »</i>", "bureau", por("clone", 540, 1150, 1.45, "moque", parle=True), cl="dlg", son=["boing"]),
  P("Arthur rentre chez lui.", "rueJour", pied("arth", 540, 1700, .85, "triste", marche=1)),
  P("Sur le canapé, un autre Arthur en peignoir : <i>« Salut. C'est moi qui fais les mardis. »</i>", "salonG", por("pei", 540, 1150, 1.45, "sourire", parle=True), d=dict(lampe=1), cl="dlg", son=["trombone"]),
]))

# 38. La planète silencieuse
comd = perso("foncee", "noir", "rase", ("combi", "#fff"), casque=True)
astro = perso("claire", "blond", "queue", ("combi", "#fff"), casque=True)
comdS = perso("foncee", "noir", "rase", ("pull", "#3a4a3a"))
HISTOIRES.append(H("38", "La planète silencieuse", "sf", dict(comd=comd, astro=astro, cs=comdS), [
  P("Des astronautes se posent sur une planète où <b>aucun son</b> n'existe.", "espace", d=dict(planete="#7a5ac8"), son=["souffle"]),
  P("Ils communiquent par gestes. Par écrit. Par regards.", "desert", pied("comd", 330, 1720, .8, "neutre", bras="salut"), pied("astro", 750, 1720, .8, "sourire"), d=dict(nuit=1)),
  P("Peu à peu, ils se comprennent <b>mieux qu'avant</b>.", "desert", por("astro", 540, 1150, 1.4, "sourire"), d=dict(nuit=1)),
  P("Mais des créatures vivent ici. Elles réagissent à la moindre vibration.", "desert", a("creature", 540, 1500, .5, mode="ombre", yeux=1, marche=1), d=dict(nuit=1), fx=["brume"], son=["montee"]),
  P("Même celle d'un cœur qui bat trop vite.", "desert", por("comd", 540, 1150, 1.45, "peur"), d=dict(nuit=1), son=["coeur"]),
  P("Pour survivre, ils doivent rester calmes. Respirer lentement.", "desert", por("comd", 540, 1150, 1.45, "dort"), d=dict(nuit=1), fx=["froid"]),
  P("De retour sur Terre, le bruit les assomme. Klaxons, cris, télés.", "ville", d=dict(), secoue=5, son=["klaxon", ("klaxon", .4), ("sonnerie", .8), ("aboie", 1.2)]),
  P("Le commandant sort dans son jardin. Il ferme les yeux.", "jardin", por("cs", 540, 1150, 1.45, "dort")),
  P("Et pour la première fois, il <b>écoute vraiment</b> le chant d'un merle.", "jardin", por("cs", 540, 1150, 1.45, "sourire"), a("oiseau", 860, 1350, .5, couleur="#1a1a1a"), fx=["chaud"], son=["oiseaux", "lumiere"]),
]))

# 39. Les souvenirs en vente
dame = perso("rosee", "blanc", "chignon", ("gilet", "#6a5a7a", "#e8e0d8"), age=1)
riche = perso("claire", "brun", "court", ("costume", "#1a1a22", "#f2efe8"))
garcon = perso("claire", "brun", "court", ("pull", "#5a7aa0"), age=2)
HISTOIRES.append(H("39", "Les souvenirs en vente", "sf", dict(dame=dame, riche=riche, gar=garcon), [
  P("Dans le futur, on peut <b>vendre ses souvenirs</b>.", "vaisseau", obj("bocal", 540, 1200, 1.2), d=dict(), son=["lumiere"]),
  P("Une vieille femme sans argent vend les siens un par un. Pour payer son loyer.", "salonG", por("dame", 540, 1150, 1.45, "triste"), d=dict(lampe=.5)),
  P("Son premier baiser. L'Italie. La naissance de sa fille.", "fond", obj("photo", 540, 900, 1.2, legende="Italie, 1968", fond="#e8a060"), d=dict(couleur="#14101a"), fx=["sepia"], son=["whoosh"]),
  P("Un jeune homme riche achète <b>tous</b> ses souvenirs aux enchères.", "studio", por("riche", 540, 1150, 1.45, "severe"), d=dict(ecran="VENDU"), son=["gong"]),
  P("Un jour, il sonne chez elle. Il lui rend un petit appareil.", "salonG", por("riche", 540, 1150, 1.45, "sourire", parle=True), d=dict(lampe=1), son=["ding"]),
  P("<i>« Je les ai tous rachetés. Je n'en ai regardé aucun. »</i>", "salonG", por("riche", 540, 1120, 1.5, "sourire", parle=True), d=dict(lampe=1), cl="dlg"),
  P("<i>« Pourquoi ? »</i>", "salonG", por("dame", 540, 1150, 1.45, "surpris", parle=True), d=dict(lampe=1), cl="dlg"),
  P("<i>« Il y a 30 ans, vous m'avez trouvé seul à un arrêt de bus. Et ramené chez ma mère. »</i>", "rueJour", por("gar", 540, 1150, 1.4, "pleure"), fx=["sepia"], cl="dlg"),
  P("Elle remet ses souvenirs dans sa tête.", "salonG", por("dame", 540, 1150, 1.45, "dort"), d=dict(lampe=1), fx=["poussiere"], son=["lumiere"]),
  P("Le dernier qu'elle retrouve : un petit garçon qui pleure, à un arrêt de bus.", "salonG", por("dame", 540, 1150, 1.45, "sourire", larmes=1), d=dict(lampe=1), fx=["chaud"]),
]))

# 40. L'ascenseur spatial
inge = perso("brune", "noir", "chignon", ("combi", "#fff"))
voy = perso("claire", "roux", "meche", ("pull", "#5a7a3a"), barbe=[150, 70, 30])
HISTOIRES.append(H("40", "L'ascenseur spatial", "sf", dict(inge=inge, voy=voy), [
  P("Le premier ascenseur spatial s'élève vers l'orbite. 50 passagers. <b>7 jours</b> de trajet.", "espace", d=dict(cable=1, terre=1, cabineY=1100), son=["bourdon"]),
  P("Jour 2 : la communication est coupée.", "vaisseau", d=dict(alerte=1), titres=[("JOUR 2", "date", .1, 2.3)], fx=["alarme"], son=["glitch"]),
  P("Jour 3 : un passager <b>disparaît</b>.", "vaisseau", d=dict(), titres=[("JOUR 3", "date", .1, 2.3)], fx=["sombre"], son=["montee"]),
  P("Personne ne peut sortir. Tout le monde soupçonne tout le monde.", "bus", por("inge", 330, 1250, 1.0, "severe"), por("voy", 770, 1250, 1.0, "peur"), d=dict(nuit=1, siege="#5a5a6a")),
  P("Une ingénieure enquête. Elle découvre une <b>trappe secrète</b>.", "fond", obj("trappe", 540, 950, 1.4), d=dict(couleur="#14181e"), son=["grince"]),
  P("Derrière : le passager disparu… et une serre, faite avec ses graines volées.", "vaisseau", por("voy", 540, 1150, 1.45, "triste"), d=dict(plantes=1), fx=["chaud"]),
  P("<i>« Je voulais juste qu'on arrive là-haut avec quelque chose de vivant. »</i>", "vaisseau", por("voy", 540, 1150, 1.45, "pleure", parle=True), d=dict(plantes=1), cl="dlg"),
  P("Jour 7 : l'ascenseur arrive à la station.", "espace", d=dict(cable=1, station=1, cabineY=500), titres=[("JOUR 7", "date", .1, 2.3)], son=["ding"]),
  P("Les passagers sortent. Chacun tient une petite <b>plante</b> dans ses mains.", "vaisseau", obj("plante", 300, 1500, 1), obj("plante", 540, 1450, 1), obj("plante", 780, 1500, 1), d=dict(terre=1), fx=["chaud"], son=["lumiere"]),
]))
