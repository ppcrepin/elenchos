# Intégration 1, troisième tour : les quatre corrections de la revue

*Recopié par l'orchestrateur, d'après le rapport de l'intégration 1 du 24 décembre 2026. Travaux en cours, non relus.*

*Erratum de l'orchestrateur (24 décembre) : le pont réellement en ligne (`38fffe7`) n'a pas un geste en moins, mais trois (`depuisLIcone`, `surJetonRetire`, `navigateurDeconnecte`). Voir `integration1-tour3-revue-code.md`, constat 1, et `integration1-tour4-construit.md`.*

## En bref

- Les quatre constats de la revue (A à D) sont corrigés, ainsi que les remarques 2 et 7. La remarque 4 a été vérifiée : il n'y avait rien à corriger.
- Point ajouté en cours de tour : l'explication de Chrome reprend la phrase de D-116, « Pas de relance. Ton téléphone va te demander ton accord. ».
- Sept commits sur `integration-1-porte-web`, à la suite de `5c16382`, un par sujet. Rien n'est poussé, aucun historique n'est réécrit, chaque fichier est ajouté par son nom.
- Comme demandé, les rapports cités par la branche (remarque 3) ne sont pas ajoutés.
- **Migration : non.**
- **`jeu/public/` est touché** par A, C et la remarque 7 : il faut une nouvelle version iPhone pour que C s'y voie. A et la remarque 7 ne changent rien à l'écran de l'iPhone.
- **Un écart avec la consigne, à confirmer** (D) : le filtre du journal garde aussi les lignes `repli`. Sans elles, une puce de la note ne servait plus.
- Toutes les vérifications passent (dernière partie).

## A. Le mélange de versions ne fige plus l'attente

**Fait** (`7b5014b`).
- `phrasesDuMessage` (`ecrans/repondre.js`) : `typeof web.depuisLIcone === 'function' && web.depuisLIcone()`. Avec l'ancien `natif-web.js`, le jeu retombe sur les phrases de l'onglet.
- Dans le type `PorteWeb` (`ecrans/type.js`), `depuisLIcone` devient facultatif, avec la raison. Le typage de l'interface passe.
- Le harnais sait servir un `natif-web.js` d'une version passée (`sansLesGestes`). C'est le vrai fichier, avec ces gestes retirés au chargement. Si un nom n'existe pas dans le pont, le fichier lève : un test le vérifie, pour que le test du mélange ne puisse pas passer sans rien avoir retiré.

**Test du mélange** : fenêtre de l'icône, pont d'avant. L'attente se dessine. La ligne des 5 secondes, le refus et les Réglages portent les phrases de l'onglet. La page ne signale aucune erreur.

**Contre-épreuve** : sans la garde, l'attente ne se dessine jamais (le test attend 10 secondes, en vain). C'est le défaut de la revue.

**Phrase du rapport corrigée.** Le rapport précédent disait que le mélange « casserait le bloc au toucher ». C'était faux : il figeait l'écran d'attente jusqu'au rechargement. La phrase est corrigée dans ce rapport précédent. La note de mise en ligne disait déjà « le jeu ne s'affiche pas » : elle était juste.

**Limite** (celle de la revue) : la garde ne couvre pas les autres mélanges. Un nouvel `app.js` avec un ancien `repondre.js` échoue au chargement. La règle « mettre en ligne quand personne ne joue dans Chrome » reste donc nécessaire.

## B. `estCoupe` obligatoire

**Fait** (`124a013`).
- `DependancesRoutes.estCoupe` (`routes/commun.ts`) est obligatoire ; son commentaire dit pourquoi.
- `routes/cercles.ts` l'appelle sans détour.
- Les tests qui montent les routes, ou un module de routes, passent `() => false` : douze endroits, dans neuf fichiers.

**Contre-épreuve** : la ligne `estCoupe: () => coupure.estCoupe()` de `principal.ts` retirée, `tsc -p tsconfig.json` échoue sur `principal.ts` (code 2). Fichier remis à l'identique.

## C. La réponse tardive d'un ancien lien

**Fait** (`5dba72f`). Dans `ouvrirLeLien` (`ecrans/entree.js`), juste après l'échange : `if (memoire.jeton !== jeton) return;`.

**Tests** :
- **Adapté** : « un défi en cours : le premier lien répond « un défi à la fois » après l'arrivée du second ». Le second lien n'est plus rouvert : il reste ouvert, ouvert une seule fois.
- **Ajouté**, la sonde de la revue : un premier lien, échu, répond après l'ouverture d'un lien valable. L'écran du lien valable reste, mot pour mot. Il ne dit pas « Zoé ».

**Contre-épreuve** : sans la garde, les deux tests échouent. Le premier parce que le second lien est rouvert (deux fois au lieu d'une), le second parce que l'écran du lien valable est remplacé.

## D. La note de mise en ligne

**Fait** (`1cf6834`).
- **Règle 1** : le titre devient « Un retour en arrière a toujours une suite ; et jamais entre 17h30 et 18h30. ». Les trois puces restent telles quelles.
- **Geste 1 du contrôle** : la commande finit par un filtre, en syntaxe de Windows PowerShell, marqué ▲ et dit « pas essayé » :
  ```
  .\scalingo.exe --region osc-fr1 --app elenchos logs --lines 1000 | Select-String "roles prets", "repli", "coupure"
  ```
  Une puce ajoutée dit quoi faire si rien ne s'affiche, même avec `--lines 5000` : retaper la commande sans le filtre et chercher à l'œil, comme avant.
- L'en-tête et les renvois citent la revue des corrections.

**À trancher** :
- **`repli` en plus de ce que la consigne demandait.** Le journal écrit `{"evenement":"roles","detail":"repli"}` sur sa propre ligne, sans « roles prets ». Avec le seul filtre « roles prets », « coupure », cette ligne disparaissait. La puce « Si vous lisez "repli" au lieu de roles prets » ne pouvait alors plus servir. Si vous préférez le filtre à deux mots, il faut retirer cette puce.
- **Le titre et la troisième puce ne disent pas tout à fait la même chose.** Le titre dit « jamais entre 17h30 et 18h30 » ; la puce, laissée telle quelle comme demandé, dit « mieux vaut ne pas revenir en arrière du tout ». Le porteur lira la règle la plus ferme dans le titre. À aligner, si vous le voulez.
- Le filtre n'est pas essayé. Si `scalingo.exe` écrit son journal sur la sortie d'erreur, rien n'arrivera au filtre. La puce de repli couvre ce cas.

## Remarques

- **Remarque 2, le test de l'oubli dans `accepter`** (`25904dd`).
  - Le scénario : un second lien touché pendant l'accord du premier défi.
  - Ce que vérifie le test : quand l'accord répond, l'écran reste celui du second lien, en attente de sa réponse, et le défi n'est pas relu. Puis le second lien s'ouvre.
  - Une première version du test ne voyait rien : la contre-épreuve passait. L'issue du second lien (« échu ») s'affiche même quand le lien est oublié. Une sonde a montré la seule différence visible : l'écran entre les deux réponses. Le test la vérifie maintenant.
  - **Contre-épreuves** : `accepter` qui rend le lien de l'écran après l'échange, puis l'oubli sans condition d'avant le constat 5 (dans `app.js`) : le test échoue chaque fois.
- **Remarque 7, le « ? » insécable** (`80e67e8`).
  - `phrasesDuMessage` typographie la ligne des 5 secondes, dans l'onglet comme dans l'icône. Seule l'espace avant « ? » change, en fine insécable (U+202F) : aucun mot ne change, vérifié caractère par caractère.
  - La comparaison d'`app.js` compare toujours la ligne à elle-même.
  - **Test** : la fine insécable, dans le bloc et sous l'interrupteur des Réglages.
  - **Contre-épreuve** : sans la typographie, les cinq tests de la ligne échouent.
- **Remarque 4, le nom du fichier de la revue précédente.** Sur toute la branche, les quatre citations écrivent `integration-1-revue-code.md` : le bon nom, avec le tiret. Je n'ai trouvé de faute ni dans mon rapport précédent ni dans le dossier de travail principal. Rien à corriger. La revue des corrections, elle, s'appelle `integration1-corrections-revue-code.md`, sans tiret : la note la cite sous ce nom.
- **Remarque 3** : non faite, comme demandé.

## Point ajouté : l'explication de Chrome revient à la phrase de D-116

**Fait** (`be851a8`).
- `message.explication` (`web/textes-web.js`) redevient « Pas de relance. Ton téléphone va te demander ton accord. » : les mots de D-116 (point 2 g), ceux aussi de la ligne d'accord des Réglages du lot 7.
- La condition du repli n'était pas remplie : le nouvel écran d'attente du lot A garde 171 px de marge, et ma mesure ne montrait aucune ligne gagnée. Le commentaire du fichier le dit.
- La phrase de l'iPhone ne change pas.
- Le rapport précédent annonçait la phrase courte : elle n'est plus vraie.

**Tests** : ceux qui comparaient la phrase courte suivent (`porte-web.test.ts`, `porte-web-serveur.test.ts`). Les 74 tests de ces deux fichiers passent. En 360 × 640, l'attente tient, et la phrase y prend deux lignes.

**Contre-épreuve** : la phrase courte remise, 9 tests sur 74 échouent.

**Le guide du porteur** (`porte-web-allumer.md`) ne cite la phrase nulle part : aucune occurrence de « Pas de relance » ni de « demander ton accord ». Il ne change pas.

**À savoir** :
- Sur cette branche, la ligne d'accord sous la bascule des Réglages n'existe pas : elle vient du lot 7.
- La phrase de l'iPhone y reste la longue, « Chaque soir à 18h, un message : la révélation t'attend. Pas de relance. Ton iPhone va te demander ton accord. ». C'est attendu, puisque la consigne était de ne pas la toucher. Mais D-116 retire « Chaque soir à 18h… » : la fusion avec le lot A devra le faire.

## Vérifications finales (état final, `be851a8`)

- `npx tsc -p tsconfig.json` : 0. `npx tsc -p tsconfig.interface.json` : 0.
- `npm run -s controle` : code de sortie 0, « Contrôle : OK ».
- `npm run -s build` : 0 ; la garde des horaires (« règle suspendue »), puis 203 tests sans base sur 203 (13 suites).
- `tests/interface` : 43 sur 43.
- Socle entier, base jetable du port 55111 : 697 tests sur 697 (78 suites), aucun échec, aucun saut.
- Suite du navigateur entière : 404 tests sur 404 (73 suites), aucun échec, aucun saut. Ce sont les 400 d'avant et 4 nouveaux : le mélange, le contrôle du harnais, l'accord, l'ancien lien.
- Node est ici en 22.23.5 ; le projet épingle 22.24.0.

## État laissé

- La base jetable du port 55111 a été créée deux fois pour ce tour, chaque fois dans un dossier neuf : une pour les six premiers commits, une pour le point ajouté et les vérifications finales. Les deux sont arrêtées (« server stopped »), leurs dossiers effacés.
- La tâche de fond qui avait lancé la première base a été arrêtée par sa limite de temps. La base, elle, a tourné jusqu'à la fin des suites, et je l'ai arrêtée ensuite.
- Les autres bases qui tournent (ports 55014, 55107 et 55114 à la fin) ne sont pas à moi : je n'y ai pas touché.
- Aucun de mes processus ne tourne encore, et je n'en ai lancé aucun en détaché.
- Seul `jeu/node_modules`, le lien vers le dépôt principal déjà là, n'est pas suivi par git.
- Les sorties sont dans le scratchpad, sous le préfixe `integ1-t3-`.
