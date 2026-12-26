<!-- Rapport du Vérificateur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# D-164, les textes : le rapport du Vérificateur

**VERDICT : OK avec corrections.** L'entrée est fidèle aux deux avis et le nouveau seuil se défend, mais la définition de l'écart au point 5 est ambiguë sur l'arrondi, et selon l'arrondi choisi la condition du point 4 peut être « confirmée » à tort.

**NOTE DE CLARTÉ : 7/10.** Dense mais lisible ; trois mots servent avant d'être définis (« texte sauté », « écart », « rien ne change ») et il manque la liste de ce qui reste ouvert.

Livrable relu : `docs/decisions.md`, lignes 3976 à 3992. Sources : `docs/etape-6/rapports/textes-trois-lectures-game-design.md` (avis 1) et `docs/etape-6/rapports/textes-vieillissement-titre-game-design.md` (avis 2).

## 1. Exactitude contre les deux avis

Aucune phrase de l'entrée ne contredit les avis. La ligne au porteur (point 6) est reprise mot pour mot.

**Ce qui manque :**

- **Point 1, troisième lecture : le texte sauté est-il jugé ?** L'entrée dit « il n'est pas exempté », puis « il ne compte dans aucune fenêtre des formes ». Or la première lecture dit qu'un texte qui n'entre dans aucun compte d'une forme n'est pas jugé pour elle. Les deux phrases se contredisent en apparence, et Back-end ne saura pas s'il doit lancer le jugement d'entrée. L'avis 1 (section 4) tranche de fait : « n'importe quel texte valide peut remplir le rang sauté ». C'est ma lecture de cet avis, à faire confirmer par Game design en une ligne.
- **Point 1 : l'essai ajouté par Game design** (avis 1, section 5) n'y est pas. Il demande deux passes avec deux textes sautés de côtés opposés, et le même verdict au rang 33. C'est la seule preuve que le texte sauté ne compte plus.
- **Point 1 : l'écart de lettre sur D-028** (avis 1, section 4) n'y est pas. D-028 dit « textes servis », le serveur y compte le texte sauté. Game design l'a signalé et le renvoie au porteur s'il fallait trancher.
- **Point 1 : la règle de `produit.md`** est précisée par la règle du texte sauté (avis 1, « à ratifier »). L'entrée ne la cite pas.
- **Point 3 : deux éléments de la garde** (avis 2, section 3). Le blocage de l'outil ne doit pas retarder le retrait. Le texte qui remplace est une entrée.
- **Point 4 : l'objet.** Le titre du point annonce « le titre et l'objet », le corps ne parle que du titre. L'avis 2 accepte les deux.
- **Point 5 : trois précisions de l'avis 2.**
  - La mesure se fait « sans texte nouveau ».
  - Elle ne se fait plus seulement au-delà du jour 57.
  - Si le seuil est atteint, Contenu revient vers Game design. L'entrée change le seuil sans redire ce qu'il déclenche.
- **Ce qui reste ouvert pour Back-end** (avis 2, limites) : comment le serveur distingue un texte servi d'un texte sauté ; comment le registre inscrit les deux dispenses ; si la version en ligne porte tout le lot accepté.

**En trop :** rien.

## 2. Décisions modifiées

Elles sont dites, sauf trois renvois à ajouter :

- Le point 2 précise D-155 point 1, et son troisième tiret précise D-162 point 2.
- Le point 3 précise la lettre de D-155 point 1 (« tout retrait […] repasse par Game design ») pour le retrait d'erreur.
- Le point 5 modifie aussi le moment de la mesure fixé par D-159 point 1.

La délégation tient : D-159 point 1 était lui-même décidé par délégation, D-162 point 3 renvoie le vieillissement à Game design, et rien ne relève de D-102 point 3.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges

Rien à signaler : aucune opinion n'est rattachée à une personne, aucune donnée de joueur n'est touchée.

## 5. Sur-promesses, et le point 5 recalculé

**La définition.** Lue avec « compter en entiers » de D-155 point 1 et les exemples de l'avis 2, elle donne ceci. Soit n les textes qui portent la forme dans la fenêtre, et k ceux du côté le moins nombreux. Le minimum exigé est le tiers de n arrondi au-dessus. L'écart est ce minimum moins k.

| Cas | Minimum | Écart | Ancien seuil | Nouveau seuil |
|---|---|---|---|---|
| un sur cinq | 2 | 1 | ne prend pas (20 % n'est pas « moins de ») | ne prend pas |
| un sur six | 2 | 1 | **prend** | **ne prend pas** |
| zéro sur trois | 1 | 1 | ne prend pas (moins de quatre textes) | ne prend pas |
| zéro sur quatre | 2 | 2 | prend | prend |
| deux sur dix | 4 | 2 | ne prend pas | prend |
| trois sur douze | 4 | 1 | ne prend pas | ne prend pas |

Les quatre cas mesurés et les deux contre-exemples de l'avis 2 sont justes.

**Fenêtres de 3 à 20 textes.** Le nouveau seuil se déclenche quand k vaut au plus :

| n | k au plus |
|---|---|
| 3 | jamais |
| 4 à 6 | 0 |
| 7 à 9 | 1 |
| 10 à 12 | 2 |
| 13 à 15 | 3 |
| 16 à 18 | 4 |
| 19 et 20 | 5 |

L'ancien seuil se déclenchait pour k = 0 de 4 à 5 textes, k au plus 1 de 6 à 10, au plus 2 de 11 à 15, au plus 3 de 16 à 20.

**Le cas où l'ancien protégeait et le nouveau non : un sur six, et lui seul.** La preuve vaut pour toute taille : l'ancien prend si 5k < n, le nouveau laisse passer si n ≤ 3k + 3, donc k = 1 et n = 6. C'est exactement le point mesuré pour le titre. Partout ailleurs le nouveau seuil prend au moins autant, et davantage dans ces cas : deux sur dix, trois sur treize à quinze, quatre sur seize à dix-huit, cinq sur dix-neuf et vingt.

« Il est plus strict ailleurs » est donc exact. Mais l'entrée doit dire que le seul relâchement tombe sur le point qu'on accepte.

**La définition n'est pas sans ambiguïté telle qu'écrite.** Deux trous :

- **L'arrondi.** « Atteindre le tiers » ne dit pas dans quel sens on arrondit. Arrondi au-dessous, un sur cinq donne 0 au lieu de 1, deux sur dix donne 1 au lieu de 2, et un sur sept donne 1 au lieu de 2. Ce dernier cas est celui où Game design dit que son acceptation tombe (avis 2, limites). Contenu pourrait donc confirmer la condition du point 4 à tort.
- **Le tiers de quoi.** Il faut dire : des textes qui portent la forme dans la fenêtre.

« Placer de l'autre côté » est clair et ne doit pas bouger. Compté en textes à ajouter, un sur cinq donnerait 1 et un sur six donnerait 2. C'est ce choix qui fait passer le titre. Je le tiens pour juste : le déplacement compte les fois où le joueur devine au-delà de ce que la règle permet (quatre sur cinq contre trois permis, cinq sur six contre quatre permis).

**Deux remarques mineures :**

- La clause « au moins trois textes portent la forme » ne retire rien : un écart de deux suppose déjà quatre textes. Elle peut rester, pour l'alignement avec `produit.md`.
- « Il a reçu une relecture dédiée de Cohérence et du Vérificateur » est écrit avant les relectures. À remplacer par les verdicts.

## 6. Clarté pour un agent neuf

- « Texte sauté » sert au point 1 et n'est défini qu'au point 2.
- « Écart » sert au point 4 et n'est défini qu'au point 5.
- « Rien ne change » (point 1) ne dit pas que le texte sauté continue d'y compter.
- Il n'y a pas de point « Reste ouvert », alors que D-158 et D-159 en ont un.

## 7. Format, et « aucun chiffre, aucun côté, aucune issue »

Aucune issue d'un jour, aucun compte mesuré en chiffres, aucun numéro de fiche. Les « 14 lignes » et « T46 » des avis ont bien été retirés.

Trois écarts à la phrase du préambule (« les chiffres et les côtés restent dans les rapports ») :

- **Point 5 : « Moins d'un adopté sur cinq, avec au moins quatre textes »** nomme un côté et un rapport. C'est une reprise de D-159 point 1, déjà au journal, mais la citation est inutile.
- **Point 4 : « une fois de plus en quatre semaines »** donne en mots la valeur mesurée de l'écart. La condition qui suit (« deux textes ou plus ») suffit.
- **Point 4 nomme la forme la plus basse** (le titre). Aucun côté n'est dit. Je le laisse : sans cela le point ne dit plus rien. La ligne au porteur, elle, ne nomme ni forme ni côté.

## 8. Niveau d'exigence

Le circuit est respecté : les deux avis sont de Game design, sur des rapports de Back-end et de Contenu.

Le geste qui change la mesure au moment où un chiffre la franchit est avoué dans l'entrée, ce qui est la bonne tenue. Un expert le signerait à deux conditions : la définition fermée sur l'arrondi, et le seul relâchement nommé.

Limite que l'entrée pourrait garder en une ligne (avis 2, limites) : la tolérance vaut forme par forme, et rien ne contrôle les trois formes ensemble.

## CORRECTIONS PROPOSÉES

**C1 (point 5, bloquante).** Remplacer « L'écart est le nombre de textes du côté en excès qu'il faudrait placer de l'autre côté pour atteindre le tiers de chaque côté. » par :

> L'écart d'une fenêtre, pour une forme, se compte ainsi. On prend les textes qui portent la forme dans la fenêtre. Le minimum exigé de chaque côté est le tiers de leur nombre, arrondi à l'entier supérieur (un tiers exact suffit, D-155 point 1 : trois pour neuf, quatre pour dix). L'écart est ce minimum moins le nombre de textes du côté le moins nombreux, et zéro si le minimum est atteint. C'est le nombre de textes du côté en excès qu'il faudrait faire passer de l'autre côté, à nombre de textes égal ; ce n'est pas le nombre de textes qu'il faudrait ajouter.

**C2 (point 5).** Remplacer « "Moins d'un adopté sur cinq, avec au moins quatre textes" devient "un écart de deux textes ou plus, dans une fenêtre où au moins trois textes portent la forme". » par :

> Le seuil de D-159 point 1, compté en pourcentage, est remplacé par un seuil compté en textes : Contenu revient vers Game design si une fenêtre a un écart de deux textes ou plus pour une forme (ce qui suppose au moins quatre textes qui la portent).

**C3 (point 5).** Remplacer « La mesure se fait à chaque lot qui ajoute des jours, sur les fenêtres qui finissent dans les 27 jours après le dernier jour écrit. » par :

> La mesure se fait à chaque lot qui ajoute des jours, et non plus seulement au-delà du jour 57, sur les fenêtres qui finissent dans les 27 jours après le dernier jour écrit, sans texte nouveau.

**C4 (point 5, dernière phrase).** Remplacer « Ce changement de mesure arrive au moment où un chiffre franchit l'ancienne ; il est plus strict ailleurs, et il a reçu une relecture dédiée de Cohérence et du Vérificateur. » par :

> Ce changement de mesure arrive au moment où un chiffre franchit l'ancienne. Le Vérificateur a refait le calcul pour toute taille de fenêtre : le nouveau seuil prend tout ce que prenait l'ancien, et davantage, à une exception près, qui est le point mesuré ici pour le titre et accepté au point 4. Relu à part par Cohérence (« … », `…`) et le Vérificateur (« OK avec corrections », `…`).

**C5 (point 1, troisième tiret).** Remplacer « Un texte sauté n'a jamais été servi : il n'est pas exempté, et il ne compte dans aucune fenêtre des formes (sa fenêtre compte un texte de moins). » par :

> Un texte sauté (un texte nouveau placé à un jour déjà ouvert, que personne ne lira) n'a jamais été servi : cette exemption ne le couvre pas. Mais il ne compte dans aucune fenêtre des formes (sa fenêtre compte un texte de moins) : aucune forme ne le bloque, et il n'ouvre ni ne ferme l'entrée d'aucun autre texte (lecture de l'avis de Game design, section 4, à confirmer par lui). Les autres règles le jugent comme tout texte. Précise la règle « Une forme n'annonce jamais le vote » de `produit.md`, dont elle suit la lettre (« sur le lot servi »).

**C6 (point 1, fin du troisième tiret).** Remplacer « Pour les règles jugées sur le lot entier (D-028, les tensions, les commissions), rien ne change. » par :

> Pour les règles jugées sur le lot entier (D-028, les tensions, les commissions), rien ne change : le texte sauté y compte toujours, sinon une fenêtre passée sortie de ses bornes bloquerait le lot pour de bon. D-028 dit « textes servis » : cet écart de lettre existait déjà, et le trancher reviendrait au porteur. L'essai du jour sauté (D-162 point 3) gagne une vérification : deux passes, avec deux textes sautés de côtés opposés ; le verdict du texte suivant doit être le même.

**C7 (point 2, titre).** Remplacer « **Trois écarts de lecture entre Back-end et Contenu.** » par :

> **Trois écarts de lecture entre Back-end et Contenu (précise D-155 point 1 ; le troisième précise D-162 point 2).**

**C8 (point 3).** Remplacer « Un retrait pour une erreur de fond n'attend jamais cet avis : Game design relit après coup les fenêtres touchées. » par :

> Un retrait pour une erreur de fond n'attend jamais cet avis, et le blocage de l'outil ne doit pas le retarder (précise D-155 point 1) : Game design relit après coup les fenêtres touchées. Le texte qui le remplace est une entrée.

**C9 (point 4).** Remplacer « compté en textes, c'est le même écart : le joueur devine juste une fois de plus en quatre semaines que la règle ne le permet. Il est accepté pour ce creux seulement » par :

> compté en textes (l'écart, défini au point 5), c'est le même que pour la phrase, et l'objet y est aussi. Les deux sont acceptés, pour ce creux seulement

**C10 (nouveau point, avant « Tiennent »).** Ajouter :

> **Reste ouvert.** Back-end dit comment le serveur distingue un texte servi d'un texte sauté, comment le registre inscrit les deux dispenses sans rejuger, et si la version en ligne porte tout le lot accepté. Contenu répond à la condition du point 4, par oui ou par non, sans issue. La règle juge chaque forme seule : ce que le joueur perçoit quand les trois formes vont ensemble n'est pas contrôlé (limite connue).

**C11 (préambule).** Après la phrase sur les rapports, ajouter la mention des relectures, comme dans D-159 : « Relu par Cohérence (« … », `…`) et le Vérificateur (« OK avec corrections », `…`). »

## CE QUI EST CORRECT

- Les trois lectures du point 1, dont la formule « quel que soit leur rang ».
- Les trois écarts du point 2, phrase par phrase.
- « Plus strict ailleurs » et « placer de l'autre côté ».
- La condition du point 4 et son renvoi avant toute mise en ligne.
- La ligne au porteur du point 6, son moment et son attente du oui de Contenu.
- Le point 7.
- Le retrait des chiffres mesurés, des numéros de fiche et de toute issue.

## Décisions antérieures touchées par ce rapport

Aucune. Les corrections ajoutent des renvois (D-155 point 1, D-159 point 1, D-162 points 2 et 3, D-028, la règle de `produit.md`) sans changer le fond de l'entrée.

## Limites

- **Lecture partielle, faute de temps.** Je n'ai lu en entier ni le journal, ni `docs/projet.md`, ni `docs/vision.md`. J'ai lu D-028, D-102, D-155 point 1, D-157 à D-164, et la règle de `docs/produit.md` (ligne 150).
- **Je n'ai ouvert ni le rapport de Contenu ni celui de Back-end.** Je ne peux donc pas dire si « un sur six » est bien un adopté pour six textes, ni confirmer que l'objet reste au niveau de la phrase. La correction C9 reprend l'avis 2 sur ce point.
- **C5 repose sur ma lecture de l'avis 1, section 4.** Si Game design veut qu'un texte sauté soit jugé pour les formes comme s'il comptait, la phrase est à réécrire par lui.
- **Mon calcul suppose l'arrondi au-dessus**, déduit de D-155 point 1 et des exemples de l'avis 2. Si Contenu a mesuré autrement, sa confirmation est à refaire.
- **Le jugement « le déplacement est la bonne mesure » est un raisonnement, pas un essai.** Les trois questions de Game design aux joueurs (avis 2, limites) restent le seul vrai test.
- **Second regard, pas regard indépendant** : je partage une partie des angles morts des auteurs.
- Je n'ai rien écrit dans le dépôt.
