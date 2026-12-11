from _outils import *
HISTOIRES = []

# 11. 72 heures sur le toit
samir = perso("brune", "noir", "court", ("sweat", "#c83a2a", "#f2efe8"), ("#c83a2a", "#2a3a5a"))
soeur = perso("brune", "noir", "tresses", ("pull", "#e8b030"), ("#e8b030", "#3a3a6a", dict(robe=1)), age=2)
V = dict(inonde=.55, toit=1)
HISTOIRES.append(H("11", "72 heures sur le toit", "survie", dict(samir=samir, soeur=soeur), [
  P("Une inondation éclair recouvre la ville.", "ville", d=dict(inonde=.3, pluie=1), fx=["pluie", "eclair"], son=["tonnerre"]),
  P("Samir, 15 ans, se réfugie sur le toit avec sa petite sœur… et le chien du voisin.", "ville", pied("samir", 330, 1720, .75, "peur"), pied("soeur", 560, 1720, .75, "peur"), a("chien", 800, 1720, .5), d=V, fx=["pluie"]),
  P("Jour 1 : l'eau monte d'un étage par heure.", "ville", d=dict(inonde=.75, toit=1), titres=[("JOUR 1", "date", .1, 2.3)], fx=["pluie"], cam=zoom(1, 1.1, 540, 1300), son=["splash"]),
  P("Il récupère des bouteilles qui flottent.", "ville", pied("samir", 540, 1720, .85, "severe", bras="avant"), d=V, son=["splash"]),
  P("Jour 2 : la batterie est presque vide. Il écrit <b>SOS</b> avec des draps.", "ville", d=dict(V, sos=1), titres=[("JOUR 2", "date", .1, 2.3)], cam=zoom(1, 1.2, 540, 1600)),
  P("Jour 3 : un hélicoptère passe… sans les voir.", "ville", d=dict(V, sos=1), titres=[("JOUR 3", "date", .1, 2.3)], cam=zoom(1.2, 1, 540, 600), son=["bourdon", ("whoosh", 1)]),
  P("Sa sœur pleure.", "ville", por("soeur", 540, 1150, 1.4, "pleure"), d=V),
  P("Le chien aboie vers l'eau. Une <b>barque vide</b> dérive vers eux.", "ville", a("chien", 400, 1720, .7, miroir=1), d=V, son=["aboie", ("splash", 1.5)]),
  P("Samir saute à l'eau, l'attrape, ramène tout le monde à bord.", "ville", por("samir", 540, 1150, 1.45, "severe"), d=dict(inonde=.6), fx=["pluie"], son=["splash", ("whoosh", .6)], secoue=4),
  P("Ils pagaient vers la seule lumière de la ville : le <b>clocher</b>.", "ville", dict(k="glow", x=540, y=760, s=1, r=200, col="rgba(255,220,140,.9)", a=.9), d=dict(inonde=.6, nuit=1), son=["cloche"]),
  P("Le chien saute le premier.", "ville", a("chien", 540, 1700, .9, saute=2), d=dict(inonde=.6, nuit=1), fx=["chaud"], son=["aboie", "lumiere"]),
]))

# 12. La forêt sans nord
maya = perso("mate", "brun", "queue", ("veste", "#5a7a3a", "#e8e0d8"), ("#5a7a3a", "#3a3a2a", dict(sac="#c8702a")))
leo = perso("claire", "blond", "meche", ("sweat", "#3a5a8a", "#f2efe8"), ("#3a5a8a", "#2a2a2a", dict(sac="#8a3a2a")))
nils = perso("foncee", "noir", "rase", ("veste", "#8a5a2a", "#e8e0d8"), ("#8a5a2a", "#2a2a2a", dict(sac="#3a6a4a")))
HISTOIRES.append(H("12", "La forêt sans nord", "survie", dict(maya=maya, leo=leo, nils=nils), [
  P("Trois amis partent en randonnée. Pas de réseau.", "foret", pied("leo", 270, 1720, .7, "sourire", marche=1), pied("maya", 540, 1720, .75, "sourire", marche=1), pied("nils", 810, 1720, .72, "sourire", marche=1), son=[("pas", .1, 8)]),
  P("Le troisième jour, la boussole <b>tourne en rond</b>.", "fond", obj("boussole", 540, 900, 1.6, fou=1), d=dict(couleur="#1a2414"), son=["tic"]),
  P("Ils marquent les arbres d'une croix.", "foret", d=dict(croix=1, chemin=False), cam=zoom(1, 1.15, 300, 800)),
  P("Une heure plus tard, ils retombent sur leurs croix.", "foret", por("leo", 540, 1150, 1.4, "peur"), d=dict(croix=1, soir=1)),
  P("Puis sur des croix qu'ils n'ont <b>pas faites</b>. Couvertes de mousse.", "foret", d=dict(croix=4, chemin=False, soir=1), fx=["brume"], son=["montee"]),
  P("D'autres se sont perdus ici avant eux.", "foret", d=dict(nuit=1, croix=4), fx=["sombre"], son=["souffle"]),
  P("Maya a une idée : <i>« On ne cherche plus le chemin. On suit l'eau. »</i>", "foret", por("maya", 540, 1150, 1.45, "severe", parle=True), d=dict(nuit=1), cl="dlg"),
  P("Un ruisseau. Puis une rivière.", "foret", d=dict(riviere=1, chemin=False), son=["splash"]),
  P("Toute rivière finit par croiser des humains.", "foret", pied("maya", 540, 1650, .8, "severe", marche=1), d=dict(riviere=1, chemin=False), son=[("pas", .1, 6)]),
  P("Deux jours plus tard, ils sortent de la forêt. À 40 kilomètres du départ.", "rueJour", pied("leo", 270, 1720, .7, "rire", bras="haut"), pied("maya", 540, 1720, .75, "sourire"), pied("nils", 810, 1720, .72, "rire", bras="haut"), son=["oiseaux", "lumiere"]),
  P("Derrière eux, sur le dernier arbre, quelqu'un a gravé : <b>« Bravo. »</b>", "foret", txt("Bravo.", 540, 800, 110, col="#e8dcc0", style="italic 700"), d=dict(chemin=False), cam=zoom(1, 1.2, 540, 800), son=["frappe"]),
]))

# 13. Coincés dans le téléphérique
papy = perso("rosee", "blanc", "court", ("pull", "#8a2a2a"), age=1, barbe=True)
influ = perso("claire", "blond", "longlisse", ("veste", "#e8e0f0", "#e07ab0"), levres=True, lunettes="#e07ab0")
ado = perso("mate", "noir", "boucles", ("sweat", "#2a6a6a", "#f2efe8"))
cuis = perso("brune", "noir", "rase", ("tablier", "#2a2a2a", "#f2efe8"), moustache=True)
HISTOIRES.append(H("13", "Coincés dans le téléphérique", "survie", dict(papy=papy, influ=influ, ado=ado, cuis=cuis), [
  P("Le téléphérique s'arrête au-dessus du vide. En pleine tempête.", "montagne", d=dict(cable=1, tempete=1, cabineX=560), secoue=3, son=["craquement", "tonnerre"]),
  P("À bord : un grand-père, une influenceuse, un ado et un cuisinier.", "telepherique", por("papy", 230, 1300, .75, "peur"), por("influ", 450, 1300, .75, "peur"), por("ado", 660, 1300, .75, "surpris"), por("cuis", 870, 1300, .75, "severe")),
  P("La température chute. Les secours ne viendront pas avant l'aube.", "telepherique", por("influ", 540, 1150, 1.4, "peur"), d=dict(givre=1), fx=["froid"]),
  P("Le cuisinier partage ses sandwichs.", "telepherique", por("cuis", 540, 1150, 1.4, "sourire", parle=True)),
  P("L'influenceuse sacrifie sa batterie pour faire une lampe.", "telepherique", por("influ", 540, 1150, 1.4, "sourire"), d=dict(lampe=1), son=["bip"]),
  P("L'ado se souvient d'une vidéo : on se colle dos à dos pour garder la chaleur.", "telepherique", por("ado", 380, 1250, 1.0, "sourire", parle=True), por("papy", 720, 1250, 1.0, "sourire"), d=dict(lampe=1)),
  P("Toute la nuit, le grand-père raconte sa jeunesse en montagne. Pour qu'ils restent éveillés.", "telepherique", por("papy", 540, 1150, 1.45, "sourire", parle=True), d=dict(lampe=1), fx=["chaud"]),
  P("À l'aube, un <b>hélicoptère</b> approche.", "montagne", d=dict(cable=1, cabineX=560), cam=zoom(1, 1.2, 560, 700), son=["bourdon"]),
  P("Ils sont tous vivants.", "telepherique", por("papy", 230, 1300, .75, "rire"), por("influ", 450, 1300, .75, "rire"), por("ado", 660, 1300, .75, "rire"), por("cuis", 870, 1300, .75, "rire"), d=dict(tempete=0), fx=["chaud"], son=["lumiere"]),
  P("L'influenceuse n'a pas filmé une seule seconde. Pour la première fois, elle n'en a pas eu envie.", "telepherique", por("influ", 540, 1150, 1.45, "sourire"), d=dict(tempete=0), fx=["chaud"]),
]))

# 14. Le dernier humain du centre commercial
karl = perso("claire", "chatain", "court", ("veste", "#5a5a3a", "#e8e0d8"), ("#5a5a3a", "#2a2a2a", dict(sac="#3a3a3a")), barbe=[100, 70, 44])
HISTOIRES.append(H("14", "Le dernier humain du centre commercial", "survie", dict(karl=karl), [
  P("Karl se réveille dans un centre commercial. <b>Vide.</b>", "centreCommercial", pied("karl", 540, 1700, .85, "surpris"), d=dict(vide=1), son=["bourdon"]),
  P("Les escalators tournent. La musique joue. Plus personne.", "centreCommercial", d=dict(vide=1), cam=zoom(1, 1.2, 450, 1300)),
  P("Dehors, un brouillard épais. Quelque chose bouge dedans.", "centreCommercial", a("ombre", 540, 400, .2, alpha=.6), d=dict(vide=1, brouillard=1), cam=zoom(1.3, 1.6, 540, 200), son=["montee"]),
  P("Il survit des semaines. Le magasin de sport, la supérette, les jouets.", "centreCommercial", pied("karl", 540, 1700, .85, "severe", marche=1), d=dict(vide=1), son=[("pas", .1, 6)]),
  P("Un soir, un talkie-walkie grésille : <i>« Il y a quelqu'un ? »</i>", "fond", obj("talkie", 540, 950, 1.5, actif=1), d=dict(couleur="#0e1018"), cl="voix", son=["radio"]),
  P("Une voix de femme. Dans un autre centre commercial, de l'autre côté de la ville.", "fond", por("karl", 540, 1150, 1.45, "surpris", mains="tient"), d=dict(couleur="#14161e")),
  P("Ils parlent toutes les nuits pendant un mois.", "centreCommercial", por("karl", 540, 1150, 1.45, "rire", parle=True, mains="tient"), d=dict(vide=1), fx=["chaud"]),
  P("Puis ils décident de se rejoindre. En traversant le brouillard au même moment.", "ville", d=dict(nuit=1), fx=["brume", "brume"], son=["coeur"]),
  P("Au milieu du parking, deux lampes torches se cherchent.", "ville", obj("lampeTorche", 120, 1500, 1), obj("lampeTorche", 960, 1500, 1, rot=3.14), d=dict(nuit=1), fx=["brume"], son=[("pas", .1, 6)]),
  P("Et se trouvent.", "ville", dict(k="glow", x=540, y=1450, s=1, r=320, col="rgba(255,240,200,.9)", a=.9), d=dict(nuit=1), fx=["brume", "chaud"], son=["lumiere"]),
]))

# 15. Seule en mer
nav = perso("claire", "blond", "queue", ("veste", "#e8d040", "#2a2a2a"), ("#e8d040", "#2a3a5a"))
HISTOIRES.append(H("15", "Seule en mer", "survie", dict(nav=nav), [
  P("Une navigatrice fait le tour du monde en solitaire.", "mer", d=dict(bateau=1, soleil=1), son=["oiseaux"]),
  P("Une baleine percute son bateau.", "mer", a("baleine", 540, 1500, .9), d=dict(bateau=1, tempete=.3), secoue=10, son=["explosion"]),
  P("La coque se <b>fend</b>.", "mer", d=dict(bateau=1, fissure=1, tempete=.4), cam=zoom(1.4, 1.8, 600, 1180), son=["craquement"]),
  P("Elle colmate avec un sac-poubelle, du silicone… et ses chaussures.", "mer", por("nav", 540, 1150, 1.45, "severe"), d=dict(tempete=.4)),
  P("Elle écope pendant <b>18 heures</b>.", "mer", por("nav", 540, 1150, 1.45, "triste"), d=dict(tempete=.6), fx=["pluie"], titres=[("18 H", "date", .2, 2.4)], son=["splash", ("splash", 1.2)]),
  P("Il lui reste 4 litres d'eau.", "fond", obj("gourde", 540, 950, 1.8), d=dict(couleur="#0a1a2a")),
  P("Elle fabrique un dessalinisateur avec une bâche et une casserole.", "mer", por("nav", 540, 1150, 1.45, "sourire"), d=dict(soleil=1)),
  P("Jour 9 : un orage. Elle remplit tout en riant sous la pluie.", "mer", por("nav", 540, 1150, 1.45, "rire"), d=dict(tempete=.6), fx=["pluie"], titres=[("JOUR 9", "date", .1, 2.2)], son=["tonnerre"]),
  P("Jour 14 : un cargo passe. Il ne la voit pas.", "mer", d=dict(bateau=1, cargo=200), titres=[("JOUR 14", "date", .1, 2.2)], son=["bourdon"]),
  P("Elle tire sa <b>dernière fusée</b> de détresse.", "mer", dict(k="glow", x=540, y=400, s=1, r=200, col="rgba(255,60,40,.95)", a=1), d=dict(bateau=1, nuit=1), son=["whoosh", ("explosion", .8)]),
  P("Le cargo fait demi-tour.", "mer", d=dict(bateau=1, cargo=600, soleil=1), son=["klaxon", "lumiere"]),
  P("Une semaine plus tard, elle repart. Son tour du monde n'est pas fini.", "mer", por("nav", 540, 1150, 1.45, "sourire"), d=dict(soleil=1), fx=["chaud"]),
]))

# 16. Le bunker
pere16 = perso("rosee", "chatain", "court", ("pull", "#4a5a3a"), barbe=[90, 60, 40])
mere16 = perso("claire", "brun", "queue", ("pull", "#7a4a5a"))
voisin = perso("rosee", "gris", "chauve", ("tshirt", "#e8e0d0"), age=1, moustache=True)
HISTOIRES.append(H("16", "Le bunker", "survie", dict(pere=pere16, mere=mere16, voisin=voisin), [
  P("Une alerte retentit. Une famille s'enferme dans le bunker du jardin.", "jardin", d=dict(bunker=1), fx=["alarme"], son=["sonnerie"]),
  P("La porte se verrouille pour <b>30 jours</b>. C'est le protocole.", "bunker", d=dict(compteur="30 J"), son=["porte"]),
  P("Jour 5 : on frappe. <i>« Ouvrez ! Je suis votre voisin ! »</i>", "bunker", d=dict(compteur="25 J"), cl="voix", son=["coups3"], secoue=3),
  P("Le père refuse. Le protocole est clair.", "bunker", por("pere", 540, 1150, 1.45, "severe"), d=dict(compteur="25 J")),
  P("Jour 12 : on frappe encore. La même voix… mais elle <b>rit</b>.", "bunker", d=dict(compteur="18 J"), fx=["sombre"], son=["coups3", ("rire", 2)]),
  P("Jour 30 : la porte s'ouvre.", "bunker", d=dict(compteur="0 J", volant=1.2), fx=["flash"], son=["grince"]),
  P("Dehors, tout est normal. Les voisins tondent leur pelouse.", "jardin", pied("pere", 330, 1720, .75, "surpris"), pied("mere", 600, 1720, .75, "surpris"), d=dict(bunker=1), son=["oiseaux"]),
  P("L'alerte était un exercice. Personne n'est venu frapper.", "jardin", por("mere", 540, 1150, 1.45, "surpris"), d=dict()),
  P("Le voisin leur fait coucou : <i>« Vous étiez partis en vacances ? »</i>", "jardin", por("voisin", 540, 1150, 1.45, "sourire", parle=True, mains="leve"), cl="dlg"),
  P("Sur la porte du bunker, à l'extérieur : des traces de <b>griffes</b>.", "bunker", d=dict(griffes=1), cam=zoom(1.3, 1.7, 450, 650), fx=["rouge"], son=["frappe"]),
]))

# 17. Le désert
aine = perso("mate", "noir", "court", ("tshirt", "#c8b080"), ("#c8b080", "#5a4a3a"), barbe=[30, 24, 20])
cadet = perso("mate", "noir", "boucles", ("tshirt", "#6a8aa0"), ("#6a8aa0", "#4a3a2a"))
HISTOIRES.append(H("17", "Le désert", "survie", dict(aine=aine, cadet=cadet), [
  P("Un 4x4 tombe en panne en plein désert.", "desert", d=dict(voiture=1), son=["explosion"]),
  P("À bord : deux frères qui ne se parlent plus depuis <b>cinq ans</b>.", "desert", por("aine", 300, 1250, 1.0, "severe"), por("cadet", 780, 1250, 1.0, "colere"), d=dict(voiture=1)),
  P("Ils doivent marcher 60 km, de nuit. Ils n'ont qu'une gourde.", "desert", obj("gourde", 540, 1000, 1.5), d=dict(nuit=1)),
  P("Ils se disputent. Sur la route, sur leur père, sur le passé.", "desert", por("aine", 300, 1250, 1.0, "colere", parle=True), por("cadet", 780, 1250, 1.0, "colere", parle=True), d=dict(nuit=1)),
  P("La deuxième nuit, le plus jeune <b>s'effondre</b>.", "desert", pied("aine", 540, 1700, .8, "peur", bras="avant"), d=dict(nuit=1), son=["coeur"]),
  P("L'aîné le porte sur son dos. Pendant des kilomètres.", "desert", pied("aine", 540, 1700, .85, "severe", marche=.6, bras="porte"), d=dict(nuit=1), son=[("pasLourd", .1, 5)]),
  P("Il lui raconte leurs souvenirs d'enfance, pour le garder éveillé.", "desert", por("aine", 540, 1150, 1.45, "sourire", parle=True, larmes=1), d=dict(nuit=1)),
  P("À l'aube, une route. Un camion s'arrête.", "desert", d=dict(route=1), son=["klaxon"]),
  P("Dans la cabine, l'aîné tend la gourde à son frère.", "desert", por("cadet", 540, 1150, 1.45, "surpris"), obj("gourde", 760, 1500, 1)),
  P("Il reste une gorgée. Il n'y avait <b>jamais touché</b>.", "desert", por("cadet", 540, 1150, 1.5, "pleure"), d=dict(route=1), fx=["chaud"], son=["lumiere"]),
]))

# 18. La grotte
cheffe = perso("claire", "roux", "queue", ("combi", "#fff"), casque=False, casquette="#e8d040")
jeune = perso("rosee", "blond", "court", ("veste", "#c83a2a", "#2a2a2a"), casquette="#e8d040")
HISTOIRES.append(H("18", "La grotte", "survie", dict(cheffe=cheffe, jeune=jeune), [
  P("Une équipe de spéléologues explore une grotte. L'eau se met à <b>monter</b>.", "grotte", d=dict(eau=.15), son=["splash"]),
  P("La sortie est noyée. L'air se raréfie.", "grotte", por("jeune", 540, 1150, 1.4, "peur"), d=dict(eau=.35, lampeY=900), son=["coeur"]),
  P("Il faut plonger dans un siphon de 30 mètres. <b>Sans rien voir.</b>", "grotte", d=dict(eau=.6, lum=.6), cam=zoom(1, 1.3, 540, 1500)),
  P("Le plus jeune n'a jamais plongé. Il panique.", "grotte", por("jeune", 540, 1150, 1.45, "terreur", tremble=2), d=dict(eau=.4)),
  P("La cheffe lui attache une corde à la taille.", "grotte", por("cheffe", 540, 1150, 1.45, "severe"), d=dict(eau=.4)),
  P("<i>« Tu ne vois rien, mais tu me sens. Je tire deux fois : tu nages. »</i>", "grotte", por("cheffe", 540, 1120, 1.5, "severe", parle=True), d=dict(eau=.4), cl="dlg"),
  P("Dans le noir total, la corde se tend. <b>Deux coups.</b>", "noir", son=["coup", ("coup", .5)], dur=3),
  P("Il nage. Il compte. 20 secondes. 40. Ses poumons brûlent.", "grotte", d=dict(eau=1.1, lum=.3), fx=["bulles", "sombre"], titres=[("40", "date", .8, 2.2)], son=["coeur"]),
  P("Une main l'attrape par le col.", "grotte", d=dict(eau=1.1, lum=.5), fx=["bulles"], son=["splash"], secoue=5),
  P("De l'air. Et au bout de la galerie : la <b>lumière du jour</b>.", "grotte", d=dict(eau=.2, jour=1), cam=zoom(1, 1.3, 540, 400), fx=["chaud"], son=["lumiere"]),
]))
