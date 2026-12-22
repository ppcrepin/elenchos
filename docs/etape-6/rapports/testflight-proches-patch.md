# La ligne TestFlight de N6 : le correctif prêt, non appliqué

**Écarté le 22 décembre 2026 (avis de Juridique, 1.1) : non appliqué, gardé pour mémoire.**

*Back-end avec Front-end, 22 décembre 2026. Pour l'orchestrateur, puis Juridique (partie 6). Sert si le porteur répond « Oui, quelques proches » à la question 3 du point du matin. Rien n'est appliqué sur la branche de travail, rien n'est commité. Le correctif : `testflight-proches-patch.diff`, dans ce dossier, fait sur `477141b`. Il n'a pas encore passé le circuit (Cohérence, puis le Vérificateur).*

## En bref

- **Ce que fait le correctif.** Une application installée par TestFlight montre la ligne TestFlight de N6 (`sortie/juridique.md`, 2.1), à sa place. L'application de l'App Store ne la montre jamais, et la page `/confidentialite` non plus.
- **Comment l'application le sait.** Par le nom du reçu de l'App Store (`sandboxReceipt`), lu par notre module Swift. Ce n'est pas `AppTransaction` (StoreKit 2) : il demande iOS 16, et l'application va jusqu'à iOS 15.
- **Tests.** Les deux vérifications de types passent, ainsi que `controle` et la suite complète avec la base : 872 tests sur 872 (868 avant, 4 nouveaux). Le Swift n'a pas pu être compilé ici.
- **La limite principale.** Aucun moyen d'iOS ne distingue un testeur TestFlight du relecteur de l'App Store. D'après Apple, la relecture se fait dans le même environnement de test (le « bac à sable »). Le relecteur peut donc voir la ligne.
- **La question à Juridique** (partie 6) : est-ce acceptable au regard de la règle 2.2 d'Apple ? Si non, la parade la plus simple coûte un geste au porteur à chaque envoi à l'App Store.

---

## 1. Ce que fait le correctif

| Où N6 s'affiche | Sans TestFlight | Installée par TestFlight |
|---|---|---|
| Réglages › Qui, durée, droits | 67 lignes, comme aujourd'hui | 68 lignes : la ligne TestFlight, dans « Où, et chez qui », juste avant « Aucune de tes réponses… » |
| Feuille « Qui, durée, droits » de la carte d'accord | idem | idem (même fonction, `texteDeN6`) |
| `/confidentialite` (le site) | 67 lignes | jamais la ligne : le serveur ne lit que `sections` |

La ligne est celle de 2.1, mot pour mot. Seules changent les apostrophes, typographiques dans l'application. Son blanc `{prenom}` se remplit comme les autres (`GET /api/droits`).

Les 12 fichiers touchés (181 lignes ajoutées, 23 retirées) :
- **L'application** :
  - `ElenchosNatif.swift` : une valeur de plus dans la réponse de la méthode `appareil`, qui existe déjà. Aucune méthode nouvelle sur le pont.
  - `public/natif.js` : lit cette valeur. Seul un vrai `true` compte. Elle reste en mémoire, `installeeParTestFlight()`.
  - `public/textes/reglages.js` : la ligne, à part, sous `n6.testflight`.
  - `public/ecrans/reglages.js` : `sectionsDeN6(testflight)`, qui place la ligne.
- **Les documents du code** : une phrase dans `jeu/CONTRAT.md` (partie 4), une dans `jeu/DECISIONS-TECHNIQUES.md` (1.3).
- **Les tests** : partie 3.

Aucun changement du serveur, de la base ni du contrat d'API.

## 2. Comment l'application sait qu'elle vient de TestFlight

**Le choix : le nom du reçu de l'App Store.** Concrètement, `Bundle.main.appStoreReceiptURL?.lastPathComponent == "sandboxReceipt"`.
- **Pourquoi pas `AppTransaction.environment`.** L'application vise iOS 15.0 (`IPHONEOS_DEPLOYMENT_TARGET = 15.0`, six fois dans `project.pbxproj` ; `.iOS(.v15)` dans `Package.swift`). Or `AppTransaction` n'existe qu'à partir d'iOS 16.
- **Pourquoi pas les deux.** On aurait pu prendre `AppTransaction` sur iOS 16 et le reçu sur iOS 15. Ce serait deux mécanismes au lieu d'un, une réponse asynchrone, un appel possible à l'App Store et une bibliothèque de plus (StoreKit). Et le gain serait nul : `AppTransaction` donne aussi le bac à sable pendant la relecture d'Apple (partie 5, risque 1).
- **Ce qui plaide pour le reçu.** La lecture est immédiate et se fait dans le téléphone. Rien ne passe par le réseau, aucune fenêtre ne s'ouvre, et seul le nom compte : le fichier n'est jamais lu.
- **Aussi écarté.** `AppDistributor`, de MarketplaceKit, le cadre des boutiques alternatives : il demande iOS 17.4.

**Ce que vaut la réponse, cas par cas :**

| Situation | Nom du reçu | Ligne montrée ? |
|---|---|---|
| Installée par TestFlight | `sandboxReceipt` (constaté de longue date par les développeurs ; Apple n'en fait pas une promesse) | oui |
| Installée depuis l'App Store | `receipt` | non |
| Lancée depuis Xcode, ou dans le simulateur | `sandboxReceipt` | oui (l'équipe seulement) |
| Pas d'adresse de reçu | — | non |
| Sur un Mac | — | non (Swift et natif.js) |
| Fabrication plus ancienne, sans ce champ, ou toute valeur autre que `true` | — | non |
| Avant la lecture de l'appareil | — | non (app.js lit l'appareil avant tout écran) |
| Hors de l'application (le site) | — | jamais |

En cas de doute, la réponse est donc toujours « non » : c'est le sens sûr pour l'App Store. La valeur ne quitte pas le téléphone. Elle n'est ni écrite, ni envoyée au serveur, ni rendue par `appareil()` au reste de l'interface (un test le vérifie).

## 3. Les résultats des tests (dans un arbre de travail à part, retiré depuis)

- **Les vérifications demandées** : `npx tsc -p tsconfig.json`, `npx tsc -p tsconfig.interface.json` et `npm run -s controle` passent.
- **La suite complète** a tourné avec Postgres sur 127.0.0.1:54329 et `IGNORER_HORAIRES=oui` :
  - premier passage : 871 tests sur 872. L'échec venait de mon propre test, qui refusait le mot `AppTransaction` jusque dans un commentaire du Swift. Corrigé ;
  - second passage, sur le code final : **872 sur 872, aucun échec** (environ 3 minutes).
- **Les quatre tests nouveaux :**
  1. **N6 est, mot pour mot, 2.1, dans les deux cas** (`tests/interface/textes.test.ts`). Le test lit `sortie/juridique.md` lui-même. Il vérifie que les parties de N6 sont exactement celles de 2.1 : sans la ligne TestFlight pour l'App Store et le site, avec elle et à sa place pour TestFlight. Chaque ligne entre crochets y est tranchée (Mac : posée ; « Quitter un cercle » : non ; TestFlight : selon l'installation). Une condition nouvelle dans 2.1 fait échouer le test, pour qu'on la tranche. Jusqu'ici, seul un compte de lignes reliait N6 à 2.1. Un essai volontaire, la ligne posée une place trop tôt, le fait bien échouer.
  2. **natif.js** (`tests/interface/natif.test.ts`). La valeur vaut faux avant la lecture. Elle vaut vrai seulement pour `true`, hors Mac. `"true"`, `1`, `null` et un champ absent valent faux.
  3. **Le Swift tel qu'écrit** (même fichier). On y trouve la lecture du nom du reçu et jamais `true` sur un Mac. On n'y trouve ni StoreKit ni lecture du fichier. L'iOS minimal reste 15.0, et le faux pont répond pareil.
  4. **Dans Chromium** (`tests/navigateur/reglages.test.ts`), sur une installation TestFlight simulée : la ligne s'affiche à sa place, blanc rempli (« Si Camille t'invite… »), une seule fois. Le test existant, sans TestFlight, garde sa règle : ni « test » ni « TestFlight » dans N6.
- **Et le site** : `/confidentialite` ne contient jamais « TestFlight » ni « test » (une ligne ajoutée à `tests/socle/pages-sans-base.test.ts`).

## 4. Ce qui ne peut pas être vérifié ici

- **La compilation du Swift.** La machine est sous Linux, sans Xcode ni `swiftc`. Le changement tient en deux lignes de code, qui reprennent la forme de celles d'à côté. Il sera compilé par « App - simulateur » ou par la fabrication pour TestFlight, sur GitHub. Il faudra pour cela pousser le code, ce qui n'est pas fait.
  - On peut attendre un avertissement : `appStoreReceiptURL` est marqué « déprécié » depuis le SDK d'iOS 18.
  - Ce n'est pas une erreur ici : ni le projet (`project.pbxproj`) ni les workflows ne changent les avertissements en erreurs (vérifié).
  - Un retrait complet de la fonction par le SDK d'iOS 26 casserait la compilation. Rien ne l'annonce, mais je n'ai pas pu le vérifier.
- **Le nom réel du reçu sur un iPhone.** Une seule vérification suffit, à ajouter aux gestes du guide (5.6) : une fois la version dans TestFlight, ouvrir Réglages › Qui, durée, droits et y trouver la ligne sous « Où, et chez qui ». Elle prend une minute, avant toute invitation. Le côté App Store ne se vérifie qu'après la sortie, de la même façon : la ligne doit être absente.
- **Ce que voit le relecteur d'Apple** (partie 5, risque 1).

## 5. Les risques

1. **Le relecteur de l'App Store peut voir la ligne.** C'est le risque principal, et le correctif ne le règle pas.
   - **Ce que dit Apple.** Sa note technique TN2413 dit : « The App Review team reviews apps in the sandbox. » C'est une note archivée, de 2018.
   - **Ce que disent les développeurs.** Un fil du forum d'Apple, d'avril 2026, sans réponse d'Apple, rapporte au contraire un reçu nommé `receipt` pendant une relecture. Deux autres fils, de 2025, n'ont aucune réponse.
   - **La conséquence.** Aucun moyen documenté ne distingue TestFlight de la relecture. Il faut donc compter que le relecteur peut voir la ligne s'il ouvre « Qui, durée, droits » : sur la carte d'accord, ou dans les Réglages. Le cercle de démonstration n'y change rien : la ligne ne dépend que du reçu, pas du cercle.
   - **Ce qui est réglé.** Tous les joueurs de l'App Store, qui ont un reçu de production, ne la verront jamais.
   - **À noter aussi.** Le relecteur de la version TestFlight elle-même (relecture des testeurs externes) la verra. C'est sans risque : c'est une version de test.
2. **Apple change le reçu.** Si une version future d'iOS retire ou renomme ce reçu, la ligne disparaît pour les testeurs, sans bruit. L'App Store reste sûr, mais les testeurs ne sont plus informés. Parade : le geste de vérification de la partie 4, après chaque version envoyée dans TestFlight.
3. **Un joueur de l'App Store qui verrait la ligne.** Je ne connais aucun cas d'installation de l'App Store avec un reçu `sandboxReceipt`. Si cela arrivait, ce joueur lirait une phrase à condition sur TestFlight, vraie et sans effet.
4. **Un avertissement de compilation** (partie 4), sans effet sur la fabrication.
5. **La feuille de la carte d'accord** affiche la ligne par la même fonction que les Réglages. Le test dans Chromium ne passe que par les Réglages.
6. **Le texte de la ligne est figé dans la fabrication** (partie 7). En changer un mot demande une nouvelle version.

## 6. La question pour Juridique (règle 2.2 d'Apple)

`sortie/juridique.md`, 2.4 : « Les mots à l'écran qui parlent de test ou de TestFlight sont une cause de refus possible (règle 2.2 d'Apple, de mémoire). »

**Question.** Le relecteur de l'App Store peut lire, dans « Qui, durée, droits » : « Si {prenom} t'invite à essayer une version à venir avec TestFlight, l'outil de test d'Apple : … ». C'est une ligne à condition, dans une politique de confidentialité, qui décrit l'outil d'Apple lui-même. Est-ce un risque de refus au titre de la règle 2.2 (« Demos, betas, and trial versions of your app don't belong on the App Store ») ?

**Les suites possibles, selon la réponse :**
- **A. Acceptable** : le correctif s'applique tel quel. Côté technique, c'est la voie la plus simple et la plus sûre pour les testeurs.
- **B. À éviter** : ajouter un interrupteur sur le serveur, en plus du reçu.
  - **Le principe.** Un réglage chez l'hébergeur, que `GET /api/droits` transmet. La ligne ne s'affiche que si le reçu et ce réglage disent oui.
  - **Le geste du porteur.** Il éteint le réglage avant chaque envoi à l'App Store et le rallume après l'accord d'Apple.
  - **La taille.** Ordre de grandeur, non chiffré : une dizaine de lignes de serveur et de contrat, autant de tests, et le geste dans le guide.
  - **Le coût pour les testeurs.** Pendant chaque relecture de l'App Store, ils ne voient plus la ligne, et personne ne doit être invité pendant ce temps : Juridique dira si ce trou est admissible (RGPD, art. 13). Après la sortie, ce réglage tombe dans la règle des heures (D-043 point 2 reprend à la sortie, D-075).
- **C. Rien dans l'application** : TestFlight demande sa propre adresse de politique de confidentialité pour les testeurs externes. Elle pourrait mener à une page web qui porte N6 avec la ligne.
  - **L'avantage.** Aucun mot sur TestFlight dans la version, et aucun geste par envoi.
  - **Le revers.** Les testeurs, dans l'application, liraient N6 sans la ligne, alors que `echeances.md` (ligne 20) demande la ligne dans N6. C'est à Juridique de dire si cela suffit.

**Une seconde question, de forme.** La condition de 2.1 dit « [Si d'autres personnes que le porteur testent des versions à venir par TestFlight] ». Le correctif montre la ligne à quiconque a installé par TestFlight, porteur compris : c'est vrai pour lui aussi, et sans effet. Juridique peut, s'il le veut, réécrire la condition, par exemple « [Dans l'application installée par TestFlight] ». Le test l'accepte tant que la condition contient le mot « TestFlight ».

## 7. Le manifeste de confidentialité, et ce qui est figé dans la fabrication

- **`PrivacyInfo.xcprivacy` ne change pas.**
  - Aucune donnée nouvelle n'est collectée ni envoyée : la valeur reste en mémoire, dans le téléphone.
  - `appStoreReceiptURL` n'est pas une des API « à raison obligatoire » d'Apple (dates de fichiers, temps depuis le démarrage, espace disque, claviers actifs, UserDefaults).
  - Le fichier du reçu n'est pas lu, donc aucune date de fichier.
  - Il n'y a ni StoreKit ni pistage.
- **La fiche « App Privacy » d'App Store Connect** (`sortie/juridique.md`, 4.1) **ne change pas**, pour la même raison.
- **Rien ne change dans les éléments que la fabrication vérifie** : `Info.plist`, droits (`App.entitlements`), identifiant, version 1.0, iPhone seulement, garde `A_ECRIRE`. La liste des méthodes du pont reste la même.
- **Ce qui devient figé dans la fabrication.**
  - Ce qui est figé : le texte de la ligne, sa place et la façon de lire la provenance. Ils voyagent dans `public/`, que la fabrication copie dans l'application.
  - Une nouvelle version est donc nécessaire. C'est celle que le brouillon `sortie/testflight-proches-gestes.md` prévoit déjà (« La ligne TestFlight est dans TestFlight »). La même version peut ensuite partir à l'App Store.
  - Le mot « TestFlight » était déjà dans l'application, dans des commentaires des fichiers de textes. Il y est maintenant aussi dans un texte jamais affiché hors de TestFlight.
- **Le serveur** n'a rien à installer pour ce correctif. Une prochaine mise en ligne emportera le nouveau `reglages.js` sans rien changer à `/confidentialite` (testé).

## 8. Décisions antérieures touchées

Aucune par le correctif lui-même. Il pose la ligne à condition de `sortie/juridique.md`, 2.1, et tient l'échéance de `sortie/echeances.md` (« avant tout second testeur par TestFlight »). C'est la réponse du porteur à la question 3 qui modifie D-075, point 1 (lui seul dans TestFlight), pas ce correctif. L'option B de la partie 6 ajouterait un geste au guide. Elle ne toucherait aucune décision, mais tomberait, après la sortie, dans la règle des heures (D-043 point 2).

## 9. Pour l'appliquer

Depuis la racine du dépôt : `git apply docs/etape-6/rapports/testflight-proches-patch.diff`. Le correctif s'applique sans conflit sur `477141b`, vérifié avec `git apply --check`. Ensuite, le circuit (Cohérence, puis le Vérificateur), avant la fabrication pour TestFlight.

## Sources (consultées le 22 décembre 2026)

- Apple, Technical Note TN2413 (archivée, 2018) : https://developer.apple.com/library/archive/technotes/tn2413/_index.html
- Apple, `appStoreReceiptURL` (déprécié depuis iOS 18) : https://developer.apple.com/documentation/foundation/bundle/appstorereceipturl
- Forum d'Apple, avril 2026, reçu `receipt` pendant une relecture, sans réponse d'Apple : https://developer.apple.com/forums/thread/823953
- Forum d'Apple, 2025, aucune méthode recommandée pour reconnaître TestFlight : https://developer.apple.com/forums/thread/791170 et https://developer.apple.com/forums/thread/800369
- De mémoire, non revérifié : `AppTransaction` disponible depuis iOS 16, et la valeur `sandbox` qu'il donne dans TestFlight.
