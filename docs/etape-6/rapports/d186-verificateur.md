<!-- Verdict du Vérificateur, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# D-186 : le verdict du Vérificateur

**VERDICT : OK avec corrections mineures.** Les chiffres et les renvois sont justes, et la décision relève bien de la délégation. Mais « le calcul compte large » est dit sans ses trois limites connues, et rien ne dit quand la question de 360 × 640 remonte au porteur.

**NOTE DE CLARTÉ : 6/10.** L'entrée se suit, mais le point 1 empile sept idées et la dernière phrase du point 2 ne se comprend pas à la première lecture.

**Faut-il poser le plancher 360 × 640 au porteur ? Non, pas maintenant.**
- Il n'entre dans aucun cas réservé au porteur (D-102 point 3).
- Il va dans le sens de sa demande (D-112 : « tout doit apparaître d'un bloc », Chrome sur Android nommé).
- Il ne coûte rien aujourd'hui : les textes d'entrée actuels passent.
- Il se retire en enlevant une entrée du code (rapport de Front-end, limites).
- Un texte d'entrée servi ne se corrige plus (C30, avis de la revue en A6).

La ligne après coup suffit donc. En revanche, la question devient la sienne le jour où le plancher coûte quelque chose : un vrai texte refusé pour 360 × 640 seulement. L'entrée ne le dit pas (correction 3).

## 1. Exactitude

Conforme aux trois sources :
- En-tête : aucun bloquant, six constats A1 à A6, sept mineurs, commit `9c2f4fd6`.
- Point 1 : les deux tailles, la zone sûre, le pseudo de 24 signes sur deux lignes, la réserve de 4 px et son motif, le constat sans valeur du texte.
- Point 2 : la lettre de D-112 point 1 et la note sous D-118 (ligne 2088 du journal).
- Point 5 : aucune migration, portrait non touché, D-165 non couverte.

Quatre écarts, tous mineurs :
- **« 21 px »** : la source dit 21,4 px, au rang 3, en 360 × 640, réserve et pseudo sur deux lignes compris (24,4 px en 375 × 667). Le chiffre vient d'un script de Front-end, recoupé avec la mesure de Contenu. La revue de code ne l'a pas vérifié : elle faisait reposer tout son classement « non bloquant » sur la marge rapportée par l'auteur.
- **« son crénage »** : seul le crénage positif de 0,002 em ou plus est compté (corrections, A5).
- **La réserve de 4 px** est ôtée sur les deux écrans, Chrome compris, alors que son motif ne vaut que pour l'application. C'est sans danger, mais l'entrée ne le dit pas.
- **Point 4, « sur un iPhone sous iOS 26 »** : la source (M6) admet aussi le WebKit de Playwright. L'entrée ne dit pas qui tient l'iPhone. Si c'est celui du porteur, c'est une demande à lui faire.

## 2. Décisions modifiées

- D-112 n'est pas modifiée. C33 est plus strict et compatible, et l'entrée le dit.
- La note sous D-118 est précisée, et l'entrée le dit.
- **Manque** : D-118 point 6 g prévoit déjà de présenter au porteur deux états qui dépassent en 360 × 640 (lignes 2225 et 2412 du journal). D-186 crée une seconde occasion de parler de 360 × 640 sans la relier à la première. Les deux doivent voyager ensemble.
- La règle nouvelle pour Contenu (une ligne de plus dans le format des textes) est dite par les sources, pas par l'entrée. Rien n'indique que Contenu a été consulté.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges

Rien à signaler. Le constat ne porte aucune valeur du texte (D-070 respectée).

## 5. Sur-promesses

- **« Le calcul compte large »** est vrai dans Chromium, sur ce qui a été testé. Trois limites des sources manquent :
  1. Ce n'est pas une preuve : 9 025 paires et 3 200 mises en page (corrections, limites).
  2. Un pseudo de 24 signes très larges peut prendre trois lignes, soit 23 px que C33 ne voit pas.
  3. WebKit n'a jamais tourné, alors que 375 × 667 est justement l'écran de l'application.
- **L'envers n'est pas dit** : le calcul peut refuser un texte qui tient. Sur le rang 3, il compte une petite ligne de plus que l'écran en 375 × 667 (+52 px calculés, +72 mesurés par Contenu). Pour un contrôle qui refuse tout le lot, cela doit figurer.
- **« 360 × 640 dans Chrome »** laisse croire que l'écran tient dans Chrome sur un tel téléphone. La revue dit l'inverse dans ses limites : avec la barre d'adresse, la hauteur visible est proche de 560 px, chiffre cité et non mesuré. C33 vérifie une fenêtre de 360 × 640, pas un téléphone.
- **La réserve non mesurée** (point 3) est dite franchement. Il manque une échéance : sans elle, « se lève par une mesure » ne se fera pas.
- **Point 4, « sans effet sur le jeu »** est un peu fort. Les lignes du résumé se coupent autrement, c'est le but. « Aucune ligne gagnée » n'est prouvé que dans Chromium, sur des phrases inventées.

## 6. Clarté

- Point 1 : sept idées dans un paragraphe. La correction 1 le scinde.
- Point 2, dernière phrase (« elle se garde si un texte refusé peut être coupé ») : incompréhensible seule.
- Point 4, « sans le mot de l'ancienne ligne du vote » : périphrase obscure. Dire « Assemblée ».

## 7. Format

Rien à signaler. C'est une entrée de journal sans question au porteur. La ligne pour le porteur est plus bas.

## 8. Niveau d'exigence et circuit

- Le travail technique est solide : mutation testée, égalités au lieu d'inégalités, crénage mesuré plutôt que majoré.
- **Défaut de circuit à lever avant la fusion** : les corrections ajoutent du code neuf après la revue (une table d'environ 120 paires de crénage, deux fonctions). Les sources ne montrent aucune seconde revue. Aucun test avec base n'a tourné, alors que C33 est sur le chemin de l'import. D-185 avait eu son complément « après les tests avec base ».
- La capture 1 de l'App Store : si elle est refaite après la retouche du résumé, elle ne sera plus identique à celle validée par la Direction artistique (rapport de Front-end, limites). L'entrée n'en dit rien.

## CORRECTIONS PROPOSÉES

**1. Point 1, remplacer de « Le calcul compte large » à « dans Chromium. » par :**

> Le calcul vise à compter au pire, dans Chromium : la plus longue raison, un invitant au pseudo de 24 signes sur deux lignes, les largeurs de la police et son crénage positif. Il ôte 4 px de réserve sur les deux écrans, parce que l'application tourne sur WebKit et que la place est mesurée dans Chromium. Ce n'est pas une preuve : « jamais trop court » repose sur 9 025 paires de signes et 3 200 mises en page testées. À l'inverse, il peut refuser un texte qui tient : sur le rang 3, il compte une petite ligne de plus que l'écran en 375 × 667.

**2. Point 1, remplacer « Sur le lot actuel, la plus petite marge est de 21 px. » par :**

> Sur le lot actuel, la plus petite marge est de 21,4 px (rang 3, en 360 × 640 ; 24,4 px en 375 × 667), réserve et pseudo sur deux lignes compris. Chiffre de Front-end, recoupé avec la mesure de Contenu, non vérifié par la revue de code.

**3. Point 2, remplacer la dernière phrase (« Elle se lève si le porteur… couper des mots). ») par :**

> Elle ne coûte rien aujourd'hui (les textes actuels passent) et se retire en enlevant une entrée du code. Elle se lève si le porteur dit que Chrome n'a pas de plancher. Le jour où C33 refuse un vrai texte pour 360 × 640 seulement (il tient en 375 × 667), l'équipe ne le coupe ni ne l'écarte seule : la question va au porteur, en QCM, avec celle des deux états de 360 × 640 déjà due (D-118 point 6 g). 360 × 640 est une taille de fenêtre, pas un téléphone : avec la barre d'adresse de Chrome, la hauteur visible sur un tel téléphone est proche de 560 px d'après la revue (non mesuré). C33 ne dit donc pas que l'écran 1.6 y tient.

**4. Point 3, ajouter à la fin** (échéance proposée par moi, à confirmer par l'orchestrateur) :

> Cette mesure est due avant l'inscription du prochain texte d'entrée. D'ici là, les textes actuels gardent 21 px.

**5. Point 4, remplacer par :**

> **Avec C33, deux retouches qui ne changent ni les règles ni les mots servis** : deux noms du code changent (ils ne portent plus « Assemblée », D-180), et les lignes du résumé se coupent de façon plus équilibrée là où le navigateur le sait. Dans Chromium, sur 30 600 mises en page de phrases inventées, aucune ligne n'est gagnée ni perdue ; WebKit n'est pas vu. Avant de fabriquer l'application qui l'embarque, l'équipe vérifie sur un iPhone sous iOS 26, ou à défaut dans le WebKit de Playwright, que les écrans Répondre et le texte du défi, au pire cas, ne gagnent aucune ligne et ne défilent pas. Si la capture 1 de l'App Store est refaite après cette retouche, elle repasse devant la Direction artistique.

Si la vérification demande l'iPhone du porteur, l'écrire, et la lui demander.

**6. Point 5, ajouter après la première phrase :**

> Ne sont pas couverts non plus : un pseudo de 24 signes très larges, qui peut prendre trois lignes (23 px) ; les autres écrans de la ligne datée (2.7d à 18h et la fiche 5.4) ; le texte agrandi par le joueur (exception de D-112) ; une police qui ne se charge pas. Avant la fusion : la revue de code relit les corrections (table de crénage, nouvelles fonctions), les tests avec base tournent, et Contenu relit la ligne C33 de son format.

**7. Pied de l'entrée** : remplacer « Relectures de Cohérence et du Vérificateur en cours. » par le nom des deux rapports et leurs verdicts, une fois les corrections appliquées. Remettre l'attribution dans l'ordre : « le pseudo long, la réserve et le crénage (A1, A2, A5) ».

## LA LIGNE POUR LE PORTEUR

> Un nouveau contrôle refuse tout texte d'entrée trop long pour l'écran qui révèle le défi, pour que cet écran ne défile jamais. Il vérifie le petit iPhone, et aussi un petit téléphone Android un peu plus petit que le minimum que vous aviez fixé : c'est une prudence de l'équipe. Les textes d'entrée actuels passent. Ce n'est pas encore vérifié sur un vrai iPhone. Vous pouvez revenir sur ce choix quand vous voulez.

Version en une seule phrase, si la place manque (elle porte deux idées, donc moins conforme à D-082) :

> Un nouveau contrôle refuse tout texte d'entrée qui ferait défiler l'écran de révélation du défi, sur le petit iPhone comme sur un petit téléphone Android ; les textes actuels passent, et vous pouvez revenir sur ce choix.

Renvois, à mettre à la fin du message : D-186, D-112, D-102 point 1.

## CE QUI EST CORRECT

- Le titre, l'en-tête et les sources citées.
- La décision elle-même : C33 bloquant, les deux tailles, par délégation, renversable.
- Tout le début du point 2 : la lettre de D-112, la lecture nommée sous D-118, « un texte qui tient sur l'iPhone SE peut être refusé pour Chrome ».
- Le point 3 tel qu'il est, hors l'échéance à ajouter.
- Point 5 : la raison écrite non couverte, la fusion après la relecture d'Apple, aucune migration, portrait non touché.

## Décisions antérieures touchées

Par ce rapport : aucune. La correction 3 relie D-186 à la question déjà due sous D-118 point 6 g ; elle ne la modifie pas.

## Limites

- Je n'ai pas lu `docs/decisions.md` ni `docs/projet.md` en entier, faute de temps. J'ai lu D-102, D-112 et ses précisions, la note sous D-118, D-181, D-183 à D-186, et les §9 et §10. Je n'ai pas lu `docs/vision.md`. Une décision ailleurs dans le journal a pu m'échapper.
- Le renvoi « D-118 point 6 g » repose sur les lignes 2225 et 2412 du journal, lues isolément. À vérifier avant de l'écrire : le numéro du point, et si la question a déjà été posée au porteur.
- Je n'ai ouvert ni le code, ni rien sous `jeu/textes/` (donc pas le format des textes). Les chiffres sont comparés aux trois rapports, pas à la branche.
- Je ne sais pas si une seconde revue de code ou des tests avec base existent ailleurs. Je n'en ai vu aucune trace dans les trois sources.
- « Environ 560 px visibles dans Chrome » est un chiffre de la revue, cité et non mesuré. L'échéance de la correction 4 est ma proposition, pas un fait du projet.
- À voir sur de vrais appareils :
  - l'écran 1.6 sur un iPhone SE, avec un invitant au pseudo de 20 signes et plus ;
  - les résumés de Répondre sur un iPhone sous iOS 26 ;
  - l'écran 1.6 dans un vrai Chrome sur un petit téléphone Android.
- Second regard, pas regard indépendant : je partage une partie des angles morts de la session principale.

Fichiers lus :
- `docs/decisions.md`
- `docs/projet.md`
- `docs/etape-6/rapports/trois-retouches-apres-apple-frontend.md`
- `docs/etape-6/rapports/trois-retouches-apres-apple-revue-de-code.md`
- `docs/etape-6/rapports/trois-retouches-apres-apple-corrections-frontend.md`
- `.claude/agents/verificateur.md`
