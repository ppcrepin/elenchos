<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# « Rien n'a été effacé » : corrections de la revue

## Branche et tête
- Branche `worktree-agent-af953d48264fb9a96`, dans le worktree `.claude/worktrees/agent-af953d48264fb9a96`. La tête est `e386fe1`. Rien n'a été poussé.
- Les corrections sont posées par-dessus `0555906`, sans réécrire l'historique :
  - `617dac5` : fusion de la branche de travail (`07919f9`, que de la documentation, sans conflit). Elle apporte la revue, les mots d'UX et D-112.
  - `24712ad` : constat 1.
  - `cc6ae44` : constat 2.
  - `8eeddb9` puis `e386fe1` : constat 3.
  - `5dfaa25` : constat 4.
  - `d607439` : constat 5.
  - `2f1a9a8` : constat 6.
  - `b1d8289` : le contrat, partie 2.12 et partie 6.

## Ce qui est corrigé
1. **Constat 1 : l'envoi resté sans réponse.**
   - Chaque module d'effacement retient qu'un envoi est resté sans réponse : `reglages.js`, `entree.js` et `compte.js`, dans `memoire.sansReponse`.
   - Si l'envoi suivant reçoit `non_connecte`, l'écran de fin ne dit plus « Rien n'a été effacé. ». Il montre le cas incertain, avec trois éléments seulement : le titre, la phrase et « Fermer », qui mène à l'accueil.
   - Les mots d'UX sont repris mot pour mot :
     - pour un compte, `REGLAGES.effacer.incertainTitre` et `incertainPhrase` ;
     - pour un joueur provisoire, `COMPTE.effacer.incertainTitre` et `incertainPhrase`.
   - « Les mots » compare ces quatre textes au rapport d'UX lui-même (`tout-effacer-cas-incertain.md`).
2. **Constat 2 : le refus reste jusqu'à « Fermer ».**
   - « Rien n'a été effacé. » et le cas incertain restent quand l'état est relu sans session. Ils se montrent alors à la place de l'accueil (`ecrans.js`, `accueilOuRefus`).
   - Seul « C'est effacé. » part au retour au premier plan.
   - « Retrouver ton compte », ouvert par « Me connecter » d'un lien, passe devant le refus gardé. Cet ajustement est arrivé avec le constat 3.
3. **Constat 3 : jamais d'écran de fin pour un joueur reconnecté.**
   - `changerJeton` et `rangerJeton` (`app.js`) emportent désormais l'écran de fin, quel qu'il soit, ainsi que la mémoire de l'envoi resté sans réponse. Dans les Réglages, `rienEfface` repasse à faux et `ou` à `'moi'`.
   - Une réponse revenue après une nouvelle session est celle de l'ancienne : rien n'en est montré. Avant, `oublierJeton` aurait aussi emporté le jeton de la nouvelle session, et déconnecté le joueur.
4. **Constat 4 :** dans Chrome, le « C'est effacé. » d'`entree.js` suit maintenant la condition de `compte.js`. La ligne sur l'icône ne paraît que si l'icône est posée, et rien ne parle plus de l'iPhone.
5. **Constat 5 :** sur le chemin réussi des Réglages, `focaliserTitre()` est appelé après `aller('efface')`.
6. **Constat 6 :** la ligne de `docs/etape-6/rapports/rien-efface-construit.md` dit désormais : « | R7 | plus de `focaliserTitre()` | les 6 tests de compte, sur l'iPhone et dans Chrome (…) | ». La première version disait, à tort, « Chrome passe ».
- **Le contrat, partie 2.12, décrit maintenant** :
  - le troisième cas ;
  - la règle « jusqu'à « Fermer » » ;
  - le départ de l'écran dès qu'une nouvelle session est rangée ;
  - les constats 4 et 5 ;
  - la limite du redémarrage à froid.
- **Le contrat, partie 6 :** la ligne `non_connecte` est mise à jour.

## Tests ajoutés (`jeu/tests/navigateur/rien-efface.test.ts`)
- **Constat 1 :** les 6 entrées, sur l'iPhone et dans Chrome. Chaque test vérifie :
  - un premier envoi perdu, sur le modèle de la sonde S1 : le serveur efface, puis rend une réponse illisible ;
  - puis le refus, et les mots exacts ;
  - le titre qui reçoit la main, et la règle D-112 ;
  - le jeton et la marque qui partent ;
  - « Fermer », qui mène à l'accueil.
- **Constat 2 :** 14 tests. Trois chemins, deux portes, « Rien n'a été effacé. » et le cas incertain, avec deux retours au premier plan ; plus le départ de « C'est effacé. ».
- **Constat 3 :** 4 tests sur l'iPhone :
  - le lien mort puis « Me connecter », par la feuille d'Apple seule (`changerJeton`) ;
  - le même, par « Retrouver ton compte » (`rangerJeton`) ;
  - « C'est effacé. » suivi d'une reconnexion ;
  - un refus qui arrive après la reconnexion.
- **Constat 4 :** 3 tests. L'iPhone, Chrome sans l'icône, Chrome avec l'icône. Les mots de l'iPhone sont interdits à l'écran.
- **Constat 5 :** 6 tests. Les trois entrées, sur les deux portes.
- **D-112 :** l'écran « Rien n'a été effacé. » et le cas incertain tiennent d'un bloc en 375 × 667, sur les 6 entrées et les deux portes. La vérification est automatique : ni la page ni aucune zone ne défile, et l'écran reste dans la fenêtre.

## Contre-épreuves
Chaque correction a été retirée, une à une, pour vérifier qu'au moins un test échoue sans elle.

| Ce qui est retiré | Tests qui échouent |
|---|---|
| La mémoire de l'envoi sans réponse, dans `reglages.js` | 6 |
| La même, dans `entree.js` | 2 |
| La même, dans `compte.js` | 4 |
| La virgule du titre incertain | « Les mots » |
| La règle « jusqu'à « Fermer » », dans chacun des trois modules | 4 par module |
| Le refus gardé sur l'accueil | 12 (les deux « C'est effacé. » passent, comme attendu) |
| La ligne de `changerJeton` | 1 |
| La ligne de `rangerJeton` | 3 |
| La garde de la réponse tardive | 1 |
| L'ordre « Retrouver ton compte » avant le refus | 1 |
| Le constat 4 | 2 (Chrome ; l'iPhone passe, comme attendu) |
| Le constat 5 | 6 |

Un trou est apparu en route : sans la ligne de `changerJeton`, rien n'échouait. Le test par la feuille d'Apple seule le comble (`e386fe1`).

## Vérifications (toutes réussies)

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` | 0 |
| `tsc -p tsconfig.interface.json` | 0 |
| `npm run -s controle` | OK, code 0 |
| `npm run -s build` | 201 sur 201 |
| `tests/interface` | 43 sur 43 |
| Suite du navigateur, sur une PostgreSQL 16 jetable | 363 sur 363 (69 groupes, 11 minutes 41) |

- La base jetable a été arrêtée et supprimée.
- Le lien `jeu/node_modules` est retiré.

## Limites
- **Le redémarrage à froid** (l'application relancée, la page rechargée) efface la mémoire de l'envoi resté sans réponse, et l'écran gardé lui-même. C'est écrit dans le contrat.
- **L'état relu avant le second toucher.** Je l'ai vu en lisant le code, pas dans un test. Après un envoi sans réponse, si l'état est relu avant le second toucher et qu'il n'y a plus de session, l'accueil se montre sans un mot. Le cas incertain ne paraît qu'au second toucher.
- **Rien n'a été vu sur un vrai appareil.** L'iPhone est simulé dans Chromium, et D-112 n'est vérifié que dans Chromium.
- **Les limites déjà signalées tiennent toujours :**
  - à la reconnexion, la feuille d'Apple peut ressembler à une première inscription ;
  - se reconnecter par une autre voie (Google au lieu d'Apple) fait croire, à tort, que « tout est effacé ».

## Fichiers utiles
- Code : `jeu/public/ecrans/reglages.js`, `jeu/public/ecrans/entree.js`, `jeu/public/ecrans/compte.js`, `jeu/public/ecrans.js`, `jeu/public/app.js`, `jeu/public/textes/reglages.js` et `jeu/public/textes/compte.js`.
- Contrat : `jeu/CONTRAT.md`.
- Tests : `jeu/tests/navigateur/rien-efface.test.ts` et `jeu/tests/interface/textes.test.ts`.
- Ces chemins partent du worktree `.claude/worktrees/agent-af953d48264fb9a96`.
- Journaux des vérifications : `(scratchpad de la session) frontend-effacer-*.txt`.
- Bilan des contre-épreuves : `(scratchpad de la session) frontend-effacer-contre-epreuves-revue-bilan.txt`.
- Script des contre-épreuves : `(scratchpad de la session) frontend-effacer-scripts/contre-epreuves-revue.py`.
