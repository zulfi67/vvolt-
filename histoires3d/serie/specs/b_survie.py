from spec import *
HISTOIRES = []
FINV = ["FIN", "", 2.0]

# ---------- 11. 72 heures sur le toit ----------
samir = P3("brune", "noir", "court", 0xc83a2a, 0x2a3a5a, "sweat")
soeur = enfant(peau="brune", cheveux="noir", coiffure="tresses", haut=0xe8b030, bas=0x3a3a6a, type="robe")
chien = ANIMAL("chien", k=1.0)
T = dict(inonde=.55)
HISTOIRES.append(H("11", "72 heures sur le toit", "survie", dict(samir=samir, soeur=soeur, chien=chien), [
  L("En <b>une heure</b>, toute la ville a disparu sous l'eau.", "toits", [], c="large:0", o=dict(inonde=[.3, .55]), fx=["pluie", "eclair"], son=["tonnerre", "splash"]),
  L("Samir, quinze ans, se réfugie sur le toit avec sa petite sœur… et le chien du voisin.", "toits", [A("samir", "toit", "peur"), A("soeur", "coin", "peur", r="vers:samir"), A("chien", "centre")], c="large:1", o=T, fx=["pluie"]),
  L("<b>Jour 1</b>. L'eau monte d'un étage par heure.", "toits", [A("samir", "bord", "peur", "bas")], c="dos:samir", o=dict(inonde=[.55, .7]), fx=["pluie"], son=["splash"], g=["JOUR 1", "", .2]),
  L("Il récupère tout ce qui flotte. Des bouteilles. Un sac. Une bâche.", "toits", [A("samir", "bord", "determine", "penche")], c="moyen:samir", o=dict(inonde=.72), fx=["pluie"], son=["splash", ("splash", 1.4)]),
  L("Sa sœur ne dit rien. Elle serre le chien contre elle.", "toits", [A("soeur", "assis", "triste"), A("chien", [-.8, -.2, 0, "debout", 6.2])], c="gros:soeur", o=dict(inonde=.72), fx=["pluie"]),
  L("<b>Jour 2</b>. La batterie du téléphone est presque vide.", "fond", [], x=[X("telephone", rx=-.3, heure="2 %", txt="Aucun réseau", fond="#2a0808")], c="insert", o=dict(couleur="#06080c"), son=["bip"], g=["JOUR 2", "", .2]),
  L("Alors il écrit <b>SOS</b> sur le toit, avec des draps.", "toits", [A("samir", "centre", "determine", "penche")], c="large:1", o=dict(inonde=.75, sos=1), mv="monte"),
  L("<b>Jour 3</b>. Un hélicoptère passe au-dessus d'eux…", "toits", [A("samir", "toit", "espoir", "salue"), A("soeur", "coin", "espoir", "haut")], c="large:2", o=dict(inonde=.75, sos=1, helico=[0, 1]), son=["bourdon", ("whoosh", 1)], g=["JOUR 3", "", .2]),
  L("…et ne les voit <b>pas</b>.", "toits", [A("samir", "toit", "triste", "bas")], c="gros:samir", o=dict(inonde=.78, sos=1), fx=["sombre"]),
  L("Sa sœur se met à pleurer. Il n'a plus rien à lui promettre.", "toits", [A("soeur", "assis", "triste", "pleure"), A("samir", [-.4, -.4, 1.57, "sol", 5.55], "triste")], c="deux:soeur:samir", o=dict(inonde=.8, sos=1), fx=["pluie"]),
  L("Soudain, le chien <b>aboie</b> vers l'eau.", "toits", [A("chien", "bord")], c="moyen:chien", mv="choc", o=dict(inonde=.8, sos=1), son=["aboie", ("aboie", 1.0)]),
  L("Une <b>barque vide</b> dérive vers eux.", "toits", [], c="large:3", o=dict(inonde=.8, barque=[0, 1], sos=1), son=["splash"]),
  L("Samir n'hésite pas. Il saute.", "toits", [A("samir", "bord", "determine", "saute")], c="dos:samir", mv="choc", o=dict(inonde=.8, barque=1, sos=1), son=["whoosh", ("splash", .7)]),
  L("Il attrape la barque. Il ramène tout le monde à bord.", "toits", [A("samir", "barque", "determine", "bras"), A("soeur", "barqueAssis", "peur"), A("chien", [-.3, 6.2, 0, "debout", .1])], c="large:3", o=dict(inonde=.8, barque=1), son=["splash"]),
  L("Il fait nuit. Une seule lumière brille encore dans la ville : le <b>clocher</b>.", "toits", [A("samir", "barque", "determine")], c="large:4", o=dict(inonde=.8, barque=1, nuit=1), son=["cloche"]),
  L("Ils pagaient vers elle. Toute la nuit.", "toits", [A("samir", "barque", "determine", "bras"), A("soeur", "barqueAssis", "espoir")], c="moyen:samir", o=dict(inonde=.8, barque=1, nuit=1), son=[("splash", .3), ("splash", 1.8)]),
  L("Et quand ils arrivent, c'est le chien qui saute le <b>premier</b>.", "toits", [A("samir", "barque", "rire", "rit"), A("soeur", "barqueAssis", "rire", "applaudit")], c="deux:samir:soeur", o=dict(inonde=.8, barque=1, nuit=1), son=["aboie", "lumiere"]),
], fin=FINV))

# ---------- 12. La forêt sans nord ----------
maya = P3("mate", "noir", "queue", 0x3a8a5a, 0x3a3a44, "manteau")
leo = P3("rosee", "roux", "meche", 0xd87a2a, 0x2a3a5a, "sweat")
nils = P3("claire", "blond", "court", 0x3a5aa0, 0x4a4a3a, "tshirt", lunettes=True)
TROIS = lambda e="neutre", g=(): [A("maya", "sentier", e, *g), A("leo", "sentier2", e, *g), A("nils", "sentier3", e, *g)]
HISTOIRES.append(H("12", "La forêt sans nord", "survie", dict(maya=maya, leo=leo, nils=nils), [
  L("Si un jour tu te perds en forêt… ne cherche <b>surtout pas</b> le chemin.", "foret", [], c="large:3", o=dict(brume=1), mv="av", son=["souffle"]),
  L("Trois amis partent en randonnée. Pas de réseau. Pas de problème.", "foret", TROIS("sourire", ("marche",)), c="large:0", son=[("pas", .1, 8), "oiseaux"]),
  L("Le troisième jour, la boussole se met à <b>tourner en rond</b>.", "fond", [], x=[X("boussole", tourne=1)], c="insert", o=dict(couleur="#1a1a10"), son=["tic"]),
  L("Nils tapote l'écran de son téléphone. Rien.", "foret", [A("nils", "sentier", "surpris", "lit"), A("leo", "sentier2", "neutre")], c="gros:nils", o=dict(soir=1)),
  L("Alors ils marquent les arbres d'une croix. Pour ne plus tourner en rond.", "foret", [A("maya", "arbre", "determine", "frappe")], c="moyen:maya", o=dict(croix=1), son=["coup", ("coup", .6)]),
  L("Une heure plus tard, ils retombent sur leur <b>croix</b>.", "foret", TROIS("surpris"), c="large:2", o=dict(croix=2), mv="av", son=["montee"]),
  L("Ils repartent dans l'autre sens. Encore une croix.", "foret", [A("leo", "sentier", "peur", "droite")], c="gros:leo", o=dict(croix=3)),
  L("Puis des croix qu'ils n'ont <b>pas faites</b>. Couvertes de mousse.", "foret", [], c="large:2", mv="fixe", o=dict(croix=5, soir=1), fx=["sombre"], son=["souffle"]),
  L("Des dizaines. D'autres se sont perdus ici avant eux.", "foret", TROIS("peur"), c="large:3", mv="rec", o=dict(croix=5, soir=1), fx=["sombre"], son=["bourdon"]),
  L("Leo panique : « On va mourir ici ! »", "foret", [A("leo", "sentier", "terreur", "hurle")], c="tgros:leo", mv="choc", o=dict(croix=5, nuit=1), son=["frappe"]),
  L("Maya, elle, s'arrête. Elle écoute.", "foret", [A("maya", "sentier", "determine", "droite")], c="gros:maya", o=dict(nuit=1), son=["splash"]),
  L("« On ne cherche plus le chemin. On suit l'<b>eau</b>. »", "foret", [A("maya", "sentier", "determine", "parle", "pointe"), A("nils", "sentier2", "surpris")], c="epaule:nils:maya", o=dict(nuit=1)),
  L("Un ruisseau. Puis une <b>rivière</b>.", "foret", [A("maya", "riviere", "determine", "marche"), A("leo", [2.4, -2.8, 1.57], "neutre")], c="large:4", o=dict(riviere=1), son=["splash", ("pas", .3, 6)]),
  L("Toute rivière finit par croiser des humains.", "foret", TROIS("determine", ("marche",)), c="large:0", o=dict(riviere=1, soir=1), son=[("pas", .1, 8)]),
  L("Deux jours plus tard, ils sortent de la forêt. À <b>40 kilomètres</b> du départ.", "foret", TROIS("rire", ("rit",)), c="deux:maya:leo", o=dict(riviere=1), son=["oiseaux", "lumiere"]),
  L("Ils se retournent une dernière fois.", "foret", TROIS("sourire"), c="dos:maya", o=dict(croix=1)),
  L("Sur le dernier arbre, quelqu'un a gravé : « <b>Bravo.</b> »", "foret", [], c=dict(p=[.7, 1.6, -7.2], l=[1.64, 1.6, -8], p1=[.95, 1.6, -7.6], f=38), o=dict(bravo=1, brume=1), fx=["sombre"], son=["frappe"]),
], fin=["FIN", "rouge", 2.0]))

# ---------- 13. Coincés dans le téléphérique ----------
papy = vieux(peau="rosee", coiffure="court", haut=0x6a4a3a, bas=0x3a3a3a, type="manteau", face="moustache")
influ = P3("claire", "blond", "long", 0xf0a0c0, 0xe8e8f0, "manteau")
ado = P3("metisse", "noir", "meche", 0x2a2a2a, 0x3a4a6a, "sweat", casquetteCoul=0xc83a2a)
cuis = P3("brune", "noir", "court", 0xf4f0e8, 0x3a3a3a, "tshirt", face="moustache")
QUATRE = lambda e="neutre", g=(), **kw: [A("papy", "banc1", e, *g), A("influ", "banc2", e, *g), A("ado", "banc3", e, *g), A("cuis", "banc4", e, *g)]
HISTOIRES.append(H("13", "Coincés dans le téléphérique", "survie", dict(papy=papy, influ=influ, ado=ado, cuis=cuis), [
  L("À cent mètres au-dessus du vide, le téléphérique <b>s'arrête</b>.", "montagne", [], c="large:0", o=dict(tempete=1), fx=["neige"], son=["craquement", "tonnerre"]),
  L("En pleine tempête de neige. Plus de courant. Plus rien.", "montagne", [], c="large:1", mv="monte", o=dict(tempete=1), fx=["neige"], son=["souffle"]),
  L("À bord : un grand-père, une influenceuse, un ado… et un cuisinier.", "telepherique", QUATRE("peur"), c="large:0", o=dict(), mv="rec"),
  L("L'influenceuse filme : « Les gars, on est coincés, c'est <b>fou</b> ! »", "telepherique", QUATRE("peur")[:1] + [A("influ", "banc2", "sourire", "tient", obj="t")] + QUATRE("peur")[2:], x=[X("telephone", id="t", heure="REC")], c="gros:influ"),
  L("La radio grésille : les secours ne viendront pas avant l'<b>aube</b>.", "fond", [], x=[X("talkie")], c="insert", o=dict(couleur="#101418"), son=["radio"]),
  L("Il fait moins quinze. Les vitres se couvrent de <b>givre</b>.", "telepherique", QUATRE("froid", ("tremble",)), c="large:1", o=dict(givre=1), fx=["froid", "neige"], son=["souffle"]),
  L("Le cuisinier ouvre son sac et partage ses sandwichs.", "telepherique", QUATRE("sourire")[:3] + [A("cuis", "banc4", "sourire", "tient")], c="gros:cuis", o=dict(givre=1)),
  L("L'influenceuse sacrifie sa batterie pour faire une <b>lampe</b>.", "telepherique", QUATRE("neutre"), c="gros:influ", o=dict(givre=1, lampe=1), son=["bip"]),
  L("L'ado se souvient d'une vidéo : dos à dos, on garde la chaleur.", "telepherique", [A("ado", "centre", "determine", "parle", "bras")], c="moyen:ado", o=dict(givre=1, lampe=1)),
  L("Alors ils se collent tous les quatre. Des inconnus.", "telepherique", [A("ado", "dos1", "froid"), A("influ", "dos2", "froid"), A("papy", "banc1", "froid"), A("cuis", "banc3", "froid")], c="large:0", o=dict(givre=1, lampe=1), fx=["froid"]),
  L("Le grand-père sent qu'ils <b>s'endorment</b>. Et dans ce froid, dormir, c'est dangereux.", "telepherique", [A("papy", "banc1", "severe")], c="gros:papy", o=dict(givre=1, lampe=1), fx=["sombre"]),
  L("Alors toute la nuit, il raconte. Sa jeunesse. Ses montagnes. Son premier amour.", "telepherique", [A("papy", "banc1", "sourire", "parle"), A("ado", "dos1", "sourire"), A("influ", "dos2", "rire")], c="deux:papy:ado", o=dict(givre=1, lampe=1), son=["chuchote"]),
  L("Personne ne dort. Tout le monde l'écoute.", "telepherique", [A("ado", "dos1", "sourire"), A("influ", "dos2", "sourire"), A("papy", "banc1", "sourire", "parle"), A("cuis", "banc3", "rire")], c="large:2", o=dict(givre=1, lampe=1)),
  L("À l'aube, un bruit. Un <b>hélicoptère</b> !", "montagne", [], c="large:1", o=dict(aube=1, helico=[0, 1]), son=["bourdon", ("whoosh", 1)]),
  L("Ils sont <b>tous vivants</b>.", "telepherique", QUATRE("rire", ("rit",)), c="large:0", o=dict(aube=1), son=["lumiere"]),
  L("Et l'influenceuse n'a pas filmé une seule seconde de la nuit.", "telepherique", [A("influ", "banc2", "sourire")], c="gros:influ", o=dict(aube=1)),
  L("Pour la première fois… elle n'en avait <b>pas envie</b>.", "telepherique", [A("influ", "vitre", "sourire")], c="dos:influ", o=dict(aube=1), son=["lumiere"]),
], fin=FINV))

# ---------- 14. Le dernier humain du centre commercial ----------
karl = P3("rosee", "brun", "court", 0x5a7a3a, 0x3a3a44, "manteau", face="moustache")
lina = P3("mate", "noir", "long", 0xc83a5a, 0x2a2a3a, "manteau")
HISTOIRES.append(H("14", "Le dernier humain du centre commercial", "survie", dict(karl=karl, lina=lina, chose=OMBRE(taille=1.6)), [
  L("Karl se réveille sur un banc. Dans un centre commercial. <b>Vide.</b>", "mall", [A("karl", "banc", "surpris")], c="large:0", son=["bourdon"]),
  L("Les escalators tournent. La musique joue. Mais il n'y a <b>plus personne</b>.", "mall", [A("karl", "escalator", "peur", "droite")], c="large:3", mv="rec", son=["ding"]),
  L("« Il y a quelqu'un ? » Seul l'écho lui répond.", "mall", [A("karl", "centre", "peur", "hurle")], c="gros:karl"),
  L("Dehors, un brouillard épais. Et quelque chose <b>bouge</b> dedans.", "mall", [A("karl", "portes", "peur"), A("chose", [3, -19, 0], "neutre", va=[-2, -19, 0])], c="large:2", mv="av", fx=["sombre"], son=["montee"]),
  L("Il ne sort pas. Jamais.", "mall", [A("karl", "portes", "terreur", "recule")], c="tgros:karl", mv="choc", son=["frappe"]),
  L("Il survit des semaines. Le magasin de sport. La supérette. Les jouets.", "mall", [A("karl", "vitrine", "sourire", "marche")], c="moyen:karl", son=[("pas", .1, 6)]),
  L("Il parle aux mannequins. Il joue au foot contre lui-même.", "mall", [A("karl", "centre", "rire", "danse")], c="large:1"),
  L("Un soir, un talkie-walkie grésille : « Il y a <b>quelqu'un</b> ? »", "fond", [], x=[X("talkie")], c="insert", mv="choc", o=dict(couleur="#0a0c10"), son=["radio"]),
  L("Une voix de femme. Lina. Dans un autre centre commercial, de l'autre côté de la ville.", "mall", [A("karl", "banc", "surpris", "tient", obj="tk")], x=[X("talkie", id="tk")], c="gros:karl", son=["radio"]),
  L("Ils parlent toutes les nuits pendant un mois. De tout. De rien.", "mall", [A("karl", "banc", "rire", "tient", obj="tk")], x=[X("talkie", id="tk")], c="large:0", mv="rec"),
  L("Puis ils décident de se rejoindre. En traversant le brouillard au <b>même moment</b>.", "mall", [A("karl", "portes", "determine", "tient", obj="lt")], x=[X("lampeTorche", id="lt")], c="dos:karl", son=[("coeur", .2, 6)]),
  L("Il pousse la porte.", "mall", [A("karl", "dehors", "determine", r=3.14)], c="large:2", mv="av", fx=["sombre"], son=["porte"]),
  L("Le parking est immense. On ne voit pas à trois mètres.", "parking", [A("karl", "a", "peur", "marche")], c="large:0", fx=["sombre", "brume"], son=[("pas", .1, 6)]),
  L("Quelque chose bouge sur la gauche. Il continue d'avancer.", "parking", [A("karl", "a", "peur", "droite"), A("chose", [-9, -2, 1.57], "neutre")], c="gros:karl", fx=["sombre", "brume"], son=["souffle"]),
  L("Au milieu du parking, deux lampes torches <b>se cherchent</b>.", "parking", [A("karl", "a", "determine", va="a2"), A("lina", "b", "determine", va="b2")], c="large:2", fx=["brume"], lum=[[[-5, 1.4, 2], 0xfff0c0, 6, 8], [[5, 1.4, 2], 0xfff0c0, 6, 8]], son=[("pas", .1, 6)]),
  L("Et elles se <b>trouvent</b>.", "parking", [A("karl", "a2", "rire", "salue"), A("lina", "b2", "rire", "salue")], c="deux:karl:lina", fx=["brume"], son=["lumiere"]),
  L("Dans le brouillard, la chose s'est arrêtée. Elle les regarde partir… <b>ensemble</b>.", "parking", [A("karl", "a2", "sourire", r=3.14), A("lina", "b2", "sourire", r=3.14), A("chose", [-4, 7, 3.14], "neutre")], c="large:0", mv="rec", fx=["brume", "sombre"], son=["souffle"]),
], fin=FINV))

# ---------- 15. Seule en mer ----------
nav = P3("claire", "blond", "queue", 0xe8c020, 0x2a3a5a, "manteau")
HISTOIRES.append(H("15", "Seule en mer", "survie", dict(nav=nav), [
  L("À trois mille kilomètres de la première terre, une <b>baleine</b> percute son bateau.", "mer", [A("nav", "barre", "surpris")], c="large:0", o=dict(soleil=1, baleine=[0, 1]), mv="choc", son=["explosion"], secoue=.08),
  L("Elle s'appelle Clara. Elle fait le tour du monde. Seule.", "mer", [A("nav", "barre", "sourire")], c="large:4", o=dict(soleil=1), son=["oiseaux"]),
  L("Jusqu'à cette seconde, tout allait bien.", "mer", [A("nav", "barre", "sourire", "salue")], c="gros:nav", o=dict(soleil=1)),
  L("La coque se <b>fend</b>. L'eau entre.", "mer", [A("nav", "fissure", "terreur", "penche")], c=dict(p=[2.4, 1.3, 2.6], l=[1.2, .3, 1.2], p1=[2.0, 1.1, 2.0], f=40), o=dict(soleil=1, fissure=1), son=["craquement", "splash"]),
  L("Elle colmate avec un sac-poubelle, du silicone… et ses propres <b>chaussures</b>.", "mer", [A("nav", "fissure", "determine", "frappe")], c="moyen:nav", o=dict(soleil=1, fissure=1), son=["coup", ("coup", .5)]),
  L("Elle écope pendant <b>18 heures</b>. Sans s'arrêter.", "mer", [A("nav", "pont", "fatigue", "penche")], c="large:1", o=dict(fissure=1), son=["splash", ("splash", 1.2)], g=["18 H", "", .3]),
  L("Elle s'effondre. Il lui reste <b>4 litres</b> d'eau.", "fond", [], x=[X("gourde")], c="insert", o=dict(couleur="#0a1418"), son=["bourdon"]),
  L("Alors elle fabrique un dessalinisateur. Une bâche, une casserole, le soleil.", "mer", [A("nav", "assis", "determine", "tient")], c="gros:nav", o=dict(soleil=1, fissure=1)),
  L("Une goutte. Puis deux. Elle rit toute seule au milieu de l'océan.", "mer", [A("nav", "assis", "rire", "rit")], c="tgros:nav", o=dict(soleil=1)),
  L("<b>Jour 9</b>. Un orage. Elle remplit tout ce qu'elle trouve, en dansant sous la pluie.", "mer", [A("nav", "pont", "rire", "danse")], c="large:1", o=dict(tempete=.5), fx=["pluie", "eclair"], son=["tonnerre"], g=["JOUR 9", "", .2]),
  L("<b>Jour 14</b>. Un cargo, à l'horizon.", "mer", [A("nav", "proue", "espoir", "salue")], c="large:4", o=dict(cargo=[.3, .5], soleil=1), son=["bourdon"], g=["JOUR 14", "", .2]),
  L("Elle crie. Elle agite les bras. Il ne la voit <b>pas</b>.", "mer", [A("nav", "proue", "terreur", "hurle")], c="gros:nav", o=dict(cargo=[.5, .6], soleil=1)),
  L("Il lui reste une seule chose. Sa <b>dernière fusée</b> de détresse.", "mer", [A("nav", "proue", "determine", "leve")], c="contre:nav", o=dict(cargo=.6)),
  L("Elle tire.", "mer", [A("nav", "proue", "determine", "haut")], c="large:0", o=dict(cargo=.6, fusee=1, nuit=1), son=["whoosh", ("explosion", .8)]),
  L("Une seconde. Deux. Puis le cargo <b>fait demi-tour</b>.", "mer", [A("nav", "proue", "espoir")], c="large:4", o=dict(cargo=[.6, .55], nuit=1), son=["klaxon", "lumiere"]),
  L("Une semaine plus tard, on lui propose de rentrer chez elle.", "mer", [A("nav", "barre", "sourire")], c="gros:nav", o=dict(soleil=1)),
  L("Elle a dit non. Son tour du monde n'est <b>pas fini</b>.", "mer", [A("nav", "barre", "rire")], c="large:0", mv="rec", o=dict(soleil=1), son=["oiseaux", "lumiere"]),
], fin=FINV))

# ---------- 16. Le bunker ----------
pere16 = P3("rosee", "brun", "court", 0x4a5a3a, 0x3a3a44, "sweat", face="moustache")
mere16 = P3("mate", "chatain", "carre", 0x8a3a4a, 0x3a3a44, "tshirt")
fils16 = enfant(peau="mate", cheveux="brun", coiffure="meche", haut=0x3a7ac8, bas=0x2a2a3a, type="tshirt")
voisin = P3("rosee", "gris", "court", 0x6a8a5a, 0x5a4a3a, "tshirt", face="moustache")
FAM = lambda e="neutre", g=(): [A("pere16", "lit1", e, *g), A("mere16", "lit2", e, *g), A("fils16", "centre", e, *g)]
HISTOIRES.append(H("16", "Le bunker", "survie", dict(pere16=pere16, mere16=mere16, fils16=fils16, voisin=voisin), [
  L("Si on frappe à la porte de ton bunker… <b>n'ouvre pas</b>.", "bunker", [], c="large:2", mv="av", o=dict(compteur="30 J"), fx=["sombre"], son=["coups3"]),
  L("Une alerte retentit dans tout le quartier. La famille Roche court vers le jardin.", "jardin", [A("pere16", "allee", "terreur", "court"), A("mere16", "pelouse", "terreur", "court")], c="large:0", fx=["alarme"], son=["sonnerie"]),
  L("Ils s'enferment dans le bunker. La porte se verrouille pour <b>30 jours</b>.", "bunker", [A("pere16", "porte", "determine", "frappe")], c="dos:pere16", o=dict(compteur="30 J", volant=[0, 1]), son=["porte"]),
  L("C'est le protocole. Personne n'entre. Personne ne sort.", "bunker", FAM("peur"), c="large:0", o=dict(compteur="30 J")),
  L("<b>Jour 5</b>. On frappe.", "bunker", FAM("terreur"), c="large:2", mv="choc", o=dict(compteur="25 J"), son=["coups3"], g=["JOUR 5", "", .2]),
  L("« Ouvrez ! C'est moi, votre voisin ! Ouvrez, s'il vous plaît ! »", "bunker", [A("pere16", "porte", "peur")], c="gros:pere16", o=dict(compteur="25 J"), son=["coups3", ("chuchote", 1.5)]),
  L("Le fils supplie. Le père <b>refuse</b>. Le protocole est clair.", "bunker", [A("fils16", "centre", "triste", "pleure"), A("pere16", "porte", "severe", r="vers:fils16")], c="epaule:fils16:pere16", o=dict(compteur="25 J")),
  L("<b>Jour 12</b>. On frappe encore. La même voix.", "bunker", FAM("peur"), c="large:1", o=dict(compteur="18 J", vacille=1), son=["coups3"], g=["JOUR 12", "", .2]),
  L("Mais cette fois… elle <b>rit</b>.", "bunker", [A("mere16", "lit2", "terreur", "visage")], c="gros:mere16", o=dict(compteur="18 J", vacille=1), fx=["sombre"], son=["rire", ("montee", 1)]),
  L("Plus personne ne dort. Ils comptent les jours.", "bunker", FAM("fatigue"), c="large:0", mv="rec", o=dict(compteur="1 J"), fx=["sombre"]),
  L("<b>Jour 30</b>. La porte s'ouvre.", "bunker", [A("pere16", "porte", "peur")], c="large:0", o=dict(compteur="0 J", ouvert=1), son=["grince"], g=["JOUR 30", "", .2]),
  L("Dehors… tout est normal. Les oiseaux chantent. Les voisins tondent leur pelouse.", "jardin", [A("pere16", "allee", "surpris"), A("mere16", "pelouse", "surpris")], c="large:0", son=["oiseaux"]),
  L("L'alerte ? Un <b>exercice</b>. Une erreur. Personne n'a été en danger.", "jardin", [A("pere16", "allee", "surpris", "parle")], c="gros:pere16"),
  L("Le voisin leur fait coucou : « Vous étiez partis en vacances ? »", "jardin", [A("voisin", "porte", "sourire", "salue"), A("pere16", "allee", "surpris", r="vers:voisin")], c="epaule:pere16:voisin", son=["oiseaux"]),
  L("Il n'est jamais venu frapper. Il ne savait même pas qu'ils étaient là.", "jardin", [A("pere16", "allee", "peur")], c="tgros:pere16", fx=["froid"], son=["souffle"]),
  L("Le père retourne fermer le bunker. Il regarde la porte… de l'<b>extérieur</b>.", "bunker", [A("pere16", "dehors", "peur", r=3.14)], c="dos:pere16", o=dict(griffes=1, compteur="0 J"), son=["bourdon"]),
  L("Des traces de <b>griffes</b>. Profondes. Toutes à hauteur de serrure.", "bunker", [], c=dict(p=[.3, 1.3, -3.9], l=[0, 1.1, -2.62], p1=[.15, 1.2, -3.4], f=40), o=dict(griffes=1), fx=["rouge", "sombre"], son=["frappe"]),
], fin=["FIN", "rouge", 2.0]))

# ---------- 17. Le désert ----------
aine = P3("brune", "noir", "court", 0xc8a070, 0x4a3a2a, "tshirt", face="moustache")
cadet = P3("brune", "noir", "meche", 0x3a7ac8, 0x3a3a44, "tshirt")
HISTOIRES.append(H("17", "Le désert", "survie", dict(aine=aine, cadet=cadet), [
  L("Une gorgée d'eau peut sauver une vie. Ou deux.", "desert", [], c="large:3", o=dict(fumee=1), son=["souffle"]),
  L("Un 4x4 tombe en panne en plein désert. Le moteur <b>fume</b>.", "desert", [A("aine", "voiture", "colere", "frappe")], c="large:0", o=dict(capot=1, fumee=1), son=["explosion"], secoue=.05),
  L("À bord : deux frères qui ne se parlent plus depuis <b>cinq ans</b>.", "desert", [A("aine", "voiture", "colere", "croise"), A("cadet", "voiture2", "colere", "croise", r="vers:aine")], c="deux:aine:cadet", o=dict(capot=1)),
  L("Pas de réseau. La ville la plus proche est à <b>60 kilomètres</b>.", "fond", [], x=[X("telephone", rx=-.3, heure="14:12", txt="Aucun réseau", fond="#2a1808")], c="insert", o=dict(couleur="#1a1208"), son=["bip"]),
  L("Ils n'ont qu'une gourde. Ils marcheront de nuit.", "desert", [A("aine", "marche", "severe", "tient", obj="g")], x=[X("gourde", id="g")], c="gros:aine", o=dict(capot=1, soir=1)),
  L("Et ils se disputent. Sur la route, sur leur père, sur le passé.", "desert", [A("aine", "marche", "colere", "parle", "pointe"), A("cadet", "marche2", "colere", "hurle", r="vers:aine")], c="epaule:aine:cadet", o=dict(voiture=0, nuit=1), son=["chuchote"]),
  L("Chacun marche de son côté. À dix mètres l'un de l'autre.", "desert", [A("aine", [-2, 0, 3.14], "colere", "marche"), A("cadet", [2, -1, 3.14], "colere", "marche")], c="large:1", o=dict(voiture=0, nuit=1), son=[("pas", .1, 8)]),
  L("La deuxième nuit, le plus jeune <b>s'effondre</b>.", "desert", [A("cadet", "sol", "ferme"), A("aine", "marche2", "terreur", r="vers:cadet")], c="large:2", mv="choc", o=dict(voiture=0, nuit=1), son=["coeur", ("coeur", .8)]),
  L("« Hé… hé ! Réveille-toi ! »", "desert", [A("aine", [.4, .2, -1.57, "sol"], "terreur", "hurle")], c="gros:aine", o=dict(voiture=0, nuit=1)),
  L("Alors l'aîné le soulève. Et le porte sur son dos. Pendant des kilomètres.", "desert", [A("aine", "marche", "fatigue", "porte", "marche")], c="moyen:aine", o=dict(voiture=0, nuit=1), son=[("pasLourd", .1, 5)]),
  L("Pour le garder éveillé, il lui raconte leurs <b>souvenirs d'enfance</b>.", "desert", [A("aine", "marche", "sourire", "parle", "porte")], c="gros:aine", o=dict(voiture=0, nuit=1), son=["chuchote"]),
  L("La cabane dans l'arbre. Le vélo volé. La fois où ils ont fait pleurer la maîtresse.", "desert", [A("aine", "marche", "rire", "parle", "porte")], c="large:1", o=dict(voiture=0, nuit=1)),
  L("Dans son dos, le petit frère sourit.", "desert", [A("cadet", "marche", "sourire", "ferme")], c="tgros:cadet", o=dict(voiture=0, nuit=1)),
  L("À l'aube, une <b>route</b>. Un camion s'arrête.", "desert", [A("aine", "route", "espoir", "salue")], c="large:3", o=dict(voiture=0, aube=1, route=1, camion=[0, 1]), son=["klaxon"]),
  L("Dans la cabine, l'aîné tend la gourde à son frère.", "desert", [A("aine", "voiture", "sourire", "tient", obj="g"), A("cadet", "voiture2", "fatigue", r="vers:aine")], x=[X("gourde", id="g")], c="epaule:cadet:aine", o=dict(voiture=0, aube=1, route=1, camion=1)),
  L("Il reste <b>une gorgée</b>.", "fond", [], x=[X("gourde")], c="insert", o=dict(couleur="#1a1208"), son=["lumiere"]),
  L("L'aîné n'y avait <b>jamais touché</b>. Pas une seule fois.", "desert", [A("cadet", "voiture2", "pleure", "pleure"), A("aine", "voiture", "sourire")], c="gros:cadet", o=dict(voiture=0, aube=1, route=1, camion=1), son=["lumiere"]),
], fin=FINV))

# ---------- 18. La grotte ----------
cheffe = P3("mate", "noir", "queue", 0xe86a1a, 0x3a3a3a, "manteau", casquetteCoul=0xf0d020)
jeune = P3("claire", "roux", "court", 0x3a8ac8, 0x3a3a3a, "manteau", casquetteCoul=0xf0f0f0)
HISTOIRES.append(H("18", "La grotte", "survie", dict(cheffe=cheffe, jeune=jeune), [
  L("Tu as trente secondes de souffle. Et trente mètres à <b>nager dans le noir</b>.", "grotte", [], c="large:3", o=dict(eau=.5), fx=["sombre"], son=["coeur", ("coeur", .6)]),
  L("Une équipe de spéléologues explore une grotte, à deux kilomètres sous terre.", "grotte", [A("cheffe", "a", "sourire", "marche"), A("jeune", "b", "sourire", "marche")], c="large:0", o=dict(eau=.1), son=[("pas", .1, 6)]),
  L("Soudain, l'eau se met à <b>monter</b>.", "grotte", [A("cheffe", "a", "surpris", "bas")], c="gros:cheffe", o=dict(eau=[.1, .3]), son=["splash"]),
  L("Dehors, un orage. La pluie s'engouffre dans la montagne.", "grotte", [A("cheffe", "a", "peur"), A("jeune", "b", "peur")], c="large:1", o=dict(eau=[.3, .45], vacille=1), son=["tonnerre"]),
  L("Ils courent vers la sortie. Elle est déjà <b>noyée</b>.", "grotte", [A("cheffe", "siphon", "terreur"), A("jeune", "a", "terreur")], c="large:2", mv="choc", o=dict(eau=.5), son=["splash", ("coeur", .5, 4)]),
  L("L'air commence à se raréfier.", "grotte", [A("jeune", "b", "fatigue", "tremble")], c="gros:jeune", o=dict(eau=.5, lum=.6), fx=["sombre"]),
  L("Une seule issue : plonger dans un siphon de <b>30 mètres</b>. Sans rien voir.", "grotte", [A("cheffe", "siphon", "determine", "pointe")], c="dos:cheffe", o=dict(eau=.55, lum=.6)),
  L("Le plus jeune n'a <b>jamais plongé</b>. Il panique.", "grotte", [A("jeune", "b", "terreur", "hurle")], c="tgros:jeune", mv="choc", o=dict(eau=.55, lum=.6), son=["coeur", ("coeur", .6)]),
  L("La cheffe lui attache une corde autour de la taille.", "grotte", [A("cheffe", "a", "determine", "mains"), A("jeune", [0, .4, 3.14], "peur")], c="deux:cheffe:jeune", o=dict(eau=.55, lum=.6)),
  L("« Tu ne verras rien. Mais tu me sentiras. »", "grotte", [A("cheffe", "a", "determine", "parle", r="vers:jeune"), A("jeune", "b", "peur", r="vers:cheffe")], c="epaule:jeune:cheffe", o=dict(eau=.55, lum=.6)),
  L("« Quand je tire <b>deux fois</b>… tu nages. »", "grotte", [A("cheffe", "a", "sourire", "parle", r="vers:jeune")], c="gros:cheffe", o=dict(eau=.55, lum=.6)),
  L("Elle plonge. La corde se déroule. Puis plus rien.", "grotte", [A("jeune", "b", "peur", "tient")], c="large:3", o=dict(eau=.6, lum=.5), son=["splash"]),
  L("Dans le noir total, la corde se tend. <b>Deux coups.</b>", "noir", [], c="large", g=["TOC. TOC.", "", .4], son=["coup", ("coup", .5)]),
  L("Il nage. Il compte. Vingt secondes. Quarante. Ses poumons <b>brûlent</b>.", "grotte", [A("jeune", "siphon", "terreur", "nage", r=3.14)], c="large:3", o=dict(eau=1.3, lum=.25), fx=["sombre", "froid", "bulles"], son=["coeur", ("coeur", .6), ("coeur", 1.2)]),
  L("Une main l'attrape par le col.", "grotte", [A("cheffe", "loin", "determine", "bras", r=0), A("jeune", [0, -8.2, 3.14], "terreur")], c="large:1", mv="choc", o=dict(eau=.2, jour=1, lum=.4), son=["splash"]),
  L("De l'air.", "grotte", [A("jeune", "loin", "fatigue", r=0)], c="gros:jeune", o=dict(eau=.2, jour=1, lum=.4), son=["souffle"]),
  L("Et au bout de la galerie… la <b>lumière du jour</b>.", "grotte", [A("cheffe", "loin", "rire", r=3.14), A("jeune", [.7, -8.4, 3.14], "rire")], c="dos:jeune", o=dict(eau=.2, jour=1), son=["lumiere"]),
], fin=FINV))
