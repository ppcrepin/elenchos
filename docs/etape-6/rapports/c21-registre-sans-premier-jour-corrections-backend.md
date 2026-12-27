<!-- Corrections de Back-end, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le registre sans premier jour : les corrections de Back-end

Les cinq constats de la revue sont corrigés et commités dans mon worktree, sur la branche `worktree-agent-a17bdc22ce817156b`. Dernier commit : **`bfa4bc65`**, au-dessus de `4599b405`. Rien n'est poussé ni fusionné, et je n'ai touché ni `main`, ni `mise-en-ligne`, ni `gh-pages`. Tous les contrôles passent, y compris les tests avec base.

Je n'avais que le complément de la revue. Le texte d'origine, avec sa « voie proposée », n'était pas lisible pour moi : j'ai suivi votre brief.

## Constat 1 et constat 3 : les bornes du premier jour

**Fait.**
- **Le fichier.** `jeu/outils/bornes-du-premier-jour.json`, versionné à côté de l'outil, hors de `a-ne-pas-ouvrir`, et que personne ne tape. Il porte `plusTot` `2026-12-21` et `plusTard` `2026-12-22`. S'il est illisible, l'outil échoue et n'inscrit rien.
- **C26 et C27.** Sans `--premier-jour`, l'outil juge C26 avec la date la plus tôt et C27 avec la plus tard, à l'inscription comme au simple contrôle. Chacune est la plus exigeante des deux. Un `--premier-jour` tapé pour un contrôle les remplace. Une nouvelle ligne le dit : « Dates : C26 avec la borne la plus tôt (2026-12-21), C27 avec la plus tard (2026-12-22). »
- **Les textes sautés.** Un texte déclaré sauté (`--sautes`, ou déjà marqué au registre) doit avoir son jour ouvert avec la date la plus tard. Sinon l'outil échoue et n'inscrit rien, y compris au simple contrôle (`npm run controle`).
- **La note.** Une inscription peut toucher le rang dont le jour est ouvert avec le 21 mais pas avec le 22 : un texte y entre, y change, y bouge, en part ou y est déclaré sauté. La ligne dit alors « à ne pas mettre en ligne aujourd'hui ». Pour le jour 32, cela vaut du jeudi 21 janvier 18h au vendredi 22 janvier 18h.
- **Jamais ce qui est servi.** Les bornes ne disent jamais quel texte est servi. Le serveur ne les reçoit pas, et C21 ne les lit pas.

**Le vrai lot.** `npm run controle` lui applique maintenant C26 et C27 avec les bornes : 34 textes, OK, et C27 donne 2 constats déjà confirmés par Contenu.

## Constat 2 : la correction d'un texte servi

**Fait.**
- **Rien de construit.** Le format du registre ne change pas.
- **`FORMAT.md` corrigé.** Le serveur ne rejuge pas un texte servi, mais il refuse le lot si le registre est en retard (« registre des entrées en retard »). La limite et la voie proposée y sont décrites.
- **Les deux cas communs `13-registre-lie-…` corrigés.** L'explication dit maintenant que l'import refuse ce lot avant C21. Le fichier JSON est régénéré (74 cas) ; seules les explications changent, aucun verdict.

**Votre rapport précédent n'est pas dans mon worktree**, seulement dans votre copie principale (`docs/etape-6/rapports/c21-registre-sans-premier-jour-backend.md`). Je ne l'ai pas modifié. Voici les deux phrases à remplacer :
- **Ligne 18** : « Il ne juge jamais un texte servi (D-164 point 1). » devient « Il ne rejuge pas un texte servi (D-164 point 1), mais il refuse tout lot dont le registre est en retard (« registre des entrées en retard »). »
- **Ligne 122** : « Le serveur, lui, l'aurait laissée passer. » devient « Le serveur la refuse aussi : la ligne du texte garde son ancienne clé, et l'import refuse le lot (« registre des entrées en retard »). »

**Pour une entrée du journal :**
- **La limite.** Une correction de la règle 20 peut changer une forme d'un texte servi : le premier mot du titre, l'objet ou l'issue du vote, la phrase. L'outil ne sait pas que le texte est servi : il le rejuge. Si le jugement bloque, rien n'est inscrit, et le serveur refuserait le lot. La correction ne part donc pas, et le blocage se voit dès l'outil. Une correction qui ne touche aucune forme garde sa clé : ni C21 ni le registre ne l'arrêtent, et C30 garde ses règles.
- **La voie proposée, non construite.** Une déclaration `--servis T12` marquerait la ligne d'un texte servi. Elle ne serait permise que si son jour est ouvert avec la date la plus tard. Le serveur la vérifierait à l'import, comme il vérifie déjà les textes sautés. Il faudrait changer le format du registre et mettre à jour l'outil Python de Contenu.

## Constat 4 : les renvois à D-182

**Fait.** Les renvois qui concernent le registre disent maintenant D-185 : dans `controles-textes.ts`, `textes.ts`, `controle-textes.ts`, `cas-communs-c21.ts`, les deux fichiers de tests et `FORMAT.md`. Seuls restent des renvois à « D-182 point 1 », pour « le premier jour n'est pas lu ».

**Les quatre points que l'entrée D-185 doit nommer :**
1. **Le registre est lié au serveur.** Il porte `"premierJour": null`, et le serveur date ses rangs avec son réglage `PREMIER_JOUR`. Il n'y a pas de migration. Un registre daté reste lisible, mais l'outil refuse d'y inscrire. Un premier jour tapé est refusé à l'inscription. Le socle exige `--phrase-attendue`, sauf avec `--phrase-fixe null`.
2. **L'outil ne tient aucun texte pour servi.** Il rejuge tout ce qui entre ou change. Deux garde-fous de l'outil (la règle de D-166 point 3) disparaissent : l'échec « jour ouvert sans ligne » et le compte des textes servis.
   - Ce qui les remplace : les refus du serveur à l'import (« texte sauté non déclaré », « registre des entrées en retard », C30), puis la vérification du journal par le porteur.
   - Cela modifie D-166 point 3 pour sa partie outil. D-164 point 1 tient tel quel au serveur.
3. **Les bornes du 21 et du 22 décembre 2026**, versionnées, ne servent qu'aux dates : C26 avec la plus tôt, C27 avec la plus tard, un texte sauté ouvert avec la plus tard, et la note. Elles ne servent jamais à dire ce qui est servi.
4. **La limite.** Une correction d'un texte servi qui change sa clé ne part pas. La voie `--servis` n'est pas construite. L'alerte au porteur est à décider : elle touche D-126.

## Constat 5 : la vérification du journal par le porteur

**Fait dans `FORMAT.md`, sans rien construire.** Après chaque version qui touche le lot, son registre ou ses confirmations, le porteur lit lui-même les journaux chez l'hébergeur. L'équipe ne les voit jamais.
- **Ce qu'il cherche.** « textes importes », ou « textes inchanges » après un simple redémarrage. Et aucune ligne « textes refuses ».
- **La phrase fixe qu'il rapporte : « Les textes sont importés. »**
- **Sinon.** Il copie seulement le code qui suit « erreur » (par exemple `C21`), comme le prévoit déjà le pas-à-pas. Le jeu garde alors le lot précédent.
- **Sans l'une de ces deux réponses**, la version n'est pas tenue pour en ligne.

## Proposition : une alerte « import des textes refusé »

Ce n'est pas construit. La décision vous revient, car elle touche D-126.

**Le besoin.** Un import refusé est silencieux : le jeu garde le lot précédent, et personne ne le voit sans lire le journal. Si la vérification du porteur manque un jour, des soirs peuvent rester sans le nouveau texte.

**Comment.** On réutiliserait l'alerte au porteur qui existe (`src/serveur/alerte.ts`) : même compte désigné par `ALERTE_PORTEUR`, même envoi (APNs et web push, 8 heures de validité), même marque d'un envoi par jour.
- **Quand.** À l'appel de `importerAuDemarrage`, si l'issue est « refuse ».
- **Le message.** Un second texte fixe dans `MESSAGES_ALERTE`, sans motif ni valeur, par exemple « Les nouveaux textes du jeu n'ont pas été pris. Écris à l'équipe dans la journée. » Ce texte est à écrire par l'équipe UX.

**Le coût.**
- **Une migration 0023**, car la table `tache_du_jour` n'accepte que deux valeurs (`menage`, `alerte_menage`) : il faut une troisième, par exemple `alerte_textes`.
- **Le code** : une fonction d'envoi tirée de l'existant, branchée après le refus, sans jamais bloquer le démarrage.
- **Les tests avec base** : environ quatre, pour le refus avec envoi, l'absence de second envoi le même jour, `ALERTE_PORTEUR` absent, et l'import réussi sans envoi.
- **Au total** : environ une demi-journée de Back-end, plus le texte, Cohérence et le Vérificateur.
- **Les risques.**
  - Une fausse alerte au premier démarrage d'une base neuve, sans lot final. Il faudrait l'exclure.
  - Un lot provisoire poussé par erreur alerterait chaque jour.

## Les mineurs

- **Registre daté.** L'outil refuse d'y inscrire : « ce registre garde un premier jour (forme d'avant) ; l'outil n'y inscrit rien ». La phrase « l'outil n'en écrit plus » devient donc vraie. L'étape d'inscription qui ne pouvait plus servir est retirée.
- **Le socle** exige `--phrase-attendue`, avec `--phrase-attendue ""` si aucun texte ne porte la phrase.
- **La boucle faible du test** contient maintenant un texte servi corrigé : le premier mot du titre du rang 11 devient « Tramways », un adopté. Son verdict suit désormais le premier jour du serveur et son jour de jeu : bloqué s'il est rejugé, accepté s'il est servi. Sur ce même lot, l'outil bloque et n'inscrit rien.
- **Tests ajoutés.**
  - Sans base : les bornes, C26 et C27 à l'inscription avec le vrai fichier, la note aux quatre heures qui l'encadrent, et un texte sauté avec le registre lié.
  - Avec base : `--sautes` refusé par l'outil quand le serveur refuse « sauté avant son jour », puis accepté et importé ; un texte servi corrigé refusé avec « registre des entrées en retard » ; `importerAuDemarrage` qui lit `"premierJour": null` sur disque, avec les lignes importé, inchangé puis refusé au journal ; un lot de lancement de 31 jours, puis de 32, importé avec le socle et le registre écrits par l'outil.

## Les chiffres des contrôles, sur `bfa4bc65`

| Contrôle | Résultat |
|---|---|
| tsc, `tsconfig.json` | code 0 |
| tsc, `tsconfig.interface.json` | code 0 |
| `npm run -s controle` | code 0, « Contrôle : OK » ; vrai lot : 34 textes, OK ; C27 : 2 confirmés ; aucun registre |
| Tests sans base, règles et interface | 503 tests, 74 suites, 503 réussis, 0 échec |
| `IGNORER_HORAIRES=oui npm run -s test:socle` (base sur 127.0.0.1:54329) | 1 480 tests, 209 suites, 1 479 réussis, 0 échec, 1 sauté |

Je n'ai ni démarré ni arrêté la base de test. Les sorties sont dans `(scratchpad) backend-controle-2.txt`, `(scratchpad) backend-sans-base-2.txt` et `(scratchpad) backend-socle-2.txt`.

**La commande de Contenu ne change pas.** Le socle portait déjà `--phrase-attendue`.

## Limites

- **La note ne vaut que le jour de l'inscription.** Elle compare le lot au registre lu sur le disque. Un simple contrôle fait après l'inscription ne la montre plus.
  - Exemple : jour 32 inscrit le 20 janvier, mis en ligne le 21 janvier à 19h. Il n'y a aucune note, alors que le danger est réel.
  - Ce qui protège : la règle de `FORMAT.md` (rester loin du jour où les bornes diffèrent) et la vérification du porteur. Il faut inscrire et mettre en ligne le même jour.
- **L'outil ne voit pas certaines erreurs : seuls le serveur et la vérification du porteur les rattrapent.**
  - Un changement à un rang ouvert avec les deux bornes. C'est voulu, puisque les bornes ne disent jamais ce qui est servi.
  - Un déplacement ou un retrait déclaré près d'un jour ouvert.
  - Un lot sans registre, ce qui est le cas en ligne aujourd'hui.
  - Dans tous ces cas, le serveur refuse en silence.
- **L'outil Python de Contenu (`entrees.py`) n'est pas vérifié.** Il doit lire `"premierJour": null`. La vérification des textes sautés et la note n'existent que dans l'outil du serveur, pas dans les cas communs.
- **Les bornes ne valent que si le premier jour est bien le 21 ou le 22 décembre**, comme le dit D-182.
- **Je n'ai pas modifié votre rapport précédent**, qui est hors de mon worktree. Les deux phrases de remplacement sont dans la partie « Constat 2 ».
