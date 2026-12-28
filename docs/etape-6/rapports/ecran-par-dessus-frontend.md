<!-- Front-end, passer un écran par-dessus sans rien jouer, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Passer un écran par-dessus sans rien jouer : Front-end

Ce relevé vient du code de `jeu/public/` et des mots de `jeu/public/textes/`. Aucun de ces quatre écrans n'a d'onglets. Ils peuvent s'enchaîner dans cet ordre : révélation, puis arrêt, puis annonce. La carte, elle, bloque tout le reste tant que l'accord n'est pas donné (`ecran.js` l. 114).

## 1. La carte d'accord (`ecrans/entree.js` l. 822-895, 1234-1249)

- **Le geste.** Touchez **Non merci**, puis **Réglages ›** sur l'écran suivant. Le titre de cet écran suivant est « D'accord. Sans ton accord, tu ne peux pas répondre aux textes. ».
  - On arrive sur les Réglages entiers, sans onglets, avec « Pseudo » puis « Connexion : Google » et **Me déconnecter** (`reglages.js` l. 304-316, 825-833).
  - L'onglet Moi est impossible à atteindre tant que l'accord n'est pas à jour. Le geste 2 du morceau (« Moi › ⚙ Réglages ») ne marche donc pas dans ce cas.
- **Ce que le serveur note.**
  - Le simple affichage de la carte envoie une marque (`POST /api/vu`, objet `carte`, l. 456-458). Avec elle, le compte de test ne reçoit plus le message de 18h ni ceux d'arrivée, jusqu'à ce qu'il accepte.
  - « Non merci » n'envoie rien. « Réglages › » ne fait que lire les Réglages.
  - Après « Me déconnecter », l'app revient à l'accueil, comme depuis Moi (l. 451-459).
- **Obligation.** Aucune. Mais « J'ai 15 ans ou plus, j'accepte » enregistrerait l'accord pour le compte de test : c'est accepter quelque chose, il faut l'éviter.
- **Piège.** Sur l'écran après « Non merci », « Tout effacer » est juste au-dessus de « Réglages › » (l. 874-884).

## 2. Une révélation à ouvrir (`ecrans/revelation.js` l. 200-234, 287-293, 621-631)

- **Le geste.** La croix **×** en haut à droite (VoiceOver dit « Fermer »). Elle est présente sur tous les écrans de la révélation, même pendant le chargement. « Jouer », sur le dernier écran, fait la même chose. Ne touchez ni « Suivant » ni le rond « ? ».
- **Ce que le serveur note.**
  - L'affichage note déjà, avant tout toucher, la révélation comme vue et l'étape où elle reprend (`POST /api/vu` objet `revelation`, et `POST /api/revelation/etape`). Le compte de test compte donc dans le total « révélation ouverte le soir même » de ce jour (D-066 point 4).
  - La croix n'envoie rien. Elle fait relire l'état, et la révélation ne se rouvre plus d'elle-même.
- **Obligation.** Aucune.

## 3. L'écran d'arrêt (`ecrans/reglages.js` l. 1198-1223)

- **Le geste.** **Compris**. C'est la seule sortie, à part « Tout effacer dès maintenant », qu'il ne faut pas toucher. Le titre est « Elenchos s'arrête le {date} ».
- **Ce que le serveur note.** « Compris » envoie `POST /api/vu` (objet `fin_du_test`) : cet écran ne revient plus pour ce compte. C'est une prise de connaissance, pas un accord.
- **Obligation.** Aucune. L'écran ne vient que si la date d'arrêt est réglée sur le serveur (D-075).

## 4. Une annonce (`ecrans/cercles.js` l. 1295-1306, 1360-1376, 1415-1444)

- **Le geste.** **Continuer**, seul bouton en bas, sous le nom du cercle et un visage.
- **Ce que le serveur note.**
  - « Continuer » envoie `POST /api/vu` (objet `annonces`, tous les cercles). Les annonces d'arrivée et leur score s'effacent pour ce compte (`cercles.js` l. 1292).
  - Puis l'app ouvre seule l'onglet **Le Cercle** (l. 1301). Cette ouverture envoie `POST /api/geste` (`cercle_pendant_deviner`, compté seulement si une manche est en cours), et parfois la marque « cercle lancé ».
- **Obligation : oui, dans un cas.** Si le compte de test a invité quelqu'un, l'écran devient « Et {pseudo} ? Sa réponse ? ». On ne peut en sortir qu'en choisissant une position puis en touchant « Voir sa réponse » : c'est jouer. Il n'y a ni croix, ni onglets, ni retour (l. 1361-1375). Il faut s'arrêter et vous écrire. Pendant le chargement, « Continuer » reste grisé.

Au passage : ouvrir **Moi** peut aussi marquer comme vue la « barre pleine » du portrait du compte de test (`moi.js` l. 211-221). C'est sans effet ailleurs.

## Phrase proposée (à la place du geste 1 du morceau 6.3 bis)

> 1. Ne touchez pas l'onglet **Aujourd'hui**. Avant les onglets, un ou plusieurs écrans peuvent s'ouvrir, sans onglets en bas. Pour chacun, un seul geste :
>    - un bouton « J'ai 15 ans ou plus, j'accepte » : touchez **Non merci**, puis **Réglages ›**. Ne touchez pas « Tout effacer ». Vous êtes dans les Réglages : passez au geste 2, à « Lisez la ligne « Pseudo » ».
>    - une croix **×** en haut à droite : touchez la croix, rien d'autre.
>    - « Elenchos s'arrête le … » : touchez **Compris**. Ne touchez pas « Tout effacer dès maintenant ».
>    - un visage et **Continuer** en bas : touchez **Continuer**. Le Cercle s'ouvre : n'y touchez pas.
>    - « Et … ? Sa réponse ? » : ne touchez à rien, et écrivez-nous seulement : « Écran : Sa réponse ? »
>    - tout autre écran sans onglets : ne touchez à rien, et écrivez-nous son titre.
>
>    Quand les onglets sont en bas, touchez **Moi**.

Pour l'équipe : après « Écran : Sa réponse ? », Back-end lit le cas avant tout autre geste.

## Décisions antérieures touchées

Aucune. La phrase corrige le morceau 6.3 bis : son geste 2 suppose que Moi est accessible, ce qui est faux si la carte s'affiche.

## Limites

- J'ai lu le code du dépôt sans rien exécuter. Je n'ai pas vérifié que la version installée sur l'iPhone est la même.
- C'est le serveur qui décide lesquels de ces écrans viennent pour le compte de test, à 16h20 ou à 18h45. La carte n'apparaît que si sa version a changé depuis l'accord de ce compte. À confirmer par Back-end.
- Une révélation qui s'affiche est notée vue avant tout geste. On ne peut pas l'éviter, seulement la fermer.
- Je n'ai pas vu de marque « vu » affichée chez un autre joueur, mais je n'ai pas lu tout le serveur. « Votre père ne voit rien » reste à confirmer par Back-end.
- Si l'app revient sur Aujourd'hui après un de ces écrans, cet affichage peut marquer comme vue la phrase « Tu as rejoint … » du compte de test. Il suffit de toucher **Moi** sans rien d'autre.
- Je ne traite pas les écrans qui sortent du brief : un lien qui arrive, le défi arrêté, nommer un cercle.
- Je n'ai lu ni `docs/decisions.md` ni `docs/projet.md` en entier, seulement D-066, faute de temps.
- À tester sur l'iPhone : la croix doit se toucher facilement, en haut à droite, sous l'encoche.
