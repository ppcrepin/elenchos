<!-- Vérificateur, la version minimale seule, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# La version minimale seule : le Vérificateur

**VERDICT : OK avec corrections mineures.** Le report est permis et le guide court est juste sur le fond ; six retouches de mots, dont une contradiction interne (« jamais la valeur d'un réglage » alors qu'on lui demande d'écrire 25) et un blocage inutile si la 26 est déjà installée demain matin.

**NOTE DE CLARTÉ : 8/10.** Une page, six gestes, une ligne à renvoyer. Seul le geste 5 se fait sans que le lecteur sache pourquoi.

Fichier jugé : `docs/etape-6/sortie/version-minimale-seule.md`

## 1. Le report de l'alerte : permis sans le porteur

- **Aucune source n'exige l'alerte avant l'envoi ni avant la sortie.**
  - D-125 point 2 décide le principe du message, sans date.
  - D-126 point 8 fixe l'heure du réglage et cinq conditions de Juridique. Aucune n'est une échéance.
  - D-146 point 3 : l'essai « le lundi 28 si le calendrier tient ». Le lien de coupure, lui, est écrit « avant l'envoi » ; pas l'alerte.
  - `docs/etape-6/sortie/juridique.md` ne cite pas l'alerte du tout. `rapports/alerte-porteur-menage-juridique.md` la dit « non bloquant ».
  - `chemin-app-store.md` partie 6 : les gestes reculent « sauf l'alerte du nettoyage, qui ne dépend pas de la version 25 ». La version minimale est la seule condition de Juridique avant l'envoi (3.1).
- **La délégation tient** : c'est un choix de calendrier, le porteur a lui-même arrêté le geste, et le guide le lui dit en tête.
- **Ce que le report implique, à dire et à inscrire :**
  - **Le calendrier.** Rien ne change chez Scalingo pendant la relecture d'Apple. Si l'alerte n'est pas posée avant l'envoi (mardi 29 au soir au plus tôt), elle attend la réponse d'Apple, soit plusieurs jours. D'ici là, un jour sans nettoyage ne prévient personne : c'est l'état actuel, mais le guide ne le dit pas.
  - **La preuve de « Emporter mes données » sur l'iPhone (D-143 point 2, J5).** Elle devait venir ce matin de la lecture de `cree_le`. Avec le report, elle disparaît, sauf s'il a déjà enregistré le fichier. J5 dit qu'un échec est « un défaut à signaler avant l'envoi ». Or « trop compliqué » peut vouloir dire que le fichier ne s'est pas enregistré ou pas ouvert. C'est le point le plus important : il faut le savoir avant l'envoi (correction 6).
  - **Décisions touchées, à citer dans l'entrée du journal :** D-145 e (ne prévoyait que l'alerte seule, pas l'inverse), D-146 point 3 (l'essai glisse), D-143 J5. `chemin-app-store.md` partie 1 (lundi) et partie 6 (gestes 7 et 12) sont à mettre à jour.

## 2. Exactitude et sûreté du guide court

- **Un `ALERTE_PORTEUR` à moitié écrit ne gêne rien : exact, lu dans le code.**
  - Vide ou non enregistré : absent (`config.ts`, `val`, l. 184-187).
  - Illisible : nommé dans la ligne « reglages incomplets », vaut `null`, rien ne part (`config.ts` l. 291-296 ; `principal.ts` l. 109).
  - Il n'entre pas dans `peutDemarrer` (l. 399-400) : le serveur démarre.
  - Bonne forme mais un signe faux : zéro compte trouvé, rien ne part (`alerte.ts` l. 100-108).
  - Seul cas non dit : la valeur est juste. L'alerte est alors en service après le Restart, sans essai. Sans danger : le message ne va qu'à son compte. À savoir côté équipe, pas à écrire au porteur.
- **`/api/etat` suffit pour la valeur : exact.** Une valeur illisible vaut 0 (`config.ts` l. 275-279) et la page montre le nombre lu, même refusée (`serveur.ts` l. 315). Lire `25` prouve aussi que le nouveau serveur répond. La recherche dans les Logs n'ajoute rien.
  - Manque : le cas « un autre nombre » et le cas « la page montre autre chose », que le guide long traitait (correction 3).
- **`CLE_CONNEXION` couvre les deux noms : exact.** C'est une sous-chaîne de `APPLE_ID_CLE_CONNEXION` et d'`APPLE_CLE_CONNEXION`, et rien d'autre dans `jeu/src` ne la contient (`config.ts` l. 270). La condition de J4, « une ligne écrite après le redémarrage », est reprise.
  - Réserve : « Clés Apple : non » se lit à l'envers (« pas de clés »). Garder les mots déjà fixés, « Clés Apple nommées » (correction 4).
- **Le retour en arrière est juste** (0, puis Restart, rien de perdu : guide long, « Revenir en arrière »). Deux manques : attendre deux minutes avant de rouvrir, et la plage interdite. Un départ à 17h20 mènerait à un retour en arrière vers 17h35 (correction 1).
- **Divergence : `1.0 (25)` seul.** Le guide long dit « 25 ou plus ». Demain matin, si la 26 est installée, il s'arrêterait pour rien (correction 2).
- **Contradiction : « Nous écrire la valeur d'un réglage » est interdit, mais la ligne finale lui fait écrire 25** (correction 5).

## 3 et 4. Décisions écartées, lignes rouges

Rien à signaler. La condition de Juridique « effacer le fichier ensuite » (D-126 point 8 b) est bien gardée.

## 5. Sur-promesses

« Nous vous proposerons plus tard une façon plus simple » : c'est une promesse. Elle est acceptable si l'équipe la tient avant l'envoi ou le dit.

## 6. Clarté, forme D-082

- Le corps n'a ni code de décision ni sigle, et les renvois sont à la fin.
- Le geste 5 n'a pas de raison : le lecteur cherche un mot inconnu sans savoir pourquoi (correction 4).
- Le signe ▲ a disparu, sans phrase pour un écran différent (correction 3, dernière ligne).

## 7. Format

Rien à signaler : aucune question posée.

## 8. Niveau d'exigence

Atteint après corrections. Le circuit est à compléter : relecture de Cohérence et entrée au journal avant l'envoi.

## CORRECTIONS PROPOSÉES

1. **« Quand. »** Remplacer par : « **Quand.** Maintenant, ou demain matin. Jamais entre 17h et 18h30. Ni si vous savez qu'un proche, votre père par exemple, joue dans Chrome à ce moment-là. »
2. **Geste 1.** « Vous devez lire `1.0 (25)`, ou un nombre plus grand, et un bouton « Ouvrir ». »
3. **Geste 4**, ajouter deux tirets :
   - « Vous lisez un autre nombre : corrigez la valeur chez Scalingo, `25` exactement, puis refaites les gestes 3 et 4. »
   - « La page montre autre chose : écrivez-nous « La page ne montre pas la ligne attendue. » »
   
   Et, juste sous le titre « Les gestes » : « Si un écran ne ressemble pas à ce qui est écrit, arrêtez-vous et écrivez-nous ce que vous voyez, en quelques mots. »
4. **Geste 5**, première phrase : « Un dernier contrôle, pour l'envoi à Apple : le serveur lit-il bien ses deux clés d'Apple ? S'il ne les lit pas, il écrit leur nom au démarrage. Revenez chez Scalingo, onglet **Logs**. » Le reste ne change pas. Dans la ligne finale : « Version minimale lue : 25. Clés Apple nommées : non. iPhone : normal. »
5. **« Ce que vous ne faites jamais »**, second tiret : « Nous écrire la valeur d'un autre réglage. Le 25 est le seul nombre que vous nous écrivez. » Au geste 6, après « puis **Restart** » : « Deux minutes plus tard, quittez Elenchos et rouvrez-le : le jeu revient, rien n'est perdu. »
6. **Premier tiret du haut** : « Si vous avez déjà enregistré le fichier de vos données sur l'iPhone, effacez-le : […]. Dites-nous seulement, à la fin, « Fichier : arrivé ». Si vous n'êtes pas allé jusque-là, « Fichier : pas essayé ». S'il ne s'est pas enregistré ou pas ouvert, « Fichier : bloqué ». » Sous la première phrase en gras, ajouter : « D'ici là, comme aujourd'hui, rien ne vous prévient un jour où le nettoyage ne passe pas. »
7. **Renvois** : « il en garde les gestes 4 bis, 5, 6 (les clés Apple) et 6 bis ». Ajouter : « Touche D-145 e, D-146 point 3 et D-143 J5 ; `chemin-app-store.md`, parties 1 et 6, à mettre à jour. »

## CE QUI EST CORRECT

- Le titre, l'ordre des six gestes, la durée.
- Le paragraphe « Le réglage du jour » (exact contre 3.1 et le guide long).
- « Laissez-le tel quel : il ne gêne rien. »
- Le contrôle par `/api/etat` avant l'iPhone.
- La recherche unique de `CLE_CONNEXION`.
- Le retour à `0`.
- L'interdit des captures.

## Limites

- Lecture seule : rien n'a été joué. Les mots des écrans de Scalingo et de TestFlight (crayon, Restart, forme de l'heure des Logs) ne sont pas vérifiés.
- Si l'onglet Logs affiche une autre heure que celle de Paris, « après votre Restart » peut donner un faux « non » au geste 5. Je crois que Scalingo affiche l'heure de Paris, de mémoire. Le porteur a déjà fait ce contrôle deux fois : l'équipe le sait mieux que moi.
- Je n'ai pas vérifié que la mise en ligne de ce matin est faite et contrôlée. Le guide long demandait de passer après elle.
- Je n'ai pas relu `docs/projet.md` ni `docs/vision.md` en entier (délai de 4 minutes). J'ai lu les décisions citées, pas le journal entier.
- Je ne sais pas ce que « trop compliqué » recouvre : la longueur du guide, ou un écran de l'iPhone qui n'a pas marché. La correction 6 le fait dire sans question ouverte.
- Second regard, pas regard indépendant.
