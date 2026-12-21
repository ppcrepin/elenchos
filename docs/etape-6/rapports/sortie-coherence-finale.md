# Relecture de Cohérence : la sortie publique sur l'App Store

*21 décembre 2026. Cohérence. Relu contre `docs/decisions.md` (jusqu'à D-077), `docs/projet.md`, `docs/produit.md`, `docs/vision.md` et `docs/onboarding.md`.*

## Verdict : compatible avec réserves

- **Rien de bloquant côté règles fixes.** Aucune ligne rouge du §9 n'est franchie. Les fichiers relus ne contiennent aucun nom de député, aucun sujet de texte du lot, aucun nom de modèle d'IA, aucune adresse de contact.
- **À corriger avant l'envoi à Apple : 10 écarts**, marqués **[avant l'envoi]**. Parmi eux, deux promesses publiques que la 1.0 ne tient pas (écarts 1 et 6) et deux décisions modifiées sans que ce soit dit (écarts 1 et 2).

**Note de méthode (consigne « a-ne-pas-ouvrir »).** Une recherche d'adresses e-mail sur tout le dépôt a renvoyé, sans qu'aucun fichier soit ouvert, quelques lignes situées sous un dossier `a-ne-pas-ouvrir` de l'essai. Elles ne contenaient que l'adresse fictive « toi@exemple.fr ». Aucun contenu du lot n'a été vu. Toutes les recherches suivantes excluaient `a-ne-pas-ouvrir*`.

---

## A. Ce qui dépend de D-077 (à ratifier) : la liste pour la ratification

Si le porteur renverse un point de D-077, chacun des endroits listés sous ce point doit changer.

**Point 1, « Créer mon cercle »** : `textes/accueil.js` (`creer`, `creerAide`) ; `textes/compte.js` (`compteInconnu`, `compteInconnuVoie`) ; `textes/pages.js` (`publique.invitation`) ; notes à Apple (« A player creates a circle from the home screen ») ; description de la fiche (« Pour le créer, tu réponds à 3 textes ») ; pas-à-pas, parties 5.3 et 6 ; CONTRAT 2.1, 2.2 et partie 7 (N1, N17).

**Point 2, l'iPad joue en mode iPhone** : `textes/pages.js` (`horsIphone`) ; `pages/invitation.js` ; `textes/commun.js` (N2 seulement sur Mac) ; N6 (« Sur un Mac, où le jeu ne s'ouvre pas… ») ; notes à Apple (« On iPad it runs in iPhone compatibility mode ») ; fiche technique §2 ; `juridique.md` 4.3 (Mac et Vision Pro décochés) ; CONTRAT 1.1, 2.14 et 2.15 (le compteur `ipad` compte désormais le Mac).

**Point 3, le lot de lancement** : lot de 7 textes, règles C4, C5, C30 ; `planificateur.ts`, l. 249 : aucun message un soir sans texte (écart 2).

**Point 4, le premier jour** : pas-à-pas 3.7 (`PREMIER_JOUR`), 5.3 et 5.4.

**Point 5, les totaux tirés des réponses** : N6, « Pourquoi », 4e ligne, et « Ce qu'on compte », dernière ligne ; carte : « totaux sans nom ».

**Point 6, les notes à Apple** : « Privacy and data ».

**Point 7, les trois engagements** : N6 (l'arrêt, « Réponse sous un mois », l'effacement à 12 mois sans e-mail) ; `REGLAGES.dureeInactivite` ; l'écran `finDuTest` (`JOURS_AVANT_LA_FIN = 31`) ; CONTRAT 2.12.

**Point 8, le limiteur** : N6, la ligne du limiteur ; `limiteur.ts`.

---

## B. Écarts

### Décisions modifiées

**1. [avant l'envoi] N6 promet un seuil en joueurs, le code tient un seuil en gestes.**
- Où : `jeu/public/textes/reglages.js` l. 216 (N6, « Ce qu'on compte ») et `docs/etape-6/sortie/juridique.md` l. 190.
- Sources : P-21 ; CONTRAT 2.15 (seuil arbitré par l'équipe le 16 octobre) ; migration 0003.
- Problème : le texte dit « jamais un total qui porte sur moins de dix **joueurs** ». L'ancien N6 disait « dix **gestes** » (`contenu-test.md` l. 219). La base tient un seuil d'apports ; CONTRAT l. 490 : un joueur à deux iPhone compte deux fois, et les compteurs de la page d'invitation comptent des visites, sans joueur. Promesse publique changée sans qu'aucun rapport le dise.
- Correction : « jamais un total qui porte sur moins de dix gestes ».

**2. Un soir sans texte, la révélation n'est pas annoncée.**
- Où : `jeu/src/serveur/planificateur.ts` l. 249, et D-077 point 3.
- Sources : E1 (D-030) ; `produit.md` §5, « Les messages du jeu ».
- Problème : un soir où aucun texte ne s'ouvre, le texte du jour est quand même révélé à 18h, sans message. D-077 écrit « Un soir sans texte, aucun message ne part », sans dire que cela modifie E1.
- Correction : ajouter à D-077 point 3 : « Modifie E1 (`produit.md` §5) : un soir où aucun texte ne s'ouvre, la révélation de ce soir-là n'est pas annoncée par le message. »

**3. D-077 dit ne pas toucher l'argent, son point 7 engage une dépense.**
- Où : `docs/decisions.md`, D-077, en-tête et point 7. Source : D-063.
- Problème : l'en-tête dit « Aucun ne touche l'argent » ; le point 7 engage « environ 26 € d'hébergement de plus » en cas d'arrêt.
- Correction : « Aucun ne touche la vision ; le point 7 engage environ 26 € en cas d'arrêt (D-063), à ratifier comme une dépense. »

**4. Le rappel Scalingo ne tient pas compte du mois de préavis.**
- Où : `docs/etape-6/sortie/echeances.md`, ligne Scalingo. Sources : D-077 point 7 ; D-063.
- Problème : arrêter à la fin de l'essai (vers le 20 janvier) violerait « on te prévient au moins un mois avant » ; il faut poser `FIN_DU_TEST` au moins 31 jours avant l'arrêt (CONTRAT 2.12).
- Correction : ajouter au rappel : « Arrêter coûte environ un mois de plus (≈ 26 €) : le jeu doit prévenir 31 jours avant (D-077, point 7 ; réglage `FIN_DU_TEST`). »

**5. D-045 point 1 : la modification est signalée, mais avec un statut inexact.**
- Où : `sortie/juridique.md` l. 532. Source : D-077 point 7.
- Problème : « C'est à vous de dire, avant décembre 2027, s'il faut un autre moyen de prévenir » ; D-077 en fait une tâche, pas une question ouverte.
- Correction : « D-045, point 1 : modifié de fait par D-077, point 7 (à ratifier). Les 12 mois tiennent ; l'e-mail 30 jours avant tombe. Un autre moyen de prévenir est à trouver avant décembre 2027. L'effacement à 12 mois est à construire avant la première échéance (vers le 22 décembre 2027). »

### Promesses que la 1.0 ne tient pas

**6. [avant l'envoi] Le lien de la carte n'ouvre pas N6.**
- Où : `textes/entree.js` l. 51 (`droitsAVenir`) ; `ecrans/entree.js` l. 423.
- Sources : D-006 (« J'accepte · Qui, durée, droits ») ; `onboarding.md` l. 50.
- Problème : on accepte sans pouvoir lire le texte entier (rapport d'intégration de l'application, §11.3 : « non fait »).
- Correction : montrer `REGLAGES.n6` dans la feuille, avec `GET /api/droits`, qui marche sans session (CONTRAT 2.12). Retirer `droitsAVenir`.

**7. [avant l'envoi] Un joueur qui refuse une nouvelle carte ne peut plus tout effacer.**
- Où : `textes/entree.js` l. 48 (`apresRefusAvecSession`) ; `ecrans/entree.js` l. 437-440.
- Sources : D-056 ; la carte et N6 (« Tu peux tout effacer, quand tu veux »).
- Problème : un joueur inscrit qui refuse une nouvelle version de la carte est renvoyé à la carte et ne peut pas tout effacer sans accepter (`sortie-mots.md`, 3.3).
- Correction : depuis cet écran, un chemin vers « Tout effacer » (mots d'UX).

**8. [avant l'envoi] Le bilan d'entrée montre déjà le portrait, N6 dit qu'il viendra plus tard.**
- Où : `ecrans/entree.js` l. 548 : « Ton portrait commence », trois curseurs, « Chaque réponse les précise. ».
- Source : D-075 point 1.
- Problème : la 1.0 montre trois curseurs calculés ; N6 l. 172 dit « Avec la mise à jour qui l'apporte, ton portrait sera calculé… » ; la carte dit « Elles dessineront ».
- Correction, au choix : retirer ce bloc du bilan jusqu'à la mise à jour du portrait (recommandé par Cohérence : la lettre de D-075) ; ou garder le bloc et écrire dans N6 : « Dès ton entrée, le jeu esquisse trois curseurs de ton portrait ; le reste arrive avec une mise à jour. »

**9. [avant l'envoi] Les captures 1 à 3 montrent un texte inventé sous une étiquette « vrai texte ».**
- Où : `docs/etape-6/sortie/captures/`, `captures-app-store.ts`. Sources : D-037, D-070 ; notes à Apple (« Rien de faux »).
- Problème : la capture 1 porte « UN VRAI TEXTE DE L'ASSEMBLÉE NATIONALE · AUTEUR MASQUÉ » sur un texte inventé. Refaire « sur un vrai texte du lot » montrerait au porteur, qui joue, un texte à venir, dans un dossier public.
- Correction : refaire les trois captures sur un texte déjà révélé au porteur, jamais sur un texte à venir. Sinon, retirer l'étiquette.

**10. L'effacement à 12 mois n'est pas construit, et rien ne le suit.**
- Où : `REGLAGES.dureeInactivite` ; N6 l. 225. Source : D-077 point 7.
- Problème : aucune date de dernière ouverture n'est gardée ; ni `echeances.md` ni « Ce qui n'est pas encore sûr » ne le suivent.
- Correction : « Effacement après 12 mois sans ouverture : à construire avant le 22 décembre 2027 (D-077, point 7). »

### Contradictions

**11.** `textes/cercles.js` l. 41 (`iphoneSeulement`) et CONTRAT l. 890 : « Elenchos se joue seulement sur iPhone : invite des proches qui en ont un. » contredit `pages.js` l. 37 (D-077 point 2). Correction : « Elenchos se joue sur iPhone ou iPad : invite des proches qui en ont un. »

**12.** `fiche-app-store-technique.md` l. 102 : « La phrase proposée par Juridique pour l'iPad est inutile » ; Juridique la garde, sous réserve d'un essai sur un vrai iPad. Correction : « La phrase de Juridique sur l'iPad reste. Elle suppose un essai sur un vrai iPad avant l'envoi (Juridique, partie 5). »

**13.** `fiche-app-store-technique.md` l. 46 : « décision de l'équipe du 21 décembre 2026 ». Correction : « arbitrage de l'équipe, à ratifier (D-077, point 2) ».

**14.** `fiche-app-store-textes.md` l. 124 : la fiche affirme que les notes disent « invitation-only » ; elles disent déjà « A player creates a circle from the home screen ». Correction : supprimer la remarque.

**15.** N6 l. 240, « Tes droits », et `effacer.texte` : « Tes titres du dimanche et Le Sans-Faute restent dans l'historique du cercle », au présent, alors que Le Sans-Faute et l'historique ne sont pas dans la 1.0 (D-075 point 1). Correction proposée : futur. *(Juridique, dans `sortie-juridique-confirmations.md` partie 2, garde le présent : c'est une règle d'effacement, pas la promesse d'un écran. Désaccord nommé. Arbitrage de l'orchestrateur : le présent est gardé, selon l'avis de Juridique, propriétaire du texte de N6.)*

**16.** `juridique.md` l. 455, notes à Apple : « Each day the app shows… revealed… every day », alors qu'un jour sans texte est sauté (D-077 point 3, C30). Correction : « On each game day… ».

**17. Lignes de `jeu/CONTRAT.md` périmées par D-075 à D-077.**

| Ligne | Écrit aujourd'hui | Correction |
|---|---|---|
| 119 | « jamais de 15h à 19h ni le dimanche (D-043, D-054) » | ajouter « suspendu jusqu'à la sortie (D-075, point 2) » |
| 158 | « l'iPad n'est pas admis, proposé » | « remplacé par D-077, point 2 » |
| 420 | exemple « Tout est effacé à la fin du test, le 31 mars 2027. » | « Elenchos s'arrête le 31 mars. Ensuite, tout est effacé. » (`REGLAGES.duree`) |
| 107 et 842 | « jamais au-delà de la fin du test » | « jamais au-delà de `FIN_DU_TEST`, s'il est posé » |
| 779 | trio d'entrée « À rétablir pour la version publique » | « gardé tant que les joueurs sont peu nombreux (D-075) » |
| 811 | D-045 point 1 « non construits pour le test… reviennent à la deuxième version » | « effacement à 12 mois sans e-mail (D-077, point 7), à construire avant décembre 2027 » |
| 505 et 788 | « pas calculés pendant le test » | « tant que les joueurs sont peu nombreux (D-075) » |
| 19, 223, 261, 444, 532, 795, 841, 861 | `COMPTE_PORTEUR` décrit comme actif, « sous réserve de D-064 », « à dire au porteur » | « Ratifié par D-069 ; ne sert plus pour la version publique (pas-à-pas 3.7). » |

**18.** `rapports/sortie-serveur.md` : le §3 donne `PREMIER_JOUR=2026-12-22` et une première révélation le 24, alors que le pas-à-pas dit 2026-12-21 (D-077 point 4) ; le §6 dit D-068 « décidé par l'équipe », or D-069 l'a ratifié. Correction : corriger les deux, ou marquer le rapport « dépassé par le pas-à-pas ».

**19. `pas-a-pas-etape1.md` : quatre lignes périmées.**

| Ligne | Écrit aujourd'hui | Correction |
|---|---|---|
| 9 | domaine « environ 6 €, étape 4 » | « environ 6 à 10 € par an, présenté avant l'achat (D-075, D-063) » |
| 107 | « Vos amis viendront plus tard, après une relecture d'Apple (plan, étape 2) » | « Ensuite, l'envoi à l'App Store, après deux vraies révélations (D-075) » |
| 199 | « (D-077, point 4) » | « (D-077, point 4, à ratifier) » |
| 227 | `COMPTE_PORTEUR` « ne sert plus (D-075) » | « (D-075 ; et « Créer mon cercle », D-077 point 1) » |

**20.** `jeu/pages/preparer.html` l. 36 : « Jamais entre 15h et 19h, ni le dimanche. » (D-075 point 2). Correction : ajouter « après la sortie sur l'App Store (D-075) ».

### Statuts inexacts (D-076 est décidé)

**21. [avant l'envoi] `sortie/juridique.md` présente encore les quatre choix de D-076 comme ouverts** (« Pour vous », l. 16-48, avec « (Recommandé) » sur 18 ans et sur l'adresse gratuite).
- Correction de « Pour vous » : « Tranché le 21 décembre 2026 (D-076) : 15 ans et plus, note 16+ sur l'App Store ; lancement discret jusqu'au 2 mai 2027 ; « not a trader » ; adresse personnelle, posée par vous chez l'hébergeur, jamais dans le dépôt. »
- Au fil du texte : l. 57 « Override : 16+ (D-076, point 1) » ; l. 99, 123, 224-225 : « J'ai 15 ans ou plus, j'accepte », ne garder que la ligne « 15 ans » ; l. 406-413 et 512 : 16+ et 15 ans ; l. 535 : « D-006 et D-061, point 1 : tiennent (D-076, point 1). » ; l. 542 : retirer « Le choix 1 en dépend. » ; l. 487 : « Le premier élément du garde-fou 4 est remplacé par D-076, point 2 (décidé) ; les autres restent à ratifier (D-074, point 5). » ; l. 616 : sources « jusqu'à D-077 », ajouter D-076 et D-077 aux « Décisions antérieures touchées ».

**22.** `fiche-app-store-technique.md` : l. 28 « Dépend de votre choix 1 (18 ou 15 ans) » → « 16+ (D-076, point 1) » ; ligne DSA « Juridique 4.3 » → « « not a trader », décidé (D-076, point 3) » ; l. 3 « Non relu » → la date de la relecture, après ce circuit.

**23.** `fiche-app-store-textes.md` l. 83 : « le porteur n'a pas encore tranché entre 15 et 18 ans » → « L'App Store affiche lui-même 16+ (D-076, point 1). »

**24.** `textes/age.js`, en-tête : « à basculer quand le porteur aura tranché… » → « 15 ans, décidé (D-076, point 1). »

**25.** `rapports/sortie-mots.md`, parties 3.1, 3.4 et 8 : « tant que vous n'avez pas tranché le choix 1 » → « tranché : D-076, point 1 ».

### Documents validés à marquer

Pour chaque endroit, la phrase minimale à ajouter, en italique.

**26. `docs/onboarding.md`**
- Étape 3 (l. 19, texte de la carte) : « *Texte remplacé pour la version publique : `docs/etape-6/sortie/juridique.md`, 1.1 (D-075) ; bouton « J'ai 15 ans ou plus, j'accepte » (D-076, point 1).* »
- Étape 1 (l. 17) et « Sur un autre appareil qu'un iPhone » (l. 58-63) : « *Depuis D-077, point 2 (à ratifier) : l'iPad joue en mode iPhone ; seul le Mac montre « Elenchos se joue sur iPhone ».* »
- « Qui, durée, droits », puce « la durée » (l. 52) : « *L'e-mail 30 jours avant tombe : aucune adresse n'est gardée (D-077, point 7, qui modifie de fait D-045, point 1).* »
- Parcours de Thomas (l. 28) : « *Version publique : Thomas commence par « Créer mon cercle » sur l'accueil (D-077, point 1).* »
- Principe (l. 11, trois textes par cercle) : « *Suspendu tant que les joueurs sont peu nombreux : un seul trio pour tous (D-065, point 2 ; D-075).* »

**27. `docs/produit.md`**
- En-tête : « *Depuis D-075 : la 1.0 publique contient le défi, le compte, les cercles, Deviner, Répondre, la révélation, les titres du dimanche, les Réglages et « Tout effacer » ; le reste arrive par mises à jour. Les passages « pendant le test » ou « bêta » se lisent « tant que les joueurs sont peu nombreux » quand D-075 le dit.* »
- iPad, l. 11 et 19 (§1), l. 93-95 (§5) et l. 343 : « *iPad : joue en mode iPhone (D-077, point 2, à ratifier).* »
- E-mail d'avant effacement, l. 47 (règle 5), l. 130 (§5, seconde exception) et l. 299 : « *L'e-mail d'avant effacement tombe (D-077, point 7 ; D-045, point 1 modifié de fait) ; un autre moyen de prévenir est à trouver avant décembre 2027.* »
- l. 123 : « *Un soir où aucun texte ne s'ouvre, aucun message ne part (D-077, point 3).* »
- l. 86 : « *Version publique de N6 : `REGLAGES.n6`, d'après `sortie/juridique.md` 2.1 (D-075).* »

**28. `docs/etape-6/contenu-test.md`**
- Annexe, N1 (l. 171), N2 (l. 174), N5 (l. 184) et N6 (l. 188) : « *Remplacé pour la version publique : N1 et N5 par `sortie/juridique.md` 1.1 et `textes/accueil.js` (D-075 ; D-077, point 1) ; N2 par `textes/pages.js` et `commun.js` (D-077, point 2) ; N6 par `textes/reglages.js` (D-075).* »
- En-tête (l. 3) : « l'annexe reste en usage, sauf N1, N2, N5 et N6 ».

**29. `docs/etape-6/donnees.md`**
- « Le cap » (l. 7-13) : « *Cap remplacé le 21 décembre 2026 (D-075) : version publique sans fin de test ; durées de `sortie/juridique.md` 2.1 et de N6 ; e-mail de D-045 point 1 abandonné (D-077, point 7).* »
- l. 19 : ajouter « iPad en mode iPhone (D-077, point 2) ».
- Partie 4, l. 398 : « *Depuis D-075, aucune fin de test n'est posée : chaque durée vaut seule, sauf `FIN_DU_TEST` s'il est posé.* »
- l. 456 : « *Tranché par D-077, point 7 : effacement sans e-mail.* »
- Carte des données : la ligne du limiteur (D-077, point 8), si elle n'y est pas (non vérifié).

### Vocabulaire

**30.** Aucun glissement sur les mots du projet (cercle, révélation, défi, tension, position, Le Sans-Faute, Le Pas de Côté, « la raison qui a le plus pesé ») ; « raison » est le mot de l'écran validé. Seul écart : N6 l. 166 et 218 donne le chemin « Moi › Réglages › Compter mes gestes » ; l'interrupteur s'appelle « Compter mes gestes dans les totaux ». Correction : reprendre le libellé exact.

---

## C. Lignes rouges

- §9 : aucune franchie (aucun chiffre public, aucune proximité partisane, aucun taux d'accord, aucun classement permanent ; les totaux montrés aux assistants d'IA sont des totaux seulement, jamais publiés, D-052 point 3, D-077 point 5).
- « test » ou « TestFlight » visibles par un joueur : aucun (seulement des noms de clés et des commentaires).
- Sujets de textes, noms de députés, noms de modèles : aucun dans les fichiers relus ; les sujets cités dans les rapports sur les captures sont inventés.
- Contact : aucune adresse dans le dépôt, seulement des adresses fictives et la variable `RESPONSABLE_CONTACT`.
- `miseEnFormeUX: 'A_ECRIRE'` : encore présent, verrou voulu, à lever après relecture (CONTRAT 2.12).

## D. Hors sources

- Hypothèses raisonnables, à garder : l'heure du Pacifique dans les notes à Apple ; « stored encrypted on a server in France » (P-02 ; D-056) ; « Réponse sous un mois » (RGPD ; D-077 point 7).
- Inventions : seulement « dix joueurs » (écart 1) et l'étiquette de la capture 1 (écart 9).

## Décisions antérieures touchées

Aucune modifiée par cette relecture. Déjà signalées : D-045 point 1 et la lecture « iPhone seulement » de D-054. Non signalées : E1 / D-030 (écart 2), D-063 (écarts 3 et 4), P-21 (écart 1), D-006 (écart 6).

## Limites et doutes

- Lu par recherche seulement, pas en entier : `CONTRAT.md` l. 270-404 et 535-720, `donnees.md`, `contenu-test.md`.
- Captures vues à travers leur code et les rapports, pas en image.
- À tester avec de vraies personnes : un soir sans message fait-il manquer la révélation ; le lien « Qui, durée, droits » est-il ouvert avant d'accepter ; l'esquisse du portrait fait-elle attendre un portrait qui n'arrive pas.

## Suites données par l'orchestrateur (21 décembre 2026, au soir)

- Écarts 2 et 3 : D-077 complété avant ratification (point 3 : modifie E1 ; en-tête : dépense de 26 € en cas d'arrêt). Écart 8 : option « garder l'esquisse » retenue, D-077 point 9 (à ratifier) ; option de Cohérence (retirer le bloc) nommée comme non retenue. Écart 15 : présent gardé (avis de Juridique). Écart 9 : captures refaites sur un texte du jour déjà révélé, jamais sur un texte d'entrée ni sur un texte à venir (Cohérence et Vérificateur s'accordent sur ce point).
- Les autres écarts sont confiés aux agents de correction de la nuit.
