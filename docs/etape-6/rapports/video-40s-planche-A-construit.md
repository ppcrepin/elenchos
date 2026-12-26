<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# Direction A, Le Banquet : les quatre images clés, le rapport du constructeur

Les quatre images et la planche sont rendues en 1080 × 1920. Je les ai toutes regardées : rien ne déborde, et tous les textes se lisent. **Je n'ai pas pu utiliser de photo : la coupe est dessinée en SVG.** La raison est donnée plus bas.

## Les fichiers
- `(scratchpad) planche-A/planche-A-1.png` : A1, le texte du jour.
- `(scratchpad) planche-A/planche-A-2.png` : A2, Deviner.
- `(scratchpad) planche-A/planche-A-3.png` : A3, 18h.
- `(scratchpad) planche-A/planche-A-4.png` : A4, la fin.
- `(scratchpad) planche-A/planche-A.png` : la planche, une grille 2 × 2 de 1080 × 1920.
- Le script qui produit tout, avec Playwright : `(scratchpad) planche-A/planche-A-construire.js`. Les pages HTML sont `planche-A-1.html` à `planche-A-4.html` et `planche-A-planche.html`, dans le même dossier.
- Les mesures de chaque texte et l'état des polices : `(scratchpad) planche-A/planche-A-controle.txt`.

**Zones sûres, mesurées sur le rendu :**
- Tous les textes sont entre y 124 et y 1694, et entre x 100 et x 965.
- Le logo va de x 150 à 930, le téléphone de x 220 à 860.
- Aucun texte de l'image ne fait moins de 30 px. Seuls les textes de l'écran réel, dans le téléphone, sont plus petits.
- Les polices utilisées sont bien chargées, y compris le fichier grec pour ἔλεγχος.

## Images tirées de l'extérieur : aucune
- **Recherche faite :** sur Wikimedia Commons, par la recherche de médias et les catégories (Stemless cups, Kylixes by type, la céramique attique à vernis noir du Met).
- **Ce qui a bloqué :**
  - L'interface de programmation de Commons, puis une partie des vignettes, ont répondu « trop de requêtes » (erreur 429), même après des pauses.
  - Parmi ce que j'ai pu voir, aucune coupe à vernis noir n'était vue de dessus et sans personnage.
- **Les candidates vues et écartées :**
  - `File:Kylix, stemless MET DP1657.jpg`, rangée dans la catégorie CC-Zero, mais vue de profil.
  - Les vues de dessus de la Walters (4894), qui portent des personnages, donc exclues.
- **Rien n'a été téléchargé en pleine taille.** Il n'y a donc ni licence ni adresse à recopier.
- **Le dessin :** un bol de 880 px en vernis, avec le halo #221A14 → #17120E et deux anses en boucle. Le médaillon est entouré d'une bande réservée en double filet, couleur argile, et porte huit palmettes estampées. Deux couleurs seulement, vernis et argile.
- **Les vignettes d'essai**, non fiables et inutilisées, sont dans `(scratchpad) planche-A/planche-A-vignettes/`. Elles peuvent être supprimées.

## Ce qui s'écarte de la description de la Direction artistique, et pourquoi
1. **La coupe est dessinée, pas photographiée.** C'est la raison ci-dessus.
2. **Les anses sont sur un axe tourné de 32°.** À l'horizontale, elles tombaient sous M et I et sortaient du cadre ; la Direction artistique demande que les deux anses restent lisibles. La rotation prévue dans le mouvement (6° en 4 s) rend cette inclinaison naturelle.
3. **Les ronds sont décalés de quelques pixels.**
   - H passe de (540 ; 580) à (540 ; 646). À 580, il flottait au-dessus du bord, alors que le texte dit « sur le bord de la coupe ».
   - M passe de x 120 à x 126, I de x 960 à x 954. Les trois sont maintenant à la même distance du centre, et la lettre M respecte la marge de 96 px (sa boîte commençait à x 94).
4. **La carte de A2 reprend la carte du jeu.** Son double filet caramel est en haut seulement, comme dans l'application (12 px, coins de 28 px). La raison garde ses guillemets, comme dans l'application : « Mieux vaut deux ans de plus qu'un arrêt sec, sans transition. ».
5. **Le téléphone de A1.**
   - Les écrans fournis font 1179 × 2478, et non 1080 × 1920.
   - J'ai repris le téléphone de la vidéo validée, ramené à 640 px de large : barre d'état avec « 12:30 », pastille et barre d'accueil.
   - L'écran réel est posé sans retouche. On en voit le haut, jusque sous les cinq avis (2 020 px sur 2 478). « Suivant » et la barre d'onglets restent hors champ ; le récit permet de ne pas montrer « Suivant ».
   - Le titre se lit ; les trois lignes sont là, comme décor.
6. **A3, la coupe « assombrie à 35 % ».** Je l'ai lu comme une opacité de 35 %. Sur le vernis, les anses disparaissent, et les palmettes apparaissent faiblement autour du rond d'Inès. H n'a plus d'anneau de choix, puisque la Direction artistique n'en prévoit pas dans A3.
7. **A4 garde « Fait pour l'iPhone. »,** comme le dit la Direction artistique. La question du récit sur cette ligne n'est pas tranchée.
8. **Le bandeau de la planche.** À moitié de leur taille, les quatre images remplissent exactement 1080 × 1920 : il n'y avait pas de place libre. Le bandeau « A · Le Banquet » (48 px) recouvre donc le haut de A1 et de A2, une zone vide dans les deux images (y 0 à 96 en pleine taille).

## Deux écarts entre la Direction artistique et le récit, à trancher par la Direction artistique et Game design
- **A2 ne montre qu'une carte.** Le récit demande trois réponses lisibles au temps 4, dont « Défavorable », qui est un garde-fou de Juridique. Il demande aussi que les prénoms se lisent ; l'image ne montre que les initiales. Le plan devra les montrer ailleurs dans ce temps, ou l'image devra les ajouter.
- **A3 ne montre pas l'écran réel de la révélation.** Le récit l'exige au temps 5 (`8-revelation-ouverte.png`). La vidéo devra l'insérer dans ce même temps.
- Je n'ai pas utilisé `5-deviner.png` ni `8-revelation-ouverte.png`, parce que la Direction artistique ne les met dans aucune des quatre images.

## Limites
- **Il n'y a pas de vraie coupe photographiée.** C'était l'une des différences que la Direction artistique revendiquait par rapport à la tentative du 22 décembre. Le dessin fait plus « illustration » ; c'est à juger par la Direction artistique. Une photo libre de droits reste à trouver quand Commons ne bloquera plus.
- **Non vérifié :**
  - Les contrastes n'ont pas été mesurés sur le rendu.
  - Les images n'ont pas été vues sur un téléphone, ni après passage par la messagerie, où les palmettes fines peuvent s'empâter.
- **Les textes de l'écran réel sont plus petits que dans la vidéo validée.** L'écran fait 618 px de large au lieu de 786, soit environ 0,79 fois la taille.
- Je n'ai rien écrit dans le dépôt. Aucun processus détaché. Rien ouvert sous `a-ne-pas-ouvrir`, `jeu/textes/` ni `docs/essai/`.
