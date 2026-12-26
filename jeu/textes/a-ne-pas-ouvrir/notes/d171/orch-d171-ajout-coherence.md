<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# D-171, l'ajout de Game design, le rapport de Cohérence

Rapport abstrait : aucun sujet, aucun jour, aucune issue, aucun taux, aucune suite de côtés.

## VERDICT

**Compatible avec réserves.** L'ajout ne relâche aucune décision et ne révèle aucun vote. Onze corrections de lettre. Quatre comptent : 1, 2, 3 et 4.

Je n'ai pas pu lancer `git show` (pas d'outil de commande). J'ai reconstitué l'ajout en comparant l'entrée actuelle (lignes 4143 à 4158 de `/home/user/elenchos/docs/decisions.md`), mon premier rapport et les trois confirmations.

## Réponses aux trois questions

- **Modifie-t-il une décision sans le dire ?** Oui, sur quatre points de lettre : D-164 point 3 (corrections 3 et 4), D-164 point 4 (correction 2), D-166 point 1 (correction 5), D-170 point 3 (correction 6). Aucun n'est un relâchement.
- **Contredit-il le reste de D-171 ?** Oui, trois fois : corrections 1, 2 et 8.
- **Laisse-t-il deviner un vote ou un rythme ?** Non. Une tournure est à resserrer (correction 10).

## DÉCISIONS MODIFIÉES NON SIGNALÉES

**3. D-164 point 3 ne « tient » pas seulement : l'ajout lui donne une règle de choix.**
- Livrable, point 3 : « le remplaçant d'un retrait, une réserve qui devient texte du jour ou un texte déplacé garde l'issue de la case quand un texte de cette issue tient toutes les règles ».
- D-164 point 3 : « Le texte qui le remplace est une entrée », sans condition d'issue. D-159 point 2, second tiret : même chose pour la réserve.
- C'est une contrainte de plus, pas une permission. Elle se dit.
- Correction, point 6 : retirer « D-164 point 3 » des « Tiennent » et ajouter aux « Précisées » : « D-164 point 3 et D-159 point 2, second tiret (leur lettre tient, le retour à Game design d'un retrait aussi ; le remplaçant est pris d'abord parmi les textes de l'issue de la case, point 3) ».

**4. « Une correction de fond » dit plus que D-164 point 3.**
- Livrable, point 3 : « seule exception, une correction de fond, qui n'attend jamais (D-164 point 3) ».
- D-164 point 3 : « Un retrait pour une erreur de fond n'attend jamais cet avis ». Il ne couvre que le retrait. Une issue corrigée sur place suit D-164 point 2, premier tiret : rejugée, et bloquée si elle échoue.
- Tel quel, l'ajout prête à D-164 point 3 une dispense plus large que la sienne.
- Correction (lecture étroite, fidèle à la source) : « seule exception, un retrait pour une erreur de fond, qui n'attend jamais (D-164 point 3) et que Game design relit après coup ; le texte qui le remplace passe la mesure s'il change l'issue du soir ».
- Si Game design voulait la lecture large, il faut l'écrire : « étend D-164 point 3 à toute correction de fond, pour cette seule mesure ; D-164 point 2, premier tiret, tient ». À lui de dire laquelle.

**5. D-166 point 1 est touché et n'est pas cité.**
- D-166 point 1 fixe la condition du décalage d'un rang, pour les formes. L'ajout lui en donne une seconde (la mesure avant la mise en ligne, retour à Game design dès un écart de deux).
- Le mot juste pour D-097 point 3 est « complétée », comme pour D-164 point 5 : c'est une condition de plus, pas une lecture.
- Correction, point 6 : « **Complétées** : […] D-097 point 3 et D-166 point 1 (un décalage d'un rang ne relance pas la vérification ; s'il change l'issue d'un soir pas encore en ligne, la version de la table qui le porte passe aussi la mesure du point 3 avant sa mise en ligne ; la condition de D-166 point 1 et son cas du retrait urgent tiennent) ».

**6. D-170 point 3 : dire lequel des trois ensembles, et pour quelle mesure.**
- Livrable, point 3 : « Les fenêtres de la mesure sont celles de D-170 point 3 ; tous les soirs y comptent, ceux déjà en ligne compris ; seules celles qui contiennent au moins un soir pas encore en ligne peuvent renvoyer à Game design. »
- D-170 point 3 décrit trois ensembles « à ne pas confondre ». Et la mesure des formes renvoie pour toute fenêtre lue, en ligne ou non. Sans précision, la phrase se lit comme une restriction de la mesure des formes.
- L'avis dit aussi : « Un jour sauté ne compte pas ». L'entrée l'a perdu, et « tous les soirs y comptent » dit le contraire.
- Correction : « Pour cette seconde mesure, les fenêtres sont celles de D-170 point 3, deuxième tiret ; tous les soirs y comptent, ceux déjà en ligne compris, sauf un jour sauté (D-164 point 1, troisième tiret) ; seules celles qui contiennent au moins un soir pas encore en ligne peuvent renvoyer à Game design. La mesure des formes ne change pas. »

**7. D-164 point 5 : « au même moment » n'est plus complet.**
- Correction, point 6 : « D-164 point 5, tel que D-170 point 3 le modifie (une seconde mesure au même moment, et à chaque version de la table qui change l'issue d'un soir pas encore en ligne) ».

**D-097 point 1 et D-159 point 1 : voir 9 et la section des statuts.**

## CONTRADICTIONS INTERNES

**1. « Écrit avant tout tirage » contredit le point 5.**
- Livrable, point 2, quatrième tiret : « (Game design, écrit avant tout tirage) ».
- Livrable, point 5 : « la vérification est écrite après avoir vu un tirage et les résultats de vingt autres ».
- C'est le défaut que mon premier rapport relevait dans la ligne au porteur (B2).
- Correction : « (Game design, écrit avant le tirage suivant) ».
- Et au point 5, pour que le prix couvre l'ajout : « ce qu'elle compte, le seuil de 14 soirs et l'ajout de la confirmation de D-164 point 4 sont des jugements de Game design, faits après ».

**2. « Par construction » va plus loin que le point 2.**
- Livrable, point 2 : « pour aucune des trois formes […] sur les formes que l'ordre connaît déjà (le premier mot du titre est mesuré lot par lot, quand les fiches sont écrites) ».
- Livrable, point 4 : « un ordre admis la passe par construction ».
- Pour la forme que l'ordre ne connaît pas, rien n'est acquis par construction. Or la ligne de D-164 point 6 parle justement du titre. Elle ne peut pas partir sur cette seule base (D-170 point 8).
- Correction, point 2 : « aucune fenêtre lue par la mesure n'a un écart de deux, à chaque fin de lot possible, pour celles des trois formes que l'ordre connaît déjà ».
- Correction, point 4 : « un ordre admis la passe par construction pour les formes que l'ordre connaît ; pour le premier mot du titre, Contenu la refait sur les jours écrits, par oui ou par non (D-170 point 7), et les deux lignes attendent ce oui ».
- Correction, point 6, à ajouter aux « Précisées » : « D-164 point 4 (sa confirmation entre dans la vérification pour les formes que l'ordre connaît ; pour le premier mot du titre, elle reste faite par Contenu) ».

**8. « On l'accepte » contredit « retour à Game design dès un écart de deux ».**
- Livrable, point 3 : « on l'accepte sans nouveau tirage ».
- Avis : « La réponse par défaut de Game design vaut quand… ». Le point lui revient toujours ; il y répond d'avance.
- « Logique de D-164 point 4 » est une analogie : D-164 point 4 n'acceptait un creux que sous un écart de deux, et pour des formes. Ici aucun plafond n'est écrit.
- Correction : « le point revient à Game design, dont la réponse par défaut est de l'accepter, sans nouveau tirage : un creux de cette sorte finit de lui-même (par analogie avec D-164 point 4, qui ne portait que sur les formes et sur un écart de un) ».

**9. La règle du remplaçant ne dit pas sa place face à D-097 point 1.**
- Livrable, point 2 : la vérification « passe après toutes les autres règles (D-097 point 1, […]) ». Point 6 : D-097 point 1 « tient ». D-159 point 1 : le levier ne passe « jamais avant la priorité des tensions ».
- Point 3 : le remplaçant de même issue est pris « quand un texte de cette issue tient toutes les règles ». D-097 point 1 est une priorité, pas une règle qu'on tient ou non. On ne sait donc pas qui l'emporte.
- Correction : « garde l'issue de la case quand un texte de cette issue tient toutes les règles, après la priorité de D-097 point 1, comme au point 2 ». Game design confirme d'un mot ; s'il voulait l'inverse, D-097 point 1 serait modifié et il faudrait le dire.

## LIGNES ROUGES

§9 : aucune touchée par l'ajout. Rien sur les joueurs ni sur les personnes.

D-155 point 6 (le porteur joue) : l'ajout ne dit ni ce que la vérification compte, ni un sens, ni un rythme. « Issue de la case », « ordre des issues », « 14 soirs », « 20 graines » ne révèlent rien.

**10. Une tournure à resserrer.** « Le creux finit de lui-même » se lit, avec « Rien n'est à reprendre sur les jours déjà en ligne » (point 1), comme un creux qui existe. La correction 8 met « un creux de cette sorte ».

## STATUTS INEXACTS

**D-159 point 1 : « Contenu confirme » est écrit comme un fait.**
- Livrable, point 6 : « Game design, Contenu confirme que chaque case porte son issue, sinon la phrase restreint le levier aux textes de même issue ».
- Avis : « C'est à faire confirmer par Contenu, par oui ou par non », « avant le tirage ». Et, pour le cas du non : « Cela reste un arbitrage de l'équipe, à ratifier. »
- Dans le cas du non, c'est une restriction du levier, donc une modification, pas une précision.
- Correction : « D-159 point 1, tel que D-164 point 1 le précise (les deux textes entre lesquels le levier choisit ont l'issue de la case ; le levier ne change donc jamais l'ordre des issues tiré ; lecture de Game design, à confirmer par Contenu, par oui ou par non, avant le tirage. Si Contenu répond non, la phrase restreint le levier aux textes de même issue : ce serait une modification, arbitrage de l'équipe à ratifier, comme le levier lui-même) ».

**11. Les sources ne disent pas si les confirmations ont été relues.**
- Correction, après cette passe : « et trois confirmations de Game design, inscrites aux points 2, 3, 4 et 6, relues par Cohérence (compatible avec réserves) et le Vérificateur ([son verdict]), corrections appliquées ».

## VOCABULAIRE

- « Correction de fond » pour « retrait pour une erreur de fond » : traité en 4.
- « Issue », « case », « fenêtre », « soir », « graine » : mots du journal. Rien à corriger.

## HORS SOURCES

**Hypothèses raisonnables, à laisser :**
- « Un soir vide ne protégeant personne » : fidèle à l'avis, et à D-159 point 4.
- « Un cas qui demanderait de relâcher D-028 ou D-162 va au porteur » : conforme à D-159 point 6. On peut ajouter le renvoi « (D-159 point 6) ».
- « Une version qui ne change aucune issue n'a rien à mesurer » : l'entrée ne le recopie pas, mais sa phrase l'implique. D-159 point 3 tient bien.

**Inventions :** aucune.

## Décisions antérieures touchées par ce rapport

Aucune. Je ne propose aucune règle. Deux corrections (4 et 9) choisissent la lecture la plus proche des sources ; Game design dit si c'est la sienne.

## Limites

- **Diff non lu.** Sans `git show`, j'ai pu prendre pour nouveau un mot ancien, ou l'inverse. « Comptent avec leur côté fixé » (point 4) m'a paru nouveau et sans défaut.
- **Lecture partielle.** J'ai relu D-028, D-097, D-159, D-162, D-164, D-166 point 1, D-170 et D-171. Je n'ai relu en entier ni le journal, ni `projet.md`, ni `vision.md`, ni `produit.md`. Je n'ai pas relu les points 2 à 6 de D-166.
- **Je ne sais pas ce que la vérification compte** : je n'ai pas rouvert l'avis d'origine. Je juge donc la lettre de l'ajout, pas sa mécanique. En particulier, je n'ai pas vérifié que l'échange où rien ne bouge laisse intact ce qu'elle compte ; je le déduis de D-159 point 3 (« la suite des issues reste la même, jour par jour »).
- **La ligne au porteur dit « personne ne le choisit ».** C'est vrai du tirage. Un remplaçant de l'autre issue, au milieu du lot, change ensuite l'ordre sans tirage. Cette possibilité existait avant D-171, et l'ajout la restreint. Je laisse la ligne ; UX et le Vérificateur disent si elle demande un mot de plus.
- **« Sans regarder les ordres déjà vus » (point 4)** : la condition écrite après un échec est quand même instruite par cet échec. C'est le même prix que celui du point 5. À Game design et au Vérificateur de dire s'il faut l'écrire.
- **Mes corrections n'ont pas été relues.** Les corrections 2, 4 et 9 touchent au fond : elles passent par Game design avant d'être inscrites.
- **À tester avec de vraies personnes** : rien de plus que ce que le point 5 prévoit.

Fichiers : `/home/user/elenchos/docs/decisions.md` (D-171, lignes 4143 à 4158 ; D-164, lignes 3976 à 3998 ; D-166 point 1, lignes 4037 à 4039 ; D-170, lignes 4115 à 4141 ; D-097, ligne 882 ; D-159, lignes 3928 à 3935) ; `/tmp/claude-0/s/745222997449/scratchpad/orch-d171-confirmations-gd.md` ; `/tmp/claude-0/s/745222997449/scratchpad/orch-d171-coherence.md`.
