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
