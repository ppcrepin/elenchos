<!-- Vérificateur : les mots nouveaux du soir sans texte (extension de D-198 point 5), recopié mot pour mot par l'orchestrateur (2 janvier 2027). -->

**Note de clarté : 9/10.** Chaque phrase se comprend en une lecture ; le seul frottement est « Tu peux jouer quand même. » un jour où il n'y a rien à jouer.

## Le point de la Direction artistique

« Pas de nouveau texte à 18h. » au-dessus de « Recevoir le message de 18h » n'est pas contradictoire : la carte parle du texte, le bouton du message. Je laisse les deux.

- **Le risque réel est ailleurs** : le joueur touche, lit « C'est fait. », et rien n'arrive à 18h. Il peut croire que ça n'a pas marché.
- **Aucun mot ne le corrige sans mentir.** « Pas de message ce soir » ou « Au prochain texte » seraient faux dans une série de soirs vides, ou dès qu'une révélation attend.
- **Retirer le bouton ce soir-là** ferait perdre un accord et toucherait la règle du bloc du message (N10) : hors du brief, je ne le propose pas.
- **À faire** : l'inscrire comme limite retenue et comme test avec de vraies personnes (correction 2).

## Les huit contrôles

1. **Exactitude** : deux points.
   - Le brief dit que « Continuer » mène à Deviner. Le code (`quitter`, `jeu/public/ecrans/revelation.js` l. 291) revient à Aujourd'hui et relit l'état ; Deviner ne vient que si une manche attend. Voir correction 1.
   - Le doute d'UX sur le dimanche des titres seuls est levé. La condition des formes courtes est « rien ne se révèle ce soir-là » (`jeu/src/serveur/attente.ts` l. 73, et `contrat.ts` l. 728-730 : les titres comptent comme une révélation). « C'est fait. » sans « À 18h. » n'y sous-promet donc pas.
2. **Décisions modifiées** : D-198 point 5 est étendue, au même statut (délégation). D-014, maquette 2.7f, est touchée par la fin sans révélation : l'entrée doit le dire. D-198 point 6 vaut pour la chaîne iPhone. D-094 point 2 est tenue : la phrase iPhone ne nomme ni Chrome ni Android.
3. **Décisions écartées réintroduites** : rien à signaler. « Pour l'instant » est le mot retenu par D-198 point 5, contre « en préparation ».
4. **Lignes rouges** : rien à signaler dans ces mots. Je n'ai pas relu le §9 ligne à ligne (voir Limites).
5. **Sur-promesses** : aucune.
   - Les quatre phrases du refus ne promettent rien.
   - « Pas de nouveau texte pour l'instant. » est vraie jusqu'au 18h suivant.
   - « Tu peux jouer quand même. » sous « Rien à répondre pour l'instant. » est vraie du jeu en général, pas de l'instant. C'est une interprétation raisonnable : je la garde, comme UX. Sans elle, la phrase finit sur « il ne marche que dans Chrome » et laisse croire que le jeu ne marche pas ici.
6. **Clarté** : rien à signaler au-delà de ce frottement.
7. **Format et signes** : rien à signaler.
   - Le « tu » est tenu, les apostrophes sont courbes partout.
   - `pasDeNouveauTexte` porte l'espace insécable devant « 18h ».
   - Les espaces devant les deux-points et autour de « › » suivent la convention des chaînes voisines. Je n'ai pas vérifié si `t()` les rend insécables.
8. **Niveau d'exigence et circuit** : un défaut de circuit. UX écrit ne pas avoir relu le journal entier et demande Cohérence ; le brief ne dit pas que Cohérence est passée. Voir correction 3.

## Le repli sur un ancien fichier de mots

Correct. Le test se fait clé par clé (`ditApresLeToucher`, `ecranFin`, `sansTexte` de l'attente), donc un fichier neuf à côté d'un fichier ancien est couvert. Le repli affiche la phrase d'avant, jamais `undefined` ni une ligne vide.

Une limite à écrire : la phrase d'avant est fausse ce soir-là (« Nouveau texte à 18h, dans … », « Et maintenant, la question d'aujourd'hui. » avec « Jouer »). Elle reste jusqu'au rechargement de la page, dans Chrome seulement.

## Corrections proposées

1. **Entrée de journal, la fin de la révélation.** Remplacer « Continuer (mène à Deviner) » par : « "Continuer" revient à Aujourd'hui, l'état relu ; Deviner s'ouvre si une manche attend. » Ajouter : « Touche D-014 (maquette 2.7f), dans ce seul état, comme D-198 point 5. »
2. **Entrée de journal, une limite et deux tests.** Ajouter : « Limite retenue : un soir où rien ne se révèle, le bouton "Recevoir le message de 18h" reste sous "Pas de nouveau texte à 18h." ; qui l'accepte lit "C'est fait." et ne reçoit rien ce soir-là. Aucun mot ajouté ne serait vrai tous les soirs. À tester avec de vraies personnes : le joueur croit-il que l'accord a échoué ? Et "Tu peux jouer quand même." sous "Rien à répondre pour l'instant." ; repli d'UX si le test échoue : la forme courte des Réglages (`WEB.reglages.messageImpossible`). »
3. **Circuit.** Faire relire par Cohérence avant l'inscription, si ce n'est pas fait. Écrire dans l'entrée : « La phrase iPhone attend une nouvelle version relue par Apple (D-198 point 6) ; les trois de Chrome arrivent par le serveur. »
4. **Entrée de journal, le repli.** Ajouter : « Avec un fichier de mots d'avant (Chrome, pendant le chevauchement d'une mise en ligne), l'écran garde la phrase d'avant, fausse ce soir-là, jusqu'au rechargement de la page ; jamais une ligne vide. » Aligner aussi `docs/etape-6/contenu-test.md` l. 258 et compléter les tests navigateur, comme UX le demande. Si les messages courts de D-198 point 8 ne sont pas encore partis, y ajouter une ligne pour ces phrases.

## Ce qui est correct, à ne pas retoucher

- Les quatre chaînes `…SansRendezVous`, mot pour mot celles d'UX, dans `jeu/public/textes/repondre.js` et `jeu/web/textes-web.js`.
- Le choix de couper sans réécrire.
- `rienSansTexte` : « Pas de nouveau texte pour l'instant. » avec « Continuer » (`jeu/public/textes/revelation.js`).
- La condition unique des formes courtes (`seul`, `jeu/public/ecrans/repondre.js` l. 644).
- Le repli clé par clé.
- « C'est fait. » et le bouton gardé.

## Décisions antérieures touchées

D-198 points 5 et 6 ; D-014 (2.7f). Tenues : D-094 point 2, D-117 point 2 a (d'après UX, non revérifiée), D-202 point 6 (sans objet pour ces mots).

## Limites et doutes

- **Lecture partielle des sources**, à cause du délai de 8 minutes : j'ai lu D-198 à D-205, le rapport d'UX et le code. Je n'ai relu en entier ni `docs/decisions.md`, ni `docs/projet.md`, ni `docs/vision.md`. Cohérence doit couvrir le journal entier.
- **Rien vu à l'écran** : je n'ai pas mesuré les longueurs ni les retours à la ligne ; la mesure sans défilement reste à Front-end.
- **Même limite que toujours** : un second regard, pas un regard indépendant.
