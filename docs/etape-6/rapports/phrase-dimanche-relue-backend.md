<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# La phrase du dimanche relue : savoir si le côté a changé, l'avis de Back-end

**En bref**
- **Point 1 : oui.** Le serveur garde déjà, pour chaque réponse, si elle a été donnée en retard. La garde de Game design se construit sans donnée nouvelle, sans migration et sans droit nouveau.
- **Point 2 : oui, un autre chemin existe.** Une correction de texte faite le lundi avant 15h peut faire changer le côté, et la garde ne la voit pas. Le droit retiré et le départ de cercle ne changent pas le portrait.
- **Point 3 : non, il n'existe pas de garde unique et exacte.** Le côté de la première lecture ne se déduit de rien de ce qui est gardé. Je recommande deux mesures ensemble : la garde du retard, et l'interdiction des corrections qui touchent les portraits avant le lundi 19h.

**Fichiers cités** (copie du lot 3, lue sans rien lancer) :
- `(copie du lot 3) jeu/src/base/migrations/0001-tables.sql`
- `(copie du lot 3) jeu/src/base/migrations/0002-cloisonnement.sql`
- `(copie du lot 3) jeu/src/base/carte.ts`
- `(copie du lot 3) jeu/src/base/roles.ts`
- `(copie du lot 3) jeu/src/serveur/badges.ts`
- `(copie du lot 3) jeu/src/serveur/textes.ts`
- `(copie du lot 3) jeu/src/serveur/emporter.ts`
- `(copie du lot 3) jeu/src/serveur/routes/repondre.ts`
- `(copie du lot 3) jeu/src/serveur/routes/revelation.ts`
- `(copie du lot 3) jeu/src/regles/phrases.ts`
- `(copie du lot 3) jeu/src/regles/heure.ts`
- `(copie du lot 3) jeu/tests/socle/badges.test.ts`

## 1. Reconnaître la réponse en retard : oui, sans donnée nouvelle

**La donnée existe déjà.**
- C'est la colonne `reponse.en_retard` (0001-tables.sql, l. 213), présente depuis la première migration.
- Elle est écrite au moment de la réponse (repondre.ts, l. 308–311, `accepte.tardive`).
- Elle est gardée tant que le compte existe (carte.ts, l. 148–151).
- Elle figure déjà dans l'export (emporter.ts, l. 192–193 et 265).
- Elle ne porte aucune heure : D-066 point 4 tient.

**La réponse en retard de ce dimanche est unique.**
- C'est celle dont le texte a pour jour ce dimanche (`calendrier.jour`) et dont `en_retard` est vrai.
- Il y a une réponse par texte (clé, l. 215) et un texte par jour (l. 36–39).
- Le retard ne vaut que de 18h00 à 18h10, le jour où le texte ferme (règle 6).

**Le droit de lecture existe déjà.**
- La table `reponse` est en lecture (roles.ts, l. 51).
- Le joueur peut toujours lire ses propres réponses (0002-cloisonnement.sql, l. 433–434).

**Ce qu'il faut changer, dans le code seulement.**
- badges.ts, l. 96–101 : lire aussi `r.en_retard`, et l'ajouter à `ReponseLue` (l. 79–85).
- `phraseDuDimanche` (l. 243–262), à la relecture seulement : calculer un second portrait sans cette réponse. Il se tire des réponses déjà lues, sans requête de plus.
- phrases.ts, l. 96 : ne redire la tension que si les deux centres ne sont pas de part et d'autre de 1/2.
- Rien d'autre ne bouge : la tension reste annoncée (l. 99–100).

**Une précision qui réduit le prix nommé par Game design** (je la propose, il en juge).
- Si, sans la réponse en retard, la tension n'est pas nette, ou si son centre est exactement à 1/2, on la redit.
- La raison : une première lecture faite sans cette réponse n'aurait pas pu annoncer la tension. La première lecture a donc vu la réponse, et la relecture ne la contredit pas.
- C'est le cas de Hugo (D-116 point 4 e).
- Le prix ne reste que dans un cas : sans la réponse, la tension aurait aussi été annoncée, mais de l'autre côté.

**Aucune course nouvelle.** La ligne se lit avant les réponses (badges.ts, l. 237–243). À la relecture, les réponses lues comprennent donc toujours celles de la première lecture.

**Coût.** Un calcul de portrait en mémoire par relecture du dimanche. Rien à 18h pile : la première lecture n'en fait pas.

**Droit.**
- Aucune donnée nouvelle, aucune migration.
- C'est un usage de plus d'une donnée existante, pour le même but : faire tourner le jeu.
- À signaler à Juridique pour la carte des données. À mon avis, il n'a rien de nouveau à accepter.

## 2. Les autres chemins, entre la première lecture et le lundi 18h

| Chemin | Peut changer le côté ? | La garde du retard le voit ? |
|---|---|---|
| La réponse en retard du joueur, 18h00–18h10 | Oui | Oui |
| Sa réponse au texte du lundi | Non : elle est exclue (badges.ts, l. 99, `k.jour <= dimanche`) | Sans objet |
| Une correction d'étiquette, le lundi de 0h à 15h | Oui | Non |
| Une correction de ce à quoi on a répondu (sorte `repondu`), le lundi de 0h à 15h | Oui, si la version corrigée change aussi la tension, le sens ou un pôle | Non |
| Le droit retiré (Olga) | Non | Sans objet |
| Un départ de cercle | Non | Sans objet |
| Une mise en ligne qui change le calcul du portrait | Oui | Non |

**Correction d'étiquette.**
- Elle est permise le lundi avant 15h (heure.ts, l. 142–146 : jamais le dimanche, jamais de 15h à 19h).
- Elle réécrit le sens et les pôles sur place, sans date (textes.ts, l. 220–222 et 326–332).
- La relecture la voit, même pour un dimanche passé. C'est la limite déjà écrite en tête de badges.ts (l. 19–22).
- Retourner le sens d'un texte déplace le centre d'environ deux fois ce que fait une réponse (raisonné, non mesuré).
- Une seule correction touche d'un coup tous les joueurs qui ont répondu à ce texte.

**Correction de ce à quoi on a répondu (sorte `repondu`).**
- Le retrait des portraits ne compte pas : il est daté du lundi, et le calcul du dimanche ne voit que les retraits datés du dimanche ou d'avant (badges.ts, l. 113–116 ; textes.ts, l. 324–325).
- Mais cette sorte de correction laisse tout changer dans le texte (textes.ts, l. 218).
- Si la version corrigée change la tension, le sens ou un pôle, ces valeurs sont écrites sur place, et le calcul du dimanche les voit.
- La limite écrite dans badges.ts (l. 19–20) ne nomme que l'étiquette : elle est à élargir à ce cas.

**Le droit retiré (Olga).**
- C'est un droit de la base sur `nettes_avant`. Il disparaît quand une ancienne version du code démarre après la nouvelle.
- Il ne touche que l'écriture de la ligne gardée, jamais le portrait.
- Dans le test, la netteté change parce qu'une réponse est effacée en administrateur (badges.test.ts, l. 1205). Aucun code du jeu ne fait cela : il n'y a aucun `DELETE FROM reponse` dans `jeu/src/`. Seul l'effacement du compte efface les réponses, et la ligne part avec lui.
- Un cas voisin existe. Si la première lecture n'a pas pu écrire la ligne (badges.ts, l. 283–285, qui demande ce droit), chaque lecture suivante compte comme une première lecture. Le côté peut alors suivre une réponse en retard, et une autre tension peut même être annoncée.
- Pour le serveur, ce n'est pas une relecture : la garde ne joue pas. C'est la limite du retour en arrière, déjà écrite dans D-116 point 4 e.

**Départ de cercle.**
- Les réponses restent au compte : elles quittent seulement le cercle (carte.ts, l. 149).
- La phrase ne lit que les réponses du joueur, sans filtre de cercle (badges.ts, l. 243). Son portrait ne change donc pas.
- Le départ peut seulement vider la révélation. Sans autre étape, il n'y a pas de phrase (revelation.ts, l. 751) : une phrase manque, mais aucune ne dit le contraire.

**Mise en ligne.**
- Un code qui change le calcul (par exemple le seuil de netteté ou une constante) change la relecture s'il part entre le dimanche 18h et le lundi 18h.
- Aujourd'hui, seule la plage de 17h30 à 18h30 est interdite (D-124 point 2).

## 3. Une garde plus simple qui couvre tout ? Pas de garde exacte

**Le côté de la première lecture ne se déduit pas de ce qui est gardé.**
- `nettes` et `nettes_avant` ne disent pas le côté. C'est justement la condition posée par Juridique (D-116 point 4 e).
- On ne peut pas, en général, refaire le portrait de la première lecture, pour deux raisons :
  - on ne sait pas si la réponse en retard est arrivée avant ou après elle, puisqu'aucune heure n'est gardée (D-066 point 4) ; la garde du retard contourne ce point en supposant le pire ;
  - une correction écrase l'ancienne étiquette, et l'ancienne valeur n'est gardée nulle part dans la base.

**Les options pour les chemins que la garde du retard ne voit pas.**
- **A (recommandé). Fermer le chemin à la source.**
  - Une correction qui touche les portraits (étiquette ou `repondu`) ne s'applique plus le lundi avant 19h. Le dimanche, elle est déjà interdite.
  - Cela tient en une condition de plus dans `retraitPermis` (heure.ts, l. 142–146), qui est déjà appelée à l'import (textes.ts, l. 281–284).
  - Coût : une correction prévue le lundi à 10h attend 19h.
  - Avec la garde du retard, il ne reste plus aucun chemin par les données. Pour la phrase, cela ferme aussi la limite écrite en tête de badges.ts.
  - Pour les mises en ligne qui changent le calcul du portrait : même fenêtre, écrite dans la note de mise en ligne, sans rien construire. Sinon, on l'écrit comme limite.
- **B. La garde du retard seule, et les corrections écrites comme limite.**
  - C'est le repli de Game design.
  - Le risque restant est rare : il faut une correction le lundi matin, mise en ligne avec l'« allez-y » du porteur, sur une tension proche du milieu.
- **C. Une marge, sans rien savoir. Écartée.**
  - Elle ne redit qu'une tension dont le centre est loin du milieu, plus loin que ce qu'un texte peut déplacer (environ 1/(4 + W)).
  - Elle couvre tout chemin fait d'un seul événement.
  - Mais elle fait taire la relecture de toutes les tensions proches du milieu, même quand rien n'a changé. Et elle ne protège pas contre deux événements.
- **D. Garder le côté (un bit), ou une empreinte de la phrase. Écartée, comme le fait Game design.**
  - La phrase n'a que deux valeurs possibles : son empreinte dit le côté à qui détient la clé. C'est donc le même bit.
  - Ce serait une donnée nouvelle sur les opinions, et la base de l'accord de Juridique tomberait (D-116 point 4 e).

## Décisions antérieures touchées

- **D-116 point 4 e.**
  - La donnée acceptée par Juridique ne change pas, et aucune migration ne s'ajoute.
  - La lettre de la règle est déjà à réécrire. La précision du point 1 (la tension n'est pas nette, ou est au milieu exact, sans la réponse en retard) la nuance ; Game design en juge.
- **D-066 point 4 : tenue.** Aucune heure n'est gardée.
- **D-122 point 2 : tenue.**
- **Règle 20, son paragraphe « Quand »** (`docs/etape-6/regles.md`, l. 360 ; validée par D-052 point 1).
  - L'option A change sa lettre, pour les seules corrections qui touchent les portraits : « hors de 15h–19h et jamais le dimanche » devient « … ni le lundi avant 19h ».
  - Back-end est l'auteur de cette clause. Contenu doit la confirmer, et l'orchestrateur juge si D-110 point 3 s'applique.
- **D-102 point 2 (les mises en ligne)**, si la même fenêtre est écrite dans la note de mise en ligne.
- **La limite écrite en tête de badges.ts** (revue du lot 3, second tour, constat 7) : à élargir à la correction `repondu` qui change la tension, le sens ou un pôle.

## Limites

- J'ai lu le code sans rien lancer. Les numéros de ligne valent pour la copie du lot 3 dans son état du 24 décembre.
- Je n'ai pas relu en entier `docs/decisions.md`, `docs/projet.md` ni `docs/vision.md`. J'ai lu :
  - D-116 point 4 (a à e) et D-122 ;
  - la règle 20 de `docs/etape-6/regles.md` ;
  - les deux rapports ;
  - le code cité et le test d'Olga.
- Le chemin `repondu` dépend de ce que Contenu met dans une telle correction. Le format des textes est rangé sous `jeu/textes/`, où je ne devais pas chercher : je ne l'ai pas lu.
- Que l'interdiction vise bien le dimanche, je le tiens du commentaire de `retraitPermis` : je n'ai pas vérifié le numéro du jour.
- Les ordres de grandeur (environ deux fois l'effet d'une réponse ; la marge de l'option C) sont raisonnés, jamais mesurés.
- Tests à ajouter si la garde est construite :
  - Théo ;
  - le prix ;
  - Hugo : la tension n'est pas nette sans la réponse, elle est redite ;
  - une réponse en retard sur une autre tension : la tension est redite.
- Si l'option A est retenue, un test de plus : une correction refusée le lundi à 10h, acceptée à 19h.
- Côté serveur, rien n'est à tester avec de vraies personnes. Les tests proposés par Game design restent valables.
