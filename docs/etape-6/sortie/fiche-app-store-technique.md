# La fiche App Store d'Elenchos : la part technique

*21 décembre 2026. Front-end. Application de D-075 (l'App Store dans la semaine). Relu le 21 décembre 2026 par Cohérence (`docs/etape-6/rapports/sortie-coherence-finale.md`, compatible avec réserves) et par le Vérificateur (`sortie-verification-finale.md`, OK avec corrections) ; corrections appliquées le même soir, sans seconde relecture. La ligne des captures (partie 4), et la partie 2 de la fiche des textes, ont été modifiées ensuite par Front-end (`docs/etape-6/rapports/captures-legendes.md`), puis relues le 22 décembre 2026 par Cohérence (`google-captures-coherence.md`, compatible avec réserves) et par le Vérificateur (`google-captures-verification.md` : captures 1 à 3 à reprendre ; capture 4, légendes et mise en page OK). Le pari de la capture 3 est corrigé ; les captures 1 à 3 restent à refaire avant l'envoi (partie 4). Cohérence : les passes du 21 décembre après-midi au 22 décembre au matin sont nulles (D-071, `rapports/ecart-modeles-22-decembre.md`) ; relecture officielle du 22 décembre 2026 (`rapports/guides-coherence-d071.md`), compatible avec réserves, corrections appliquées. Partie 5, point 4, réaligné le 23 décembre 2026 au soir : la vidéo se filme avec un compte de passage créé avec Google, sans effacer votre compte (par délégation, D-102 point 1 ; `rapports/pere-plus-tot-video-sans-effacer.md`). Modifie D-098 point 1 pour la vidéo. Relu par Cohérence le 23 décembre au soir (`rapports/video-apple-sans-effacer-coherence.md`, compatible avec réserves) ; corrections appliquées le même soir (en-tête, pièce jointe de la partie 4) ; relu par le Vérificateur le 23 décembre au soir (`rapports/guides-sans-effacer-verificateur.md`, OK avec corrections).*

*Mis à jour le 26 décembre 2026 par Juridique, pour le jeu complet (D-110 point 1 ; `chemin-app-store.md`, 3.6) : la ligne des captures (partie 4 : les quatre se refont sur la version 25, avec les règles de la fiche des textes, 2.1), la ligne de la description (partie 4), et la partie 5, point 4, alignée sur le guide 3.2 à 3.7 (D-143 : « Quitter », puis « Tout effacer » depuis « Nomme ton cercle » ; les trois lignes lues avant). Par délégation (D-102 point 1). Corrigé le même jour d'après Cohérence (`rapports/fiche-et-boite-contact-coherence.md`, écarts 6 f et 8) : les trois « à ratifier » de D-079 et D-077, ratifiés par D-083 point 1 ; la preuve « Aucun compte Elenchos » en partie 5, point 4. À relire par le Vérificateur.*

**Ce que c'est.** La liste de tous les champs que vous remplirez dans App Store Connect pour la première version, dans l'ordre des pages d'Apple. Pour chaque champ, une des trois réponses :
- **une valeur**, quand elle est technique : à taper telle quelle ;
- **« Juridique »** ou **« UX »** : le texte vient de ces agents (le fichier est cité). Les réponses de Juridique sont dans `docs/etape-6/sortie/juridique.md` ;
- **« Vous »** : vos coordonnées, ou un choix qui vous revient.

**Où.** App Store Connect › **Apps** › **Elenchos**. La fiche existe depuis l'étape 1.8 du pas-à-pas (`docs/etape-6/pas-a-pas-etape1.md`).

**Les sources.** « De mémoire » : non revérifié ce jour sur une page d'Apple, car cette session n'y a pas accès. Tout le reste vient du code du dépôt.

---

## 1. Informations sur l'app (« App Information »)

| Champ | Réponse | Pourquoi, ou d'où |
|---|---|---|
| **Nom** (« Name », 30 signes au plus) | `Elenchos` | Déjà posé en 1.8. Si Apple a imposé `Elenchos – le jeu`, gardez-le. |
| **Sous-titre** (« Subtitle », 30 signes au plus) | UX | — |
| **Bundle ID** | `io.github.ppcrepin.elenchos` | Fixé en 1.2. Il ne change plus. |
| **SKU** | `elenchos-1` | Posé en 1.8. Jamais montré. |
| **Identifiant Apple** (« Apple ID », une suite de chiffres) | **à lire, pas à taper** | Il donne l'adresse de la fiche : `https://apps.apple.com/app/id<ce numéro>`. **Envoyez-le à l'équipe** : la page d'invitation en a besoin pour envoyer vers l'App Store (rapport `sortie-iphone.md`, partie A3). |
| **Langue principale** | French (France) | Posé en 1.8. |
| **Catégorie** | **Games**, sous-catégories **Trivia** et **Board** (choix de l'équipe, D-079 point 1, ratifié par D-083 point 1) | Une seule proposition, celle du Vérificateur : « Family » va mal avec la note 16+. Choisir « Games » n'oblige à rien d'autre (pas de Game Center). |
| **Droits sur le contenu** (« Content Rights ») | Juridique, partie 4.5 | Réponse attendue : « Yes », puis « I have the necessary rights ». |
| **Classement par âge** (« Age Rating ») | Juridique, partie 4.2 : **16+** | 16+ (D-076, point 1). |
| **Contrat de licence** (« License Agreement ») | Juridique | Par défaut, le contrat standard d'Apple. |
| **Chiffrement** | rien à remplir | `Info.plist` porte `ITSAppUsesNonExemptEncryption = false` : Apple ne pose pas la question. Si elle est posée quand même : Juridique, partie 4.4. |

---

## 2. Prix et disponibilité (« Pricing and Availability »)

| Champ | Réponse | Pourquoi, ou d'où |
|---|---|---|
| **Prix** | **0 € (« Free »)** | Aucun achat, aucune publicité (D-042). |
| **Pays** | **France seulement** pour la 1.0 | La ligne d'âge de « Qui, durée, droits » (« Dès 15 ans, tu peux donner ton accord sans tes parents ») n'est vraie qu'en droit français. Arbitrage de l'équipe (D-077, point 10), ratifié par D-083 point 1. Techniquement, le jeu marche partout : l'heure de 18h est celle de Paris, calculée par le serveur. |
| **Précommande** | Non | — |
| **Apps pour iPhone et iPad sur Mac à puce Apple** | **décocher** | Sur un Mac, l'application montre l'écran « Elenchos se joue sur iPhone » (N2). Un joueur sur Mac la téléchargerait pour ne rien pouvoir faire. |
| **Apple Vision Pro** | **décocher** | Le code ne le refuse pas : l'application s'y croirait sur un iPhone ou un iPad. Mais rien n'y a jamais été essayé, et rien ne pourra l'être avant la sortie. |
| **Méthode de distribution** | Publique | — |
| **Statut de commerçant dans l'Union** (DSA) | « not a trader », décidé (D-076, point 3) | Il se déclare dans App Store Connect › **Business** (de mémoire). **Sans lui, Apple ne distribue pas l'application dans l'Union**, donc pas en France (de mémoire, règle en vigueur depuis février 2025). |

L'iPad, lui, reste coché d'office : une application pour iPhone s'installe aussi sur un iPad, en mode compatibilité. Le jeu s'y joue comme sur l'iPhone (arbitrage de l'équipe, D-077 point 2, ratifié par D-083 point 1 ; règle 2.4.1 d'Apple). Il n'y a rien à cocher pour cela, et **aucune capture d'iPad n'est demandée**.

---

## 3. Confidentialité de l'app (« App Privacy »)

| Champ | Réponse | Pourquoi, ou d'où |
|---|---|---|
| **URL de la politique de confidentialité** | `https://<adresse du serveur>/confidentialite` | Aujourd'hui, l'adresse de Scalingo : `https://<nom>.osc-fr1.scalingo.io/confidentialite`. Deux conditions avant la soumission : (1) les trois réglages `RESPONSABLE`, `RESPONSABLE_PRENOM` et `RESPONSABLE_CONTACT` sont posés chez Scalingo, sinon la page répond « Service indisponible » (revue du code, M2) ; (2) elle porte le texte public de Juridique (partie 2.1), avec les lignes de D-163 (la base ouverte si la loi l'exige, le journal de l'hébergeur) et, à la fin, version Chrome allumée, la partie « Si tu joues dans un navigateur » (D-175) (texte public : partie 2.1), et non plus celui du test. |
| **URL des choix de confidentialité** | vide | Facultatif. |
| **« Do you collect data from this app? »** | **Yes** | Juridique, partie 4.1. |
| **Les types de données** | le tableau ci-dessous | Le même que les deux manifestes de l'application. **Qui change l'un change l'autre.** |

**La liste finale.** Les trois sources disent la même chose : Juridique (partie 4.1), cette fiche, et les manifestes `jeu/ios/App/App/PrivacyInfo.xcprivacy` et `jeu/ios/App/Reception/PrivacyInfo.xcprivacy`. Elle a été vérifiée dans le code du serveur le 21 décembre 2026.

| Type chez Apple | Finalités à cocher | Liée à la personne | Pistage |
|---|---|---|---|
| Sensitive Info | App Functionality | Oui | Non |
| User Content › Gameplay Content | App Functionality | Oui | Non |
| Identifiers › User ID | App Functionality | Oui | Non |
| Identifiers › Device ID | App Functionality | Oui | Non |
| Usage Data › Product Interaction | App Functionality, Analytics | Oui | Non |

- **Rien d'autre** : ni adresse e-mail (la connexion par e-mail est éteinte), ni diagnostics, ni localisation, ni contacts.
- **« Data Used to Track You »** : aucune.
- **Deux ajouts à prévoir plus tard**, à faire dans la fiche et dans le manifeste le même jour :
  - « Analytics » sur Sensitive Info, le jour où la part de « aucune » ou les comptes de réglage s'allument (`COMPTES_DE_REGLAGE`, `jeu/src/base/totaux.ts`) ;
  - « Analytics » sur Gameplay Content, le jour où les mesures de justesse sont écrites (`ajouterMesure`, que rien n'appelle aujourd'hui).

---

## 4. La version 1.0 (onglet « App Store », « 1.0 Prepare for Submission »)

| Champ | Réponse | Pourquoi, ou d'où |
|---|---|---|
| **Captures, iPhone 6,9 pouces** | **Prêtes à envoyer.** Vérifiées le 28 décembre sur la version en ligne (`ff139639`) : identiques à l'octet près (D-190 point 5). Faites le 26 décembre sur le jeu complet, avec de vrais textes déjà révélés (Contenu les propose, Juridique vérifie qu'ils suivent les règles de la fiche des textes, 2.1) ; la capture 1 refaite le 27 décembre avec les mots sans « l'Assemblée » (D-180, D-183 point 1) : l'étiquette « Une vraie proposition · auteur masqué » et la légende « Chaque jour, une vraie proposition politique. » (`rapports/captures-d180-frontend.md`, bonne pour partir : `rapports/captures-d180-da.md`) ; si la version du lundi partait sans ces mots, l'ancienne capture 1 reviendrait (D-180 point 5). Les captures 2 à 4 n'ont pas changé ; Répondre se fait en trois écrans, et le portrait est dans la version 1.0 (D-110 point 1) ; la petite ligne de la légende 1 devient « Tu donnes ton avis. », parce que l'écran du texte ne montre pas la raison (UX). Ni le portrait ni Le Cercle ne sont montrés dans la version 1.0, choix de la Direction artistique, à revoir après le 2 mai 2027 (fiche des textes, 2.2). Les écrans sont pris à la taille d'un iPhone 8 Plus (414 × 736 points), puis posés sur l'image du plus grand iPhone : moins de vide, un texte plus lisible, la même application (`rapports/captures-jeu-complet-da.md`, partie 3). Ensuite : les 4 fichiers de `docs/etape-6/sortie/captures/`, dans l'ordre de leur numéro (pas le sous-dossier `ecrans/` : les mêmes écrans, sans légende) | 1290 × 2796 pixels, PNG sans transparence, légende posée sur l'image (fiche des textes, partie 2). Ce format est accepté pour l'emplacement de 6,9 pouces (de mémoire). App Store Connect refuse sur-le-champ une taille qu'il n'accepte pas : vous le sauriez tout de suite. Les autres tailles d'iPhone sont tirées de celles-ci par Apple. |
| **Captures d'iPad** | aucune | L'application est pour iPhone seulement (`TARGETED_DEVICE_FAMILY = 1`). |
| **Aperçus vidéo** | aucun | — |
| **Texte promotionnel** (170 signes) | UX | — |
| **Description** (4 000 signes) | UX | Avec la phrase de Juridique (partie 4.5) : « Elenchos n'est pas lié à l'Assemblée nationale. » Et, depuis le 26 décembre, la ligne du portrait et Le Fidèle avec les mots du jeu (fiche des textes, « Description »). |
| **Mots-clés** (100 signes) | UX | — |
| **URL d'assistance** (« Support URL », obligatoire) | `https://<adresse du serveur>/confidentialite` | Apple demande une page où l'on trouve un moyen de contact. `/confidentialite` en montre un (`RESPONSABLE_CONTACT`), comme la page d'accueil `/` depuis le 21 décembre. On garde `/confidentialite`, que Juridique donne aussi (4.5). |
| **URL marketing** | vide | Facultatif. |
| **Version** | `1.0` | Elle doit être celle de l'application (`MARKETING_VERSION`). La fabrication le vérifie. |
| **Copyright** | `2026 Prénom Nom` | Vos prénom et nom, tels que sur votre compte développeur. L'année, puis le titulaire, sans le signe ©. |
| **Fabrication** (« Build ») | `1.0 (N)` | N est le numéro du lancement GitHub, écrit dans le message de réussite de la fabrication (« numéro de fabrication N »). Elle apparaît ici 10 à 30 minutes après l'envoi, une fois traitée par Apple (de mémoire). |
| **Game Center** | Non | — |
| **Publication de la version** (« Version Release ») | **Manuelle** (« Manually release this version ») | Une fois acceptée, la version attend votre geste. Vous choisissez le moment : serveur en ligne, réglages vérifiés, et jamais vers 17h55. |
| **Étiquettes d'accessibilité** | UX | Facultatives pour l'instant (de mémoire). À laisser vides pour la 1.0. |

### Informations pour la relecture (« App Review Information »)

| Champ | Réponse | Pourquoi, ou d'où |
|---|---|---|
| **Connexion obligatoire** (« Sign-in required ») | **décocher** | Il n'existe pas de compte de démonstration à donner : le relecteur crée le sien avec « Se connecter avec Apple », après le lien de relecture. Les notes l'expliquent. Juridique (partie 5) dit la même chose, de mémoire. |
| **Contact** (prénom, nom, téléphone, e-mail) | Vous | Vu d'Apple seul. |
| **Notes** | Juridique, partie 5 | Le lien `{REVIEW_LINK}` est fabriqué chez l'hébergeur par `node outils/lien-relecture.ts`. Il s'affiche une seule fois, est valable 30 jours et sert plusieurs fois. Back-end donne la commande exacte chez Scalingo (`pas-a-pas-app-store.md`, partie 2). La phrase de Juridique sur l'iPad reste. Elle suppose un essai sur un vrai iPad avant l'envoi (Juridique, partie 5). |
| **Pièce jointe** | **les quatre vidéos**, si la page le permet (le parcours en deux parties, la révélation, puis « Quitter » et « Tout effacer ») | Faites par vous (partie 5, point 4 ; `pas-a-pas-app-store.md`, 3.3 à 3.5, réunies en 3.8). Elles montrent au relecteur le parcours entier, révélation comprise (règle 2.1), et la suppression du compte (règle 5.1.1(v) ; D-143). Si Apple n'en accepte qu'une partie : `pas-a-pas-app-store.md`, 4.5 i. |

---

## 5. Ce qui doit être vrai avant « Soumettre pour relecture »

Apple relit l'application **branchée sur le vrai serveur**. S'il ne répond pas, la relecture échoue. Avant de soumettre :

1. Le serveur est en ligne, à l'adresse écrite dans `jeu/ios/adresse-serveur.txt` au moment de la fabrication.
2. `https://<adresse>/confidentialite` s'ouvre, avec le texte public de Juridique, les lignes de D-163 et, à la fin, version Chrome allumée, la partie « Si tu joues dans un navigateur » (D-175). Elle ne change plus jusqu'à la réponse d'Apple.
   - **2 bis.** Chez Scalingo, Settings › Public Routing : l'option des journaux du routeur est éteinte. Si elle est allumée, arrêtez-vous et écrivez-nous seulement : « Les journaux du routeur sont allumés. », sans capture. Si vous ne trouvez pas l'option, arrêtez-vous aussi, et écrivez-nous seulement : « Je ne trouve pas l'option. » (D-182 point 2 ; D-163 ; Juridique, `etape-6/rapports/notes-relecteur-page-lundi-juridique.md`, C3).
3. Un lien d'invitation, touché depuis Notes sur un iPhone qui a l'application, ouvre bien l'application. Cela prouve que le fichier d'association `/.well-known/apple-app-site-association` est servi.
4. Le lien de relecture est fabriqué et collé dans les notes. Le jour de la vidéo, avant 17h : répondez dans votre compte, puis Moi › ⚙ Réglages › Me déconnecter, sans rien effacer. Lancez l'enregistrement de l'écran, touchez le lien de relecture depuis Notes, et jouez la carte, les trois textes, puis l'écran du compte. Arrêtez l'enregistrement. Créez le compte de la vidéo avec **Continuer avec Google**, jamais avec Apple. Relancez l'enregistrement pour Deviner, Répondre, puis le portrait de Camille dans Le Cercle. À partir de 18h30, enregistrez la révélation. Puis filmez « Quitter », et « Tout effacer » depuis « Nomme ton cercle », sur ce compte seul : **avant, lisez trois lignes dans Moi › ⚙ Réglages, « Pseudo » qui montre le pseudo de la vidéo, « Connexion : Google », et la ligne des cercles, qui dit Cercle de démonstration, rien d'autre**. Puis la preuve, sans filmer : « J'ai déjà un compte » › « Continuer avec Google » doit dire « Aucun compte Elenchos n'est lié à ce compte Google. » (guide, 3.5, geste 9). Revenez enfin dans votre compte par « J'ai déjà un compte » › « Se connecter avec Apple ». Les quatre vidéos (le parcours en deux parties, la révélation, puis « Quitter » et « Tout effacer ») se joignent aux notes, si la page le permet. Gestes détaillés : pas-à-pas App Store, partie 3.
   - Pourquoi vous déconnecter : le lien de relecture ne s'ouvre pas sur un téléphone où un compte est connecté ; il répondrait « Ce lien ne marche pas ».
   - Pourquoi Google : sur cet iPhone, Apple donne toujours l'identité de votre vrai compte, et vous y ramènerait. L'enregistrement est arrêté pendant la page de Google, qui montrerait votre adresse Gmail.
   - Votre compte, votre cercle et vos réponses ne sont pas touchés. Votre père peut donc être entré avant la vidéo.
   - Ce que ce passage ne vérifie plus : « Tout effacer » contre le vrai Apple (règle 5.1.1 (v)). Le relecteur sera le premier à le faire avec un compte Apple. Si le retrait chez Apple échoue, l'effacement est fait quand même, et l'écran dit comment retirer Elenchos à la main.
   - Si vous avez un iPad sous la main, refaites-y le même parcours une fois, sans le filmer : touchez « Continuer avec Apple » pour voir sa fenêtre s'ouvrir, fermez-la sans confirmer, puis passez par Google. Là, ne touchez pas « Quitter ». **Même lecture des trois lignes avant « Tout effacer »** (guide, 3.6).
5. `COMPTE_PORTEUR` est retiré chez Scalingo (revue du code, I3).
6. Le statut de commerçant (DSA) est déclaré.
7. La fabrication choisie dans « Build » est celle que vous avez essayée dans TestFlight.

Le relecteur ne verra la révélation qu'après 18h, heure de Paris (9h du matin en Californie, en hiver). Les notes de Juridique le disent.
