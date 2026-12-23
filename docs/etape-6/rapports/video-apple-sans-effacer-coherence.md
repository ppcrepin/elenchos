<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : la vidéo pour Apple sans effacer, guides réalignés

*23 décembre 2026. Relu contre D-075, D-077, D-078, D-094, D-098, D-100 à D-103, l'entrée proposée D-105 point 5, les deux rapports sources, `projet.md` §9 et le code.*

**Deux limites de méthode, à connaître avant de lire.**
- Je n'ai pas d'outil de commande : `git show b086873` n'a pas été lancé. J'ai lu les cinq fichiers tels qu'ils sont dans le dossier de travail. Je n'ai donc pas vu les bornes exactes du commit, ni vérifié que le dossier est bien à ce commit.
- Je n'ai relu en entier ni `decisions.md` ni `projet.md` : seulement les entrées citées par le brief et le §9.

## VERDICT

**Compatible avec réserves.** Les gestes existent dans le code. Le contrôle avant « Tout effacer » est juste et se lit à l'écran. Les statuts sont exacts (« retenue par délégation, à relire, à inscrire au journal »). Il reste 2 contradictions, 1 affirmation hors sources répétée 5 fois, et des retouches. Rien n'est bloquant pour le fond de la variante.

## 1. Les gestes et les mots d'écran, contre le code

**Vérifié, fidèle :**

| Mot ou geste du guide | Où dans le code |
|---|---|
| « Me déconnecter », « Te déconnecter ? », « Rien n'est effacé » | `jeu/public/textes/reglages.js` l. 46-52 ; `ecrans/reglages.js`, `seDeconnecter` ; `POST /api/deconnexion` dans `routes/reglages.ts` l. 206 |
| « Créer mon cercle », « J'ai déjà un compte », « Se connecter avec Apple » | `textes/accueil.js` l. 19, 25, 27 ; `ecrans/compte.js`, `dessinerConnexion` |
| Le lien refusé à un compte connecté, « Ce lien ne marche pas » | `routes/entree.ts` l. 390 ; `demonstration.ts` l. 54 ; `textes/entree.js` l. 115 |
| Le pseudo sur l'écran du compte, avec les deux boutons (écart 1 de l'auteur : juste) | `ecrans/compte.js`, `dessinerCreation` ; `textes/compte.js` l. 26-27 |
| Camille, Sacha, Alex, Morgan ; « Cercle de démonstration » | `demonstration.ts` l. 77, 91-94 |
| « Tu as rejoint Cercle de démonstration. », sur Deviner et Répondre | `textes/cercles.js` l. 61 ; `ecrans/deviner.js` et `repondre.js` (`bandeauArrivee`), aussi dans le worktree |
| Apple touché par erreur : retour au vrai compte, le lien de démonstration ne passe pas | `connexion.ts`, `terminer` → `retrouver` ; migration 0009 l. 363-381 (j'ai lu le corps de la fonction) |
| « Tout effacer », « Tout effacer ? », aucune fenêtre d'Apple pour Google | `ecrans/reglages.js`, `toutEffacer` (`r.voie === 'apple'`) |
| « C'est effacé. », la phrase sur Google, « Fermer » | `textes/reglages.js` l. 118, 121, 123 |
| « Recevoir le message de 18h » | `textes/reglages.js` l. 58 |
| « Réglages » visible en haut à droite du nouveau Moi | worktree `agent-adefecc82404ae7d7`, `ecrans/moi.js`, `enTete` : « ⚙ » puis le mot `R.titre` = « Réglages ». Sur `main`, Moi a une ligne « Réglages › ». « Moi › Réglages » est juste dans les deux versions. |
| L'iPad après 3.5 | Juste : tant que le compte de la vidéo existe, Google le retrouverait au lieu d'en créer un (`terminer` → `compteDe`). |

**Non vérifié par moi :**
- que le trio d'entrée soit le même (affirmé par la source) ;
- le réabonnement au message dans `app.js` ;
- l'ordre exact des écrans entre la création du compte et Deviner.

## 2. Le contrôle « Connexion : Google » et « Cercles : Cercle de démonstration »

**Juste.**
- `GET /api/reglages` rend la voie du compte de la session et les cercles dont il est membre (`routes/reglages.ts` l. 94-123).
- Le vrai compte n'a qu'une identité Apple : il affiche « Apple » et le nom de son cercle.
- Le compte de passage affiche « Google » et « Cercle de démonstration » seul.
- La fusion ne fait jamais entrer le vrai compte dans un cercle de démonstration.

**Vérifiable à l'écran.**
- La ligne « Connexion » et la rubrique « Cercles » sont sur l'écran Réglages, au-dessus de « Tout effacer ».
- Les réglages en mémoire sont oubliés à chaque déconnexion et à chaque effacement (`oublier`) : pas de valeur d'un autre compte restée à l'écran.

**Réserve de mots (correction 6).** L'écran n'affiche pas « Connexion : Google » avec deux-points. Il affiche une ligne « Connexion » avec « Google » à droite, puis une rubrique « Cercles » avec le nom dessous. Les gestes 3.5 et 3.6 le disent bien ; l'en-tête de la partie 3 et deux textes pour le porteur le citent comme des mots d'écran.

## DÉCISIONS MODIFIÉES

- **Signalées** : D-098 point 1 et la précaution qui tombe sont dits dans `chemin-app-store.md` (4.2, « Décisions touchées »). La précaution est dite dans la fiche technique (5.4) et dans `juridique.md` (risque 2).
- **Non signalées** : le pas-à-pas, la fiche technique, `juridique.md` et `prochaines-etapes-famille-2.md` citent D-102 point 1 en en-tête, sans dire que D-098 point 1 est modifié. Le pas-à-pas ne dit nulle part que la vérification de « Tout effacer » face à Apple tombe (correction 5).
- **Lecture de la délégation** : raisonnable. D-102 point 3 réserve au porteur ses invitations et ses gestes sur ses comptes ; il les garde. Seule la condition d'ordre est levée.

## CORRECTIONS NUMÉROTÉES

**1. Fiche technique, l. 103 : contradiction avec son propre point 5.4 (« Les trois vidéos »).**
Remplacer « **les deux vidéos** (le parcours, puis la révélation) » par « **les trois vidéos** (le parcours en deux parties, puis la révélation) ».

**2. `chemin-app-store.md`, l. 338 : contradiction avec la puce du dessus (l. 336).**
La puce dit encore « la page « Si les données fuient », l'essai de la coupure et la vidéo dus avant l'envoi à l'App Store et avant la première invitation du père dans Chrome. »
Ajouter à la fin : « Pour la vidéo, modifié le 23 décembre au soir : elle n'est plus due avant le père (premier point ci-dessus) (vidéo sans effacer). »
L'essai de coupure de la même phrase relève de la liste du point 6.

**3. « Le père n'entre pas samedi 26 » : hors sources, cinq fois.**
- Les sources disent seulement : sans allumage vendredi soir, on attend la réponse d'Apple (D-105 point 4 ; rapport source, partie 6).
- Aucune n'interdit une invitation le samedi si la version est allumée depuis jeudi ou vendredi.
- Le « donc » du message au porteur ne suit pas.

Corrections :
- `chemin-app-store.md` l. 23 : supprimer « Il n'entre pas le samedi 26 : » et garder « Si la version pour Chrome n'est pas allumée le vendredi 25 au soir, on attend la réponse d'Apple. »
- l. 80 : remplacer « Pas d'invitation du père ce jour-là : » par « L'invitation du père ne dépend plus de ce jour : ».
- l. 293 (geste 14) : supprimer « Il n'entre pas le samedi 26 : » et garder « Si la version pour Chrome n'est pas allumée vendredi soir, il attend la réponse d'Apple. »
- l. 310 (7.3) : supprimer « ; il n'entre pas le samedi 26 ».
- `prochaines-etapes-famille-2.md` l. 60 : remplacer « Votre père n'entre donc pas samedi 26. » par « Si elle n'est pas allumée vendredi soir, votre père attend donc la réponse d'Apple. »

Si l'équipe veut vraiment « pas d'invitation le samedi », c'est un choix neuf, à dire comme tel.

**4. `chemin-app-store.md`, geste 13 (l. 292) et ligne du vendredi (l. 67) : heures et durées de l'allumage.**
- Le geste 13 est l'allumage, et il ne porte pas la règle des heures. Remplacer « Le 24 ou le 25, si la version pour Chrome est prête ; sinon, après la réponse d'Apple » par « Jeudi 24 après 18h30, ou vendredi 25 en commençant avant 16h45 ou après 18h30, si la version pour Chrome est en ligne ; sinon, après la réponse d'Apple ».
- Trois durées pour le même geste : « environ 30 min » (l. 58, message B, prochaines étapes l. 59), « 10 + 15 min » (l. 67), « 25 min » (l. 292). Mettre « 10 min, puis environ 30 min » aux lignes 67 et 292.
- l. 67, colonne Risque : après « jamais entre 17h30 et 18h30 », ajouter « (commencer avant 16h45 ou après 18h30) ».

**5. Dire D-098 point 1 et la précaution dans les quatre en-têtes.**
- Pas-à-pas l. 5 et `prochaines-etapes-famille-2.md` l. 7, après le renvoi à D-102 point 1, ajouter : « Cela modifie D-098 point 1 pour la vidéo : elle n'est plus due avant la première invitation du père ; elle reste due avant l'envoi à Apple. Une précaution de l'équipe tombe : « Tout effacer » n'est plus essayé face au vrai service d'Apple avant l'envoi. »
- Fiche technique l. 3 et `juridique.md` l. 3, ajouter : « Modifie D-098 point 1 pour la vidéo. »

**6. Les deux lignes citées comme des mots d'écran.**
- Pas-à-pas l. 149 : remplacer « lisez dans Réglages « Connexion : Google » et « Cercles : Cercle de démonstration ». » par « lisez dans Réglages la ligne « Connexion », qui doit dire Google, et la rubrique « Cercles », qui doit dire Cercle de démonstration, rien d'autre. »
- Même tournure dans `prochaines-etapes-famille-2.md` l. 51 et dans `chemin-app-store.md`, geste 17 (l. 296).
- Les documents d'équipe (fiche, `juridique.md`, chemin 4.2 et l. 78) peuvent garder le raccourci.

**7. `juridique.md`, risque 8 (l. 562) : il reste « faible » sans dire que l'essai tombe, alors que le risque 2 y renvoie.**
Ajouter à la fin : « Depuis le 23 décembre au soir, ce retrait n'est plus essayé face au vrai Apple avant l'envoi (risque 2) : estimation non vérifiée. »

**8. Vocabulaire : deux noms pour le même compte.**
« Compte de passage » (l. 141, 147) et « compte de la vidéo » (l. 20, 176, titre de 3.5). Pas-à-pas l. 141 : écrire « un compte de passage, créé avec Google (plus bas : « le compte de la vidéo ») ». Le vocabulaire du projet ne glisse pas ailleurs.

**9. Pas-à-pas 3.5, geste 3 : à trancher par UX.**
L'écran affiche aussi « Tu peux aussi supprimer l'application de ton iPhone. », que le guide ne cite pas. Proposition : ajouter « Ne supprimez pas l'application : vous en avez besoin en 3.7. »

**10. Trois restes hors des cinq documents.**
- `docs/etape-6/sortie/allumer-le-serveur-23-decembre.md` l. 123 dit encore la vidéo due « avant la toute première invitation ». S'il est déjà parti au porteur, ne pas le réécrire ; le message B le corrige.
- `docs/etape-6/sortie/etape3-relecture-apple.md` l. 331 : « La variante… lui sera proposée par une question à part ». C'est faux depuis la délégation.
- `docs/etape-6/proches-avant-ou-a-la-sortie.md` l. 53 cite « gestes 5, 18 et 19 » du chemin. L'auteur écrit qu'aucun autre document ne cite ces numéros : c'est inexact. Le geste 18 est désormais l'envoi. C'est une note historique ; à signaler, pas à réécrire.

**11. Le guide de Chrome (worktree `agent-af0b18a1040e285f5`, `docs/etape-6/sortie/porte-web-allumer.md`).**
Les quatre retouches de l'auteur sont justes : les textes cités sont bien aux lignes 151, 153 et 263. Elles ne sont pas faites. Tant qu'elles ne le sont pas, ce guide contredit les cinq documents. À faire avant de le remettre au porteur.

## CONTRADICTIONS INTERNES

- Corrections 1, 2 et 4.
- Aucun « effacer votre compte », « refaire votre cercle » ni « réinviter votre père » oublié dans les cinq documents. Les seules occurrences décrivent l'état d'avant (chemin 4.2, l. 220 et 223) ou la note d'en-tête.
- Les durées du pas-à-pas tiennent : 30 min avant 17h, 40 min après 18h.
- La renumérotation de la partie 6 du chemin est cohérente, renvois compris.

## CALENDRIER

- **« Au plus tôt jeudi 24 vers 19h30 »** : identique dans le chemin (0.7, ligne du jeudi, 4.2, geste 14, 7.3), les prochaines étapes, le message B et la phrase prévue pour le guide de Chrome.
- **Le premier soir du père** (message vendredi, révélation samedi 18h) : cohérent avec « chaque révélation porte sur le texte de la veille ».
- **« Jamais entre 17h30 et 18h30 »** : présent partout, sauf au geste 13 (correction 4).
- **Doute, pas une contradiction.** La ligne 57 du chemin met la mise en ligne du code Chrome « après 18h30, ou le 25 au matin ». Le message B la met « avec la mise à jour du jour ». Si elle ne part qu'à 18h30, il reste l'allumage (30 min) et deux vérifications : 19h30 se tient sans aucune marge.

## LIGNES ROUGES (§9)

Aucune n'est touchée. Le vrai cercle n'apparaît dans aucune vidéo, mieux qu'avant : l'enregistrement est arrêté avant le choix de la connexion, et le retour au vrai compte n'est pas filmé.

## STATUTS INEXACTS

Aucun dans les passages du commit. Les « à ratifier » de D-078 sont faux depuis D-101 point 1 : ils sont dans la liste ci-dessous.

## HORS SOURCES

- **Hypothèses raisonnables, à laisser** : les quatre écarts de l'auteur (le pseudo sur l'écran du compte, vérifié dans le code ; la lecture de « Cercles » sur l'iPad ; « s'il arrive » ; « celles du dernier essai »).
- **Invention** : « il n'entre pas samedi 26 » (correction 3).

## 6. L'ESSAI DE COUPURE : TOUT CE QUI N'EST PAS À JOUR (D-101)

Rappel pour l'agent qui reprend :
- D-078 est ratifié en entier (D-101 point 1).
- La page est remise et la question a sa réponse.
- L'essai à la main est **suspendu, pas levé**, et remplacé par la coupure en un geste, en construction (D-101 point 2).

**`docs/etape-6/pas-a-pas-app-store.md`**
- l. 45 : « Neuf conditions. S'il manque une des huit premières » (1.7 en fait partie).
- l. 74 (1.7) : « la coupure du jeu a été essayée une fois, sur votre « allez-y » (D-078, point 3, à ratifier) […] Sinon, l'envoi attend. »
- l. 450 (5.3) : « qui vous sera remise avant l'envoi à Apple ; D-078, point 1, à ratifier ».
- l. 520 (liste « jamais ») : la même phrase.

**`docs/etape-6/chemin-app-store.md`**
- l. 11 : la note d'en-tête, à mettre à jour après reprise.
- l. 41 : « la page n'est pas encore remise, et D-078 n'est pas ratifié ».
- l. 55 : la ligne du jeudi, « L'essai de la coupure du jeu ».
- l. 86 : « D-078, point 1, s'il est ratifié ».
- l. 124 : « Les trois « à ratifier » de D-078 (1.7, 5.3, liste « jamais ») restent justes ».
- l. 126 : la condition 1.7, « D-078 n'est pas ratifié, et la coupure n'a pas été essayée […] essayer la coupure ».
- l. 203 : « Ceux de D-078 restent. »
- l. 251 : partie 5, ligne 3, « le message guidé de l'essai de coupure ».
- l. 285 : geste 6, lire la page et répondre à sa question (fait).
- l. 288 : geste 9, « Essayer une fois d'arrêter puis de rallumer le jeu, guidé ».
- l. 302 : renvois « 6 = D-078 » et « 9 = D-078 point 3 ».
- l. 338 : « l'essai de la coupure […] dus avant l'envoi […] et avant la première invitation du père ».
- l. 342 : « Toujours à ratifier, et sur le chemin : D-078 ».

**`docs/etape-6/prochaines-etapes-famille-2.md`**
- l. 7 : la note d'en-tête.
- l. 17 : « l'essai d'arrêt » dans les 50 minutes du jeudi.
- l. 33-35 : les deux messages à lire, dont celui sur les fuites, et « Sans réponse sur les fuites, l'envoi à Apple attend » (fait).
- l. 40 : « essayer une fois d'arrêter puis de rallumer le jeu ».
- l. 76 : renvoi « D-078 (à ratifier) ».

**`docs/etape-6/sortie/fiche-app-store-technique.md` et `docs/etape-6/sortie/juridique.md`** : aucune occurrence.

**Guide de Chrome, `.claude/worktrees/agent-af0b18a1040e285f5/docs/etape-6/sortie/porte-web-allumer.md`**
- l. 151 : le compte « quatre choses » (trois après la vidéo, à recompter après l'essai).
- l. 155 : « l'essai, guidé, d'arrêter puis de rallumer le jeu ».
- l. 263 : « l'essai de la coupure et la vidéo restent dus […] ; D-078, encore à ratifier ».

**Hors des cinq documents, guides encore en service**
- `docs/etape-6/pas-a-pas-etape1.md` l. 209 (« D-078, point 3, à ratifier ») et l. 465 (« D-078, point 1, à ratifier »).
- `docs/etape-6/sortie/si-les-donnees-fuient.md` l. 25 (« D-078, point 3, à ratifier »).
- `docs/etape-6/sortie/allumer-le-serveur-23-decembre.md` l. 123 (« l'essai d'arrêt du jeu » avant la première invitation).
- `docs/etape-6/sortie/etape3-relecture-apple.md` l. 295, 309, 324.
- `docs/etape-6/sortie/testflight-proches-gestes.md` l. 19 (brouillon sans objet depuis D-098).

**Documents historiques ou remplacés, à ne pas réécrire**
- `docs/etape-6/proches-avant-ou-a-la-sortie.md` l. 5, 35, 53.
- `docs/etape-6/prochaines-etapes-famille.md` l. 30, 52.
- `docs/etape-6/sortie/point-du-matin-22-decembre.md` l. 128.
- `docs/etape-6/sortie/questions-en-clair-22-decembre.md` l. 205.

Je n'ai pas cherché dans `docs/etape-6/rapports/`.

## Décisions antérieures touchées

- D-098 point 1, pour la vidéo, par délégation (D-102 point 1) ; à inscrire sous D-105 point 5.
- Une précaution de l'équipe tombe (fiche technique 5.4).
- Aucune autre.

## Limites et doutes

- La suite de gestes n'a jamais été jouée ; aucun test ne crée un compte de démonstration avec Google (dit par l'auteur, confirmé à la lecture).
- **À observer avec le porteur, samedi** : lit-il les deux lignes avant « Tout effacer » ? Le bandeau « Tu as rejoint… » est-il encore à l'écran quand il relance l'enregistrement ?
- La première vraie révélation du père tombe samedi à 18h, pendant que le porteur est dans le compte de passage. Il ne la voit qu'après 3.7, au moins 30 minutes plus tard s'il fait l'iPad. Les guides ne le disent pas.
- Je ne peux pas vérifier que cette relecture tourne sur le modèle fixé par D-071.

**Fichiers relus**
- `/home/user/elenchos/docs/etape-6/pas-a-pas-app-store.md`
- `/home/user/elenchos/docs/etape-6/chemin-app-store.md`
- `/home/user/elenchos/docs/etape-6/prochaines-etapes-famille-2.md`
- `/home/user/elenchos/docs/etape-6/sortie/fiche-app-store-technique.md`
- `/home/user/elenchos/docs/etape-6/sortie/juridique.md`
- `/home/user/elenchos/.claude/worktrees/agent-af0b18a1040e285f5/docs/etape-6/sortie/porte-web-allumer.md`
- `/home/user/elenchos/jeu/public/ecrans/reglages.js`
- `/home/user/elenchos/jeu/public/ecrans/compte.js`
- `/home/user/elenchos/jeu/public/textes/reglages.js`
- `/home/user/elenchos/jeu/public/textes/compte.js`
- `/home/user/elenchos/jeu/src/serveur/routes/reglages.ts`
- `/home/user/elenchos/jeu/src/serveur/routes/entree.ts`
- `/home/user/elenchos/jeu/src/serveur/routes/compte.ts`
- `/home/user/elenchos/jeu/src/serveur/connexion.ts`
- `/home/user/elenchos/jeu/src/base/migrations/0009-demonstration.sql`
- `/home/user/elenchos/.claude/worktrees/agent-adefecc82404ae7d7/jeu/public/ecrans/moi.js`
