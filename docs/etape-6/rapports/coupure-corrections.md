<!-- Recopié par l'orchestrateur depuis le rapport de l'agent (23 décembre 2026) ; l'outil de recopie a échoué. Chemins du scratchpad abrégés. -->

# Coupure : corrections de la revue et de Cohérence

Les sept constats de la revue et les onze corrections de Cohérence sont faits. Tous les tests passent, y compris deux passes du socle complet. Le worktree est propre et rien n'a été poussé.

## Branche et commits

Worktree `.claude/worktrees/agent-a34609761a0e70fdb`, branche `worktree-agent-a34609761a0e70fdb`, sur `542b721` :

| Commit | Contenu |
|---|---|
| `2352a44` | Fusion de `claude/elenchos-project-clarification-pov5du`, sans conflit |
| `91d73dc` | Constat 1 |
| `5bd3651` | Constat 2 |
| `0a73366` | Constat 3 |
| `aa4d59a` | Constat 4 |
| `cbdc7b1` | Constat 5 |
| `7c18ece` | Constat 6 |
| `bc1cad1` | Les trois documents (Cohérence 1 à 11, constat 7, le moment de D-107) |
| `f0a9caf` | Retouche du guide (refaire le lien, ce sont les gestes 1 à 6) |

**La fusion.** L'arbre fusionné est exactement la branche de travail plus les 23 fichiers de `542b721`. J'ai vérifié que les quatre guides en service sont identiques à ceux de la branche de travail. `jeu/node_modules` était déjà là.

**La branche de travail a avancé de 7 commits depuis** : D-106 des curseurs, `message-coupure.md`, entre autres. `git merge-tree` ne prévoit aucun conflit. Je n'ai pas refusionné.

**Le numéro.** « D-107 » est écrit partout, jamais « D-106 ». Je n'ai pas touché `docs/decisions.md`.

## Les constats de la revue

**1. Fait (bloquant).** Fichier `jeu/src/serveur/planificateur.ts`.
- `tic()` prend la génération avant tout `await` et la passe aux deux files, Apple et le web.
- Elle est revue avant chaque verrou et juste avant chaque `envoyer`.
- Après une coupure tombée pendant le tour, ni ménage, ni compte des jours, ni démonstration ne commencent.
- **J'ai ajouté une chose à la correction de la revue.** Un envoi dont le verrou est déjà pris quand la coupure tombe est gardé en mémoire. Rouvert le même soir, il part d'abord, sous ce verrou, une fois. Sans cela, ces appareils (8 au plus par file) n'auraient plus eu de message ce soir-là. La promesse « rouvert avant 18h30, le message part » aurait été fausse pour eux. Un redémarrage entre-temps perd ces envois, comme un arrêt entre le verrou et l'envoi : jamais deux fois.
- Tests ajoutés :
  - sans base, « coupé pendant la lecture du texte du soir » (Apple et le web) et « coupé entre le verrou et l'envoi » ;
  - avec base, la même coupure par la vraie ligne d'état ;
  - l'essai « coupé pendant l'envoi » compte maintenant les verrous des envois gardés.

**2. Fait.**
- Le jeton est d'abord comparé à l'empreinte que le serveur garde en mémoire (`lienConnu`). Juste, il ne passe par aucun seau.
- Tout autre jeton passe par deux seaux à lui, qui ne comptent que les refus : 30 par client et 300 en tout, par quart d'heure. Un jeton accepté est rendu au seau.
- La coupure ne puise plus dans les seaux des joueurs.
- Deux changements de comportement :
  - le corps est lu avant le limiteur, puisqu'il faut le jeton ; un corps mal formé reçoit donc 400 avant tout 429 ;
  - un lien refait il y a moins de 10 secondes n'est pas encore en mémoire, et une avalanche en cours peut le retenir jusqu'à la relecture suivante.

**3. Fait.** L'outil lit l'ancienne empreinte et la remet si un pas échoue après le remplacement. Il écrit alors l'une de deux phrases :
- « L'outil n'a pas pu faire ce geste. Rien n'a changé. »
- « L'outil n'a pas pu faire ce geste. Plus aucun lien ne vaut : refaites la ligne. »

J'ai gardé « Plus aucun lien ne vaut ». Le guide `lien-coupure.md` le dit, dans « Si ça bloque ».

**4. Fait.**
- Chacune des trois requêtes de la coupure abandonne au bout de 5 secondes (`query_timeout`).
- La page attend 15 secondes au plus, réponse lue comprise, puis dit « Ce lien ne marche pas ».

**5. Fait.** Le test attend la ligne « horloge en marche » au lieu de la lire tout de suite. La preuve inverse n'est lue qu'une fois la ligne d'une demande servie arrivée au journal.

**6. Fait, et j'ai écarté le jeton en mémoire seulement.** Raison : Safari recharge un onglet laissé de côté. La page dirait alors « Ce lien ne marche pas » à un porteur dont le lien marche.
- Ce que fait la page maintenant :
  - elle ne range qu'un jeton bien formé ;
  - elle l'efface à toute réponse 403 ;
  - elle relit l'état quand le lien est touché de nouveau dans le même onglet.
- Le commentaire et le contrat ne disent plus « retiré de l'historique ». Ils disent : retiré de la barre d'adresse et de l'entrée de l'onglet ; l'historique du navigateur peut garder l'adresse d'origine.

**7. Fait, sans code.** Le contrat et la page disent désormais que ce qui a déjà commencé au moment du geste va au bout : jusqu'à 8 envois de chaque côté, une demande déjà aiguillée, un ménage déjà lancé. Je n'ai pas modifié l'en-tête de la migration 0013, qui affirme trop : le contrat le relève.

## Les corrections de Cohérence

- **1 à 4 : faites.** D-107 est cité dans les trois documents. Le texte de la correction 2 est repris mot pour mot. D-078 est dit ratifié aux trois endroits. La page dit « Il n'y a que ces deux coupures ».
- **5 : faite.** Je n'ai pas écrit « Vous avez donné votre accord. ». La note d'équipe dit qu'elle est « à ajouter une fois l'accord reçu », et que le guide ne part qu'après cet accord écrit.
- **6 : faite.** J'ai vérifié la phrase dans l'outil et dans son test : « Lien prêt. Le jeu est coupé depuis 12 h 00. ». Le sous-point « trois lignes » est laissé au Vérificateur, comme Cohérence le demandait.
- **7 à 11 : faites.** Une seule extension : la correction 10 dit aussi que « la page de la coupure » a tourné dans Chromium, ce qui est vrai maintenant.
- **Le moment (D-107)** est écrit dans le « Quand » du guide, dans sa note d'équipe et au geste 3 de la page. Le lien ne retient pas l'invitation du père. Il est demandé avant l'envoi à Apple, si le porteur accepte le coût. Sinon, les conteneurs à 0 restent le seul geste.

## Les vérifications

| Vérification | Résultat |
|---|---|
| `tsc` serveur et interface, `controle` | OK |
| `npm run -s build`, sans `IGNORER_HORAIRES` | 194/194 (191 avant, plus 3 tests) |
| Suite sans base | C'est celle du build : 194/194 |
| Socle complet, PostgreSQL 16 jetable | 680/680, puis 680/680 (156 s et 148 s) |
| Test du vrai démarrage, 8 passes de suite | 8/8 |
| Suite navigateur complète (coupure et porte web comprises) | 255/255 |
| Passe WebKit, essai à blanc dans Chromium | réussi, 18 tests |

La base jetable est arrêtée et effacée. Les sorties sont dans le scratchpad de la session (`backend-v-*.txt`, `backend-c*-contre-epreuve*.txt`).

## Les contre-épreuves

Chaque essai remet l'ancien code un instant, puis le nouveau est remis ; le worktree est propre.

- **Constat 1.** Avec l'ancien planificateur, les deux tests échouent : 20 envois sur 20 partent après la coupure.
- **Constat 2.** Avec l'ancien code et la limite générale abaissée à 100 : il rend 403 là où le seau par client doit rendre 429 ; sans ces assertions, le jeton juste reçoit 429.
- **Constat 3.** Avec l'ancien outil, le test échoue dans les deux modes.
- **Constat 4.** Sans `query_timeout`, le test sur une table verrouillée pend, tué à 40 s. Avec l'ancienne page, l'essai du serveur muet échoue.
- **Constat 6.** Avec l'ancienne page, l'essai du jeton dans le navigateur échoue.
- **Constat 5.** Pas de contre-épreuve possible : c'est une course. Seulement les 8 passes réussies.

## Mes limites

- **Rien n'a été vu chez Scalingo, ni dans WebKit.** Le comportement de Safari sur l'iPhone n'est pas vérifié : onglet rechargé, `sessionStorage`, historique. J'ai écrit avec prudence ce que garde l'historique du navigateur.
- **Les envois gardés en mémoire sont perdus si le serveur redémarre** avant la réouverture.
- **Une tension mineure dans le guide.** L'outil dit « refaites la ligne », le guide dit « je vous dirai quand refaire les gestes 1 à 6 ».
- **Pour l'orchestrateur.** `message-coupure.md` (branche de travail) dit « Le message de 18h ne part plus ». La nuance du constat 7 s'applique : les envois déjà en vol (8 au plus de chaque côté) partent encore.
- **Second regard seulement.** Rien de tout cela n'est encore passé par Cohérence ni par le Vérificateur.
