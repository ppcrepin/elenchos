# Lot 7 écrans, phase 14 : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot 7 écrans du 24 décembre 2026. Travaux en cours, non relus.*

Copie `(copie du lot 7 écrans)`, branche `lot-7-ecrans`, au-dessus de `12565df`. Rien n'est poussé, rien n'est fusionné, aucun commit n'est réécrit.

## Les commits

| Commit | Point | Sujet |
|---|---|---|
| `bffed8f` | 1 | Une liste des cercles vide montre la panne et « Réessayer » ; trois tests |
| `79c32da` | 2 | La vérification qui ne prouvait rien est retirée |
| `ecbbcf5` | 3 | Deux commentaires de `cercles.js` mis à jour |
| `3f7c0e5` | 4 | Un test pour la panne remplacée par le cercle d'une lecture ancienne ; l'attente des demandes retenues bornée à dix secondes |
| `18cf883` | 1, suite | Le test de la liste vide joue la sortie vers « nommer un cercle » |

En tout : `cercles.js`, 23 lignes ajoutées et 7 retirées, commentaires compris ; `reglages.test.ts`, 101 lignes ajoutées et 5 retirées.

## 1. L'écran vide sur une liste vide

**Ce qui se passait.** Une liste des cercles vide laissait l'écran vide et occupé, sans « Réessayer ». Elle arrive quand l'état n'est plus à jour : le joueur a quitté son dernier cercle sur un autre appareil.

**La correction**, dans `chargerCercle` :
- une liste vide ne compte que pour la dernière lecture. Une plus ancienne ne se range pas : elle n'efface ni le cercle à l'écran, ni le cercle choisi ;
- pour la dernière lecture, le cercle à l'écran part d'abord, puis la panne se note. Dans l'autre ordre, `noterLaPanne` garderait le cercle ;
- « Réessayer » relit l'état, qui mène à « nommer un cercle ». Ce bouton existait déjà : il relit l'état dans tous les cas de panne ;
- le chargement ne relit jamais l'état lui-même. Sinon, il bouclerait tant que l'état dirait encore « jeu » ;
- si « Tes cercles » était ouverte ou demandée, la demande tombe : la feuille ne proposerait aucun cercle.

**Les tests** (dans `reglages.test.ts`) :
- **Une relecture seule, liste vide**, Famille à l'écran :
  - l'écran montre la panne et « Réessayer », la main sur la panne ;
  - l'état n'est pas relu avant « Réessayer », il l'est une fois après ;
  - l'état relu est celui d'un joueur sans cercle : l'écran « nommer un cercle » s'affiche, avec « Tu n'es plus dans aucun cercle ». La sortie est donc jouée, pas seulement lue.
- **« Tes cercles » ouverte, la même relecture** : la panne s'affiche, sans la feuille.
- **Famille à l'écran, la dernière lecture en échec, puis la liste ancienne vide** :
  - Famille reste ;
  - preuve sans attente : « Tes cercles » propose encore Famille et Amis.

**Les contre-épreuves.** Elles jouent les dix-sept tests de lectures croisées de Le Cercle sur `reglages.test.ts`. Après chaque variante, `cmp` a confirmé que `cercles.js` était rendu identique.

| Variante de `cercles.js` | Résultat |
|---|---|
| Témoin, sans changement | 17 sur 17 |
| Le fichier de la phase 13 (`12565df`) | Les trois nouveaux tests tombent |
| La panne notée avant que le cercle parte | La relecture seule et « Tes cercles » ouverte tombent |
| La demande de feuille gardée | « Tes cercles » ouverte tombe |
| La liste ancienne vide rangée | Famille à l'écran, liste ancienne vide, tombe |
| L'état relu par le chargement | La relecture seule et « Tes cercles » ouverte tombent |

Après `18cf883`, j'ai rejoué le fichier de la phase 13 sur le premier test : il tombe toujours.

**Le texte de la panne est inexact dans ce cas.** L'écran dit « Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. » Or Elenchos a répondu, et il n'y a rien à attendre.
- **Pourquoi je ne me suis pas arrêté.** Le geste est le bon : un seul toucher sur « Réessayer » mène au bon écran, qui dit lui-même « Tu n'es plus dans aucun cercle ». Le joueur qui attend quand même revient à cet écran au retour au premier plan, puisque l'état est relu. Je n'ai pas jugé qu'un texte nouveau était nécessaire pour sortir de l'impasse. Le cas reste étroit : deux appareils, et le dernier cercle quitté sur l'autre.
- **Ce que je recommande à UX.** Un texte juste serait meilleur. Si UX en écrit un, il se pose à un seul endroit : l'appel `noterLaPanne(null)` de la liste vide.
- **Si vous jugez qu'il faut ce texte avant d'intégrer,** `bffed8f` et `18cf883` sont à retenir jusque-là. Les autres commits n'en dépendent pas, sauf le commentaire de `ecbbcf5`, qui décrit le rangement d'une liste vide.

## 2. La vérification qui ne prouvait rien

C'était la première vérification des tests Z1, Z1bis et Z5, « la liste ancienne rangée ». Elle passait aussi sur le code fautif : entre la liste ancienne et son cercle, l'écran n'est pas redessiné. Je l'ai retirée, et le commentaire des tests dit pourquoi il n'y a rien à vérifier à ce moment-là.

**Contre-épreuve.** Sur le `cercles.js` de la phase 12, les trois tests tombent toujours, à la vérification qui reste, « son cercle en échec ».

## 3. Les deux commentaires

- **Dans `chargerCercle`.** « Une plus ancienne range la liste, mais pas l'écran » était faux pour une liste vide, qui effaçait le cercle à l'écran. Depuis `bffed8f`, une liste ancienne vide ne se range plus. Le commentaire dit désormais : une lecture plus ancienne « range sa liste, si elle n'est pas vide (plus haut), mais ne touche pas à l'écran ».
- **Le commentaire des compteurs.** Il dit désormais que `derniere` décide aussi de l'effacement de la panne et de « pas encore servi » dès la liste, et du rangement d'une liste vide.

Aucun code ne change dans ce commit.

## 4. La panne remplacée par le cercle d'une lecture ancienne

**Le test :**
1. Le joueur choisit Amis ; la relecture plus récente échoue, et la main est posée sur « Réessayer ».
2. La liste ancienne arrive, puis son cercle.
3. « Amis ▾ » remplace la panne, et la main va sur son titre.

**Les contre-épreuves :**
- sans l'effacement de la panne au cercle rangé, il tombe, avec le test (b) ;
- quand la panne part sans que la main soit rendue au titre, il tombe aussi, avec (b) ;
- si la liste ancienne est jetée quand la panne est à l'écran, il tombe et (b) passe. C'est le chemin qu'il est seul à jouer. Z1 et Z1bis tombent aussi, puisqu'ils passent par la même liste.

**Une aide des tests corrigée au passage.** La dernière contre-épreuve a montré un défaut de l'aide `retenirPendant` : elle attendait sans fin une demande qui ne partait pas, ce qui arrêtait toute la série. Elle fait désormais tomber le test en dix secondes, avec un message (« 3 demandes retenues attendues, 2 parties »).

## Remarque 5

Telle quelle.

## Les vérifications de fin

Toutes au premier plan. La base jetable a tourné sur le port 55114 ; elle est arrêtée, son dossier effacé, et le port est libre.

| Vérification | Résultat |
|---|---|
| tsc du serveur, tsc de l'interface | 0 et 0 |
| Le contrôle, sorti dans un fichier, puis lu | 0 ; « Contrôle : OK » |
| build | 181 sur 181 |
| Interface | 47 sur 47 |
| Règles | 105 sur 105 |
| Socle | 794 sur 794 (153 s) |
| Navigateur, première part, avec les variables de la base | 245 sur 245 (255 s) |
| Navigateur, seconde part, avec les variables de la base | 328 sur 328 (298 s) |
| Les contre-épreuves de chaque nouveau test | Voir les points 1, 2 et 4 |

Le navigateur compte 573 tests : les 569 de la phase 13, plus les quatre nouveaux.

Migration : non.

## Limites

- **Le texte de la panne est inexact pour une liste vide** (point 1). C'est le choix à faire trancher par UX.
- **La sortie vers « nommer un cercle » est jouée avec un état que le test fabrique.** Ni le vrai serveur ni deux vrais appareils ne l'ont jouée. Je n'ai pas vérifié qu'un même compte peut être ouvert sur deux appareils à la fois.
- **Un cas n'a pas de test.** Une liste vide arrivée pendant qu'une sous-page est ouverte (les barres) montre la panne à la place des barres. Je l'ai lu dans le code, sans le jouer.
- **La stabilité est peu éprouvée.** Les nouveaux tests ont réussi à chaque passage sur le code corrigé : seuls, en contre-épreuve, puis dans la seconde part. C'est environ cinq passages chacun, loin des trente de S3.
- **Le test de Famille avec une liste ancienne vide** attend 300 ms, puis vérifie que Famille est restée. Une preuve sans attente suit : « Tes cercles » propose encore Famille et Amis.
- **Un faux pas de ma part, sans conséquence.** Un `git checkout` sur `reglages.test.ts` a effacé le test du point 4, qui n'était pas encore commité. Je l'ai réécrit à l'identique avant le commit.
- **D'autres processus tournaient sur la machine pendant mes séries**, ceux d'une autre relecture. Je n'y ai pas touché.
