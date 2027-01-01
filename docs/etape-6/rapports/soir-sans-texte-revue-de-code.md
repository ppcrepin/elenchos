<!-- Revue de code (Back-end, modèle de relecture), 1er janvier 2027 : le soir sans texte côté serveur, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Verdict : à fusionner après corrections.** Aucun constat bloquant ; un vrai bug du message de 18h (constat 1), un commentaire de code qui donne la mauvaise échéance (constat 2) et un risque d'exploitation né du gel (constat 3).

Revue en lecture seule, rien n'a été exécuté. Lus en entier : `textes.ts`, `planificateur.ts`, `routes/aujourdhui.ts`, `attente.ts`, le rapport, D-197 et D-198. Lus en partie : `repondre.ts`, `revelation.ts`, `controles-textes.ts` (C21), `serveur.ts` (tailles), `contrat.ts` (nouveaux champs), `FORMAT.md` (registre), les quatre tests avec base. Non relus : `CONTRAT.md`, `DECISIONS-TECHNIQUES.md`, `outils/controle-textes.ts`, les deux tests sans base nouveaux, `decisions.md` et `projet.md` en entier (délai de 20 minutes).

Chemins relatifs à `(scratchpad) wt-soir/jeu/`.

## 1. Constats

**1. À corriger — deux comptes sur un même appareil, un soir sans texte : celui qui a quelque chose à révéler ne reçoit rien.**
- Fichier : `src/serveur/planificateur.ts`, lignes 297-306 et 393-402 (`DISTINCT ON (a.jeton)` / `(a.jeton_web)`), puis le filtre en mémoire lignes 450 et 493.
- Scénario : le compte A (plus petit identifiant d'abonnement) n'a rien à révéler, le compte B a des cartes, même iPhone ou même navigateur.
  - La requête ne rend que A pour ce jeton.
  - A entre dans la liste « rien ce soir » et il est écarté en mémoire.
  - À chaque réveil la requête rend encore A : B n'est jamais lu, rien ne part.
- Un soir ordinaire, l'appareil recevait au moins un message. Le cas est plausible pendant le test (un porteur avec deux comptes).
- Correction : écarter les abonnements « rien ce soir » dans la requête, avant le `DISTINCT ON` (`AND a.id <> ALL($3)`), pour que B soit choisi au réveil suivant. Ajouter un test sans base : deux abonnements, même jeton, attentes différentes, Apple et web.

**2. À corriger — le commentaire du gel donne un exemple faux d'un jour.**
- Fichier : `src/serveur/textes.ts`, lignes 167-170.
- Il dit : lot qui finit au texte du mercredi 18h, un allongement importé le mardi saute le texte du jeudi 18h ; il faut importer le lundi avant 17h30.
- Le code fait autre chose, et c'est le code qui est juste : importé le mardi à 10h, le texte du jeudi 18h est servi (écart de 3 jours de jeu) ; il n'est sauté qu'à partir du mardi 17h30.
- `FORMAT.md` ligne 173, le rapport et `gel-des-soirs-sans-base.test.ts` lignes 35-39 disent comme le code.
- Dans le même commentaire, « le soir du jeudi s'annonce » le mardi à 10h est faux aussi : l'annonce commence le mardi à 18h (D-198 point 4).
- Correction : reprendre l'exemple de `FORMAT.md` mot pour mot. C'est la règle d'exploitation centrale ; une échéance fausse dans le code finira recopiée.

**3. À corriger (exploitation) — avec le registre, une mise en ligne en retard de dix minutes fait refuser tout le lot.**
- Fichier : `src/serveur/textes.ts`, lignes 408-432 (`sautes`, puis `desaccordsDesSautes`).
- Scénario : le dernier texte s'ouvre mercredi 18h. Contenu prépare l'allongement sans sauté, pour une mise en ligne mardi après-midi. Elle part à 17h40 (D-075 permet toute heure avec l'« allez-y »).
  - Le texte du jeudi 18h est maintenant figé, mais non déclaré : refus C21 « texte sauté non déclaré ».
  - Le serveur garde l'ancien lot : jeudi, vendredi et la suite restent vides jusqu'à un registre corrigé.
  - Avant ce commit, ce même import passait.
- Le refus est sûr, mais il est silencieux (une ligne au journal) et il coûte plusieurs soirs au lieu d'un.
- L'inverse existe aussi : sauté déclaré, mise en ligne avant 17h30, refus « texte servi déclaré sauté ».
- Correction, au choix de l'équipe :
  - (Recommandé) une répétition obligatoire avant la mise en ligne : `outils/controle-textes.ts` lancé avec l'heure prévue, et une ligne du pas-à-pas « jamais entre 17h15 et 18h05 pour un lot dont un texte tombe dans les deux soirs à venir ».
  - ou deux registres prêts (avec et sans le sauté).
- À documenter dans le même geste : le cas rare du rapport (un retrait qui vide ce soir défige demain soir). Avec registre, chaque redémarrage suivant refuse alors l'import (« texte servi déclaré sauté ») jusqu'à correction. Le serveur démarre, mais plus aucun allongement ne passe.

**4. À corriger — les valeurs « vraies » des nouveaux champs ne sont testées nulle part avec la base.**
- `hierSansTexte: true` (`routes/repondre.ts` ligne 165) n'est affirmé dans aucun test, avec ou sans base ; seul `false` l'est (`repondre.test.ts` ligne 200).
- `Revelation.sansTexte: true` (`routes/revelation.ts` ligne 844) : aucun test non plus.
- Correction, deux tests courts :
  - le lendemain d'un soir vide, un membre ancien d'un cercle de trois reçoit `pour_l_instant` avec `hierSansTexte: true`, un arrivant du jour `false` ;
  - dans `revelation.test.ts`, la révélation du dimanche (`JOUR(6)`, le calendrier finit ce jour-là) rend `sansTexte: true`.

**5. À corriger avant le premier sauté déclaré — deux outils du registre ne disent plus la même chose.**
- Fichier : `src/serveur/controles-textes.ts`, lignes 900-918 (`figeable`).
- Le rapport le reconnaît : les outils Python de Contenu et les cas communs de C21 ne connaissent pas la tolérance des deux jours.
- Scénario : Contenu déclare un sauté figé pas encore ouvert ; son outil répond « sauté avant son jour », alors que le serveur l'exige.
- Correction : un cas commun de plus dans `tests/socle/c21-cas-communs.json` avec `jourDuGel`, et la même règle côté Python.

**6. À corriger (documents) — trois choses changent une décision sans entrée au journal.**
- L'heure de la règle d'exploitation de D-166 point 3 (17h30, et le compte depuis le gel).
- Les deux lectures de D-198 point 2 : survie au redémarrage par le gel et non par une lecture gardée ; nouvel essai jusqu'à 18h30 au lieu de « rien ne lui part ».
- D-198 point 8 prévoyait de dire au porteur « l'annonce qu'un import tardif peut démentir ». Ce n'est plus vrai. La phrase devient : « un soir vide ne se rattrape que jusqu'à l'avant-veille 17h30 ».
- Mon avis sur les deux lectures : elles sont bonnes.
  - Une lecture gardée en base ne sert pas quand la base ne répond pas : les verrous non plus ne passent pas.
  - Le nouvel essai ne peut pas envoyer deux fois : le verrou n'est pris qu'après la lecture.

**7. Remarque — un message faux reste possible dans un coin étroit.**
- Fichier : `src/serveur/planificateur.ts`, lignes 534-536.
- Scénario : lecture de 17h50 « un texte », retrait urgent mis en ligne à 17h55, l'ancien conteneur tourne encore à 18h00 et sa lecture échoue. Il prend sa lecture de 17h50 et envoie « La question d'aujourd'hui t'attend. ».
- Il faut trois événements rares ensemble. À écrire dans les limites, pas à coder.

**8. Remarque — le journal.**
- Fichier : `src/serveur/planificateur.ts`, lignes 472 et 514.
- « rien a reveler, nombre: n » ne contient que des nombres, conforme. Dans un cercle de cinq dont le porteur fait partie, ce nombre dit combien de proches n'ont pas joué la veille, sans dire qui. « soir fini » le laissait déjà déduire ; à signaler à Juridique, sans urgence.
- Un soir sans texte où la lecture de ce qui attend échoue durablement : une ligne d'erreur par abonnement toutes les 15 secondes pendant 30 minutes (ligne 316), et une par réveil si le calendrier ne se lit pas (ligne 527). Borné, mais bruyant : une ligne par soir suffirait.
- Après un redémarrage à 18h05, « rien a reveler » est réécrit avec le même nombre (la liste est en mémoire). Sans gravité.

**9. Remarque — tailles fixes.**
- Fichier : `src/serveur/serveur.ts`, lignes 118-127.
- `GET /api/aujourdhui` et les cinq gestes de Deviner : 8 059 octets pour 8 192, soit 133 de marge. Le prochain champ ajouté franchira le palier ; le test sans base le dira.
- Je n'ai pas recalculé les maxima : je m'appuie sur `taille-fixe-sans-base.test.ts`, dit réussi.
- Le choix des valeurs les plus longues (`false`, le nom de jour le plus long, annonce non nulle) est le bon.

## 2. Ce que j'ai vérifié à la main et trouvé juste

- **Fuseaux et jours de jeu.** `soirsAutour`, `annonceDuSoirVide`, `soirSansTexte`, `rienARepondre` et `Revelation.sansTexte` (jour révélé + 1) désignent le bon soir, avant comme après 18h. L'annonce tombe bien de mardi 18h à mercredi 18h pour un jeudi vide.
- **Accord gel / écran.** Tout ce que l'écran dit vide est figé au moins aussi tôt par `soirFigeVide`, marge de 30 minutes comprise.
- **Stabilité au redémarrage.** Un lot inchangé relancé donne les mêmes sautés (hors le cas du constat 3).
- **Premier import.** Rien n'est figé sans registre ; avec registre, la tolérance de deux jours est la même que celle du contrôle.
- **Planificateur.** Un soir ordinaire est inchangé. Le soir inconnu ne prend aucun verrou. Le redémarrage à 18h05 relit. Apple et web partagent une lecture par réveil. La lecture de la journée est attendue avant la fin du réveil, donc pas de course avec celle de 18h.
- **Fuites.** Les champs d'écran sont des faits du calendrier. `hierSansTexte` ne dépend que des dates d'arrivée et du nombre de membres, jamais d'une réponse. Le message dépend des seules données du joueur lui-même.
- **« Emporter mes données ».** Aucun verrou sans message, sauf l'envoi retenu par une coupure, comme avant.

## 3. Tests avec base : ce qui échouera probablement

Je n'ai trouvé aucun échec certain. Déroulés à la main :
- `lancement.test.ts` : les trois sautés du 31 décembre, 17 lignes au calendrier, T14 au 2 janvier, les champs du 27 au 30 décembre, les deux imports du dimanche 27 (17h et 17h45), le soir du mercredi 21 octobre, le soir inconnu. Tout tombe juste.
- `repondre.test.ts` lignes 196-211 et 485 : justes.
- `revelation.test.ts` lignes 311-312 et 506 : justes, le calendrier va jusqu'à `JOUR(6)`.
- Les autres tests qui montent un planificateur (`carte-refusee`, `coupure`, `porte-web`, `alerte`, `planificateur`) ne branchent pas la lecture du calendrier : ils ne changent pas.

Risques restants, à regarder en premier au lancement :
- `attente.test.ts` ligne 320 : l'effacement des verrous du mardi fait compter « message envoyé » une seconde fois ce jour-là. Un test plus bas qui lirait ce compteur échouerait ; je n'ai pas lu la suite du fichier.
- `attente.test.ts` ligne 311 : `garde: null` doit être accepté par le type. Le rapport dit 0 erreur de typage, à confirmer que les tests y sont inclus.

## 4. Décisions antérieures touchées

- D-077 point 3 : modifié, comme voulu par D-197 point 4 et D-198.
- D-166 point 3 : l'heure de la règle d'exploitation change (constat 6) ; entrée à écrire.
- D-198 point 2 : deux lectures de la lettre, à inscrire.
- D-198 point 8 : une phrase à changer pour le porteur.
- D-075, D-164 : la règle des sautés s'étend aux soirs figés.
- D-065 point 1, D-029, D-043 : tenus.

## 5. Limites et doutes

- La marge de 30 minutes n'est pas mesurée ; elle couvre la durée d'un import, pas une mise en ligne qui traîne.
- Le constat 3 est un jugement d'exploitation, pas un défaut de code. Il pèse d'autant plus que les soirs vides sont attendus vers la mi-février.
- À tester avec de vraies personnes : les deux questions du rapport, inchangées.
