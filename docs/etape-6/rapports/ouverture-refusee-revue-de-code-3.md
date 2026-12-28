<!-- Troisième revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Une ouverture de manche refusée : la troisième revue de code

**Verdict : rien à corriger avant l'envoi.** Le constat 1 est fermé, je ne trouve aucune boucle par lecture, et le parcours sans refus est celui de `main`. Trois remarques mineures peuvent attendre la première mise à jour.

Revue par lecture seule. Je n'ai rien lancé ni modifié. Je n'ai pas d'outil pour lancer `git diff` : j'ai lu le patch du tour, le fichier corrigé, et le même fichier dans la copie principale, qui porte encore la case unique de `main`.

## Réponses aux cinq questions

1. **Le constat 1 est-il fermé ?** Oui.
2. **Une boucle, avec l'un des refus ?** Non, pour aucun des sept.
3. **Le parcours normal est-il celui de `main` ?** Oui, à l'identique.
4. **Un recul par rapport à `main` ?** Aucun trouvé.
5. **Les tests nouveaux peuvent-ils échouer ?** Oui, les deux tests du constat 1 échouent sans la correction ; les cinq autres décrivent un comportement inchangé.

## Constats

### À corriger avant l'envoi

Aucun.

### Conformes

**1. Le constat 1 est fermé.** (`deviner.js`, lignes 311, 321 à 323, 662)
- Famille est refusée, puis Aujourd'hui est relu à l'heure t1. Le frein de Famille vaut t1, car l'Aujourd'hui rendu par un geste est vidé avant la relecture (ligne 286).
- Amis s'ouvre, le joueur la valide, et la réponse de « Valider » arrive à tV, après t1.
- Au dessin suivant, `dernierAujourdhui()` vaut tV, plus récent que le frein : l'ouverture de Famille part, sans rechargement.

**2. Pas de boucle : le frein et sa levée lisent la même heure.** Un échec pose le frein à l'heure du dernier Aujourd'hui reçu. Le dessin qui suit compare cette heure à elle-même et n'envoie rien. Il faut un Aujourd'hui strictement plus récent, et un refus n'en produit jamais deux.

| Refus de l'ouverture | Ce qui se passe | Lignes |
|---|---|---|
| `etape_incorrecte`, `introuvable` | L'Aujourd'hui du geste est vidé, l'état est relu une fois, le frein est posé après cette relecture. | 285 à 294 |
| `non_connecte` | Même chemin. Si la session change, la garde de session ne pose rien et la mémoire repart de zéro. | 293, 140 à 155 |
| `mise_a_jour_requise` | Même chemin, puis l'écran de mise à jour remplace Deviner. | 285 à 294 |
| `trop_de_demandes`, `erreur_serveur` | Rien n'est relu. Le frein prend l'heure de l'Aujourd'hui du geste s'il est le plus récent. C'est ce qui ferme la boucle des 923 envois. | 296 à 297, 311 |
| Sans réponse | Un seul renvoi. S'il échoue aussi, le frein est posé de la même façon. | 251 à 258 |

J'ai aussi vérifié trois points qui auraient pu rouvrir une boucle :
- **La relecture est bien attendue.** `actualiser` attend le chargement d'Aujourd'hui avant de rendre la main (`app.js`, ligne 399). Le frein est donc posé après lui, jamais avant.
- **Le dessin fait pendant la relecture n'envoie rien.** Le geste est encore en cours (`memoire.occupe`).
- **Une ouverture réussie qui présente un autre cercle freiné** relance celui-ci une fois. S'il est refusé, le report remonte tous les freins. La chaîne est bornée par le nombre de cercles, puisqu'un cercle ouvert avec succès garde sa marque.

**3. Le parcours normal est celui de `main`.** Sans échec, la table est vide. La condition s'arrête à `ratee === undefined`, et `dernierAujourdhui()` n'est même pas appelée. Il reste « pas déjà partie et pas de geste en cours », comme sur `main`. `ouvertureRatee` n'est appelée que sur un échec.

**4. Pas de recul par rapport à `main`.**
- **Refus affichés et ouverture sans réponse.** Sur `main`, le frein portait l'heure du dernier chargement. Ici il porte une heure égale ou plus tardive, mais toujours antérieure à l'échec. Tout chargement venu après l'échec le lève, comme sur `main`.
- **Refus qui font relire l'état.** `main` restait bloqué jusqu'à la fermeture de l'application. Ici l'ouverture repart au chargement suivant.
- **Le seul écart connu** est celui du constat 6 de la seconde revue : un cercle déjà freiné peut attendre un chargement de plus. Il est voulu, et inchangé à ce tour.

**5. Les deux tests du constat 1 peuvent échouer.**
- **Le compte des gestes est juste.** Le serveur simulé compte tous les gestes de Deviner. « Valider » est le troisième, donc la troisième ouverture est bien le geste 4, celui que le second test refuse.
- **Test 1.** Sans la correction, la troisième ouverture ne part pas, et le test tombe par dépassement de délai. Il vérifie aussi qu'aucune lecture d'Aujourd'hui n'a eu lieu.
- **Test 2.** Avec le remède de la seconde revue, le compte exact de trois ouvertures casse après 800 ms. Sans aucune correction, il tombe comme le test 1.
- **Pas de faux vert par l'attente.** `.hier-cercle` n'existe que sur une manche ouverte (ligne 389). L'attendre ne passe donc pas sur l'écran vide.
- **Les cinq autres tests** (trois « bloqué », deux `mise_a_jour_requise`) sont verts sur `main` comme ici, d'après l'auteur. Ce sont des constats de comportement, pas des tests de la correction. Ils échoueraient si une boucle apparaissait, car ils comptent les ouvertures.
- **Les retouches des constats 7 et 8** sont correctes. Le drapeau `oublie` est vérifié : le test ne peut pas passer sans avoir agi.

### Mineurs, peuvent attendre

**6. Un commentaire n'est plus exact.** (`deviner.js`, lignes 66 à 70) Il dit encore « l'heure de l'Aujourd'hui chargé » et « nouveau chargement ». C'est maintenant chargé ou rendu par un geste. Aucun effet sur le code.

**7. `erreur_serveur` et l'ouverture sans réponse après « Valider » n'ont pas de test propre.** `erreur_serveur` suit exactement les lignes de `trop_de_demandes`, qui est testé. L'ouverture sans réponse suit une autre branche (ligne 256), jugée par lecture seule. `introuvable` et `non_connecte` ne sont pas testés un par un sur l'ouverture, ce que D-188 point 7 note déjà.

**8. Après « Valider », un refus `trop_de_demandes` laisse l'écran d'attente avec sa phrase et sans bouton**, jusqu'au chargement suivant. C'est le comportement de `main` pour ce refus. C'est une question pour UX, après Apple (D-188 point 7).

## Décisions antérieures touchées

Aucune par le diff : aucun mot à l'écran ne change. Selon D-188 point 6, cette revue remplit la condition « une troisième revue courte qui ne laisse rien à corriger ». Les autres conditions restent à constater par l'orchestrateur, dont les suites sur l'arbre exact qui part.

## Limites

- **Lecture seule, rien lancé.** Les « rouge avant, vert après » et les 923 envois viennent du rapport de l'auteur. Je n'ai pas ouvert ses sorties dans le scratchpad.
- **Je n'ai pas lancé `git diff e942694d..8bfb9f80`.** La comparaison avec `main` repose sur `jeu/public/ecrans/deviner.js`, qui porte la case unique et le texte que le patch 0001 retire. Je n'ai pas pu vérifier la branche de cette copie. Je n'ai donc pas confirmé moi-même que le diff complet ne touche que deux fichiers.
- **L'absence de boucle est un raisonnement, pas une mesure.** Le serveur réel n'a pas tourné.
- **Rien n'a été vu dans WebKit ni sur un iPhone.** Le raisonnement suppose une horloge monotone (`performance.now()`) qui se comporte dans la vue web d'iOS comme dans Chrome. Je n'ai pas de raison d'en douter, mais ce n'est pas vérifié.
- **Fichiers lus en partie** : `deviner.js` (lignes 30 à 340 et 600 à 710), `aujourdhui.js` (36 à 160 et 185 à 275), `app.js` (353 à 402), le serveur simulé (50 à 95) et les tests du patch. Dans `docs/decisions.md`, je n'ai lu que D-188. Je n'ai pas relu `docs/projet.md`, faute de temps. Le « aucune » vaut pour ce que le diff touche.
- **Le troisième cas, côté serveur**, laisse toujours Répondre inaccessible, avec ou sans cette correction.
- Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/`, ni dans les rapports `tension-t-*`.

Fichiers :
- .claude/worktrees/agent-a7ec140fd0072a6ce/jeu/public/ecrans/deviner.js
- .claude/worktrees/agent-a7ec140fd0072a6ce/jeu/tests/navigateur/deviner.test.ts
- .claude/worktrees/agent-a7ec140fd0072a6ce/jeu/public/ecrans/aujourdhui.js
- .claude/worktrees/agent-a7ec140fd0072a6ce/jeu/public/app.js
- jeu/public/ecrans/deviner.js
- (scratchpad) orch-ouverture-diff-4.patch
- docs/etape-6/rapports/ouverture-refusee-revue-de-code-2.md
- docs/etape-6/rapports/ouverture-refusee-geste-et-seconde-correction.md
- docs/etape-6/attente/ouverture-refusee/0001-Deviner-une-ouverture-de-manche-refus-e-repart-au-ch.patch
- docs/decisions.md (D-188, ligne 4527)
