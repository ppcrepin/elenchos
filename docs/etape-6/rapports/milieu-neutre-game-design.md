<!-- Avis de Game design, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Le milieu du cercle quand un niveau est entre les deux : l'avis de Game design

**En bref.** Je recommande la règle « le niveau du milieu s'il existe, sinon entre deux voisins ». La ligne de l'avis du cercle suit alors le mot écrit sous le trait. Elle ne change que pour deux paires, ce qui fait baisser « partagé » d'environ 2 points sur 100. Les deux questions prêtes pour le porteur sont en partie 4.

Ce que j'ai lu : D-131 à D-133 ; dans `docs/etape-6/regles.md`, la ligne d'état (l. 9), la section 1 (l. 56 à 95), la règle 10 (l. 230 à 246), l. 269, l. 484 et l. 620 ; la partie 2 de `docs/etape-6/rapports/avis-cercle-cinq-nuances-maquettes-ux.md` (VoiceOver). Je n'ai rien ouvert d'interdit.

Conventions de ce rapport :
- les niveaux ont les valeurs de la règle 7 : Très défavorable (TD) 0, Défavorable (D) 1/4, Neutre (N) 1/2, Favorable (F) 3/4, Très favorable (TF) 1 ;
- l'écart entre deux réponses se compte en crans sur cette échelle ;
- m est la valeur du milieu du cercle. Avec un nombre pair de réponses, m est la moyenne des deux du milieu, comme le m de la règle 8.

## 1. La règle complète : les dix paires

**La règle que je recommande (A) : « le niveau du milieu s'il existe, sinon entre deux voisins ».** Sous le trait s'écrit le niveau qui vaut m. Si m tombe à mi-chemin entre deux niveaux voisins, on écrit « entre … et … » avec ces deux niveaux.

Cette règle suit le principe du porteur partout où il s'applique. Quand aucun niveau n'est au milieu, elle reste exacte. Elle garde le « entre » qu'il a validé, mais **« entre » n'y réunit plus jamais que deux niveaux voisins**. Le cas qui l'a gêné, « entre Défavorable et Favorable », ne peut donc plus revenir.

| Les deux du milieu | Écart | m | A (recommandé) | B : un seul mot, le plus près de Neutre | C : un seul mot, le plus loin de Neutre |
|---|---|---|---|---|---|
| TD et D | 1 | 1/8 | entre Très défavorable et Défavorable | Défavorable | Très défavorable |
| D et N | 1 | 3/8 | entre Défavorable et Neutre | Neutre | Défavorable |
| N et F | 1 | 5/8 | entre Neutre et Favorable | Neutre | Favorable |
| F et TF | 1 | 7/8 | entre Favorable et Très favorable | Favorable | Très favorable |
| TD et N | 2 | 1/4 | Défavorable | idem | idem |
| D et F | 2 | 1/2 | Neutre (décidé, D-133) | idem | idem |
| N et TF | 2 | 3/4 | Favorable | idem | idem |
| TD et F | 3 | 3/8 | entre Défavorable et Neutre | Neutre | Défavorable |
| D et TF | 3 | 5/8 | entre Neutre et Favorable | Neutre | Favorable |
| TD et TF | 4 | 1/2 | Neutre | idem | idem |

Les trois cas de figure :
- **Un niveau exactement au milieu (écart de 2 ou de 4).** C'est le principe du porteur, appliqué à la lettre. Les trois options donnent le même mot.
- **Deux réponses voisines (écart de 1).** Aucun niveau n'est entre elles, et le principe ne dit rien. C'est le cas qui compte : il revient à peu près un soir sur cinq dans un cercle de cinq (calcul en partie 2).
- **Un écart de 3.** Le milieu tombe entre deux niveaux qu'aucune des deux réponses ne porte. Avec A, on les nomme. Ce cas est rare, environ un soir sur soixante.

**« entre … et … » doit-il survivre ?** Avec A, oui, mais seulement entre deux voisins. Avec B ou C, il disparaît.

**Effet de A sur le joueur.**
- À 90 secondes, il lit un mot, ou deux niveaux voisins, et la ligne ne le contredit jamais.
- À une semaine, il voit « entre » environ un soir sur cinq, et jamais dans un cercle de trois, où le nombre de réponses est toujours impair.
- À trois mois, un cercle où personne n'était favorable n'est plus dit « partagé ». C'est plus juste.

**Les deux autres options :**
- **B, « toujours un seul mot, le plus près de Neutre ».**
  - Exemple : Neutre, Neutre, Favorable, Favorable donne « Neutre ».
  - Ce qu'on y gagne : un seul mot, toujours pris parmi les cinq de la légende, et une lecture vocale plus simple. La ligne est la même qu'avec A.
  - Ce qu'on y perd : la moitié favorable du cercle disparaît du mot. Le mot « Très » ne s'écrit presque plus jamais avec un nombre pair. Et le « entre » validé tombe : ceci change D-130 point 1 au-delà de D-133.
- **C, « toujours un seul mot, le plus loin de Neutre ».**
  - Exemple : Neutre, Neutre, Favorable, Favorable donne « Favorable », et la ligne dit « l'aurait adopté ».
  - Ce qu'on y gagne : le cercle penche plus souvent, et « aussi » et « lui » jouent davantage.
  - Ce qu'on y perd : un cercle à moitié neutre « l'aurait adopté ». Très défavorable, Très défavorable, Défavorable, Défavorable donne « Très défavorable », ce qui en dit trop. « Partagé » tombe à environ un soir sur quatre. C'est le plus grand changement d'une règle déjà validée, et le « entre » disparaît aussi.

J'écarte toute option qui arrondirait toujours du même côté, par exemple toujours vers défavorable : elle romprait la symétrie de la l. 484.

## 2. L'effet sur la ligne de l'avis du cercle

**La règle de la ligne que je recommande : elle suit le mot écrit sous le trait, et rien d'autre.** Elle ne peut donc jamais le contredire.
- Le mot contient Neutre (« Neutre », « entre Défavorable et Neutre », « entre Neutre et Favorable ») : « Ton cercle, lui, était partagé. », quel que soit le vote.
- Le mot est du côté favorable, sans Neutre : « aussi » ou « lui » … « l'aurait adopté », selon le vote.
- Le mot est du côté défavorable, sans Neutre : « aussi » ou « lui » … « l'aurait rejeté », selon le vote.
- En valeurs, pour le code : m inférieur à 3/8, côté rejeté ; m de 3/8 à 5/8, partagé ; m supérieur à 5/8, côté adopté.

**Ce qui change par rapport à aujourd'hui.**
- Avec A ou B, seulement deux paires : Très défavorable et Neutre passe de « partagé » à « rejeté » ; Neutre et Très favorable passe de « partagé » à « adopté ». Toutes les autres lignes restent les mêmes, nombre impair compris.
- Avec C, s'y ajoutent les quatre paires où le milieu tombe à côté de Neutre (D et N, N et F, TD et F, D et TF), qui prennent un côté.

**Les fréquences de la l. 60** (aujourd'hui : « partagé » quatre fois sur dix, « adopté » et « rejeté » chacun un peu plus d'une fois sur quatre) :
- **A ou B : « partagé » perd environ 2 points**, entre 1 et 4. Il est donc à environ 38 %. « Adopté » et « rejeté » gagnent chacun environ 1 point. À l'arrondi, les mots de la l. 60 restent vrais.
- **C : « partagé » perd 17 à 19 points**, et tombe à environ un soir sur quatre ou cinq. « Adopté » et « rejeté » passent chacun à un peu plus d'une fois sur trois. La l. 60 devrait changer.
- Dans un cercle de trois, rien ne change. Dans un cercle de quatre, l'effet est plus fort que dans un cercle de cinq.

**Comment j'obtiens ces chiffres.** C'est un modèle simple, pas la simulation d'octobre, qui est hors du dépôt et que je n'ai pas relancée.
- **Le cercle.** Cinq membres. Chacun répond un soir donné avec une probabilité de 0,76, ce qui redonne les 91 % de soirs avec un avis (l. 88). Les réponses sont indépendantes.
- **Les réponses.** Neutre fait 18 %, ce qui redonne les 0,6 % et 0,2 % de cercles tout neutres de la l. 244. Chaque côté fait 41 %, dont « Très » entre 10 et 20 %. Cette dernière part est une hypothèse : les sources ne la donnent pas.
- **La base du modèle.** Il donne « partagé » à 44 % au lieu de 40 % : assez pour un ordre de grandeur, pas pour écrire un chiffre dans le document.
- **Les soirs à quatre réponses** font 44 % des soirs avec un avis. Parmi eux, avec 15 % de « Très » par côté :
  - les deux du milieu sont égales dans 37 % des cas ;
  - voisines dans 42 % ;
  - avec un niveau exactement au milieu dans 18 % : D et F 13 %, TD et N ou N et TF 5 % ;
  - avec un écart de 3 dans 4 % ;
  - TD et TF dans 0,3 %.
- **Deux chiffres dérivés.** « Entre » s'écrit environ un soir avec avis sur cinq avec A, contre un peu plus d'un sur quatre aujourd'hui. « Neutre » s'écrit alors que personne n'a répondu Neutre environ un soir sur dix-sept.

## 3. Ce qui bouge ailleurs (lettre pour A)

**L. 236, le milieu.**
- Actuel : « … Si n est pair, on prend les deux du milieu : égales, le trait tombe dans leur morceau, et cette mention s'écrit dessous ; différentes, il tombe entre leurs deux morceaux, et on écrit « entre … et … » (D-130 point 1) ; »
- Nouveau (toute la puce) :
```
  - on range les n réponses de TD à TF, dans l'ordre de la barre, et on prend la valeur du milieu m, avec les valeurs de la règle 7 (0, 1/4, 1/2, 3/4, 1) : si n est impair, celle de rang (n + 1)/2 ; si n est pair, la moyenne des deux du milieu, comme le m de la règle 8. Le trait tombe dans le morceau du milieu, ou entre les morceaux des deux du milieu quand elles diffèrent. Dessous s'écrit le niveau qui vaut m ; si m tombe à mi-chemin entre deux niveaux voisins, on écrit « entre … et … » avec ces deux-là (D-130 point 1 ; D-133). Ainsi Défavorable et Favorable donnent « Neutre » ; Très défavorable et Neutre, « Défavorable » ; Neutre et Favorable, « entre Neutre et Favorable ». Les dix cas sont dans le tableau qui suit la règle ;
```

**L. 237 à 240, la ligne.** La l. 241, sur le vote affiché, ne change pas.
```
  - la ligne suit le mot sous le trait, et le vote de l'Assemblée sur ce texte, révélé avec elle (D-130 point 3 ; D-133) :
    - du côté favorable, sans Neutre (« Favorable », « Très favorable », « entre Favorable et Très favorable ») : « Ton cercle aussi l'aurait adopté. » si l'Assemblée l'a adopté ; « Ton cercle, lui, l'aurait adopté. » si elle l'a rejeté ;
    - du côté défavorable, sans Neutre (« Défavorable », « Très défavorable », « entre Très défavorable et Défavorable ») : « Ton cercle aussi l'aurait rejeté. » si l'Assemblée l'a rejeté ; « Ton cercle, lui, l'aurait rejeté. » si elle l'a adopté ;
    - avec Neutre (« Neutre », « entre Défavorable et Neutre », « entre Neutre et Favorable ») : « Ton cercle, lui, était partagé. », quel que soit le vote ;
```

**Après la l. 246, à la fin de la règle 10 : le tableau des dix paires**, qui sert de corrigé au code.
```
*Les dix paires du milieu, quand n est pair et qu'elles diffèrent (D-133). « Rejeté » et « adopté » prennent « aussi » ou « lui » selon le vote.*

| Les deux du milieu | m | Sous le trait | Ligne |
|---|---|---|---|
| TD et D | 1/8 | « entre Très défavorable et Défavorable » | rejeté |
| D et N | 3/8 | « entre Défavorable et Neutre » | partagé |
| N et F | 5/8 | « entre Neutre et Favorable » | partagé |
| F et TF | 7/8 | « entre Favorable et Très favorable » | adopté |
| TD et N | 1/4 | « Défavorable » | rejeté |
| D et F | 1/2 | « Neutre » | partagé |
| N et TF | 3/4 | « Favorable » | adopté |
| TD et F | 3/8 | « entre Défavorable et Neutre » | partagé |
| D et TF | 5/8 | « entre Neutre et Favorable » | partagé |
| TD et TF | 1/2 | « Neutre » | partagé |
```

**L. 620, l'exemple C.** Avec A, la ligne ne change pas ; seul le mot s'ajoute.
- Actuel : « … les deux du milieu sont D et N, et le trait tombe entre leurs morceaux. Leurs côtés diffèrent : « Ton cercle, lui, était partagé. », quel que soit le vote (l'Assemblée a rejeté C). »
- Nouveau :
```
- **Avis du cercle sur C** : quatre réponses, D, D, N, F. Nombre pair : les deux du milieu sont D et N, voisines ; le trait tombe entre leurs morceaux, et on écrit « entre Défavorable et Neutre ». Le mot contient Neutre : « Ton cercle, lui, était partagé. », quel que soit le vote (l'Assemblée a rejeté C).
```
- Avec B : « on écrit « Neutre » », et la ligne est la même.
- Avec C : « on écrit « Défavorable ». L'Assemblée a rejeté C : « Ton cercle aussi l'aurait rejeté. » ». La l. 245 doit alors suivre.
- Les autres exemples ne bougent pas. A, B, D, E et F ont un nombre impair de réponses. G (D, F, F, F) a ses deux du milieu égales. La vidéo de D-133 point 3 a Favorable et Favorable au milieu : elle ne bouge pas non plus.

**L. 245, la liste des exemples.**
- J3 devient : « J3 (nombre pair, deux réponses voisines, « entre Défavorable et Neutre », « partagé », quel que soit le vote) ».
- Phrase à ajouter : « Aucune journée ne montre un niveau exactement au milieu des deux du milieu : le tableau des dix paires en tient lieu. »

**L. 233 et l. 246, les sources.**
- L. 233 : ajouter « ; mot du milieu : D-133 ».
- L. 246 : remplacer « le trait et « entre … et … », D-128 et D-130 point 1 » par « le trait, D-128 et D-130 point 1 ; le mot du milieu et « entre » réservé à deux voisins, D-133 ».

**L. 484, la symétrie : aucun changement.** Les trois options sont symétriques : chaque paire et son miroir donnent des mots et des côtés miroirs. Seules les proportions bougent, et cette ligne n'en donne pas.

**Restent vraies telles quelles :**
- l. 244 : un cercle tout neutre donne toujours Neutre, et les 0,6 % et 0,2 % ne bougent pas ;
- l. 235, l. 242 et l. 243 ;
- l. 269 : les « textes partagés » du Pont ont leur propre définition, qui ne bouge pas.

**VoiceOver.** Les trois formules restent : « Toutes les réponses », « À parts égales », « Le plus souvent ». Elles décrivent les parts, pas le milieu. Seul « Au milieu du cercle : … » prend le mot écrit sous le trait, quel qu'il soit.
- L'exemple de la l. 37 du rapport d'UX devient : « Au milieu du cercle : Neutre. À parts égales : Défavorable et Favorable. Aucune réponse : Très défavorable, Neutre, Très favorable. »
- On y entend « Neutre » deux fois, comme milieu puis comme réponse absente. C'est à signaler à UX.

**Ligne d'état à ajouter**, sur le modèle de la l. 9 :
```
*État, 24 décembre 2026 : règle 10, le mot sous le trait (D-133, décidé par le porteur). Avec un nombre pair de réponses, le niveau exactement au milieu des deux du milieu s'écrit ; sinon « entre », avec deux niveaux voisins seulement. La ligne suit ce mot : elle passe de « partagé » à un côté pour Très défavorable et Neutre, et pour Neutre et Très favorable. Exemple C et tableau des dix paires à jour. Les fréquences de la section 1 n'ont pas été recalculées. Report dans `docs/produit.md` : à faire.*
```
Cette lettre est à ajuster selon les réponses du porteur.

## 4. La question au porteur

Avant le QCM, le message doit dire trois choses :
- le principe décidé, avec Défavorable et Favorable qui donnent Neutre ;
- que Très défavorable et Très favorable donnent Neutre aussi ;
- que la phrase sous la barre suivra toujours le mot.

**Question 1. En-tête : « Milieu exact ».**
Deux réponses au milieu du cercle : Très défavorable et Neutre. Défavorable est juste entre les deux. Qu'écrit-on sous le trait ?
- **« Défavorable » (Recommandé)** : c'est votre règle, le niveau du milieu. La phrase dit alors que le cercle « l'aurait rejeté », et non plus qu'il était partagé.
- **« entre Très défavorable et Neutre »** : la phrase reste « partagé », comme aujourd'hui. Mais on écrit « entre » alors qu'un niveau est au milieu, le cas qui vous a gêné.

**Question 2. En-tête : « Voisines ».**
Deux réponses voisines au milieu : Neutre et Favorable. Aucun niveau n'est entre elles. Qu'écrit-on sous le trait ?
- **« entre Neutre et Favorable » (Recommandé)** : c'est exact, et la phrase reste « partagé ». « Entre » ne réunit plus que deux voisins, jamais Défavorable et Favorable.
- **« Neutre »** : toujours un seul mot, le plus prudent. Mais la moitié du cercle était favorable, et le mot ne le dit pas.
- **« Favorable »** : un seul mot, et un cercle qui penche plus souvent : « partagé » passe de quatre soirs sur dix à environ un sur quatre. Mais un cercle à moitié neutre « l'aurait adopté ».

La réponse à la question 2 règle aussi le cas Très défavorable et Favorable, comme le montre le tableau de la partie 1.

## Décisions touchées

- **D-133 point 1** est appliqué. La question 1 confirme la lecture de l'équipe.
- **D-130 point 1** : A le change pour l'écart de 3, où l'on écrit « entre Défavorable et Neutre » au lieu de « entre Très défavorable et Favorable ». B et C suppriment le « entre » tout à fait. Les deux cas sont dits au porteur dans la question 2.
- **La ligne de la règle 10** (D-052 point 1, D-130 point 3) change pour deux paires, et pour quatre de plus avec C. Une règle du jeu revient au porteur, d'où le QCM.
- **La lecture vocale** (D-130 point 5) : la lettre du milieu suit le mot ; les formules ne changent pas.
- **La l. 484 et la vidéo de D-133 point 3** restent intactes.

## Limites

- **Les fréquences sont celles d'un modèle**, pas de la simulation d'octobre. Le modèle suppose des réponses indépendantes, et la part de « Très » est supposée. Les vrais cercles sont sans doute plus homogènes (l. 918), donc avec moins de paires différentes au milieu et des effets plus faibles. Il faut relancer la simulation avant d'écrire un chiffre dans la section 1.
- **Le mot peut nommer un niveau absent de la barre.** « Neutre » pour Défavorable et Favorable (environ un soir sur dix-sept), ou « entre Défavorable et Neutre » pour Très défavorable et Favorable (environ un soir sur soixante) : ni la barre ni la légende ne montrent ce niveau. C'est à UX de voir l'affichage. À tester avec de vraies personnes :
  - « Il est écrit Neutre, mais personne n'a répondu Neutre : tu comprends quoi ? »
  - « « entre Neutre et Favorable », pour toi, le cercle penche ou il est partagé ? »
- **La formule par m est ma proposition de lettre.** Back-end la confirmera pour le code. Les tests doivent couvrir les dix paires.
- **Lectures limitées.** Je n'ai lu ni D-025, ni D-110, ni `docs/produit.md`. Le report dans `produit.md` est à faire.
