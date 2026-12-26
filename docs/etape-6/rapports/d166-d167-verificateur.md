<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# D-166 et D-167 : le rapport du Vérificateur

**VERDICT : OK avec corrections.** Les deux entrées sont fidèles à leurs sources, mais trois règles ne tiennent pas telles qu'elles sont écrites :
- **D-166 point 3, la règle de 18h** : elle ne ferme pas la course dans un cas réaliste.
- **D-166 point 1, troisième tiret** : il bloque un retour au rang d'entrée, et Game design ne l'a pas vu.
- **D-167 point 3** : il laisse un cas sans ligne alors qu'une vraie personne lit la phrase.

Aucune ne demande de refaire le travail : une confirmation de deux lignes de Game design (C1), une de Back-end et de Juridique (C9).

**NOTE DE CLARTÉ : 6/10.** D-167 se lit bien. D-166 est exact mais ne dit ni qui construit ni ce qui est dû avant la fusion ou avant la mise en ligne.

## 1. Exactitude

Conforme aux sources, sauf les points suivants.

- **D-166 point 1, « Écartées », option B.** L'entrée écrit « supprime en pratique la dispense » comme un fait. Game design le donne comme non vérifié : « Je n'ai pas lu le code […] à lui faire confirmer » (avis, Limites). Même réserve pour le quatrième tiret, l'échange entre voisins.
- **D-166 point 1, troisième tiret.** Il est attribué à « revue, F3 ». La revue proposait deux voies (« garder le rang d'entrée dans la ligne, ou l'assumer par écrit ») et renvoyait le choix à Game design. L'avis de Game design ne cite pas la revue dans ses sources et ne parle pas de la marche : le choix est celui de l'orchestrateur.
- **D-166 point 4, « Contenu confirme qu'un lot provisoire ne s'inscrit pas ».** Cela se lit comme un fait acquis. La revue (B4) dit l'inverse : `registreDuLot` inscrit aujourd'hui un lot provisoire qui passe, et c'est « à confirmer avec Contenu ».
- **D-166 point 3, quatrième tiret (revue, I3).** La revue demandait de lire la ligne `jours sautes` du journal de production. L'entrée la remplace par « l'historique du lot en ligne », à juste titre (D-052 point 3 : aucun journal aux agents). Mais cet historique dit ce qui a été mis en ligne, pas ce qui a été servi. Le constructeur l'écrit lui-même : « La base est la seule à savoir ce qui a vraiment été servi. » C'est une présomption, à dire comme telle.
- **D-167 point 2.** L'entrée perd les réserves de Juridique : articles cités de mémoire, pas un avis d'avocat, numérotation de l'article 6 de la LCEN à vérifier. D-158 les portait en tête.
- **Vérifié et juste** :
  - D-164 a bien un point 8.
  - « Deux pour six, quatre pour dix » vient de D-164 point 5.
  - « Aucun bloquant, prêt après corrections » est le verdict de la revue.
  - Le résumé de l'option C est mot pour mot celui de Game design.
  - L'écart bouge d'un texte au plus : je l'ai recompté, y compris pour un décalage en chaîne (un texte entre, un sort : plus un au pire).

## 2. Décisions modifiées

- **D-166** dit ce qu'il modifie. Il manque « précise D-159 point 3 » dans le titre du point 1 : le quatrième tiret le fait, et Game design le liste.
- **D-166 point 1, troisième tiret** change le format du registre. Le constructeur le décrit avec « aucune autre clé » ; garder le rang d'entrée en ajoute une. `FORMAT.md` partie 7 et les outils de Contenu sont donc touchés. L'entrée ne le dit pas.
- **D-167 point 2** écrit que la lecture de D-161 point 1 « devient ». D-161 est une décision du porteur ; Juridique écrit « tient. Je le lis comme ». Mettre « se lit ».
- **D-167 point 4, « Rien à redire au porteur ».** C'est vrai pour le message déjà envoyé. Mais D-102 point 1 veut que toute décision par délégation lui soit dite après coup, en une ligne. Cette ligne manque.

## 3. Décisions écartées réintroduites

Rien à signaler, sous réserve de mes limites.

## 4. Lignes rouges

Rien à signaler sur ce que j'ai lu. D-167 réduit une conservation. D-166 ne touche ni au jeu ni au portrait.

## 5. Sur-promesses

- **D-166 point 3, « Ainsi l'inscription et l'import voient les mêmes jours ouverts ».** Deux problèmes :
  - Aucun test avec base n'a tourné (revue et constructeur, Limites) : c'est un raisonnement.
  - La règle ne ferme pas la course (voir « Les trois questions posées »).
- **D-166 point 3, « il ne bloque pas le démarrage ».** C'est lu dans `principal.ts`, pas exécuté. Interprétation raisonnable : je la laisse, le test avec base la couvrira.
- **D-167 point 1, « chaque relecteur y est seul ».** Vrai à la naissance du cercle. Mais `jeu/CONTRAT.md` 2.16 dit qu'un relecteur peut le quitter et garder son compte (voir plus bas).

## 6. Clarté pour un agent neuf

- **D-166 n'a pas de point « qui construit, et quand ».** D-165 en a un (point 8). La revue sépare six corrections avant fusion (F1, I1, I2, B1, B2, B3), deux avant la mise en ligne (I3, I5) et des mineures. L'entrée les mélange.
- **Personne n'est nommé pour** :
  - la procédure (règle d'exploitation, socle en deux temps, retrait urgent) ;
  - lancer l'outil pour départager C et le second choix de Game design ;
  - la seconde revue après corrections.
- **Deux points de confidentialité de la revue (partie 6) ont disparu** :
  - la vraie phrase tapée en ligne de commande reste dans l'historique du shell ;
  - Contenu vérifie que la phrase inventée n'est pas un calque de la vraie.
- **D-166 point 1, deuxième tiret** : la phrase « Un décalage ne fait bouger une fenêtre que d'un texte au plus… » est une justification logée dans la règle du refus. Elle est juste ; elle gagnerait à passer en fin de point.

## 7. Format

Rien à signaler : ce sont des entrées de journal, sans question au porteur. La ligne « dite après coup » n'est écrite ni dans D-166 ni dans D-167, alors que D-164 point 6 l'écrivait.

## 8. Niveau d'exigence et circuit

- **Défaut de circuit, léger** : le troisième tiret de D-166 point 1 touche la lecture de D-097 point 3 sans que Game design l'ait vu. Deux lignes de sa part suffisent.
- **D-167** : Juridique n'a pas lu le SQL, et Back-end n'a encore rien confirmé. L'entrée décide une construction dont la faisabilité n'est pas établie. Elle le dit à moitié (« Back-end confirme ») ; la correction C9 le dit en entier.

## Les trois questions posées

### D-166 point 1, troisième tiret : cohérent, mais un cas légitime est bloqué

- **Cohérence avec Game design et F3.** Le tiret est compatible avec l'option C et avec D-097 point 3 (« cette lecture vaut pour un décalage d'un rang »). C'est la première des deux voies de F3. Sous C, la marche était déjà bornée par le seuil à chaque pas ; le tiret ajoute une protection pour les tensions. Le choix se défend.
- **Cas bloqué : le retour au rang d'entrée.** Un texte entré au rang 40 avance au 39, puis doit revenir au 40. Compté depuis le rang d'entrée, ce déplacement vaut zéro rang, et l'entrée dit « un décalage déclaré de zéro rang est refusé ». Dans F3, « zéro » voulait dire « le texte n'a pas bougé depuis sa ligne ». Les deux sens se confondent dès que la ligne garde deux rangs.
- **Cas alourdi : deux décalages de suite dans le même sens.** Exemple : la case à pourvoir recule deux fois, comme le 23 décembre, puis une seconde fois.
  - Avant : deux passes libres.
  - Maintenant : refus, retour à Game design, et l'outil n'a pas d'autre chemin que « retrait suivi d'une entrée, rejugée » (D-164 point 2 ; le constructeur : « tout autre déplacement déclaré est refusé »).
  - Le texte peut alors échouer sur des fenêtres qui ont vieilli autour de lui. C'est le défaut que Game design reprochait à l'option B.
  - Ce n'est pas une catégorie nouvelle : un déplacement de deux rangs suivait déjà ce chemin. Mais il devient plus fréquent, alors que « ce qui manque, ce sont les textes » (Game design). À assumer par écrit.
- **Non défini** : le rang d'entrée d'un texte du socle (dont les deux textes avancés le 23 décembre), et celui d'un texte rejugé.

### D-166 point 3, la règle de 18h : elle ne ferme pas la course

Je le déduis du rapport du constructeur, sans avoir lu le code.

- **Le mécanisme.** Le contrôle sans base « tient pour servi » un texte dont le jour est ouvert, sauf s'il est marqué sauté. La note « jour ouvert sans ligne » ne sort que s'il n'a pas de ligne à son rang. Un texte inscrit avant l'ouverture de son jour a sa ligne : une réinscription après 18h ne voit rien.
- **Un cas où la règle est respectée à la lettre et l'import refuse quand même.**
  - Les jours 31 à 33 sont inscrits le 20 janvier, sur `main`, pas mis en ligne.
  - Le jour 31 s'ouvre le 21 à 18h, vide en production.
  - Un second lot est inscrit le 21 à 18h30 : l'outil tient le texte du jour 31 pour servi.
  - Mise en ligne le 22 : l'import refuse (« texte sauté non déclaré »), et tout le lot attend.
- **Pourquoi.** Ce qui compte n'est pas l'heure d'inscription du registre. Aucun texte inscrit et jamais servi ne doit avoir son jour ouvert au moment de l'import, sauf s'il est déclaré sauté. C'est la correction (b) de la revue, que l'entrée a reformulée en la changeant.
- **La règle est aussi trop large.** Elle enferme toute version à registre, socle compris, dans un seul cycle de 18h à 18h, alors que les textes nouveaux sont presque toujours à des semaines. Pour le socle, un 18h entre l'inscription et l'import ne change rien : le texte du soir est déjà en ligne, donc servi.
- **Petite course restante.** L'heure qui compte est celle de l'import (le redémarrage), pas celle du lancement. « Jamais de 17h30 à 18h30 » laisse 30 minutes de fabrication ; il faut le dire.
- **À relire quand D-075 cessera.** Avec le feu vert donné la veille (D-054), la règle actuelle laisserait une seule soirée pour inscrire, relire et obtenir l'accord.

### D-167 : oui, il reste un cas sans ligne

- **Le cas.** `jeu/CONTRAT.md` 2.16 (ligne 587) : le relecteur qui quitte son cercle de démonstration garde son compte « avec ses réponses », et peut ensuite créer son propre cercle ou en rejoindre un autre.
  - Il écrit une phrase à 14h, dans son cercle de démonstration seul : pas de ligne, puisque la règle regarde la marque du cercle à l'écriture.
  - Il quitte ce cercle et rejoint un vrai cercle à 16h.
  - Un membre arrivé avant la fermeture du texte y est proposé (D-052 point 1, a contrario).
  - Si la phrase suit la réponse, une vraie personne la lit, sans ligne. Ce dernier point est une hypothèse, à confirmer par Back-end.
- **Ce que la clause actuelle couvre.** « Dès qu'un de ces cercles est un vrai cercle » couvre l'appartenance simultanée, pas l'appartenance qui vient après l'écriture.
- **Le second trou.** « La ligne redevient due si une autre vraie personne peut un jour entrer dans un cercle de démonstration » est une condition sans mécanisme ni gardien. Elle ne dit rien des phrases déjà écrites sans ligne. Elle doit s'appuyer sur la garde de 2.16 : aucune invitation ne part de ce cercle, aucun compte existant n'y entre.

## CORRECTIONS PROPOSÉES

**C1. D-166 point 1, troisième tiret. Remplacer par :**

> - Le décalage se compte depuis le rang d'entrée du texte, que sa ligne du registre garde à côté de son rang du moment : un texte ne « marche » pas d'un rang par inscription sans être jugé (revue, F3, première des deux voies qu'elle proposait ; Game design n'a pas vu ce point et le confirme en deux lignes). Le rang d'entrée est le rang du texte au socle, ou celui de son dernier jugement à l'entrée : une entrée rejugée repart de son nouveau rang. Un texte déjà décalé peut revenir à son rang d'entrée : c'est un décalage, soumis à la même condition. Est refusée la déclaration d'un texte qui n'a pas bougé depuis sa dernière ligne. À deux rangs ou plus de son rang d'entrée, la déclaration est refusée et le déplacement repasse par Game design (D-097 point 3) ; s'il l'accepte, le texte suit D-164 point 2, un retrait suivi d'une entrée, rejugée à son nouveau rang. Conséquence assumée : deux décalages de suite dans le même sens ne passent plus sans Game design. Le format de `entrees.json` gagne une clé : `FORMAT.md`, partie 7, et les outils de Contenu suivent.

**C2. D-166 point 1, quatrième tiret. Ajouter à la fin :**

> Le constructeur vérifie que l'outil traite ce cas par la règle de l'échange, et non comme deux décalages d'un rang.

**Dans « Écartées », remplacer « (B : supprime en pratique la dispense et rejuge… » par :**

> (B : d'après Game design, sur la description du constructeur, qui le confirme, elle supprime en pratique la dispense et rejuge…

**Dans le titre du point 1, ajouter** « précise D-159 point 3 » après « D-155 point 1 pour les formes ».

**C3. D-166 point 3, deuxième tiret. Remplacer par :**

> - **Règle d'exploitation** (revue, I1, correction b). Au moment de l'import, aucun texte inscrit et jamais servi ne doit avoir son jour déjà ouvert, sauf s'il est déclaré sauté. Avant chaque mise en ligne, on regarde donc le premier jour nouveau de la version, c'est-à-dire le premier que la version en ligne ne porte pas. S'il s'ouvre plus tard que le soir même : rien à faire. S'il s'ouvre le soir même : l'import doit être fini avant 18h, ou la version part après 18h30 avec ce texte déclaré sauté (`--sautes`) et le registre réinscrit. S'il est déjà ouvert : déclaré sauté, registre réinscrit. L'heure qui compte est celle de l'import (le redémarrage du serveur), pas celle de l'inscription. Réinscrire le registre après 18h ne suffit pas : sans base, l'outil tient pour servi un texte qui a sa ligne et dont le jour est ouvert ; seul l'import voit qu'il ne l'a pas été. La règle s'ajoute à « jamais de 17h30 à 18h30 » (D-102 point 2). Elle vient de la lecture du code : le test avec base la vérifie. À relire quand D-075 cessera (feu vert la veille, D-054).

**C4. D-166 point 3, quatrième tiret. Après « qui n'affiche que des nombres », insérer :**

> Cet historique dit ce qui a été mis en ligne, pas ce qui a été servi : c'est une présomption. Si elle est fausse, le premier import avec registre refuse (« texte sauté non déclaré »), le jeu garde le lot précédent, et le socle se refait en deux temps.

**C5. D-166 point 4, dernière phrase. Remplacer par :**

> Contenu dit comment une fiche en attente figure au lot ; si un lot provisoire peut passer le contrôle, l'outil refuse de l'inscrire (revue, B4 : aujourd'hui, il l'inscrit).

**C6. D-166. Ajouter un point 6 :**

> 6. **Qui construit, et quand.**
>    - **Avant la fusion de la branche `textes-formes-a-l-entree`** (le constructeur, Back-end) : la condition du point 1 et le rang d'entrée ; le point 2 ; au point 3, le motif au journal, la base neuve, la phrase vide et le NFC, l'échec sur « jour ouvert sans ligne » ; le point 4. Puis une seconde revue de code.
>    - **Avant la mise en ligne** : le test avec base de l'import ; la vérification des jours sautés avant le socle.
>    - **Contenu** : la procédure (règle d'exploitation, socle en deux temps, retrait urgent avec son registre ; la vraie phrase tapée en ligne de commande reste dans l'historique du shell de celui qui la tape) ; les cas communs dans ses outils Python ; la réponse sur le lot provisoire ; la vérification que la phrase inventée des tests n'est pas un calque de la vraie ; un passage de l'outil pour dire si l'option C et le second choix refusent les mêmes décalages.
>    - **Game design** : confirme le troisième tiret du point 1 ; reçoit tout décalage refusé.
>    - Les défauts mineurs de la revue non cités ici (le commentaire de tête, les tests manquants, la taille du fichier) se corrigent sans décision.

**C7. D-166 point 5, à la fin. Écrire la ligne au porteur**, par exemple :

> « Un texte avancé ou reculé d'un jour passe désormais un contrôle de plus, pour qu'aucune tournure ne finisse par laisser deviner le vote. Vous pouvez revenir dessus. »

**C8. D-167 point 2.**
- Remplacer « (Juridique) » par :

> (Juridique, qui cite les articles de mémoire et n'est pas avocat ; la numérotation de l'article 6 de la LCEN est à vérifier)

- Remplacer « devient » par « se lit ».

**C9. D-167 point 3. Remplacer par :**

> 3. **Construction** (Back-end, sur le brouillon de la migration du lot 3 ; Juridique n'a pas lu le SQL). La règle à tenir : une ligne existe pour toute phrase qu'une autre vraie personne peut lire. L'exception ne dépend jamais de la marque du compte. À l'écriture : pas de ligne si tous les cercles de l'auteur sont alors des cercles de démonstration ; une ligne dès que l'un d'eux est un vrai cercle. Ensuite : un relecteur peut quitter son cercle de démonstration en gardant son compte et ses réponses, puis créer ou rejoindre un vrai cercle (`jeu/CONTRAT.md`, 2.16). Si une phrase écrite sans ligne peut encore y être montrée (texte pas encore fermé), soit la ligne s'écrit à ce moment, soit la phrase n'y est jamais montrée : Back-end dit ce que fait le code et laquelle des deux voies il construit ; Juridique confirme. L'exception repose sur la garde de 2.16 (aucune invitation ne part d'un cercle de démonstration, aucun compte existant n'y entre) : si cette garde est levée (l'arbitrage B, non ratifié), D-167 se relit avant, phrases déjà écrites comprises. Trois tests : un même compte de relecteur n'a pas de ligne dans son cercle de démonstration et en a une dans un vrai cercle ; un relecteur qui écrit dans son cercle de démonstration, le quitte et rejoint un vrai cercle avant la fermeture du texte a une ligne, ou sa phrase n'y est pas montrée ; les joueurs inventés n'ont jamais de ligne. À régler avant que la migration quitte le brouillon (D-153 point 1), puis à faire relire par la revue de code.

**C10. D-167 point 4. Après « (Juridique) », ajouter :**

> ; Cohérence le confirme. Dit au porteur après coup, en une ligne (D-102 point 1), avec le prochain message sur la raison écrite : « Une phrase écrite par un relecteur d'Apple dans son cercle d'essai, que personne d'autre ne lit, ne laisse pas de trace. »

## CE QUI EST CORRECT

- D-166 point 1, premier et deuxième tirets : l'option C, mot pour mot celle de Game design ; le renvoi à Game design en cas de refus.
- D-166 point 1 : le second choix de Game design et sa condition.
- D-166 point 2 en entier (F1, F2).
- D-166 point 3 : le refus d'import qui écrit son motif, la base neuve (première voie de I2), le retrait urgent avec son registre, B1, B2, I4, I5.
- D-166 point 4 : les trois cas de B3 et l'instantané.
- D-166 point 5 : la liste « Tiennent », le socle qui garde le décalage du 23 décembre, le portrait non touché.
- D-167 points 1 et 4 : l'exception vise le cercle, pas la personne ; le défaut de la première revue reste corrigé ; le renversement limité au point 1.1.
- D-167 point 2 : le raisonnement (pas d'obligation, donc pas de base pour survivre à « Tout effacer »).

## Décisions antérieures touchées par ce rapport

Aucune de mon fait. C1 demande à Game design de confirmer une lecture de D-097 point 3 et de D-164 point 2. C9 s'appuie sur `jeu/CONTRAT.md` 2.16.

## Limites

- **Lecture partielle des sources de vérité.** Pour tenir le délai, je n'ai lu de `docs/decisions.md` que D-052, D-097, D-102, D-155 (début), D-158 à D-161, D-164 à D-167. Je n'ai lu ni `docs/projet.md` ni `docs/vision.md`. Les contrôles 3 et 4 (décisions écartées, lignes rouges) ne sont donc faits que sur cette base.
- **Aucun code lu.** L'analyse de la règle de 18h repose sur deux phrases du rapport du constructeur (« tenu pour servi », la note « sans ligne à son rang »). Le constructeur doit la confirmer. Si l'outil sait reconnaître un texte inscrit mais jamais servi, la règle actuelle tient mieux que je ne le dis, et C3 reste seulement plus précise.
- **Le cas de D-167 repose sur une hypothèse** : la phrase suit la réponse dans un cercle rejoint avant la fermeture du texte. Back-end le dit en lisant le SQL.
- **Non examiné** : un compte de relecture utilisé par plusieurs personnes chez Apple. Chacune lirait les phrases de l'autre dans le même cercle. À poser à Juridique s'il juge le cas réel.
- **Rien à tester avec de vraies personnes** sur ces deux entrées. Le seuil de deux textes reste un jugement sans mesure (Game design le dit).
- **Second regard, pas regard indépendant** : je partage une partie des angles morts des auteurs.

Fichiers lus :
- `.claude/agents/verificateur.md`
- `docs/decisions.md` (extraits cités)
- `docs/etape-6/rapports/textes-formes-a-l-entree-revue-code.md`
- `docs/etape-6/rapports/textes-decalage-un-rang-game-design.md`
- `docs/etape-6/rapports/textes-formes-a-l-entree-construit.md`
- `docs/etape-6/rapports/raison-ecrite-trace-demonstration-juridique.md`
- `docs/etape-6/rapports/raison-ecrite-lot3-revue-2.md`
- `jeu/CONTRAT.md` (lignes 556 à 591, et une recherche sur « deux cercles »)
