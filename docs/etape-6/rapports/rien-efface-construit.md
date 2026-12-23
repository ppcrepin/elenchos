<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# « Rien n'a été effacé » : construit

## Branche et tête
- Branche `worktree-agent-af953d48264fb9a96`, worktree `/home/user/elenchos/.claude/worktrees/agent-af953d48264fb9a96`.
- Tête : `0555906` (05559061501468d63e3763a2957be3ed90bb832d). Rien n'a été poussé. L'arbre de travail est propre : le lien `jeu/node_modules` a été retiré.

## Commits
1. `97149f0` : fusion de `worktree-agent-a43d941b38ec14ba5` à `d80f6d8` (la construction de D-109, qui porte la coupure `4cf8924`). Sans conflit, sans réécriture.
2. `9f85f79` : le code et les mots de l'écran.
3. `d69c8b2` : les tests.
4. `0555906` : `CONTRAT.md` et `DECISIONS-TECHNIQUES.md`.

## Ce qui est construit
Quand le serveur refuse avec `non_connecte`, l'écran de fin de l'effacement dit le refus. Il a la même forme que « C'est effacé. », avec le même « Fermer », qui mène à l'accueil. Les mots d'UX sont repris mot pour mot, avec les apostrophes typographiques, dans `jeu/public/textes/`. Ce sont les mêmes sur l'iPhone et dans le navigateur.

- **« Tout effacer » d'un compte** : `jeu/public/ecrans/reglages.js`, fonction `toutEffacer`, qui sert ses trois entrées (les Réglages, le refus d'une nouvelle carte, l'écran d'arrêt).
  - Un drapeau `rienEfface` s'ajoute sur la vue « efface » existante. L'écran a pour nom de test `rien_efface`.
  - Mots : `REGLAGES.effacer.rienEfface` et `REGLAGES.effacer.sessionFinie`.
  - Le titre reçoit la main, par une nouvelle fonction `focaliserTitre()`.
- **« Effacer mes réponses » d'un joueur provisoire**, sur trois chemins :
  - le refus de la carte, dans `jeu/public/ecrans/entree.js` (écran `entree_rien_efface`) ;
  - l'écran du compte et « Ce cercle est complet », dans `jeu/public/ecrans/compte.js`, fonction `effacerMesReponses` (écran `compte_rien_efface`). Ici l'écran remplace « Ça n'a pas marché ».
  - Mots : `COMPTE.effacer.rienEfface` et `COMPTE.effacer.effaceesQuandMeme`.
- **Le jeton part toujours** par `g.oublierJeton()`. Dans le navigateur, l'abonnement et la marque du garde-fou partent aussi, sauf si le navigateur range le jeton d'une autre session (D-109).
  - Changement à signaler : `compte.js` passe désormais lui aussi par `oublierJeton`, comme `entree.js`. Avant, il ne l'appelait pas.
- **Ce qui ne change pas** : l'écran reste affiché jusqu'à « Fermer », grâce au cycle de vie de la vue « efface ». Les autres refus (réseau, erreur du serveur) gardent leur écran. Le serveur et « Qui, durée, droits » ne changent pas.
- **Documentation** :
  - `jeu/CONTRAT.md`, 2.12 : un nouveau point « Refusé faute de session », avec les six chemins, les mots, le jeton, l'abonnement et la marque, et les autres refus inchangés.
  - `jeu/CONTRAT.md`, partie 6 : la ligne `non_connecte` dit que sur `POST /api/tout-effacer`, rien n'est relu avant « Fermer ».
  - `jeu/DECISIONS-TECHNIQUES.md`, 6.3 : un point sur les trois cas où la marque du garde-fou tombe (D-099 point 2, étendu par D-109 point 2).

## Tests et contre-épreuves
- **Nouveau fichier `jeu/tests/navigateur/rien-efface.test.ts`, 20 tests** :
  - **12 tests de refus** : les six chemins, chacun sur l'iPhone simulé et dans Chrome. La session meurt pendant que la confirmation est ouverte, puis le joueur touche. Le test vérifie :
    - le nom de l'écran, et un écran qui ne contient que le titre, la phrase et « Fermer » ;
    - que le titre a la main ;
    - qu'il n'y a qu'un seul envoi et qu'il n'y a aucun effacement ;
    - que le jeton est parti ;
    - dans Chrome, que la marque est partie, ainsi qu'un abonnement retiré pour un compte ;
    - « Fermer » mène à l'accueil, et plus aucun jeton n'est envoyé ;
    - sur l'iPhone, que la fenêtre d'Apple a bien été ouverte avant.
  - **2 tests « la phrase dit vrai »**, iPhone et Chrome : après le refus, « J'ai déjà un compte », puis la connexion. L'abonnement revient sans geste du joueur (dans Chrome, aucune fenêtre d'accord demandée). Puis « Tout effacer » de nouveau donne « C'est effacé. ».
  - **6 témoins** sur l'iPhone, pour le réseau et pour une erreur du serveur : la confirmation reste, avec son avis, et la session reste.
- **`jeu/tests/navigateur/porte-web.test.ts`** : le test existant « Tout effacer » dans un onglet, pendant que l'icône tient une autre session, attendait l'accueil. Il attend maintenant `rien_efface` puis l'accueil, et vérifie toujours que le jeton et l'abonnement de l'icône restent.
- **« Les mots »**, dans `jeu/tests/interface/textes.test.ts` : les quatre chaînes sont comparées en dur. Elles sont aussi comparées aux lignes « Titre » et « Phrase » du rapport d'UX lui-même, après remplacement de ' par ’. Le test vérifie encore que « J'ai déjà un compte », « Tout effacer » et « Fermer » sont bien les boutons de l'application, et que la porte web ne remplace pas ces clés.
- **Contre-épreuves** : script `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-effacer-scripts/contre-epreuves.py`, bilan dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-effacer-contre-epreuves-bilan.txt`, sorties dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-effacer-contre-epreuve-R*.txt`. Chaque mutation fait échouer les tests attendus, et chaque fichier a été remis tel quel ensuite.

| Mutation | Ce qui est retiré | Tests qui échouent |
|---|---|---|
| R1 | `reglages.js` revient à l'ancien chemin | les 6 tests de compte, les 2 de reconnexion, et le test à deux pages de `porte-web.test.ts` |
| R2 | `entree.js` revient à l'ancien chemin | le refus de la carte, sur l'iPhone et dans Chrome |
| R3 | `compte.js` revient à « Ça n'a pas marché » | l'écran du compte et « Ce cercle est complet », sur l'iPhone et dans Chrome |
| R4 | plus d'`oublierJeton` dans `reglages.js` | les 3 tests de compte dans Chrome et la reconnexion dans Chrome ; l'iPhone passe, ce qui est attendu : `client.js` efface déjà le trousseau |
| R5 | plus d'`oublierJeton` dans `entree.js` | le refus de la carte dans Chrome (la marque reste) |
| R6 | plus d'`oublierJeton` dans `compte.js` | les deux chemins de `compte.js` dans Chrome |
| R7 | plus de `focaliserTitre()` | les 6 tests de compte, sur l'iPhone et dans Chrome (corrigé d'après la revue de code, constat 6 : la première version disait « Chrome passe », à tort) |
| R9 | la phrase du joueur provisoire change d'un signe | « Les mots » et les 6 tests des chemins provisoires |
| R10 | l'apostrophe droite remplace la typographique | « Les mots » |

## Vérifications

| Vérification | Résultat | Sortie |
|---|---|---|
| `npx tsc -p tsconfig.json` | code 0 | `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-effacer-tsc-serveur.txt` |
| `npx tsc -p tsconfig.interface.json` | code 0 | `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-effacer-tsc-interface.txt` |
| `npm run -s controle` | « Contrôle : OK », code 0 | `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-effacer-controle.txt` |
| `npm run -s build` | 201 réussis, 0 échec, code 0 | `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-effacer-build.txt` |
| `tests/interface` | 43 réussis, 0 échec | `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-effacer-interface.txt` |
| Suite navigateur complète, sur PostgreSQL 16 jetable (port 54991) | 324 réussis, 0 échec, 0 sauté | `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/frontend-effacer-navigateur.txt` |

La base a ensuite été arrêtée et `/tmp/pg-frontend-effacer` supprimé.

## Mes limites
- **Où sont les tests « iPhone simulé ».** `tests/interface` n'a ni page ni navigateur : les écrans ne peuvent pas s'y afficher. Les tests d'écran de l'iPhone sont donc dans `tests/navigateur`, avec le faux pont de Capacitor. Seul « Les mots » est dans `tests/interface`.
- **Écart dans le brief.** `jeu/DECISIONS-TECHNIQUES.md`, ligne 261, se trouve dans 1.14 (la révocation chez Apple) : aucun résumé de D-099 n'existe dans ce fichier. Le rapport de D-109 s'est trompé de fichier. Le résumé incomplet de D-099 point 2 est en fait dans `docs/etape-6/sortie/porte-web-allumer.md`, ligne 261, un guide déjà remis au porteur. Je n'ai pas touché ce guide ; c'est à l'orchestrateur de voir. J'ai ajouté les trois cas dans `DECISIONS-TECHNIQUES.md`, 6.3, comme demandé.
- **Deux défauts antérieurs, non corrigés, hors de la portée :**
  - l'écran de réussite `entree_efface` montre « Tu peux aussi supprimer l'application de ton iPhone. » même dans le navigateur ;
  - « C'est effacé. » dans les Réglages ne donne pas explicitement la main au titre.
- **Rien n'a été vu sur un vrai iPhone ni dans un vrai Chrome.**
- **Limites rappelées par UX :** « Rien n'a été effacé » est faux si le compte vient d'être effacé depuis un autre appareil pendant que l'écran restait ouvert. Dans ce cas, l'erreur va dans le sens sans danger.
- **Ce que j'ai lu.** Dans `docs/decisions.md`, j'ai lu D-094 à D-109, pas le journal entier.
