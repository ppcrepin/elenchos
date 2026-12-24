# Lot 7 écrans, phase 13 : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot 7 écrans du 24 décembre 2026. Travaux en cours, non relus.*

Copie `(copie du lot 7 écrans)`, branche `lot-7-ecrans`, au-dessus de `dd66948`. Rien n'est poussé, rien n'est fusionné, aucun commit n'est réécrit.

## Les commits

| Commit | Sujet |
|---|---|
| `da18252` | Constat 1 : une liste ancienne rangée n'efface plus la panne ni « Bientôt ici » ; quatre tests |
| `12565df` | Remarque 1 : un commentaire sur ce que vit le joueur quand une réponse ancienne remplace « introuvable » |

En tout : `cercles.js`, 15 lignes ajoutées et 4 retirées ; `reglages.test.ts`, 70 lignes ajoutées.

Le point 2 n'a pas de commit : la phrase fausse n'est écrite dans aucun commentaire du code (détail plus bas).

## 1. Constat 1 : l'écran figé, vide, sans « Réessayer »

**Ce qui se passait (sonde Z1 de la revue).**
1. Le joueur choisit Amis ; la liste de cette lecture A tarde.
2. Il revient au premier plan ; la lecture B échoue. L'écran montre la panne et « Réessayer ».
3. La liste de A arrive. B n'a rien rangé, donc elle se range. Elle effaçait au passage la panne.
4. Le cercle de A échoue. A n'est pas la dernière lecture : son échec ne se note pas.

L'écran restait vide et occupé, sans titre ni « Réessayer ». Avec une erreur 500 au lieu d'une coupure, c'était pareil (Z1bis). Avec « introuvable » en 2, c'était encore pareil : « Bientôt ici » s'effaçait (Z5).

**La correction.** J'ai pris celle de la revue. Elle est juste :
- dès la liste, seule la dernière lecture efface la panne et « pas encore servi » ;
- une plus ancienne range la liste et le cercle choisi, mais ne touche pas à l'écran ;
- son cercle rangé efface la panne et « pas encore servi ».

Pourquoi c'est juste :
- seule la dernière lecture voit son échec noté ; il est donc logique qu'elle seule efface ce qu'un échec a posé, tant qu'aucun cercle ne le remplace ;
- si la dernière lecture range la liste puis échoue au cercle, son échec se note ; l'écran ne reste pas vide ;
- une lecture ancienne qui réussit jusqu'au cercle remplace la panne par le cercle, comme en phase 12 (test (b)) ;
- le retour de la main au titre ne change pas : il suit l'effacement de la panne, aux deux mêmes endroits.

**Les tests** (dans `reglages.test.ts`) :
- Amis choisi, puis la dernière lecture en échec, la liste ancienne, et son cercle en échec. Le test tourne deux fois : avec une coupure, puis avec une erreur 500. La panne et « Réessayer » restent après la liste, puis après le cercle en échec ; « Réessayer » montre ensuite Amis.
- La dernière lecture dit « introuvable », puis la liste ancienne arrive, et son cercle échoue. « Bientôt ici » reste.
- Le comportement gardé de la sonde Z4 (point 3).

**Les contre-épreuves.** Elles ont rejoué les quatorze tests de lectures croisées de Le Cercle : les tests (a) à (e), les phases 9 à 12, et les quatre nouveaux. Après chaque contre-épreuve, `cmp` a confirmé que `cercles.js` était rendu identique.

| Variante de `cercles.js` | Résultat |
|---|---|
| Témoin, sans changement | 14 sur 14 |
| Le fichier de la phase 12 (`dd66948`) | 11 sur 14 : les trois nouveaux tests du constat tombent |
| Sans la garde « dernière lecture » à la liste | 11 sur 14 : les trois mêmes tombent |
| Sans l'effacement de « pas encore servi » au cercle rangé | 13 sur 14 : le test de Z4 tombe |
| Sans l'effacement de la panne au cercle rangé (garde de la phase 12) | 13 sur 14 : le test (b) tombe toujours |
| Sans la garde de l'échec ancien à la liste (garde de la phase 12) | 13 sur 14 : son test tombe toujours |

## 2. La phrase fausse

La phrase était « la dernière lecture laisse toujours un état final ». Elle figurait à trois endroits :
- **le rapport de la phase 12** dans le scratchpad (`(scratchpad de la session) lot7-ecrans-phase12-rapport.md`, ligne 31). Je l'ai corrigée : la phrase dit désormais « bien un état final », et une note datée de la phase 13 dit pourquoi « toujours » était faux ;
- **la copie de ce rapport dans le dépôt** : `docs/etape-6/rapports/lot7-ecrans-phase12-construit.md`, ligne 33. Je n'y ai pas touché : elle est hors de ma copie. Elle est à corriger de la même façon ;
- **le message du commit `cd0992b`**, sous une forme voisine : « sans quoi l'écran pouvait rester vide et occupé pour toujours ». Cette phrase laisse croire que ma règle l'évitait. Un commit ne se réécrit pas : le message de `da18252` corrige ce point.

Aucun commentaire du code ne la contient. Je l'ai cherchée dans `cercles.js` et `reglages.test.ts`, avec « état final », « laisse toujours », « pour toujours » et « sans issue ».

**Ce qui est vrai maintenant.** Les chemins des sondes Z1, Z1bis et Z5 finissent sur un état que le joueur peut quitter. Je n'écris pas « toujours » : une sonde de cette phase montre un autre écran vide (voir les limites).

## 3. Remarque 1 (sonde Z4) : comportement gardé

Je n'ai rien changé au comportement. Le commentaire est dans `chargerCercle`, juste au-dessus du rangement du cercle.

**Ce que vit le joueur :**
1. Le Cercle est relu deux fois, par exemple à deux retours au premier plan.
2. La lecture la plus récente répond « introuvable » : il voit « Bientôt ici ».
3. La lecture plus ancienne réussit ensuite, jusqu'au cercle : il voit son cercle, « Famille ▾ », comme si Le Cercle était servi.
4. La lecture suivante remontrera « Bientôt ici » si le serveur le dit encore.

**Après la correction du point 1,** l'état final est le même que dans la revue. Le test qui fixe ce comportement tourne. Le comportement tient à une seule ligne : l'effacement de « pas encore servi » au rangement du cercle. Sans elle, « Bientôt ici » resterait (contre-épreuve ci-dessus). Si UX préfère que l'« introuvable » récent l'emporte, c'est là que se fait le changement.

## 4. Remarque 2

Aucun changement.

## Les vérifications de fin

Toutes au premier plan. La base jetable a tourné sur le port 55114 ; elle est arrêtée, son dossier effacé, et le port est libre.

| Vérification | Résultat |
|---|---|
| tsc du serveur, tsc de l'interface | 0 et 0 |
| Le contrôle, sorti dans un fichier, puis lu | 0 ; « Contrôle : OK » |
| build | 181 sur 181 |
| Interface | 47 sur 47 |
| Règles | 105 sur 105 |
| Socle | 794 sur 794 (165 s) |
| Navigateur, première part | 245 sur 245 (344 s) |
| Navigateur, seconde part | 324 sur 324 (387 s) |

Le navigateur compte 569 tests : les 565 de la phase 12, plus les quatre nouveaux. Avant le premier commit, les fichiers des Réglages et de Le Cercle ont passé 145 sur 145.

Une erreur de ma part : j'ai lancé la première part une première fois sans les variables de la base. Elle a donné 243 tests réussis et 2 annulés, ceux du test de bout en bout, qui exige la base. Relancée avec les variables : 245 sur 245.

Migration : non.

## Limites

- **Un autre écran vide existe, et je ne l'ai pas corrigé.** Une liste des cercles qui revient vide (aucun cercle) laisse l'écran vide et occupé, sans panne ni « Réessayer ». Une sonde de cette phase le montre dans deux cas :
  - une lecture seule, la dernière ;
  - Famille à l'écran, l'échec de la lecture la plus récente, puis la liste ancienne vide.

  Ce trou ne vient pas des lectures croisées : il existait avant ces phases, et la consigne portait sur un seul point. Je suppose que l'état du jeu envoie ailleurs le joueur qui quitte son dernier cercle ; je ne l'ai pas vérifié. La sonde a été effacée de la copie après usage.
- **Les états finaux sont vérifiés par une attente fixe.** Après l'échec du cercle ancien, les tests attendent 300 ms, puis vérifient que rien n'a bougé. Un changement plus tardif leur échapperait. Les contre-épreuves montrent qu'ils voient bien le défaut de la phase 12.
- **La stabilité est moins éprouvée que celle de S3.** Les quatre nouveaux tests ont réussi à chaque passage sur le code corrigé, au moins six passages chacun : seul, en contre-épreuve, en groupe, puis dans la seconde part. C'est loin des trente passages de S3.
- **La correction ferme les chemins des sondes de la revue.** Je ne prétends pas qu'aucun autre chemin n'existe : la limite ci-dessus en est un.
- **Le commentaire des compteurs n'est pas à jour.** Il ne dit pas encore que `derniere` décide aussi de l'effacement de la panne dès la liste. Le commentaire placé à cet endroit du code le dit.
