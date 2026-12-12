# Courts métrages 3D verticaux (1080×1920)

Personnages en blocs, rendu Three.js image par image, voix off synthétisée (Piper), musique et bruitages synthétisés (numpy).

| Dossier | Histoire | Durée |
|---|---|---|
| `elu/` | L'élu : le seul sans pouvoir du village bat le monstre | 66,6 s |
| `vilain/` | Le vrai héros : le super-vilain payé pour perdre sauve la ville | 71,9 s |
| `pigeons/` | Le pouvoir le plus nul : Léo parle aux pigeons… et en appelle dix mille | 62,5 s |
| `dixsecondes/` | Dix secondes : Maya arrête le temps, puis quelqu'un bouge dans le temps arrêté | 62,5 s |

Les vidéos finies sont dans `rendus/`.

## Organisation
- `moteur3d/moteur.js` : moteur commun (rendu, ciel et ambiances, personnages `Perso`, géant/robot `Geant`, véhicules, particules, éclairs, caméra, sous-titres mot par mot, grands titres, effet « temps figé » avec masque des personnages qui gardent leurs couleurs).
- `moteur3d/ville.js` : décor de ville (avenue, immeubles éclairés, boutiques, place avec fontaine, ruelle, pluie).
- `outils/narration.py` : voix off et minutage à partir de `<histoire>/lignes.json` → `<histoire>/minutage.js`.
- `outils/sonlib.py` : instruments et bruitages ; chaque histoire a son `son.py`.
- `<histoire>/histoire.js` : les scènes (une par phrase de narration), `index.html` : la page.

## Fabriquer une vidéo
```
python3 outils/narration.py vilain voix.onnx /tmp/vx_vilain      # voix + minutage
python3 vilain/son.py /tmp/vx_vilain/voix.wav /tmp/vx_vilain/bande.wav
python3 -m http.server 8766        # depuis histoires3d/
# capture des images (Chromium + SwiftShader) : window.__rendAt(t) puis capture d'écran, 30 i/s
ffmpeg -framerate 30 -i f%05d.jpg -i bande.wav -c:v libx264 -crf 23 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest sortie.mp4
```
La mention « Voix générée par IA » est affichée en bas de chaque vidéo.

## Série : les 50 histoires en 3D (`serie/`)
Les 50 histoires courtes de la série 2D refaites en 3D, dans le même style (une vidéo verticale d'environ 61 s par histoire, accroche dès la première phrase, bruitages moins forts).

- `serie/specs/*.py` : les histoires écrites en Python, une liste de plans par histoire.
  - `a_horreur.py` : 01 à 10
  - `b_survie.py` : 11 à 18
  - `c_drole.py` : 19 à 27
  - `d_mystere.py` : 28 à 34
  - `e_sf.py` : 35 à 40
  - `f_thriller_emotion.py` : 41 à 50
- Chaque plan s'écrit `L(texte, décor, acteurs, c=caméra, o=options du décor, x=objets, son=bruitages)`. Dans le texte, `<b>mot</b>` s'affiche en jaune.
- `serie/lecteur.js` : lit le `spec.js` d'une histoire et joue les plans (caméras automatiques, sous-titres, effets).
- `serie/decors*.js` : les décors (bus, chambre, escalier, toits inondés, forêt, téléphérique, centre commercial, mer, bunker, désert, grotte, voiture, parc, bureau, rue, mairie, studio, bibliothèque, phare, salle de classe, vaisseau, quai de gare, stade, cour d'école…).
- `serie/objets.js` : les objets (téléphone, lettres, panneaux lumineux, montre, bocal…).
- `serie/son_serie.py` : musique et bruitages de la série.

Fabriquer une histoire de la série :
```
python3 serie/fabrique.py /tmp/travail 28          # spec.js, index.html, voix, minutage, bande son
python3 -m http.server 8766                         # depuis histoires3d/
# puis capturer serie/28/index.html image par image (30 i/s) et encoder avec ffmpeg comme ci-dessus
```
Les vidéos de la série finies sont dans `rendus/serie/`.
