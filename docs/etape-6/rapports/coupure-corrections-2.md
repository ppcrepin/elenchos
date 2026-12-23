<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Coupure : corrections de la seconde revue, et fusion

Tout est fait sur `worktree-agent-a34609761a0e70fdb`, dans `/home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb`. La tête est `27715ff` et l'arbre est propre. Je n'ai rien poussé.

## Commits, depuis `f0a9caf`

| Commit | Contenu |
|---|---|
| `d8a5ffa` | A et B (planificateur) |
| `67f95cc` | C (délai côté base, relecture après un échec) |
| `11c42df` | E et D (serveur) |
| `a06e5be` | F (outil) |
| `18c87b3` | G (page) |
| `0f57003` | Contrat, partie 13, et DECISIONS-TECHNIQUES, partie 7, pour A à G |
| `f8c2ac3` | H, 16 et 17 (la page et le guide) |
| `8db2288` | Fusion de la branche de travail : des documents seulement, sans conflit |
| `1901883` | Fusion de `a50ba` (`92af6e4`) : deux conflits, résolus comme la revue l'indique |
| `74b3f11` | « la coupure (`0013`), sur sa branche » devient « `0013-coupure.sql` (`coupure`) », rien d'autre |
| `43b340f`, `b96ade2`, `27715ff` | Constats 1, 3 et 4 de la seconde revue des constats du 24 |

Pour `1901883` :
- dans `droits.test.ts`, les deux tests sont gardés, avec un `});` entre eux ;
- dans `DECISIONS-TECHNIQUES.md`, la puce vient d'abord, la partie 7 ensuite.

Je n'ai touché ni `docs/decisions.md` ni les quatre guides en service. « D-106 » ne désigne la coupure nulle part.

## Ce qui est corrigé

- **A** : la génération est revue juste après le verrou, avant `ceQuiAttend`. Coupé pendant le verrou, l'envoi est retenu tout de suite.
- **B** : `retenusConfirmes` reprend les envois retenus. Une requête vérifie que l'abonnement existe encore et qu'il n'y a pas de `message_coupe`, et relit le jeton. `demarrer()` oublie les envois retenus d'un autre soir.
- **C** : « couper » et « rouvrir » passent chacun dans une transaction, avec `SET LOCAL statement_timeout = 3000`, plus court que le délai du client (5 s). Après une erreur, la connexion est fermée, jamais rendue au pool. Un geste qui échoue met aussitôt une relecture en file. J'ai écarté `lock_timeout` seul : `statement_timeout` borne aussi l'attente du verrou. Le contrat dit le cas qui reste : la base valide, puis sa réponse se perd.
- **E** : le compte du limiteur est rendu dans un `catch` si `traiter` lève.
- **D** : je l'ai fait, c'était simple. Le corps est lu en 10 s au plus (`LIMITES.coupureCorpsMs`). Au-delà, la demande reçoit 400 et sa connexion est fermée.
- **F** : `RetraitNonVerifie`, avec une phrase à part : « L'outil n'a pas pu faire ce geste. Le lien est peut-être déjà retiré : vérifiez avec l'équipe. »
- **G** : la page ne prend une réponse que si le jeton n'a pas changé depuis l'envoi : ni effacement, ni écran, ni boutons rendus.
  - L'autre bord de G n'est pas corrigé : un 403 de refus d'origine efface encore le jeton.
  - La correction demandée ne le couvrait pas. DECISIONS-TECHNIQUES le dit.
- **H** : « une copie du jeu » est remplacé dans les deux documents.
  - Dans `lien-coupure.md` : « À chaque mise à jour, des tests coupent et rouvrent le vrai serveur, sur une fausse base. L'équipe refait aussi l'essai sur une vraie base, sur sa machine. »
  - Dans `si-les-donnees-fuient.md` : « à chaque installation, des tests coupent puis rouvrent le vrai serveur sur une fausse base, et l'équipe rejoue ses requêtes sur une vraie base d'essai ».
- **16 et 17** : appliqués mot pour mot.
- **Constat 1** : `POST /api/deconnexion` est ajouté aux routes libres de `deuxPages`, avec la réponse du vrai serveur (`{ deconnecte: true }`). Un nouveau test décrit le comportement actuel : tout le navigateur est déconnecté, le jeton de l'icône et son abonnement compris. Le comportement ne change pas.
- **Constat 3** : la phrase de C6 est corrigée, et l'en-tête de `client.js` renvoie à C6 (un commentaire seulement).
  - **À valider** : j'ai aussi ajouté à C6 une phrase sur l'exception du constat 1 : « Me déconnecter » dans une page périmée déconnecte tout le navigateur, et le choix revient à UX.
  - Sans elle, C6 promettait une règle que ce geste ne suit pas. Retirez-la si vous préférez.
- **Constat 4** : `/home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb/docs/etape-6/sortie/note-mise-en-ligne.md` est réécrite.
  - Elle a un titre et dit en tête qu'elle est pour l'équipe, pas pour le porteur.
  - Elle donne la règle, quand le danger se présente, les trois signes de la panne, et le geste qui répare : redémarrer la nouvelle version.

## Les vérifications, sur l'arbre final

| Vérification | Résultat |
|---|---|
| `tsc` serveur | code 0 |
| `tsc` interface | code 0 |
| `controle` | OK |
| `build` | 199/199 |
| Socle complet, base jetable PostgreSQL 16 sur le port 54342, hors du dépôt | 687/687, en 165 s |
| Navigateur complet, avec la base | 272/272, en 180 s |

La base jetable est arrêtée et effacée.

## Contre-épreuves

Chaque correction est retirée seule, dans une copie, puis le test est rejoué. Toutes les variantes échouent, et la correction remise, le test passe.

| Correction retirée | Ce qui se passe alors |
|---|---|
| A | 16 lectures de ce qui attend le joueur après la coupure, au lieu de 0 |
| B, la confirmation | un abonnement retiré pendant la coupure reçoit le message |
| B, la purge | 16 envois restent en mémoire le lendemain |
| C, la transaction entière (ancien code) | le test sans base et l'essai sur vraie base échouent |
| C, le délai côté base seul | idem |
| C, la relecture seule | le serveur ne voit pas la coupure validée |
| E | 429 après 40 pannes |
| D | aucune réponse en 3 s |
| G | la page d'avant affiche « Ce lien ne marche pas » |

Le script d'essai de la revue montre la différence de C sur vraie base :
- avant : « couper » échoue à 5 s, puis le jeu se coupe une fois la ligne libérée ;
- après : la base annule à 3 s (code 57014), et rien ne s'applique ensuite.

## Le test surveillé, `entree.test.ts:437`

- Il a passé 16 fois sur 16 : une fois dans la suite navigateur complète, puis 15 passes du fichier entier (25/25 à chaque passe).
- Ce n'est pas une preuve que le défaut a disparu : au taux de la revue (2 échecs sur 22), 16 réussites de suite arrivent environ une fois sur cinq.
- Je ne l'ai pas désactivé.

## Limites

- Le cas qui reste de C, une validation dont la réponse se perd, n'est essayé que sans base.
- La relecture immédiate n'avertit que ce serveur. Les autres le voient dans les 10 s.
- Je n'ai pas lancé la passe WebKit.
- La phrase de l'écran citée dans C6 (« Sur ce téléphone… ») est vérifiée dans `web/textes-web.js`. La note de mise en ligne n'est pas vérifiée chez Scalingo.

Les sorties des vérifications et des contre-épreuves sont dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/`, dans les fichiers `backend-r2-*.txt` (par exemple `backend-r2-final-socle.txt`, `backend-r2-final-navigateur.txt`, `backend-r2-entree-bilan.txt`).
