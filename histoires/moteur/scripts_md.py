"""Écrit le script de chaque vidéo (scripts_videos.md) à partir des scénarios."""
import os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from fabrique import charge_scenarios, calcule, GENRES, RACINE

DECORS = dict(bus="Bus", ascenseur="Ascenseur", chambreEnfant="Chambre d'enfant", couloir="Couloir", salonG="Salon",
  cuisineG="Cuisine", chambreG="Chambre", bureau="Bureau", bibliotheque="Bibliothèque", boutique="Boutique", bunker="Bunker",
  studio="Plateau télé", salle="Salle", escalierG="Escalier", rueNuit="Rue, nuit", rueJour="Rue, jour", ville="Ville",
  centreCommercial="Centre commercial", gare="Gare", parc="Parc", jardin="Jardin", mairie="Mairie", chantier="Chantier",
  maisonNuit="Maison, nuit", stade="Stade", ecole="École", foret="Forêt", mer="Mer", desert="Désert", montagne="Montagne",
  telepherique="Téléphérique", grotte="Grotte", phare="Phare", espace="Espace", vaisseau="Vaisseau", voiture="Voiture",
  fond="Plan noir / fond", noir="Noir", blanc="Blanc")
def propre(s): return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", s or "").replace("<br>", " ")).strip()
def tc(t): return f"{int(t)//60}:{int(t)%60:02d}"

out = ["# Scripts des 50 vidéos\n", "Chaque ligne = un plan : minutage, décor, puis le texte affiché à l'écran.",
       "*Italique* = réplique ou voix (sous-titre en couleur dans la vidéo) ; **gras** = grand texte affiché à l'écran.\n"]
for h in charge_scenarios():
    c = calcule(h)
    out.append(f"\n---\n\n## {h['id']}. {h['titre']}\n")
    out.append(f"**Genre :** {GENRES[h['genre']][0].capitalize()} · **Durée :** {tc(c['duree'])}\n")
    out.append(f"- **0:00** — Titre « {h['titre']} »")
    t = 3.0
    for p in h["plans"]:
        st = p.get("st"); dur = p.get("dur") or max(2.5, 1.0 + 0.36 * len(propre(st).split())) if st else (p.get("dur") or 2.5)
        if st: dur = p.get("dur") or max(2.5, 1.0 + 0.36 * len(re.sub(r"<[^>]+>", "", st).split()))
        ligne = f"- **{tc(t)}** · _{DECORS.get(p['decor'], p['decor'])}_"
        for ti in p.get("titres", []): ligne += f" — **{propre(ti[0])}**"
        if st:
            s = propre(st)
            if p.get("cl") in ("dlg", "voix"): s = f"*{s}*"
            ligne += f" — {s}"
        out.append(ligne); t += dur
    out.append(f"- **{tc(t)}** — FIN")
open(os.path.join(RACINE, "scripts_videos.md"), "w").write("\n".join(out) + "\n")
print("ok")
