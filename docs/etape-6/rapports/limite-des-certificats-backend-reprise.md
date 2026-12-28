<!-- Back-end, la limite des certificats, reprise, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La limite des certificats : la réparation reprise

**Calendrier, inchangé.** Rien ne part pendant la relecture d'Apple (D-102 point 2, D-163, D-181 point 6). Même après la réponse d'Apple, la révocation reste éteinte : l'outil observe seulement. Elle ne s'allume que sur deux conditions :
- un journal réel a été lu ;
- le porteur a donné son accord, une fois pour toutes, qu'il peut retirer à tout moment. Après la sortie, toute mise en ligne suit les règles revenues : feu vert écrit la veille, jamais de 15h à 19h ni le dimanche (D-054, D-075).

*Ajout de l'orchestrateur, d'après le Vérificateur (`rapports/limite-des-certificats-reprise-verificateur.md`, correction 2) :* le mode observer ne répare rien : il regarde. Avec deux certificats en place aujourd'hui, la prochaine fabrication envoyée passe ; la suivante sera refusée par Apple, comme le 28 décembre. C'est sur cette exécution refusée que le journal écrira « révoquerait ». Les états des versions, eux, se lisent dès la première exécution.

## Les corrections du Vérificateur, une par une

**1. Le rang ne protège que des fabrications arrivées chez Apple. Fait.**
- **La lecture supposée, de mémoire, jamais vue contre Apple :**
  - `GET /v1/apps?filter[bundleId]=…` donne l'identifiant de l'application ;
  - `GET /v1/builds?filter[app]=<id>&limit=200`, pages suivies : `attributes.version` est le numéro de fabrication, et une fabrication en cours de traitement est déjà listée.
- **Les deux protégées par le rang** sont les deux plus grands numéros arrivés. Deux certificats du même numéro sont gardés tous les deux.
- **Un certificat sans fabrication arrivée, plus récent que la dernière arrivée**, est « incertain » : jamais révoqué, il occupe une place.
- **Un certificat sans fabrication plus ancien** part en premier.
- **L'en-tête** dit maintenant ce que le code garantit.
- **Chemin A testé** : la 29 arrivée, la 30 et la 31 gardées sans dépôt. Rien ne part, la 29 reste, et Apple refuse la création (409). Le même chemin est aussi joué par exécutions successives.

**2. Aucune version lue est un doute. Fait.**
- Aucune version lue : rien n'est révoqué.
- Aucune fabrication lue : rien non plus (ajouté par symétrie).
- `lister` lève une erreur si `data` n'est pas un tableau.
- Le faux compte porte par défaut une version en vente, la 0.9 avec la fabrication 20. Le test « 28 décembre rejoué » s'en sert, avec en plus la 1.0 en préparation sans fabrication, l'état réel de ce jour-là.
- Les tests « versions vides » et « réponse sans liste » vérifient chacun la raison écrite au journal.

**3. Lien de fabrication vide accepté seulement en préparation. Fait.**
- Le lien `null` n'est accepté que si chaque état présent vaut `PREPARE_FOR_SUBMISSION`. Sinon, c'est un doute.
- J'ajoute un autre doute : un lien sans `data`, même pour une version en vente. Il signale que `include=build` a été ignoré.
- Tests : en relecture, acceptée, préparation contre attente de relecture en désaccord, aucun état.

**4. Une version n'est sans risque que si tous ses états présents le disent. Fait.**
- Les deux attributs sont lus, `appVersionState` et `appStoreState`. Aucun état présent : la version est protégée.
- Dix cas testés : chacun seul, les deux d'accord, en désaccord dans les deux sens, `REJECTED`, un état inconnu, aucun état.

**5. Le mode « observer » par défaut. Fait.**
- Le réglage s'appelle `REVOCATION_DES_ANCIENS`. Seule la valeur exacte `revoquer` révoque. Toute autre valeur, ou son absence, ne fait qu'observer.
- Le workflow l'écrit `observer`, en clair, dans l'étape « Certificat et profils du jour », avec un commentaire.
- Le journal écrit toujours ce qui a été lu, même quand la place suffit :
  - chaque version : ses états, sa fabrication, et si elle est protégée, sans risque ou en préparation ;
  - chaque certificat de l'outil : arrivé chez Apple ou non, et son sort ;
  - puis « révoquerait : fabrication N », sans aucune révocation.
- La sortie montrée quand l'étape échoue passe de 20 à 60 lignes.
- Test : cinq valeurs du réglage, aucune révocation.

**6. La phrase « sans dégât ». Corrigée ici.** Si un filtre ou un lien est faux, l'outil ne révoque rien. Les trois exceptions nommées sont fermées : la liste de versions vide, le lien de fabrication vide, et l'état d'une seule source (correction 4). Restent deux suppositions qu'aucun test sans Apple ne tranche :
- le sens de « en vente » et « remplacée » ;
- qu'une fabrication arrive dans la liste dès la fin de son dépôt.

Le mode observer les montre au journal avant toute révocation.

**7. Ce qui révoque, et quand. Corrigé ici.** Une fois allumée, chaque exécution qui trouve plus de deux certificats de l'outil en révoquera un, qu'elle envoie ou non. Ce ne sera pas la première exécution après la 28. En mode observer, aucune ne révoque.

**8. Les décisions touchées.**
- Une fois allumé, l'outil modifie D-096 point 1 (« il est gardé sinon ») : un certificat gardé pourra être révoqué par l'outil, une fois sorti des protections.
- L'accord à demander est permanent : il autorise l'outil à révoquer seul, à chaque fabrication, sur le compte du porteur (D-102 point 3). La question part en QCM, après un message seul (D-082).
- Rien ne part pendant la relecture : D-102 point 2, D-163, D-181 point 6.
- Le mode observer ne révoque rien, mais il lit sur le compte Apple du porteur plus que l'accord du 23 décembre ne couvrait (D-096 point 1, « et rien de plus ») : sa mise en ligne demande l'« allez-y » écrit du porteur, sur une annonce qui le dit (D-102 points 2 et 3). Le précédent du code éteint (D-105 point 4) ne vaut pas ici : ce code lit. *(Correction de Cohérence.)*
- `chemin-app-store.md`, partie 9 point 4 : confirmé par Cohérence. En mode observer, ses deux phrases restent vraies. Une fois la révocation allumée, « Chaque version envoyée garde le sien » et « par un geste séparé » deviennent inexactes, comme la ligne 16 du tableau de la partie 5 : le chemin se corrige ce jour-là, et le message du second accord le dit.

**9. Le QCM au porteur.** Il revient à UX, pas à moi. Je ne propose qu'un changement de moment : la question se pose après lecture du journal réel, pas avant.

**10. Le chemin des correctifs.** Je n'écris rien hors de mon worktree. L'orchestrateur les a copiés dans `docs/etape-6/attente/limite-des-certificats/`.

**11. Le message du refus 409. Fait.** Il dit maintenant « (guide à mettre à jour avant de le renvoyer : docs/etape-6/sortie/retirer-un-certificat.md ; ne jamais toucher aux certificats gardés écrits plus haut) ». En mode observer, il le précise aussi. Le guide est à récrire avant la réponse d'Apple, sur l'état d'aujourd'hui (la 25 et la 28 en place), puis à redater le jour où il sert (chemin, partie 5, ligne 16 : « un geste écrit d'avance ») : en mode observer, c'est lui qui lève le blocage. *(Correction de Cohérence.)*

**Les tests manquants 5 et 6 de sa partie 3. Faits.**
- Une révocation refusée par Apple est écrite au journal, puis la création est tentée, refusée ou réussie selon la place.
- Les versions en plusieurs pages, avec la protégée sur la dernière.
- Les dates d'Apple en « +0000 » départagent bien deux certificats du même numéro.

## Les contrôles

Depuis `jeu/` du worktree :
- `npx tsc -p tsconfig.json` : OK ; `npx tsc -p tsconfig.interface.json` : OK.
- `npm run -s controle` : « Contrôle : OK ».
- Le test du certificat : 15 sur 15.
- `node --test tests/socle/*-sans-base.test.ts` : 326 sur 326.
- Le workflow se lit comme du YAML valable.
- J'ai introduit 12 fautes exprès dans le code : rang sans arrivée, pas d'incertain, versions vides acceptées, lien vide partout, un seul état suffit, observer pas par défaut, lien sans `data` accepté, liste sans tableau, aucune fabrication acceptée, ordre des candidats. Chacune est attrapée par au moins un test.

## Le commit

- Commit `9e04e5f0862c1c607db71b982548ee6ce1411a81`, sur la branche `worktree-agent-ab013d78c0462b690`, au-dessus de `4d4cec58`. Base : `cbe60f11`. Rien n'est poussé.
- Correctif de la reprise : `docs/etape-6/attente/limite-des-certificats/0001-Certificat-du-jour-la-limite-des-certificats-reprise.patch`
- Les trois commits ensemble (depuis les ajouts), à appliquer avec `git am` : `docs/etape-6/attente/limite-des-certificats/cumul.patch`
- Fichiers changés :
  - `jeu/outils/fabrication/certificat-du-jour.ts`
  - `jeu/tests/socle/certificat-du-jour-sans-base.test.ts`
  - `.github/workflows/app-testflight.yml` (le réglage `observer`, le commentaire d'en-tête, `tail -60`)
  - `jeu/DECISIONS-TECHNIQUES.md` (puce de la partie 1.15, récrite)

## Le risque restant

- **Toutes les lectures de l'API viennent de ma mémoire.** Cela couvre les filtres, `relationships/certificates`, `/builds`, `include=build`, les noms des états et l'état `ACTIVE` des profils. Le Vérificateur les partage. Seul le journal réel du mode observer tranche, à commencer par le sens de `READY_FOR_DISTRIBUTION`. Je n'ai jamais rien vérifié contre Apple.
- **Une fabrication pas encore listée.** Si elle est plus ancienne que la dernière arrivée, son certificat passe pour révocable en premier. Il faudrait un dépôt « muet » suivi d'un envoi qui arrive avant lui : c'est improbable, mais non exclu.
- **Les cas qui bloquent, exprès.** Une fabrication rattachée à une version en cours, hors des deux dernières arrivées, bloque. Un certificat incertain occupe aussi une place. Dans les deux cas, rien n'est révoqué et la création est refusée. Le guide manuel, à récrire, prend le relais. *Ajout de l'orchestrateur (Vérificateur, correction 5) :* une exécution relancée garde son numéro ; si ses deux tentatives laissent chacune un certificat, les deux sont gardés tant que ce numéro est dans les deux derniers arrivés : avec un troisième certificat, la création est refusée. Un certificat de l'outil dont les profils ont été retirés mais dont la révocation a échoué n'est plus reconnu : il n'est jamais révoqué, et il occupe une place chez Apple.
- **Un profil de l'outil retouché à la main** sur le portail pour désigner un autre certificat « Distribution » ferait passer ce certificat pour un de l'outil. C'est le seul chemin vers un certificat étranger. Il est dit, pas corrigé.
- **L'effet réel d'une révocation** sur TestFlight ou sur une relecture reste inconnu. Les protections sont prudentes, pas prouvées nécessaires.
- **Pas de relecture neuve.** Cohérence, puis le Vérificateur et une revue de code, doivent passer sur cette reprise.

migration : non
