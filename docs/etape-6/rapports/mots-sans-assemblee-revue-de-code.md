<!-- Revue de code (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les mots sans « Assemblée » : la revue de code

**Verdict : OK avec corrections.** Aucun constat bloquant dans le code du commit `f1b766e9`. Une correction d'intégration est nécessaire : seul, le commit laisse un test rouge. Rien n'a été modifié ni commité.

## Ce qui a été vérifié

1. **Mot pour mot (D-180 point 2) : conforme.** Toutes les phrases changées sont celles de la décision, apostrophes courbes comprises, sans espace insécable codée en dur (le rendu les pose, comme avant).
   - Accueil, `jeu/public/textes/accueil.js:17`.
   - Étiquette, `jeu/public/textes/commun.js:27`.
   - Invitation, `jeu/public/textes/cercles.js:41`.
   - Carte du soir, `jeu/public/textes/repondre.js:48`.
   - Message de 18h et sa variante du dimanche, `jeu/src/contrat.ts:1072` et `1075`.
   - « Et en vrai ? », `jeu/public/textes/revelation.js:33` ; « En vrai », `jeu/public/textes/entree.js:71`.
   - Page `/` et aperçu avec « sur iPhone », `jeu/public/textes/pages.js:29` et `80`.
   - Aperçu de Chrome allumée et manifeste sans « sur iPhone », `jeu/web/textes-web.js:138` et `jeu/web/manifest.webmanifest:4`.
   - Légende de la capture 1, `jeu/outils/legendes-app-store.ts:42`.
2. **Ce que le point 3 garde : intact.**
   - « Voir le scrutin sur le site de l’Assemblée » (`jeu/public/textes/revelation.js:112`) n'a pas bougé.
   - « Qui, durée, droits » (`jeu/public/textes/reglages.js:398`) n'a pas bougé.
   - `jeu/src/serveur/phrases.ts` n'est pas dans le diff.
   - L'empreinte de `/confidentialite` est inchangée et le test passe.
3. **Aucun reste servi au joueur.** La recherche dans `jeu/public/`, `jeu/src/`, `jeu/web/`, `jeu/pages/` et `jeu/ios/` ne trouve plus aucune des quatre formules, ni « celui de tes proches », ni « vraies questions ». L'application iOS n'a pas de textes à part : elle embarque `jeu/public/`.
4. **Tests : aucune vérification retirée.**
   - Chaque assertion changée garde la même force. Dans `planificateur-sans-base.test.ts:22`, « Le vote » devient « Adopté ou rejeté ? », plus précis.
   - Les deux nouvelles empreintes sont justifiées : recalculées en mémoire, `/` donne `013eda0b…` et `/invitation` `c754ce18…`.
   - Avec les deux anciennes phrases de `pages.js` et rien d'autre, on retrouve `ecc91990…` et `02ef59af…`. Le commentaire du test dit donc vrai.
5. **Message de 18h : la liste reste fermée et tient ses limites.** Six textes, même ordre, même choix par index. Longueurs : 86, 74, 40, 129, 117 et 83 signes, pour une borne de 300 dans le service worker. La taille chiffrée reste constante, test vert.
6. **Ni le calcul du portrait ni une migration ne sont touchés.** Le diff ne contient aucun fichier sous `jeu/src/regles/` ni `jeu/src/base/migrations/`.

Commandes lancées : les deux `tsc` passent ; la suite autorisée donne 499 tests, 499 réussis.

## Constats

### Bloquant
Aucun.

### À corriger
- **`jeu/outils/legendes-app-store.ts:42` contre `docs/etape-6/sortie/fiche-app-store-textes.md:125` (dans cet arbre).** Le test `jeu/tests/socle/legendes-app-store.test.ts:38` échoue sur ce commit seul. La fiche de la branche dit encore « Chaque jour, un vrai texte de l’Assemblée. », le code dit « Chaque jour, une vraie proposition politique. ».
  - Ce test n'est pas dans la suite « sans base », donc la fabrication chez l'hébergeur ne le voit pas.
  - La fiche corrigée existe dans l'arbre principal (ligne 127), mais non commitée.
  - Correction : commiter la fiche avec ce changement, ou avant lui, puis relancer `node --test tests/socle/legendes-app-store.test.ts`.

### Mineur
- **`jeu/outils/captures-app-store-textes.ts:6`** : le commentaire cite encore « Un vrai texte de l'Assemblée nationale ». Remplacer par « Une vraie proposition · auteur masqué ».
- **`jeu/outils/video/scenario.js:81-82`** : même étiquette périmée dans un commentaire. Même remplacement, ou noter que la vidéo date d'avant D-180.
- **`jeu/public/textes/revelation.js:33` et `jeu/public/textes/entree.js:71`** : les clés `etLAssemblee` et `lAssemblee` portent maintenant « Et en vrai ? » et « En vrai ». Rien de visible pour le joueur. Renommer plus tard (`etEnVrai`, `enVrai`, avec `jeu/public/ecrans/revelation.js:705` et `jeu/public/ecrans/entree.js:1046`), pas avant l'envoi à Apple.
- **Message du commit** : il dit « préparation, non décidée », alors que D-180 est maintenant décidée. À dire dans le commit de fusion, sans réécrire l'historique.
- **Fenêtre de transition, à faire savoir.** Les mots des écrans sont embarqués dans l'application, le message de 18h vient du serveur. Si le serveur part avant l'application, un joueur lira « Adopté ou rejeté ? » dans la notification et « Qu’a voté l’Assemblée ? » sur sa carte du soir. Ce n'est pas un défaut du code ; D-116 g veut que ces deux mots changent ensemble, donc à mentionner dans l'annonce.
- **Captures du dépôt** : elles montrent encore l'ancienne étiquette et l'ancienne légende. Elles sont à refaire sur la version qui part (D-180 point 6).

## Limites
- Les tests de navigateur changés (`jeu/tests/navigateur/*.test.ts`) et les tests avec base n'ont pas été lancés. Leurs changements ont été lus dans le diff seulement.
- La recherche des restes porte sur les fichiers suivis par git, hors `jeu/textes/`, `docs/essai/` et `a-ne-pas-ouvrir`, non ouverts. Un dossier fabriqué ou une copie iOS de `public/` non suivie n'a pas été regardé.
- `jeu/outils/video/ecrans-video.ts:145` affiche « Source : Assemblée nationale » dans la vidéo. Je l'ai lu comme une phrase de fait, que la règle garde ; à confirmer par Cohérence.
- La fiche de l'App Store, `pas-a-pas-app-store.md` et les notes pour Apple n'ont pas été relus, sauf la ligne de légende de la capture 1.
- Non faits, comme annoncé : la ligne datée avec sa source, et une éventuelle nouvelle phrase d'accueil.
- Fichiers de travail :
  - `(scratchpad) revue-d180-tsc.txt`
  - `(scratchpad) revue-d180-tests.txt`
  - `(scratchpad) revue-d180-legendes.txt`
  - `(scratchpad) revue-d180-empreintes.ts`
- Relecture par un seul agent : un second regard, pas un regard indépendant.
