<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La voie e-mail dans le texte de confidentialité : le rapport de l'auteur

**C'est fait, avec trois écarts au brief.** Ils sont dits plus bas : les mots de Scaleway, la ligne de l'empreinte, et une troisième ligne passée à condition. Une ligne n'est pas posée : celle des 24 heures, parce qu'elle est fausse.

**Où est le travail.** Worktree `(copie de travail de l auteur)`, branche `worktree-agent-a98437dd3fd02a25d`. Deux commits, rien n'est poussé :
- `02d2581d` : le texte qui suit la voie, le serveur, le manifeste et les tests ;
- `4603d696` : la mise à jour d'un harnais de tests du navigateur.

## Comment ça marche

L'écran de N6 ne lit pas les voies de `GET /api/etat`. Il attend déjà `GET /api/droits` avant d'afficher le texte. C'est donc `GET /api/droits` qui porte l'état de la voie, dans un nouveau champ `email` :
- `null` : la voie est éteinte ;
- `{ dureeTrace }` : la voie est offerte, avec la durée chez Scaleway.

Une seule fonction, `voieEmailOfferte` (`config.ts`), décide pour trois endroits : le bouton (`Voies.email`), `GET /api/droits` et `/confidentialite`. Le texte dit donc la voie exactement quand le bouton apparaît.

Les mots sont dans `REGLAGES.n6Email`, construit comme `WEB.n6`, comme le prévoit la partie 10.2 de `mots-jeu-entier.md`. L'application les embarque, donc la voie s'allume sans nouvelle fabrication.

**Le blanc de la durée.** Il s'écrit `{dureeTraceScaleway}`. Sa valeur vient d'un nouveau réglage chez l'hébergeur, `SCALEWAY_DUREE_TRACE`, écrit en mots : par exemple « 30 jours » ou « un mois ». La règle de lecture est `DUREE_TRACE`, dans `config.ts`.
- Sans ce réglage, ou s'il est illisible, la voie reste éteinte et le démarrage nomme le réglage, comme les autres réglages de Scaleway.
- La durée ne pouvait pas être écrite dans l'application : la fabrication pour TestFlight refuse toute marque `A_ECRIRE`, ce qui aurait bloqué la fabrication 25. Et une durée connue plus tard aurait demandé une nouvelle fabrication.
- **Conséquence pour le guide de l'e-mail :** il doit ajouter ce réglage aux gestes du porteur.

## Les mots, dans les deux états

**Voie éteinte : rien ne change.** Le texte est celui d'aujourd'hui, mot pour mot : même objet en mémoire, vérifié par les tests.

**Voie allumée, ligne de l'empreinte (« Ce qui est gardé »).**
- Avant : « Une empreinte de l'identifiant que donne Apple ou Google, ou, quand le code par e-mail arrivera, de ton adresse e-mail. Une empreinte est un code calculé à partir de cet identifiant : elle sert à te reconnaître, mais on ne peut pas en retrouver l'identifiant. L'adresse e-mail elle-même ne sera jamais gardée. »
- Après : « Une empreinte de l'identifiant que donne Apple ou Google, ou de ton adresse e-mail si tu choisis le code par e-mail. Une empreinte est un code calculé à partir de cet identifiant : elle sert à te reconnaître. Sans la clé, gardée à part, on ne peut pas en retrouver l'identifiant. Le jeu ne garde jamais ton adresse elle-même. »

**Voie allumée, ligne de la fenêtre (« Où, et chez qui »).**
- Avant : « Pour te connecter, une fenêtre d'Apple ou de Google s'ouvre : c'est elle qui te demande ton mot de passe, jamais Elenchos. Elle ne nous donne qu'un identifiant, jamais ton adresse e-mail ni ton nom. Apple ou Google savent alors que tu as un compte Elenchos et quand tu t'y connectes, jamais ce que tu réponds. »
- Après : « Si tu te connectes avec Apple ou Google, une fenêtre de leur part s'ouvre : c'est elle qui te demande ton mot de passe, jamais Elenchos. » (le reste ne change pas)

**Voie allumée, ligne ajoutée** après « Ces deux sociétés sont américaines… » :
« Si tu choisis le code par e-mail, ton adresse passe par Scaleway, un service français d'envoi d'e-mails, pour t'envoyer le code. Il ne la traite que pour cet envoi, selon un contrat qui l'y oblige (RGPD, article 28). Le code vaut 15 minutes. Scaleway garde une trace de l'envoi, avec ton adresse, pendant {dureeTraceScaleway}. »

## Les écarts au brief, à faire relire par Juridique

1. **Les mots de Scaleway ne sont pas ceux de `sortie/juridique.md`.** Juridique a lui-même jugé ces mots faux : « le temps d'envoyer le code » ne tient pas, puisque Scaleway garde une trace après l'envoi (`rapports/qui-duree-droits-forme-juridique.md`, partie 1.2). J'ai pris ses mots corrigés, ceux de la partie 10.2. Il faudra aussi mettre à jour `sortie/juridique.md`, qui garde l'ancienne forme ; je n'y ai pas touché.
2. **La ligne de l'empreinte change plus que le brief ne le permettait.** Garder le reste mot pour mot aurait laissé deux erreurs relevées dans la partie 10.2 :
   - « on ne peut pas en retrouver l'identifiant » n'est vrai que sans la clé, car une adresse e-mail se devine ;
   - « L'adresse e-mail elle-même ne sera jamais gardée » est contredit par la boîte de contact et par la trace chez Scaleway.

   Cette ligne passe donc au présent, sous la forme « Le jeu ne garde jamais ton adresse elle-même ». La première phrase prend la forme que vous suggériez, « si tu choisis le code par e-mail », plutôt que « si tu te connectes par un code » de la partie 10.2 : elle reprend les mots de la ligne de Scaleway.
3. **La ligne de la fenêtre passe aussi à condition.** La partie 10.2 la remplace : elle ne vaut plus que pour deux voies sur trois.

**La ligne des 24 heures n'est pas posée, parce qu'elle n'est pas vraie.** Le ménage efface une demande de code quand elle a plus de 24 heures (`menage.ts`, ligne 68), mais il ne passe qu'une fois par jour, à 4h. Une demande peut donc rester près de 48 heures, et plus si le serveur est arrêté. La vérification du code ne lit que les demandes de moins de 24 heures (`connexion.ts`), et un code juste efface toutes celles de l'adresse.

Une proposition pour Juridique : « Une demande de code par e-mail est gardée deux jours au plus, pour limiter les essais. »

## Les fichiers touchés

- `jeu/public/textes/reglages.js` : le bloc `n6Email` ; les commentaires de `n6` renvoient vers lui.
- `jeu/public/ecrans/reglages.js` et `jeu/public/ecrans/droits-pages.js` : le texte affiché suit la voie, dans l'application et dans le navigateur, et le blanc de la durée est rempli.
- `jeu/src/contrat.ts` : le champ `email` de `Droits`.
- `jeu/src/serveur/config.ts` : le réglage `SCALEWAY_DUREE_TRACE` et la fonction `voieEmailOfferte`.
- `jeu/src/serveur/connexion.ts` : le bouton e-mail passe par `voieEmailOfferte`.
- `jeu/src/serveur/routes/reglages.ts` : `GET /api/droits` sert `email`.
- `jeu/src/serveur/pages.ts` : `/confidentialite` applique les mêmes lignes. Une ligne de N6 changée sans elles arrête le démarrage.
- `jeu/CONTRAT.md` : les parties 2.12 et « L'e-mail ».
- `jeu/ios/App/App/PrivacyInfo.xcprivacy` : le type `NSPrivacyCollectedDataTypeEmailAddress`, lié à l'identité, sans pistage, pour le fonctionnement de l'app. Il est déclaré même voie éteinte, puisque le manifeste est embarqué.
- `jeu/ios/App/Reception/PrivacyInfo.xcprivacy` : rien à changer. L'extension qui reçoit le message de 18h ne touche jamais l'adresse.
- Les tests :
  - `tests/interface/textes.test.ts` : les deux états mot pour mot, le navigateur, et le même texte qu'à `/confidentialite` ;
  - `tests/socle/pages-sans-base.test.ts` : `/confidentialite` dans les deux états, et la voie sans sa durée ;
  - `tests/socle/reglages.test.ts` et `tests/socle/compte.test.ts` : le nouveau champ et le nouveau réglage ;
  - `tests/navigateur/entree.test.ts`, `harnais.ts` et `droits-pages.test.ts` : des ajustements.

`jeu/src/serveur/email.ts` n'est pas touché.

## Les contrôles

- `npx tsc -p tsconfig.json` : OK.
- `npx tsc -p tsconfig.interface.json` : OK.
- `npm run -s controle` : code 0, « Contrôle : OK ». Ce contrôle ne lance pas les tests.
- Les tests sans base (interface, règles, socle sans base) : 387 passés, 0 échoué, 0 sauté.
- Les tests du navigateur qui montrent N6 (droits-pages, reglages, entree, droits-sans-cercle, rien-efface, session-suivante) : 310 passés, 0 échoué, 0 sauté.
  - Au premier passage, 4 tests de droits-pages ont échoué par ma faute : le harnais réécrit deux lignes de `droits-pages.js` que j'avais changées. C'est corrigé dans le second commit.
- **Les tests avec la base n'ont pas tourné.** PostgreSQL 16 est installé, mais son serveur est arrêté (`BASE_DE_TEST_URL` absent). Le démarrer aurait lancé un processus détaché, ce que le brief interdit. Les tests `socle/reglages` et `socle/compte`, que j'ai modifiés, n'ont donc tourné qu'au contrôle des types.

Migration : non.

## Limites

- **La voie dépend d'un réglage de plus.** Sans `SCALEWAY_DUREE_TRACE`, elle reste éteinte même avec `VOIE_EMAIL=allumee`. Le guide de l'e-mail doit le dire, et Juridique doit fixer la durée, lue à la source chez Scaleway, avant l'allumage.
- **Ce qui manque pour allumer la voie.**
  - La ligne de la demande de code manque, et ses mots doivent entrer dans l'application avant la fabrication 25. Sinon il faudra une nouvelle fabrication, ou allumer la voie sans cette durée dite.
  - La phrase sur le contrat de Scaleway suppose que le porteur accepte leur accord de sous-traitance.
- **Une application plus ancienne que la 25 ignore le champ `email`.** Elle garderait le texte au futur, voie allumée. Le passage de la version minimale à 25, lundi, couvre ce cas.
- **Ce qui n'est pas testé.**
  - Aucun test du navigateur ne montre les lignes de la voie à l'écran avec un faux serveur qui l'offre. Les tests vérifient la fonction des écrans et la page du serveur.
  - La durée s'insère telle quelle : « 30 jours » peut se couper en fin de ligne.
- `sortie/juridique.md` (partie 2.1) et le texte de la partie 10.2 de `mots-jeu-entier.md` sont à aligner sur ces mots après la relecture de Juridique.
