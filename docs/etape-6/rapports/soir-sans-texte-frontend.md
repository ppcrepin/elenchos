<!-- Front-end, 1er janvier 2027 : le soir sans texte, faisabilité (D-197 point 4), recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**1. Sans nouvelle version ?**

**Sur l'iPhone, non.** Les écrans et leurs mots sont embarqués dans l'application. Le serveur n'envoie que des données.
- `jeu/capacitor.config.json` l.4 : `"webDir": "public"`, sans `server.url`. L'application emporte `jeu/public/` à la fabrication.
- `jeu/public/index.html` l.15 : `script-src 'self'`. Aucun script ne vient du serveur, qui ne sert qu'aux échanges (`connect-src`). `public/client.js` l.4-6 : l'adresse du serveur est fixée à la fabrication (`ios/App/fixer-adresse.sh`).
- Les mots sont dans `public/textes/*.js`, embarqués eux aussi. La forme des réponses du serveur est fixée par `src/contrat.ts`.
- Aucun texte fait par le serveur ne peut porter l'annonce honnêtement. J'ai vérifié `jour` (l'en-tête), `phraseDuJour` et `AnnonceArrivee.texte` : chacun a déjà un autre rôle. Les détourner serait un bricolage, que je déconseille.
- Une version ancienne de l'application ignore un champ qu'elle ne connaît pas (`DECISIONS-TECHNIQUES.md` l.219 ; c'est déjà le cas de `ceSoir?` dans `contrat.ts` l.703-708). On peut donc ajouter le champ côté serveur sans rien casser. L'annonce n'apparaîtra qu'avec la fabrication qui sait la dessiner.

**Dans Chrome, oui, par la seule mise à jour du serveur.** `src/serveur/porte-web.ts` l.1-4, 9-10 et 28-29 : `/jouer/` sert `jeu/public/` et `jeu/web/`, lus au démarrage du serveur. L.36-38 : envoyés en `no-cache` avec une empreinte (`ETag`). `web/sw.js` l.11-12 : le service worker ne met rien en cache. Le nouveau code arrive donc au chargement suivant de la page. Un onglet resté ouvert garde l'ancien code jusqu'à ce qu'il soit rechargé. Il ignore aussi le champ nouveau, sans rien casser.

**2. Le nouveau message de 18h**

- **La liste.** `src/contrat.ts` l.1070-1079, `MESSAGES_18H` : liste fermée de six textes (P-05). Le choix se fait dans `src/serveur/planificateur.ts` l.101-106 (`texteDuMessage18h`), avec `formeMessage18h` (`src/regles/cercle.ts` l.75-82). Trois formes (cartes, vote, question), chacune avec ou sans les titres du dimanche.
- **Comment le serveur sait qu'un soir est vide.** `planificateur.ts` l.432-448 (`aucunTexteCeSoir`) appelle `texteCeSoir`, branché dans `principal.ts` l.237 et 246 sur `texteSOuvreLe` (`src/serveur/textes.ts` l.520-523). Celle-ci regarde s'il existe une ligne de calendrier pour le lendemain.
  - Le calendrier, c'est le premier jour plus le rang du texte (`textes.ts` l.17-21 et 330).
  - Les rangs se suivent sans trou (C3, `controles-textes.ts` l.1358-1363).
  - Un soir vide n'arrive donc aujourd'hui qu'en fin de lot, ou après un import manqué. Un trou prévu au milieu du lot ne peut pas s'écrire.
  - Un jour ouvert vide reste vide. Le texte importé ensuite pour ce jour-là est rangé et jamais servi (`textes.ts` l.365-374 ; test `lancement.test.ts` l.211-231).
- **Ce soir-là, aujourd'hui.** Rien ne part, ni vers Apple (l.479) ni vers Chrome (l.400). Le journal écrit « aucun texte ce soir ».
- **Ce qu'il faut changer (serveur seul, pour l'iPhone comme pour Chrome).**
  - Dans `contrat.ts` : une liste fermée à part pour le soir sans texte, avec les mots d'UX.
  - Dans `planificateur.ts` : `aucunTexteCeSoir` ne coupe plus l'envoi, il choisit le texte. `texteDuMessage18h` reçoit en plus « pas de nouveau texte ».
  - Lecture à confirmer : si rien ne se révèle pour un joueur (forme « question », sans titres), rien ne lui part, puisqu'aucune phrase vraie n'est possible. Cela peut se décider après le verrou (l.272-280), sans rien renvoyer.
  - Les cas à couvrir, c'est-à-dire le nombre de textes qu'UX doit écrire : cartes, vote, titres du dimanche seuls, et leurs combinaisons. D-197 parle d'« un » texte. Game design prévoit une variante du dimanche.
- **Chrome.** Le même appel (l.352-353, `messageWeb`, `message-web.ts` l.209-211) fait le travail. `sw.js` l.60-63 et 108 affiche le texte reçu tel quel jusqu'à 300 signes. Au-delà, il affiche son texte de repli, « La question d'aujourd'hui », qui serait faux ce soir-là. Le contenu chiffré fait toujours 1024 octets (`message-web.ts` l.161). Rien à changer dans `jeu/web/`.
- **iPhone.** L'extension de réception ne modifie jamais le message (`ios/App/Reception/NotificationService.swift` l.9 et 64-74). Rien à changer dans le code iOS.

**3. Ce que le jeu affiche aujourd'hui**

Exemple : le dernier texte s'ouvre mercredi à 18h. Jeudi à 18h, aucun ne s'ouvre. Il en revient un vendredi à 18h.

**Jeudi, avant 18h.** Une fois la réponse donnée, l'écran d'attente dit « Nouveau texte à 18h, dans … » à qui n'a rien à révéler (`ecrans/repondre.js` l.565 ; `attente.ts` l.72-74). La frise affiche « Nouveau texte » à la même condition (`ecrans/aujourdhui.js` l.167 ; `textes/deviner.js` l.23). Les deux sont faux ce soir-là.

**Jeudi, 18h.**
- Aucun message.
- La révélation du texte de mardi a lieu. Son dernier écran dit « Et maintenant, la question d'aujourd'hui. » avec « Jouer » (`textes/revelation.js` l.63 ; `ecrans/revelation.js` l.856-867, toujours montré, l.957 et 960). C'est faux.

**Le lendemain, dès jeudi 18h puis vendredi (Répondre).**
- Deviner marche, sur le texte de mercredi.
- Répondre disparaît : `partie` rend null (`routes/repondre.ts` l.209-213), et Aujourd'hui passe de Deviner à l'attente (`routes/aujourdhui.ts` l.70 et 97).
- Sur Deviner, la frise coche « Répondre » : `repondre: 'fait'` quand il n'y a pas de texte (`aujourdhui.ts` l.72 ; `composants.js` l.484 et 490). VoiceOver lit « Répondre : fait. » C'est faux.
- L'attente reste nue : pas de phrase du jour (`routes/repondre.ts` l.217-226), donc ni frise, ni phrase, ni « Voir mon portrait › » (`ecrans/repondre.js` l.591 et 597-599), ni « déjà joué » (l.244). Restent l'en-tête et la carte du soir, avec « Qui avait dit quoi ? » et « Révélation à 18h, dans … ». Rien ne dit pourquoi il n'y a pas de texte. Le test `lancement.test.ts` l.457-474 le confirme (`phraseDuJour` vaut null).
- Vendredi 18h : le message habituel, qui est vrai.

**Le surlendemain, samedi (Deviner).**
- Rien à deviner (`routes/deviner.ts` l.255-257 et 571-572).
- Le bandeau de Répondre vaut `pour_l_instant`, parce qu'il n'y a pas eu de texte la veille (`routes/repondre.ts` l.159). Il affiche donc la phrase du premier jour, « Rien à deviner pour l'instant. Réponds : à 18h, ton cercle pourra te deviner. » (`textes/repondre.js` l.28), et non « Rien à deviner aujourd'hui. » comme le suppose Game design. Cette dernière ne s'affiche que pour un cercle qui dort (`ecrans/repondre.js` l.199-200).
- Samedi 18h : « 18h. La question d'aujourd'hui t'attend. », qui est vrai. La révélation répond `rien_a_reveler`.

Si le trou dure plusieurs soirs, le samedi ressemble au vendredi, et « Nouveau texte à 18h » devient faux chaque soir.

**4. Le plan**

**Fichiers du serveur.** Ils partent seuls après la réponse d'Apple, avec l'« allez-y » du porteur.
1. `src/contrat.ts` :
   - la liste des messages du soir sans texte ;
   - des champs optionnels : dans `Aujourdhui`, le prochain soir sans texte, par sa date et le jour en mots, pour éviter tout « demain » qui deviendrait faux à minuit ; dans `EtapeEnAttendant`, « pas de texte ce soir », pour le compte à rebours ; dans `Revelation`, la même chose pour le dernier écran.
   - On ajoute des champs optionnels plutôt qu'une valeur nouvelle dans `compteARebours` ou `Repere.repondre` : une application ancienne la dessinerait « Nouveau texte » ou « à venir ». Changer `Repere.repondre` demanderait une garde par numéro de fabrication (`DECISIONS-TECHNIQUES.md` l.223-227).
2. `src/serveur/routes/aujourdhui.ts`, `routes/repondre.ts`, `routes/revelation.ts` : remplir ces champs avec `texteSOuvreLe` pour ce soir et pour demain.
3. `src/serveur/planificateur.ts` : le message (partie 2), et le commentaire l.39-43 (D-077 point 3 est modifié).
4. `src/serveur/serveur.ts` l.118-119 : les tailles fixes. La plus grande réponse de `POST /api/repondre` fait déjà 8 109 octets sur 8 192, soit 83 octets de marge (`DECISIONS-TECHNIQUES.md` l.380-381). Le champ peut la faire passer à 9 Kio. Le champ vaut la même chose pour tous les joueurs : aucune fuite.
5. `CONTRAT.md` (2.8, 2.13, C8) et `DECISIONS-TECHNIQUES.md`.

**Fichiers de l'interface, `jeu/public/`, communs aux deux.** Chrome les reçoit avec le serveur. L'iPhone attend une fabrication.
6. `textes/repondre.js`, `textes/deviner.js`, `textes/revelation.js` : les mots d'UX. Ce sont l'annonce, et les quatre phrases fausses relevées en partie 3 si UX décide de les traiter.
7. `ecrans/repondre.js` (`dessinerEnAttendant`, l.562-615) : l'annonce comme une ligne de la carte du soir, sans bouton ni fenêtre. Elle ne va pas au-dessus du texte de Répondre, qui a déjà sa ligne : « Un seul bandeau, jamais deux » (l.187).
8. `ecrans/aujourdhui.js` (`friseDuJour`, l.161-173) et `ecrans/revelation.js` (`ecranFin`).
9. Rien à toucher dans `natif.js`, `jeu/web/` ou le code iOS (D-094 point 2 tenu). Pas besoin de monter `GENERATION_DES_ECRANS_WEB` si les champs sont seulement ajoutés.

**Ordre.** UX écrit les mots pendant que Back-end fixe la forme des champs. Puis le serveur et ses tests, puis l'interface et ses tests, puis le circuit de relecture. Après la réponse d'Apple : mise en ligne du serveur, qui apporte le message partout et l'annonce dans Chrome. Ensuite : fabrication, TestFlight, un soir joué par le porteur, envoi à Apple. C'est alors seulement que l'annonce arrive sur l'iPhone.

**Tests.**
- `lancement.test.ts` l.282 (« aucun texte : rien ne part ») est à réécrire. Le cas du lot épuisé (l.457-474) gagne ses champs : posés la veille, le jour même, et effacés par un import qui allonge le lot.
- `attente.test.ts` l.307 et 404, `planificateur-sans-base.test.ts` l.20 : la liste fermée, et rien envoyé à qui n'a rien à révéler.
- La coupure (`coupure*.test.ts`) et la porte web (`porte-web*.test.ts`, texte reçu par Chrome).
- `taille-fixe-sans-base.test.ts` et `taille-fixe.test.ts`.
- Côté interface : les tests dans Chromium, dont un avec une réponse sans les champs nouveaux (elle doit s'afficher comme aujourd'hui), VoiceOver, `npm run controle`, la passe WebKit, le simulateur.

**Effort** (estimation, rien n'a été lancé) :
- message : 3 à 4 h ;
- champs du serveur et tailles : 4 à 6 h ;
- interface : 5 à 7 h ;
- documents : 1 h ;
- relectures : 2 à 3 h.

Soit 15 à 21 h, sans compter la relecture d'Apple, qui ne se maîtrise pas.

**Par le serveur seul :** le message de 18h pour l'iPhone et Chrome, et l'annonce et les corrections dans Chrome. **Avec une nouvelle version :** tout ce qui s'affiche sur l'iPhone. D'ici là, l'application actuelle garde les phrases fausses de la partie 3, et je ne vois aucune façon de les corriger depuis le serveur.

**Décisions antérieures touchées**
- Le plan applique D-197 point 4, qui modifie déjà D-077 point 3 et ajoute à la liste fermée (D-014, D-078 point 2). Je n'en modifie aucune autre.
- Les phrases fausses relevées touchent des mots validés : maquettes 2.5 et 2.7f (D-014), et E1 pour « Nouveau texte à 18h ». D-197 ne les couvre pas. C'est à UX et au circuit.
- D-163, D-181 point 6 et D-197 point 5 (rien en ligne avant Apple), et D-094 point 2, sont tenus.

**Limites et doutes**
- **« La veille » est ambigu** : le jour civil d'avant, ou le jour de jeu qui finit au soir vide ? Le serveur peut donner les deux ; UX choisit.
- **L'annonce n'est sûre que si le trou est connu d'avance.** Aujourd'hui, le serveur le voit seulement à l'absence de ligne de calendrier. Un import fait avant 18h le jour même comble le trou, et l'annonce aura menti. Pour en faire une promesse, il faut pouvoir déclarer un jour vide dans le lot, ou figer le calendrier une fois l'annonce faite : travail de Back-end et de Contenu. Sans cela, reprendre après un trou coûte aussi un texte, jamais servi.
- **Un trou de plusieurs soirs** : le serveur ne sait pas quand les textes reviennent. UX doit avoir des mots pour ce cas.
- **Il y aura une période où seul Chrome a l'annonce.** Dans un même cercle, le père la voit, les joueurs sur iPhone non. C'est au porteur de dire si c'est acceptable.
- **Non vérifiés** : le numéro de version exigé par l'App Store après la 1.0 (`DECISIONS-TECHNIQUES.md` l.220 fige « 1.0 » pendant le test) ; la durée de la relecture d'Apple ; l'effet d'un soir vide sur l'éveil d'un cercle (règle 5).
- **Je n'ai lancé aucun test.** Les numéros de ligne sont ceux du dépôt actuel.
- **À tester avec de vraies personnes** : une annonce placée dans la carte du soir est-elle vue par qui ne répond pas ? L'attente nue du lendemain se comprend-elle, ou se lit-elle comme une panne ?
