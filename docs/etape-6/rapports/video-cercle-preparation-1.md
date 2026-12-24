# La séquence de l'avis du cercle dans la vidéo : la préparation de l'outil

*Recopié par l'orchestrateur, d'après le rapport du constructeur de la vidéo du 24 décembre 2026. Travaux en cours, non relus.*

Préparation faite. Je n'ai rien changé dans le dépôt (`git status` est vide), je n'ai rien commité et je n'ai rendu aucune vidéo. J'ai tenu compte de vos deux messages : le graphique reste une pièce qu'on change, et l'image de l'écran actuel ne sert qu'à mesurer la place.

## 1. Rendre la vidéo (lancé dans `jeu/`, avec `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers`)
1. `node outils/video/ecrans-video.ts <dossier>` : les écrans de la 1.0 et `ecrans.json`, en 19 s. Il produit déjà `9-vote-avec-avis`, la ligne et le graphique calculés par `avisDuCercle`.
2. `python3 -I outils/video/monter-musique-lumen.py <lumen.mp3> <lumen.wav> --retournement 46.433 --logo 53.067 --fin 61.8` : moins d'une seconde. Le morceau source est `(scratchpad de la session) musique-porteur-2/lumen.mp3`. J'ai refait le montage : il est identique à l'octet à la musique livrée.
3. `node outils/video/rendre.ts <dossier>/ecrans.json <sortie.mp4> --musique <lumen.wav>` : 154 s pour 61,80 s, d'après le journal du 22 décembre. Comptez environ 170 s pour 65,8 s.
   - `--images 45,49` écrit des PNG fixes.
   - `--controler` imprime les mesures de mise en page (largeurs, débordements, défilement) avant de rendre.
   - Le tout tient en moins de 4 minutes, au premier plan.

## 2. L'écran de l'avis du cercle dans la vidéo
- **Image fixe, 1080 × 1920** : `(scratchpad de la session) video-cercle/frontend-apercu-cercle/image-045.00.png`. Une seconde image, avant la lueur de la lampe : `…/frontend-apercu-cercle/image-043.80.png`. Les mesures sont dans `…/frontend-apercu-cercle/mesures.json`.
- **Comment je l'ai rendue** : l'écran `9-vote-avec-avis` est posé dans le téléphone par le chemin normal de l'outil. Dans une copie d'`ecrans.json`, il remplace l'écran de la carte. Aucun code n'est touché.
- **Ce qu'on voit** :
  - en haut : « Et l'Assemblée ? », « Texte adopté. », « Le 19 novembre 2026. C'était le vote définitif du Parlement. » ;
  - puis « FAMILLE » et « Ton cercle, lui, était partagé. » ;
  - puis les cinq rangées actuelles, quatre barres de 25 % et Neutre vide, avec « le milieu » écrit sur Défavorable et sur Favorable ;
  - « Suivant » en bas, et l'étiquette « Proches et réponses inventés. ».
- **Lisibilité** :
  - les noms du graphique font 27 px dans la vidéo, « le milieu » 25 px, la phrase 32 px ;
  - les autres textes du téléphone font 42 à 52 px, et les légendes 64 px ;
  - sur un iPhone en plein écran, 27 px donnent environ 10 pt : lisible si l'on s'arrête, juste en 3 à 4 s, illisible dans un aperçu de messagerie.
- **Défilement : aucun.** La zone du téléphone fait 610 pt de haut et le contenu y tient (`scrollHeight` = `clientHeight` = 610). Entre le bas du graphique (y 1343) et « Suivant » (y 1714), il reste 371 px vides.
- **La place pour la barre** : de y 1071 à 1714, sur 722 px de large, soit environ 320 × 361 pt. La barre du rapport d'UX (les mots du haut, la barre, le nom sous le trait) y tient largement. Il faudra sans doute grossir ses petits mots (« contre », « pour ») pour la vidéo seulement, comme `scenario.js` le fait déjà pour d'autres écrans.
- **Pourquoi le graphique se change seul** : la vidéo prend l'écran que construit l'application, `graphiqueDeLAvis` dans `jeu/public/ecrans/revelation.js`, habillé par les classes `.avis*` de `jeu/public/style.css`. Une fois la variante A, B ou C construite dans le jeu, relancer `ecrans-video.ts` suffit. L'outil n'a rien à changer pour le dessin.
- **Repli, non construit** : si la vidéo devait passer avant le jeu, un paramètre `--avis <fichier.html>` dans `ecrans-video.ts` pourrait remplacer le bloc `.avis`. La vidéo ne montrerait alors plus un vrai écran de la 1.0.

## 3. La musique
**Le script actuel ne le permet pas.** Les points de coupe y sont fixes. Un logo reculé de 3,97 s est refusé : « l'accord tomberait à -3.63 s du logo ».

**Ce que j'ai mesuré** (essai sans l'écouter, voir les limites) :
- un temps dure 0,989 s et une mesure 3,947 s ;
- après la reprise forte, deux harmonies alternent à chaque mesure (A, B, A, B…) ;
- d'une mesure de même harmonie à l'autre, la ressemblance va de 0,95 à 0,995 ; d'une harmonie à l'autre, de 0,81 à 0,92 ;
- la mesure du coup final (2:10,26) est une mesure B.

**Voie 1, toucher la musique** : la coupe 2 sort une mesure plus tard, de 1:50,50 au lieu de 1:46,55, et reprend toujours à 2:10,26.
- Ajout : +3,97 s, soit 119 images ; la vidéo passe à 65,77 s.
- La coupe tombe à 54,39 s de la vidéo. Le dernier grand coup passe à 56,36 s. L'accord du logo tombe à 57,36 s, 0,32 s après le logo placé à 57,03 s.
- Même harmonie des deux côtés de la coupe : B puis B, ressemblance 0,993. C'est la règle « même tonique ».
- Niveau : -0,1 dB à la coupe, contre -1,5 dB à la coupe actuelle.
- Les attaques restent sur la grille : 36 ms d'écart au plus, contre 21 ms aujourd'hui.
- Le défaut : l'alternance se casse une fois, l'harmonie B dure deux mesures. Au critère du fichier (« ce que le morceau aurait joué »), la ressemblance tombe à 0,39–0,44, contre 0,96 à 0,99 pour les coupes actuelles.
- J'ai essayé partout ailleurs pour 2,9 à 4,4 s : 0,84 au mieux, et jamais sur la mesure. Trois secondes sont impossibles sans sortir de la mesure.
- La variante qui reprend une mesure plus tôt (A2) fait la même chose en moins bien : -2,3 dB à la coupe.
- La seule coupe propre ajoute deux mesures (B1) : +7,9 s, ressemblance 0,98 / 0,96, vidéo de 69,7 s.
- **Ma recommandation : A1, à faire écouter au porteur avant tout rendu.**

**Voie 2, la musique intacte** : les repères ne bougent pas. Reprise forte à 46,43 s, dernier coup à 52,41 s, logo à 53,40 s, total 61,80 s.
- Il faut avancer la carte de 3,5 à 4 s en resserrant les plans d'avant. Le plan du texte, 15,5 s au téléphone, est la réserve évidente, et c'est aussi là que le porteur demande moins de détails.
- La reprise forte tombe alors à l'arrivée de « Ton cercle… », et la séquence va de 46,43 à 50,0 s.
- Le prix : le retournement de la carte quitte la reprise forte et tombe dans le passage calme.
- Point à vérifier avec le porteur : « quand la musique redémarre » peut viser cette reprise forte, juste après le presque-silence, plutôt que le logo.
- Variante sans rien avancer : tasser la séquence entre 46,43 et 53,07 s. Il faudrait sacrifier « Tes réponses restent entre vous. » : je la déconseille.

**Les essais** (dans `(scratchpad de la session) video-cercle/`) :
- montages : `frontend-essai-A1-une-mesure.wav`, `frontend-essai-A2-une-mesure.wav`, `frontend-essai-B1-deux-mesures.wav` ;
- extraits courts autour de la coupe, à écouter : `frontend-extrait-actuel.m4a`, `frontend-extrait-A1-une-mesure.m4a`, `frontend-extrait-B1-deux-mesures.m4a` ;
- mesures : `frontend-mesures-musique.txt`, `frontend-mesures-par-mesure.txt`, `frontend-balayage-musique.txt`, `frontend-ecoute-mesuree.txt` ;
- copie du script avec le paramètre `--coupe2 X:Y` : `frontend-monter-musique-lumen-essai.py`. Sans ce paramètre, elle donne la même musique, à l'octet.

## 4. Ce qui reste à faire quand le découpage arrivera
- Reporter `--coupe2` dans `monter-musique-lumen.py`, et vérifier que la musique sans paramètre ne change pas.
- Dans `scenario.js`, derrière un paramètre :
  - ajouter `9-vote-avec-avis` aux écrans, avec un toucher sur « Suivant » ;
  - lui donner la lampe et le « Suivant » à 60 % (aujourd'hui réservés aux noms qui contiennent « revelation ») ;
  - décaler de +119 images (voie 1) tous les temps qui suivent : sortie du téléphone, légende « Tes réponses restent entre vous. », table du soir, lampe éteinte, logo, mot grec, sens, « Fait pour l'iPhone. », durée ;
  - grossir le graphique pour la vidéo si besoin ;
  - étendre `--controler` à cet écran : aujourd'hui, il attend le rond de la carte.
- Construire la barre choisie dans le jeu, puis relancer `ecrans-video.ts`.
- Rendre et contrôler la vidéo, puis relectures de Cohérence et du Vérificateur.

**Décisions antérieures touchées** :
- l'écran contient la ligne du vote, qui revient donc dans la vidéo. C'est un écart à D-103 point 2. Juridique doit dire si « Source : Assemblée nationale » doit aussi y figurer ;
- la durée de 61,80 s (D-093) change avec la voie 1 ;
- le calage du retournement de la carte sur la reprise forte (`video-lumen.md`) change avec la voie 2.

**Limites** :
- rien n'a été écouté : les mesures de musique sont approximatives, et les noms d'accords que donnent mes scripts ne sont pas fiables (seules les ressemblances le sont) ;
- les 154 s de rendu viennent du journal du 22 décembre, pas d'une nouvelle mesure.
