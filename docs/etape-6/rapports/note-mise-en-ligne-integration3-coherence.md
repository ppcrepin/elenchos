<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La note de mise en ligne pour l'intégration 3 : le rapport de Cohérence

Livrable relu : `docs/etape-6/sortie/note-mise-en-ligne.md`.
Source relue : `docs/etape-6/rapports/note-mise-en-ligne-integration3-backend.md`.
Journal : `docs/decisions.md` (D-048, D-102, D-117 point 8, D-119 point 2, D-120 point 2, D-121, D-126 points 1 et 5, D-127, D-129, D-138, D-139).

## VERDICT

**Compatible avec réserves.** Le fond tient et aucune décision du porteur n'est renversée. Quatre choses sont à régler avant que la note parte :

1. **Une entrée au journal manque.** La note change la lettre de décisions prises par délégation, et seuls ses renvois le disent.
2. **« Comme le dit la quatrième règle » est inexact.** La lettre de cette règle ne couvre pas cette version.
3. **Trois contradictions internes** : le signe de la panne, le filtre du geste 1, le geste 2.
4. **Deux demandes ouvertes** (« écrivez-nous ce que vous lisez ») sont à borner, pour D-048 et D-120 point 2.

## DÉCISIONS MODIFIÉES

### 1. D-119 point 2 a et 2 b : signalé dans les renvois, permis, mais sans entrée au journal

- **Ce qui change.**
  - 2 a : « la version d'avant (`38fffe7`) » devient `077b7c0`.
  - 2 b : « la coupure ne tient plus : un jeu coupé se rouvre, et le lien ne coupe plus rien. Pour couper, il reste la mise à zéro du serveur, avec nous. » devient « la coupure tient : un jeu coupé reste coupé, et le lien coupe encore, s'il existe. »
  - « s'il va au bout » disparaît de la troisième puce. D-126 point 1 a le gardait : « C'est la lettre de D-119 point 2 b. »
- **Permis ?** Oui. D-119 est « décidé par délégation, renversable ». Sa lettre décrivait un fait de `38fffe7`, devenu faux pour `077b7c0` (D-129 point 1). Le fond tient : le titre de la règle 1, « jamais entre 17h30 et 18h30 », l'ordre de D-126 point 1 a, D-125 point 1 (décision du porteur), la puce de la fuite de D-126 point 1 c, mot pour mot.
- **Dit ?** À moitié. Les renvois le disent (l. 106). Mais D-102 point 1 demande trois choses : une entrée au journal, le circuit, et une ligne au porteur après coup. Un renvoi de fin de note ne remplace pas l'entrée.
- **D-126 point 1 est-il contredit ?** Oui, dans sa lettre : « **Modifie** : aucune décision. La lettre de D-119 points 2 a à 2 e tient, mot pour mot. » Cette phrase ne vaut plus que pour 2 c.

### 2. D-119 point 2 d et 2 e, D-126 point 1 b : non signalé

Ni Back-end ni les renvois ne les nomment.

- **2 d et D-126 point 1 b** (« elle peut ne pas suivre », mot pour mot, dans la puce « Les pages déjà ouvertes dans Chrome »). La puce est remplacée en entier, et la phrase disparaît. Back-end donne sa raison (son point 10) : les pages ouvertes sont déjà celles de `077b7c0`. Il précise : « Lu dans le journal des décisions, pas revérifié dans le code. »
- **2 e** (« le jeu peut alors ne pas s'afficher »). La note dit : « une page Chrome qui s'ouvre peut prendre un morceau de chaque version, et ne pas s'afficher ». La lettre change, le fond tient.
- **2 c** tient, mot pour mot (l. 37).

### 3. La puce « Une ligne tapée chez Scalingo ignore la coupure » : retirée sans le dire

- Back-end : « n'est pas fausse […] Je ne la reprends pas », et il ne l'a pas revérifiée.
- C'est un avertissement vrai qui disparaît. La note ne le dit nulle part.
- **Correction proposée** : la remettre telle qu'elle était, dans « Cette mise en ligne ». À défaut, dire son retrait et sa raison dans l'entrée au journal.

### 4. L'entrée à inscrire

Au prochain numéro libre (le dernier lu est D-139), « décidé par délégation (D-102 point 1), renversable ». Texte proposé :

> **La note de mise en ligne suit la version en ligne (`077b7c0`), qui connaît la coupure.**
> - **Modifie la lettre de D-119 point 2 a** : « la version d'avant (`38fffe7`) » devient « (`077b7c0`) ».
> - **Modifie la lettre de D-119 point 2 b** : la troisième puce de la règle 1 devient « Sachez qu'après ce retour, la coupure tient : un jeu coupé reste coupé, et le lien coupe encore, s'il existe. » « s'il va au bout » part avec elle.
> - **D-119 point 2 d et D-126 point 1 b sont sans objet** pour cette mise en ligne : la puce est remplacée. **D-119 point 2 e** : lettre retouchée, fond gardé.
> - **D-126 point 1** : « La lettre de D-119 points 2 a à 2 e tient, mot pour mot » ne vaut plus que pour 2 c.
> - **Tiennent** : le titre de la règle 1 ; l'ordre de D-126 point 1 a ; la puce de la fuite (D-126 point 1 c) ; D-125 point 1 ; D-102 point 2.
> - **La fenêtre du dimanche 18h au lundi 18h vaut pour l'intégration 3, par sa raison** (voir l'écart 5 ci-dessous).
> - Source : l'avis de Back-end. Lu dans le code, pas joué.
> - Dit au porteur après coup, en une ligne : « La note de mise en ligne est à jour : la version d'aujourd'hui sait déjà couper le jeu, donc un retour en arrière ne rouvre plus un jeu coupé. »

La ligne après coup peut aller dans l'annonce, puisque la note y est jointe.

## LA RÈGLE 4 ET LE DIMANCHE

### 5. « Comme le dit la quatrième règle » : inexact

- **La note, l. 51** : « Ni du dimanche 18h au lundi 18h, comme le dit la quatrième règle, plus bas. »
- **La note, règle 4** : « Une version qui change le calcul du portrait […] Exemple d'une telle version : elle change un seuil ».
- **D-126 point 5 e** : « Une mise en ligne dont le code change le calcul du portrait (un seuil, une constante) ne part pas du dimanche 18h au lundi 18h. »
- **Back-end** : « Aucun seuil ne change. Ni aucune constante, ni le calcul des curseurs de Moi. » Il conclut : « La règle tient donc par sa raison », « pas pour la raison de son exemple ».
- **Mon jugement.**
  - La raison donnée dans la note (l. 52) est fidèle au fond de D-126 point 5 e : « Le même dimanche, seule la première lecture annonce une tension ». Elle l'est aussi à D-122 point 2 et à D-138.
  - Mais la lettre de la règle 4 ne dit pas cela. C'est une extension de la règle, pas son application. Le porteur lira « change le calcul du portrait », puis un « pourquoi » qui parle d'autre chose.
  - L'extension est permise : elle est plus stricte, c'est une règle que l'équipe se donne, et le porteur peut la lever. Elle restreint D-075 point 2 une fois de plus. Elle doit donc être dite dans l'entrée au journal.
- **Texte proposé, l. 51** : « Ni du dimanche 18h au lundi 18h : la quatrième règle, plus bas, ne vise pas cette version à la lettre, mais sa raison vaut ici. »
- **Texte proposé, règle 4, une puce de plus** : « Nous l'appliquons aussi à la première version qui montre la phrase de la semaine : celle de cette mise en ligne. »

### 6. L'annonce et la note ne donnent pas la même raison

- **Le jet d'annonce** (`docs/etape-6/rapports/annonce-integration3-jet2-ux.md`, l. 92) : « cette version change le calcul du portrait. »
- **Back-end** : aucun seuil, aucune constante ne change.
- La note est jointe à l'annonce : le porteur lirait deux raisons. **Correction proposée dans l'annonce** : « cette version est la première à montrer la phrase de la semaine. » Je n'ai pas relu l'annonce en entier : à vérifier sur sa dernière version.

### 7. « Elle ne vous demande aucun geste » contre « Mettez en ligne… »

- **Règle 4** : « elle ne vous demande aucun geste » (dit ainsi au porteur, D-126, précision du 24 au soir).
- **« Le moment »** : « Mettez en ligne […] Ni du dimanche 18h au lundi 18h ». L'impératif fait de la fenêtre une consigne au porteur.
- **Texte proposé**, après la phrase de l'écart 5 : « Dans ces heures, nous ne vous proposerons pas cette version. »

## LES CERCLES VIDES

**Fidèle** à D-121 point 2, à D-139 point 4, à D-048 et à D-120 point 2.

- **D-121**, « Ce qui en découle » : l'effacement « s'allume avec » la mise en ligne de « Quitter ». Les trois interrupteurs sont allumés d'après `integration3-partie3-textes-coherence.md` (l. 14). Ce sont des constantes du code, pas des réglages de Scalingo : la note a raison de ne demander aucun geste.
- **D-117 point 8** : la passe du nettoyage efface « tout cercle sans membre, même resté vide avant ce lot : un effacement pour de bon de plus, sous D-102 point 3 ». La note le dit (l. 76). Le jet d'annonce le porte (« Votre « allez-y » vaudra aussi pour cet effacement »). La condition est tenue si cette phrase reste dans l'annonce finale.
- **Le nombre.** « Ce nombre est pour vous seul. Ne nous l'envoyez pas, même 0 : nous ne lisons aucun chiffre de la vraie base. » Fidèle à D-120 point 2 : « « 1 cercle effacé » désigne quelqu'un ».
- « Écrivez-nous le seul mot qui suit `"erreur":` » : fidèle (un code d'erreur se transmet, D-120 point 2).

### 8. Deux demandes ouvertes à borner

- **L. 57** : « écrivez-nous ce que vous lisez ». **L. 39** : « écrivez-nous ce que vous lisez, sans le lien ».
- D-120 point 2 donne la liste de ce qui se transmet : « `ok` vrai ou faux, un code d'erreur, le nom d'une garde qui refuse, le nombre de migrations jouées ».
- Depuis cette version, le journal porte la ligne des cercles vides. Et le geste 1 cherche des lignes `42501`, qui sont des lignes de demandes de joueurs. Un porteur qui recopie ou photographie « ce qu'il lit » peut envoyer l'un ou l'autre. Aux deux dernières mises en ligne, il a envoyé une capture de l'onglet Logs (D-127 point 6, D-129 point 4).
- **Texte proposé, l. 57** : « écrivez-nous la ligne qui contient `migration`, et elle seule. »
- **Texte proposé, l. 39** : « écrivez-nous seulement : quel geste manque, et le mot qui suit `"erreur":` s'il y en a un. Ni le lien, ni une capture du journal. »
- **À ajouter après « Ce nombre est pour vous seul »** : « Si vous nous envoyez une capture du journal, coupez-la avant cette ligne. »

## CONTRADICTIONS INTERNES

### 9. « Le signe de la panne » contre le mode « repli »

- **L. 11** : « Le vôtre dit « repli » […] ce danger n'existe pas pour lui. » **L. 58** : même chose.
- **L. 17 et 19** : « Pour cette mise en ligne, le jeu ne répondrait plus aux joueurs […] Cette fois, le signe se verrait tout de suite, par vous et par les joueurs. » Sans condition.
- **L. 20** : « En mode « roles », le nettoyage […] casseraient aussi. » Le « aussi » fait croire que la panne de la l. 17 vaut hors de ce mode.
- **Texte proposé, l. 17** : « Sur un serveur qui dit « roles prets », le jeu ne répondrait plus aux joueurs : Répondre, Deviner, la révélation et Moi tomberaient en panne, alors que le réseau marche. Le lien de coupure, s'il existe, marcherait encore. Sur le vôtre, en « repli », rien de cela n'arrive. »
- **L. 19** : « Le signe se verrait alors tout de suite […] »
- **L. 20** : « Le nettoyage du jour, « Tout effacer », « Quitter » et « Emporter mes données » casseraient aussi. »

### 10. Le filtre du geste 1 ne montre pas ce que la l. 59 demande de trouver

- **L. 59** : « Au contrôle, geste 1 : trouvez `migrations jouees` avec `7`, puis `repli`, puis `pret`. »
- **L. 30 à 32** : le filtre « ne garde que les lignes qui contiennent `roles prets`, `repli` ou `42501` ».
- Par PowerShell, le porteur ne verra ni `migrations jouees` ni `pret`.
- **Correction proposée** (à Back-end de choisir) : ajouter `"migration"` et `"pret"` au filtre et à sa phrase. Sinon, écrire l. 59 : « dans l'onglet Logs, ou par PowerShell sans le filtre ».

### 11. Le geste 2 et « le lien n'est pas encore fait »

- Les deux phrases se tiennent : « dès qu'il existe (voir plus bas) » (l. 38) et « Le geste 2 du contrôle l'attend donc encore » (l. 61).
- Mais trois phrases envoient au geste 2 sans le dire : l. 36 et l. 59 (« passez au geste 2 »), l. 39 (« refaites les gestes 1 et 2 »).
- **Texte proposé, l. 38**, en tête : « Tant que le lien n'est pas fait, sautez ce geste : le contrôle s'arrête au geste 1. »
- **Second point.** La l. 17 dit que le lien « marcherait encore » pendant la panne. Le geste 2 ne prouve donc plus rien sur le danger de « La règle ». La l. 39 garde pourtant : « Si l'un des deux manque : redémarrez la nouvelle version (le geste qui répare) ».
- **Texte proposé, à la fin de la l. 38** : « Ce geste ne dit rien du danger de « La règle », cette fois : il vérifie seulement que la coupure se lit. »

### 12. Le geste 1 et « 42501 »

- Cohérent entre la voie de l'onglet (l. 28), la voie PowerShell (l. 30 à 34) et « Le signe de la panne ». Rien à corriger, hors l'écart 10.
- Les mots « lisez les lignes trouvées comme dit plus bas » renvoient bien à la l. 34.

### 13. Deux listes de ce que l'ancienne version n'a pas

- **L. 47** : « Quitter un cercle », l'alerte, la phrase de la semaine, et le nettoyage.
- **L. 88** : les trois premiers seulement.
- Pas une contradiction : la l. 88 est plus courte. Je le laisse.

## LIGNES ROUGES

Aucune touchée, pour ce que j'ai lu. La seule en jeu ici est l'accès de l'équipe aux données de joueurs (D-048, D-043 point 3) : voir l'écart 8.

## STATUTS INEXACTS

### 14. « Pour l'équipe » : trois choses à faire dans une note qui part au porteur

- **L. 79 à 82** : « confirmer […] le mot exact et la place de la ligne des cercles vides », « confirmer qu'aucune migration ne s'ajoute », « les deux écrans de l'iPhone n'arrivent […] que si son numéro est écrit dans le code ».
- **L. 74** : « (forme à confirmer) ».
- Ces statuts sont exacts aujourd'hui. Back-end a lu `a60aed4`, pas la version qui part. Mais la note ne peut pas partir avec eux : le porteur chercherait une ligne dont le mot n'est pas sûr, et un « 7 » qui peut changer.
- **Correction** : faire les trois vérifications sur la version qui part, puis retirer « (forme à confirmer) » et la puce « Pour l'équipe ». Ce qui reste vrai va aux renvois.

### 15. D-126 point 5 d : une condition que la note ne porte pas

- **D-126 point 5 d** : « Avant la mise en ligne du lot 3, l'intégration compte les lignes de `portrait_dimanche` et écrit le compte à son rapport. Zéro est attendu. Si le compte n'est pas zéro, on s'arrête ».
- L'équipe ne lit pas la vraie base (D-048). Back-end dit que la version en ligne « n'écrit jamais dans `portrait_dimanche` », d'après le code.
- La note n'en dit rien. Ce n'est pas forcément à elle de le dire. Mais je n'ai trouvé nulle part comment cette condition est tenue. **À trancher par l'orchestrateur** : soit l'entrée au journal dit que la lecture du code vaut compte, soit le porteur fait le compte.

## VOCABULAIRE

- Rien qui glisse. « Phrase de la semaine », « cercle », « révélation », « portrait encore flou », « nettoyage » (le mot dit au porteur pour le ménage, D-126) sont justes.
- **L. 46** : « laisse donc un jeu coupé coupé ». **Proposé**, avec les mots de la règle 1 : « Après un retour à cette version, ou si un ancien conteneur redémarre, un jeu coupé reste donc coupé. »

## CODES DANS LE CORPS (D-082)

- **Aucun code de décision** dans le corps, sauf « (D-075) » à la règle 3. C'est une ligne de journal citée, que le porteur doit retrouver telle quelle : à garder.
- **Deux renvois internes dans le corps**, à descendre aux renvois : « (`journal.ts:135`) » et « (revue du serveur, remarque e) », l. 80 et 82. Ils partent avec la puce « Pour l'équipe » (écart 14).
- `077b7c0` paraît deux fois dans le corps (l. 44 et 86). L'ancienne note portait `38fffe7` au même endroit, dans la lettre de D-119 point 2 a. Je le laisse ; au Vérificateur d'en juger pour la clarté.

## HORS SOURCES

**Hypothèses raisonnables, dites comme telles par la note** :
- « D'après nos notes, il n'est pas encore fait » (le lien de coupure). Conforme à D-127 points 4 et 6. Le guide `lien-coupure.md` existe depuis ; rien dans le journal ne dit que le porteur l'a suivi.
- « 25 secondes environ, la dernière fois » : D-129 point 4, une seule observation.
- « D'après le code, un seul cas a pu en laisser un ». Affirmation de Back-end, lue, pas jouée.

**Non reprises des limites de Back-end, à décider** :
- Un retour en arrière du dimanche 18h au lundi 18h ferait disparaître la phrase de la semaine des relectures. La règle 4 ne le couvre pas. La note n'en dit rien.
- Le Pas de Côté, nouveau lui aussi, peut paraître à une relecture le soir de la mise en ligne, quel que soit le jour. Back-end le renvoie à Game design. La note n'en dit rien, et l'explication du dimanche (l. 52) laisse croire que seul le dimanche compte.

**Invention** : aucune trouvée.

## Limites

- **Je n'ai pas pu lancer la comparaison git** : je n'ai pas d'outil pour exécuter une commande. L'ancien texte vient des citations « Actuel » de l'avis de Back-end. Une phrase retirée que Back-end ne cite pas m'échappe.
- **Socle lu en partie.** Dans `docs/decisions.md`, j'ai lu les entrées citées en tête, pas le journal entier. Je n'ai lu ni `docs/projet.md` ni `docs/vision.md`. Les lignes rouges sont donc passées par les décisions qui les appliquent, pas une par une.
- **Je n'ai lu aucun code.** Tous les faits techniques sont pris tels que Back-end les donne, lui-même « lu, pas exécuté » : `077b7c0` connaît la coupure, aucun seuil ne change, sept migrations, le mode « repli ».
- **L'annonce** n'est lue que par extraits, sur un jet d'UX qui n'est peut-être pas le dernier.
- **Le numéro de l'entrée** : D-139 est la dernière que j'ai vue. À vérifier avant d'inscrire.
- **Hors de mon rôle, à Back-end** : `42501` cherché seul peut-il tomber sur un autre nombre du journal (une heure, un identifiant) ? Je ne sais pas.
- **À essayer avec le porteur** : le geste 1 par PowerShell, filtre compris, jamais essayé ; et sa lecture de « Le moment », pour voir s'il comprend que la fenêtre du dimanche ne lui demande rien.
