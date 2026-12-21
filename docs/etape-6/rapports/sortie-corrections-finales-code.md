# Corrections finales du code — sortie publique (21 décembre 2026)

Auteur : Back-end et Front-end (mots d'UX compris). Sources : `sortie-revue-code-2.md` (F1 à F3), `sortie-coherence-finale.md` (écarts 1, 6, 7, 8, 11, 20, 24, 30, et « Suites données par l'orchestrateur »), `sortie-verification-finale.md` (corrections 4, 13, 14), D-075 à D-077 (points 9 et 10 compris), `jeu/CONTRAT.md`. Rien n'est commité.

## En bref

Les neuf tâches sont faites. Toutes les vérifications passent : les deux `tsc`, `npm run controle`, `npm test` (853 sur 853) et la fabrication de Scalingo avec l'environnement de production (138 sur 138). Trois points demandent un regard : les mots neufs d'UX (tâches 4 et 5), la ligne N6 du portrait (Juridique doit la confirmer), et une phrase de la carte de consentement, qui n'a pas été touchée (voir « Points à trancher »).

## Les tâches

| # | Tâche | État | Ce qui a été fait |
|---|---|---|---|
| 1 | F2 : l'accord sans session crée des joueurs sans fin | Fait | Un accord sans session, avec un lien, compte dans trois seaux à la fois : `accordParLien`, `creer` (par client) et `creerEnTout`. Les deux derniers sont ceux de « Créer mon cercle ». Les trois sont jugés ensemble : un refus de l'un n'est compté dans aucun. Si la route refuse l'accord ou plante, les trois seaux sont rendus : seuls comptent les joueurs vraiment créés. Sans lien, rien de plus n'est compté (la route refuse : aucun joueur ne peut naître). |
| 2 | F3 : `/confidentialite` répond 503 sans que le journal le dise | Fait | Au démarrage, avant la base, une seule ligne `{"evenement":"reglages","detail":"reglages incomplets","manquants":[…]}` nomme les blancs qui manquent (RESPONSABLE, RESPONSABLE_PRENOM, RESPONSABLE_CONTACT). Elle donne les noms, jamais les valeurs. La règle est écrite une seule fois (`blancsDeN6Manquants`, `pages.ts`) : la page 503 et la ligne du journal la suivent toutes les deux. L'ancienne ligne, qui ne nommait que RESPONSABLE, est fondue dans la nouvelle. |
| 3 | Écart 6 / correction 4 : « Qui, durée, droits » sur la carte | Fait | La feuille montre N6 entier (`REGLAGES.n6`), avec ses blancs remplis par `GET /api/droits`, sans session. Le dessin est celui des Réglages (`texteDeN6`, exporté). Dans la feuille, les parties sont des titres h3, sous le titre h2 de la feuille. Le texte est lu une fois, puis gardé. Pendant le chargement, une attente ; si le serveur ne répond pas, le message réseau ; sans les blancs chez l'hébergeur, la phrase « Cette page n'est pas encore prête ». `droitsAVenir` est retiré. Vérifié avant toute session (l'invité, et le créateur de « Créer mon cercle »), avec une session (inscrit), et autour du lien de relecture (avant et après l'accord, sur le vrai serveur). |
| 4 | Écart 7 : refuser une nouvelle carte, puis tout effacer | Fait, élargi | Le joueur inscrit a, sur l'écran du refus, « Tout effacer », qui mène à N14 des Réglages. « Annuler » ramène au refus ; « Fermer » mène à l'accueil, et rien du défi ne reste en mémoire. Élargi au joueur provisoire, dont la carte change pendant son défi : il avait le même blocage, alors que N6 lui promet qu'il peut effacer lui-même ses réponses avant 7 jours. Il a « Effacer mes réponses », avec la confirmation de compte.js et une phrase neuve, vraie à tout moment du défi. |
| 5 | D-077 point 9 : l'esquisse du portrait | Fait | Voir « Tâche 5 : ce que dit le code ». La ligne N6 est changée, avec un seul ajustement à la phrase de Cohérence (« à l'écran »). La phrase sous les curseurs est remplacée. Juridique l'a confirmée ensuite (`sortie-juridique-n6.md`, 2.2). |
| 6 | Écart 1 : « moins de dix joueurs » | Fait | Devient « moins de dix gestes », dans `public/textes/reglages.js` seulement. `sortie/juridique.md` n'est pas touché. |
| 7 | Petites corrections | Fait | Inviter : « Elenchos se joue sur iPhone ou iPad : invite des proches qui en ont un. » (`cercles.js`, et la ligne 890 de CONTRAT relue juste avant). `preparer.html` : « Après la sortie sur l'App Store (D-075), jamais entre 15h et 19h, ni le dimanche. » `age.js` : « 15 ans, décidé (D-076, point 1). », et la phrase « tant que le porteur n'a pas répondu » est retirée. N6 : le chemin porte le nom exact « Compter mes gestes dans les totaux », aux deux endroits. |
| 8 | F1 : la garde `miseEnFormeUX` | Fait, en dernier | `'A_ECRIRE'` devient `'Faite le 21 décembre 2026, relue par Cohérence et le Vérificateur.'`. La clé reste, car `pages.ts` exige un texte. Plus aucune marque `A_ECRIRE` dans `public/` : la garde de la fabrication pour Apple passe. |
| 9 | CONTRAT et tests | Fait | Dix lignes de CONTRAT changées, et seulement celles-là : 1.7 (limiteur), 2.2 (cadence de « Créer mon cercle »), 2.3 (la feuille N6, et l'effacement après un refus), 2.12 (`GET /api/droits`, la marque levée), 2.14 (le 503 et la ligne du journal), partie 7 (N6), 9.3 et 9.4 (N6), et la ligne 890. Aucune des lignes de Cohérence 17 n'est touchée. |

## Tâche 5 : ce que dit le code

- **Où se calculent les trois curseurs.** Dans `GET /api/entree/bilan` (`src/serveur/routes/entree.ts`), à chaque lecture. Le serveur déchiffre toutes les réponses du joueur, en tire le portrait (`portrait()`), puis ne garde que les tensions des trois textes d'entrée. Le contrôle C19 du lot garantit que ces tensions sont trois et différentes : « trois curseurs » est exact.
- **Ce qui est gardé.** Rien, ni sur le serveur ni sur l'iPhone. L'application ne garde le bilan qu'en mémoire, le temps de l'écran (P-11). La migration le dit aussi : « Les curseurs, la barre et les phrases se recalculent depuis les réponses ».
- **La 1.0 ne les remontre jamais.** L'onglet Moi n'a que le pseudo et les Réglages. `GET /api/moi` n'est pas servi. Le Cercle a `barres: []`. La phrase du dimanche n'est pas servie. Il n'y a pas d'écran d'un proche.
- **Le portrait entier est pourtant déjà calculé.** Le fichier d'« Emporter mes données » contient les huit curseurs (`src/serveur/emporter.ts`). Dire « le reste arrive avec une mise à jour » n'est donc vrai que pour ce qu'on voit à l'écran. D'où le seul ajustement de la phrase de Cohérence : « le reste arrive **à l'écran** avec une mise à jour ».
- **Pourquoi la seconde phrase de la ligne passe au présent.** « Ton portrait sera calculé » et « il ne servira » étaient au futur, alors que le portrait est calculé dès aujourd'hui. Le sens ne change pas (aucune décision n'est prise à ton sujet à partir de lui).
- **« Chaque réponse les précise. »** Cette phrase promettait de voir les curseurs bouger, ce qu'un joueur de la 1.0 ne verra pas. Elle devient « Le reste de ton portrait arrive avec une mise à jour. » (`ENTREE.bilan.leResteDuPortrait`). C'est la même promesse que N6, pas plus. Ce mot change celui de la maquette 1.7, validée (D-014).

## Le delta de N6 (pour la courte relecture)

Fichier : `jeu/public/textes/reglages.js`. N6 compte toujours 67 lignes, et 6 fois `{contact}`.

1. « Pourquoi », l. 166
   - Avant : « … Tu peux refuser qu'on compte tes gestes : Moi › Réglages › Compter mes gestes. »
   - Après : « … Tu peux refuser qu'on compte tes gestes : Moi › Réglages › Compter mes gestes dans les totaux. »
2. « Pourquoi », l. 172
   - Avant : « Avec la mise à jour qui l'apporte, ton portrait sera calculé par le jeu à partir de tes réponses. Il ne servira qu'au jeu : aucune décision ne sera prise à ton sujet à partir de lui. »
   - Après : « Dès ton entrée, le jeu esquisse trois curseurs de ton portrait ; le reste arrive à l'écran avec une mise à jour. Ton portrait est calculé par le jeu à partir de tes réponses. Il ne sert qu'au jeu : aucune décision n'est prise à ton sujet à partir de lui. »
3. « Ce qu'on compte », l. 216
   - Avant : « … et jamais un total qui porte sur moins de dix joueurs. »
   - Après : « … et jamais un total qui porte sur moins de dix gestes. »
4. « Ce qu'on compte », l. 218
   - Avant : « Si tu refuses qu'on compte tes gestes (Moi › Réglages › Compter mes gestes), ceux que tu feras ensuite… »
   - Après : « Si tu refuses qu'on compte tes gestes (Moi › Réglages › Compter mes gestes dans les totaux), ceux que tu feras ensuite… »
5. `miseEnFormeUX` (ce n'est pas une ligne affichée)
   - Avant : `'A_ECRIRE'`
   - Après : `'Faite le 21 décembre 2026, relue par Cohérence et le Vérificateur.'`

Les mêmes changements sont à reporter dans `docs/etape-6/sortie/juridique.md`. Ce fichier n'a pas été touché, comme demandé.

## Mots neufs d'UX (à relire)

| Clé | Mot | Où |
|---|---|---|
| `ENTREE.carte.effacerInvite` | Tes réponses et tes paris sont effacés tout de suite. Ce lien ne servira plus. | Confirmation d'« Effacer mes réponses », après le refus d'une nouvelle carte, pour un invité provisoire |
| `ENTREE.carte.effacerCreateur` | Tes réponses sont effacées tout de suite. | La même confirmation, pour un créateur provisoire |
| `ENTREE.bilan.leResteDuPortrait` | Le reste de ton portrait arrive avec une mise à jour. | Sous les trois curseurs du bilan (remplace `chaqueReponse`) |

Tous les autres mots réutilisent ceux qui existent déjà. Sur l'écran du refus, le lien d'un inscrit porte le nom des Réglages (« Tout effacer »), et celui d'un joueur provisoire le nom de compte.js (« Effacer mes réponses »). Le titre et les boutons des confirmations sont repris tels quels. « Aux trois textes » est retiré des phrases neuves : au milieu du défi, ce serait faux.

## Points à trancher ou à signaler

1. **La carte de consentement** (`src/serveur/accord.ts`) dit : « Elles dessineront aussi ton portrait, que ton cercle verra. » C'est au futur, donc ce n'est pas faux. Mais dans la 1.0, le cercle ne voit aucun portrait. Je n'ai pas touché cette phrase : la changer change la version de la carte, et chaque joueur devrait redonner son accord. À voir avec Juridique et Cohérence.
2. **Le guide `pas-a-pas-etape1.md`, l. 264,** dit qu'une ligne « reglages incomplets » qui ne nomme que LIEN_APP_STORE ou GOOGLE_* est normale. Une ligne qui nomme RESPONSABLE_PRENOM ou RESPONSABLE_CONTACT veut dire : retourner à la partie 6. Une phrase peut être ajoutée au guide ; je ne l'ai pas modifié.
3. **La feuille N6 est longue.** Elle couvre 85 % de l'écran et se ferme, comme toutes les feuilles, en touchant la bande voilée du haut. VoiceOver la ferme par le bouton « Fermer » de cette bande. UX peut vouloir un bouton « Fermer » à la fin du texte. Je ne l'ai pas ajouté, pour ne pas changer le modèle des feuilles.
4. **Une petite différence, déjà là avant ce soir.** `GET /api/droits` répond « indisponible » selon `protege`, et `/confidentialite` répond 503 selon `enLigne`. En production, chez Scalingo, les deux valent vrai : aucun effet.

## Fichiers changés

- Serveur : `jeu/src/serveur/serveur.ts` (F2), `jeu/src/serveur/pages.ts` et `jeu/src/serveur/principal.ts` (F3).
- Application : `jeu/public/ecrans/entree.js`, `jeu/public/ecrans/reglages.js`, `jeu/public/textes/entree.js`, `jeu/public/textes/reglages.js`, `jeu/public/textes/cercles.js`, `jeu/public/textes/age.js`.
- Page de préparation : `jeu/pages/preparer.html`.
- Contrat : `jeu/CONTRAT.md` (dix lignes).
- Tests :
  - `jeu/tests/socle/limite-et-entree.test.ts` : F2, un test neuf et deux tests revus ;
  - `jeu/tests/socle/demarrage-blancs.test.ts` : neuf, F3, sur le vrai processus ;
  - `jeu/tests/socle/pages-sans-base.test.ts` : F3, la même règle que le 503 ;
  - `jeu/tests/socle/demonstration.test.ts` : `GET /api/droits` avant et après l'accord du relecteur ;
  - `jeu/tests/navigateur/entree.test.ts` : N6 dans la feuille, l'effacement après un refus, le nouveau mot du bilan ;
  - `jeu/tests/navigateur/cercles.test.ts` : la ligne d'Inviter.

## Résultats des tests

- **Les tests neufs échouent sans les corrections.** Avec l'ancien `serveur.ts`, 3 tests du limiteur échouent, dont l'accord refusé à un client qui a déjà tiré ses dix liens. Avec l'ancien `principal.ts`, 2 des 3 tests du démarrage échouent. Avec les corrections, tous passent.
- `npx tsc -p tsconfig.json` et `npx tsc -p tsconfig.interface.json` : aucune erreur.
- `npm run -s controle` : « Contrôle : OK ».
- `npm test`, avec la base d'essai sur le port 54329 et `IGNORER_HORAIRES=oui` : 853 tests, 853 réussis, 0 échec.
- `npm run -s build`, avec `SOURCE_VERSION`, `STACK`, `APP` et `NODE_ENV=production`, sans `IGNORER_HORAIRES` : « Horaires : règle suspendue jusqu'à la sortie (D-075). », puis 138 tests sur 138. Code de sortie 0.
