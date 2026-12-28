<!-- Vérificateur, les morceaux du mardi 29, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Les morceaux du mardi 29 : le Vérificateur

**VERDICT : OK avec corrections.** Les commandes, les adresses et les mots attendus sont exacts. Huit corrections de mots sont à faire avant l'envoi : une de sécurité, une d'exactitude, deux sur des coupes, quatre de robustesse. Rien ne demande un retour aux spécialistes.

**NOTE DE CLARTÉ : 8/10.** Chaque morceau tient en 3 à 8 gestes, une idée par phrase. Le morceau 1.3 est le plus lourd : cinq paragraphes avant le premier geste.

## 1. Exactitude

Vérifié dans le code et les guides, sans écart :
- **`jeu/outils/lien-relecture.ts`** : la phrase « Le lien de relecture, valable 30 jours, pour la personne d’Apple qui relit le jeu : », le début du lien `/invitation#lien=`, et les deux phrases d'échec.
- **`jeu/outils/lien-coupure.ts`** : les trois dernières lignes, le début du lien `/coupure#`, et les phrases d'échec, qui commencent toutes par « L’outil n’a pas pu faire ce geste. ».
- **`jeu/src/serveur/coupure.ts`** : « Un instant… », « Le jeu est ouvert. », « Couper le jeu maintenant », « Le jeu est coupé depuis », « Rouvrez seulement avec l'équipe », « Rouvrir le jeu », « Oui, rouvrir le jeu », « Ce lien n'a pas marché. ».
- **Commandes et adresses** : identiques aux deux guides des liens.
- **Morceau 3.1** : chemin et phrases de la fiche technique, 5.2 bis.
- **Morceau 3.2** : gestes 3 et 4 identiques à `version-minimale-seule.md`, et phrases de D-189 point 5.
- **Morceau 4** : j'ai ouvert les quatre images du dépôt. Titres, texte, cercle et prénoms sont ceux que le morceau décrit, et ceux du pas-à-pas 1.2.

Deux écarts :
- **Morceau 2, « Si ça bloque », première puce.** « Si elle le redit, elle ajoute « coupez par Scalingo, avec l'équipe » » est faux. La page affiche les trois phrases ensemble dès le premier refus (`coupure.ts`, lignes 230 à 233 ; `coupure.js` ne masque rien). Le porteur lira « coupez par Scalingo » avant qu'on l'ait prévenu. L'erreur vient du guide `lien-coupure.md`, geste 6. Correction 2.
- **Morceau 3.2, « Ce que fait ce réglage ».** « recevrait votre compte » inquiète à tort. Dans `connexion.ts` (`ouvrirCompteDuPorteur`), c'est un compte neuf à son pseudo, ouvert sans défi ni carte d'accord. Correction 6.

## 2. Décisions modifiées

Aucune.
- Les phrases nouvelles listées par UX (partie 3 point 1) étendent D-140 point 1, comme D-190 point 3. Elles restent à inscrire au journal.
- Le retrait de `COMPTE_PORTEUR` sans « allez-y » est une lecture raisonnable de D-068 et de D-137 point 3. Je la laisse.

## 3. Décisions écartées réintroduites

Rien à signaler.

## 4. Lignes rouges et sécurité

- **Aucune demande de lien, de valeur, de code ou de capture**, dans aucun morceau. Chaque phrase de fin est sans valeur.
- **Un point à corriger.** Morceau 1.3, « Si ça bloque », deuxième puce : « écrivez-le-nous » peut se lire « écrivez-nous le lien ». Correction 1.
- **Le retrait de `COMPTE_PORTEUR` ne touche que lui.** « Sur elle seule », le contrôle après coup, et le nom `ALERTE_PORTEUR` ne contient pas la chaîne cherchée.
- **Sans risque pour `ALERTE_PORTEUR`.** Le Restart ne change aucune valeur. Absent ou illisible, ce réglage vaut une absence (`config.ts`, lignes 292 à 296 ; D-189 point 7).
- **À savoir, pour l'équipe.** Si un `ALERTE_PORTEUR` juste a été enregistré après le Restart de lundi 12h20, ce Restart allume l'alerte sans son essai (D-146 point 3). C'est sans danger (D-189 point 7). Le morceau n'a pas à le dire.
- **Les heures sont permises.** Le matin, hors 17h30 à 18h30 (D-126 point 8), avant l'envoi (D-102 point 2), règle des heures suspendue (D-075). Mais « Maintenant, le matin » ne dit rien si la tâche glisse à l'après-midi. Correction 7.

## 5. Sur-promesses et inventions

Rien de bloquant.
- « Un bouton qui propose de l'allumer (« Enable » ▲) veut dire qu'elle est éteinte » est un ajout non vérifié. Il porte ▲ : je le laisse.
- `0/0` comme seule preuve d'absence est fragile, UX le dit dans ses limites. Une fausse absence laisserait le réglage en place à l'envoi. Correction 5.

## 6. Clarté

- **Compte des gestes** : 1.1 : 3 ; 1.2 : 3 ; 1.3 : 7 ; 2 : 8 ; 3.1 : 6 ; 3.2 : 5 ; 4 : 6. C'est conforme.
- **Morceau 1.3** : long, mais chaque paragraphe sert (coût, interdits, coller). Je ne coupe rien.
- **Morceau 2** : le porteur se déconnecte à la fin de 1.3, puis se reconnecte une minute plus tard. C'est fidèle aux guides et plus sûr s'il fait une pause. Je le laisse.

## 7. Format

Rien à signaler : « vous » partout, aucun code de décision dans les morceaux, aucune question ouverte.

## 8. Niveau d'exigence et circuit

- **Les coupes d'UX** (partie 3 point 3) :
  - La page de confidentialité : sans perte, fait lundi.
  - Le nom de l'application : sans perte.
  - Le cas « Lien prêt. Le jeu est coupé depuis… » : perte réelle. La consigne ▲ ne le rattrape pas, car cette ligne ne porte pas ▲. Le porteur irait jusqu'à l'iPhone avec un jeu coupé, le jour de l'envoi. Correction 3.
  - Le paragraphe « pendant une fuite » : sans perte, la page jointe le couvre (partie 2 geste 3, partie 6).
  - Deux coupes non listées par UX : le « ni pendant que la personne d'Apple relit le jeu » du « Quand » du guide de coupure, et « La page dit autre chose ». Or ce morceau devient le guide auquel la page des fuites renvoie. Corrections 4 et 8.
- **Les ajouts d'UX** : tous utiles, à garder.
- **Circuit** : « joueurs de Chrome » était « à juger par Juridique » (UX, partie 2 point 4). Je ne trouve aucun avis de Juridique. L'ajout est juste sur le fond, voir plus bas.

## Les deux corrections de la page des fuites

- **« joueurs de Chrome » (partie 3, point 1) : OK.** C'est vrai (D-175 point 4 : le père joue dans Chrome) et cela complète le nombre de personnes à donner à la CNIL. Deux choses manquent :
  - une ligne d'accord de Juridique ;
  - la trace : ni l'en-tête ni la note d'équipe ne disent ces corrections du 28. Ajouter à la fin de l'en-tête : « Mise à jour le 28 décembre (les joueurs de Chrome dans le décompte pour la CNIL). »
- **Le renvoi de la partie 4 : OK.** « Ce sont les mots du jeu depuis la version du lundi 28 (D-183 point 1 ; D-188 point 11) » est exact : l'étiquette « Une vraie proposition · auteur masqué » est dans `commun.js`, ligne 27, et sur l'image 1.
- **Rappel** : le fichier joint s'arrête au « --- » de la ligne 139. Les notes d'équipe ne partent pas.

## CORRECTIONS PROPOSÉES

1. **Morceau 1.3, « Si ça bloque », 2e puce.** Remplacer « Ne vous en servez pas, et écrivez-le-nous. » par : « Ne vous en servez pas. Dites-le-nous en quelques mots, sans recopier le lien. »
2. **Morceau 2, « Si ça bloque », 1re puce.** Remplacer « Vérifiez votre connexion, puis touchez de nouveau le lien de l'e-mail. Si elle le redit, elle ajoute « coupez par Scalingo, avec l'équipe ». Ce n'est pas pour aujourd'hui : cette phrase vaut pour une fuite. Refaites les gestes 4 et 5 » par : « Elle ajoute « coupez par Scalingo, avec l'équipe » : ce n'est pas pour aujourd'hui, cette phrase vaut pour une fuite. Vérifiez votre connexion, puis touchez de nouveau le lien de l'e-mail. Si elle le redit, refaites les gestes 4 et 5 ». Le reste de la puce ne change pas.
3. **Morceau 2, « Si ça bloque ».** Ajouter une puce en tête : « La dernière ligne de PowerShell, ou la page de l'iPhone, dit « Le jeu est coupé depuis », suivi de l'heure. Arrêtez-vous, ne touchez à rien, et recopiez-nous ces mots, sans le lien. »
4. **Morceau 2, « Si ça bloque », 4e puce.** Remplacer « à une heure permise » par : « pas entre 17h30 et 18h30 ; après l'envoi à Apple, écrivez-nous d'abord ».
5. **Morceau 3.1, geste 5.** Ajouter après la première phrase : « Regardez aussi la liste des yeux : aucun nom ne doit commencer par COMPTE. » **Morceau 3.2, geste 2.** Ajouter à la fin : « Aucun nom ne commence plus par COMPTE. »
6. **Morceau 3.2, « Ce que fait ce réglage ».** Remplacer la dernière phrase par : « Sur un jeu remis à zéro, la première personne qui se connecterait avec Apple recevrait un compte à votre pseudo, sans avoir donné son accord. »
7. **Morceau 3.2, « Quand ».** Remplacer « Maintenant, le matin. Jamais entre 17h30 et 18h30. » par : « Maintenant. Jamais entre 17h30 et 18h30 : s'il est plus de 17h, attendez 18h30. » La marge de 17h est une prudence que je propose, reprise de D-189 point 4. Elle n'est pas une règle existante pour ce geste.
8. **Morceau 2, « Si ça bloque », dernière puce.** Remplacer « les mots de la fenêtre » par « les mots de la fenêtre ou de la page ».

Facultatif : **Morceau 2, geste 1**, après « puis ses dossiers », ajouter « (ou cherchez `scalingo.exe`, comme ce matin) ». Utile si l'outil a été trouvé ailleurs que dans Téléchargements.

## CE QUI EST CORRECT

- Toutes les commandes, les adresses et les phrases attendues des outils.
- Les morceaux 1.1, 1.2 et 4, tels quels.
- La distinction `COMPTE_PORTEUR` / `ALERTE_PORTEUR` du morceau 3.1, et la phrase à copier avec ses variantes.
- Les gestes 3 à 5 du morceau 3.2.
- Les consignes « jamais » et les notes ▲ de chaque morceau.
- Les quatre ajouts d'UX.
- Les deux corrections de la page des fuites, sur le fond.

**Décisions antérieures touchées** : aucune par ce rapport. D-140 point 1 est étendu par les phrases nouvelles, à inscrire au journal.

Fichiers relus : `docs/etape-6/sortie/morceaux-mardi-29.md`, `docs/etape-6/sortie/si-les-donnees-fuient.md`.

## Limites

- **Lecture partielle.** Je n'ai lu ni `docs/decisions.md` en entier (seulement D-068, D-137 point 3, D-189, D-190), ni `docs/projet.md`, ni `docs/vision.md`, faute de temps. Une décision non lue pourrait toucher un geste.
- **Le `git diff` de la page des fuites** n'a pas pu être lancé. J'ai jugé l'état actuel du fichier contre le rapport d'UX, sans voir l'état d'avant.
- **Écrans non vus** : Scalingo, Windows, Chrome. Je ne sais pas si Ctrl+F trouve un nom de réglage dans l'onglet Environment, ni si Scalingo redémarre seul après une suppression. La correction 5 couvre le premier doute.
- **Correction 2** : lue dans le code de la page, pas vue dans un navigateur.
- **Les quatre adresses GitHub** : les fichiers existent dans le dépôt local. Leur présence en ligne n'est pas constatée. À ouvrir avant l'envoi du morceau 4.
- **Les 43 signes des liens** viennent des guides. Je n'ai pas relu `jetonAuHasard`.
- **Second regard, pas regard indépendant** : je partage une partie des angles morts des auteurs.
- **À tester avec le porteur** : les cinq points d'UX (partie 4), et la lecture de la première puce du morceau 2 après la correction 2.
