<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Cohérence : le message sur le compte de test

## VERDICT : compatible avec réserves

Le conseil (effacer avant d'inviter), l'ordre des gestes et le QCM tiennent contre les décisions. Deux phrases disent autre chose que le jeu, et le pas-à-pas ne dit pas quoi faire si l'effacement échoue en silence, ce qui peut arriver dans Chrome.

## Limite à lire d'abord : je n'ai pas pu lire `origin/mise-en-ligne`

- Je n'ai que la lecture de fichiers : pas de `git fetch`, pas de `git show`.
- Ce que j'ai pu établir : `.git/refs/remotes/origin/mise-en-ligne` vaut `38fffe7` (poussé le 23 au soir) ; la branche de travail et `origin/main` valent `2772cc4`, soit 26 commits plus loin. Leurs titres sont presque tous « Rapport : … », mais il y a une fusion de branche d'agent, et « D-109 construite » et la coupure ont pu toucher `jeu/`.
- **Tout ce qui suit sur le code est lu dans l'arbre de travail (`2772cc4`), pas dans la version en ligne.** La référence locale peut aussi être périmée, faute de `fetch`.
- À faire par l'orchestrateur avant l'envoi : `git -C /home/user/elenchos fetch origin mise-en-ligne`, puis `git diff origin/mise-en-ligne HEAD -- jeu/public/ecrans/reglages.js jeu/public/ecrans/moi.js jeu/public/textes/reglages.js jeu/public/textes/commun.js jeu/src/serveur/routes/reglages.ts jeu/src/serveur/routes/cercles.ts jeu/src/serveur/routes/deviner.ts jeu/web/`. Si ce diff est vide, mes constats valent pour le code en ligne.

## Les gestes et les mots, un par un (arbre de travail)

| Élément du message | Constat | Lieu |
|---|---|---|
| Moi, puis « Réglages » en haut à droite | Existe : en-tête de Moi, bouton « ⚙ Réglages » à droite, sur tous les états de l'onglet | `jeu/public/ecrans/moi.js`, l. 192-200 |
| Le pseudo affiché dans les Réglages | Existe : rubrique « Compte », ligne « Pseudo » avec le pseudo ; dessous, « Connexion : Google » | `jeu/public/ecrans/reglages.js`, l. 424-426 |
| « Tout effacer » | Existe, tout en bas des Réglages, après « Signaler un problème » | même fichier, l. 448 |
| Sa confirmation | Existe : écran « Tout effacer ? », boutons « Tout effacer » et « Annuler » ; puis « C'est effacé. » et « Fermer » | l. 576-609 ; `jeu/public/textes/reglages.js`, l. 109-124 |
| Le visage qui disparaît du cercle | Vrai : le serveur supprime les places du joueur, et Le Cercle lit la table des membres. Le texte le dit : « Ton visage disparaît de tes cercles, sans message. » Conforme aux règles 4 et 5 | `jeu/src/serveur/routes/reglages.ts`, l. 175-182 ; `cercles.ts`, `cercleVu` |
| L'onglet « Le Cercle » | Existe sous ce nom | `jeu/public/textes/commun.js`, l. 46 |
| L'échange à deux | Vrai, à une condition : `aDeviner = l.avant === 1 && l.createur`. Le tour revient à celui qui invite, s'il est le créateur du cercle et s'il y est seul avant l'arrivée. Le commentaire d'en-tête prévoit le cas présent : « de nouveau si le deuxième est parti entre-temps » | `cercles.ts`, `noter`, l. 571-590 et l. 17-26 |
| « Les devinettes commencent le lendemain de l'arrivée d'un troisième proche » | **Cette phrase n'existe pas dans le jeu, et elle n'est pas toujours vraie** : réserve 2 | `deviner.ts`, l. 161-162 ; `repondre.ts`, l. 138-162 |
| Renvoi final `effacer.texte` | Existe (`REGLAGES.effacer.texte`) | `jeu/public/textes/reglages.js`, l. 111 |

## « Tout effacer » dans Chrome

**Oui, d'après le code et ses tests ; personne ne l'a vu dans un vrai Chrome.**

- Le chemin est le même que sur l'iPhone. Un compte Google ne passe pas par la fenêtre d'Apple : la demande part avec `apple: null`, que le serveur accepte (`ecrans/reglages.js`, l. 280-300 ; `routes/reglages.ts`, l. 152-204). La route ne dépend pas du réglage de la version navigateur.
- Propre à Chrome : après l'effacement, le jeton, l'abonnement au message et la marque du garde-fou partent (`jeu/web/natif-web.js`, l. 460-466). L'écran de fin montre « C'est effacé. », la ligne sur le compte Google, et, si l'icône est installée, « Tu peux aussi retirer l'icône de ton écran d'accueil. »
- Tests : `jeu/tests/navigateur/porte-web.test.ts`, l. 709-752 (parcours dans la version navigateur, faux serveur) ; `jeu/tests/socle/porte-web.test.ts`, l. 506 (côté serveur). Je ne les ai pas lancés.
- **Défaut connu, non corrigé dans l'arbre de travail** : si la session du compte est morte, le serveur refuse, l'écran revient à l'accueil sans un mot, et rien n'est effacé (`ecrans/reglages.js`, l. 292 ; test l. 1107-1128 de `porte-web.test.ts` ; rapport `docs/etape-6/rapports/tout-effacer-session-morte.md`, jugé « pas bloquant avant le père »). Peu probable pour un compte créé ce soir, plus probable s'il a été ouvert à la fois par l'icône et dans un onglet avec deux connexions (D-109 point 1). L'étape 4 du message est le bon filet, mais elle est écrite comme un résultat acquis : réserve 1.

## RÉSERVES

**1. Le pas-à-pas ne prévoit pas l'échec silencieux.** Lieu : étapes 3 et 4.
- Livrable : « Touchez « Tout effacer », puis confirmez. » ; « le compte de test n'y est plus. »
- Source : défaut ci-dessus ; `REGLAGES.effacer.fait` = « C'est effacé. »
- Correction : « 3. Tout en bas, touchez « Tout effacer », puis de nouveau « Tout effacer » pour confirmer. L'écran affiche « C'est effacé. » » et « 4. Sur votre iPhone, ouvrez Le Cercle : il ne doit rester que vous. Si le compte de test y est encore, n'invitez pas et dites-le-moi. »
- « Il ne doit rester que vous » couvre aussi l'hypothèse que le rapport dit « non vérifiée » (personne d'autre dans le cercle), que le message tient pour acquise (« de trois à deux », « à deux »).

**2. « Le lendemain de l'arrivée d'un troisième proche » : hors sources, et inexact dans un cas.** Lieu : paragraphe « À deux… ».
- Source : D-011 et l'écran disent « dès que vous serez trois, ton cercle pourra te deviner ». Le code réveille Deviner au jour de jeu qui suit l'arrivée du troisième (`presents = membres arrivés au plus tard à D-1`), et un jour de jeu commence à 18h. Un troisième arrivé avant 18h ouvre donc les devinettes le soir même à 18h ; arrivé après 18h, le lendemain à 18h.
- Lecture de code, non exécutée ; la table `journee_cercle` peut préciser.
- Correction : « Les devinettes commencent quand un troisième proche vous rejoint : au 18h qui suit son arrivée. » La phrase vient du rapport de Game design (option 1) : à corriger là aussi si elle est reprise.

**3. « Cet échange n'existe pas s'il arrive en troisième » : à moitié vrai.** Lieu : deuxième puce.
- Source : règle 15 et `inviterRaison` (« il essaiera de deviner tes 3 premières réponses ») : tout invité devine celui qui l'invite, même en troisième. Ce qui tombe à trois, c'est l'annonce et le tour du créateur (`noter`, l. 581-584 ; produit, section 5, « Une exception, avant le lancement du cercle »).
- Correction : « S'il arrive en troisième, il devine toujours les vôtres, mais vous ne devinez pas les siennes. »

**4. « découvre la révélation à 18h » : le mot glisse.** Lieu : paragraphe « À deux… ».
- Source : règle 10 et section 5, « Le cercle dort » : à deux, il n'y a pas de cartes ; à 18h tombent le vote et les auteurs des textes auxquels on a répondu. Le message de 18h dit alors « Le vote de l'Assemblée t'attend ». Dans le projet, « révélation » désigne d'abord « qui avait dit quoi ».
- Correction : « …et découvre à 18h le vote de l'Assemblée et les auteurs. »

**5. Option 3 du QCM : une réserve du rapport a disparu.** Lieu : « Le garder ».
- Source : D-108 point 5, D-109 point 3, D-105 point 3 : la version navigateur n'est jugée sans blocage que pour le père seul. Le rapport le dit : avec l'option 3, deux comptes jouent dans Chrome en même temps, et « Front-end et Juridique doivent confirmer ».
- Le message donne lui-même cette règle au père (« Un deuxième proche dans Chrome attend la prochaine mise à jour ») sans voir que l'option 3 la contredit : c'est une contradiction interne.
- Correction : « « Le garder » : votre père devine dès demain 18h, mais les réponses d'un joueur qui n'existe pas ; et deux comptes joueraient dans Chrome, ce que l'équipe doit d'abord vérifier. » Ou retirer l'option (le QCM garde deux options, ce qui reste permis).

**6. Option 2 et « Une autre voie » : une condition non dite.** Lieu : dernier paragraphe et option 2.
- Source : rapport, « Ce que je ne sais pas », points 3 et 5 : on ignore si le compte de test a accepté le message de 18h, et le code d'envoi n'a pas été relu. Sans accord, l'option ne vérifie rien.
- Correction : ajouter « si ce compte a accepté le message de 18h » dans le paragraphe, ou vérifier avant l'envoi.

**7. « comme prévu » et « ce soir » : à confirmer par l'orchestrateur.** Lieu : étape 5 et option 1.
- Source : D-108 point 4 : l'invitation suit le message « Vous pouvez inviter votre père » ; les guides disaient « au plus tôt jeudi 24 vers 19h30 ». Le journal de commits dit « la version Chrome allumée le 23 au soir, le père peut être invité », mais je n'ai pas trouvé trace de l'envoi de ce message au porteur.
- Correction : s'il n'est pas parti, le dire dans l'étape 5 (« quand je vous l'écris »).

## FIDÈLE, sans correction

- « Ce compte, c'est vous une seconde fois… un joueur qui n'existe pas » : promesse (D-002), rapport point 2.
- « de trois à deux, sans explication » : règles 4 et 5 (un visage disparaît, sans message), bandeau « Il faut trois joueurs pour deviner. »
- « invitez votre père depuis votre iPhone » : cohérent avec la condition du tour (celui qui invite doit être le créateur). Hypothèse raisonnable : le porteur a créé ce cercle (rapport, inconnue 2).
- « Si votre père est déjà entré, n'effacez rien et dites-le-moi » : prudence conforme à D-102 point 3.
- « Un deuxième proche dans Chrome attend la prochaine mise à jour » : D-108 point 5, D-109 point 3.
- Le choix reste au porteur, par QCM : D-102 point 3 (invitation, effacement définitif).

## DÉCISIONS MODIFIÉES

Aucune. D-094, D-098 et D-110 ne sont pas touchées.

## LIGNES ROUGES (§9)

Aucune touchée : rien ne sort du cercle, aucun chiffre, aucun classement, aucun désaccord mis en scène.

## STATUTS INEXACTS

Aucun, hors les hypothèses présentées comme acquises (réserves 1, 6 et 7).

## FORME (D-082)

Conforme : pas de code de décision ni de numéro de règle dans le corps, renvois à la fin, le message part seul, le QCM suit ; trois options, la recommandée en premier, une ligne chacune ; « vous » partout.

## VOCABULAIRE

- « révélation » : réserve 4.
- « devinettes », « proche », « cercle », « portrait » : mots du jeu, bien employés.

## Limites et doutes

- Code lu dans l'arbre de travail, pas dans la version en ligne (voir en tête).
- Aucun test lancé, rien vu dans un vrai Chrome.
- La réserve 2 repose sur ma lecture de `lireJournee` ; Game design ou Back-end peut la confirmer en une minute.
- Je n'ai pas relu `docs/projet.md` en entier pour cette passe : seulement le §9, avec `docs/produit.md` (règles 1 à 20, section 5) et les décisions demandées.

Fichiers : `/home/user/elenchos/docs/etape-6/message-compte-test.md` ; `/home/user/elenchos/docs/etape-6/rapports/compte-test-cercle-game-design.md` ; `/home/user/elenchos/docs/etape-6/rapports/tout-effacer-session-morte.md` ; `/home/user/elenchos/jeu/public/ecrans/reglages.js` ; `/home/user/elenchos/jeu/public/ecrans/moi.js` ; `/home/user/elenchos/jeu/public/textes/reglages.js` ; `/home/user/elenchos/jeu/src/serveur/routes/cercles.ts` ; `/home/user/elenchos/jeu/src/serveur/routes/reglages.ts` ; `/home/user/elenchos/jeu/src/serveur/routes/deviner.ts` ; `/home/user/elenchos/jeu/src/serveur/routes/repondre.ts` ; `/home/user/elenchos/jeu/web/natif-web.js` ; `/home/user/elenchos/jeu/web/textes-web.js` ; `/home/user/elenchos/jeu/tests/navigateur/porte-web.test.ts`.
