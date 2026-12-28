<!-- Dernier coup d'œil du Vérificateur, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# D-187 : le dernier coup d'œil du Vérificateur

**VERDICT : OK avec une correction mineure.** Une seule phrase du corps est trop forte ; le reste du message et le QCM sont exacts contre D-187 et les sources.

Fichiers relus : `docs/etape-6/message-depart-en-journee.md`, `docs/etape-6/rapports/depart-en-journee-message-ux.md`, et les lignes de D-187 touchées par R1 à R3 dans `docs/decisions.md`.

## La correction

**Ligne 18, « Rien ne bouge ensuite jusqu'au 18h suivant. »** Trop fort à la lettre. La règle de D-187 point 2 dit seulement qu'aucun proche ne passe d'un cercle à un autre. Deux choses bougent encore : un départ enlève une réponse et un visage (ligne suivante du message), et une entrée peut ajouter les membres que le joueur ne connaissait pas (Game design, deux écarts, partie 3). Remplacer par :

> Ensuite, aucun proche ne change de cercle jusqu'au 18h suivant.

## Ce qui est exact (ne pas retoucher)

- **M1 à M4 sont bien repris.** « Tous trois sont aussi dans un autre cercle, « Cousins », et y invitent Marie » est juste : le cercle existe, il a trois membres, rien n'est affirmé sur sa création.
- **« Marie a déjà ouvert le jeu »** est présent dans le corps et dans la question du QCM.
- **« Dès le 18h suivant »** (UX) est plus exact que « le lendemain » : la place du jour vaut jusqu'au 18h suivant (D-187 point 2).
- **« S'efface dans la nuit qui suit »** : conforme à Juridique, aucun chiffre promis. La réserve Back-end est bien notée dans l'en-tête.
- **« Une donnée de plus, que notre agent juridique n'a pas encore examinée »** : appuyé par Game design (premier avis : « c'est une donnée de plus » ; « la règle recommandée n'a besoin ni d'une réponse, ni de ce que chacun a vu »).
- **« Il est dans la version en ligne »** : D-187 point 1.
- **La phrase des deux relecteurs** et son renvoi (Cohérence : à nous ; le Vérificateur : à vous) : attribution juste.
- **Le QCM** : les deux options sont fidèles ; « plus long à construire », sans source, a bien disparu.
- **R1 à R3** : présents dans D-187 (lignes 4452, 4466, 4497).

## Limites

- **Coup d'œil de 5 minutes.** Je n'ai pas relu les sources au-delà de ce que j'avais ouvert à la seconde passe. La ligne 4466 (R1) est vue par recherche, pas lue en entier.
- **« Les noms ne se révèlent qu'à 18h »** : je m'appuie sur D-010 point 1 tel que D-187 le cite, sans avoir relu `produit.md`.
- **« S'il en reste »** (option 2) est une déduction d'UX, raisonnable, sans source.
- **Toujours dû avant l'envoi :** la confirmation de Back-end que le ménage tourne chaque nuit.
- **Second regard, pas regard indépendant** : ce message reprend mes propres corrections.
- **Interdits respectés.** Rien modifié ; rien ouvert sous `jeu/textes/`, `docs/essai/`, ni les rapports `tension-t-*`.
