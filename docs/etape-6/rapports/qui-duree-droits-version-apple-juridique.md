<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les lignes « Qui, durée, droits » et la version envoyée à Apple : l'avis de Juridique

Relecture seule, rien n'a été écrit. Deux pages d'Apple ont été relues aujourd'hui (26 décembre 2026) ; le reste du droit est cité de mémoire.

## 1. Faut-il ces lignes dans la version envoyée à Apple ? Oui

**Verdict : oui, pour la version que le public installera.** C'est bloquant pour l'ouverture au public, pas pour TestFlight.

Deux raisons.

- **La version envoyée à Apple est celle du public, et la ligne 321 y est une promesse.** L'ancienne dit : « La base n'est ouverte que pour réparer une panne, ou pour une demande de ta part ». Le porteur a décidé de la corriger (D-163 point 1). Publier une version neuve avec une promesse qu'on sait incomplète, sur des opinions politiques, est contraire à l'exigence d'information exacte (RGPD, art. 5.1.a, 12 et 13, de mémoire). Mon avis précédent classait déjà cette ligne « bloquant avant l'ouverture au public » (`qui-duree-droits-scalingo-base-juridique.md`, partie 5).
- **La règle 5.1.1 (i) d'Apple** (relue aujourd'hui) demande la politique de confidentialité à deux endroits : dans le champ d'App Store Connect et dans l'application. Elle doit dire quelles données sont collectées et combien de temps elles sont gardées. Chez nous, ce sont deux copies du même texte. Si l'application part avec l'ancienne, le relecteur lit « probablement l'adresse internet et l'heure, car il ne décrit pas ce qu'elle contient » dans l'application, et une description précise sur la page. Apple n'exige pas par écrit que les deux soient identiques. Mais la fiche déclare « Sensitive Info », et le risque 5.1.1 (ix) est déjà classé élevé (`sortie-verification-finale.md`) : un écart sur la conservation est une prise inutile.

**Ce que cela précise dans mon avis précédent.** J'écrivais « on ne retarde pas l'envoi pour elles » pour les lignes 372, 348 et 347. Cela valait tant que le « oui » du porteur sur la ligne 321 manquait. Il est donné, et les quatre lignes sont posées. Le coût est une fabrication, pas une attente.

**L'ordre à tenir.**
1. Le serveur d'abord, avec la taille fixe : la ligne 372 c (« jamais ce qu'elle a répondu ») n'est vraie qu'avec elle (commentaire de `reglages.js`, l. 377-378).
2. Puis la fabrication de l'application, TestFlight, et l'envoi.
3. Rien ne change sur la page publique pendant la relecture d'Apple (règle rappelée par Back-end, risque 4).

**Seule exception acceptable.** Si la version 25 doit partir telle quelle pour une raison de calendrier : choisir la publication manuelle, et ne la publier qu'après une version suivante qui porte les lignes. C'est plus lourd que de refaire une fabrication ; je ne le recommande pas.

## 2. Le décalage de quelques jours chez les testeurs : pas un problème

- **Qualification.** L'ancienne ligne en dit moins, mais elle dit déjà l'essentiel : l'adresse internet, l'heure, un an, et que ni le joueur ni nous ne pouvons l'effacer. Elle n'est pas faussement rassurante sur ce point. La page publique, à jour, fait référence. Aucun accord n'est à redonner (D-163 point 1, confirmé partie 4 de mon avis précédent).
- **Risque.** Faible sur quelques jours, entre proches (D-056). Le seul vrai écart est la ligne 321 : il ne compte que si une demande légale arrive dans l'intervalle.
- **Geste : une ligne, une fois, pas plus.** Bonne pratique, pas obligation (je le disais déjà). Je recommande de l'envoyer quand la version iPhone arrive, pour que les testeurs voient ce qu'on leur annonce. Le champ « What to Test » de TestFlight convient, ou le canal habituel du porteur. Brouillon, à relire par UX : « La page "Qui, durée, droits" précise ce que garde l'hébergeur, et dit que la base peut aussi s'ouvrir si la loi nous y oblige. Rien ne change dans ce que le jeu fait de tes réponses. »
- **Si le décalage dépasse une semaine** : envoyer la ligne dès la mise en ligne du serveur, avec l'adresse de la page publique.
- Rien pendant l'intervalle : pas de bandeau, pas de message dans le jeu.

## 3. L'étiquette de confidentialité d'Apple : elle reste juste, à une vérification près

Je n'ai pas accès à App Store Connect. L'étiquette est décrite à trois endroits, qui doivent dire la même chose :
- `docs/etape-6/sortie/juridique.md`, partie 4.1 (la référence) ;
- `docs/etape-6/sortie/fiche-app-store-technique.md`, partie 3 ;
- `jeu/ios/App/App/PrivacyInfo.xcprivacy` (lu : cinq types, aucun pistage, conforme au tableau).

**Ce que dit Apple, relu aujourd'hui** (page « App privacy details ») :
- « collecter », c'est envoyer une donnée hors de l'appareil de façon que « you and/or your third-party partners » y aient accès plus longtemps que le temps de la demande ;
- les « third-party partners » sont les outils dont on a mis le code dans l'application ;
- « You collect and store IP address from your users » : déclarer le type selon l'usage (localisation, identifiant d'appareil, diagnostics) ;
- les réponses se changent à tout moment, sans nouvelle version.

**Ma lecture, ligne par ligne.**
- **L'adresse internet (372 b, 348).** C'est Scalingo qui la garde, pour son propre compte et par obligation légale. Scalingo n'est pas un « third-party partner » au sens d'Apple : aucun code de Scalingo n'est dans l'application. Notre programme ne la garde pas. La phrase de 4.1 (« L'adresse internet n'est pas déclarée… ») tient donc. Elle gagne à être complétée de ce que le journal contient.
- **Le nom de la demande et l'heure (372 c).** C'est du « Product Interaction », déjà déclaré et lié à la personne.
- **Le type d'appareil et les numéros de version.** Aucun type d'Apple ne s'impose.
- **« Si la loi nous y oblige » (321).** L'étiquette ne couvre pas les réquisitions. Sans effet.

**La vérification qui manque, à faire avant la fabrication.** Le porteur peut-il lire ce journal des demandes, avec les adresses internet, depuis son compte Scalingo ? Mon avis précédent établit que nous pouvons lire le journal de la base ; pour le journal des demandes, je ne l'ai pas trouvé dans l'audit de Back-end (`adresses-et-journaux-audit-backend.md`, recherche ciblée seulement).
- S'il ne le peut pas : rien à changer.
- S'il le peut : « you […] access it » est rempli à la lettre. Deux écoles. Ne rien déclarer, parce que nous n'en faisons aucun usage et qu'Apple classe l'adresse selon l'usage. Ou déclarer « Diagnostics › Other Diagnostic Data », lié, App Functionality. Je recommande la seconde : sur une application d'opinions politiques, déclarer trop coûte une ligne, déclarer trop peu coûte la confiance.
- Pourquoi avant la fabrication : la fiche se change sans version, mais le manifeste est embarqué, et « qui change l'un change l'autre ».

**Deux points voisins, hors du brief, à vérifier le jour de l'envoi.**
- 4.1 et le manifeste disent cinq types, sans adresse e-mail. `email-allumee-juridique.md` parle de six. Le manifeste doit suivre l'état réel de la connexion par e-mail ce jour-là.
- Les notes au relecteur (« Privacy and data », `fiche-app-store-textes.md`) : vérifier qu'aucune phrase ne reprend l'ancienne formule sur la trace de l'hébergeur. Je ne les ai pas relues.

## Décisions antérieures touchées

- **D-163 point 2** : répondu. Oui, dans la version envoyée à Apple.
- **Mon avis du 26 décembre, partie 5** (pas une décision) : précisé. « On ne retarde pas l'envoi » devient « une fabrication avant l'envoi ».
- **D-158 point 7** (l'étiquette, « à confirmer ») : confirmée sous réserve de la vérification ci-dessus. Reste ouvert tant qu'elle n'est pas faite.
- **D-075, D-102 point 2** : rappelées, non modifiées (l'« allez-y », pas pendant la relecture d'Apple).
- **D-079 point 2** : déjà modifiée par D-163 point 1. Rien de plus.

## Limites

- **Je ne suis pas avocat.** RGPD, art. 5.1.a, 12 et 13 : cités de mémoire. Les textes finaux vont aux avocats du porteur (D-158 points 6 et 9).
- **Les deux pages d'Apple** sont passées par l'outil de lecture, qui résume avec un modèle. Les citations sont à relire à l'œil avant tout usage devant Apple. La fin des règles de relecture (les 14 000 derniers signes) n'a pas été lue.
- **Apple ne dit rien des journaux d'un hébergeur.** Ma lecture de « third-party partners » est une interprétation. Elle n'a pas été confirmée par Apple.
- **Je n'ai pas vu la fiche réellement remplie dans App Store Connect.** Seul le porteur peut la comparer au tableau 4.1.
- **Risque de refus par Apple pour un écart entre les deux textes** : je l'estime faible, sans donnée pour le chiffrer. L'argument principal est le premier, pas celui-là.
- **La compression chez Scalingo n'est pas vérifiée** (Back-end, risque 3). La ligne 372 c en dépend dès la mise en ligne du serveur, sur la page publique comme dans l'application. Ce point n'est pas propre à Apple, mais il conditionne la vérité du texte.
- **J'ai supposé** que la version 25 est celle qui devait partir chez Apple, et qu'aucun envoi n'est en cours. Si une relecture est en cours, rien ne bouge avant la réponse d'Apple.
- **Lecture partielle.** Lu : ma définition, les deux rapports du brief, D-158, D-163, `reglages.js` (l. 300 à 409), 4.1 de `sortie/juridique.md`, la partie 3 de la fiche technique, le manifeste, la partie 4 et 5 de mon avis précédent. Non lus en entier : `decisions.md`, `projet.md`, `vision.md`. Rien ouvert sous `jeu/textes/` ni `docs/essai/`.
- **À tester avec de vraies personnes** : la ligne aux testeurs. La lisent-ils comme « rien ne change pour mes réponses », ou comme une alerte ?
