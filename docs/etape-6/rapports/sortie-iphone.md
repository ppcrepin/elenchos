# La sortie sur iPhone : fabrication, exigences d'Apple, captures, fiche (Front-end)

*21 décembre 2026. Front-end. Application de D-075. Non relu : à passer par Cohérence puis par le Vérificateur. Rien n'est commité.*

## En bref

- **La fabrication pour TestFlight** (`app-testflight.yml`) est relue de bout en bout et corrigée. Un défaut aurait fait sortir l'IPA sans le message de 18h ni la connexion Apple. La règle des heures est suspendue jusqu'à la sortie (D-075). Les autres gardes tiennent.
- **Les exigences d'Apple** sont vérifiées dans `jeu/ios/`. Il manquait les deux manifestes de confidentialité : ils sont faits, et alignés sur Juridique.
- **L'iPad** : dans l'application, le jeu s'y ouvre et s'y joue comme sur l'iPhone. Seul le Mac montre N2. C'est testé, et le workflow du simulateur le montrera sur un iPad simulé.
- **4 captures** pour l'App Store, avec des textes inventés : `docs/etape-6/sortie/captures/`.
- **La fiche technique** : `docs/etape-6/sortie/fiche-app-store-technique.md`.
- **Un passage réussi du premier coup : environ 1 chance sur 4.** Ce chiffre suppose posés les 24 `A_ECRIRE` et l'adresse du serveur. C'est le produit des étapes de la partie 2 ; le point incertain est la signature chez Apple, sans Mac.
- **Une fabrication dans TestFlight mardi : environ 2 chances sur 3.** Ce chiffre compte les deux signatures de repli et une ou deux corrections dans la journée, chaque lancement prenant 15 à 20 minutes.

---

## 1. Ce qui a été fait, fichier par fichier

| Fichier | Changement | Pourquoi |
|---|---|---|
| `.github/workflows/app-testflight.yml` | réécrit (détail en partie 2) | tâche 1 |
| `.github/workflows/app-simulateur.yml` | une passe sur un iPad simulé, non bloquante, avec une 3e capture | demande du Vérificateur (partie 4) |
| `jeu/ios/App/App/PrivacyInfo.xcprivacy` | créé | exigé par Apple |
| `jeu/ios/App/Reception/PrivacyInfo.xcprivacy` | créé | exigé par Apple, aussi pour l'extension |
| `jeu/ios/App/App.xcodeproj/project.pbxproj` | +8 lignes : les deux manifestes dans leurs cibles | sans cela, ils ne seraient pas dans l'application ; vérifié avec une bibliothèque de lecture du projet, et `cap sync` ne change rien |
| `jeu/ios/App/App/ElenchosNatif.swift` | deux commentaires seulement | ils disaient « N2 sur l'iPad » |
| `jeu/public/ecran.js`, `jeu/public/app.js` | l'iPad joue ; seul le Mac montre N2 et appelle le compteur | A2 (partie 4) |
| `jeu/tests/interface/ecran.test.ts`, `jeu/tests/navigateur/pages.test.ts` | le test d'iPad devient « un Mac : N2 », plus un test « un iPad s'ouvre comme un iPhone, sans compteur » | A2 |
| `jeu/outils/captures-app-store.ts` | créé : fabrique les captures, sans base ni vrai texte | tâche 3 |
| `jeu/DECISIONS-TECHNIQUES.md` | 1.3 (iPad, manifestes), 1.15 (signature, heures suspendues, nouvelles vérifications), parties 4 et 5 | garder la trace |
| `docs/etape-6/sortie/captures/` (4 PNG), `docs/etape-6/sortie/fiche-app-store-technique.md` | créés | tâches 3 et 4 |

Rien n'est touché dans `jeu/src/`, `jeu/textes/`, `jeu/pages/` ni dans les mots de `jeu/public/textes/`.

---

## 2. La fabrication pour TestFlight

### Ce qui change

- **Le défaut corrigé.** Avant, la signature par défaut était `sans` : archive non signée, puis signature à l'export. Or l'export lit les droits (message, connexion Apple, liens) dans la signature de l'archive. L'IPA serait donc partie sans eux, ou aurait été refusée par nos propres vérifications.
  - La nouvelle signature par défaut, `droits`, part d'une archive non signée. Elle la signe sur place, avec `App.entitlements` et l'adresse du serveur posée. Elle relit ensuite les trois droits dans l'archive avant d'exporter.
  - `sans` est retirée. Les replis restent : `ponctuelle` (elle reçoit `PROVISIONING_PROFILE_REQUIRED=NO` en plus) et `automatique`.
  - `automatique` demande un iPhone inscrit au compte. Sans lui, Apple répond « Your team has no devices ».
- **Les heures (D-075).**
  - Le workflow porte `REGLE_DES_HEURES: suspendue`. La garde écrit « permis … règle des heures suspendue (D-075) ».
  - Pour rétablir la règle : écrire `appliquee`, puis faire passer la version par `main` et `mise-en-ligne`. Toute autre valeur l'applique aussi.
  - La vérification de 15h juste avant l'envoi est suspendue de même.
- **Ce qui tient.**
  - On ne lance que depuis `mise-en-ligne`.
  - La version doit déjà être sur `main`, et passer `npm run controle` ; aucun `A_ECRIRE` ne doit rester.
  - Toutes les vérifications de l'IPA restent.
  - Nouveau : **une relance avec envoi est refusée**. Une relance garde le même numéro de fabrication, et Apple le refuserait.
- **L'adresse du serveur.** Le message est clair et distinct dans chaque cas :
  - vide : « refusé : l'adresse du serveur n'est pas encore écrite dans jeu/ios/adresse-serveur.txt (une ligne « https://nom.osc-fr1.scalingo.io », sous les commentaires) » ;
  - mal écrite : un refus à part, qui le dit. Essayé avec un « / » final et avec `http`.
- **Les secrets.** Leur forme est vérifiée sans jamais les afficher :
  - Key ID et Team ID : 10 signes ;
  - Issuer ID : la forme d'un UUID ;
  - le fichier .p8 : il doit contenir ses lignes BEGIN et END.
- **Les nouvelles vérifications de l'IPA** :
  - iPhone seulement ;
  - chiffrement à faux ;
  - icône (`AppIcon`, `Assets.car`) et écran de lancement ;
  - les deux manifestes de confidentialité.
  - Les manifestes de Capacitor et de Cordova sont cherchés aussi, mais ne bloquent pas (« à voir »).
- **Le numéro de fabrication** : `github.run_number`. Il monte à chaque lancement, et le message de réussite le donne.

### La ligne de `jeu/ios/adresse-serveur.txt`

Sous les quatre lignes de commentaire, une seule ligne :

```
https://<nom de l'application chez Scalingo>.osc-fr1.scalingo.io
```

En minuscules, sans port, sans chemin, sans « / » final. Par exemple : `https://elenchos.osc-fr1.scalingo.io`. Tant qu'elle manque, la fabrication s'arrête dès la deuxième tâche, avec le message ci-dessus (simulé ici). La même adresse doit être `ADRESSE_PUBLIQUE` chez Scalingo.

### Confiance, étape par étape

Chaque chiffre suppose posés les 24 mots d'UX et l'adresse du serveur. Tant qu'ils manquent, la fabrication s'arrête, et c'est voulu.

| Étape | Confiance | Ce qui fonde le chiffre |
|---|---|---|
| Garde (branche, relance, heures) | 99 % | simulée ici dans tous les cas |
| `npm ci`, contrôle, `A_ECRIRE`, adresse | 98 % | les mêmes que dans le workflow du simulateur, qui a réussi le 21 décembre |
| Forme des secrets | 95 % | seul risque : un .p8 mal collé, qui serait signalé clairement |
| `cap sync` | 98 % | prouvé par le simulateur |
| Archive pour iPhone, non signée | 85 % | première fabrication pour un vrai iPhone ; le Swift compile déjà pour le simulateur |
| Signature `droits` | 70 % | jamais essayée sur Apple ; la relecture des droits dit tout de suite si elle échoue |
| Export avec la signature gérée par Apple | 65 % | le grand inconnu sans Mac. Il faut, chez Apple : l'accès à la clé d'API accordé (1.9), une clé de rôle Admin (1.11), et les deux identifiants inscrits (1.2, 1.3) |
| Vérifications de l'IPA | 85 % | un contrôle trop strict pourrait bloquer à tort ; le journal dirait lequel |
| Envoi à App Store Connect | 80 % | par l'export lui-même (`destination upload`), avec la même clé |

Premier lancement conseillé : **sans envoi** (`envoyer` décoché), avec `droits`. S'il échoue à la signature ou à l'export, relancer avec `ponctuelle`.

---

## 3. Les exigences d'Apple, vérifiées dans `jeu/ios/`

| Exigence | État | Où |
|---|---|---|
| `ITSAppUsesNonExemptEncryption = NO` | déjà juste | `App/Info.plist` ; vérifié dans l'IPA |
| Manifeste de confidentialité, application | **créé** | `App/PrivacyInfo.xcprivacy` |
| Manifeste de confidentialité, extension | **créé** | `Reception/PrivacyInfo.xcprivacy` |
| Raisons des API « à raison obligatoire » | aucune à déclarer | notre Swift et les modules `@capacitor/app` et `@capacitor/push-notifications` n'en appellent aucune (lu dans `node_modules`). Capacitor et Cordova portent leurs propres manifestes, vides. Ils sont sur la liste des bibliothèques courantes d'Apple : l'IPA les cherche |
| Icône 1024, sans transparence | déjà juste | `icone-1024.png`, RVB, une seule taille ; Xcode en tire toutes les autres |
| Écran de lancement | déjà juste | `UILaunchScreen` avec la couleur `FondLancement` |
| Version 1.0 | déjà juste | `MARKETING_VERSION = 1.0` ; vérifié dans l'IPA |
| iPhone seulement (D-054) | déjà juste | `TARGETED_DEVICE_FAMILY = 1` ; l'iPad en mode compatibilité, partie 4 |
| Droits de l'application | justes | `aps-environment` `development` (l'export le change en `production`, ce que l'IPA vérifie), connexion Apple, `applinks:` de l'adresse du serveur |
| Droits de l'extension | aucun, c'est juste | elle n'en a pas besoin |
| Phrases `NS…UsageDescription` | aucune n'est due | ni caméra, ni micro, ni photos, ni position. Capacitor ne fait que répondre à une demande de caméra de la page, qui n'arrive jamais |

---

## 4. L'iPad (A2)

**Ce qui change.**
- Dans l'application, sur iPad : le jeu s'ouvre et se joue comme sur l'iPhone, et rien n'est compté.
- Sur Mac : N2, et le compteur `ipad`, comme avant.
- Sur le web, le refus des navigateurs autres que l'iPhone ne change pas (pages du serveur, non touchées).
- **Pourquoi ne plus compter l'iPad.** Le compteur `ipad` comptait des refus, des gens qui ne pouvaient pas jouer. Compter un iPad qui joue, à chaque ouverture, mélangerait deux choses.

**Sur l'Apple Vision Pro**, le code ne montre pas de refus, contrairement à ce que dit le point du Vérificateur. `isiOSAppOnMac` y est faux et le modèle ne commence pas par « iPad » : l'application s'y croirait sur un iPhone ou un iPad, et le jeu s'ouvrirait. Rien n'y a jamais été essayé. La fiche dit donc de **décocher le Mac** (N2) **et l'Apple Vision Pro** (jamais essayé).

**À essayer sur un vrai iPad, en mode iPhone :**
1. **La connexion avec Apple** : la feuille s'ouvre, le compte se crée. La feuille est ancrée à la fenêtre de l'application ; sur iPad, c'est le point le plus sensible.
2. **La connexion avec Google** : la feuille du système s'ouvre et revient dans l'application.
3. **La feuille de partage** (Inviter) : elle s'ouvre et envoie. Le code prévoit déjà la bulle propre à l'iPad (point de départ posé), par prudence.
4. **La mise en page** : application dans sa fenêtre d'iPhone agrandie, iPad tenu en largeur, clavier du pseudo, zones sûres.
5. **Le message de 18h** : l'accord, puis l'arrivée du message.
6. **Un lien d'invitation** touché dans Notes : il ouvre l'application.

**Ce que le simulateur peut prouver.** `app-simulateur.yml` crée maintenant un iPad simulé, y installe l'application pour iPhone, l'ouvre contre le faux serveur et prend `3-ipad-accueil.png`.
- Ce que cela prouve : l'application s'installe et s'ouvre sur iPad, le Swift y reconnaît un iPad, et l'interface montre l'accueil et non N2. La mise en page de l'accueil se voit sur la capture.
- Ce que cela ne prouve pas : 1, 2, 3, 5 et 6. Le simulateur fabrique sans signature, donc sans droits : ni connexion Apple, ni message, ni liens. Et ce workflow ne sait pas toucher l'écran.
- Je crois, de mémoire, qu'une application pour iPhone s'installe sur un iPad simulé. Si ce n'est pas le cas, le journal dit « à voir » et le workflow continue.
- Il n'a pas encore tourné : il doit d'abord être sur `main`.

---

## 5. La confidentialité : la liste finale

La décision est tranchée dans le code du serveur. Elle est la même dans les deux manifestes, dans la fiche technique et chez Juridique (`juridique.md`, 4.1).

| Type chez Apple | Finalités | Liée à la personne | Pistage |
|---|---|---|---|
| Sensitive Info | App Functionality | Oui | Non |
| User Content › Gameplay Content | App Functionality | Oui | Non |
| Identifiers › User ID | App Functionality | Oui | Non |
| Identifiers › Device ID | App Functionality | Oui | Non |
| Usage Data › Product Interaction | App Functionality, Analytics | Oui | Non |

- Pas d'adresse e-mail, pas de diagnostics.
- **Ce qui fonde Product Interaction**, dans les tables du serveur :
  - pour le jeu lui-même : les « déjà vu » (`vu`), l'heure d'ouverture de Répondre pour la réponse en retard (`repondre_ouvert`), la reprise de la révélation (`reprise_revelation`), la manche validée (`manche.validee`) et le verrou d'un message par soir (`envoi`) ;
  - pour les mesures : le verrou « Le Cercle ouvert pendant Deviner » (`manche.cercle_regarde`) et la réception du message, gardée 7 jours (`envoi.recu_a`).
- **L'extension** porte les mêmes finalités, par arbitrage de l'équipe. À la lettre du code, son seul envoi sert la mesure. Cela ne change rien à la fiche : Apple montre l'ensemble de l'application.
- **Deux ajouts à prévoir** :
  - « Analytics » sur Sensitive Info, le jour où `COMPTES_DE_REGLAGE` s'allume ;
  - « Analytics » sur Gameplay Content, le jour où les mesures de justesse sont écrites (`ajouterMesure`, que rien n'appelle aujourd'hui).

---

## 6. Les captures

Les quatre captures font 1290 × 2796, en PNG RVB sans transparence. Elles sont faites dans Chromium, avec le harnais des tests, sans base. **Tout y est inventé** : les proches Lucie, Camille, Hugo, Inès et Paul, le cercle « Famille », les textes. Le lot du jeu n'a jamais été ouvert.

| Fichier | Ce qu'elle montre |
|---|---|
| `1-question-du-jour.png` | Répondre : « Des places pour les vélos dans les trains », en trois lignes ; « Favorable » choisi |
| `2-deviner.png` | Deviner, sur le texte de la veille : Inès et Paul posés, une carte libre |
| `3-revelation-18h.png` | la révélation, en palette du soir : une carte retournée, qui c'était, et le verdict du pari |
| `4-le-cercle.png` | Le Cercle « Famille », ses visages et ses curseurs |

Une cinquième capture, l'attente du rendez-vous de 18h, a été écartée : les deux tiers de l'écran étaient vides. Pour refaire les captures après les mots d'UX (2 minutes) : `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers node outils/captures-app-store.ts ../docs/etape-6/sortie/captures`, lancé dans `jeu/`.

**Ce qui pourrait gêner Apple.**
- **Règle 2.3.3** : elle demande des captures de l'application en usage, pas un écran-titre ni de l'art. C'est respecté.
- **Règle 2.3.7, des métadonnées exactes** :
  - un texte inventé apparaît sous l'étiquette « UN VRAI TEXTE DE L'ASSEMBLÉE NATIONALE ». Risque faible, mais réel. Parade : le remplacer, avant l'envoi à Apple, par un vrai texte du jour déjà révélé, que le porteur aura déjà joué ;
  - aucun nom de député ni de candidat n'apparaît (Juridique, partie 6).
- **Pas de barre d'état** en haut. C'est sans gravité, et courant.

---

## 7. Pour Back-end (à relayer)

**A3, la page d'invitation vers l'App Store.** Le fichier est à Back-end (`src/serveur/pages.ts`, `principal.ts`, `config.ts`).
- Un réglage facultatif `LIEN_APP_STORE`, de forme `^https://apps\.apple\.com/app/id[0-9]{6,12}$`. Le numéro est l'« Apple ID » de la fiche, lu dans App Store Connect › Informations sur l'app. S'il manque, le serveur le signale par son nom au démarrage, sans refuser de démarrer.
- Retirer les étapes TestFlight : `TESTFLIGHT_DANS_L_APP_STORE`, `LIEN_TESTFLIGHT`, `FORME_LIEN_TESTFLIGHT`, et le bouton « TestFlight ».
- Les mots de `sansApplication` deviennent : `titre`, `installer`, `boutonInstaller`, `revenir`. Il faut aussi une phrase de repli, quand le réglage est vide : « cherche Elenchos dans l'App Store », sans bouton. UX écrit les mots.
- Facultatif : la bannière d'Apple, `<meta name="apple-itunes-app" content="app-id=<numéro>">`, sur la page d'invitation. Elle propose d'installer ou d'ouvrir l'application.
- À mettre à jour en même temps : les tests, `DECISIONS-TECHNIQUES.md` 1.17 et le guide, partie 3.
- Le refus sur les navigateurs autres que l'iPhone reste sur cette page.

**Autres points.**
- Une ligne de contact sur la page `/` (mots d'UX). Elle permettrait de donner `https://<adresse>/` comme adresse d'assistance. Aujourd'hui, seule `/confidentialite` montre un contact.
- `src/contrat.ts:1019` dit que l'application compte `ipad` « sur un iPad ou un Mac ». C'est maintenant le Mac seul.
- La suspension de la règle des heures dans `garde-horaires.ts` (D-075) : ces fichiers sont modifiés en ce moment par Back-end, et je ne les ai pas relus.

---

## 8. Pour le porteur, chez Apple, en plus de la partie 1 du guide

1. Vérifier que l'identifiant de l'application porte bien ses trois fonctions (1.2) : Push Notifications, Sign In with Apple, Associated Domains. Celui de l'extension n'en porte aucune.
2. Dans la fiche : décocher le Mac et l'Apple Vision Pro, déclarer le statut de commerçant (DSA), remplir les questionnaires. La liste est dans `fiche-app-store-technique.md`.
3. **TestFlight, avec deux comptes Apple.** L'iPhone est sur l'adresse professionnelle, le compte développeur sur l'adresse personnelle. Le plus simple (de mémoire) : Réglages › votre nom › **Contenu multimédia et achats** › se déconnecter, puis se connecter avec l'identifiant personnel. iCloud, la messagerie et les photos restent sur le compte professionnel ; TestFlight suit le compte des achats. Ensuite, ouvrir l'invitation de TestFlight sur l'iPhone.
   - Si l'iPhone est géré par l'employeur et refuse ce changement, le repli est un groupe de testeurs externes, avec un lien public. Il s'ouvre avec n'importe quel compte Apple, mais demande une relecture d'Apple, souvent de moins d'un jour (de mémoire).
4. Si l'on doit passer à la signature `automatique` : inscrire l'iPhone au compte développeur, avec son identifiant d'appareil.

---

## 9. Vérification

La commande complète a été lancée le 21 décembre 2026, après mes changements :
- `tsc` (serveur) : OK ;
- `tsc` (interface) : OK ;
- `npm run -s controle` : OK ;
- `IGNORER_HORAIRES=oui npm test` : **812 tests, 800 réussis, 12 en échec**.

Les 12 échecs sont tous du côté du serveur, dans des fichiers que Back-end modifie en ce moment :
- `tests/socle/revelation.test.ts` : le total de la semaine dans la révélation (attendu 2, reçu 0). C'est la correction B2 en cours, dans `routes/revelation.ts` ;
- `tests/socle/textes.test.ts` : deux contrôles de l'import, en modes « roles » et « repli ». Ils touchent `controles-textes.ts`, modifié.

Aucun ne passe par mes fichiers. Les tests de l'interface et du navigateur passent tous, ceux de l'iPad compris. Les deux workflows sont lus sans erreur, et chaque script y passe `bash -n`.

---

## 10. Décisions touchées, doutes

- **D-054** : « iPhone seulement » tient au sens de l'équipe (pas d'Android, pas de version iPad). Mais **sur iPad, le jeu se joue** : c'est un changement de ce que l'iPad montrait, décidé par l'équipe le 21 décembre. **À dire au porteur.**
- **D-043 et D-054** (heures, feu vert la veille) : suspendues dans le workflow, comme D-075 le décide.
- **A1 reste le plus gros risque de refus à la relecture.** Sans invitation, personne ne peut commencer, et l'accueil dit encore « Pendant le test, on entre seulement par invitation ». Le lien de relecture évite le blocage pour le relecteur, pas pour le public. C'est une décision de produit, hors de cette mission.
- La relecture d'Apple ne voit pas de révélation avant 18h, heure de Paris. Les notes de Juridique le disent.
- **Jamais vu** : l'IPA signée, l'application sur un vrai iPad, un Mac ou un Vision Pro, ni la signature gérée par Apple sans Mac. Le premier lancement sans envoi le dira.
- Les manifestes de Capacitor et de Cordova sont supposés présents dans les bibliothèques compilées. L'IPA le vérifie ; s'ils manquaient, Apple enverrait un avertissement (ITMS-91061), qui bloquerait l'envoi.
