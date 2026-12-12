# L'élu — court métrage 3D vertical

Village où tout le monde a un super pouvoir, sauf Kaï. Quand un monstre attaque, son pouvoir s'éveille : il les a tous.

- `index.html` + `elu.js` : la scène 3D (Three.js), lisible dans un navigateur (servir le dossier en HTTP, par ex. `python3 -m http.server`).
- `minutage.js` : texte de la narration, minutage mot par mot et découpage des plans (généré par `outils/narration.py`).
- `outils/narration.py` : voix off (voix de synthèse Piper, voix française « tom »).
- `outils/son.py` : musique et bruitages calculés, mixés avec la voix.
- `lib/` : Three.js 0.181.2 (MIT), GSAP 3.14.2, police Lilita One (OFL).

La voix est générée par IA (mention affichée dans la vidéo).
