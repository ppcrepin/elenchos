<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Revue de code : les constats du 24 corrigés

Objet : commits `c4cad51`, `15eb61c`, `578182f`, `b864447`, `81296a0`, branche `worktree-agent-a50ba8aa9ec313e30`, depuis `7c9d0e8`. Rien n'a été modifié, commité ni poussé ; l'arbre est propre.

## Verdict

**OK avec corrections.** Les quatre corrections sont justes et rien ne casse. La fusion peut se faire. Une correction est à faire **avant d'allumer la porte web** : le cas des deux onglets (constat A), que j'ai reproduit.

## Ce que j'ai lancé

| Commande | Résultat |
|---|---|
| `tsc` serveur et interface | code 0 et 0 |
| `controle` | OK |
| suite sans base (`build`) | 179/179 |
| navigateur, porte web (3 fichiers), sans base | 53 passent, 6 annulés : `porte-web-serveur.test.ts` exige une base |
| les mêmes, avec une base PostgreSQL 16 jetable | 59/59 |
| socle avec base (en plus de la demande) | 655/655, modes « roles » et « repli » compris |
| 4 essais à moi, hors dépôt (retrait muet, relectures en double, retrait qui échoue, deux onglets) | 4/4 |

Les sorties sont dans `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/revue-constats24/`. Mes essais y sont aussi : `revue-essai.test.ts` et `revue-essai.txt`.

La base jetable était dans `/tmp/elenchos-pg-revue-constats24`, port 54391, parce que l'utilisateur postgres ne lit pas le scratchpad. Elle est arrêtée et effacée. Le lien `jeu/node_modules` a été refait, puis retiré.

## Points vérifiés

### Constat 3 (`jeu/public/app.js:166-177`)

- **Le retrait se fait.** Une session disparue sans geste retire l'abonnement du navigateur avant l'accueil, et rien ne repart au serveur.
- **Règle 0 tenue.** Le bloc est sous `if (gestes.web)`, que seul `demarrerDansLeNavigateur` pose. `public/natif.js` n'a pas changé et ne rend jamais `web`. Le test iPhone passe : aucun appel au pont, aucune demande.
- **La garde du jeton est juste.** Elle reprend celle de la tête de fonction. Seuls `changerJeton`, `rangerJeton` et `oublierJeton` changent `memoire.jetons`, et chacun mène sa propre suite.
- **Aucune boucle, aucun blocage.** Essayé :
  - retrait muet : l'accueil vient en 5,3 s, sans relecture supplémentaire ;
  - retrait qui échoue : l'accueil vient, sans erreur ;
  - trois relectures pendant le retrait : accueil en 0,6 s, un seul retrait ;
  - `sw.js` n'écoute pas `pushsubscriptionchange` : rien ne relance.
- `desabonner` est `async` : le `.catch` ne peut pas lever lui-même.

### Constat 2 (`jeu/src/base/roles.ts:69,71`)

- **Aucun chemin cassé.** J'ai cherché tout `DELETE` sur les deux tables dans `src`, `outils` et les migrations. Il y en a quatre, tous sous le module de l'envoi : `planificateur.ts:214` et `:257`, `routes/cercles.ts:622` et `:654`.
- Les deux routes d'abonnement remplacent la ligne (`INSERT … ON CONFLICT DO UPDATE`) : `INSERT`, `SELECT` et `UPDATE` des colonnes restent.
- Aucune fonction ni aucun déclencheur de la base n'efface ces lignes.
- **La cascade marche sans le droit.** Les effacements de `session` et de `joueur` (`sessions.ts:85`, `connexion.ts:257`, `:276`, `:327`, `menage.ts:57`, `effacement.ts:47`) emportent les abonnements par la clé étrangère. Le nouveau test le prouve sous le module des comptes, et le socle entier passe.
- **Mode « repli ».** `installerBase` sort avant `appliquerDroits` : le commit n'y change rien. La limite de l'auteur est exacte : la règle `FOR ALL` y laisse encore le jeu effacer sa propre ligne.
- **Mode « roles ».** Le retrait et le don des droits sont dans une seule transaction, sous verrou.

### Constat 4 (`jeu/tests/navigateur/harnais.ts:233-234`)

- L'erreur part avant `ouvrirPorteWeb`, donc avant toute ouverture.
- Aucun appel du dépôt, tests et `outils/` compris, ne combine `porte: 'web'` avec `remplacer`, `ecran` ou `echelle`.

### Constat 1 (`jeu/DECISIONS-TECHNIQUES.md:473`)

- La consigne est exacte face au code : `appliquerDroits` retire tout, puis donne sa propre liste.
- Les deux pannes nommées sont réelles, porte éteinte : `menage.ts:72` efface dans `envoi_web`, et `emporter.ts:222` et `:242` lisent les deux tables.
- Elle n'est pas tout à fait suffisante : voir le constat C.

### Compatibilité

- **Application iPhone du 23 décembre.** Elle embarque son propre `app.js`. Aucune route ni aucun champ ne change. Côté serveur, seul un droit inutilisé part. Elle continue de marcher.
- **Mise en ligne de ce soir (d70fbeb, sans ces commits).** Aucune migration nouvelle. Dans les deux ordres de démarrage, la seule différence est le `DELETE` du jeu, que rien n'utilise. Un retour arrière le redonne, sans effet.

## Constats

**A. Deux onglets : un onglet resté sur l'ancienne session retire l'abonnement de la nouvelle.** `jeu/public/app.js:170-171`. Gravité : **moyenne, porte allumée** ; nulle tant que `VOIE_WEB` est éteint.
- Reproduit : avec un autre jeton rangé dans le stockage, l'onglet retire quand même l'abonnement.
- Ce cas couvre aussi l'icône installée plus un onglet de Chrome : même stockage, même abonnement.
- Effet : le message de 18h ne part plus, sans rien dire, jusqu'à la prochaine ouverture de la page. Le serveur garde une ligne morte jusqu'au premier refus du service.
- Avant ce commit, ce risque n'existait pas : la correction échange un abonnement resté pour rien contre un message perdu.
- Correction : avant le retrait, relire le jeton rangé (`natif.lireJeton()`). S'il existe et diffère de celui de cet onglet, ne pas retirer. Ajouter le test.

**B. Pendant le retrait, l'écran de l'ancien compte reste affiché, figé, jusqu'à 5 s.** `jeu/public/app.js:171`. Gravité : faible.
- Vu : « en_attendant » reste à l'écran pendant le retrait muet.
- `memoire.etat` reste l'ancien alors que `oublierLaSession` a déjà tout vidé. Une seconde relecture qui échoue dans cette fenêtre rendrait l'ancien écran, débloqué, jusqu'à la relecture suivante.
- Correction : ranger le nouvel état et rendre l'accueil d'abord, puis retirer sans bloquer l'écran. Ou accepter, et l'écrire en C7.

**C. La consigne « un seul conteneur » est juste, mais imprécise et mal placée.** `jeu/DECISIONS-TECHNIQUES.md:473`. Gravité : faible.
- La vraie règle : l'ancien code ne doit jamais démarrer après le nouveau, tant que le nouveau tourne. À chaque installation, Scalingo fait se chevaucher l'ancien et le nouveau : c'est sans danger, sauf si l'ancien redémarre pendant ce temps. Deux conteneurs du même code ne posent aucun problème, et la branche de la coupure les prévoit.
- Elle vaut pour toute migration qui ajoute une table, donc aussi pour `coupure` (0013), pas seulement pour la porte web.
- Elle est dans « Limites et doutes », alors que la revue du 24 la demandait dans la note de mise en ligne. Y mettre au moins un renvoi.

**D. La marque du garde-fou part aussi quand la session disparaît.** `jeu/web/natif-web.js:462-463`, écrit dans `jeu/CONTRAT.md:934`. Gravité : faible.
- Pas de boucle : un seul nouvel essai par session perdue.
- UX n'avait nommé que « Me déconnecter » et « Tout effacer » : à lui faire valider, comme le dit l'auteur.

**E. Un abandon à 5 s n'arrête pas le retrait.** `jeu/web/natif-web.js:445-457`. Gravité : très faible.
- Un `unsubscribe` tardif peut aboutir après un nouvel abonnement.
- Dans un seul onglet, il faudrait se reconnecter en moins de quelques secondes. À noter seulement.

**F. Un test du cloisonnement passe maintenant pour une autre raison.** `jeu/tests/socle/cloisonnement.test.ts:174`. Gravité : très faible.
- L'aide `rien` accepte le refus 42501. Le `DELETE` sur l'abonnement d'un autre joueur est donc refusé par le droit, et ne prouve plus la règle par ligne en mode « roles ».
- Le mode « repli » la prouve encore. Un commentaire suffit.

**G. La garde du jeton après le retrait n'a pas de test.** `jeu/public/app.js:172-176`. Gravité : très faible. Dit par l'auteur ; la lecture du code suffit.

## Conflits de fusion (`git merge-tree`)

- **Avec `worktree-agent-ae24baf920e36f805` (les curseurs) : aucun conflit.** Aucun fichier en commun avec ces cinq commits.
- **Avec `worktree-agent-a34609761a0e70fdb` (la coupure) : deux conflits de texte, à résoudre en gardant les deux côtés.**
  - `jeu/DECISIONS-TECHNIQUES.md` : la consigne ajoutée en fin de 6.4 touche la nouvelle partie 7. La consigne reste dans 6.4, la partie 7 suit.
  - `jeu/tests/socle/droits.test.ts` : deux tests ajoutés au même endroit. Garder les deux. Les imports se fusionnent seuls.
  - `jeu/src/base/roles.ts` et `jeu/CONTRAT.md` se fusionnent seuls. Le `roles.ts` fusionné garde le retrait de `DELETE` et la ligne `coupure`.
  - À relancer après la fusion : `droits.test.ts`, les deux `tsc`.

## Limites

- Rien n'a été vu dans un vrai Chrome sur Android : l'abonnement et son retrait sont joués par le harnais.
- L'ancienne application iPhone n'a pas été lancée : sa compatibilité vient de la lecture du diff.
- La suite navigateur entière (256) n'a pas été relancée : seulement les 59 tests de la porte web.
- La base était un PostgreSQL 16 local, pas Scalingo. Le mode de production (« roles » ou « repli ») n'a pas été vérifié.
- Les fusions sont simulées, pas faites : aucun test n'a tourné sur un arbre fusionné.
- Le cas des deux onglets est reproduit en rangeant un autre jeton à la main, pas avec deux vrais onglets.
- Je n'ai pas relu les décisions du porteur une à une : l'auteur dit n'en toucher aucune, et je n'ai rien vu qui le contredise.
