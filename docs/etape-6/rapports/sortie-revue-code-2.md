# Revue de code de la version publique, seconde passe

*21 décembre 2026, au soir. Relecture adversariale de ce qui change entre 18e28d3 et 466415a dans `jeu/` et `.github/` (hors dossier caché), fichiers entiers autour de chaque changement, puis des deux commits arrivés pendant la revue (e729c22 : un rapport seulement ; 9872896 : l'adresse du serveur). Rien n'a été modifié dans le dépôt, sauf l'ajout de ce rapport. Les sondes sont dans le bloc-notes de la session et n'utilisent que des lots inventés.*

## En bref

1. **Installation de demain matin : rien dans le code ne la fait échouer.** Le script `build` de Scalingo passe avec les variables de Scalingo : la garde des horaires est suspendue, et les 138 tests passent.
2. **Fabrication pour TestFlight : un seul verrou reste, et il est voulu.** C'est la marque `miseEnFormeUX: 'A_ECRIRE'` (F1). L'adresse du serveur est écrite depuis 9872896.
3. **Les fuites B1 et B2 de la première revue sont fermées.** Les tests de fuite sont verts. Une sonde de plus, le départ d'un auteur avant 18h par « Tout effacer », ne fait rien bouger.
4. **Important : un seul lien fabrique des joueurs provisoires sans limite de total (F2).** On en crée 3 par quart d'heure et par lien, et jusqu'à 300 par quart d'heure depuis un même ordinateur. Vérifié par une sonde. La correction tient en une ligne.
5. **Mineur, mais il ferait refuser l'application :** sans `RESPONSABLE_PRENOM` ou sans `RESPONSABLE_CONTACT`, `/confidentialite` répond 503 et aucune ligne du journal ne le dit (F3).
6. **À faire avant l'installation : contrôler le lot qui sera installé, avec le vrai premier jour (F4).** Le contrôle de routine ne lance jamais C26 ni C27, et mon contrôle avec `--premier-jour 2026-12-21` a porté sur la copie de travail, qui diffère du commit.
7. **Les promesses de confidentialité sont tenues par le code.** Aucune adresse IP n'est écrite. Le limiteur oublie le client en 15 minutes au plus. La carte d'accord reprend `juridique.md` 1.1 mot pour mot, et les deux manifestes donnent les cinq types de `juridique.md` 4.1.
8. **iPhone et iPad : la détection est cohérente partout.** C'est le cas dans le Swift, dans `app.js`, dans `ecran.js`, dans la page d'invitation (l'iPad qui se dit « Macintosh ») et dans `TARGETED_DEVICE_FAMILY = 1`.
9. **Workflows : rien ne casse.** `test-18h` ne se lance plus d'elle-même, et Scalingo n'attend aucune vérification de GitHub. `app-simulateur` reste manuel et sa capture sur iPad ne bloque pas.
10. **Les tests passent : 846 sur 846**, avec les deux compilations et `npm run controle`. Les quatre sondes de cette revue passent aussi.

---

## Les constats

### F1. Bloquant pour la fabrication TestFlight (voulu) : la marque `A_ECRIRE` de N6

- **Où.** La marque est à `jeu/public/textes/reglages.js:289` (`miseEnFormeUX: 'A_ECRIRE'`). Le workflow qui refuse est `.github/workflows/app-testflight.yml:131-138` (garde) et `:337` (vérification dans l'IPA).
- **Ce qui se passe.** Tant que la marque reste, la garde du workflow refuse de fabriquer, et aucune version ne part chez Apple. Le serveur, lui, démarre quand même : la marque ne bloque pas l'installation de demain.
- **Vérifié** par la lecture du workflow et par un `grep`. C'est la seule marque `A_ECRIRE` qui reste dans `public/`.
- **Correction.** Après la relecture d'ensemble (Cohérence, puis le Vérificateur), l'orchestrateur remplace la **valeur** par n'importe quel texte. Il ne doit pas supprimer la **clé** : `pages.ts:105` exige une chaîne à cet endroit, et sans elle le serveur refuse de démarrer.

### F2. Important : `POST /api/accord` sans session crée des joueurs provisoires à la chaîne

- **Où.**
  - `jeu/src/serveur/serveur.ts:48-58` : limites `sansSession` 300 et `accordParLien` 3, par quart d'heure.
  - `serveur.ts:258` : seul `POST /api/creer` compte dans le seau `creer`.
  - `serveur.ts:270-278` : le seau par lien.
  - `jeu/src/serveur/routes/entree.ts:444-510` : chaque accord sans session crée un joueur provisoire (`:500`) et lui ouvre une session (`:509`).
- **Le scénario.**
  - Un script obtient un lien de créateur par `POST /api/creer`, puis rejoue `POST /api/accord` sur ce lien. Un lien n'est « lié » qu'à la première réponse : tant que personne ne répond, chaque accord crée un nouveau joueur, avec son consentement, son défi et une session de 7 jours.
  - Le seau par lien ne limite que la **cadence**, à 3 par quart d'heure, et non le **total**. Cela fait environ 288 joueurs par jour pour un seul lien, et environ 2 000 sur les 7 jours de vie du lien.
  - Avec dix liens par quart d'heure (la limite de `creer`), un seul ordinateur atteint en quelques heures la limite `sansSession` : environ 28 800 joueurs provisoires par jour.
  - Chaque session ainsi créée reçoit ensuite son propre seau de 600 demandes par quart d'heure, ce qui contourne la limite par client.
  - Seule la purge des provisoires à 7 jours borne la croissance de la base, qui est la plus petite offre de Scalingo.
- **Effet de bord.** `creerEnTout` vaut 300 par quart d'heure pour tout le monde : une trentaine d'adresses suffisent à fermer « Créer mon cercle » à tous pendant un quart d'heure, le relecteur d'Apple compris. Les adresses IPv6 sont regroupées par /64. Je n'ai pas vérifié si l'entrée de Scalingo accepte l'IPv6 : si oui, un seul abonnement qui reçoit un /56 dispose de 256 clients distincts.
- **Vérifié** par une sonde (`revue-code-creer.test.ts`), en mode `roles` comme en mode `repli`. Le même client, sur un seul lien et en quatre quarts d'heure de cinq essais chacun, obtient 12 accords, donc 12 joueurs provisoires, et la base compte alors 13 sessions.
- **Correction minimale**, en une ligne dans `serveur.ts:258` : faire compter aussi `POST /api/accord` **sans session** dans les seaux `creer` (par client) et `creerEnTout`. Créer un joueur coûte alors autant que créer un lien. Pour aller plus loin, on peut borner le total d'accords par lien, par exemple à 5, ce qui couvre une réinstallation avant la première réponse.

### F3. Mineur, mais il ferait refuser l'application : la page de confidentialité peut tomber sans rien dire

- **Où.**
  - `jeu/src/serveur/config.ts:78-82` et `:265-276` : `RESPONSABLE_PRENOM` et `RESPONSABLE_CONTACT` ne sont signalés que s'ils sont illisibles, jamais quand ils sont absents.
  - `jeu/src/serveur/principal.ts:144-145` : seul `RESPONSABLE` absent est écrit au journal.
  - `jeu/src/serveur/pages.ts:246-254` : en ligne, sans les trois réglages, `/confidentialite` répond 503.
  - `routes/reglages.ts:143-146` : dans le même cas, `GET /api/droits` répond `indisponible`.
- **Le scénario.** Le porteur oublie l'un des deux réglages, ou le colle avec une faute. Le serveur dit « pret ». Le journal ne parle que de `LIEN_APP_STORE`, ligne que le guide décrit comme normale (`pas-a-pas-etape1.md:264`). Or `/confidentialite` sert à la fois d'URL de politique de confidentialité et d'URL d'assistance dans la fiche App Store : Apple trouve un 503 et refuse l'application (règles 5.1.1 (i) et 1.5). Le guide ne demande nulle part d'ouvrir cette page.
- **Vérifié** par la lecture du code. Le test `lancement.test.ts:381` ne couvre que le cas où les trois réglages sont présents.
- **Correction minimale**, au choix :
  - sans code : une ligne dans le guide, après « pret » : ouvrir `https://elenchos.osc-fr1.scalingo.io/confidentialite` et y voir son prénom et son adresse ;
  - en code : écrire `reglages incomplets` avec les noms des réglages absents dans `principal.ts`, comme pour `RESPONSABLE`.

### F4. À faire avant l'installation : contrôler le lot du commit installé, avec le vrai premier jour

- **Où.** `jeu/outils/controle.ts:116` lance `controlerLesTextes({ comptes: true })` sans premier jour ni jour d'import. Or, d'après `controles-textes.ts:861-873`, C26 (vote postérieur au premier jour, bloquant) et C27 (vote trop ancien, à confirmer) ne tournent pas sans l'un des deux. Ces contrôles ne tournent donc ni dans `npm run controle`, ni dans les workflows. Ils tournent pour la première fois au démarrage du serveur en ligne, avec `PREMIER_JOUR=2026-12-21`.
- **Le scénario.** Un vote daté du 21 décembre ou après, ou un C27 non confirmé, fait refuser le lot au tout premier import. Le journal dit « textes refuses C26 ». Le calendrier, encore vide, reste vide : il n'y a aucun texte. Le guide traite ce cas (`pas-a-pas-etape1.md:307`), mais la matinée est perdue.
- **Ce qui a été vérifié, et ce qui ne l'a pas été.**
  - `node outils/controle-textes.ts --premier-jour 2026-12-21 --comptes` répond OK, sans aucun C26 ni C27, **sur la copie de travail**.
  - Or la copie de travail du lot diffère de HEAD : un autre agent y travaille, et ses changements ne sont pas commités. J'ai vérifié cette différence par un simple code de sortie de `git diff --quiet`, sans rien lire.
  - Ma sonde qui aurait contrôlé la version commitée a été arrêtée par la garde des permissions. Je ne l'ai ni relancée ni contournée.
- **À faire.** L'agent qui tient le lot, sur un checkout propre du commit exact qui ira sur `mise-en-ligne`, lance `node outils/controle-textes.ts --premier-jour 2026-12-21 --comptes` et voit « OK ». Si ses changements en cours doivent partir demain, il faut d'abord qu'ils soient commités sur `main`.

### Notes sans correction attendue

- **Test à compléter.** Le test générique avant 18h (`tests/socle/garde-avant-18h.test.ts`) ne fait que poser des visages. `passer` est couvert par `fuite-export.test.ts`, mais `pourquoi`, qui touche `raisons_trouvees`, n'est essayé nulle part. Le code soustrait bien les raisons non révélées (`emporter.ts:135-141`, `apportDeLaManche`) : je n'ai trouvé aucune fuite, seulement un test qui manque.
- **Effacement après 12 mois sans ouverture.** N6 le promet (`reglages.js:225`) et il n'est pas construit. C'est accepté par D-077, point 7, et noté dans `carte.ts`.
- **Préavis d'un mois avant un arrêt.** Il ne tient que si `FIN_DU_TEST` est posé au moins 31 jours avant la date d'arrêt (`routes/reglages.ts`, `JOURS_AVANT_LA_FIN = 31`). Le code est juste. C'est une consigne à garder pour le jour où l'arrêt viendra.

---

## Ce qui a été vérifié et tient

**Fuites avant 18h**
- `emporter.ts`, `comptesReveles` (`:87-165`) et `routes/revelation.ts`, `pointsReveles` (`:337`, lu à `:419`) retirent la part des manches pas encore révélées, dans un seul instantané. Les tests `fuite-export`, `fuite-revelation` et `garde-avant-18h`, qui couvre toutes les routes de lecture, y compris `GET /api/entree/bilan`, sont verts.
- Sonde de départ (`revue-code-depart.test.ts`) : Marie pose le bon visage sur la carte de Paul, puis Paul fait « Tout effacer » avant 18h. Ni la révélation ni « Emporter mes données » ne bougent, et le compte brut de Marie repasse de 1 à 0. Le cas inverse, le visage de Paul posé sur la carte de Hugo, ne bouge pas non plus. C'est l'accroche `avantDepart` (`routes/deviner.ts:832`, appelée par `routes/reglages.ts:177`) qui fait ce travail.
- Attention pour plus tard : un `DELETE FROM membre` direct, qui contourne cette accroche, laisserait le point visible avant 18h. La sonde l'a montré. Le futur « Quitter » (travail 2-14) et l'effacement après 12 mois devront passer par `avantDepart`.

**`POST /api/creer`**
- Refus pour un compte, et pour un joueur provisoire dont le défi est en cours.
- Lien de créateur à usage unique, valable 7 jours, dont seule l'empreinte est rangée.
- Fonctionne aussi en mode `repli`, grâce à la règle `invitation_jeu_createur` de la migration 0011.

**Promesses de confidentialité**
- Aucune adresse IP n'est écrite : `remoteAddress` et `x-forwarded-for` ne sont lus que dans `limiteur.ts`, `journal.ts` n'a que des listes fermées, et `src` ne contient aucun `console.log`.
- Le limiteur garde une empreinte HMAC dont le secret est tiré à chaque démarrage, regroupe les adresses IPv6 par /64, ne compte jamais un refus, et oublie un client 14 min 30 s après sa dernière demande comptée, par une passe toutes les 30 s. Cela tient la phrase de N6 (`reglages.js:231`).
- `TEXTE_CARTE` (`accord.ts`) reprend `juridique.md` 1.1 mot pour mot.
- Les deux `PrivacyInfo.xcprivacy` sont lisibles et donnent les mêmes types que `juridique.md` 4.1. Aucun suivi publicitaire n'est déclaré, et aucune API à justification n'est utilisée, ni dans le Swift ni dans les greffons iOS.

**Démarrage en ligne**
- `FIN_DU_TEST` est facultatif, et refusé seulement s'il est illisible.
- Le premier import d'un calendrier vide remplit le jour déjà ouvert (C30). Avec `PREMIER_JOUR` la veille, le premier texte est celui du 22 (`lancement.test.ts:121-200`).
- Le planificateur n'envoie pas de message un soir sans texte, et signale au journal quand il reste moins de sept jours.
- `uncaughtException` et `unhandledRejection` arrêtent le serveur proprement, et Scalingo le relance.

**Écran « Bientôt ici »**
- Il ne s'affiche que si le serveur répond `introuvable` pour Aujourd'hui ou Le Cercle, deux routes servies.

**iOS**
- `ElenchosNatif.swift` répond `mac`, `ipad` ou `iphone`.
- `natif.js:60` ramène l'iPad à l'iPhone, et l'écran N2 ne sert que pour le Mac.
- `pbxproj` : `TARGETED_DEVICE_FAMILY = 1` pour les deux cibles, et les manifestes sont dans les ressources des deux.
- `Info.plist` : `ITSAppUsesNonExemptEncryption` vaut false, et l'orientation est le portrait.
- Les droits (`App.entitlements`) sont ceux que vérifie le workflow.

**Workflows**
- `app-testflight.yml` : la garde, la fabrication et les vérifications de l'IPA tiennent ensemble. L'adresse écrite dans `adresse-serveur.txt` a la forme que la garde attend (`:139-150`).
- `test-18h.yml` : sans `push`, la vérification ne se lance qu'à la main. Avec la règle « suspendue », le seul test de la garde est écarté.
- `app-simulateur.yml` : la troisième capture, sur iPad, ne peut pas faire échouer le workflow.
- Tous les workflows du dépôt se lancent à la main seulement.

**Mots qu'un joueur voit**
- Aucun « test », « TestFlight » ni « bêta » : `pages.js:53-54` ne garde le mot `testflight` que dans des noms de clés.
- La promesse figée est reprise mot pour mot (`accueil.js`).

## Comment ça a été vérifié

- La commande de test complète, lancée dans `jeu/` : les deux `tsc`, `npm run controle` et `npm test`. Résultat : 846 tests, 846 réussis.
- `npm run -s build` avec `SOURCE_VERSION`, `STACK`, `APP` et `NODE_ENV=production`, sans `IGNORER_HORAIRES`. Résultat : la garde est suspendue, 138 tests sur 138 passent, et la commande sort avec le code 0.
- `node outils/controle-textes.ts --premier-jour 2026-12-21 --comptes` : OK sur la copie de travail (voir F4).
- Quatre sondes dans le bloc-notes, préfixées `revue-code-` : `revue-code-creer.test.ts`, en deux modes, et `revue-code-depart.test.ts`, en deux variantes.

## Limites de cette revue

- Le lot réel commité n'a pas été contrôlé avec le premier jour (F4).
- Rien n'a tourné sur un vrai iPhone ni sur un vrai iPad.
- Je n'ai pas vérifié l'entrée IPv6 de Scalingo (F2).
