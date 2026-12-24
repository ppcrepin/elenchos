<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La vidéo avec la barre : l'étiquette, l'avis de Juridique

*Avis du 24 décembre 2026. C'est l'avis d'un juriste, pas celui d'un avocat. Je n'ai modifié aucun fichier.*

## 1. L'étiquette pendant la barre

**Oui, elle doit rester. Et le texte suffit.**

**Ce que c'est.** Aucune loi ne l'impose : les proches sont inventés, et aucune donnée d'une personne réelle n'est montrée. C'est une précaution de loyauté (D-103 point 3) : rien d'inventé ne doit pouvoir passer pour vrai.

**Pourquoi la barre en a autant besoin que les plans du téléphone :**
- **Elle mêle la réponse de « Toi » aux autres.** La barre est faite des quatre réponses inventées, dont celle de « Toi » (Favorable). Sans l'étiquette, la famille peut lire « l'avis de notre cercle », ou « l'avis du cercle du porteur ». C'est le risque que D-103 point 3 traite déjà pour « Toi ».
- **C'est le plan le plus facile à extraire.** Une capture de la barre, transférée seule, ressemble à un résultat. Avec l'étiquette sur chaque image du plan, toute capture emporte le mot « inventés ».

**Le texte suffit, même sans noms :**
- La barre n'est faite que de réponses, et l'étiquette dit que ces réponses sont inventées.
- « Proches » couvre le mot « cercle » du titre.
- Sur ce plan, le texte est même plus clair qu'ailleurs. Aucune raison n'est à l'écran : « réponses » ne peut pas être pris pour les raisons tirées des débats. C'était l'ambiguïté relevée le 23 décembre.
- Changer les mots en cours de vidéo serait pire : deux étiquettes différentes sèmeraient le doute.

**La règle à garder si le plan bouge :** l'étiquette ne sort jamais avant la barre. Aujourd'hui, les deux sortent ensemble (57,75 → 58,00 s), et c'est bien. Si UX choisit son repli et fait paraître le nom plus tôt (53,40 s), rien ne change pour l'étiquette.

**Pour une future version publique seulement :** la variante facultative « Proches inventés, avis inventés. » irait encore mieux ici, puisqu'elle reprend le mot du titre, « l'avis du cercle ». Pas pour la famille.

**Décisions touchées :** aucune n'est modifiée. D-103 point 3 est confirmé et s'étend au plan de la barre ; c'est la confirmation que demande D-130 point 6.

## 2. Sa place et sa taille sur `image-55.0.png`

**Elle est lisible. Rien à changer.**

- **Taille.** 40 px en gras, sur deux lignes (`jeu/outils/video/scenario.js`, l. 424). Sur un iPhone qui montre la vidéo en plein écran, cela fait environ 15 points. C'est plus grand que « le milieu du cercle » (36 px), et à peine plus petit que le nom sous le trait (44 px en gras).
- **Contraste.** Texte #B8ACA2 sur fond #29211B : environ 7 pour 1, d'après mon calcul sur ces deux couleurs. Le minimum courant pour un petit texte est 4,5 pour 1 (WCAG 2.2, critère 1.4.3).
- **Place.** En haut à droite, juste sous le titre, là où elle est depuis 9,87 s. L'œil lit le titre, puis l'étiquette, puis la barre : c'est le bon ordre. Mieux vaut la laisser au même endroit que la rapprocher de la barre. Le spectateur la connaît déjà à cette place, et près de la barre elle gênerait « le milieu du cercle » et le nom.
- **Durée.** Environ 48 s à l'écran, pour 29 signes qui demandent un peu plus de 2 s de lecture.
- **Point faible, acceptable en famille.** Elle est à l'écart de la barre. Quelqu'un qui ne regarde que la barre pendant 8 s peut ne pas la relire. Mais il l'a eue sous les yeux pendant les 40 s précédentes.

## 3. La durée dans la fiche : obligation ou précaution ?

**Précaution. Mais si la fiche donne un chiffre, il doit être juste.**

- **Pas d'obligation.** Aucun texte n'impose de noter la durée d'une mention dans une vidéo envoyée à des proches. Les règles de lisibilité des mentions (taille, durée) visent la publicité. De mémoire, c'est l'autorégulation de l'ARPP (recommandation « Mentions et renvois ») ; je ne l'ai pas vérifié ici. Une vidéo de famille n'est pas une publicité.
- **Pourquoi l'écrire quand même.** La fiche est la preuve que la précaution est tenue, et le Vérificateur compare la vidéo à la fiche. Aujourd'hui, la fiche dit « 50,0 s » et « environ 40 s » (`docs/etape-6/video-loyers-fiche.md`, parties 1 et 7), ce qui est faux pour la nouvelle version. Une fiche fausse peut faire « corriger » la vidéo dans le mauvais sens. Elle servira aussi de base à toute version publique.
- **Mieux qu'un chiffre seul : la règle, puis les temps.** Formulation proposée pour la partie 1 :
  > « Proches et réponses inventés. », dans l'étiquette, de la première réponse de « Toi » (toucher sur « Favorable », 9,67 s) jusqu'à la fin de la barre de l'avis du cercle, avec laquelle elle sort (57,75 → 58,00 s), soit environ 48 s. Règle : elle reste tant qu'une réponse inventée est à l'écran, et ne sort jamais avant la barre.
- **Partie 7 de la fiche :** « environ 40 s » devient « environ 48 s ». Le rapport compte 2,43 s de lecture et la fiche 2,2 s : ce sont deux règles d'UX différentes, sans effet ici.
- **À aligner aussi :** le commentaire de `jeu/outils/video/ecrans-video.ts`, l. 113, qui dit encore « jusqu'à la fin des plans du cercle ».

## 4. Autre chose dans ces 8 secondes ?

**Non. Et la barre n'est pas un sondage, ni en droit ni à l'écran.**

**En droit.**
- La loi sur les sondages (loi n° 77-808 du 19 juillet 1977, art. 1er) contient une définition ajoutée par la loi n° 2016-508 du 25 avril 2016. Un sondage y est « une enquête statistique visant à donner une indication quantitative […] des opinions […] d'une population par l'interrogation d'un échantillon ». La loi vise ceux qui sont rendus publics et liés au débat électoral.
- Ici, il y a quatre réponses inventées : ni enquête, ni échantillon, ni population. La loi ne s'applique pas, même en pleine campagne. Et la vidéo n'est pas rendue publique (D-076 point 2).

**À l'écran, quatre choses empêchent d'y voir un sondage. Elles sont à garder :**
- le titre dit « du cercle » ;
- la barre a quatre morceaux, pour les quatre personnes vues juste avant ;
- il n'y a aucun chiffre, aucun pourcentage, aucun total ;
- l'étiquette est là.

**Garde-fou :** ne jamais ajouter à ce plan un pourcentage, un nombre de réponses, ni « les Français » ou « les joueurs ». Ce serait aussi contraire à la ligne rouge « aucun chiffre public sur ce que pensent les joueurs » (§9).

**Les autres confusions possibles, vérifiées :**
- **Avec le vote de l'Assemblée : risque faible.** Le titre dit « l'avis du cercle », et les mots sont ceux du jeu (Défavorable, Favorable), pas « pour » et « contre ». Aucune mention à ajouter.
- **Avec un camp politique : rien.** Une seule couleur en cinq nuances (D-128) ne fait penser ni à la gauche ni à la droite.
- **Juste après le plan, à 58,20 s :** la table du soir montre Hugo, Marie, Inès et Toi, cartes retournées, sans l'étiquette. C'était déjà le cas dans la vidéo livrée. Aucune réponse n'y est visible : pas besoin de mention, et la règle proposée à la question 3 reste vraie.

**Période électorale :** rien ne change. La vidéo reste réservée à la famille. Pas de version publique des loyers jusqu'au second tour inclus (D-076 point 2, dans la formulation du 23 décembre). La barre rend une version publique avant cette date encore plus délicate : elle montre une répartition d'avis sur un sujet de campagne.

## Limites

- **Pas un avocat.** Je ne remplace pas un avocat. Rien ici n'en exige un pour une vidéo de famille.
- **Six images fixes seulement.** Je n'ai pas vu la vidéo, ni sur un vrai téléphone, ni après passage par une messagerie, qui compresse l'image.
- **Contraste calculé, pas mesuré.** Il vient des codes couleur, pas du MP4. Le grain et l'encodage le baissent un peu, comme pour la barre.
- **Définition du sondage lue par résumés de recherche.** Je n'ai pas lu le texte sur Légifrance. Les sites commission-des-sondages.fr et vie-publique.fr sont à autoriser dans les réglages réseau de la session pour la lire à la source.
- **Hors de la vidéo, dans le jeu.** Dans un cercle de quatre, chaque morceau de la barre est une personne, et sa nuance dit sa position. Ce n'est pas nouveau : D-025 montre déjà la part de chaque position. Mais cela se lit maintenant d'un coup d'œil. C'est à mettre dans l'analyse d'impact, et à faire lever par l'avocat avant le lancement, comme le prévoit D-025.
- **À tester avec de vraies personnes.** Montrer le plan de la barre à trois à cinq personnes qui ne connaissent pas le projet. Leur demander « D'où viennent ces réponses ? », puis « Est-ce un sondage ? ». Si quelqu'un répond « sa vraie famille » ou « un sondage », passer à « Proches inventés, avis inventés. ».
- **Ce que j'ai lu, et pas lu.** Lu : ma définition ; `CLAUDE.md` ; dans `docs/decisions.md`, D-025, D-076 à D-108 et D-128 à D-131 ; §9 de `docs/projet.md` ; `docs/etape-6/rapports/video-barre-construit.md` ; `docs/etape-6/video-loyers-fiche.md` ; `docs/etape-6/rapports/video-loyers-juridique.md` ; `docs/etape-6/rapports/video-loyers-juridique-mentions.md` ; `jeu/outils/video/scenario.js` (l'étiquette) ; les six images de `(scratchpad de la session) video-cercle/revue-barre/`. Pas lus en entier : `docs/decisions.md`, `docs/projet.md`, `docs/vision.md`.

Sources (recherches du 24 décembre 2026, lues par résumés) :
- [Loi de 1977, version consolidée (Commission des sondages)](https://www.commission-des-sondages.fr/pdf/Loi77.pdf) (inaccessible dans cette session)
- [Vie publique, sondages d'opinion](https://www.vie-publique.fr/eclairage/23927-sondages-dopinion-une-legislation-recemment-renovee) (inaccessible dans cette session)
- [Vie publique, foire aux questions sur les sondages](https://www.vie-publique.fr/questions-reponses/269387-les-sondages-dopinion-foire-aux-questions-faq)
- [Sénat, rapport sur la proposition de loi sur les sondages](https://www.senat.fr/rap/l10-276/l10-2767.html)
- [Commission des sondages, rapport 2017](https://commission-des-sondages.fr/hist/pdf/rapport-2017-final.pdf)
