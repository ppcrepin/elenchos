# Lot 3, septième tour : l'écriture atomique, trois tests, les limites

*Recopié par l'orchestrateur, d'après le rapport du lot 3 du 24 décembre 2026. Travaux en cours, non relus.*

## En bref

- **La règle de Game design (option 1) est construite.** Seule la première lecture du dimanche annonce une tension. Une relecture n'en ajoute donc jamais.
- **Constat 3, l'écriture de la relecture : atomique.**
  - Elle se fait dans la requête, et ne fait plus que retirer.
  - La ligne se lit avant les réponses.
  - Deux tests rejouent les courses pas à pas, sans minuterie.
- **Constat 4 :** écrit en entier dans les limites. La nouvelle règle en retire la moitié.
- **Remarques b, c et d :** faites. **Remarque a :** le texte du commentaire est plus bas, prêt pour l'intégration.
- **Constat 1 :** ma limite 1 est remplacée par votre phrase.
- **Migration : non.**
- **Tout est vert :**
  - le socle entier : 779 sur 779 ;
  - la suite du navigateur entière : 339 sur 339, à la seconde passe. À la première, un test sans rapport avec ce tour a dépassé son délai (voir les vérifications).

## Les commits

Quatre commits, à la suite de `b1f7b31`. Rien n'est poussé, fusionné ni réécrit.

1. `94bb39c` : la règle de la relecture et l'écriture atomique, en un seul commit.
   - Les deux sont un seul sujet dans le code : la règle fait que la relecture ne fait plus que retirer.
2. `0b60c7b` : remarque d, le test des règles pures.
3. `da928b6` : remarque c, la comparaison à l'essai reçoit les valeurs du nouveau sens.
4. `f876566` : remarque b, le commentaire de `roles.ts`.

**Ce qui n'est pas touché :**
- aucun fichier partagé, ni `style.css`, ni `composants.js` ;
- aucune migration ;
- ni `donnees.md`, ni le contrat, ni `regles.md`, ni `produit.md`, ni `decisions.md`. La lettre de D-116, point 4 e, change avec l'option 1 : l'entrée est à écrire par vous.

## La règle de la relecture (Game design, option 1)

### Ce qui est construit

La règle, mot pour mot :

> Seule la première lecture du dimanche annonce une tension. Relue jusqu'au lundi 18h, la phrase redit cette tension si elle est encore nette. Sinon, ou si la première lecture n'en annonçait aucune, la phrase prend la forme 2, 3 ou 4, sans annoncer de tension. Une tension devenue nette après la première lecture attend le dimanche suivant.

**La tension du jour se lit dans la ligne gardée, sans donnée nouvelle.** C'est celle qui est dans `nettes` et pas dans `nettes_avant`.

**La fonction des règles sait qu'elle relit.** Elle reçoit la tension du jour, ou « aucune ».

**Une relecture n'ajoute jamais de tension.** Elle retire seulement, des deux listes, celles qui ne sont plus nettes. Les deux listes ne diffèrent donc jamais de plus d'une tension, dans la ligne comme dans l'export.

**Deux lignes qu'aucun code n'écrit, et ce qu'elles donnent à la relecture.** Dans les deux cas, aucune tension n'est annoncée :
- une ligne sans liste d'avant ;
- une ligne qui séparerait deux tensions.

### Deux points que j'ai tranchés, à confirmer par Game design

1. **Le centre devenu exactement 1/2.**
   - Une réponse en retard peut amener le centre de la tension du jour à exactement 1/2.
   - Je ne la redis pas : « tu choisis le plus souvent… » serait faux.
   - Elle reste annoncée, puisqu'elle est encore nette.
   - C'est la même garde que pour une tension en lice (D-122).
2. **Le côté qui change.**
   - Une réponse en retard peut faire passer la tension du jour de l'autre côté de 1/2.
   - La phrase redite nomme alors le côté d'aujourd'hui.
   - La règle dit « redit cette tension », et la donnée ne garde pas le côté. Je n'ai pas fait de cas à part.

### Le cas rare « encore flou »

1. À 18h05, la phrase dit « encore flou » : aucun curseur n'est net.
2. Une réponse en retard rend ensuite le premier curseur net.
3. À la relecture :
   - aucune tension n'est annoncée ;
   - s'il y a deux réponses sur une même tension dans la semaine, la phrase devient le résumé de la semaine (forme 2) ;
   - sinon, un curseur étant maintenant net, il n'y a plus de phrase (forme 4). L'étape disparaît.

**La reprise ne casse pas.** C'est le test de Léa :
- la marque reste sur l'étape de la phrase, qui est au dernier rang ;
- le serveur donne alors la dernière étape qui reste, déjà vue ;
- la révélation n'est pas marquée « fin » ;
- « Finir la révélation » mène donc à cette dernière étape, puis à la fin ;
- la tension est annoncée le dimanche suivant.

Je n'ai vérifié que la réponse du serveur. Ce que l'application montre si l'étape disparaît pendant qu'elle est à l'écran, c'est à UX et à Front-end de le dire.

## Constat 3 : l'écriture atomique

### Les trois points, tels que je vous les ai envoyés

1. **L'exemple qui fait échouer la formule de la revue.** Cette formule est « (nettes | ajout) & nettes à cette lecture ». Il valait sous la règle d'avant, où une relecture pouvait annoncer une tension :
   - une lecture A voit la correction d'étiquette, mais pas encore la réponse en retard ;
   - une lecture B voit la réponse en retard, et annonce l'innovation ;
   - B écrit d'abord, puis A ;
   - A coupe tout ce qui n'est pas net à ses yeux, donc l'innovation. Elle est redite le dimanche suivant.
2. **Ma formule :**
   - « (nettes & ~retirées) | ajoutées » ;
   - « retirées », ce sont les tensions que la lecture a lues dans la ligne et trouvées non nettes ;
   - la ligne se lit avant les réponses.
3. **Le prix que j'ai nommé.** Une tension retirée par une lecture plus fraîche peut revenir, ajoutée par une lecture plus ancienne. Elle reste alors jusqu'à la lecture gardée suivante.

### Ce que la règle de Game design en fait

- **Une relecture n'ajoute plus rien.** « Ajoutées » est toujours vide. L'écriture devient « nettes & ~retirées », et de même pour `nettes_avant` dans le cas rare.
- **Le prix disparaît.** Après la première lecture, aucune lecture n'ajoute, donc rien ne peut revenir. C'est le test de Jo.
- **L'exemple de la revue ne se produit plus,** puisqu'aucune relecture n'annonce rien.
- **La formule de la revue devient équivalente à la mienne.** Après la lecture de la ligne, la colonne ne peut plus que perdre des tensions. J'ai gardé la forme « retirer ce qui est lu », qui dit ce qu'elle enlève.
- **L'ordre des lectures sert toujours, avec l'une ou l'autre formule.** C'est le test d'Ivo.
  - Sans lui, une lecture dont le portrait date d'avant une réponse en retard peut lire la ligne juste après la première lecture.
  - Elle y voit alors la tension que celle-ci vient d'annoncer, et la croit non nette.
  - Elle la retirerait, et le joueur, qui l'a lue, l'entendrait redire le dimanche suivant.
- **L'union qui ajoute est retirée.** Elle ne sert plus, même pour deux premières lectures au même instant :
  - la seconde n'écrit rien (limite E) ;
  - l'union y mettrait deux tensions du jour, ce que la règle exclut.

### Le test : une course rejouée sans fragilité

Une vraie course entre deux transactions dépendrait de la minuterie. Les tests rejouent donc l'ordre exact des opérations, que la base appliquerait de même :
- **Ivo :** une pause est placée dans la lecture, juste après la requête des réponses. Pendant la pause, la réponse en retard arrive, puis la première lecture.
  - Le test dépend du texte de cette requête.
  - S'il change, le test échoue tout de suite : il vérifie que la pause a eu lieu.
- **Jo :** l'écriture d'une lecture est jouée après celle d'une autre. C'est ce que fait la base quand une mise à jour attend la fin d'une autre (en READ COMMITTED).

## Les tests

**Dans `phrase-semaine.test.ts`, douze tests au total.**

Changés :
- **Éli, inversé.**
  - À 18h20, sa phrase redit l'égalité, et la ligne ne garde qu'elle.
  - L'innovation vient le dimanche suivant.

Nouveaux :
- **Kim.**
  - À 18h, la sécurité est annoncée. Elle n'est plus nette à la relecture.
  - Aucune autre tension n'est annoncée ce dimanche-là : la phrase devient le résumé de la semaine.
  - L'égalité vient le dimanche suivant.
- **Léa :** « encore flou », puis une réponse en retard. Plus de phrase, la reprise tient, et l'annonce vient le dimanche suivant.
- **Ivo et Jo :** les deux courses (voir plus haut).
- **Rémi :** les deux lignes qu'aucun code n'écrit. Aucune tension n'est annoncée.

**Hugo** (un résumé à 18h05, puis une réponse en retard) existait déjà dans `badges.test.ts` : c'est le cas de D-116, point 4 e. Je l'ai inversé.
- À 21h, la phrase reste le résumé, et la ligne ne change pas.
- Le dimanche suivant, qu'il ait rouvert ou non, la tension lui est dite.

**Olga** (le droit retiré) suit la règle :
- sa sécurité, redevenue nette le soir même, attend le dimanche suivant ;
- elle y est annoncée de nouveau.

**Remarque d.** Un test des règles pures, dans la journée J10 :
- une tension annoncée qui n'est plus nette sort des annoncées ;
- redevenue nette, elle est annoncée de nouveau ;
- à une relecture, la tension du jour est redite si elle est encore nette, et pas si elle ne l'est plus ;
- si la première lecture n'annonçait rien, une tension devenue nette depuis attend ;
- au milieu exact, elle n'est pas redite.

**Remarque c.** La comparaison à l'essai reçoit maintenant les tensions annoncées, dimanche après dimanche.
- Elle compare au moteur de l'essai là où les deux sens coïncident : 2 807 portraits sur 3 000.
- Les 193 autres portraits portent l'écart voulu par D-122. On y vérifie que les annoncées sont parmi les nettes d'il y a sept jours.
- Dans 182 de ces portraits, une tension attendait : la phrase l'annonce, avant le résumé.

## Les vérifications

Toutes au premier plan, sur le dernier commit (`f876566`), avec la base jetable du port 55033.

| Vérification | Résultat |
|---|---|
| Typage, deux configurations | OK |
| Contrôle | 0 |
| Construction | 0 |
| Tests sans base | 180 sur 180 |
| Socle entier | 779 sur 779, en 157 secondes (774 au tour 6, plus 5 tests neufs) |
| Suite du navigateur entière, avec la base | 339 sur 339, en 264 secondes, à la seconde passe |
| Tests des règles | 106 sur 106 |
| Tests de l'interface | 42 sur 42 |

**La première passe de la suite du navigateur : 338 sur 339.**
- Le test « le joueur inscrit » du parcours d'entrée a dépassé son délai de 10 secondes, en attendant l'écran « Rejoindre ».
- Relancé seul trois fois, il a échoué une fois.
- Les fichiers que ce tour change ne sont pas chargés par ces tests : j'ai suivi leurs imports, et aucun n'y est.
- C'est donc un test instable, sans rapport avec ce tour. Je ne l'ai pas corrigé : il est hors du lot.

## Les contre-épreuves

Neuf, une par garde ajoutée. Après chacune, les fichiers sont restaurés et vérifiés octet par octet. Chacune est prise.

| N° | La garde cassée | Ce qui tombe |
|---|---|---|
| 1 | La relecture ajoute la tension de sa phrase (la vôtre) | Éli (à 18h20, l'innovation au lieu de l'égalité), Kim, Léa, Rémi, Hugo et Olga |
| 2 | La relecture choisit comme une première lecture, sans rien ajouter à la ligne | Les mêmes : la phrase seule suffit à les faire tomber |
| 3 | La ligne lue après les réponses | Ivo : la sécurité qu'il a lue est retirée |
| 4 | Une écriture par valeur, et non « retirer ce qui est lu » | Jo : l'égalité, plus nette, revient dans la ligne |
| 5 | La tension du jour redite au milieu exact | Le test des règles pures |
| 6 | Deux tensions du jour : la première annoncée | Rémi, à sa première ligne |
| 7 | Une liste d'avant absente comptée vide | Rémi, à sa seconde ligne |
| 8 | Les tensions d'avant gardées sans tri sur la netteté (remarque d) | Le test des règles pures |
| 9 | L'ancien sens remis dans la comparaison à l'essai | Le test : aucun écart parcouru |

## Remarque a : le commentaire corrigé de la migration 0013

À poser à l'intégration, quand la migration sera renumérotée, avant sa première application. Les lignes 1 à 7 et l'instruction `ALTER TABLE` ne changent pas. Les lignes 8 à 18 deviennent :

```sql
-- Une phrase que le joueur n'a pas reçue ne lui fait rien perdre : la phrase du dimanche D se compare aux tensions que
-- sa phrase de la semaine lui a déjà annoncées (`portrait_dimanche.nettes`, règle 18, D-122), encore nettes, jamais au
-- dimanche D − 7 recalculé ; au premier dimanche, aucune ne l'est. La ligne passe au dimanche D dès la première lecture
-- qui montre sa révélation (dès 18h), et la révélation, relue jusqu'au lundi 18h, doit refaire la même phrase : il faut
-- donc garder aussi les tensions annoncées avant ce dimanche. La tension que la première lecture a annoncée se lit
-- alors dans la ligne : celle de `nettes` qui n'est pas dans `nettes_avant`.
--
-- `nettes_avant` : parmi les tensions de `nettes`, celles annoncées avant le dimanche `jour`, encore nettes, dans les
-- mêmes huit bits. Nulle pour une ligne écrite avant cette migration : relue le même dimanche, elle n'annonce aucune
-- tension. Même durée que la ligne : réécrite avec elle à chaque révélation du dimanche que le joueur ouvre, effacée
-- avec le joueur (ON DELETE CASCADE de la ligne). Donnée dans « Emporter mes données », dans `phrase_de_la_semaine` :
-- `tensions_annoncees_avant_ce_dimanche`, à côté de `tensions_deja_annoncees` (`nettes`).
```

## Migration : non

Les colonnes sont les mêmes, et la donnée est de même nature. La migration 0013 n'est pas touchée : seul le texte de son commentaire est donné ci-dessus.

## Les limites, et ce qui n'a pas été vérifié

1. **Les lignes anciennes.** Aucune ligne ancienne n'existe en ligne : aucune version mise en ligne n'écrit cette table. Si l'intégration en trouvait une, la table serait vidée, comme Juridique le demande.
2. **Constat 4 : sans le droit, l'échec retient tout.**
   - **Le cas :** le même dimanche, une tension de la liste d'avant n'est plus nette, et le droit sur `nettes_avant` manque (un code d'avant qui a démarré après celui-ci). L'écriture échoue en bloc.
   - **La moitié de la revue qui disparaît.** La revue ajoutait une réponse en retard : la tension nouvelle n'était pas gardée et était redite. Avec la nouvelle règle, une relecture n'annonce plus de tension nouvelle.
   - **Ce qui reste :**
     - aucune des deux listes n'est nettoyée ;
     - la ligne garde une tension qui n'est plus nette jusqu'à la lecture gardée suivante, et le fichier peut la lister ce jour-là ;
     - « parmi elles » reste vrai ;
     - la phrase n'en souffre pas : elle vérifie la netteté sur le portrait.
   - **La conséquence la plus lointaine.** Si cette tension redevient nette avant la lecture gardée suivante, elle compte encore comme annoncée. Elle n'est donc pas annoncée de nouveau.
   - **Pas de repli construit,** comme demandé.
3. **Une perte et un retour entre deux lectures gardées.** Une tension cesse d'être nette, puis le redevient, entre deux dimanches que le joueur ouvre. Elle n'est pas annoncée de nouveau. C'est la limite du tour 6. Elle n'est pas testée.
4. **Deux premières lectures au même instant** (limite E). La lecture qui n'a rien écrit a pu montrer une autre tension que la ligne. Cette tension-là est redite le dimanche suivant, et les relectures redisent celle de la ligne.
5. **Aucune vraie course entre deux transactions n'a été provoquée.** Les tests rejouent l'ordre des opérations, sans minuterie.
6. **Le côté qui change, et le centre à exactement 1/2, à la relecture :** mes choix sont plus haut. Ils sont à confirmer par Game design.
7. **L'application quand l'étape de la phrase disparaît :** seule la réponse du serveur est testée.
8. **Le départage par W n'est pas isolé dans le socle.** C'est la limite reprise des tours d'avant.
9. **Les lignes de Rémi sont posées à la main.** Aucun code ne les écrit. Le test ne fait que garder le repli.
10. **Pas d'essai sur un vrai téléphone, ni sur des données réelles.**
