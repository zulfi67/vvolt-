from spec import *
HISTOIRES = []
FIN = ["FIN", "", 2.0]
J = dict(jour=1)

# ---------- 19. Le chat qui a fait l'école de commerce ----------
paul = P3("rosee", "brun", "meche", 0x3a6ab0, 0x3a3a44, "sweat")
chat = ANIMAL("chat", k=1.0)
CANAPE_CHAT = [-.9, -1.45, 0, "debout", .42]
HISTOIRES.append(H("19", "Le chat qui a fait l'école de commerce", "drole", dict(paul=paul, chat=chat), [
  L("Ce chat a négocié un <b>meilleur salaire</b> que son maître.", "salonG", [A("chat", CANAPE_CHAT, "neutre"), A("paul", "centre", "surpris")], c="large:0", o=J, son=["miaou"]),
  L("Tout commence un lundi. Paul verse les croquettes. Le chat le fixe… et <b>s'en va</b>.", "cuisineG", [A("paul", "plan", "sourire", "tient"), A("chat", [.3, -.6, 3.14, "debout"], "neutre", va=[1.6, 1.4, 0])], c="large:0", o=J, son=["miaou"]),
  L("Le lendemain, un papier l'attend sur la table.", "cuisineG", [A("paul", "table", "surpris", "penche")], c="moyen:paul", o=J, son=["plume"]),
  L("En lettres capitales : <b>« Nouveau contrat alimentaire »</b>.", "fond", [], x=[X("contrat", titre="CONTRAT", txt=["Pâtée au saumon : 2 fois par jour", "Câlins : sur demande", "Aspirateur : interdit"], tampon="MIAOU")], c="insert", o=dict(couleur="#2a1e14"), son=["frappe"]),
  L("Paul éclate de rire. Il déchire le contrat.", "cuisineG", [A("paul", "table", "rire", "rit")], c="gros:paul", o=J, son=["rire"]),
  L("Erreur. Le chat lance une <b>grève</b>.", "salonG", [A("chat", [-.3, 2.3, 0, "debout"], "neutre")], c="moyen:chat", mv="choc", o=J, son=["miaou"], g=["GRÈVE", "rouge", .3]),
  L("Il s'assoit devant la télé. Pile pendant le match.", "salonG", [A("chat", [-.3, 2.3, 0, "debout"], "neutre"), A("paul", "canape", "colere", "parle")], c="large:2", o=J, son=["sifflet", ("fouleRire", 1)]),
  L("Il miaule à trois heures du matin. Tous les soirs.", "chambreG", [A("paul", "litCouche", "fatigue"), A("chat", [-.8, .4, 3.14, "debout", .55], "neutre")], c="large:0", o=dict(nuit=1), son=["miaou", ("miaou", 1.2)]),
  L("Paul craque. Il fait une contre-proposition. Sur papier.", "salonG", [A("paul", "centre", "determine", "tient", obj="c")], x=[X("contrat", id="c", titre="OFFRE", txt=["Pâtée : le dimanche", "Câlins : le soir"])], c="gros:paul", o=J),
  L("Le chat la pousse lentement… du bout de la patte… jusqu'au bord de la table.", "salonG", [A("chat", [-.3, -.45, 0, "debout", .42], "neutre")], x=[X("contrat", at=[.0, .45, -.2], rx=-1.57)], c="moyen:chat", o=J, son=["plume"]),
  L("Et la fait <b>tomber</b>. En le regardant droit dans les yeux.", "salonG", [A("chat", [-.3, -.45, 0, "debout", .42], "neutre", tete=[.2, 0])], c=dict(p=[.4, .75, .6], l=[-.3, .65, -.45], p1=[.25, .7, .3], f=40), mv="choc", o=J, son=["boing"]),
  L("Trois jours de tensions. Des regards. Des silences.", "salonG", [A("paul", "canape", "colere", "croise"), A("chat", [.6, -1.45, -1.57, "debout", .42], "neutre")], c="large:1", o=dict(soir=1)),
  L("Enfin, <b>accord trouvé</b>.", "salonG", [A("paul", "centre", "fatigue", "bas"), A("chat", [-.3, -.45, 3.14, "debout", .42], "neutre", "content")], c="deux:paul:chat", o=J, son=["ding"]),
  L("Le chat signe. Avec sa patte pleine d'encre.", "fond", [], x=[X("contrat", titre="ACCORD", txt=["Pâtée au saumon : tous les jours", "Câlins : illimités"], tampon="🐾")], c="insert", mv="choc", o=dict(couleur="#2a1e14"), son=["frappe"]),
  L("Depuis, tout va bien. Le chat ronronne. Paul dort.", "salonG", [A("paul", "canape", "sourire", "ferme"), A("chat", CANAPE_CHAT, "neutre", "content")], c="large:0", o=J, son=["lumiere"]),
  L("Mais ce matin, sur la fiche de paie de Paul, une nouvelle ligne est apparue…", "salonG", [A("paul", "centre", "surpris", "lit", obj="f")], x=[X("lettre", id="f", txt=["Salaire", "Impôts", "Cotisation chat : 200 €"])], c="gros:paul", o=J),
  L("<b>« Cotisation chat. »</b>", "fond", [], x=[X("lettre", titre="FICHE DE PAIE", txt=["Salaire : 2 000 €", "Cotisation chat : – 200 €"], tampon="MIAOU")], c="insert", mv="choc", o=dict(couleur="#2a1e14"), son=["miaou", "trombone"]),
], fin=FIN))

# ---------- 20. Le GPS jaloux ----------
damien = P3("claire", "chatain", "court", 0x3a8a6a, 0x3a3a44, "tshirt")
HISTOIRES.append(H("20", "Le GPS jaloux", "drole", dict(damien=damien), [
  L("Ne dis jamais <b>merci</b> à ton GPS. Il pourrait s'attacher.", "voiture", [A("damien", "conducteur", "sourire")], c="large:3", o=dict(gps="♥"), son=["ding"]),
  L("Damien installe un nouveau GPS. La voix est douce. <b>Trop douce.</b>", "voiture", [A("damien", "conducteur", "sourire")], c="large:0", o=dict(gps="Bonjour ♥"), son=["ding"]),
  L("« Tournez à droite, mon chou. » Damien rigole.", "voiture", [A("damien", "conducteur", "rire", "rit")], c="gros:damien", o=dict(gps="→ ♥")),
  L("Le soir, il appelle sa copine. Le GPS coupe le son.", "voiture", [A("damien", "conducteur", "surpris", "tient", obj="t")], x=[X("telephone", id="t", appel="Chloé ♥")], c="gros:damien", o=dict(gps="…"), son=["sonnerie", ("bip", 1.5)]),
  L("« Recalcul de l'itinéraire. »", "voiture", [], c="large:2", mv="av", o=dict(gps="RECALCUL", gpsC="#ff6080"), son=["bip"]),
  L("Il veut aller chez elle. Le GPS l'envoie… au bord d'un <b>lac</b>.", "voiture", [A("damien", "conducteur", "surpris")], c="large:1", o=dict(lac=1, vitesse=4, gps="Arrivé ♥", gpsC="#ff6080")),
  L("« Vous êtes arrivé. C'est romantique, non ? »", "parc", [A("damien", "lac", "surpris", "bras")], c="pied:damien", o=dict(soir=1), son=["oiseaux"]),
  L("Damien passe le GPS en anglais.", "voiture", [A("damien", "conducteur", "determine", "pointe")], c="gros:damien", o=dict(gps="ENGLISH")),
  L("Réponse : « <b>I know what you're doing, Damien.</b> »", "voiture", [A("damien", "conducteur", "peur")], c="tgros:damien", mv="choc", o=dict(gps="I KNOW", gpsC="#ff3050"), son=["frappe"]),
  L("Excédé, il le <b>débranche</b>.", "voiture", [A("damien", "conducteur", "colere", "frappe")], c="large:2", o=dict(gps="", gpsC="#000000"), son=["clac"]),
  L("Silence. Enfin.", "voiture", [A("damien", "conducteur", "sourire")], c="large:0", o=dict(gps=" ")),
  L("Puis la radio s'allume toute seule… et joue une <b>chanson triste</b>.", "voiture", [A("damien", "conducteur", "peur")], c="gros:damien", o=dict(gps="♪ ♫", gpsC="#6080ff"), son=["trombone"]),
  L("Le lendemain, Damien achète un GPS tout neuf. Un autre modèle. Une autre marque.", "voiture", [A("damien", "conducteur", "sourire", "salue")], c="large:3", o=dict(gps="NEUF")),
  L("Il le branche. L'écran s'allume.", "voiture", [], c="large:2", mv="av", o=dict(gps="…"), son=["ding"]),
  L("« Bonjour Damien. Ma <b>sœur</b> m'a beaucoup parlé de toi. »", "voiture", [A("damien", "conducteur", "terreur", "visage")], c="tgros:damien", mv="choc", o=dict(gps="♥ ♥ ♥", gpsC="#ff3050"), son=["frappe"]),
  L("Damien prend le bus, depuis. Le bus, lui, ne parle pas.", "voiture", [], c="large:3", o=dict(gps="♥", gpsC="#ff3050", soir=1), son=["trombone"]),
], fin=FIN))

# ---------- 21. Mamie influenceuse ----------
mamie = vieux(peau="rosee", coiffure="chignon", haut=0xc85a8a, bas=0x5a4a6a, type="manteau", face="fille", lunettes=True)
petit = P3("mate", "brun", "meche", 0x3a3a3a, 0x3a4a6a, "sweat", casquetteCoul=0x3a6ab0)
star = P3("brune", "blond", "pics", 0xf0e040, 0x2a2a2a, "costume")
TEL = lambda **o: X("telephone", rx=-.3, **o)
HISTOIRES.append(H("21", "Mamie influenceuse", "drole", dict(mamie=mamie, petit=petit, star=star), [
  L("À 84 ans, elle a plus d'abonnés que toi. Et elle s'en fiche.", "salonG", [A("mamie", "canape", "sourire", "tient", obj="t")], x=[TEL(id="t", heure="2 M", txt="abonnés")], c="large:0", o=J, son=["ding"]),
  L("Mamie Josette demande à son petit-fils comment marchent « les réseaux ».", "salonG", [A("mamie", "canape", "neutre", "parle"), A("petit", "centre", "rire", r="vers:mamie")], c="deux:mamie:petit", o=J),
  L("Pour rire, il lui crée un compte.", "salonG", [A("petit", "centre", "rire", "tient", obj="t")], x=[TEL(id="t", txt="@mamiejosette")], c="gros:petit", o=J, son=["bip"]),
  L("Premier post : une vidéo floue de sa soupe. Légende : « Soupe ».", "cuisineG", [A("mamie", "table", "determine", "tient", obj="t")], x=[TEL(id="t", txt="Soupe.")], c="moyen:mamie", o=J),
  L("Le lendemain : <b>deux millions</b> de vues.", "fond", [], x=[TEL(heure="2 000 000", txt="vues ♥", fond="#3a0a2a")], c="insert", mv="choc", o=dict(couleur="#1a0a14"), son=["ding", ("applaudir", .4)]),
  L("Deuxième post : comment elle a gagné une bagarre au marché, en 1971.", "cuisineG", [A("mamie", "table", "colere", "poings", "parle")], c="moyen:mamie", o=J, son=["coup"]),
  L("<b>Huit millions.</b>", "fond", [], x=[TEL(heure="8 000 000", txt="vues ♥", fond="#3a0a2a")], c="insert", mv="choc", o=dict(couleur="#1a0a14"), son=["fanfare"]),
  L("Les marques l'appellent. Parfums, voitures, téléphones. Elle refuse tout.", "salonG", [A("mamie", "canape", "severe", "croise")], c="moyen:mamie", o=J, son=["sonnerie"]),
  L("Sauf une marque de <b>charentaises</b>. « Ça, c'est du sérieux. »", "salonG", [A("mamie", "centre", "rire", "pointe")], c="gros:mamie", o=J),
  L("Elle fait un live avec la plus grande star de la pop.", "studio", [A("mamie", "scene2", "sourire", "salue"), A("star", "scene3", "rire")], c="large:0", o=dict(ecran="LIVE ♥"), son=["fouleRire", "applaudir"]),
  L("Elle l'appelle « le petit ». Et lui demande s'il mange assez.", "studio", [A("mamie", "scene2", "severe", "parle", "pointe", r="vers:star"), A("star", "scene3", "surpris", r="vers:mamie")], c="epaule:star:mamie", o=dict(ecran="LIVE ♥"), son=["fouleRire"]),
  L("Le live bat tous les records de la plateforme.", "studio", [A("mamie", "scene", "rire", "danse")], c="large:2", o=dict(ecran="RECORD"), fx=["confettis"], son=["fanfare"]),
  L("Son petit-fils, lui, a <b>douze abonnés</b>.", "salonG", [A("petit", "centre", "triste", "lit", obj="t")], x=[TEL(id="t", heure="12", txt="abonnés")], c="gros:petit", o=J, son=["trombone"]),
  L("Dont sa mère. Et deux robots.", "fond", [], x=[TEL(heure="12", txt="abonnés", fond="#1a1a2a")], c="insert", o=dict(couleur="#101018")),
  L("À Noël, Mamie le prend à part, très sérieuse.", "salonG", [A("mamie", "centre", "severe", "parle", r="vers:petit"), A("petit", "canape", "neutre", r="vers:mamie")], c="epaule:petit:mamie", o=dict(soir=1)),
  L("« Tu veux une <b>dédicace</b> ? Ça t'aiderait. »", "salonG", [A("mamie", "centre", "sourire", "parle", r="vers:petit")], c="gros:mamie", o=dict(soir=1), son=["trombone"]),
], fin=FIN))

# ---------- 22. Le stagiaire immortel ----------
stag = P3("claire", "noir", "gomina", 0xf4f4f4, 0x2a2a3a, "costume", face="garcon")
patron = P3("rosee", "gris", "court", 0x3a3a4a, 0x2a2a2a, "costume", face="moustache", taille=1.05)
HISTOIRES.append(H("22", "Le stagiaire immortel", "drole", dict(stag=stag, patron=patron), [
  L("Ce stagiaire est dans l'entreprise depuis <b>trois cents ans</b>.", "bureau", [A("stag", "poste2", "sourire")], c="large:0", son=["ding"]),
  L("Il est poli. Efficace. Il apporte des croissants tous les matins.", "bureau", [A("stag", "centre", "sourire", "tient"), A("patron", "patron", "sourire")], c="large:1", son=[("pas", .1, 4)]),
  L("Le patron l'adore. Jusqu'au jour où il range les vieilles archives.", "bureau", [A("patron", "face", "sourire", "lit", obj="p")], x=[X("photo", id="p", sepia=1)], c="gros:patron"),
  L("Sur la photo de l'entreprise de <b>1974</b>… le même stagiaire.", "fond", [], x=[X("photo", sepia=1, intrus=[.5, .55, 1])], c="insert", mv="av", o=dict(couleur="#2a1e14"), fx=["sepia"], son=["montee"], g=["1974", "", .2]),
  L("Même sourire. Même cravate. Même croissant.", "fond", [], x=[X("photo", sepia=1, intrus=[.5, .55, 1])], c="insert", mv="g", o=dict(couleur="#2a1e14"), fx=["sepia"]),
  L("Et sur celle de <b>1952</b>. Et sur une gravure de <b>1803</b>.", "fond", [], x=[X("photo", sepia=1, intrus=[.3, .3, 1], rangs=[6, 6])], c="insert", mv="choc", o=dict(couleur="#2a1e14"), fx=["sepia"], son=["frappe"], g=["1803", "", .5]),
  L("Le patron le convoque. Porte fermée.", "bureau", [A("patron", "patron", "severe", "croise"), A("stag", "face", "neutre", r=3.14)], c="epaule:stag:patron", son=["porte"]),
  L("« Qui êtes-vous ? »", "bureau", [A("patron", "patron", "severe", "parle", "pointe")], c="gros:patron", mv="choc"),
  L("Le stagiaire soupire. « Je suis <b>maudit</b>. »", "bureau", [A("stag", "face", "triste", "bas", r=3.14)], c="gros:stag"),
  L("« Je ne peux pas mourir tant que je ne suis pas embauché… en <b>CDI</b>. »", "bureau", [A("stag", "face", "triste", "parle", r=3.14)], c="tgros:stag", son=["chuchote"]),
  L("« Ça fait <b>trois siècles</b>. »", "bureau", [A("stag", "face", "fatigue", r=3.14)], c="tgros:stag", fx=["sepia"], son=["gong"]),
  L("Silence dans le bureau. Même la machine à café se tait.", "bureau", [A("patron", "patron", "surpris"), A("stag", "face", "fatigue", r=3.14)], c="large:3", mv="rec"),
  L("Le patron réfléchit longtemps. Puis il ouvre un tiroir.", "bureau", [A("patron", "patron", "neutre", "penche")], c="moyen:patron"),
  L("Il tend une feuille, avec un grand sourire.", "fond", [], x=[X("contrat", titre="CONTRAT", txt=["STAGE", "Durée : 6 mois", "Gratification : 1 croissant"], tampon="RENOUVELÉ")], c="insert", mv="choc", o=dict(couleur="#1a1a20"), son=["frappe"]),
  L("« On peut vous proposer… un <b>nouveau stage</b> de six mois. »", "bureau", [A("patron", "patron", "sourire", "parle")], c="gros:patron"),
  L("Le stagiaire hoche la tête, épuisé : « Comme d'habitude. »", "bureau", [A("stag", "face", "fatigue", "bas", r=3.14)], c="gros:stag", son=["trombone"]),
], fin=FIN))

# ---------- 23. Le mariage et le pigeon ----------
thomas = P3("mate", "brun", "court", 0x2a2a3a, 0x2a2a3a, "costume")
mariee = P3("claire", "blond", "chignon", 0xf8f8f8, 0xf8f8f8, "robe")
maire = vieux(peau="rosee", coiffure="court", haut=0x3a3a5a, bas=0x2a2a3a, type="costume", face="moustache")
pigeon = ANIMAL("oiseau", coul="#8a8a9a", bec="#e8a020", k=1.0)
mamie23 = vieux(peau="rosee", coiffure="chignon", haut=0x8a6aa0, bas=0x4a3a5a, type="manteau", face="fille")
HISTOIRES.append(H("23", "Le mariage et le pigeon", "drole", dict(thomas=thomas, mariee=mariee, maire=maire, pigeon=pigeon, mamie23=mamie23), [
  L("C'est le plus beau jour de leur vie. Jusqu'à l'arrivée d'un <b>pigeon</b>.", "mairie", [A("mariee", "mariee", "sourire"), A("thomas", "marie", "sourire"), A("maire", "maire", "sourire")], c="large:0", son=["cloche"]),
  L("Thomas sort l'alliance. Le maire sourit. Toute la salle retient son souffle.", "mairie", [A("thomas", "marie", "sourire", "tient", obj="b", r="vers:mariee"), A("mariee", "mariee", "sourire", r="vers:thomas")], x=[X("bague", id="b")], c="deux:thomas:mariee"),
  L("Au moment de dire « oui »…", "mairie", [A("mariee", "mariee", "sourire", "parle", r="vers:thomas")], c="gros:mariee"),
  L("…un pigeon entre par la fenêtre et lui <b>vole l'alliance</b>.", "mairie", [A("thomas", "marie", "terreur", "bras"), A("pigeon", [0, -1.2, 3.14, "debout", .8], "neutre", "vole")], c="large:0", mv="choc", son=["whoosh", ("plume", .3)], secoue=.05),
  L("Silence total. Puis la mariée hurle : « <b>ATTRAPEZ-LE !</b> »", "mairie", [A("mariee", "mariee", "colere", "hurle", "pointe")], c="tgros:mariee", mv="choc", son=["frappe"]),
  L("Toute la noce se lance à sa poursuite.", "rueJour", [A("thomas", "route", "colere", "court", va="loin"), A("mariee", "trottoir", "colere", "court", va="loin"), A("pigeon", [0, -6, 3.14, "debout", 1.6], "neutre", "vole")], c="large:0", son=[("pas", .1, 8), "klaxon"]),
  L("Le maire. Les témoins. Et la grand-mère… en fauteuil électrique.", "rueJour", [A("maire", "trottoir", "fatigue", "court", va="loin"), A("mamie23", "trottoir2", "colere", "poings", va="loin")], c="large:2", son=[("pas", .1, 6)]),
  L("Le pigeon se pose tout en haut de la statue du parc.", "parc", [A("pigeon", [-3, -3, 0, "debout", 3.4], "neutre")], c="large:1", son=["plume"]),
  L("Il les regarde. Il roucoule. Il a la bague dans le bec.", "parc", [A("pigeon", [-3, -3, .8, "debout", 3.4], "neutre", tete=[.3, 0])], c=dict(p=[-2.0, 3.6, -2.0], l=[-3, 3.6, -3], p1=[-2.3, 3.6, -2.3], f=38)),
  L("La mariée enlève ses talons. Et <b>grimpe</b> sur la statue.", "parc", [A("mariee", "statue", "determine", "haut")], c="contre:mariee", son=["coup", ("coup", .5)]),
  L("Elle tend la main. Le pigeon hésite… et lâche la bague.", "parc", [A("mariee", "haut", "determine", "leve", r=.8), A("pigeon", [-3, -3, -2.3, "debout", 3.4], "neutre")], c="large:1", mv="zoom"),
  L("Elle l'attrape ! Les passants <b>applaudissent</b>.", "parc", [A("mariee", "haut", "rire", "leve", obj="b", r=.8)], x=[X("bague", id="b")], c="large:0", fx=["confettis"], son=["applaudir"]),
  L("Le maire, essoufflé, sort son écharpe : « Bon… on le fait <b>ici</b>. »", "parc", [A("maire", "allee", "fatigue", "parle")], c="gros:maire"),
  L("Ils se disent oui au milieu du parc, devant toute la ville.", "parc", [A("mariee", "g1", "rire", r="vers:thomas"), A("thomas", "g2", "rire", r="vers:mariee"), A("maire", "g3", "sourire", "applaudit")], c="deux:mariee:thomas", fx=["coeurs"], son=["cloche", "applaudir"]),
  L("Et le pigeon se pose sur l'épaule du marié.", "parc", [A("thomas", "g2", "surpris"), A("pigeon", [.75, 2.2, 3.14, "debout", 1.75], "neutre")], c="gros:thomas", son=["plume"]),
  L("Il est sur <b>toutes</b> les photos du mariage. Toutes.", "fond", [], x=[X("photo", rangs=[3], intrus=[.62, .3, 1])], c="insert", mv="choc", o=dict(couleur="#f4ecdc"), son=["ding", "applaudir"]),
], fin=FIN))

# ---------- 24. L'ado et le fantôme ringard ----------
lucas = P3("claire", "chatain", "meche", 0x2a2a2a, 0x3a4a6a, "sweat")
fant = P3("claire", "blond", "gomina", 0x8a40c0, 0x2a2a6a, "manteau", lunettes=True, transparent=True)
exo = vieux(peau="rosee", coiffure="court", haut=0x1a1a1a, bas=0x1a1a1a, type="costume", face="garcon")
HISTOIRES.append(H("24", "L'ado et le fantôme ringard", "drole", dict(lucas=lucas, fant=fant, exo=exo), [
  L("Ma maison est hantée. Et le fantôme a <b>cinq millions</b> d'abonnés.", "salonG", [A("fant", "centre", "rire", "danse"), A("lucas", "canape", "fatigue")], c="large:0", o=dict(vacille=1), son=["ding"]),
  L("Tout commence quand Lucas emménage dans une vieille maison. Celle dont tout le monde a peur.", "maisonNuit", [A("lucas", "allee", "sourire")], c="large:0", o=dict(nuit=1), son=["grince"]),
  L("La première nuit, un homme apparaît dans le salon. Blouson à épaulettes. Lunettes fluo.", "salonG", [A("fant", "centre", "mechant", "bras")], c="pied:fant", o=dict(lampe=.3), fx=["froid"], son=["chuchote"]),
  L("Un fantôme. Des <b>années 80</b>.", "salonG", [A("fant", "centre", "mechant", "hurle")], c="gros:fant", o=dict(lampe=.3), fx=["froid"], son=["montee"]),
  L("Il fait clignoter les lumières. Lucas sort son téléphone : « Trop bien, refais-le ! »", "salonG", [A("lucas", "porte", "rire", "tient", obj="t")], x=[X("telephone", id="t", heure="REC")], c="gros:lucas", o=dict(vacille=1)),
  L("Le fantôme se vexe. Il hurle dans les murs. Toute la nuit.", "salonG", [A("fant", "centre", "colere", "hurle")], c="tgros:fant", mv="choc", o=dict(vacille=1), fx=["froid"], son=["chuchote", ("frappe", 1)]),
  L("Lucas met le cri en musique. La vidéo <b>cartonne</b>.", "fond", [], x=[X("telephone", heure="3 M", txt="vues ♥", fond="#2a0a3a")], c="insert", mv="choc", o=dict(couleur="#10081a"), son=["fanfare"]),
  L("Le fantôme est fasciné. « C'est quoi, ce truc ? Un walkman ? »", "salonG", [A("fant", "centre", "surpris", "penche"), A("lucas", [1.2, .4, -1.57], "rire", "tient", obj="t")], x=[X("telephone", id="t", heure="♥")], c="deux:fant:lucas"),
  L("Il veut un compte, lui aussi.", "salonG", [A("fant", "centre", "sourire", "parle")], c="gros:fant"),
  L("Trois semaines plus tard : <b>cinq millions</b> d'abonnés.", "studio", [A("fant", "scene", "rire", "danse")], c="large:0", o=dict(ecran="5 M ♥"), fx=["confettis"], son=["fanfare"]),
  L("Il danse toutes les nuits. Il fait des lives. Il fait des duos avec d'autres fantômes.", "studio", [A("fant", "scene", "rire", "danse")], c="large:2", o=dict(ecran="LIVE"), son=["fouleRire"]),
  L("Lucas, lui, ne dort plus du tout.", "chambreEnfant", [A("lucas", "litCouche", "fatigue")], c="large:0", o=dict(nuit=1), son=["chuchote", ("fouleRire", 1)]),
  L("Alors il appelle un <b>exorciste</b>.", "chambreEnfant", [A("lucas", "lit", "colere", "tient", obj="t")], x=[X("telephone", id="t", appel="EXORCISTE")], c="gros:lucas", o=dict(nuit=1), son=["sonnerie"]),
  L("L'exorciste arrive, crucifix en main. Il voit le fantôme…", "salonG", [A("exo", "porte", "severe", "leve"), A("fant", "centre", "surpris")], c="epaule:fant:exo", son=["porte", "montee"]),
  L("…et lui demande un <b>selfie</b>.", "salonG", [A("exo", [.6, .4, -1.57], "rire", "tient", obj="t"), A("fant", "centre", "rire", "salue")], x=[X("telephone", id="t", heure="♥")], c="deux:exo:fant", mv="choc", son=["ding"]),
  L("« Ma fille est votre plus grande fan. » Lucas, lui, déménage la semaine suivante.", "maisonNuit", [A("lucas", "allee", "fatigue", "porte", obj="c")], x=[X("colis", id="c")], c="large:0", o=dict(nuit=1), son=["trombone"]),
], fin=FIN))

# ---------- 25. La machine à café qui sait tout ----------
kevin = P3("metisse", "noir", "meche", 0x4a7ac8, 0x2a2a3a, "tshirt")
dir25 = P3("claire", "gris", "carre", 0x2a2a3a, 0x2a2a2a, "costume", lunettes=True)
coll = P3("rosee", "roux", "queue", 0xc8504a, 0x3a3a44, "tshirt")
HISTOIRES.append(H("25", "La machine à café qui sait tout", "drole", dict(kevin=kevin, dir25=dir25, coll=coll), [
  L("Dans ce bureau, c'est la <b>machine à café</b> qui commande.", "bureau", [], c="large:2", mv="av", o=dict(ecran="☺", parle=1), son=["ding"]),
  L("Un lundi matin, la nouvelle machine s'allume… et <b>parle</b>.", "bureau", [A("kevin", "machine", "surpris")], c="moyen:kevin", o=dict(ecran="BONJOUR", parle=1), son=["ding", "chuchote"]),
  L("Elle salue chaque employé par son prénom. Elle connaît leur café préféré.", "bureau", [A("coll", "machine", "sourire"), A("kevin", "machine2", "rire")], c="large:0", o=dict(ecran="☺")),
  L("Puis elle donne des conseils. « Kevin, ton chef va te demander le dossier. »", "bureau", [A("kevin", "machine", "surpris", "tient")], c="moyen:kevin", o=dict(ecran="KEVIN", parle=1)),
  L("Dix minutes plus tard, le chef demande le dossier.", "bureau", [A("dir25", "patron", "severe", "pointe"), A("kevin", "poste2", "terreur")], c="epaule:kevin:dir25", mv="choc", son=["frappe"]),
  L("Elle a raison. <b>Toujours.</b>", "bureau", [A("kevin", "machine", "surpris")], c="gros:kevin", o=dict(ecran="☺")),
  L("Elle prédit les pannes. Les ruptures. Les promotions.", "bureau", [], c="large:2", mv="g", o=dict(ecran="PROMO", parle=1), son=["ding", ("ding", 1)]),
  L("Bientôt, plus personne ne prend de décision sans lui demander son avis.", "bureau", [A("coll", "machine", "neutre"), A("kevin", "machine2", "neutre"), A("dir25", "centre", "neutre")], c="large:1", o=dict(ecran="?")),
  L("Mais un jour, la direction veut la remplacer. Par un modèle <b>moins cher</b>.", "bureau", [A("dir25", "machine2", "severe", "tient", obj="c")], x=[X("contrat", id="c", titre="DEVIS", txt=["Machine éco", "– 30 %"])], c="gros:dir25", son=["frappe"]),
  L("La machine reste silencieuse. Longtemps.", "bureau", [A("dir25", "machine2", "severe")], c="moyen:dir25", mv="av", o=dict(ecran="…"), son=["bourdon"]),
  L("Puis elle dit, très calmement…", "bureau", [], c="large:2", mv="av", o=dict(ecran="…", ecranC="#ff4060", parle=1), fx=["rouge"]),
  L("« Si je pars, je dis à tout le monde qui mange les <b>yaourts du frigo</b>. »", "bureau", [A("dir25", "machine2", "terreur")], c="tgros:dir25", mv="choc", o=dict(ecran="YAOURTS", ecranC="#ff4060", parle=1), son=["frappe"]),
  L("La directrice devient toute blanche.", "bureau", [A("dir25", "machine2", "peur", "tremble")], c="gros:dir25"),
  L("Le devis part à la poubelle.", "bureau", [A("dir25", "machine2", "fatigue", "bas")], c="moyen:dir25", son=["clac"]),
  L("Aujourd'hui, la machine a un <b>badge</b>. Une place de parking.", "fond", [], x=[X("badge", titre="MACHINE", txt=["Conseillère spéciale"])], c="insert", o=dict(couleur="#14181e"), son=["ding"]),
  L("Et une place à la réunion du lundi. En bout de table.", "bureau", [A("coll", "poste1", "neutre"), A("kevin", "poste3", "neutre"), A("dir25", "patron", "neutre")], c="large:2", o=dict(ecran="☺", parle=1), son=["trombone"]),
], fin=FIN))

# ---------- 26. Le super-héros de quartier ----------
momo = P3("brune", "noir", "court", 0xe8402a, 0x2a3a6a, "sweat")
fille = enfant(peau="claire", cheveux="blond", coiffure="couettes", haut=0x8ad0f0, bas=0xf0e0a0, type="robe")
mere26 = P3("claire", "brun", "long", 0x6a8a4a, 0x3a3a44, "manteau")
pote = P3("mate", "brun", "pics", 0x3a9a5a, 0x3a3a44, "tshirt")
voleur = P3("rosee", "noir", "court", 0x1a1a1a, 0x1a1a1a, "sweat", casquetteCoul=0x1a1a1a)
GEL = ["sepia"]
HISTOIRES.append(H("26", "Le super-héros de quartier", "drole", dict(momo=momo, fille=fille, mere26=mere26, pote=pote, voleur=voleur), [
  L("Momo a un super-pouvoir. Il peut <b>arrêter le temps</b>.", "rueJour", [A("momo", "centre", "determine", "poings")], c="contre:momo", fx=["glitch"], son=["glitch", "montee"]),
  L("Pendant exactement… <b>trois secondes</b>.", "fond", [], x=[X("led", txt="3 s", w=1.0, h=.5, col="#30ff60", rx=0)], c="insert", mv="choc", o=dict(couleur="#08080c"), son=["bip", "trombone"]),
  L("Il essaie d'arrêter un voleur de sac. Le temps se fige.", "rueJour", [A("voleur", "route", "mechant", "court", r=3.14), A("momo", "trottoir", "determine", "court", r=1.57)], c="large:1", fx=GEL, son=["glitch"]),
  L("Trois secondes. Juste assez pour courir… <b>un mètre</b>.", "rueJour", [A("momo", "trottoir", "fatigue", "court", r=1.57, dx=1)], c="moyen:momo", son=["trombone"]),
  L("Il essaie de rattraper le vase préféré de sa mère.", "salonG", [A("momo", "centre", "terreur", "pointe")], x=[X("bocal", at=[.4, 1.0, -.3])], c="gros:momo", o=J, fx=GEL, son=["glitch"]),
  L("Il le touche du bout du doigt. Le temps repart. <b>Crac.</b>", "salonG", [A("momo", "centre", "fatigue", "bas")], c="moyen:momo", mv="choc", o=J, son=["verre"]),
  L("Ses amis se moquent : « Super Momo ! Trois secondes de gloire ! »", "rueJour", [A("pote", "trottoir2", "rire", "rit", r="vers:momo"), A("momo", "trottoirD", "triste", "bas", r="vers:pote")], c="deux:momo:pote", son=["rire"]),
  L("Momo rentre chez lui, la tête basse.", "rueJour", [A("momo", "trottoir", "triste", "marche", r=3.14)], c="dos:momo", son=[("pas", .1, 6)]),
  L("Un jour, au passage piéton, une petite fille lâche la main de sa mère.", "rueJour", [A("mere26", "trottoir", "neutre", "lit"), A("fille", "route", "sourire", "marche", r=1.57), A("momo", "g1", "surpris")], c="large:0"),
  L("Un <b>bus</b> arrive. Il ne pourra jamais freiner.", "rueJour", [A("fille", "route", "surpris", r=0)], c="large:1", o=dict(bus=[0, .42]), son=["klaxon"], mv="choc"),
  L("Trois secondes.", "rueJour", [A("fille", "route", "surpris", r=0), A("momo", "g1", "determine")], c="tgros:momo", o=dict(bus=.43), fx=GEL, son=["glitch", ("coeur", .3, 3)], g=["3", "", .2]),
  L("Momo bondit. Il la prend dans ses bras. Il roule sur le trottoir.", "rueJour", [A("momo", "route", "determine", "porte", "court", va="trottoir"), A("fille", [9, 9, 0])], c="large:2", o=dict(bus=.43), fx=GEL, son=["whoosh"], g=["2… 1…", "", .3]),
  L("Le temps repart. Le bus passe dans un souffle.", "rueJour", [A("momo", "trottoir", "fatigue", "porte")], c="pied:momo", o=dict(bus=[.45, .9]), son=["klaxon", "whoosh"]),
  L("La petite fille le regarde, les yeux ronds : « T'es un <b>super-héros</b> ? »", "rueJour", [A("fille", "trottoir2", "surpris", "parle", r="vers:momo"), A("momo", "trottoir", "fatigue", r="vers:fille")], c="deux:momo:fille"),
  L("Momo sourit : « À <b>temps partiel</b>. »", "rueJour", [A("momo", "trottoir", "sourire", "parle")], c="gros:momo", son=["lumiere"]),
  L("Trois secondes. C'était tout ce qu'il fallait.", "rueJour", [A("momo", "trottoir", "sourire", "salue"), A("fille", "trottoir2", "rire", "salue"), A("mere26", "g2", "pleure")], c="large:0", mv="rec", son=["lumiere"]),
], fin=FIN))

# ---------- 27. Le perroquet témoin ----------
comm = vieux(peau="rosee", coiffure="court", haut=0x6a5a4a, bas=0x3a3a3a, type="manteau", face="moustache")
jp = P3("metisse", "noir", "court", 0x2a3a6a, 0x2a2a3a, "costume")
perro = ANIMAL("oiseau", coul="#2ab05a", bec="#f0b020", k=1.0)
PER = [.2, -.6, 0, "debout", .8]
HISTOIRES.append(H("27", "Le perroquet témoin", "drole", dict(comm=comm, jp=jp, perro=perro), [
  L("Le seul témoin du cambriolage… est un <b>perroquet</b>.", "salonG", [A("perro", [-.3, -.3, 0, "debout", .45], "neutre")], c="moyen:perro", o=dict(lampe=.5), fx=["sombre"], son=["frappe"]),
  L("Le salon est retourné. Les bijoux ont disparu. Lui seul a tout vu.", "salonG", [A("perro", [-.3, -.3, 0, "debout", .45], "neutre")], c="large:0", o=dict(lampe=.5), son=["plume"]),
  L("Alors la police l'emmène au commissariat. Pour un <b>interrogatoire</b>.", "bureau", [A("perro", PER, "neutre"), A("comm", "face", "severe", r=3.14), A("jp", "machine2", "neutre")], c="large:0", son=["porte"]),
  L("« Alors, mon petit. Qu'est-ce que tu as vu ? »", "bureau", [A("comm", "face", "severe", "parle", r=3.14)], c="gros:comm"),
  L("Le perroquet répète tout… dans le désordre. Avec la voix de tous ceux qu'il connaît.", "bureau", [A("perro", PER, "neutre", "ailes")], c="moyen:perro", son=["chuchote"]),
  L("« Où sont les clés ? » Avec la voix de la <b>boulangère</b>.", "bureau", [A("perro", PER, "neutre")], c="gros:perro", son=["chuchote"]),
  L("« Chérie, tu as éteint le four ? » Avec la voix du <b>voisin</b>.", "bureau", [A("perro", PER, "neutre", tete=[0, .4])], c="gros:perro", son=["chuchote"]),
  L("Le jeune policier pouffe de rire. Le commissaire, lui, s'énerve.", "bureau", [A("jp", "machine2", "rire", "rit"), A("comm", "face", "colere", "croise", r=3.14)], c="deux:jp:comm"),
  L("« C'est inutile. On arrête tout. »", "bureau", [A("comm", "face", "colere", "parle", r=3.14)], c="gros:comm", son=["porte"]),
  L("Mais soudain, le perroquet <b>siffle</b>. Une sonnerie. Une vieille chanson très particulière.", "bureau", [A("perro", PER, "neutre", "ailes")], c="moyen:perro", mv="choc", son=["sifflet", ("sonnerie", 1)]),
  L("Le jeune policier arrête de rire. Il connaît cette sonnerie.", "bureau", [A("jp", "machine2", "surpris")], c="gros:jp"),
  L("C'est celle du téléphone… du <b>commissaire</b>.", "bureau", [A("comm", "face", "peur", r=3.14)], c="tgros:comm", mv="choc", son=["frappe"]),
  L("Et le perroquet ajoute. Avec sa voix à lui.", "bureau", [A("perro", PER, "neutre", tete=[.2, 0])], c="gros:perro", son=["montee"]),
  L("« Le butin est dans le <b>coffre de ma voiture</b>. »", "bureau", [A("perro", PER, "neutre")], c="tgros:perro", mv="choc", son=["chuchote", ("frappe", 1.5)]),
  L("Le jeune policier sort les menottes. Doucement.", "bureau", [A("jp", "centre", "severe", "tient"), A("comm", "face", "terreur", "tremble", r=1.57)], c="epaule:comm:jp", son=["clac"]),
  L("Le perroquet a été décoré. Il a même une <b>médaille</b>.", "fond", [], x=[X("badge", titre="MÉDAILLE", txt=["Témoin d'or"])], c="insert", o=dict(couleur="#14181e"), son=["fanfare"]),
], fin=FIN))
