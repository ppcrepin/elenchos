<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# Les numéros de fabrication à 25 : la revue de code

## Verdict : OK avec corrections

Les deux valeurs sont justes et sans danger pour les applications déjà installées. Mais trois assertions de tests supposaient `null` et vont échouer : elles se corrigent dans le même changement, avant la mise en ligne (constat 1). Je n'ai lancé aucun test : c'est une lecture du code.

## Constats

**1. Bloquant : trois assertions supposent encore `null`.** Elles passent par la valeur par défaut de la constante, avec le numéro 999999999, et attendent « pas servi ». Avec 25, elles reçoivent l'état nouveau.
- `jeu/tests/socle/phrase-semaine.test.ts:671` : `connaitPhraseSansCurseur({ fabrication: 999_999_999 })` attend `false` et rend maintenant `true`.
- `jeu/tests/socle/phrase-semaine.test.ts:622` : la liste `D_AVANT` contient `{ fabrication: '999999999' }`. La boucle des lignes 629 à 634 attend qu'aucune étape de phrase ne soit servie à Rosa : elle le sera.
- `jeu/tests/socle/defi-arrete.test.ts:175-176` : la boucle `[undefined, '1', '999999999']` attend `dehors`. Le troisième cas reçoit `defi_arrete`. Le titre du test, ligne 174 (« ne connaît pas encore […] quel que soit son numéro »), devient faux.

Correction proposée : remplacer 999999999 par 24 dans les cas « d'avant », et ajouter les cas 25 et 26 qui reçoivent l'état. Aujourd'hui, aucun test ne couvre la frontière réelle 24/25 par HTTP.

Les autres assertions tiennent : `defi-arrete.test.ts:47-58` passe `null` ou 42 explicitement, `phrase-semaine.test.ts:654-657` porte sur une phrase avec curseur, et les tests du navigateur envoient 0 ou 1 (`bout-en-bout.test.ts:98, 117`).

Ces deux fichiers ne finissent pas par « -sans-base » : ils ne tournent pas à l'installation chez Scalingo. L'échec ne bloquerait donc pas la mise en ligne, il passerait inaperçu sans la série.

**2. La garde est juste (point 1 du brief).** `entree.ts:104-108` et `revelation.ts:141-145` : hors porte web, `premiere !== null && fabrication !== undefined && fabrication >= premiere`. Donc 25 et plus : oui. 24, absent ou mal formé : non.
- L'en-tête est lu pour toute route, `GET /api/etat` compris (`serveur.ts:370-371`).
- Appelants : `entree.ts:325` (le seul pour `defi_arrete`) et `revelation.ts:979` (le seul pour la phrase, passé aux deux calculs des lignes 982 et 986).
- La porte web ne passe pas par ces constantes : rien ne change pour Chrome.

**3. Aucune application déjà installée ne franchit le seuil.** Constaté par l'API de GitHub : `app-testflight.yml` a 24 exécutions, la dernière réussie est la 24 (commit `38fffe7`, 23 décembre). `app-testflight-manuelle.yml` (numéros 1001 et plus) n'a jamais tourné. Le simulateur garde le numéro 1 (`project.pbxproj:421, 445, 468, 494`).

**4. La chaîne du numéro est complète (point 2).**
- `app-testflight.yml:204` (`NUMERO: github.run_number`), puis `:265` (`CURRENT_PROJECT_VERSION="$NUMERO"`).
- `jeu/ios/App/App/Info.plist:23-24`, vérifié dans l'IPA avant l'envoi (`app-testflight.yml:533-534`).
- `ElenchosNatif.swift:67`, `public/natif.js:61`, `public/app.js:680` et `:694`, `public/client.js:123`.
- Si la lecture échoue, le numéro vaut 0 : l'application ne reçoit pas les états nouveaux, ce qui est le bon sens de l'échec.

**5. La version 25 porte les écrans (point 3).** Au commit `a7ac65d` : `public/ecran.js:121` (`case 'defi_arrete'`), `public/ecrans/defi-arrete.js:243`, et `public/ecrans/revelation.js:850` (`e.curseur === null ? null : curseur(...)`). La fabrication 24 (`38fffe7`) ne porte aucun des trois : 25 est bien la première.

**6. Exécution 25 échouée, 26 réussie (point 5) : sans danger.** 26 ≥ 25. Une exécution refusée par la garde ou un passage à blanc consomment aussi un numéro (`app-testflight.yml:65-68`) : même conclusion. Seul le commentaire devient inexact (constat 8).

**7. Exécution partie par erreur depuis l'ancienne `mise-en-ligne` (point 5) : sans danger aujourd'hui.** La branche est à `5144f10`, vérifié sur GitHub. Elle porte déjà les trois écrans : entre elle et `a7ac65d`, seuls `ecrans/droits-pages.js`, `ecrans/entree.js` et `style.css` diffèrent dans `public/`. Une fabrication 25 partie de là saurait dessiner les deux états. La vraie prendrait 26. La garde refuse toute autre branche (`app-testflight.yml:131`).

**8. Commentaires (point 6) : trois retouches.**
- `entree.ts:87-88` et `revelation.ts:125` : « la fabrication du 27 décembre 2026 » est une date à venir, que je n'ai pu confirmer nulle part. Le 27 est un dimanche. Si la fabrication part un autre jour, ou prend le numéro 26, la phrase est fausse. Proposition : « 25 : le prochain numéro d'exécution d'`app-testflight.yml` au 25 décembre 2026 (la 24 est la dernière) ; la première fabrication qui porte ces écrans a ce numéro ou un plus grand ».
- `entree.ts:88` et `revelation.ts:125` : lignes d'environ 200 caractères, alors que le fichier tient à 120. À recouper.
- `jeu/tests/socle/defi-arrete.test.ts:12` dit « encore aucune » : à mettre à jour avec le constat 1.

**9. Mineur : la règle ne dit pas la valeur.** `jeu/DECISIONS-TECHNIQUES.md:222` décrit encore le seul cas `null` (« Tant qu'un numéro vaut `null`… »). La phrase reste vraie en général. Une ligne « écrits à 25 le 25 décembre 2026 » éviterait un doute au prochain lecteur.

## Limites

- Aucun test lancé. Le constat 1 vient de la lecture. `(copie de l'intégration 4)/serie/bilan.txt` montre `socle/defi-arrete` au vert, mais je ne sais pas si cette série date d'avant le commit ; je n'ai pas lu `serie2/`.
- Je n'ai pas vérifié que le Swift compile, ni ce que fait Xcode de `CURRENT_PROJECT_VERSION` : la preuve est le contrôle de l'IPA (`app-testflight.yml:533`), qui a passé pour la 24.
- Le constat 7 vaut pour `mise-en-ligne` telle qu'elle est maintenant (`5144f10`).
- Je n'ai pas relu le contenu des écrans (textes, mise en page), seulement leur présence et leur branchement.
- Je n'ai pas ouvert `CONTRAT.md` pour y chercher une mention de `null` à mettre à jour.
- Je n'ai pas vérifié la valeur de `fabricationMinimale` en production. Elle ne joue pas ici, sauf si elle dépassait 24.
- Rien n'a été écrit dans `(copie de l'intégration 4)`.
