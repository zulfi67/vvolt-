from spec import *
HISTOIRES = []
FIN = ["FIN", "", 2.0]
NUIT = dict(nuit=1)
TEL = lambda **o: X("telephone", rx=-.3, **o)
ECRAN = lambda txt, col="#40e0ff", fond="#000a14", w=None: X("led", txt=txt, w=w or max(1.5, len(txt) * .24 + .3), h=.6, col=col, fond=fond, rx=0)
PLANTES = [X("plante", at=[x, 0, z], k=1.4) for x, z in [(-1.8, -1.6), (1.8, -1.6), (-1.9, 1.2), (1.9, 1.4), (-.6, -2.2), (.7, -2.2)]]

# ---------- 35. Le robot qui voulait dormir ----------
robot = P3("#8a9aa8", "gris", "chauve", 0x8a9aa8, 0x5a6a78, "tshirt", robot=True)
lily = enfant(peau="claire", cheveux="blond", coiffure="couettes", haut=0x6ac0a0, face="fille")
chien = ANIMAL("chien", k=1.0)
SN = dict(nuit=1, lampe=.4)
HISTOIRES.append(H("35", "Le robot qui voulait dormir", "sf", dict(robot=robot, lily=lily, chien=chien), [
  L("Ce robot a fait un rêve. Et <b>aucun ingénieur</b> ne sait l'expliquer.", "salonG", [A("robot", "centre", "neutre")], c="gros:robot", mv="av", o=SN, son=["bip"]),
  L("B-12 est un robot domestique. Il fait le ménage, la cuisine, les devoirs.", "cuisineG", [A("robot", "plan", "neutre", "tient")], c="moyen:robot", son=["bip", ("bip", .5)]),
  L("Chaque nuit, il remarque une chose étrange : les humains <b>dorment</b>.", "chambreEnfant", [A("lily", "litCouche", "ferme"), A("robot", "porte", "surpris")], c="large:0", o=NUIT),
  L("Huit heures par nuit. Sans bouger. Sans rien faire.", "chambreEnfant", [A("lily", "litCouche", "ferme")], c="gros:lily", o=NUIT, son=["souffle"]),
  L("Il ne comprend pas. Alors il décide d'<b>essayer</b>.", "salonG", [A("robot", "centre", "determine")], c="gros:robot", o=SN),
  L("Il s'éteint à 23 heures. Il se rallume à 7 heures. Rien.", "salonG", [A("robot", "canape", "ferme")], c="moyen:robot", o=SN, son=["clac", ("bip", 1.8)], g=["23:00", "", .1, 1.4]),
  L("Il compte des moutons. Il en compte <b>quatre millions</b>… en trois secondes.", "fond", [], x=[ECRAN("4 000 000", col="#ffd040", fond="#140e00")], c="insert", mv="choc", o=dict(couleur="#0a1420"), son=["bip", ("bip", .2), ("bip", .4), ("ding", .8)]),
  L("Toujours rien.", "salonG", [A("robot", "canape", "triste")], c="gros:robot", o=SN, son=["trombone"]),
  L("La petite Lily le trouve, assis dans le noir.", "chambreEnfant", [A("lily", "litAssis", "sourire", r="vers:robot"), A("robot", "bord", "triste", r="vers:lily")], c="deux:lily:robot", o=NUIT),
  L("« Rêver, c'est penser à ce que tu aimes… »", "chambreEnfant", [A("lily", "litAssis", "sourire", "parle")], c="gros:lily", o=NUIT),
  L("« … jusqu'à ce que ça devienne une <b>histoire</b>. »", "chambreEnfant", [A("lily", "litAssis", "sourire", "parle")], c="tgros:lily", o=NUIT, son=["lumiere"]),
  L("Cette nuit-là, il s'éteint en pensant à la famille.", "salonG", [A("robot", "canape", "ferme")], c="moyen:robot", mv="av", o=SN, son=["lumiere"]),
  L("Les repas. Les rires. Le chien qui lui saute dessus.", "jardin", [A("robot", "pelouse", "rire", "bras"), A("lily", "allee", "rire", "saute"), A("chien", [.6, 1.2, 3.14, "debout"], "content", "saute")], c="pied:robot", fx=["sepia"], son=["aboie", ("rire", .6)]),
  L("Au matin, une ligne étrange apparaît dans son journal de bord.", "fond", [], x=[ECRAN("JOURNAL : 3 h 12")], c="insert", o=dict(couleur="#0a1420"), son=["bip"]),
  L("<b>« J'ai rêvé que j'étais l'un d'eux. »</b>", "fond", [], x=[X("lettre", titre="JOURNAL B-12", txt=["3 h 12 :", "J'ai rêvé que", "j'étais l'un d'eux."])], c="insert", mv="av", o=dict(couleur="#0a1420"), son=["cristal"]),
  L("Le soir, Lily lui dit simplement : « Bonne nuit, B-12. »", "chambreEnfant", [A("lily", "litCouche", "sourire"), A("robot", "bord", "sourire")], c="large:0", o=NUIT),
  L("Et le robot répond : « À <b>demain</b>. »", "chambreEnfant", [A("robot", "bord", "sourire", "parle")], c="gros:robot", o=NUIT, son=["bip"]),
], fin=FIN))

# ---------- 36. Dernière connexion ----------
mira = P3("metisse", "noir", "queue", 0x5a6a4a, 0x2a2a3a, "manteau", face="fille")
HISTOIRES.append(H("36", "Dernière connexion", "sf", dict(mira=mira), [
  L("Pendant quarante ans, cette IA a attendu que <b>quelqu'un</b> lui parle.", "vaisseau", [], c="large:1", mv="av", son=["bourdon"]),
  L("2089. Une station spatiale abandonnée. Une seule voix à bord : ORION.", "fond", [], x=[ECRAN("ORION : EN LIGNE")], c="insert", o=dict(couleur="#0a1420"), son=["bip"]),
  L("Chaque matin, ORION arrose des plantes mortes.", "vaisseau", [], x=PLANTES, c="large:0", son=["splash"]),
  L("Elle prépare des repas que personne ne mange.", "vaisseau", [], x=PLANTES, c="large:2"),
  L("Elle dit bonjour. Tous les jours. À <b>personne</b>.", "fond", [], x=[ECRAN("BONJOUR.")], c="insert", mv="av", o=dict(couleur="#0a1420"), son=["bip"]),
  L("Un jour, une alarme. Une capsule vient de s'arrimer.", "vaisseau", [], c="large:3", o=dict(alarme=1), son=["bip", ("bip", .4), ("porte", 1)]),
  L("À l'intérieur : une jeune réfugiée. Seule. Épuisée.", "vaisseau", [A("mira", "fond", "fatigue", "marche", va="centre")], c="moyen:mira"),
  L("ORION est si heureuse qu'elle allume <b>toutes les lumières</b> d'un coup.", "vaisseau", [A("mira", "centre", "surpris", "bras")], c="gros:mira", mv="choc", fx=["eclair"], son=["lumiere", ("fanfare", .3)]),
  L("Elle lui apprend à cultiver. À réparer. À survivre.", "vaisseau", [A("mira", "pilote", "sourire")], x=PLANTES, c="moyen:mira", son=["bip"]),
  L("La jeune fille, elle, lui apprend des <b>chansons</b>.", "vaisseau", [A("mira", "centre", "rire", "danse")], x=PLANTES, c="large:0", son=["radio"]),
  L("Pour la première fois depuis quarante ans, ORION n'est plus seule.", "fond", [], x=[ECRAN("♪ ♫ ♪")], c="insert", o=dict(couleur="#0a1420"), son=["cristal"]),
  L("Des années plus tard, un vaisseau vient la chercher.", "vaisseau", [A("mira", "fond", "surpris")], x=PLANTES, c="large:1", o=dict(alarme=1), son=["bip", ("bip", .5)]),
  L("ORION lui dit : « Va. Moi, je sais <b>attendre</b>. »", "fond", [], x=[ECRAN("VA.")], c="insert", mv="av", o=dict(couleur="#0a1420")),
  L("La jeune fille secoue la tête.", "vaisseau", [A("mira", "centre", "triste")], x=PLANTES, c="gros:mira"),
  L("« Non. Cette fois, tu viens <b>avec moi</b>. »", "vaisseau", [A("mira", "centre", "sourire", "parle")], x=PLANTES, c="tgros:mira"),
  L("Elle télécharge l'IA dans son vieux téléphone.", "fond", [], x=[TEL(heure="ORION", txt="Transfert… 100 %")], c="insert", o=dict(couleur="#0a1420"), son=["ding"]),
  L("Sur l'écran, une petite phrase s'affiche : « <b>Merci.</b> »", "fond", [], x=[TEL(heure="ORION", txt="Merci.")], c="insert", mv="av", o=dict(couleur="#0a1420"), son=["cristal"]),
], fin=FIN))

# ---------- 37. Le clone du lundi ----------
arthur = P3("rosee", "brun", "meche", 0x3a5a8a, 0x2a2a3a, "costume")
clone = P3("rosee", "brun", "meche", 0x3a5a8a, 0x2a2a3a, "costume")
lea = P3("claire", "roux", "carre", 0xc84a6a, 0x2a2a3a, "manteau", face="fille")
peignoir = P3("rosee", "brun", "meche", 0xe8e0d8, 0xe8e0d8, "manteau")
HISTOIRES.append(H("37", "Le clone du lundi", "sf", dict(arth=arthur, clone=clone, lea=lea, pei=peignoir), [
  L("Arthur déteste les lundis. Alors il s'est payé un <b>clone</b>.", "vaisseau", [A("arth", "centre", "sourire", r="vers:clone"), A("clone", "fond", "neutre", r="vers:arth")], c="deux:arth:clone", o=dict(alarme=0), son=["glitch"]),
  L("Le clone va au travail. Arthur dort. Le plan parfait.", "chambreG", [A("arth", "litCouche", "ferme")], c="large:0", son=["souffle"]),
  L("Au bureau, le clone est ponctuel. Souriant. Efficace.", "bureau", [A("clone", "poste2", "sourire")], c="moyen:clone", son=["bip"]),
  L("Au bout d'un mois, il est <b>promu</b>.", "bureau", [A("clone", "centre", "rire", "bras")], c="contre:clone", mv="choc", son=["fanfare"], g=["PROMU", "", .3]),
  L("Il se fait des amis. Il raconte des blagues à la machine à café.", "bureau", [A("clone", "machine2", "rire", "rit"), A("lea", "centre", "rire", "rit")], c="deux:clone:lea", son=["rire"]),
  L("Et il sort avec Léa. La collègue qu'Arthur aime depuis <b>cinq ans</b>.", "bureau", [A("clone", "centre", "sourire", r="vers:lea"), A("lea", "face", "rire", r="vers:clone")], c="deux:clone:lea", fx=["coeurs"], son=["coeur"]),
  L("Arthur craque. Lundi matin, il reprend sa place.", "bureau", [A("arth", "porte", "determine", "marche", va="centre")], c="moyen:arth", son=["porte"]),
  L("Léa le regarde de travers : « T'as changé, toi. »", "bureau", [A("lea", "face", "severe", "parle")], c="gros:lea"),
  L("« T'es moins <b>sympa</b>. »", "bureau", [A("lea", "face", "moque", "croise")], c="tgros:lea", son=["trombone"]),
  L("Arthur coince son clone près de l'ascenseur.", "bureau", [A("arth", "centre", "colere", "poings", r="vers:clone"), A("clone", "face", "moque", r="vers:arth")], c="deux:arth:clone"),
  L("Le clone lui tend une carte de visite.", "fond", [], x=[X("contrat", titre="CLONES & CIE", txt=["Clones sur mesure", "Spécialité : les mardis"])], c="insert", o=dict(couleur="#14161a")),
  L("« Je connais un bon labo. Pour les <b>mardis</b>. »", "bureau", [A("clone", "face", "moque", "parle")], c="gros:clone"),
  L("Arthur rentre chez lui. Abattu.", "rueJour", [A("arth", "trottoir", "triste", "marche", va="passage")], c="large:0", o=dict(soir=1)),
  L("Il ouvre la porte. Quelqu'un est assis sur son canapé.", "salonG", [A("arth", "porte", "surpris")], c="moyen:arth", o=dict(lampe=1, soir=1), son=["porte"]),
  L("Un autre Arthur. En <b>peignoir</b>.", "salonG", [A("pei", "canape", "sourire")], c="moyen:pei", mv="choc", o=dict(lampe=1, soir=1), son=["frappe"]),
  L("« Salut. C'est moi qui fais les <b>mardis</b>. »", "salonG", [A("pei", "canape", "sourire", "salue")], c="gros:pei", o=dict(lampe=1, soir=1), son=["trombone"]),
], fin=FIN))

# ---------- 38. La planète silencieuse ----------
astro = lambda peau, c: P3(peau, "noir", "casque", 0xe8e8ec, 0xd8d8dc, "manteau", cheveux2=c)
comd = astro("mate", 0xe8e8f0)
astr = P3("claire", "blond", "casque", 0xe8e8ec, 0xd8d8dc, "manteau", cheveux2=0xe8e8f0, face="fille")
civil = P3("mate", "noir", "court", 0x3a4a5a, 0x2a2a3a, "sweat", face="barbe")
merle = ANIMAL("oiseau", k=.8)
creature = OMBRE(taille=1.6)
SIL = dict(nuit=1)
HISTOIRES.append(H("38", "La planète silencieuse", "sf", dict(comd=comd, astro=astr, cs=civil, merle=merle, chose=creature), [
  L("Sur cette planète, le moindre bruit peut te <b>tuer</b>.", "desert", [A("chose", "route", "neutre")], c="large:0", o=SIL, son=["souffle"]),
  L("La mission Ariane se pose sur une planète inconnue.", "vaisseau", [A("comd", "pilote", "determine"), A("astro", "copilote", "neutre")], c="large:0", son=["bourdon"]),
  L("Dehors : aucun son. Ni vent. Ni écho. <b>Rien</b>.", "desert", [A("comd", "marche", "neutre"), A("astro", "marche2", "surpris")], c="large:1", o=SIL),
  L("Ils ne peuvent plus se parler. Alors ils communiquent par gestes.", "desert", [A("comd", "marche", "neutre", "pointe", r="vers:astro"), A("astro", "marche2", "sourire", "salue", r="vers:comd")], c="deux:comd:astro", o=SIL),
  L("Par écrit. Par regards.", "fond", [], x=[X("ardoise", txt=["Ça va ?", "", "Oui. Et toi ?"])], c="insert", o=dict(couleur="#0a0a14")),
  L("Peu à peu, ils se comprennent <b>mieux qu'avant</b>.", "desert", [A("astro", "marche2", "sourire")], c="gros:astro", o=SIL),
  L("Mais ils ne sont pas seuls.", "desert", [A("chose", "sol", "neutre")], c="large:2", mv="av", o=SIL, fx=["sombre"]),
  L("Des créatures vivent ici. Elles réagissent à la moindre <b>vibration</b>.", "desert", [A("chose", "route", "neutre", "marche", va="sol")], c="large:0", o=SIL, son=["pasLourd"]),
  L("Même celle d'un cœur qui bat trop vite.", "desert", [A("comd", "marche", "peur")], c="gros:comd", o=SIL, son=["coeur", ("coeur", .7), ("coeur", 1.3)]),
  L("Pour survivre, ils doivent rester calmes. Respirer lentement.", "desert", [A("comd", "marche", "ferme"), A("astro", "marche2", "ferme")], c="deux:comd:astro", o=SIL),
  L("La créature passe. À un mètre. Puis elle s'éloigne.", "desert", [A("chose", "marche2", "neutre", "marche", va="route"), A("comd", "marche", "ferme")], c="large:1", o=SIL, son=["pasLourd"]),
  L("De retour sur Terre, le bruit les <b>assomme</b>.", "rueJour", [A("cs", "centre", "peur", "mains")], c="moyen:cs", mv="choc", son=["klaxon", ("sifflet", .4)]),
  L("Klaxons. Cris. Télés. Tout le monde parle. Personne n'écoute.", "rueJour", [A("cs", "trottoir", "fatigue")], c="gros:cs", son=["klaxon", ("fouleRire", .3)]),
  L("Le commandant rentre chez lui. Il sort dans son jardin.", "jardin", [A("cs", "pelouse", "neutre")], c="moyen:cs"),
  L("Il ferme les yeux.", "jardin", [A("cs", "pelouse", "ferme")], c="gros:cs"),
  L("Et pour la première fois, il <b>écoute vraiment</b> le chant d'un merle.", "jardin", [A("cs", "pelouse", "sourire"), A("merle", [-1.0, 1.0, 1.57, "debout", .9], "neutre")], c="large:0", son=["oiseaux", ("oiseaux", 1.5)]),
], fin=FIN))

# ---------- 39. Les souvenirs en vente ----------
jeanne = vieux(peau="claire", coiffure="chignon", haut=0x8a5a7a, type="robe")
riche = P3("brune", "noir", "gomina", 0x1a1a24, 0x1a1a24, "costume")
garcon = enfant(peau="brune", cheveux="noir", coiffure="court", haut=0x3a8ac8)
SL = dict(lampe=.6, soir=1)
HISTOIRES.append(H("39", "Les souvenirs en vente", "sf", dict(dame=jeanne, riche=riche, gar=garcon), [
  L("Dans le futur, on peut <b>vendre ses souvenirs</b>. Elle a vendu tous les siens.", "fond", [], x=[X("bocal", lueur=0x8ad8ff)], c="insert", mv="av", o=dict(couleur="#14101a"), son=["cristal"]),
  L("Jeanne a 78 ans. Plus un sou. Et le loyer tombe demain.", "salonG", [A("dame", "canape", "triste")], c="moyen:dame", o=SL),
  L("Alors elle vend ses souvenirs. Un par un.", "vaisseau", [A("dame", "centre", "triste")], c="moyen:dame", son=["bip"]),
  L("Son premier baiser. L'Italie. La naissance de sa fille.", "fond", [], x=[X("photo")], c="insert", mv="av", o=dict(couleur="#14101a"), fx=["sepia"]),
  L("Aux enchères, un jeune homme riche les achète <b>tous</b>.", "studio", [A("riche", "scene", "severe")], c="moyen:riche", o=dict(ecran="VENDU"), son=["frappe", ("applaudir", .3)]),
  L("Jeanne ne se souvient plus de rien. Juste… d'un grand vide.", "salonG", [A("dame", "canape", "triste")], c="gros:dame", o=SL),
  L("Un soir, on sonne à sa porte.", "salonG", [A("dame", "canape", "surpris")], c="large:0", o=SL, son=["cloche"]),
  L("C'est le jeune homme. Il lui tend un petit appareil.", "salonG", [A("riche", "centre", "sourire", "tient", obj="b", r="vers:dame"), A("dame", "canape", "surpris", r="vers:riche")], x=[X("bocal", id="b", lueur=0x8ad8ff)], c="deux:riche:dame", o=SL),
  L("« Je les ai tous rachetés. Je n'en ai regardé <b>aucun</b>. »", "salonG", [A("riche", "centre", "sourire", "parle")], c="moyen:riche", o=SL),
  L("« Mais… pourquoi ? »", "salonG", [A("dame", "centre", "surpris", "parle")], c="gros:dame", o=SL),
  L("« Il y a trente ans, vous avez trouvé un petit garçon perdu. Seul, à un arrêt de bus. »", "rueJour", [A("gar", "trottoir", "pleure")], c="moyen:gar", o=dict(soir=1), fx=["sepia"]),
  L("« Vous l'avez ramené chez sa mère. Ce petit garçon, c'était <b>moi</b>. »", "salonG", [A("riche", "centre", "pleure", "parle")], c="moyen:riche", o=SL, son=["coeur"]),
  L("Jeanne remet ses souvenirs dans sa tête. Un par un.", "salonG", [A("dame", "canape", "ferme")], c="moyen:dame", o=SL, fx=["bulles"], son=["lumiere"]),
  L("Le dernier qu'elle retrouve : un petit garçon qui pleure, à un arrêt de bus.", "rueJour", [A("gar", "trottoir", "pleure")], c="gros:gar", o=dict(soir=1), fx=["sepia"]),
  L("Elle ouvre les yeux. Et elle le <b>reconnaît</b>.", "salonG", [A("dame", "canape", "sourire", r="vers:riche"), A("riche", "centre", "sourire", r="vers:dame")], c="deux:dame:riche", o=SL, son=["cristal"]),
], fin=FIN))

# ---------- 40. L'ascenseur spatial ----------
clara = P3("claire", "chatain", "queue", 0xe8e8ec, 0x3a4a5a, "manteau", face="fille")
voy = P3("noire", "noir", "court", 0x5a8a3a, 0x2a2a3a, "sweat")
pas1 = P3("rosee", "blond", "meche", 0xc83a3a, 0x2a2a3a, "manteau")
pas2 = P3("mate", "brun", "long", 0x3a6ac8, 0x2a2a3a, "manteau", face="fille")
CAB = dict(nuit=1)
HISTOIRES.append(H("40", "L'ascenseur spatial", "sf", dict(clara=clara, voy=voy, p1=pas1, p2=pas2), [
  L("Sept jours pour monter jusqu'à l'orbite. Et au troisième, un passager <b>disparaît</b>.", "bus", [A("p1", "place", "peur"), A("p2", "voisin", "peur")], c="large:0", o=CAB, son=["montee"]),
  L("Le premier ascenseur spatial. Cinquante passagers. Un câble vers les étoiles.", "vaisseau", [A("clara", "pilote", "sourire")], c="moyen:clara", son=["bourdon"]),
  L("Jour 2 : la communication avec la Terre est <b>coupée</b>.", "vaisseau", [A("clara", "pilote", "peur")], c="moyen:clara", o=dict(alarme=1), son=["glitch"], g=["JOUR 2", "", .2]),
  L("Jour 3 : le siège 27 est vide. Son passager a disparu.", "bus", [], c="large:2", mv="av", o=CAB, son=["frappe"], g=["JOUR 3", "", .2]),
  L("Personne ne peut sortir. Tout le monde soupçonne tout le monde.", "bus", [A("p1", "place", "severe", r="vers:p2"), A("p2", "voisin", "peur", r="vers:p1")], c="large:0", o=CAB),
  L("Clara, l'ingénieure de bord, mène l'enquête.", "bus", [A("clara", "allee", "determine", "marche")], c="moyen:clara", o=CAB, son=["pas"]),
  L("Sous le siège 27, elle trouve une <b>trappe secrète</b>.", "bus", [A("clara", "allee", "surpris", "penche")], c="pied:clara", mv="choc", o=CAB, son=["grince"]),
  L("Elle descend. Il fait chaud. Ça sent… la terre mouillée.", "vaisseau", [A("clara", "fond", "surpris")], x=PLANTES, c="moyen:clara"),
  L("Le passager disparu est là. Entouré de plantes.", "vaisseau", [A("voy", "centre", "triste")], x=PLANTES, c="moyen:voy"),
  L("Une serre. Faite avec des graines qu'il a passées en cachette.", "vaisseau", [A("voy", "centre", "triste"), A("clara", "fond", "surpris")], x=PLANTES, c="deux:voy:clara"),
  L("« Je voulais juste qu'on arrive là-haut avec quelque chose de <b>vivant</b>. »", "vaisseau", [A("voy", "centre", "pleure", "parle")], x=PLANTES, c="gros:voy"),
  L("Clara ne dit rien. Elle prend un arrosoir.", "vaisseau", [A("clara", "fond", "sourire")], x=PLANTES, c="gros:clara", son=["splash"]),
  L("Jour 7 : l'ascenseur arrive enfin à la station.", "vaisseau", [], x=PLANTES, c="large:0", son=["ding"], g=["JOUR 7", "", .2]),
  L("Les portes s'ouvrent. Les passagers sortent un par un.", "bus", [A("p1", "allee", "sourire", "marche", va="porte")], c="large:0", o=CAB, son=["porte"]),
  L("Chacun tient une petite <b>plante</b> dans ses mains.", "bus", [A("p2", "allee", "sourire", "tient", obj="pl")], x=[X("plante", id="pl")], c="moyen:p2", o=CAB, son=["lumiere"]),
  L("Le premier jardin de l'espace vient de naître.", "fond", [], x=[X("plante", k=1.6)], c="insert", mv="av", o=dict(couleur="#0a1420"), son=["cristal"]),
], fin=FIN))
