<!-- Revue de code (l'écran hors de Chrome), recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Revue de code : l'écran hors de Chrome

*23 décembre 2026. Objet : `git diff a3c8d26..6ae0bc4`, worktree `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5` (HEAD `6ae0bc4`). Aucun fichier du dépôt modifié, rien poussé, `a-ne-pas-ouvrir/` non ouvert (exclu de la copie jetable), aucune clé lue.*

**Verdict : OK avec corrections.** La règle 0, la détection et les mots d'UX tiennent. Le garde-fou de l'abonnement a deux défauts à corriger avant l'« allez-y » : il est sans retour (constat 1) et il peut figer l'écran (constat 2). Deux de ses promesses ne sont prouvées par aucun test (constat 3).

## Ce qui a tourné

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json`, `tsc -p tsconfig.interface.json` | code 0, code 0 |
| `npm run -s controle` (sortie dans un fichier) | code 0, « Contrôle : OK » |
| `npm run build` | code 0, 178/178 |
| Porte avec base (éteinte, éteinte sans base, porte, porte sans base, carte, cloisonnement, serveur sans base, textes sans base) | 171/171 |
| `porte-web.test.ts` et `porte-web-serveur.test.ts` dans Chromium | 25/25 |
| `pages.test.ts` et `tests/interface/ecran.test.ts` (l'iPhone, le Mac) | 30/30 |

- Mes comptes (171, 25) ne sont pas ceux de l'auteur (120, 44) : la liste de ses fichiers n'est pas dans son rapport, je n'ai pas pu la rapprocher. Aucun échec dans les deux cas.
- Le reste de la suite du navigateur (185 annoncés) n'a pas été relancé.
- Node de cette machine : 22.23.5, pour 22.24.0 demandé par `package.json`.
- Base PostgreSQL jetable arrêtée et effacée. Un autre PostgreSQL tourne sur la machine (`/tmp/revue-ligne-rouge-pg`, port 54377) : ce n'est pas le mien, je n'y ai pas touché.
- Les contre-épreuves ont été faites dans une copie jetable hors du dépôt, effacée ensuite.

## Les cinq questions

**Règle 0 : tenue.**
- Fichiers de `jeu/public/` touchés : `ecrans/socle.js`, `ecrans/type.js` (un type seul) et `textes/web.js` (un commentaire seul, commit `8d66f77`).
- `socle.js:24` : sans `g.web`, `hors` vaut `null` et l'écran du Mac prend `C.appareil`, comme avant.
- Contre-épreuve : en forçant une variante sans `g.web`, `pages.test.ts` échoue (« sur un Mac : N2 »). L'iPhone est donc gardé par un test.
- Côté serveur, rien n'est modifié dans `src/` ; les deux tests du réglage éteint passent.
- Le test du repli (constat 1 de ma revue précédente) voit maintenant le réglage remis à faux, avec trois demandes qui ne tiennent qu'à lui.

**Détection : Chrome n'est jamais arrêté.** J'ai passé la règle de `natif-web.js:113-122` sur seize agents.
- Passent : Chrome réduit (« Android 10; K »), téléphone et tablette ; Chrome complet d'un Samsung, d'un Huawei, d'un Xiaomi, d'une tablette Fire ; Android 8 avec « Build/OPR1… » et « Build/OPM7… » (la règle cherche « OPR/ », pas « /OPR ») ; Brave, Vivaldi, Whale, Ecosia.
- L'onglet ouvert par une autre application envoie l'agent de Chrome : il passe.
- Arrêtés : la fenêtre intégrée, agent réduit compris (« K; wv) »), avec ou sans suffixe de Facebook ou d'Instagram ; Firefox, téléphone et tablette.
- Contre-épreuves : sans `SamsungBrowser/`, le test des autres navigateurs échoue ; sans la ligne `; wv)`, celui de la messagerie échoue ; avec un motif qui attrape Chrome, le test « Chrome : le jeu, pas N2 » échoue.

**Garde-fou.**
- Chrome normal n'y entre pas : le faux abonnement par défaut est sur `fcm.googleapis.com`, et la partie complète passe.
- Aucune boucle : après la marque, la page rend N2 et ne demande plus rien. Essai : au rechargement, zéro demande à l'API.
- Aucune donnée gardée : la marque vaut `'oui'`. La session reste (testé).
- Sans stockage pour la marque : essai fait, zéro navigation, « Ça n'a pas marché », rien envoyé.
- Deux défauts : constats 1 et 2.

**Mots : mot pour mot.** Comparaison par programme avec `porte-web-hors-chrome-ux.md` : `titre`, `messagerie`, `secours`, `navigateur`, `compteInconnuVoie`, `compteOrganisation` sont identiques au signe près. `sansMessage` n'est pas d'UX (constat 4). « Ouvre ce lien dans Chrome » ne reste nulle part, guide compris.

**Tests.** Ils prouvent ce qu'ils disent, sauf le constat 3.

## Constats

1. **`jeu/web/natif-web.js:381` et `:399-407`, la marque est sans retour. À corriger.**
   - Scénario : rien n'efface `elenchos.sans-message`. Une fois posée, ce navigateur affiche N2 à chaque ouverture, pour toujours. Le joueur ne peut ni se déconnecter ni rejouer, sauf à effacer les données du site.
   - Avant ce commit, un abonnement refusé donnait un avis et le jeu continuait. Maintenant, la même cause ferme le jeu.
   - Le risque porte sur un vrai Chrome. Le garde-fou juge sur un hôte écrit de mémoire (limite 2 du guide). Si Chrome rend un jour une adresse sur un autre hôte de Google, le père est enfermé dans Chrome sur « Ouvre cette page dans Chrome ». Indice non établi : une documentation tierce montre un exemple d'adresse d'abonnement sur `jmt17.google.com` ([Copernica](https://www.copernica.com/en/documentation/restv4/rest-get-push-websubscriptions)). Je n'ai trouvé aucune source de Google.
   - Correction : ne pas fermer le jeu. Retirer l'abonnement, ne rien envoyer, et dire dans le bloc du message que le message de 18h ne peut pas arriver ici ; le jeu reste jouable. C'est un changement de parcours, donc à passer par UX.
   - À défaut : rendre la marque réversible, par exemple en l'ignorant dès qu'un abonnement sur le bon hôte existe, et vérifier sur le téléphone du père l'hôte réel avant d'allumer.

2. **`natif-web.js:400`, `await ab.unsubscribe()` sans délai. À corriger.**
   - Scénario : le réseau hésite et `unsubscribe` ne répond pas. Le délai de 20 secondes est déjà levé (le `finally` de `abonnement` passe dès le `return`). La promesse ne finit jamais.
   - Essai fait : 26 secondes après le toucher, pas de marque, pas d'avis, le bouton a disparu. C'est le « oui » muet que le garde-fou devait empêcher, et la forme du constat 8 de la première revue.
   - Correction : poser la marque d'abord, puis retirer l'abonnement avec la borne de 5 secondes de `desabonner`, puis recharger.

3. **`jeu/tests/navigateur/porte-web.test.ts:581-608`, le test du garde-fou. À corriger.**
   - Sans la ligne `unsubscribe`, le test passe : « l'abonnement est retiré » n'est pas prouvé. Ajouter une lecture de `__porteWeb.desabonnements` avant que la page reparte, ou garder le compte d'un chargement à l'autre.
   - Sans la ligne `if (horsDeChrome() !== 'sansMessage') throw`, le test passe : « sans stockage, pas de boucle » n'a aucun test. Ajouter le cas où `setItem` refuse : zéro navigation, avis neutre, rien envoyé.
   - Après le rechargement, le test ne vérifie pas qu'aucune demande ne part. Compter `srv.recus` avant et après.
   - L'ouverture avec l'accord déjà donné n'est pas testée. Elle marche (essai fait : N2 dès l'ouverture), mais c'est le chemin que prendra un joueur déjà abonné.

4. **`jeu/web/textes-web.js:42`, `sansMessage`. Défaut de circuit, à faire passer par UX.**
   - C'est un mot affiché, écrit par Front-end. L'auteur le dit. Il ne doit pas partir tel quel.
   - À dire à UX en même temps : le joueur garde sa session dans un navigateur qu'on lui demande de quitter, sans moyen de se déconnecter ; un joueur sans compte Google perd ses réponses (déjà dans le guide, limite 3).
   - Si le constat 1 est corrigé par un avis dans le bloc du message, cette phrase change de place et de forme.

5. **`natif-web.js:37`, mineur.** Le commentaire des clés du stockage ne nomme pas la nouvelle marque. Écrire : « le jeton, la garde de Google, la marque de l'icône, la marque du garde-fou ».

6. **`docs/etape-6/sortie/porte-web-allumer.md`, limite 3, mineur.** « Brave, Vivaldi… » est donné comme exemple du troisième cas sans avoir été vu. Écrire « un navigateur qui se dit Chrome (non observé à ce jour) ».

## Ce qui est correct, à ne pas retoucher

- `AUTRES_NAVIGATEURS` et l'ordre des tests dans `horsDeChrome()`.
- `socle.js` : les deux paragraphes de la messagerie, un seul ailleurs ; le test compte les paragraphes.
- Le lien gardé dans l'adresse sur N2, depuis `/jouer/` et depuis `/invitation`.
- Le test sans base qui lie `SERVICE_DE_CHROME` à `HOTE_WEB`.
- Les corrections de `8d66f77` : test du repli, limite 13, puce sur D-094, en-tête de `textes/web.js`, dossiers temporaires (137 entrées dans `/tmp` avant et après mes passages).

## Limites

- Rien n'a été vu sur un vrai téléphone Android ni contre le vrai service de Google.
- Les agents essayés sont écrits de mémoire, comme ceux des tests.
- L'indice sur l'hôte `jmt17.google.com` vient d'une seule page tierce et de ma mémoire.

Fichiers de sortie : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/verif-controle.txt`, `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/verif-build.txt`, `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/verif-porte-base.txt`, `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/verif-porte-chromium.txt`.
