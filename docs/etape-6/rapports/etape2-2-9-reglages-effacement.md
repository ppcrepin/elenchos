## Rapport 2-9 : Réglages, droits, effacement

*20 décembre 2026. Back-end et Front-end, avec la casquette Juridique pour les droits. Non relu (Cohérence, puis Vérificateur). Rien n'est commité par moi. Je n'ai lu aucun texte du lot.*

**État.** Le travail 2-9 est construit, côté serveur et côté écrans, avec ses tests : 25 tests sur une base d'essai (dans les deux modes de la base), 19 dans Chromium, 1 sans navigateur. Dernier passage complet : **773 tests, 769 réussis**. Les 4 échecs sont 2 tests de 2-3 (`tests/socle/compte.test.ts`, joués dans les deux modes). Ils viennent très probablement des travaux en cours d'une autre session (le lien de relecture de 2-10), pas de celui-ci (plus bas).

### Ce qui est fait, fichier par fichier

**Mes fichiers**
- **`jeu/src/serveur/routes/reglages.ts`** (réécrit) :
  - `GET /api/reglages` : le pseudo, la voie, les cercles dans l'ordre d'entrée, le message de 18h, le refus des mesures, la date de fin du test ;
  - `POST /api/message` et `POST /api/deconnexion` (étape 1, gardés tels quels) ;
  - `GET /api/droits` : les trois blancs de N6. En ligne, sans les trois réglages, `indisponible`. En local, les crochets de l'annexe, comme la carte ;
  - `POST /api/tout-effacer`, dans cet ordre :
    1. la voie et les empreintes Apple du compte, lues sous le module des comptes ;
    2. sous le module du jeu, au nom du joueur, en une transaction : `deviner.avantDepart(...)`, puis `DELETE FROM membre` (demande de 2-5) ;
    3. sous le module du ménage : le joueur, et les cercles restés vides ;
    4. la révocation chez Apple.

    Les étapes 2 et 3 sont rejouées une fois si elles échouent. Elles sont acceptées en session provisoire (« Effacer mes réponses ») ;
  - les trois routes nouvelles :
    - `POST /api/reglages/pseudo` (« Changer de pseudo », avec `pseudoPropre` de 2-3 ; la base refuse un pseudo pris dans un de ses cercles, EL003) ;
    - `POST /api/reglages/mesures` (le refus des mesures) ;
    - `GET /api/reglages/donnees` (« Emporter mes données ») ;
  - les parties fournies : `finDuTest` pour `GET /api/etat`, et l'objet vu `fin_du_test`.
- **`jeu/src/serveur/revocation.ts`** (nouveau) :
  - le secret client ES256, signé par la clé « Se connecter avec Apple » ;
  - l'échange du code (`/auth/token`) ;
  - la vérification que l'identifiant Apple rendu a l'empreinte du compte effacé ;
  - la révocation du jeton de rafraîchissement (`/auth/revoke`).

  Aucune valeur n'est gardée. Le journal ne dit que l'issue et une raison d'une liste fermée. Les adresses et les paramètres ont été vérifiés le 20 décembre 2026 dans la documentation d'Apple (« Token validation », « Token revocation », « Creating a client secret », TN3194).
- **`jeu/src/serveur/emporter.ts`** (nouveau) : le fichier d'export.
  - Format : JSON aux clés en français. Les instants sont en UTC (ISO 8601).
  - Contenu : tout ce que la base garde sous l'identifiant du joueur. Le compte, les accords, les cercles et liens envoyés, les réponses ouvertes, les devinettes, le miroir, les titres et les tempéraments. Le portrait recalculé par le moteur, les tensions nettes et les comptes de la semaine. Le défi en cours, les « déjà vu » et les réglages. Les appareils, les envois du message et les verrous de mesure.
  - Ce qu'il ne contient jamais :
    - rien d'un autre joueur ;
    - aucun verdict avant 18h ;
    - aucune empreinte, aucun identifiant de la base.
- **`jeu/src/base/migrations/0010-reglages.sql`** (nouvelle) :
  - l'objet vu `fin_du_test` (la contrainte `vu_objet_check` est refaite) ;
  - `cloison_mes_verrous()` : les verrous de mesure (`apport_mesure`) du seul joueur déclaré, lus sous le module « totaux ».
- **`jeu/public/ecrans/reglages.js`** (nouveau) :
  - l'onglet Moi de l'étape 2 : le pseudo et l'entrée des Réglages ;
  - 5.7, les Réglages ;
  - « Changer de pseudo » ;
  - N6 avec ses blancs ;
  - la feuille « Emporter mes données » ;
  - la confirmation de « Me déconnecter » ;
  - N14 : la confirmation, la feuille d'Apple pour un compte Apple, puis l'écran d'après selon `voie` et `revoque` ;
  - « Le test se termine le … ».
- **`jeu/public/textes/reglages.js`** :
  - les mots de `mots-etape2.md`, parties 16, 17 et 19 ;
  - N6 complété par Juridique (plus bas) ;
  - retirés : les marques `voie`, `quitter`, `refusMesures`, `emporter`, `changerPseudo`, `finDuTest`, `quiDureeDroits`, `feuilleApple` et `apres`.
- **Tests** :
  - `jeu/tests/socle/reglages.test.ts` : 12 tests × 2 modes, plus l'accroche des départs par le vrai chemin ;
  - `jeu/tests/navigateur/reglages.test.ts` : 19 tests ;
  - `jeu/tests/interface/reglages.test.ts` : 1 test (la place de `fin_du_test` dans le choix de l'écran).

**Fichiers communs touchés, chaque fois au plus petit**
- `src/contrat.ts` :
  - `Etat.finDuTest?` (facultatif, lecture 2) ;
  - `Reglages.mesures` et `Reglages.finDuTest` ;
  - `FichierDonnees` ;
  - les trois routes ;
  - `OBJETS_VU` reçoit `fin_du_test`.
- `src/serveur/journal.ts` : les trois routes, et deux détails (`revocation faite`, `revocation echouee`).
- `src/serveur/routes/index.ts` : les trois routes dans le module `reglages`.
- `src/serveur/routes/commun.ts` :
  - `pools.menage` (facultatif : les tests qui n'en ont pas besoin n'ont rien à changer) ;
  - `revocation`, `prenom` et `contact` dans la config.
- `src/serveur/routes.ts` : `creerReglages(d, { avantDepart: deviner.avantDepart })`, la partie `finDuTest`, et `reglages.vu`.
- `src/serveur/routes/etat.ts` : la partie `finDuTest`.
- `src/serveur/config.ts` : `RESPONSABLE_PRENOM` et `RESPONSABLE_CONTACT`. Absents, ils ne sont pas signalés, comme `RESPONSABLE`. Illisibles, ils le sont.
- `src/base/effacement.ts` :
  - un paramètre facultatif `cerclesQuittes` à `effacerJoueurs` et `toutEffacer`. Sans lui, un cercle dont le joueur était le seul membre restait, puisque ses places partent avant (trouvé par le traceur) ;
  - le commentaire sur l'accroche des départs.
- `src/base/roles.ts` : `cloison_mes_verrous()` pour le jeu. `src/base/carte.ts` : la durée de `vu`. `src/base/LISEZMOI.md` : la migration 0010, les numéros, la révocation.
- `public/ecran.js` : le choix `fin_du_test` (après la révélation à ouvrir, avant les annonces ; aussi en `nommer_cercle`). `public/ecrans.js` : `fin_du_test`, et le chargement de l'onglet Moi.
- `public/ecrans/type.js`, `public/app.js`, `public/client.js` : le geste `oublierJeton` (demande de 2-3). Il efface le jeton de la mémoire et du trousseau, et prépare le renvoi de l'abonnement à la prochaine connexion.
- `public/ecrans/socle.js` : **l'exception de D-068 prend fin**. Le bloc du message de 18h quitte l'écran provisoire. Voir aussi `public/textes/repondre.js` (2-6) : la formule `explicationEtape1` est retirée.
- `public/ecrans/moi.js` : l'onglet passe la main à `ecrans/reglages.js` à l'étape 2.
- `public/ecrans/compte.js` (2-3) : « Effacer mes réponses » appelle `g.oublierJeton()` au lieu de `natif.effacerJeton()` (une ligne).
- `public/style.css` : `min-width: 44px` sur `.back`. « ← Moi » ne faisait que 31 px de large.
- Les tests d'autres travaux, adaptés :
  - `tests/socle/aides-serveur.ts` : le module du ménage passé au serveur d'essai ;
  - `tests/socle/serveur-http.test.ts` : `finDuTest` dans la liste fermée de `Etat` ;
  - `tests/socle/serveur-sans-base.test.ts` : 54 routes `/api/` au lieu de 51 ;
  - `tests/navigateur/pages.test.ts` : le bloc du message n'est plus sur l'écran provisoire.
- `jeu/CONTRAT.md` :
  - 2.12, réécrit ;
  - le tableau de 2.1 (`finDuTest`) ;
  - 2.17 (fin de D-068) ;
  - l'index (5.7, N6) ;
  - partie 9, points 3, 4, 8 et 11 ;
  - « 54 routes ».
- **Numéro de migration : 0010.** 0009 existait déjà (`0009-demonstration.sql`, 2-10) quand je l'ai écrite.

### Résultats exacts des tests
- `npx tsc -p tsconfig.json` : OK. `npx tsc -p tsconfig.interface.json` : OK.
- `npm run -s controle` : « Contrôle : OK ». Il décrit aussi le lot provisoire de Contenu, sans effet sur le contrôle du code.
- Mes tests :
  - `tests/socle/reglages.test.ts` : **25 sur 25** ;
  - `tests/navigateur/reglages.test.ts` : **19 sur 19** ;
  - `tests/interface/reglages.test.ts` : **1 sur 1**.
- `IGNORER_HORAIRES=oui npm test`, avec `BASE_DE_TEST_URL` et Chromium :
  - premier passage complet : 738 tests, 733 réussis, 5 échecs. L'un venait de mon ajout : `tests/socle/serveur-http.test.ts`, la forme exacte de l'état « dehors ». Je l'ai corrigé ;
  - **dernier passage complet : 773 tests, 769 réussis, 4 échecs**. D'autres sessions ajoutaient des tests entre les deux passages ;
  - **les 4 échecs ne viennent pas de ce travail** : `tests/socle/compte.test.ts` (2-3), deux tests joués dans les deux modes :
    - « Apple : l'invité devient un compte… », ligne 274 : l'annonce d'arrivée à Thomas manque ;
    - « Rejoindre… », ligne 568.

    Cause probable : les travaux en cours de 2-10 dans `routes/entree.ts`, `cloison_reprendre_le_lien` et la migration 0009. Mon code n'écrit ni le score du défi ni l'invitation, et ces tests n'appellent aucune de mes routes. Je ne les ai pas corrigés.
- Non joués : la passe WebKit (elle demande macOS), un vrai Apple, un vrai iPhone.

### Les `A_ECRIRE` restants (famille `reglages`)
- `reglages.n6.miseEnFormeUX` : la mise en forme de N6 par UX. Cette marque retient volontairement la fabrication pour TestFlight jusqu'à ce qu'UX l'ait faite (lecture 5).
- `reglages.n6.indisponible` : ce que N6 dit si ses blancs ne sont pas réglés chez l'hébergeur.

### Juridique : N6 complété (CONTRAT, partie 9, point 4)
Fait dans `public/textes/reglages.js` (`n6`), à partir du texte de Juridique (annexe). C'est la seule source : 2-10 l'importe pour `/confidentialite`.
- **Les ajouts demandés** :
  - la révocation chez Apple, avec les chemins d'UX (Apple : les Réglages de l'iPhone, « Se connecter avec Apple » ; Google : myaccount.google.com) ;
  - l'iPad et le Mac : l'application compte seulement qu'elle a été ouverte ;
  - la fenêtre d'Apple ou de Google, qui demande elle-même le mot de passe et ne donne qu'un identifiant ;
  - la publication sur le site, comme politique de confidentialité.
- **Les retouches d'UX** (`mots-etape2.md`, partie 20) : sans marque de genre (« On te préviendra », « Si ton compte passe par Apple », « la personne qui t'invite », « sans tes parents » au lieu de « seul ») ; les chemins des Réglages ; les définitions d'« empreinte », d'« intérêt légitime » et de « répartition », demandées par le Vérificateur ; l'ordre qu'il demandait.
- **Les crochets levés** :
  - la décision de la Commission sur le cadre UE–États-Unis est datée du 10 juillet 2023. C'est de mémoire : à confirmer à la mise à niveau ;
  - « Les retours envoyés par TestFlight sont effacés » devient « {prenom} retire les testeurs de TestFlight et efface leurs retours, autant qu'Apple le permet ». La promesse première n'était pas vérifiée.
- **Retiré tant que la voie e-mail est éteinte** :
  - la durée du code ;
  - la trace de l'envoi chez Scaleway, dont la durée reste à vérifier.

  Rien ne passe par Scaleway d'ici là. **C'est un préalable pour allumer `VOIE_EMAIL`.**

### Lectures tranchées en construisant (à faire relire)
1. **« Tout effacer » en deux transactions**, et non une seule. Le ménage n'a pas le droit d'écrire les comptes de la semaine, et le jeu ne peut pas effacer un joueur. Si la seconde transaction échoue deux fois, le joueur est sorti de ses cercles sans être effacé : la route répond `erreur_serveur`, et un nouvel essai finit le travail. Le joueur est alors en `nommer_cercle`, sans onglets : il ne peut plus toucher « Tout effacer ». Cas rare (la base qui tombe entre les deux), mais réel.
2. **`Etat.finDuTest` est facultatif dans le type.** Le serveur l'envoie toujours. Facultatif, il enrichit le contrat sans casser les fabrications ni les données d'exemple des tests des autres travaux, et le numéro minimal de fabrication ne monte pas.
3. **On ne révoque que le compte Apple effacé.** L'identifiant rendu par Apple doit avoir l'empreinte du compte (proposition de 2-11). Sinon, le lien d'une autre personne ouverte sur l'iPhone serait révoqué. Le jeton d'identité vient d'un échange direct en https avec Apple : on lit son contenu sans vérifier sa signature (OpenID Connect Core, 3.1.3.7, point 6).
4. **L'export ne dit jamais sur qui portait une devinette, et un « jumeau » s'y lit « juste ».** C'est le décompte de la règle 11 (D-024). Il ne contient aucune empreinte ni aucun identifiant : ce sont des outils de sécurité, sans sens pour le joueur et risqués si le fichier circule. Il contient le portrait recalculé, une donnée tirée des réponses (article 15). Il contient les comptes subis du Mystère (`tentatives_subies`, `erreurs_subies`), parce que ce sont des lignes sous son identifiant ; c'est la question 10 posée à l'avocat (partie 5 de `donnees.md`). *Juridique, à relire.*
5. **N6 reste derrière une marque `A_ECRIRE`** tant qu'UX ne l'a pas mis en forme. Le texte se voit et se teste déjà, mais ne peut pas partir chez Apple tel quel. C'est ce que demandait le Vérificateur : « à ne pas montrer tel quel à un joueur ».
6. **L'interrupteur du message de 18h** n'est allumé que si le message part vraiment : accord d'iOS donné, et rien de coupé. Éteint, un toucher rallume le message de notre côté, puis demande l'accord d'iOS s'il n'a jamais été demandé. Le joueur est en `jeu`, donc il a vu la révélation de son défi (D-005, condition 1). Si iOS a refusé, la phrase de N10 s'affiche à la place de l'interrupteur.
7. **« Le test se termine le … »** se montre du jour `FIN_DU_TEST` − 7 au dernier jour, heure de Paris, pour un compte seulement. Il vient après la révélation à ouvrir, avant les annonces, et aussi en `nommer_cercle`. Sa date : « mercredi 31 mars ». Dans les Réglages : « 31 mars 2027 ».
8. **« Changer de pseudo » ne change pas le rond.** Le jeu n'a pas le droit de modifier une place (`membre`). Le rond « M » de Marie devenue « Zoé » reste « M ». *Game design et UX : recalculer le rond demanderait un droit de plus.*
9. **« Emporter mes données »** : le fichier est demandé à l'ouverture de la feuille. Le toucher ouvre tout de suite le partage de fichiers du web, s'il existe ; sinon, la feuille native avec le texte, puis un message neutre. **Limite sérieuse** : sur l'iPhone, la page de l'application n'a probablement pas `navigator.share` (de mémoire, à prouver), et `natif.partager` refuse un texte de plus de 4 000 signes. Le fichier d'un joueur actif les dépasse. Voir 2-11 plus bas.
10. **L'onglet Moi de l'étape 2** : le titre, le pseudo, puis « Réglages › ». Les mots de Moi étaient déjà écrits ; aucun bouton « Voir mon portrait ».

### Ce que les travaux suivants doivent savoir
- **2-11 (second temps)** : il faut une méthode native `partagerFichier { nom, contenu }` (proposée) :
  - elle écrit un fichier dans le dossier temporaire de l'application, ouvre UIActivityViewController avec son adresse, puis efface le fichier ;
  - contenu de 1 Mio au plus ;
  - le faux pont, `natif.js`, et le test qui compare les méthodes suivent.

  Sans elle, « Emporter mes données » n'aboutira probablement pas sur l'iPhone. Je n'ai touché ni au Swift ni à `natif.js`.
- **2-10** :
  - N6 est dans `public/textes/reglages.js` (`REGLAGES.n6`), avec `{responsable}`, `{prenom}` et `{contact}` ;
  - les blancs, et leur règle en ligne, sont dans `routes/reglages.ts` (`GET /api/droits`, `DROITS_LOCAUX`). En ligne sans les trois réglages, la page ne doit pas se publier à moitié ;
  - « Tout effacer » efface d'abord les places du joueur (module du jeu), puis le joueur (module du ménage), avec les cercles qu'il vient de quitter. Le rangement des cercles de démonstration doit tenir dans cet ordre.
- **2-12** :
  - le contrat promettait qu'« un test refuse la mise en ligne » sans les blancs de N6. Ce n'est pas faisable dans le dépôt, puisque les réglages sont chez l'hébergeur. Proposé : avant l'envoi à Apple, vérifier que `GET /api/droits` répond 200 sur le serveur en ligne ;
  - à prouver sur l'iPhone : la feuille d'Apple de « Tout effacer », puis Elenchos absent de « Se connecter avec Apple » dans les Réglages de l'iPhone ; le partage du fichier.
- **2-14 / étape 3** :
  - « Quitter » doit appeler `deviner.avantDepart(c, joueur, maintenant, [cercle])` avant `DELETE FROM membre`, comme ici ;
  - `REGLAGES.effacer.pasDeCote` attend le badge pour s'afficher ;
  - les mots de « Quitter » sont à écrire.
- **Le porteur, dans son pas-à-pas** : régler chez l'hébergeur `RESPONSABLE` (« Prénom Nom »), `RESPONSABLE_PRENOM` et `RESPONSABLE_CONTACT` (son adresse de contact). Sans eux, en ligne, N6 n'a pas ses blancs. Pour la révocation : `APPLE_ID_CLE_CONNEXION` et `APPLE_CLE_CONNEXION`.
- **La fin du test** : l'écran promet « À la fin de ce jour-là, tout est effacé ». Les sessions s'arrêtent bien à minuit, heure de Paris. Mais effacer la base est un geste du porteur chez l'hébergeur (P-32 : « la base est supprimée »). Ce geste doit être prévu pour le lendemain du dernier jour, sinon la phrase est fausse. Autre voie : une passe du ménage après `FIN_DU_TEST`. *À trancher par l'équipe avant les amis.*
- **Documents à mettre à jour, qui ne sont pas à moi** :
  - `DECISIONS-TECHNIQUES.md` 1.17 : `RESPONSABLE_PRENOM` et `RESPONSABLE_CONTACT` ;
  - `docs/etape-6/donnees.md` :
    - P-36 : le contenu exact de l'export ;
    - la carte des données : l'objet vu `fin_du_test` ;
    - la ligne de N6 sur Scaleway ;
  - le journal des décisions, pour la fin de l'exception de D-068.
- **UX** :
  - mettre N6 en forme, puis retirer `miseEnFormeUX` ;
  - écrire `n6.indisponible` ;
  - relire les quatre phrases d'en-tête du fichier d'export (`ENTETE`, `src/serveur/emporter.ts`) ;
  - confirmer le titre « Moi » et la ligne « Réglages › » de l'onglet Moi.

### Décisions antérieures touchées
Aucune décision du porteur n'est modifiée.
- **Ce que le travail applique** :
  - D-029 : le message se coupe dans les Réglages ;
  - D-035, règle 5, et P-38, rétablis pour Apple par le rappel de D-065 ;
  - D-045, point 2, et D-066, points 1 et 3 ;
  - D-061, point 2 : la fin du test ;
  - D-011 : sans marque de genre.
- **Ce qu'il fait** :
  - **il clôt l'exception de D-068** comme D-068 et le plan le prévoyaient (« l'exception s'arrête à l'étape 2 ») ;
  - il précise CONTRAT 2.12 et le contrat enrichi (trois routes, deux champs, un objet vu).

### Limites
- Seuls un faux Apple et des modèles ont essayé la révocation. Les adresses et paramètres sont ceux de la documentation d'Apple lue le 20 décembre 2026. La réponse réelle d'Apple n'est prouvée que sur l'iPhone.
- **Juridique** :
  - l'export et N6 n'ont été relus ni par un avocat ni par la CNIL (D-056) ;
  - la date de la décision d'adéquation et la jurisprudence qui l'a suivie sont de mémoire.
- **Captures** des écrans, pour juger le rendu : `/tmp/claude-0/-home-user-elenchos/aab25699-b440-58aa-ae88-65e053f9256b/scratchpad/reglages-captures/`.

*Sources consultées le 20 décembre 2026 (lues comme des données) :*
- Apple, « Token validation » (`/auth/token`) ;
- Apple, « Creating a client secret » ;
- Apple, TN3194 « Handling account deletions and revoking tokens for Sign in with Apple » ;
- Apple, « Token revocation » : page vue sans son contenu ; ses paramètres viennent de TN3194 et de TN3107.
