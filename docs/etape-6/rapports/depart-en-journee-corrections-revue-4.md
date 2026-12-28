<!-- Les corrections de la revue de la construction C, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les premières secondes après 18h : les corrections de la revue

**C échoue au nouveau critère « aucune certitude nouvelle », quelle que soit la lecture que j'en ai faite.** J'ai donc appliqué la règle fixée avant le chiffre : je me suis arrêté et je rapporte les exemples. Rien n'est retouché dans C. Le test reste dans la branche, marqué « todo » avec la mention « en attente de décision ». Il n'est pas désactivé en silence. Selon la règle de Game design, rien ne fusionne tant que Game design et Cohérence n'ont pas vu ces exemples.

B1, C1 à C4 et M1 à M5 sont faits. Le bloquant B1 est corrigé.

## Commits et contrôles

Deux commits au-dessus de `0026ad4f`, sur `worktree-agent-a3a475c18f7932cfa` (9 fichiers, +571 / −54). Rien n'est poussé ni fusionné.
- `191ea844` : les corrections de la revue de code (B1, C1 à C4, M1 à M5). L'ancien test des certitudes y est marqué « todo ».
- `d989e160` : le test « aucune certitude nouvelle » au critère de Game design, et le cas fixe de Cohérence par les vraies routes.

Contrôles sur `d989e160` (sorties dans `(scratchpad) backend-d187-*-r5.txt`) :
- tsc, les deux configurations : 0 erreur.
- `controle` : OK.
- Suite sans base : 520 tests, 519 réussis, 0 échec, 1 « todo » (le test des certitudes).
- `test:socle`, sur la base déjà lancée : 1 560 tests, 1 559 réussis, 0 échec, 1 sauté. C'est le saut habituel : `JOURNAL_DE_POSTGRES` est absent. Durée : 4 min 25 s.

## Les corrections de la revue

**B1 (bloquant).** Une manche ouverte n'est fermée aux proches sans place que si une place du jour la désigne.
- J'ai choisi une condition manche par manche, pas la condition globale de la revue (« le joueur a au moins une place »).
- La raison : la condition globale laisse un cas faux. Une seconde manche ouverte pendant le délai, dont les places sont refusées deux fois, perdrait quand même ses visages sans carte.
- Trois tests :
  - le jour de la mise en service, avec `sansReponse: ['Lea']` : Léa reste un visage ;
  - le double refus ;
  - la seconde manche du délai refusée deux fois.
- Ce que donnent ces tests selon le code :

  | Code | Échecs |
  |---|---|
  | Le code de la revue | 6 |
  | La condition globale | 2 |
  | Ma condition, manche par manche | 0 |

- La phrase de `DECISIONS-TECHNIQUES.md` sur les deux refus est corrigée.

**C1.** Un verrou par joueur et par jour pour les places, la clé `'places:'`.
- Qui le prend :
  - `placer`, avant sa première lecture ;
  - un geste, avant la ligne de la manche ;
  - l'ouverture, après le verrou du cercle et les lignes d'éveil ;
  - Aujourd'hui, après les lignes d'éveil.
- Qui ne le prend jamais : les départs (Quitter, Tout effacer), le rejugement et la transaction de réponse. Il ne ferme donc aucun cycle.
- L'ordre est écrit dans `routes/revelation.ts`, au point 3 bis.
- Un test le vérifie avec deux transactions tenues.

**C2.** Pendant le délai, Aujourd'hui n'ouvre plus de transaction d'écriture avant de lire, sauf s'il faut fixer un éveil. L'ouverture du délai ne relit plus la journée. Un test : une lecture à 18h00:05 se termine en moins de 2 secondes, pendant qu'une autre transaction tient le verrou.

**C3.** Le rejugement manqué :
- il a son propre `detail`, `rejugement manque`, et une seconde tentative ;
- une faute de code (`TypeError`, `RangeError`, `ReferenceError`, `SyntaxError`) n'est pas retentée, et elle est écrite au journal avec son type ;
- `DECISIONS-TECHNIQUES.md` 1.5 a un nouveau paragraphe « Le rejugement manqué » : la ligne type, ce qui est normal, ce qui doit alerter, et le remède.

**C4.** Les tests manquants :
- la frontière du délai, testée par la route d'ouverture (18h00:20,999, puis 18h00:21) ;
- un geste pendant le délai n'écrit aucune place ;
- une manche déjà validée est rejugée ;
- le rejugement qui échoue une fois, puis deux fois ;
- D-011 en propriété sur les 400 mondes : 2 586 proches du délai comparés au même monde sans leur réponse, sur 2 052 journées.

**Les mutations.** Chaque correction a été retirée exprès, une à une. Les tests l'ont toujours vu. Les fichiers ont été restaurés, et la restauration vérifiée.

| Mutation | Tests qui échouent |
|---|---|
| C1 : sans le verrou des places | 2 |
| C2 : la transaction d'avant-lecture gardée pendant le délai | 2 |
| C3 : sans la seconde tentative | 4 |
| C3 : sans le `detail` | 4 |
| M1 : la lecture qui déclenche le rejugement retirée | 8 |

**M1 à M5.**
- **M1, réduit mais pas fermé.** La lecture qui déclenche le rejugement est déplacée juste avant le commit de la réponse. Il reste une fenêtre : une ouverture et un geste validés entre cette lecture et ce commit. La fermer coûterait une seconde transaction pour chaque réponse qui finit après 18h, au moment du pic, ou un verrou de plus sur chaque réponse. C'est écrit en tête de `repondre.ts`.
- **M2.** Le champ du modèle est écrit en tête de `delai-au-hasard.ts`.
- **M3.** Nommé en tête de `repondre.ts` : jusqu'à 10 secondes de plus, seulement pour les réponses qui finissent après une ouverture.
- **M4 et M5.** Les commentaires sont faits :
  - M4 : la seconde du délai couvre toute la transaction de réponse ;
  - M5 : la borne de 18h00:00,000 est incluse, avec la migration 0002 et le test qui la garde.

## Le test « aucune certitude nouvelle »

**La méthode.** Elle suit la partie 4 de Game design.
- 150 familles de petits mondes :
  - chacune a 3 ou 4 proches, 2 ou 3 cercles, et au moins un proche dans deux cercles ;
  - une ou deux manches s'ouvrent à 18h00:01 ;
  - toutes les combinaisons de ce que font les proches : pas de réponse, une réponse enregistrée avant 18h, ou une réponse en vol.
- L'écran : ce que Marie voit à chaque ouverture du délai, puis la vue finale de chaque manche (le nombre de cartes et les visages, ou une manche sautée).
- La référence : D-187 en un seul calcul, les réponses en vol tenues pour enregistrées.
- Une certitude est nouvelle si le même écran ne la porte pas sous la référence, ou si cet écran n'existe pas sous la référence.
- Le test bloque sur « il n'a pas répondu ». Une certitude obtenue par élimination compte.
- Le coût est faible (2,5 secondes) : je n'ai pas eu besoin de borner aux petites familles.

**Les trois contrôles tiennent.**
- V1 et V2, faussées exprès, sont prises : 1 739 et 1 056 certitudes « il n'a pas répondu » nouvelles.
- Le cas fixe de Cohérence donne le même écran avec C, dans le moteur et par les vraies routes, que Hugo n'ait pas répondu ou que sa réponse soit en vol. Avec V1 et V2 posées en mutations temporaires du serveur, le test échoue pour chacune.
- D-187 sans délai et sans réponse en vol donne 0.

**Le résultat pour C : bloquant.**

| Écran retenu | « Il n'a pas répondu » nouvelles | Sur des écrans absents de la référence | « Il a répondu » nouvelles |
|---|---|---|---|
| Tout ce que Marie voit (le critère tel qu'écrit) | 917 | 912 | 2 386 |
| La vue finale seule (essai de sensibilité) | 8 | 8 | 278 |

Le détail par genre, pour « il n'a pas répondu » :
- critère tel qu'écrit : 316 manches sautées et 601 autres ;
- vue finale seule : 4 manches sautées et 4 autres.

Le détail par genre, pour « il a répondu » (compté, ne bloque pas), au critère tel qu'écrit : 1 772 « cartes égales aux visages » et 614 autres.

**Même sans aucune réponse en vol, C ne fait pas zéro :** 12 certitudes « il n'a pas répondu » nouvelles au critère tel qu'écrit, 10 en vue finale seule. Game design attendait zéro « par construction ». C'est vrai pour D-187 sans délai, pas pour C. La seconde cause, plus bas, l'explique.

**J'ai trouvé deux causes.**

1. **Le moment où une carte arrive se voit à l'écran.** Cette cause seule fait monter le chiffre de 8 à 917.
   - Exemple (famille 1) :
     - « Amis » compte Hugo, Léa, Paul et Zoé ; « Famille » compte Hugo, Paul et Zoé.
     - À 18h00:01, « Amis » est refusée : elle n'a encore aucune carte.
     - À la fin, « Amis » a une carte et quatre visages, et « Famille » est sautée.
     - Ce sont les mondes où Léa, Paul ou Zoé a une réponse en vol, et personne d'autre n'a répondu.
     - Il est donc sûr que Hugo n'a pas répondu.
   - Pourquoi c'est compté : sous la référence, une ouverture refusée veut dire « aucune carte de la journée ». Cet écran n'y existe donc pas, et toutes ses certitudes comptent comme nouvelles.
   - Ma lecture : la même vue finale porte la même certitude sous la référence. L'information gagnée porte sur le proche en vol (« il a répondu »), mais le critère la compte sur tout le monde.

2. **Le moteur ne redonne pas le même calcul quand on lui fixe une partie de son propre résultat.** Cette cause tient en vue finale seule, et elle existe sans aucune réponse en vol.
   - Le mécanisme : la règle des proches partagés (R8, dans `regles/cartes.ts`) place ces proches l'un après l'autre. Chacun voit les manches telles que les précédents les ont laissées. Le fichier le dit lui-même : c'est une « précision du moteur, la règle n'en dit rien ».
   - Exemple (famille 101, aucune réponse en vol) :
     - « Amis » compte Hugo et Léa, « Famille » compte Léa et Paul, « Club » compte Paul seul.
     - Hugo n'a pas répondu ; Léa et Paul ont répondu avant 18h.
     - Marie ouvre « Club » à 18h00:01. La manche montre une carte, celle de Paul, et ce visage est fixé.
   - Avec un seul calcul (la référence) :
     - Léa va dans « Amis », puisque son absence viderait « Amis » et que « Famille » a encore Paul ;
     - Paul va dans « Club », par tirage ;
     - « Amis » montre une carte avec les visages de Hugo et Léa, et Hugo reste couvert.
   - Avec C :
     - Paul est déjà fixé dans « Club » ;
     - après le délai, l'absence de Léa viderait « Amis » comme « Famille » ;
     - un tirage l'envoie dans « Famille » ;
     - « Amis » est sautée, et il est sûr que Hugo n'a pas répondu.
   - Je l'ai montré dans le moteur lui-même, sur la fonction que le serveur appelle (`repartirLaJournee`).
   - Ampleur : 13 mondes sur 1 848 sans réponse en vol (dans 10 familles) ont une vue finale de C différente de celle du calcul unique.
   - Une piste, que je n'ai ni construite ni testée : après le délai, prendre d'abord le calcul unique, et ne garder les places fixées par une ouverture que s'il les contredit. Sans réponse en vol, le calcul unique redonne ce que la manche ouverte montre déjà, et cette cause disparaîtrait.

**Les autres exemples, un par genre.**
- « Il n'a pas répondu », manche sautée (famille 2) :
  - « Amis » (Hugo, Léa) et « Famille » (Zoé) sont refusées toutes les deux à 18h00:01 ;
  - à la fin, « Famille » montre une carte avec le visage de Zoé, et « Club » une carte avec le visage de Paul ;
  - c'est la première cause.
- « Il n'a pas répondu », autre genre (famille 102, vue finale seule) :
  - après le délai, Léa passe dans « Famille », et « Amis » est sautée ;
  - Paul n'apparaît nulle part : « Club » est ouverte et fermée aux proches sans place, et « Amis » est sautée ;
  - c'est la seconde cause.
- « Il a répondu », cartes égales aux visages : l'exemple type déjà transmis (famille 4).

**L'ancien critère, gardé comme chiffres du rapport.**
- Sur 31 833 paires (monde, proche), C gagne 302 certitudes et en perd 3 465.
- Les 155 « il n'a pas répondu » se partagent en 144 manches sautées et 11 autres.
- Les 147 « il a répondu » se partagent en 139 « cartes égales aux visages » et 8 autres.
- Sans réponse en vol :
  - C en a 10 : 4 « il n'a pas répondu » (autres), puis 3 « cartes égales aux visages » et 3 autres ;
  - D-187 sans délai en a 26 : 14 « il n'a pas répondu » (3 manches sautées, 11 autres), puis 12 « il a répondu » (4 « cartes égales aux visages », 8 autres).
- Je n'ai pas tiré d'exemple propre à chaque genre de l'ancien critère : les exemples ci-dessus sont ceux du nouveau critère.

## Limites

- **B1 :**
  - Un cas limite n'est pas couvert. Si le seul proche montré dans une manche efface son compte avant le calcul d'après le délai, la manche n'est plus fermée.
  - Les trois tests sont écrits d'après le comportement de `2897567e`. Je ne les ai pas rejoués sur `2897567e` lui-même.
- **La seconde cause** est montrée dans le moteur et dans le modèle, pas reproduite par les vraies routes.
- **Le modèle d'écran est partiel.** Il ne relève pas l'état de chaque cercle dans Aujourd'hui à 18h00:01. Le relever pourrait changer le compte du critère tel qu'écrit ; je ne l'ai pas mesuré.
- **Les mondes sont inventés :** petites familles, toutes les ouvertures à 18h00:01. Les chiffres ne sont pas des fréquences réelles.
- **Restent ouverts, comme avant cette ronde :**
  - la fenêtre de M1 et M3 ;
  - le temps d'écriture, qui n'a pas de borne ;
  - l'interface, que je n'ai pas testée dans un navigateur ;
  - la perte du scénario S1 (53,8 %), que rien dans cette ronde ne change.
- **La ronde a pris nettement plus que les 45 minutes visées,** à cause du test des certitudes.
- Je n'ai rien ouvert sous `jeu/textes/` ni sous `docs/essai/`, ni aucun rapport `tension-t-*`. Je n'ai fait aucune recherche dans ces dossiers. Je n'ai touché ni au calcul du portrait, ni à la base de test, ni à `main`.
