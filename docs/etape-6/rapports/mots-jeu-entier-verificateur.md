<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Vérificateur : les mots du jeu entier

**VERDICT : OK avec corrections.** Les seize corrections de Cohérence sont faites et les lignes rouges tiennent, mais le fichier ignore le chemin fixe de Deviner et Répondre, et la mesure des Réglages est présentée comme acquise alors qu'elle ne vaut que pour l'écran au repos.

**NOTE DE CLARTÉ : 7/10.** Les mots d'écran sont courts, en « tu », sans jargon. Le fichier est long, mais un constructeur y trouve son lot. Le point faible est la confirmation de « Quitter », qui met quatre idées en deux phrases.

Fichier relu : `docs/etape-6/mots-jeu-entier.md`. Les numéros de ligne sont les siens.

## Réponses aux six questions

1. **Les seize corrections de Cohérence** : toutes faites, et fidèlement.
   - Correction 8 : mot pour mot.
   - Correction 2 : la phrase de Game design est reprise mot pour mot ; la remplacer à la clé `mesTitres` est un choix défendable, et il est dit.
   - Correction 11 : les onze titres sont ceux de `reglages.js`, dans l'ordre.
   - Correction 13 : cinq statuts annoncés, quatre lignes requalifiées.
   - Une réserve sur la 11 : Juridique n'a toujours pas vu l'ouverture, qui a encore changé de forme (correction 3 ci-dessous).
2. **Exactitude** : les mots repris sont les mots validés (maquettes 4.1 à 5.10, `reglages.js`, `revelation.js`, `cercles.js`, `entree.js`). Les « Avant » de la partie 10.1 sont exacts. Les écarts sont dans les corrections 4 à 7.
3. **Lignes rouges (§9)** : tenues, une par une.
   - Aucun parti, aucun taux d'accord, aucun total, aucun classement, rien hors du cercle.
   - Refuser le numéro de page dans les titres, et refuser « au centre » et « aux extrêmes », sont de bons réflexes.
4. **Clarté pour un néophyte** : bonne, sauf la confirmation de « Quitter » (correction 9) et une faute d'accord (correction 8).
5. **Partage porteur ou délégation** : juste dans l'ensemble. Trois ajustements sont dans « Ce qui monte au porteur ».
6. **Les mesures** :
   - Réglages, 556 sur 583 : **à dire comme un risque**, pas comme un acquis (correction 2).
   - « Qui, durée, droits », 519 sur 583 : la marge suffit sur la page. Elle est juste dans la feuille de la carte (33 points), et elle dépend de deux blancs dont la longueur n'est pas dite (correction 3).

## Corrections

**À faire avant que les lots construisent : 1 à 5. Les autres sont des retouches.**

**1. Le chemin fixe de Deviner et Répondre n'est ni pris en compte, ni signalé.**
Lieu : en-tête (l. 5), partie 9.1 (l. 313 et 316), parties 12 et 13.
Le fichier décrit la forme de l'audit : deux pages, la carte « qui et pourquoi » seule en page 2. Le rapport `rapports/deviner-repondre-sans-defilement-game-design.md` fixe autre chose : une réponse par écran sur tous les téléphones, les positions dans la rangée, et Répondre en trois écrans. Il n'est pas dans les sources lues.

- L. 313, remplacer la fin par : « dans Deviner, une réponse par écran (chemin fixe, décidé par délégation : `rapports/deviner-repondre-sans-defilement-game-design.md`). »
- L. 316, remplacer la dernière phrase par : « Deviner : une réponse par écran, tous les jours, sur tous les téléphones. « ← Retour » est en haut dès l'écran de la deuxième réponse. Le bas porte « Suivant », puis « Valider » et sa ligne sur la dernière réponse (D-052). »
- Ajouter une partie 9.4, « Ce que ce fichier ne donne pas » :
  > « Le chemin fixe demande des mots que ce fichier n'écrit pas. Ils sont dus par UX et la Direction artistique avec le lot 2 :
  > - dans Deviner, la rangée qui montre la position de chaque réponse, puis l'initiale du proche posé (« – » si la réponse est passée), et ce que VoiceOver en lit ;
  > - dans Répondre, « Donner mon avis » et « ← Relire le texte » (audit, 3.3, point 6), sur trois écrans chaque jour ;
  > - le défi d'entrée, s'il suit le même chemin : à vérifier par UX et Juridique, car la carte d'accord arriverait sur l'écran de l'avis.
  >
  > L'exemple « ← Changer ma position » de la partie 9.1 devient « ← Ton avis : {position} » si le point 5 de l'audit (3.3) est retenu. »
- Partie 13, ajouter : « **D-112, point 2** : Deviner et Répondre sont répartis aussi sur les grands écrans, où resserrer suffirait. C'est un choix de jeu, par délégation, dit au porteur après coup. **D-014** (2.1, 2.3) : les positions dans la rangée s'ajoutent. D-024, D-038 et la règle 9 ne changent pas. »

**2. Réglages : 556 sur 583 est un risque.**
Lieu : partie 0 (l. 33), partie 6.1 (l. 172), partie 6.2 (l. 223), partie 14 (l. 628).

- La marge de 27 points dépasse de 3 points le minimum que l'audit se fixe (3.6 : environ 24).
- Elle est mesurée dans Chrome. Le fichier écrit que Safari peut différer d'une ligne, soit environ 23 points.
- Elle ne vaut que pour l'écran au repos. Quatre états ajoutent des lignes à cette page, et aucun n'est mesuré :
  - un avis de 21 points, dont « Tu as quitté Famille. », que la partie 6.2 fait justement atterrir sur cette page (577 sur 583 dans Chrome) ;
  - la phrase affichée quand l'iPhone a refusé les notifications (`ecrans/reglages.js`, en-tête, l. 24 et 25) ;
  - dans Chrome, la phrase du garde-fou qui remplace la bascule (D-099, point 2) ;
  - la ligne de la date d'arrêt, que le fichier place en haut de cette même page.
- La mesure suppose le niveau 1 de l'audit déjà fusionné. Sans lui, la page déborde.

Texte à ajouter sous « Mesuré », l. 172 :
> « **C'est un risque, pas un acquis.** 556 points valent pour l'écran au repos, dans Chrome. Quatre états ajoutent des lignes : un avis (« Tu as quitté {nom}. », 21 points), la phrase de l'iPhone qui a refusé les notifications, la phrase du garde-fou dans Chrome, la ligne de la date d'arrêt. Aucun n'est mesuré. Le lot 7 les mesure tous sur le simulateur de l'iPhone SE, et ne fusionne qu'après le niveau 1 de l'audit. Si un état déborde, le repli est fixé par UX avant la construction. Proposition : les intitulés « Compte » et « Cercles » partent à leur tour, avant toute ligne. Jamais « Tout effacer ». »

Partie 0, l. 33 : après « 556 points sur 583 », ajouter « au repos seulement ; quatre états restent à mesurer (partie 6.1) ».

Le repli proposé est le mien. UX doit le confirmer.

**3. Ouverture de « Qui, durée, droits » : deux conditions manquent.**
Lieu : partie 0 (l. 36), partie 10.5 (l. 434, 435 et 445).

- La troisième ligne de l'« En bref » porte `{responsable}` et `{contact}`. Le contact est l'adresse personnelle du porteur, qui n'est dans aucun fichier (D-076, point 4). Le fichier ne dit pas avec quelles valeurs il a mesuré. Une ligne de plus fait environ 23 points. Dans la feuille de la carte d'accord, la marge passe alors de 33 à 10.
- « Reste à la faire confirmer par Juridique » doit devenir une condition de construction.

Texte à ajouter l. 435 :
> « Ces mesures dépendent de la longueur de `{responsable}` et de `{contact}`. Le lot 7 les refait avec un nom de 30 signes et une adresse de 40 signes. Si la feuille déborde, elle perd d'abord de l'espacement, jamais un titre ni une ligne de l'« En bref ». »

L. 445, dernière phrase : « **Condition** : Juridique confirme cette forme, dessinée, avant que le lot 7 la construise. »

L. 36 : remplacer « Aucune exception à demander, sauf le texte agrandi. » par « Deux exceptions à présenter : le texte agrandi et la page web `/confidentialite`. » La partie 13 dit déjà deux.

**4. La ligne « Quitter » de « Qui, durée, droits », réponse A, promet un fait non vérifié.**
Lieu : partie 10.1 (l. 376), partie 10.6 (l. 498).
« ne sont plus rattachés à ton compte » repose sur une supposition de Juridique : « Je suppose […] que Quitter supprime la ligne du membre […]. Si le membre était gardé, A ne tiendrait plus tel quel. »

L. 498, remplacer la cellule « Vraie si » par :
> « lot 7. Sa variante, A ou B, suit la réponse du porteur. Pour A, le lot 7 vérifie dans le code que Quitter supprime la ligne du membre (`titre.membre_id` vidé). Sinon, « mais ne sont plus rattachés à ton compte » est retiré, et la phrase devient : « … y restent, sous « un ancien membre » : tu ne les vois plus dans Moi. » »

À signaler à Juridique : pendant quatre semaines environ, les copies de secours gardent ce lien. La ligne de « Combien de temps » ne parle que d'un effacement.

**5. « Qui voit quoi » ne dit rien de « Ses surprises ».**
Lieu : partie 10.1, ligne à ajouter après la 5e ; partie 10.6.
Avec l'écran d'un proche, chaque proche retrouve à tout moment une liste de tes réponses passées, position et raison. Le texte actuel ne décrit que la carte du lendemain et la révélation de 18h. `sortie/juridique.md` n'en parle pas non plus.

Ligne proposée (nouveau, à valider par Juridique) :
> « Dans Le Cercle, en touchant ton visage, un proche retrouve celles de tes réponses déjà révélées qu’il avait attribuées à quelqu’un d’autre. »

Vraie si le lot 5 part.

Dans la même passe de Juridique : « chacun voit la même chose de toi » (ligne des plusieurs cercles) n'est plus tout à fait exact, car L'Original et Le Pont se calculent dans chaque cercle. Proposition : « chacun voit les mêmes réponses de toi, séparément ».

**6. L'empreinte d'une adresse e-mail : la réserve doit entrer dans le texte.**
Lieu : partie 10.2, 2e ligne de « Ce qui est gardé » ; partie 14 (l. 631).
Le fichier reconnaît que « on ne peut pas en retrouver l'identifiant » est faux pour qui a la base et la clé. Une adresse e-mail se devine, pas un identifiant d'Apple. C'est une promesse de trop, sur un point sensible. Elle ne vaut que si la voie e-mail s'allume.

Texte proposé, à valider par Juridique :
> « … Une empreinte est un code calculé à partir de cet identifiant : elle sert à te reconnaître. Sans une clé gardée à part, on ne peut pas en retrouver l’identifiant. Elenchos ne garde jamais l’adresse e-mail elle-même. »

**7. Fiche d'un texte (5.4) : répartir avant de demander une exception.**
Lieu : partie 0 (l. 38), partie 13 (l. 605).
Le fichier passe de « ne tiendra probablement pas » à « deviendrait une exception ». D-112, point 2, demande d'abord de répartir.

L. 38, remplacer « Je n'ai pas de mot à couper sans retirer du contenu. » par :
> « Avant toute exception, la fiche se répartit sur deux écrans (D-112, point 2). Le premier porte le texte, ta réponse et le vote. Le second porte les quatre raisons, les sources et le lien officiel. Il s'ouvre par la ligne « Les quatre raisons › » (validé, modifié : l'étiquette de la maquette 5.4, avec « › »). »

L. 605, dernière phrase : « La fiche 5.4 se répartit d'abord sur deux écrans. Elle ne deviendrait une exception que si un de ces deux écrans ne tient pas. »

**8. `MOI.titres.aucun`** (partie 3, l. 101).
« Ils » reprend un singulier. Texte corrigé : « Pas encore de titre. Les titres sont annoncés le dimanche à 18h. »

**9. Confirmation de « Quitter » : des phrases plus courtes, et les tempéraments** (partie 6.2 ; partie 6.3). Recommandé, non bloquant.

- Mêmes mots, même longueur, une idée par phrase. Réponse A :
  > « Tes réponses quittent ce cercle tout de suite. Ton visage en disparaît, sans message. Tes titres passés y restent, sous « un ancien membre », mais tu ne les verras plus dans Moi. Un Pas de Côté, lui, est effacé. »

  Même découpe pour B. Pour « Tout effacer » (6.3) : « … Tes titres passés y restent, sous « un ancien membre ». Un Pas de Côté, lui, est effacé. »
- L'Original et Le Pont du cercle quitté sortent de Moi sans que l'écran le dise. Cohérence laissait le choix et l'auteur a choisi de ne pas le dire. Or Game design écrit, pour les titres, qu'une perte découverte après coup est punitive. Le raisonnement vaut ici aussi : « Le Pont (Amis) » s'affiche dans l'onglet Portrait, et l'écran dit « ton portrait reste ».

  Proposition, à trancher par UX et Game design : une ligne affichée seulement si le joueur a un tempérament de ce cercle, `REGLAGES.quitter.temperament`, « {temperament} part avec ce cercle. » Exemple : « Le Pont (Amis) part avec ce cercle. »

**10. Retouches groupées.**
- **Partie 2, l. 84.** L'argument est inexact : l'absence de l'étiquette dit la même chose qu'une phrase. Écrire : « Une phrase comme « Pas encore de surprise » afficherait un compte, zéro, que la maquette interdit (« un nombre de surprises »). »
- **Partie 4, l. 119.** « Je recommande de ne pas l'afficher » contredit la partie 13, qui dit « décidé par délégation ». Écrire : « Elle n'est pas affichée dans la liste (par délégation, partie 13) ».
- **Partie 6.1.** Juridique note que « Qui, durée, droits » passe de deux à trois touchers depuis Moi, « acceptable, à surveiller ». Le fichier l'omet. Ajouter aux conditions : « « Qui, durée, droits » est à trois touchers de Moi au lieu de deux : acceptable d'après Juridique, à surveiller. »
- **Partie 9.3, l. 344.** Préciser pour le constructeur : « {n} vaut toujours au moins 2. L'écran montre trois barres, donc n vaut 5, ou 4 avec sept tensions. »
- **Partie 10.1, « En bref ».** « avec le portrait » peut se lire « à l'aide du portrait ». Proposition : « Seul ton cercle les voit, ainsi que le portrait qu’elles dessinent, selon les règles du jeu. »
- **`reglages.js`, l. 75.** Le commentaire dit `dureeInactivite` « sous « Tout effacer » ». À mettre à jour par le lot 7.

## Ce qui monte au porteur

1. **Les titres d'un cercle quitté dans Moi**, A ou B, en QCM. Game design et Juridique recommandent A. Le projet de question du rapport de Game design est au bon format. Le partage est juste (D-110, point 3).
2. **La règle du cercle vide**, dans le même message, et non après coup. Elle efface pour de bon l'histoire du cercle, titres des anciens membres compris. D-102, point 3, réserve au porteur « ce qui efface pour de bon des données de joueurs ». La lecture « c'est une règle, pas un geste » se défend. Mais la règle n'est que proposée, et elle tient sur le même écran que la question 1.
3. **Le domaine, la voie e-mail et Scaleway** : prix d'abord, compte, contrat. La durée de la trace d'envoi et le prix ne sont pas lus à la source.
4. **Sept ou huit tensions**, déjà dû. « Huit » est écrit dans « Qui, durée, droits », les notes à Apple et la ligne de l'App Store.
5. **Les exceptions à « rien ne défile »** : le texte agrandi ; `/confidentialite` ; la fiche 5.4 seulement si ses deux écrans ne tiennent pas.
6. **Ce qui part chez Apple** : la fiche de confidentialité, les notes au relecteur, la ligne de description, et l'ordre fiche, fabrication, allumage de l'e-mail.

**Par délégation, dit après coup en une ligne chacun** :
- les mots neufs ;
- les Réglages en deux écrans ;
- la ligne du Pont ;
- les surprises et le cadre des tempéraments déplacés, si la mesure l'impose ;
- la phrase du jour hors de l'Historique ;
- « Inviter un proche » ;
- « ← Retour » et « › » ;
- la variante courte de « Tout effacer » ;
- le chemin fixe de Deviner et Répondre.

**Un point à dire plus nettement que le fichier** : « Qui, durée, droits » devient une ouverture et environ 28 écrans à tourner. Le porteur avait lui-même cité ce texte comme une exception attendue (D-112, point 3). La forme retenue est défendable, mais elle lui est dite, avec l'autre voie offerte : « Le texte des droits ne défile plus : un sommaire, puis des écrans courts. Si vous préférez une page qui défile pour ce seul texte, dites-le. »

## Ce qui est correct, à ne pas retoucher

- Le découpage des Réglages : il tient les conditions de Juridique, « Tout effacer » en page principale et les deux chemins.
- Les lignes des tempéraments.
- « Plus anciennes › », sans numéro de page.
- « un ancien membre » et « {n} anciens membres » ; Le Pas de Côté jamais sous un ancien membre.
- La règle du bandeau d'un cercle qui dort (partie 7).
- Aucun mot pour la pause.
- Le pluriel du badge (partie 9.2).
- Les notes au relecteur : faits exacts, aucune règle d'Apple citée, aucun mot sur Android.
- La partie 10.6, « à quelle condition chaque ligne est vraie ».
- `A_ECRIRE` pour la durée de Scaleway, qui bloque la fabrication.

## Décisions antérieures touchées par cette passe

Aucune de plus que celles de la partie 13, sauf deux à y ajouter :
- D-112, point 2, et D-014 (2.1, 2.3), par le chemin fixe (correction 1) ;
- D-102, point 3, pour la lecture de la règle du cercle vide (porteur, point 2).

## Limites et doutes

- **Je n'ai rien mesuré.** Je juge les marges sur les chiffres du fichier et de l'audit. Les quatre états des Réglages sont relevés dans le code et le journal, pas à l'écran.
- **Lu en entier** : `docs/decisions.md`, `docs/projet.md`, `docs/produit.md`, le fichier, les deux rapports de relecture, les quatre avis, l'audit de 3.1 à 6.
- **Lu en partie** : les maquettes 4.2 à 5.10, `textes/reglages.js`, le contrat 2.6.
- **Pas lu** : `docs/vision.md`, `docs/onboarding.md`, le plan, `donnees.md`, le code du serveur.
- Les clés « déjà là » sont vérifiées par sondage.
- La correction 5 est ma lecture, pas celle d'un juriste. Elle va à la passe de Juridique encore due sur les parties 10 et 11.
- **À essayer avec de vraies personnes**, en plus de la liste du fichier : le « ← Retour » du bas d'une liste est-il pris pour une sortie de l'écran ? La rangée de onze titres est-elle lue comme un sommaire ?
- Je n'ai ouvert ni `jeu/textes/a-ne-pas-ouvrir/` ni `docs/essai/a-ne-pas-ouvrir*/`.

**Fichiers**
- `docs/etape-6/mots-jeu-entier.md`
- `docs/etape-6/rapports/mots-jeu-entier-coherence.md`
- `docs/etape-6/rapports/lot-m-corrections.md`
- `docs/etape-6/rapports/reglages-defilement-juridique.md`
- `docs/etape-6/rapports/titres-cercle-quitte-game-design.md`
- `docs/etape-6/rapports/titres-cercle-quitte-juridique.md`
- `docs/etape-6/rapports/ecrans-qui-defilent-audit.md`
- `docs/etape-6/rapports/deviner-repondre-sans-defilement-game-design.md`
- `jeu/public/textes/reglages.js`
- `jeu/public/ecrans/reglages.js`
- `jeu/CONTRAT.md`
- `docs/maquettes/maquettes-finales.html`
