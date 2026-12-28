<!-- Vérificateur, la limite des certificats, reprise, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La limite des certificats, la reprise : le Vérificateur

**VERDICT : OK avec corrections mineures.** Aucune correction ne touche à la sûreté. Je n'ai trouvé aucun chemin vers un DELETE en mode observer, ni vers la révocation d'un certificat que le code promet de garder.

**NOTE DE CLARTÉ : 8/10.** Le rapport de reprise est net et honnête pour l'équipe. Il manque une phrase que le porteur doit lire : le mode observer ne lève pas le blocage.

**Je n'ai pas lancé les tests.** Je n'ai que des outils de lecture, la commande autorisée n'a pas tourné. Le « 15 sur 15 », le « 326 sur 326 » et les 12 fautes attrapées de Back-end ne sont pas vérifiés par moi. Tout ce qui suit vient de la lecture du code, du test, du workflow et du correctif cumulé.

## 1. Mes onze corrections

| N° | Objet | État |
|---|---|---|
| 1 | Le rang ne protège que des fabrications arrivées | **Faite.** `planDeRevocation` : `arrivee`, sort « incertain », sans-fabrication anciens d'abord. En-tête récrit. Chemin A testé deux fois. |
| 2 | Zéro version lue est un doute | **Faite**, et étendue à zéro fabrication. `lister` lève une erreur sans tableau `data`. |
| 3 | Lien `null` accepté seulement en préparation | **Faite**, plus stricte que demandé : chaque état présent doit valoir `PREPARE_FOR_SUBMISSION`. Un lien sans `data` devient aussi un doute. |
| 4 | Sans risque seulement si tous les états le disent | **Faite.** Dix cas testés. |
| 5 | Mode observer par défaut, journal des versions lues | **Faite.** Une réserve mineure sur le journal en cas de doute (correction 4 ci-dessous). |
| 6 | La phrase « sans dégât » | **Faite** dans le rapport de reprise. |
| 7 | Ce qui révoque, et quand | **Faite.** |
| 8 | Décisions touchées | **Faite** dans le rapport. D-096 point 1 (« il est gardé sinon ») est bien cité tel qu'il est écrit dans `docs/decisions.md`. |
| 9 | Le QCM au porteur | **Non faite, à bon droit** : renvoyée à UX. Le changement de moment proposé (après lecture du journal réel) est raisonnable. |
| 10 | Le chemin des correctifs | **Faite en partie.** Les fichiers sont bien dans `docs/etape-6/attente/limite-des-certificats/`, mais le rapport écrit encore « (scratchpad) backend-certificats-v2/… ». |
| 11 | Le message du 409 et le guide | **Faite.** |

Les tests manquants 4, 5 et 6 de ma partie 3 sont écrits.

## 2. Le mode observer : aucun DELETE sur un ancien certificat

- Le fichier contient trois appels DELETE, pas un de plus.
  - Dans `faireDeLaPlace`, un seul, derrière `if (!revoquer) { … continue; }`.
  - Dans `retirer`, deux (les profils, puis le certificat de `etat.json`), identiques au code en service.
- `revoquer` vaut `process.env.REVOCATION_DES_ANCIENS === 'revoquer'`, comparaison exacte. Absent, `observer`, `REVOQUER`, ` revoquer`, `oui` : rien ne part. Le test le joue sur ces cinq valeurs.
- `retirer` ne lit pas le réglage et n'appelle pas `faireDeLaPlace`. Son comportement est inchangé.
- Le workflow écrit `REVOCATION_DES_ANCIENS: observer` dans l'étape « Certificat et profils du jour ». Le nom n'apparaît nulle part ailleurs dans le workflow, hors commentaire. Rien ne peut donc l'écraser par le haut.
- Aucun autre fichier du worktree n'appelle l'outil, hors le test et `DECISIONS-TECHNIQUES.md`.
- `cumul.patch` porte les mêmes lignes clés que le code appliqué (réglage, `observer`, `tail -60`). Je n'ai comparé que ces lignes, pas le correctif entier.

## 3. Le pire cas, `revoquer` allumé

Aucun chemin trouvé vers un certificat que le code promet de garder. Ce que j'ai cherché :

- **Chemin A** : fermé. Avec la 29 arrivée et la 30 et la 31 sans dépôt, rien ne part et Apple refuse la création.
- **Chemins B et C** : fermés.
- **Les deux gardés par le rang** sont les deux plus grands numéros arrivés parmi les certificats encore en place, pas parmi toutes les fabrications d'Apple. C'est plus protecteur que ce que dit l'en-tête. Interprétation raisonnable, à laisser.
- **Deux exécutions en même temps** : la seconde ne peut pas révoquer le certificat tout neuf de la première, qu'elle n'a pas lu.
- **Une révocation refusée** : écrite, puis création tentée. Rien d'autre ne part.

Ce qui reste, déjà dit par Back-end, et que je confirme :

- Une fabrication arrivée mais pas encore listée, plus ancienne que la dernière listée : son certificat partirait en premier. Improbable, non exclu.
- Une troisième fabrication arrivée fait sortir la plus ancienne du rang. Si le porteur voulait soumettre celle-là sans l'avoir rattachée à une version, son certificat part. C'est la règle annoncée (deux gardées), pas un défaut du code.
- Une fabrication en relecture bêta pour des testeurs externes n'est pas lue. Elle n'est protégée que par le rang.
- Le sens de `READY_FOR_DISTRIBUTION` reste de mémoire. La correction 4 le couvre en pratique si Apple renvoie les deux attributs et qu'ils divergent.

## 4. La régression en mode observer

**Le chemin normal ne change pas dans ses gestes.** Créer, signer, envoyer, garder ou retirer font les mêmes appels qu'avant. S'ajoutent des lectures, placées entre `idPaquet` et la création.

**Une lecture qui échoue ne peut pas empêcher une fabrication qui passait.**
- `certificatsDeLOutil` et `lireChezApple` sont chacune dans un `try`. Le reste de `faireDeLaPlace` est du calcul et de l'écriture au journal.
- Le test final de « dans le doute » le joue : panne sur un lien de profil, la création va au bout.
- Le pire est un retard : chaque appel coupe à 60 secondes, et la première erreur arrête la lecture. Deux à trois minutes au plus, sur un travail limité à 75.

Trois changements réels, sans gravité :

- Le refus 409 d'Apple est maintenant enrobé d'un message plus long. L'exécution s'arrêtait déjà.
- Le journal écrit des états d'Apple et le numéro de version (« 1.0 »). Aucun identifiant, aucun nom de certificat. Le test le vérifie.
- **L'entrée du programme est derrière `lanceDirectement()`**, nécessaire pour que le test importe le fichier. Aucun test ne lance le fichier en direct.
  - Si cette comparaison rendait « faux » sur la machine de GitHub, l'outil sortirait sans rien faire, code 0.
  - Pour `creer`, l'étape échoue juste après (certificat illisible) : sûr.
  - Pour `retirer`, rien n'est retiré et rien n'est écrit : un certificat resterait sans trace.
  - Le motif existe déjà dans d'autres outils du dépôt et `realpathSync` couvre les liens de macOS. Je le crois juste, il n'est pas prouvé (correction 3).

## 5. Circuit et décisions

- Le mode observer ne lève pas le blocage. Avec la 25 et la 28 en place, la prochaine fabrication envoyée se crée ; la suivante est refusée par Apple, comme aujourd'hui. Le rapport ne le dit pas en clair.
- La ligne « révoquerait » ne s'écrit qu'avec trois certificats en place, donc sur cette exécution refusée. Les états des versions, eux, s'écrivent dès la première exécution.
- Mettre en ligne le mode observer reste une correction du code : accord du porteur requis, rien pendant la relecture d'Apple (D-096, D-102 point 2). Le rapport le dit.
- Cohérence doit passer sur la reprise ; je ne sais pas si c'est fait.

## CORRECTIONS PROPOSÉES

1. **Rapport de reprise, « Le commit ».** Remplacer les deux chemins « (scratchpad) backend-certificats-v2/… » par :
   - `docs/etape-6/attente/limite-des-certificats/0001-Certificat-du-jour-la-limite-des-certificats-reprise.patch`
   - `docs/etape-6/attente/limite-des-certificats/cumul.patch`
   
   Au point 10, remplacer la dernière phrase par : « L'orchestrateur les a copiés dans `docs/etape-6/attente/limite-des-certificats/`. »

2. **Rapport de reprise, « Calendrier », et message au porteur.** Ajouter : « Le mode observer ne répare rien : il regarde. Avec deux certificats en place aujourd'hui, la prochaine fabrication envoyée passe ; la suivante sera refusée par Apple, comme le 28 décembre. C'est sur cette exécution refusée que le journal écrira "révoquerait". Les états des versions, eux, se lisent dès la première exécution. »

3. **Test, à ajouter (mineur).** Lancer le fichier en direct, sans argument, dans un processus enfant, et attendre le code 1 et la ligne « échoué : usage : creer <demande.pem> <dossier> | retirer <dossier> ». Aucun réseau. Cela prouve que l'entrée du programme vit encore.

4. **`lireChezApple`, journal en cas de doute (mineur, utile avant le premier journal réel).** Aujourd'hui, un doute n'écrit que sa raison : les versions déjà lues sont perdues, et les fabrications ne sont jamais écrites. Or le premier journal réel finira sans doute sur un doute.
   - Écrire chaque ligne de version dès qu'elle est lue (`console.log` dans la boucle, à la place de `lignes.push`).
   - Ajouter après la lecture des fabrications : « juste : lu : N fabrication(s) arrivée(s) chez Apple, la plus récente : M ».
   - Adapter le test « par défaut… » en conséquence.

5. **Rapport de reprise, « Les cas qui bloquent, exprès ».** Ajouter deux cas :
   - « Une exécution relancée garde son numéro. Si ses deux tentatives laissent chacune un certificat, les deux sont gardés tant que ce numéro est dans les deux derniers arrivés : avec un troisième certificat, la création est refusée. »
   - « Un certificat de l'outil dont les profils ont été retirés mais dont la révocation a échoué n'est plus reconnu. Il n'est jamais révoqué, et il occupe une place chez Apple. »

## CE QUI EST CORRECT

- Le réglage : comparaison exacte à `revoquer`, lu une seule fois, tout le reste observe.
- `retirer` : identique au code en service, testé.
- `planDeRevocation` : rang sur les seules arrivées, « incertain », ordre des départs, rien si cela ne suffit pas.
- `lireChezApple` : chaque doute rend une phrase et arrête tout. Désaccord, état inconnu et aucun état protègent.
- `faireDeLaPlace` ne lève jamais d'erreur ; la création est toujours tentée.
- Le workflow : `observer` en clair à l'étape, commentaire juste, `tail -60`.
- Le message du 409, dans les deux modes.
- Le rapport sépare le fait du supposé et nomme les deux suppositions qu'aucun test sans Apple ne tranche.
- Le faux App Store Connect refuse toute adresse ou tout jeton hors norme et le fait voir (`ecarts`).

## Limites

- Tests non lancés, faute d'outil.
- Mes connaissances de l'API d'Apple viennent de ma mémoire, comme celles de Back-end : noms d'états, `/builds`, `include=build`, fabrications en traitement listées ou non. Seul un journal réel tranche.
- L'effet réel d'une révocation sur une fabrication en vente, dans TestFlight ou en relecture bêta reste inconnu.
- Le workflow manuel (plan B) a sa propre suite de numéros. Si un de ses numéros coïncidait avec celui d'un certificat de l'outil sans dépôt, ce certificat passerait pour « arrivé ». L'effet serait protecteur dans la plupart des cas. Je ne l'ai pas vérifié.
- Je n'ai pas relu `docs/projet.md` ni `docs/vision.md` (outillage, sans rapport avec le jeu). De `docs/decisions.md`, seule la phrase de D-096 point 1. La puce 1.15 de `jeu/DECISIONS-TECHNIQUES.md` reste illisible pour mes outils (ligne trop longue).
- `cumul.patch` : lignes clés seulement.
- Fichiers lus :
  - `docs/etape-6/rapports/limite-des-certificats-verificateur.md`
  - `docs/etape-6/rapports/limite-des-certificats-backend-reprise.md`
  - `.claude/worktrees/agent-ab013d78c0462b690/jeu/outils/fabrication/certificat-du-jour.ts`
  - `.claude/worktrees/agent-ab013d78c0462b690/jeu/tests/socle/certificat-du-jour-sans-base.test.ts`
  - `.claude/worktrees/agent-ab013d78c0462b690/.github/workflows/app-testflight.yml` (par recherche)
  - `jeu/outils/fabrication/certificat-du-jour.ts`
  - `.github/workflows/app-testflight.yml` (par recherche)
  - `docs/etape-6/attente/limite-des-certificats/cumul.patch` (par recherche)
