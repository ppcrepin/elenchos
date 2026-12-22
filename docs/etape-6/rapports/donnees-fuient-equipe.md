# « Si les données fuient » : pour l'équipe, 22 décembre 2026

*Juridique, avec Back-end. Sorti de `sortie/si-les-donnees-fuient.md` (correction 12 du Vérificateur) : ce qui ne demande rien au porteur. Rapports appliqués : `rapports/donnees-fuient-verification.md` (Vérificateur, corrections 1 à 12), `rapports/donnees-fuient-secret-session.md` (Back-end, partie 4), `rapports/testflight-proches-coherence-2.md` (Cohérence, partie B, B1 à B9 et le ▲ manquant).*

## 1. Ce qui manque dans le code

Juridique recommande le premier point avant l'envoi à Apple, sans en faire un blocage. Construit dans la 1.0, il toucherait D-075, point 1 (contenu et date de la 1.0), et D-014 (un élément d'écran absent des maquettes) (Cohérence B5) : à présenter au porteur avant d'écrire une ligne.
- **Un avis aux joueurs**, réglable chez Scalingo (par exemple `AVIS_AUX_JOUEURS`), affiché à l'ouverture et porté par le message de 18h, sans nouvelle version. Aujourd'hui, ce message est une liste fermée de six textes (P-05), et les écrans sont dans l'application.
- **Un mode maintenance** (par exemple `MODE_MAINTENANCE`) : « fermé pour un incident », sans toucher la base, avec l'avis. La seule coupure actuelle, 0 conteneur, ne dit rien aux joueurs, et son texte, « Réessaie dans quelques minutes. » (`jeu/public/textes/commun.js`, l. 83), trompe si la coupure dure (Vérificateur, correction 11).
- **Une seule clé neuve** : un moyen, pour le porteur seul, de tirer `SECRET_SESSION`. `/preparer` tire les trois clés ensemble, et seulement quand toutes manquent.
- **Une graine de tirage par jour** (Back-end, partie 3) : tirée au hasard, gardée en base jusqu'à ce que les titres soient figés, sans lien avec aucune clé. Elle lèverait les créneaux à éviter pour `SECRET_SESSION`. Une clé de tirage séparée ne suffirait pas : elle fuirait avec les autres réglages.
- **Un outil de rechiffrement**, pour pouvoir changer un jour `CLE_REPONSES` et `CLE_IDENTITES`.

## 2. À faire, hors texte

- **Essayer une fois la coupure** (Vérificateur, correction 13) : avant le premier proche invité (5.6, geste 12), et en tout cas avant l'envoi à l'App Store, `web` à 0 conteneur, puis réouverture à 1, sur l'« allez-y » écrit du porteur (D-075). C'est lui qui fait les gestes, au tableau de bord ; l'équipe vérifie ensuite que le jeu répond. Jamais de 17h30 à 18h30 : un redémarrage pendant l'envoi du message de 18h peut en empêcher un de partir (Back-end, partie 3). Si les heures reviennent dès la première invitation, l'essai se fait avant elle.
- **Essayer le changement de `SECRET_SESSION`** (Back-end, limites) : sur un serveur d'essai, la changer à midi chez un joueur de deux cercles qui partagent un proche.
- **Pour l'orchestrateur** :
  - consigner les trois exceptions dans une entrée « Arbitré par l'équipe » du journal, pour qu'elles s'appliquent avant ratification (Cohérence B1) ;
  - le QCM de remise (Vérificateur, correction 14) ;
  - la ligne de la page dans `echeances.md`.

## 3. Décisions antérieures touchées (détail)

Propositions, à ratifier par le porteur :
- **Une fuite se traite à toute heure.** Exception à D-043, point 2, tel que l'appliquent aux réglages et aux redémarrages la partie 6 du guide et le pas-à-pas App Store (5.3 et liste « jamais »). D-043, point 2, vise les mises en ligne (guide, « Cinq mots ») : couper et changer un réglage relèvent de ces deux listes (Cohérence B3). La règle revient à la sortie (D-075, point 2), ou dès la première invitation si la question 3 du 22 décembre reçoit « Oui, et les heures reviennent ». L'exception vaut aussi pendant une relecture d'Apple, au risque d'un refus (D-075).
- **Un message de 18h exceptionnel**, pour tenir l'art. 34 : l'article oblige à informer les joueurs, pas à passer par ce message (Cohérence B4). Juridique propose qu'il parte un soir à 18h, à la place du message du jour : il touche alors D-014 (texte fixé), E1, D-077, point 3 (un soir sans texte, aucun message ne part) et P-05 (liste fermée, un texte neuf ne part pas sans son test), mais pas le message unique (§2). Parti à une autre heure, ou en plus, il toucherait aussi §2. Sa mise en ligne n'est pas une exception : elle suit D-043, point 2, et D-054 tels qu'ils valent ce jour-là (Cohérence B2 ; `garde-horaires.ts` refuse alors toute installation de 15h à 19h et le dimanche, et `IGNORER_HORAIRES` est refusé chez Scalingo).
- **0 conteneur pour couper** : exception au guide, 3.6.
- **`SECRET_SESSION` changée en journée** : un proche commun à deux cercles peut être proposé dans les deux ce jour-là, ce qui enfreint R8 (D-030 ; D-065, point 1) (Back-end). C'est dit, pas décidé ; le créneau de 19h à 20h le limite.
- **L'avis aux joueurs dans la 1.0** : D-075, point 1, et D-014 (partie 1).

Appliquées sans changement : D-048 et D-052, point 3 (les mots permis, liste complétée de « pas de base », Cohérence B8) ; D-063 (le coût de la commande qui refait le lien du relecteur est dit avant, Cohérence B6) ; D-076, points 2 et 4 (le contact n'est écrit nulle part) ; D-077, point 7. D-056 et D-075 tiennent (pas de frais d'avocat) : la question revient en cas de vraie fuite.

## 4. Limites

- Confiance élevée sur les articles 33 et 34 : cités de mémoire, textes stables depuis 2018. Le « risque élevé » est un choix de prudence, appuyé sur les lignes directrices 9/2022 du CEPD, pas sur la lettre de l'art. 34.1.
- Non vérifié ▲ :
  - l'adresse du service de la CNIL (`cnil.fr` bloqué ici) ;
  - les écrans de Scalingo, et l'utilisateur protégé de la base (résumé d'une recherche, page non ouverte) ;
  - ce que Scalingo garde de ses journaux, et combien de temps (les journaux du routeur sont désactivés, guide 3.6) ;
  - ce qu'exige le contrat d'Apple ;
  - l'effet d'un certificat révoqué, et l'arrêt de `ENVOI_MOT_DE_PASSE` par un nouveau mot de passe Apple (de mémoire) ;
  - le texte promotionnel de l'App Store ;
  - l'application GitHub de l'équipe ;
  - le coût de la commande qui refait le lien du relecteur ;
  - que le message exceptionnel puisse donner une adresse que l'application ouvre.
- Vérifié depuis la relecture : les verdicts et les visages posés sont en clair dans la base (`jeu/src/base/migrations/0001-tables.sql`, l. 256 à 269), comme le dit la partie 4.
- `SECRET_SESSION`, d'après Back-end (code lu, sans essai) : deux points restent incertains ▲, ce qu'affiche l'application quand un pari est posé sur un visage qui n'est plus proposé, et le chevauchement possible des deux clés pendant quelques secondes au redémarrage. Si la voie e-mail est allumée un jour (`VOIE_EMAIL`), `SECRET_SESSION` et une copie de la base suffiraient à retrouver un code e-mail encore valable : il faudrait alors la changer sans attendre, et la page devrait le dire.
- Jamais essayé : couper à 0 conteneur, puis rouvrir (partie 2).
- À tester avec de vraies personnes : le message aux joueurs est-il compris, sans affoler ni rassurer à tort ?

## 5. Ce qui a changé dans la page

- **Vérificateur** : 1 (couper n'arrête pas la base ; Scalingo d'abord) ; 2 (noter avant de retirer) ; 3 (prévenir les joueurs dès la notification à la CNIL, ce qui lève la contradiction avec le registre seul) ; 4 et 5 (statut « à ratifier » là où le porteur lit) ; 6 (heure choisie avec l'équipe, effet confirmé par Back-end) ; 7 (« erreur » et son code) ; 8 à 11 ; 12 (cette partie sortie, deux lignes en bas). La partie 1 est réduite (partie 6 du rapport), et l'en-tête dit que la demi-page est devenue une page d'urgence et deux de référence.
- **Back-end** : la cellule « Ce qui casse » de `SECRET_SESSION` (« sans rien perdre » était faux pour un invité pas encore inscrit).
- **Cohérence** : B1 à B9, et le ▲ sur `ENVOI_MOT_DE_PASSE`. Fusions : Vérificateur 5 avec B1 et B3 (ouverture de la partie 2) ; Vérificateur 4 avec B2 et B4 (« Par où », point 2) ; Vérificateur 6 avec Back-end et B6 (`SECRET_SESSION`). Les tournures valent pour les trois réponses possibles à la question 3 du 22 décembre.
