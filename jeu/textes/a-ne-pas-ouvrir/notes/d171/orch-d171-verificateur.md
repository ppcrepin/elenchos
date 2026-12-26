<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# D-171, la vérification du tirage, le rapport du Vérificateur

**VERDICT : OK avec corrections.** L'entrée est fidèle à l'avis de Game design sur le fond, et ses calculs tiennent. Mais elle oublie une condition sans laquelle la règle ne peut pas s'appliquer (le seuil de 14 soirs). « Personne ne choisit » n'est pas encore tenu : trois portes restent ouvertes. La ligne au porteur ne dit pas le prix.

**NOTE DE CLARTÉ : 7/10.** L'entrée est courte et bien ordonnée. Le point 2 donne une borne sans dire ce qu'elle borne ni où le lire. La ligne au porteur se lit seule.

Relecture seule, rien écrit. Rien ouvert sous `jeu/textes/` ni `docs/essai/`.

## 1. Exactitude

**Calculs de Game design, refaits à la main contre la note de Contenu : ils tiennent.**
- **Tolérance sur 28 soirs.** Le minimum de chaque côté est le tiers arrondi au-dessus, soit 10. Le maximum est donc 18. Exact.
- **Hasard, médiane, plan.** 14, 17 (61 % de 28 = 17,1) et 21 (75 % de 28). Exacts.
- **Jours en ligne.** 70 % de 28 fait 19,6. « Environ 19 » arrondit vers le bas ; avec 20, l'écart sur 28 serait de 2 et non de 1. J'ai donc refait l'écart sur les tailles réelles (17 à 29) : un taux qui s'arrondit à 70 % n'existe que pour trois tailles, et l'écart y vaut 1 chaque fois. La conclusion « écart de 1 » tient, mais la ligne du tableau de l'avis est fragile.
- **Plan tiré.** Un taux qui s'arrondit à 75 % n'existe que pour trois tailles ; l'écart y vaut 2, 2 et 3. « Écart de 2 ou 3 » est exact.
- **Médiane.** Écart de 0 sur toute la plage. Exact.
- **Bruit.** L'écart type d'une part sur 28 soirs est de 9,4 points. « Environ 10 points » est exact. Le plan est bien au-dessus des 20 autres (75 % contre 72 % au plus).

**Quatre divergences dans l'entrée.**
- **Point 1 et ligne des sources : « le second contrôle de D-170 point 7 ».** Dans le rapport de Contenu, le contrôle du côté est le premier des deux ; le second est la confirmation de D-164 point 4. Dans D-170 point 7, c'est le même ordre. Le numéro est faux.
- **Point 4 : « le plan refait sous D-170 ne passe pas ».** C'est une déduction, pas une mesure. Contenu a mesuré par type ; la vérification compte autrement (tous types, périodes glissantes, soirs pas encore en ligne). Elle n'a jamais tourné sur ce plan. Sans conséquence pratique, puisque sa graine est déjà vue, donc exclue ; mais c'est écrit comme un fait.
- **Point 6, « Ouvert » : « dira que la vérification existe sans la détailler ».** L'avis dit « je préfère », et que Contenu, UX et Juridique trancheront. L'entrée en fait une décision.
- **Point 1 : « Cela vient de ce tirage plus que des règles ».** Fidèle à l'avis, mais un peu généreux. Mon estimation à la main, non mesurée : avec une médiane à 61 % et une borne à deux tiers, environ un tirage sur trois ou quatre dépasse la borne pour ce seul indice sur une période, et environ un sur six atteint un écart de deux. L'étendue de la note le montre : 72 % pour l'indice 2 et 70 % pour l'indice 1 sont au-dessus de deux tiers. « D'autres tirages restent dans la tolérance » reste vrai ; je laisse la phrase.

**Citations vérifiées :** D-028, la règle 6 et la ligne 150 de `produit.md`, D-164 points 4 et 5, D-170 points 4, 7 et 8, D-102 point 1.

## 2. Décisions modifiées

- **D-028 et la règle 6, « précisées » : interprétation raisonnable, je la laisse.** Le planificateur écarte déjà des ordres. La lettre des bornes ne change pas. L'entrée le dit et garde un QCM de repli.
- **Une réserve.** D-028 est publiée au registre de méthode. « Tiré au hasard », filtré par une vérification non publiée, doit y être dit. L'entrée le note en « Ouvert » : c'est suffisant, avec la correction du point 1 ci-dessus.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges (§9)

Rien à signaler, une par une. Aucun chiffre sur les joueurs, rien sur les personnes.

## 5. Sur-promesses et inventions : « personne ne choisit » ne tient pas encore

**Rien d'inventé.** Mais la promesse centrale a trois portes ouvertes.
- **La règle de la graine n'est pas écrite.** L'entrée dit « suit une règle écrite d'avance ». L'avis ne donne qu'un exemple. Tant que la règle n'est pas dans l'entrée, celui qui tire la choisit.
- **Rien n'oblige à geler la vérification avant le tirage.** Ses détails de comptage restent à coder. Sans trace datée avant le tirage, et sans relevé des graines essayées, « fixée avant » ne se prouve pas. Rien n'interdit non plus de la retoucher après avoir vu un résultat.
- **Les contrôles d'après n'ont pas de suite prévue.** Sur l'ordre admis, Contenu refait les deux contrôles de D-170 point 7. Le premier compte par type, la vérification compte tous types : un ordre admis peut échouer. Que fait-on alors ? Rien n'est dit. C'est là qu'un choix revient.

**Le biais de sélection restant est sous-déclaré.**
- **Vu : 21 tirages, pas un.** Le plan, et les taux des 20 autres.
- **Trois choix faits après.** La borne existait avant, c'est vrai. Mais ce qu'on compte, « tous types confondus » et le seuil de 14 soirs sont postérieurs. L'avis le reconnaît (« des jugements »). Le point 5 de l'entrée ne le dit pas.
- **Atténuation réelle.** La version « tous types » n'a tourné sur aucun tirage : sur ce point, le critère est plus aveugle que l'entrée ne le laisse croire.

**Une limite de conception, pour Game design, non bloquante.** Un joueur qui connaîtrait la vérification et tiendrait les comptes saurait, près de la borne, quel côté est exclu. C'est un indice de la même nature que ceux déjà acceptés par D-170 point 4, au second ordre. L'avis ne le dit pas. C'est une raison de plus de ne jamais publier ce que la vérification compte.

## 6. Clarté et discrétion de l'entrée publique

- **Aucun vote, aucun sens, aucun jour.** L'entrée ne nomme pas ce qui est compté. C'est correct.
- **« Une légère tendance de fond reste » (point 5).** Le mot « tendance » dit au porteur qu'un rythme existe et qu'il dure. L'avis demandait « sans mécanisme, sans sens ». À adoucir.
- **Le point 2, troisième tiret, donne une borne sans objet.** « Un tiers et deux tiers » de quoi ? Le lecteur doit savoir que c'est voulu, et où lire la suite.
- **« Les jours déjà en ligne sont au niveau déjà accepté ».** La note de Contenu est plus crue : ces jours dépassaient déjà le seuil. La formule de l'entrée est discrète, pas fausse (écart de 1, sous le seuil de retour). Je la laisse : la préciser inviterait le porteur à relire les soirs passés.

## 7. Format : la ligne au porteur

- **Elle se lit seule.** Pas de code, pas de sigle, une idée par phrase.
- **Elle ne dit pas le prix.** La ligne de D-170 point 8 le disait.
- **« La vérification est fixée avant le tirage » trompe un peu ici.** Elle a été écrite après un tirage qui ne la passait pas.
- **Pas de QCM : correct**, sous D-102 point 1.

## 8. Niveau d'exigence et circuit

- **Game design a contribué ; Cohérence relit.** Correct.
- **UX n'a pas encore relu la ligne.** L'entrée le prévoit. La ligne ne part pas avant.
- **Ce qu'un expert ajouterait :** l'enregistrement préalable complet (règle de graine, vérification gelée, relevé des graines, suite prévue en cas d'échec). Les corrections 3 et 5 le donnent.
- **Ce qui manque à l'avis et que l'entrée ne peut pas réparer :** personne ne sait quelle part des graines passera. Mon estimation grossière : assez pour que 20 graines suffisent, sans certitude.

## CORRECTIONS PROPOSÉES

1. **Ligne des sources et point 1.** Remplacer « le second contrôle de D-170 point 7 » par « le contrôle du côté des textes, l'un des deux de D-170 point 7 ». Ajouter aux sources le rapport de Contenu sur D-170 dans ses outils, et les verdicts des deux relectures quand ils sont rendus.

2. **Point 2, troisième tiret.** Remplacer par : « La borne est celle que le jeu applique déjà : au moins un tiers et au plus deux tiers, comptés en entiers (un tiers exact suffit), sur chaque période de 28 jours, comme pour D-028, mais sur les seuls soirs pas encore en ligne. Une période qui compte moins de 14 soirs pas encore en ligne n'est pas jugée. Ce que la vérification compte n'est écrit que dans les sources. »

3. **Point 2, deuxième tiret.** Remplacer la première phrase par : « Personne ne choisit l'ordre. La graine est la première après toutes celles déjà essayées, puis les suivantes dans l'ordre ; ce n'est jamais une graine déjà vue. La vérification est inscrite au dépôt avant le tirage, et n'est plus retouchée une fois qu'un ordre a été vu : tout changement revient à Game design et s'écrit ici. Chaque graine essayée est notée, avec son seul résultat (admise ou non). » Garder la phrase sur le « meilleur ».

4. **Point 3.** Remplacer « refait cette vérification » par « mesure ce que la vérification compte ». La mesure a une tolérance d'un texte, la vérification n'en a pas.

5. **Point 4.** Remplacer par : « Maintenant : d'après la mesure de Contenu, le plan refait sous D-170 ne passe pas (lecture de Game design ; la vérification elle-même n'a pas encore tourné sur lui). Sa graine est déjà vue : elle est écartée dans tous les cas. Contenu tire de nouveau, puis refait sur l'ordre admis les deux contrôles de D-170 point 7, dont la confirmation de D-164 point 4. Si l'un d'eux échoue, personne ne tire de nouveau de son propre chef : le point revient à Game design. Les quatre jours écrits pas encore en ligne gardent leur place et comptent avec leur côté fixé. »
   - La phrase « Si l'un d'eux échoue… » est de moi, dans la logique de la condition 4 de l'avis. Game design la confirme en une ligne avant le tirage.

6. **Point 5.** Remplacer par : « Le prix, dit franchement (Game design, Vérificateur) : la vérification est écrite après avoir vu un tirage et les taux de vingt autres. Sa borne n'est pas réglée sur eux. Ce qu'elle compte et le seuil de 14 soirs sont des jugements de Game design, faits après ; la vérification, telle qu'elle est écrite, n'a tourné sur aucun ordre, et le tirage suivant se fait à l'aveugle. Personne ne sait encore quelle part des tirages elle écartera. Les règles d'équilibre gardent leur prix, déjà accepté (D-028, D-170 point 4). La vérification ne couvre pas toutes les façons de deviner : ce qui reste est décrit dans les sources. À tester avec six à huit vraies personnes, après trois semaines (questions dans l'avis). »

7. **Point 6, « Ouvert ».** Remplacer par : « la phrase du registre de méthode, où D-028 est publiée : Game design préfère qu'elle dise que la vérification existe, sans la détailler ; Contenu, UX et Juridique trancheront quand il sera écrit. »

8. **Point 7, la ligne au porteur** (UX relit) : « Le tirage au hasard de l'ordre des textes reçoit une vérification de plus : un ordre qui laisserait trop deviner le vote est tiré de nouveau. Personne ne choisit l'ordre : on garde le premier qui passe. Le prix : nous avons écrit cette vérification après un premier tirage, qui ne la passait pas. Nous l'avons écarté, et le suivant est tiré à l'aveugle. Elle ne supprime pas tout ce qui aide à deviner. Vous pouvez revenir dessus. »

9. **Avant le commit, à vérifier par l'orchestrateur.** L'avis et la note sont dans le scratchpad, qui s'efface. L'entrée dit qu'ils sont « gardés dans le dossier que le porteur n'ouvre pas ». Je n'ai pas pu le vérifier. Avec la correction 2, la règle ne s'applique plus sans eux.

## CE QUI EST CORRECT

- Le titre, l'option retenue, « on garde le premier ordre admis, quelle que soit sa place dans la borne ».
- Le refus du « meilleur » de plusieurs tirages.
- La priorité (dernière), « ne vide jamais un soir », les 20 graines, le retour à Game design puis au porteur.
- La liste des décisions qui tiennent, et « précisées » plutôt que « modifiées ».
- L'absence de QCM, avec le repli nommé.
- Le silence sur ce qui est compté, et la phrase sur les jours déjà en ligne.

## Décisions antérieures touchées

Aucune par ce rapport. La correction 5 ajoute une suite au point 7 de D-170 (le cas d'échec d'un contrôle) : Game design la confirme.

## Limites

- **Lecture partielle.** J'ai lu ma définition, D-028, D-102 point 1, D-164, D-170, D-171, le §9 et le §10 de `projet.md`, les lignes 54 et 150 de `produit.md`, et les trois sources. Je n'ai lu en entier ni le journal, ni `projet.md`, ni `vision.md` : les 12 minutes ne le permettaient pas. Je n'ai pas relu D-097, D-155, D-159, D-162 ni D-166 : la liste « Tiennent » n'est vérifiée que contre l'avis.
- **Calculs faits sur des taux arrondis.** Je n'ai pas les comptes exacts, et je ne devais pas les ouvrir. L'écart est vérifié pour toutes les tailles compatibles avec chaque taux, pas sur les vrais nombres.
- **Mes estimations de rejet sont grossières.** Elles supposent des soirs indépendants et la mesure par type. La vérification compte autrement ; seul un essai le dira, et il ne doit pas servir à la régler.
- **Je n'ai pas vu le code du planificateur.** Je ne sais pas si la vérification se place dans ses 200 essais par graine ou après. Les deux se défendent, si c'est écrit avant le tirage.
- **Second regard, pas regard indépendant.** Je partage une partie des angles morts des auteurs.
- **À tester avec de vraies personnes :** les deux questions de l'avis, après trois semaines. Aucune mesure du projet ne dit qu'un joueur perçoit ce rythme.

Fichiers : `/home/user/elenchos/docs/decisions.md` (D-171, lignes 4143 à 4157) ; `/tmp/claude-0/s/745222997449/scratchpad/orch-textes-indice-cote-gd.md` ; `/tmp/claude-0/s/745222997449/scratchpad/contenu-indice-cote.md` ; `/tmp/claude-0/s/745222997449/scratchpad/orch-contenu-d170-outils.md`.
