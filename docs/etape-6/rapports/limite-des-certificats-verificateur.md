<!-- Vérificateur, la limite des certificats, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La limite des certificats : le Vérificateur

**VERDICT : À reprendre** (retour à Back-end, tour court). Le correctif tient contre les certificats qui ne sont pas de l'outil, mais j'ai trouvé trois chemins où il révoque un certificat qu'il promet de garder, et le rapport dit à tort qu'une erreur sur l'API ne peut jamais mener à une révocation.

**NOTE DE CLARTÉ : 7/10.** Le rapport est honnête et bien rangé pour l'équipe ; le porteur ne peut pas le lire tel quel, il lui faudra un message court à part.

**Je n'ai pas lancé les tests.** Je n'ai que des outils de lecture ; la commande autorisée n'a pas tourné. Tout ce qui suit vient de la lecture du code, du test et des décisions. Le « 10 sur 10 » et les « 8 fautes attrapées » de Back-end ne sont pas vérifiés par moi.

## 1. Le pire cas

**Un certificat qui n'est pas de l'outil : aucun chemin trouvé, sauf un, improbable.**
- « iOS Distribution » est écarté deux fois, par le filtre de l'adresse et par le filtre du code (`certificatsDeLOutil`).
- « Distribution Managed » et un certificat fait à la main n'ont pas de profil au nom de l'outil : jamais candidats. Ne pas les reconnaître ne fait monter aucun autre certificat dans l'ordre (vérifié sur `planDeRevocation`).
- Les pages suivantes, les erreurs de lecture et les dates sont sûres. Une page hors de l'API ou une lecture en panne arrêtent tout avant la moindre révocation. La date d'expiration ne sert qu'à départager deux certificats du même numéro ; illisible, elle vaut 0 sans effet sur la sûreté.
- Le seul chemin : un profil de l'outil modifié à la main sur le portail pour désigner un autre certificat « Distribution ». Il garde son nom, donc ce certificat passerait pour celui de l'outil. À dire dans les limites, pas à corriger.

**Un certificat que l'outil promet de garder : trois chemins.**

- **A. La dernière fabrication vraiment envoyée peut être révoquée.** Les « 2 plus récents » sont classés par numéro, qu'une fabrication soit arrivée chez Apple ou non. Or un certificat reste aussi quand l'envoi a échoué sans refus écrit, quand altool est resté muet, ou quand le retrait de fin a échoué (workflow, étape « Validation par Apple, puis envoi », et `retirer`).
  - Exemple : la 28 publiée ; la 29 envoyée et dans TestFlight, pas encore rattachée à une version ; les exécutions 30 et 31 gardent chacune un certificat sans rien déposer.
  - L'exécution 32 voit 29, 30 et 31, garde 30 et 31, et révoque la 29.
  - C'est le seul cas que la phrase d'Apple citée dans le workflow dit à risque (déposée, pas encore soumise), et c'est la version que le porteur joue avant de l'envoyer.
  - L'en-tête du code écrit « la dernière fabrication envoyée et celle d'avant » : c'est faux dès qu'un tel certificat existe. Le rapport fait ce reproche à la piste écartée (point 2) et garde le défaut.
- **B. Une liste de versions vide révoque sans protection.** Dans `fabricationsEnVersion`, zéro version lue donne un ensemble vide, donc aucune protection. `lister` range aussi une réponse sans tableau `data` comme une liste vide. L'application a pourtant toujours au moins une version. Le test « le 28 décembre rejoué » fixe ce comportement : il tourne avec `compte.versions = []` et attend la révocation.
- **C. `if (lien === null) continue;`** vaut pour tout état. Une version en relecture ou acceptée dont le lien reviendrait `null` perd sa protection. Seule une version en préparation peut être sans fabrication.

## 2. Les suppositions sur l'API

| Supposition | Si elle est fausse |
|---|---|
| Filtre `filter[certificateType]=DISTRIBUTION` | Rien n'est révoqué (erreur, ou second filtre dans le code) |
| Le « Managed » listé ou non comme `DISTRIBUTION` | Rien : il n'a pas de profil de l'outil |
| Filtre `filter[profileType]=IOS_APP_STORE`, attribut `profileState` = `ACTIVE` | Rien : aucun certificat reconnu |
| `/profiles/{id}/relationships/certificates` | Rien : l'erreur arrête tout |
| `/apps?filter[bundleId]` | Rien |
| `appStoreVersions?include=build` | Rien si `include` est ignoré ; **révocation fausse** si la liste revient vide (B) ou le lien `null` (C) |
| `builds.attributes.version` = numéro de fabrication | Rien (« 1.0 » ne passe pas le contrôle des chiffres) |
| Un état inconnu, ou un attribut d'état absent | Rien : la version est protégée |
| **Le sens des trois états de `VERSIONS_SANS_RISQUE`** | **Révocation fausse.** Si `READY_FOR_DISTRIBUTION` voulait dire « acceptée, pas encore distribuée », la fabrication acceptée perdrait son certificat. De mémoire, c'est le nouveau nom de « en vente » ; je n'en suis pas certain non plus |
| Un profil devient invalide quand son certificat est révoqué | Si faux et si Apple liste encore les révoqués : un certificat réel part un tour trop tôt. Jamais l'un des 2 plus récents |

La phrase du rapport « Si l'un est faux, la réparation ne fait rien […] sans dégât » est donc fausse sur trois lignes.

## 3. Les tests

Bien couverts : les autres types, les noms presque pareils, les pannes de lecture, la page hors de l'API, les états inconnus, `retirer`.

Manquent, par ordre d'importance :
1. un certificat gardé sans fabrication arrivée (chemin A) : aucun test, la suite ne joue que des retraits réussis ;
2. la liste de versions vide ou mal formée (chemin B) : le test actuel fixe le mauvais comportement ;
3. une version en relecture au lien `null` (chemin C) ;
4. les deux attributs d'état : le faux Apple n'émet que `appVersionState` ; ni `appStoreState` seul, ni les deux en désaccord ;
5. un `DELETE` refusé pendant `faireDeLaPlace`, puis la création ;
6. mineur : les versions en plusieurs pages, et la forme réelle des dates d'Apple (`+0000`, de mémoire).

## 4. Le circuit et les décisions

- Le calendrier est dit correctement : après la réponse d'Apple, avec l'accord écrit du porteur. Conforme à D-102 points 2 et 3, D-096, D-181 point 6 et D-188 point 11.
- Le rapport ne cite ni D-163 ni D-181 point 6 ; il ne s'appuie que sur D-102 point 2.
- **Décision touchée sans le dire assez.** D-096 point 1 dit du certificat d'une fabrication envoyée : « il est gardé sinon ». Le correctif le remplace par « gardé tant qu'il est dans les deux plus récents ou lié à une version en cours ».
- **L'accord demandé n'est pas nommé pour ce qu'il est.** D-102 point 3 réserve au porteur tout geste sur ses comptes. Ici, il s'agit d'un accord permanent pour des révocations automatiques, pas d'un accord pour une mise en ligne. Il faut un QCM, après un message seul (D-082).
- Non vérifié : `chemin-app-store.md`, partie 9 point 4 (« par un geste séparé »), lu par le porteur d'après D-146, semble touché aussi. Je n'ai pas trouvé le fichier à l'endroit attendu ; à Cohérence de le confirmer.
- Cohérence n'a pas relu. Le circuit la place avant moi ; elle passe sur la version reprise, puis une revue de code, comme pour D-188.
- Pousser sur `mise-en-ligne` fait sans doute réinstaller le serveur chez Scalingo (lecture de `CLAUDE.md`, non vérifiée). L'annonce au porteur devrait le dire.

## CORRECTIONS PROPOSÉES

1. **`certificat-du-jour.ts`, `faireDeLaPlace` et `planDeRevocation` : ne protéger par le rang que des fabrications arrivées chez Apple.**
   - Lire les fabrications de l'application (`/builds?filter[app]=…`, supposition de mémoire, à dire).
   - Les 2 gardés par le rang sont les 2 plus récents dont la fabrication existe chez Apple.
   - Un certificat sans fabrication, plus récent que la dernière connue, est « incertain » : jamais révoqué, il occupe une place.
   - Un certificat sans fabrication plus ancien part en premier.
   - Lecture en échec ou place insuffisante : rien n'est révoqué.
   - Corriger la ligne 21 de l'en-tête pour qu'elle dise ce que le code garantit.
   - Test : le scénario A ci-dessus, où la 29 reste.
2. **`fabricationsEnVersion` : zéro version lue est un doute.** Ajouter après la lecture : `if (data.length === 0) return 'aucune version de l\'App Store lue (attendu : au moins une)';`. Dans `lister`, lever une erreur si `r.data` n'est pas un tableau. Dans le test « le 28 décembre rejoué », ajouter une version en vente ; nouveau test : trois certificats, versions vides, aucune révocation.
3. **`fabricationsEnVersion` : le lien `null` n'est accepté qu'en préparation.** Remplacer `if (lien === null) continue;` par `if (lien === null && etat === 'PREPARE_FOR_SUBMISSION') continue;`. Tout autre état sans fabrication lisible rend « la fabrication rattachée à une version ne se lit pas ».
4. **`fabricationsEnVersion` : une version n'est « sans risque » que si tous les états présents le disent.** Lire `appVersionState` et `appStoreState` ; protéger si l'un des deux, présent, n'est pas dans `VERSIONS_SANS_RISQUE`, ou si aucun n'est présent. Tests : `appStoreState` seul ; les deux en désaccord, protégé.
5. **Un premier passage qui regarde sans révoquer.**
   - Ajouter un réglage (par exemple `REVOCATION=observer`, valeur de départ) : l'outil lit tout et écrit « révoquerait : fabrication N », sans aucun `DELETE`.
   - Écrire toujours les versions lues : « version : état X, fabrication N, protégée | plus protégée ». Aujourd'hui le journal ne dit aucun état, donc lire celui du « premier vrai essai » ne prouverait rien sur les noms d'états.
   - La révocation ne s'allume qu'après lecture d'un journal réel.
   - C'est ce qui rend le niveau atteignable pour un geste destructeur écrit de mémoire, jamais essayé contre Apple.
6. **Rapport, « Le risque restant », premier point.** Remplacer « Si l'un est faux, la réparation ne fait rien […] sans dégât. » par : « Si un filtre ou un lien est faux, la réparation ne révoque rien. Trois suppositions font exception, et une erreur y mènerait à une révocation fausse : le sens des états "en vente" et "remplacée", une liste de versions vide, un lien de fabrication vide. Les corrections 2 à 5 les ferment ou les rendent visibles avant toute révocation. »
7. **Rapport, quatrième point du même paragraphe.** Remplacer « Chaque envoi révoquera désormais seul un ancien certificat » par : « Chaque exécution qui trouve plus de deux certificats de l'outil en révoquera un, qu'elle envoie ou non. Ce ne sera pas la première après la 28. »
8. **Rapport, « Décisions touchées ».** Ajouter :
   - « Modifie D-096 point 1 ("il est gardé sinon") : un certificat gardé peut désormais être révoqué par l'outil une fois sorti des deux plus récents. »
   - « L'accord à demander est permanent : il autorise l'outil à révoquer seul, à chaque fabrication, sur le compte du porteur (D-102 point 3). Question en QCM, après un message seul (D-082). »
   - « Rien ne part pendant la relecture : D-102 point 2, D-163, D-181 point 6. »
9. **Le QCM au porteur, à écrire par UX.** Options proposées :
   - « Laisser l'outil retirer seul les anciens certificats (Recommandé) » : plus de blocage ni de geste pour vous ; Apple vous écrit à chaque retrait.
   - « Garder le geste à la main » : vous décidez chaque fois ; la fabrication s'arrête dès que la limite est atteinte.
10. **Rapport, « Le commit et les correctifs ».** Le chemin « (scratchpad) backend-certificats/… » est périmé. Écrire `docs/etape-6/attente/limite-des-certificats/0001-Certificat-du-jour-la-limite-des-certificats-r-parat.patch`.
11. **`creer`, message du 409, et rapport.** Le guide `retirer-un-certificat.md` est daté du 28 décembre : la « version 25 de votre iPhone », la borne du 25 décembre 2027. Suivi tel quel aujourd'hui, il mène à « ne retirez rien ». Écrire dans le rapport : « Le guide est à récrire le jour où il resservira, avec les numéros et les dates du moment. » Dans le message d'erreur, remplacer « (guide : …) » par « (guide à mettre à jour avant de le renvoyer : …) ».

## CE QUI EST CORRECT

- Reconnaître les certificats de l'outil par leurs profils, nom exact et profil valable : rien d'autre n'est touché.
- Le double filtre sur le type ; « iOS Distribution » et « Managed » hors d'atteinte.
- Toute erreur de lecture des certificats ou des profils, une page hors de l'API ou plus de vingt pages : aucune révocation, création tentée comme avant.
- Un état inconnu protège ; « acceptée pas encore publiée », « refusée » et « en préparation » protègent.
- Aucune révocation si elle ne suffit pas à faire la place (`manque`).
- Le seuil : on ne révoque qu'au-delà de 2, conforme aux trois observations (exécutions 25, 27, 28) et à D-188 point 11.
- Le jeton ne part que vers l'API d'App Store Connect ; le journal n'écrit que des numéros.
- `retirer` est inchangé et testé.
- Le rapport sépare l'établi du supposé, annonce le cas qui bloque exprès, le courriel d'Apple et le calendrier.

## Limites

- Tests non lancés, faute d'outil pour le faire.
- Mes remarques sur l'API d'Apple viennent aussi de ma mémoire, sans réseau : le sens de `READY_FOR_DISTRIBUTION`, le `null` du lien, `/builds`. Je partage ici les angles morts de Back-end. Seule la correction 5, un journal réel lu avant d'allumer, tranche.
- Je n'ai pas lu `docs/projet.md` ni `docs/vision.md` : ce livrable est de l'outillage, sans rapport avec le jeu. De `docs/decisions.md`, seulement D-096, D-102, D-163, D-181 et D-188.
- La puce de `jeu/DECISIONS-TECHNIQUES.md` (1.15) n'a pas pu être lue : la ligne est trop longue pour mes outils.
- L'effet réel d'une révocation sur une fabrication dans TestFlight, en relecture, ou en relecture bêta pour des testeurs externes reste inconnu. Les protections sont prudentes, pas prouvées nécessaires.
- Fichiers lus :
  - `docs/etape-6/rapports/limite-des-certificats-backend.md`
  - `.claude/worktrees/agent-ab013d78c0462b690/jeu/outils/fabrication/certificat-du-jour.ts`
  - `.claude/worktrees/agent-ab013d78c0462b690/jeu/tests/socle/certificat-du-jour-sans-base.test.ts`
  - `.claude/worktrees/agent-ab013d78c0462b690/.github/workflows/app-testflight.yml`
  - `docs/etape-6/sortie/retirer-un-certificat.md`
  - `docs/decisions.md`
  - `docs/etape-6/attente/limite-des-certificats/0001-Certificat-du-jour-la-limite-des-certificats-r-parat.patch` (en-têtes et lignes clés seulement, concordantes avec le code appliqué)
