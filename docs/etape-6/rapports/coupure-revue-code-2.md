<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Seconde revue de code : la coupure

## Verdict

**OK avec corrections.** Aucune correction ne bloque la mise en ligne. Le constat 1 de la première revue est fermé, à chaque moment du tour, et l'ajout de l'auteur (les envois retenus) ne crée ni double envoi ni envoi après 18h30. Les constats 2 à 6 sont bien corrigés. Il reste sept constats faibles, et deux conflits à résoudre à la main à la fusion avec `worktree-agent-a50ba8aa9ec313e30`.

Objet revu : commits `91d73dc` à `f0a9caf`, worktree `/home/user/elenchos/.claude/worktrees/agent-a34609761a0e70fdb`. Rien n'a été modifié, commité ni poussé ; le worktree est propre, à `f0a9caf`.

## Ce qui a tourné

Sorties sous `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue-coupure-2/`.

| Vérification | Résultat | Fichier |
|---|---|---|
| `tsc` serveur | OK | `tsc-serveur.txt` |
| `tsc` interface | OK | `tsc-interface.txt` |
| `controle` | OK | `controle.txt` |
| Suite sans base | 194/194 | `suite-sans-base.txt` |
| Socle `coupure`, avec `droits`, `cloisonnement` et `planificateur`, PostgreSQL 16 jetable | 56/56 | `socle-coupure.txt` |
| Socle complet (en plus de la demande) | 680/680 | `socle-complet.txt` |
| `tests/navigateur/coupure.test.ts`, Chromium | 5/5 | `navigateur-coupure.txt` |
| Essai de la première revue, inchangé | 0 envoi sur 40, dans les deux variantes (40 sur 40 avant) | `essai-18h-premiere-revue.txt` |
| Mon essai du tour de 18h, 9 scénarios | aucun envoi neuf après la coupure, aucun doublon | `essai-18h-2.mjs`, `essai-18h-2.txt` |
| Mon essai du limiteur, vrai serveur | voir constat 2 | `essai-limiteur.mjs`, `essai-limiteur.txt` |
| Mon essai du délai d'écriture, vraie base | voir constat C | `essai-delai-ecriture.mjs`, `essai-delai-ecriture.txt` |
| `git merge-tree`, deux branches | 0 conflit, puis 2 conflits | `merge-tree.txt` |
| Fusion avec `a50ba` résolue dans une copie : `tsc` ×2, suite sans base, socle `coupure`, `droits`, `cloisonnement` | OK, OK, 194/194, 47/47 | `fusion-a50ba-*.txt` |

La base jetable (`/tmp/pg-revue-coupure-2`, port 54877) est arrêtée et effacée. La copie de la fusion est effacée aussi.

## Ce qui est vérifié et tient

### Constat 1 : le tour de 18h

Fichier : `jeu/src/serveur/planificateur.ts`.

- **La génération** est prise en tête de `tic` (ligne 377), avant tout `await`. Elle est revue après la lecture du texte (lignes 325 et 385), en tête de chaque passage d'ouvrier (lignes 303 et 341), et juste avant `envoyer` (lignes 226 et 274). Entre ce dernier contrôle et l'appel, il n'y a aucun `await`.
- **Aucun envoi neuf après la coupure**, sur Apple et sur le web, 40 abonnés de chaque côté :

| Moment de la coupure | Partis après | Après réouverture à 18h10 |
|---|---|---|
| Pendant la lecture du texte du soir | 0 | 40/40, 0 doublon |
| Pendant la lecture des abonnements | 0 | 40/40, 0 doublon |
| Pendant un verrou (`INSERT` en cours) | 0 | 40/40, 0 doublon |
| Verrou pris, pendant la lecture de ce qui attend | 0 (8 verrous retenus de chaque côté) | 40/40, 0 doublon |
| Pendant un envoi | seulement ceux déjà remis (5 ici, 8 au plus) | 40/40, 0 doublon |

- **Double envoi : aucune voie trouvée.**
  - Un envoi retenu a sa ligne en base, donc la liste des nouveaux l'exclut (le `NOT EXISTS` par jeton d'appareil).
  - `envoiEnCours` et `envoiWeb` empêchent deux files à la fois sur un serveur.
  - Coupé puis rouvert dans le même instant : l'ancien tour retient ses envois, le tour suivant les envoie, 40/40 sans doublon.
  - Coupures et réouvertures répétées pendant le tour : 40/40 sans doublon.
- **Après 18h30 : rien ne part.** Les envois retenus ne partent que dans un tour du soir, et `creneauDuSoir` rend `null` après 18h30. Rouvert à 18h31 : 0 envoi.
- **Rouvert après minuit : rien de la veille ne part.** Le lendemain à 18h, les envois retenus de la veille sont jetés (filtre sur le jour, lignes 296 et 334), et chaque abonné reçoit le message du jour une seule fois.
- **Mémoire : bornée.** Huit envois retenus au plus par file et par coupure, vidés au tour du soir suivant. Voir le constat B pour ce qu'ils contiennent.
- **Deux conteneurs.** Par lecture seulement. Chaque serveur garde ses propres envois retenus, et leurs lignes en base empêchent l'autre de les envoyer. Le second serveur s'arrête et repart à sa relecture, 10 secondes au plus après le premier : pendant ce délai il envoie encore, ce que les documents disent.

### Constat 2 : le limiteur

Fichier : `jeu/src/serveur/serveur.ts`, lignes 370 à 392.

- **Un jeton juste n'est jamais refusé.** Seau commun vidé par dix clients : 500 gestes avec le jeton juste, depuis un client bloqué, rendent 500 fois 200.
- **Les seaux des refus sont justes.** 5 000 faux jetons d'un client : 30 fois 403, puis 4 970 fois 429, et 30 lectures de la base seulement. Les seaux des joueurs ne bougent plus.
- **Taille du corps : pas d'attaque.** 5 000 corps de 16 Kio en 2,1 s ; 2 000 corps trop gros ou illisibles reçoivent 400 en 0,5 s, sans lecture de la base. `POST /api/recu` lisait déjà son corps avant son limiteur (ligne 260).
- **Lenteur du corps : voir le constat D**, faible.
- **Lien refait il y a moins de 10 s.** Le comportement est celui que le contrat décrit, et le test de l'auteur le couvre : 429 pendant une avalanche, 200 dès la relecture. Hors avalanche, il passe, et son compte lui est rendu.
- **Le journal** ne porte ni le jeton ni son empreinte.

### Constats 3 à 6

- **3, l'outil.** L'ancienne empreinte est remise seulement si la base garde encore la nouvelle, puis relue. Les deux phrases sont vraies dans les trois cas testés, dans les deux modes.
- **4, les délais.** Les trois requêtes portent `query_timeout` à 5 s, et la connexion est bien fermée (`pool.query` rend le client avec l'erreur). La page s'arrête à 15 s, lecture de la réponse comprise. Réserve : constat C.
- **5, le test.** Les deux assertions attendent leur ligne. Le test du vrai démarrage a passé trois fois sur trois ici.
- **6, `sessionStorage`. La décision se tient.** Sans lui, un onglet que Safari recharge n'a plus le jeton, puisque la page l'a retiré de l'adresse. Elle dirait « Ce lien ne marche pas » à un lien qui marche, en pleine urgence, et enverrait le porteur au second geste pour rien. Le risque gardé est étroit : même onglet, même adresse, pages à nous seulement. La seule autre page qui touche `sessionStorage` est `jeu/web/natif-web.js`, et elle ne lit pas cette clé.

### La règle 0

- `jeu/public` et `jeu/web` sont identiques à ceux de la branche de travail (diff vide).
- Le test « octet pour octet » passe.
- Jeu ouvert, le planificateur fait exactement ce qu'il faisait : la génération ne change pas, aucun envoi n'est retenu. `planificateur.test.ts` passe.
- La coupure ne puise plus dans les seaux des joueurs : c'est un mieux.

### Les trois documents

Toutes les affirmations techniques que j'ai pu confronter au code sont vraies, sauf les nuances des constats C, E et H. Celles qui portent sur Scalingo ne sont pas vérifiables ici : la ligne à taper, « environ une minute », l'adresse `elenchos.osc-fr1.scalingo.io`.

## Constats

Tous faibles. Chemins relatifs à `jeu/`.

### A. Une lecture de la base part encore après la coupure
- **Où** : `src/serveur/planificateur.ts`, lignes 217 à 229 et 267 à 277.
- **Quoi** : coupé pendant un verrou, l'ouvrier lit encore « ce qui attend » ce joueur, puis seulement revoit la génération. Huit lectures au plus par file. Rien ne part.
- **Correction** : revoir la génération juste après le verrou, avant `ceQuiAttend`, et retenir l'envoi là.

### B. Les envois retenus ne sont ni revus ni purgés
- **Où** : `src/serveur/planificateur.ts`, lignes 193 et 194, 296 à 298, 334 à 336.
- **Quoi** :
  - à la réouverture, l'envoi part sans revérifier que l'abonnement existe encore et que le joueur n'a pas coupé le message. La fenêtre réelle est étroite (jeu coupé, plus rien ne change), sauf par un second conteneur pendant ses 10 secondes ;
  - les envois retenus gardent en mémoire le jeton d'appareil et les clés du navigateur jusqu'au prochain tour du soir, donc des jours si le jeu reste coupé. Seize entrées au plus.
- **Correction** : purger dans `demarrer()` ce qui n'est pas du soir en cours ; à la reprise, une requête qui confirme l'abonnement et l'absence de `message_coupe`.

### C. Une écriture « abandonnée » au bout de 5 s peut s'appliquer quand même
- **Où** : `src/serveur/coupure.ts`, lignes 151 et 310 à 316 ; `CONTRAT.md`, partie 13, « Les délais ».
- **Quoi** : le délai est celui du client. Si la base tarde sur l'écriture, la page dit « Ce lien ne marche pas », puis la base applique le geste.
- **Preuve** : `essai-delai-ecriture.txt`. Ligne tenue par une autre transaction : « couper » échoue à 5 s, puis le jeu est coupé dès la ligne libérée. Même chose pour « rouvrir » : le jeu se rouvre après un échec affiché. Le serveur le voit à la relecture suivante.
- **Portée** : pour « couper », l'erreur va du bon côté. Pour « rouvrir », c'est une réouverture différée et non annoncée ; l'équipe est alors présente.
- **Correction** : un délai côté base pour ces deux écritures (`lock_timeout` ou `statement_timeout`), ou une relecture immédiate après un geste échoué. Dans le contrat : dire que l'écriture peut encore s'appliquer, et que la relecture la rattrape en 10 s.

### D. Les corps lents ne sont comptés par aucun seau
- **Où** : `src/serveur/serveur.ts`, ligne 376 ; aucun délai réglé sur le serveur (`requestTimeout` de Node : 300 s par défaut).
- **Quoi** : 300 connexions d'un même client, qui annoncent un corps sans l'envoyer, restent tenues. Avant, le limiteur passait avant le corps.
- **Preuve** : `essai-limiteur.txt`, point 4. Pendant ce temps, le jeton juste reçoit 200 en 1 ms.
- **Portée** : pas d'attaque sur la coupure. Un attaquant peut déjà tenir des connexions par des en-têtes lents, sur toute route.
- **Correction, facultative** : borner la lecture du corps de `POST /coupure` à 10 s.

### E. « Ne comptent que les refus » : une panne compte aussi
- **Où** : `src/serveur/serveur.ts`, lignes 379 à 386 ; `CONTRAT.md`, partie 13, « Le limiteur ».
- **Quoi** : un jeton inconnu est compté d'avance. Si `traiter` lève (base muette), le compte n'est pas rendu.
- **Correction** : rendre le compte dans un `catch`, ou le dire.

### F. `--retirer` : deux messages d'échec trompeurs
- **Où** : `outils/lien-coupure.ts`, lignes 97 à 102 et 133.
- **Quoi** :
  - si la vérification échoue après le retrait, l'outil dit seulement « L'outil n'a pas pu faire ce geste. », alors que le lien est déjà retiré ;
  - le cas `'retrait'` lève `LienNonVerifie` avec `ancienRemis` vrai par défaut, donc écrit « Rien n'a changé. », ce qui peut être faux.
- **Portée** : geste d'équipe seulement, cas très improbable.
- **Correction** : pour le retrait, une phrase à part : « Le lien est peut-être déjà retiré : vérifiez avec l'équipe. »

### G. La page : deux petits bords
- **Où** : `pages/coupure.js`, lignes 81 et 107 à 113.
- **Quoi** :
  - tout 403 efface le jeton, y compris le refus d'origine, qui ne dit rien du lien ;
  - si le lien est touché de nouveau pendant qu'une demande est en vol, la réponse de l'ancienne demande peut s'afficher après, et son 403 effacer le nouveau jeton.
- **Correction** : ne tenir compte d'une réponse que si le jeton n'a pas changé depuis l'envoi.

### H. Nuance de document : « une copie du jeu »
- **Où** : `docs/etape-6/sortie/lien-coupure.md` (« Ce que fait la ligne ») ; `si-les-donnees-fuient.md` (« Limites »).
- **Quoi** : à chaque installation, seuls les tests sans base tournent (`npm run build`). Ils coupent et rouvrent le vrai serveur sur une fausse base en mémoire. Les trois requêtes SQL ne sont donc pas rejouées à l'installation ; elles le sont dans le socle, sur la machine de l'équipe.
- **Correction** : à peser par Cohérence et le Vérificateur. La phrase est vraie pour le code du serveur, pas pour la base.

## Les conflits

### Avec `claude/elenchos-project-clarification-pov5du` (`eed4f6b`)
**Aucun conflit.** La branche n'a ajouté que des documents. Le dossier `jeu/` de l'arbre fusionné est identique à celui de la branche revue (même empreinte d'arbre).

### Avec `worktree-agent-a50ba8aa9ec313e30` (`92af6e4`)
**Deux conflits**, tous deux du type « les deux ont ajouté au même endroit ». `roles.ts`, `CONTRAT.md` et `cloisonnement.test.ts` fusionnent seuls.

1. **`jeu/tests/socle/droits.test.ts`** : chaque branche ajoute un test après « les droits réels de chaque rôle ». Garder les deux. Attention : le `});` final est commun, il faut en ajouter un entre les deux tests.
2. **`jeu/DECISIONS-TECHNIQUES.md`** : `a50ba` ajoute une puce à la fin de la partie 6 (« L'ancien code ne doit jamais démarrer après le nouveau »), la coupure ajoute la partie 7 juste après. Garder les deux, la puce d'abord, la partie 7 ensuite.

Résolue ainsi dans une copie hors du dépôt : `tsc` ×2 OK, suite sans base 194/194, socle `coupure`, `droits` et `cloisonnement` 47/47.

**Deux points de fond à la fusion, sans conflit de texte :**
- La consigne d'`a50ba` vaut aussi pour la coupure, et elle le dit (« la coupure (0013), sur sa branche » : à reformuler une fois fusionné). Si l'ancien conteneur redémarre après le nouveau pendant une installation, le module des comptes perd ses droits sur la table `coupure`. Le lien répond alors « Ce lien ne marche pas » jusqu'au redémarrage du nouveau. Le jeu, lui, reste dans son dernier état.
- `a50ba` change `jeu/public/app.js` et `client.js`. La phrase du contrat « Aucun fichier de `jeu/public/` n'a changé » reste vraie pour la coupure, mais ne se vérifiera plus par un diff vide sur l'arbre fusionné.

## Mes limites

- **Scalingo et WebKit** : rien vu. Ni la ligne à taper, ni deux vrais conteneurs, ni Safari sur l'iPhone.
- **Deux conteneurs avec des envois retenus** : établi par lecture, pas par essai. Mes essais du tour de 18h utilisent un seul planificateur et une fausse base en mémoire.
- **Node** : la machine a la 22.23.5, le dépôt demande la 22.24.0.
- **Suite navigateur** : seul `coupure.test.ts` a tourné. La suite complète et la passe WebKit n'ont pas été relancées.
- **Constat 5** : une course ne se prouve pas ; trois passes réussies seulement.
- **Les documents** : lus pour leurs affirmations techniques seulement, pas pour leur ton ni leur cohérence avec les décisions.
- **`a-ne-pas-ouvrir`** : je n'y ai rien ouvert. L'outil `controle` lit lui-même le lot qui s'y trouve ; ma copie de fusion l'excluait.
- **Traces laissées** : `git merge-tree` a écrit des objets non référencés dans le dépôt, sans effet. Le port 54392 était pris par une autre base, que je n'ai pas touchée.
- **Second regard, pas regard indépendant** : je partage une partie des angles morts de l'auteur et de la première revue.
