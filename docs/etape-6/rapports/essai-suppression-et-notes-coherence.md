<!-- Rapport de Cohérence, recopié mot pour mot par l'orchestrateur (25 décembre 2026). -->

# L'essai de la suppression et les notes pour Apple : le rapport de Cohérence

## Verdict : compatible avec réserves

Aucune ligne rouge n'est touchée et aucune décision du porteur n'est modifiée. Les deux phrases de D-117 point 4 d sont mot pour mot dans les versions A et B, et à la bonne place.

Trois réserves comptent avant d'appliquer quoi que ce soit :
- le guide se contredirait sur l'iPad (écart 1) ;
- la phrase de J3 affirme à Apple un retrait jamais joué (écart 3) ;
- les notes ne prévoient pas deux réponses du porteur encore attendues, l'e-mail et la raison écrite (écart 4).

Les modifications de décisions sont signalées par Juridique. UX écrit « UX ne modifie rien », ce qui est exact pour UX seul : c'est la réponse de Juridique à J4 qui modifie D-117.

## Le désaccord sur J3

**Les positions.**
- UX : ne rien dire du compte Apple dans les notes. La fenêtre est celle d'Apple, l'écran le dit déjà en français, la place va à J2.
- Juridique : le dire, par « With Sign in with Apple, an Apple sheet then confirms the token revocation; closing it still erases everything. »

**Ce que disent les décisions.** Aucune ne tranche à la lettre. D-117 point 4 d fixe deux phrases et n'en interdit pas une troisième. Elles soutiennent Juridique sur le principe, pas sur sa phrase.

- **Pour Juridique.** L'étape 3 des notes envoie le relecteur vers Sign in with Apple, et le guide 4.5 i le redit. Il verra donc une fenêtre que la vidéo, faite avec Google, ne montre pas. La moitié « closing it still erases everything » est tenue par le code (`jeu/public/ecrans/reglages.js`, l. 461 à 474) et par l'écran (`jeu/public/textes/reglages.js`, l. 191 : « Si tu fermes sa fenêtre, tout est quand même effacé. »).
- **Pour UX.** Les mots « confirms the token revocation » affirment le retrait chez Apple. D-117 point 4 demandait de le jouer avant l'envoi, et J4 y renonce. Dans le même avis, Juridique lève donc l'essai du retrait et ajoute une phrase qui le promet. La règle des notes est : « Rien de faux. Chaque phrase est tenue par le code ou par une décision » (`sortie/juridique.md`, partie 5).
- **L'argument de place d'UX ne tient plus** : Juridique loge J2 et J3 avec 89 octets de marge.

**Ce qui tient les deux à la fois.** Garder la phrase, avec les mots de l'écran, sans le mot « revocation ». Par exemple : « With Sign in with Apple, an Apple sheet then asks you to confirm; closing it still erases everything. » C'est à recompter. Si Back-end confirme lundi que les clés Apple sont posées (la parade de J4), la mention du retrait peut revenir. Si cette vérification n'est pas faite, la position d'UX est la seule qui ne promet rien de non vérifié.

## Les écarts

### 1. Le guide 3.6 (iPad) contredit le nouveau 3.5 — contradiction interne, non signalée

- **Actuel** (guide, 3.6 geste 4) : « lisez les deux mêmes lignes », puis « même lecture qu'en 3.5 : s'il parle d'Apple, touchez Annuler ».
- **Proposé** (UX, 2.4) : « 3.6 : inchangé ».
- **Trois conséquences.**
  - Le nouveau 3.5 lit trois lignes, pas deux.
  - Le nouveau 3.5 dit : « S'il parle d'Apple, ou de « tes cercles », touchez Annuler ». Sur l'iPad, le compte a encore son cercle. L'écran dira « Ton visage disparaît de tes cercles… » (`textes/reglages.js`, l. 186). « Même lecture qu'en 3.5 » ferait annuler à tort.
  - L'encadré 2.2 écrit « Vous ne faites ces deux gestes qu'en 3.5 ». Or 3.6 fait aussi « Tout effacer ». L'encadré actuel disait « à chaque « Tout effacer » de cette partie ».
- **Correction.** Récrire 3.6 geste 4 avec son propre contrôle : trois lignes, et un écran « Tout effacer ? » qui parle des cercles mais jamais d'Apple. Dans l'encadré : « Quitter » seulement en 3.5 ; « Tout effacer » en 3.5 et 3.6.

### 2. D-117 point 4, « à essayer sur le simulateur avant l'envoi » — lettre modifiée, signalée par Juridique

- **Actuel** (D-117 point 4, « Bloquant ») : le parcours du relecteur sur le simulateur, « avec la révocation chez Apple », et « Emporter mes données » depuis 5.1 après « Quitter », le fichier contenant la marque du départ.
- **Proposé** : un vrai iPhone, avec Google, sans la révocation (J4). « Emporter mes données » est prouvé le lundi matin, sur le compte du porteur, donc ni après « Quitter », ni avec la marque du départ (J5).
- **Signalement.** Juridique le signale, et le chemin 3.2 l'annonçait. Mais UX écrit en « Décisions touchées » : « UX ne modifie rien », alors que son option recommandée à J4 est la même modification.
- **Correction.** Une entrée au journal, par délégation (D-102 point 1). Elle nomme les deux choses non essayées : le retrait chez Apple, et la marque du départ dans le fichier sur l'iPhone. Juridique oublie la ligne due au porteur après coup, avec le risque (un refus coûterait 2 à 4 jours).

### 3. La phrase de J3 promet un retrait jamais joué

- Voir « Le désaccord sur J3 ».
- **Écart de mots.** Juridique écrit que la fenêtre « confirms the token revocation ». L'écran dit que c'est le joueur qui confirme : « Apple va te demander de confirmer ».

### 4. Les notes A et B ne prévoient pas deux réponses du porteur encore attendues — statut

- **L'e-mail.** Le chemin (0, point 8) pose la question samedi. La partie 11.2 de `mots-jeu-entier.md` prévoit deux phrases [e-mail] : une à l'étape 3, une dans « Privacy and data ». Elles pèsent bien plus que les 89 octets de marge. Les versions A et B n'en disent rien.
- **La raison écrite.** D-142 point 4 laisse au porteur son moment, dont « première version ». Le chemin (0, point 9) dit seulement « suppose ». Si elle entrait dans la première version, « Players write only a nickname and a circle name » et « There are no posts, comments, messages » seraient faux.
- **Correction.** Écrire en tête des deux versions : « valables sans la voie e-mail et sans la raison écrite ; à reprendre sinon ».

### 5. La version B s'écarte du chemin 3.3 sans le dire

- **Actuel** (chemin 3.3) : si la réparation n'est pas prête, les notes « n'invitent plus à quitter, et ne promettent plus l'effacement dans ce cas ».
- **Proposé** (version B) : l'étape 6 invite toujours à quitter (« Please try it last »), puis demande d'effacer.
- **Appréciation.** B est vraie dans le code et garde les phrases de D-117 point 4 d, qui supposent que l'étape 6 fait quitter. Mais c'est un autre choix que celui du chemin, et il n'est pas nommé.
- **Conséquence.** Avec B, un relecteur qui quitte sans effacer n'est jamais effacé. L'effacement à 30 jours (D-065 point 3, P-19 a, guide 6.3) n'est plus tenu pour lui. Juridique le dit, et renvoie à « avant lancement ».
- **Correction.** Dire que B remplace la consigne du chemin 3.3, et corriger le chemin. Envoyer avec B se décide et s'inscrit. Le rapport de Back-end recommande d'attendre 0022 avant l'envoi.

### 6. La version A dépend d'un code pas encore en ligne — condition, dite par Juridique

- « Review accounts and their demo circles are also erased automatically after 30 days » n'est vrai qu'avec la migration 0022. Elle est sur la branche `relecteur-1`, relue, ni fusionnée ni poussée (`relecteur-quitte-construit.md`).
- Juridique le dit. Il manque un contrôle nommé avant l'envoi : qui constate que 0022 est en ligne, et où. Le choix entre A et B doit figurer dans le message de 1.9.

### 7. Étape 5 des notes : un fait a glissé depuis 11.2 — non signalé

- **Actuel** (`mots-jeu-entier.md`, 11.2) : « Weekly titles need a full week of play, rare badges at least a week, and temperaments about eight weeks. A new demo circle will most likely show none of them yet. »
- **Proposé** (A et B) : « rare badges and temperaments several weeks: a new demo circle shows none yet. »
- **Écart.** Le Sans-Faute demande une semaine (remarque de 11.2, règles 12 à 14). « Shows none yet » devient une certitude. Le tableau de Juridique ne liste pas ce changement : il vient sans doute de la version resserrée, que je n'ai pas vue.
- **Correction.** Par exemple : « Titles and rare badges need at least a week of play, temperaments about eight weeks: a new demo circle most likely shows none yet. » À recompter.

### 8. « Rien sur les candidats » : vrai sur le fond, pas à la lettre

- **Proposé** (Juridique) : « rien sur les candidats (D-142 point 3) ».
- **Constat.** Les notes disent « The app never links a player to a party or a candidate. » C'est la ligne rouge du §9, déjà dans 11.2, pas les questions de campagne. D-142 point 3 est tenu, et la phrase resterait vraie avec ces questions (« aucun écran ne regroupe les réponses d'un joueur par candidat »).
- **Correction.** Écrire « rien sur les questions de campagne ; le mot candidate ne vient que de la ligne rouge ». Retirer « or a candidate » (15 octets de moins) serait la lecture littérale de la consigne. C'est à l'orchestrateur de choisir.

### 9. Le texte de `sortie/juridique.md`, partie 5 : changements signalés, copies à aligner

- Juridique signale quatre changements : « after 30 days », « voted on by », l'adresse retirée de « Signaler un problème », « Players can erase everything… » retiré.
- **« After » au lieu de « within »** : cohérent avec le test, qui efface à 30 jours plus une heure et pas à 30 jours moins une heure. La durée de D-065 point 3 ne change pas.
- **À aligner**, comme le veut D-117 point 4 d : `sortie/juridique.md` partie 5, `mots-jeu-entier.md` 11.2, `sortie/etape3-relecture-apple.md` (l. 178), le guide 4.5 i.
- **Non rappelées par Juridique, toujours valables** (`sortie/juridique.md`, partie 5) : « Open in Elenchos » dépend du geste essayé en 3.3 ; la phrase sur l'iPad suppose l'essai de 3.6.
- **Remarque.** « It erases the account, answers and guesses at once » reprend l'écran (« tout de suite »). L'écran ajoute les copies de secours, effacées en quatre semaines environ ; les notes non. Ce n'est pas une promesse nouvelle.

### 10. Le titre du nouveau 3.5 : « l'essai demandé par Apple » — inexact

- Apple demande que la suppression soit facile à trouver. L'essai, lui, est demandé par D-117 point 4, donc par Juridique.
- **Correction.** « l'essai d'avant l'envoi ».

### 11. Les heures, 17h30 à 18h30 : aucun écart de décision, deux retouches oubliées

- **Lecture d'UX : juste.** D-102 point 2 vise les mises en ligne et les fabrications. D-125 point 1 vise le retour en arrière. Aucune n'interdit un geste de joueur. Placer l'essai après 18h30 est une prudence, présentée comme telle.
- **Oublié dans le guide.** 3.2 geste 1 : « Vous n'y revenez qu'après 18h (3.7) ». Cela reste vrai mais ne suit plus « à partir de 18h30 ».
- **Oublié dans le chemin.** Partie 1, lundi : la ligne « Après 18h30 : l'essai de l'alerte du nettoyage » tombe à la même heure que le nouveau bloc. L'ordre des deux est à écrire.
- **Durée.** Le chemin 3.2 dit « trois minutes de plus », UX dit cinq minutes et passe le soir de 40 à 45 minutes. C'est cohérent entre le guide et le chemin, si 2.4 et 2.5 sont appliqués ensemble.

### 12. La vidéo jointe : deux textes de repli différents

- **UX** (2.4, guide 4.5 i) : ordre « les deux du parcours, la révélation, puis Quitter et Tout effacer » ; repli « joignez d'abord les deux du parcours ».
- **UX** (J1) et **Juridique** : en cas de limite, le parcours, puis la suppression, puis la révélation.
- **Correction.** Prendre le repli de Juridique dans 4.5 i.
- **Condition de Juridique, à garder visible.** Le champ « Pièce jointe » n'a pas été retrouvé dans l'aide d'Apple. Sans lui, J1 tombe, et la phrase de J2 aussi. 3.8 et 4.6 doivent rester justes dans les deux cas. La formule d'UX pour 4.6 le permet.

### 13. La parade de J4 par les Logs : à borner

- **Proposé** : vérifier dans les mots des Logs du lundi qu'aucune ligne ne nomme `APPLE_ID_CLE_CONNEXION` ni `APPLE_CLE_CONNEXION`.
- **Décisions.** L'équipe ne reçoit aucune capture du journal (D-141 point 5, complément ; D-048). D-140 point 1 borne ce que le porteur écrit.
- **Correction.** Ajouter ces deux noms aux « mots demandés » du guide du lundi. Le porteur répond par oui ou non. Ce sont des noms de réglage, pas des secrets.

### 14. Hors sources, sans conséquence pour le porteur

- **UX, 1.1** : sans le compte de test, « le père ne pourrait plus deviner ». D-111 point 1 dit autre chose : à deux, le tour du créateur existe (D-011). La phrase reste dans l'avis, pas dans le guide.
- **UX, 1.1** : « avec son père », donné comme un fait. Le guide dit « s'il est déjà entré ».
- **UX, écran C** : le tableau mêle peut-être deux variantes de « Quitter … ? ». « Ton compte et ton portrait restent » est la variante du joueur seul (D-117 point 4, `gardeSeul`). UX le dit en limite 2, et le guide ne s'appuie que sur le titre.

## Ce qui est fidèle

- D-117 point 4 d : les deux phrases, mot pour mot, aux deux places prévues, en A et en B.
- D-121 point 1 : l'encadré dit ce que « Quitter » coûterait au vrai compte, avec les mots de la décision.
- D-111 : le compte de test n'est pas utilisé.
- D-102 point 3 : l'effacement est le geste du porteur sur son compte de passage, même lecture que D-117 point 4.
- D-119 point 1 i : l'écart est nommé, rien n'est modifié. La citation exacte est « le fichier dit ce que la base garde ».
- L'écran incertain (« On ne sait pas si c'est effacé. ») renvoie bien à « J'ai déjà un compte » : le geste 9 d'UX suit les mots du jeu.
- Vocabulaire : rien qui glisse. « Labels » pour les tempéraments vient de 11.2.

## Limites

1. `docs/decisions.md` n'est pas lu en entier (761 Ko). Lus : D-065, D-102, D-111, D-117 point 4, D-121, D-125, D-139 à D-142, et une ligne de D-119. `docs/projet.md`, `docs/vision.md` et `docs/produit.md` ne sont pas relus : le §9 n'est contrôlé que par ce qu'en citent D-142 et 11.2. C'est contraire à la règle commune.
2. P-19 a n'a pas été retrouvé dans le journal : seul « P-19 » y figure (l. 507). Je le tiens de `sortie/juridique.md`, partie 5, et du rapport de Back-end.
3. Je n'ai pas vu la version resserrée des notes (scratchpad). L'écart 7 peut venir d'elle. Je n'ai recompté aucun octet.
4. Côté code, je n'ai lu que `jeu/public/ecrans/reglages.js` (l. 440 à 499) et `jeu/public/textes/reglages.js` (l. 120 à 212). Le retrait chez Apple côté serveur n'est pas lu. La branche `relecteur-1` n'est connue que par son rapport.
5. Non vérifié : les ancres des ajouts d'UX en 1.3 et 3.2 du guide, le guide de l'alerte (J5), les parties 6 et 9 du chemin, `etape3-relecture-apple.md`.
6. L'anglais des notes et la clarté du guide ne sont pas jugés ici : c'est le travail du Vérificateur.
7. À voir avec de vraies personnes : la question de D-117, « Tu veux supprimer ton compte : que touches-tu ? », reste due. L'essai du porteur ne la remplace pas, et les deux avis le disent.

Fichiers :
- docs/etape-6/rapports/essai-suppression-iphone-ux.md
- docs/etape-6/rapports/essai-suppression-et-notes-juridique.md
- docs/etape-6/rapports/relecteur-quitte-construit.md
- docs/etape-6/pas-a-pas-app-store.md
- docs/etape-6/chemin-app-store.md
- docs/etape-6/sortie/juridique.md
- docs/etape-6/mots-jeu-entier.md
- docs/decisions.md
- jeu/public/ecrans/reglages.js
- jeu/public/textes/reglages.js
