<!-- Rapport de l'auteur, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La taille fixe : les dernières corrections, le rapport de l'auteur

Les quatre corrections sont appliquées mot pour mot, en un seul commit : **0c0fd8cd**, après 00790381. Rien n'est poussé. Il n'y a pas de migration, et rien n'a changé sous `jeu/textes/` ni sous `docs/essai/`.

## Ce qui a changé

- **Correction 1, le 429 part nu.**
  - `serveur.ts` :
    - `trop()` remet `suivi.tailleFixe = false`, avec le commentaire de la relecture ;
    - la dernière phrase du commentaire d'avant le limiteur est remplacée.
  - `DECISIONS-TECHNIQUES.md`, section 1.18 :
    - « le 429 (le limiteur), » est retiré de la puce des refus ;
    - la phrase « Le 401 et le 429, eux, restent bourrés : le limiteur les plafonne. » est remplacée par le texte donné.
  - `taille-fixe.test.ts` : le commentaire est réécrit, et les assertions deviennent `nu(refus, 429, 'le limiteur', refus.statut)`.
- **Corrections 2 à 4 :** les quatre chaînes de `taille-fixe-sans-base.test.ts` sont réécrites comme demandé.
  - Historique, compte et rejoindre sont dans `HORS_TAILLE_FIXE`.
  - Durée-raison est dans `HORS_DEMANDES`. C'est la ligne visée : la ligne de la même route dans `HORS_TAILLE_FIXE`, « noté, toujours », ne change pas.

## Ajouts hors du texte de la relecture

Ils sont tous dans le même commit :
- **Deux commentaires de `serveur.ts` disaient encore le 429 bourré.** Je les ai mis d'accord : la note de `TAILLES_FIXES` dit maintenant « sauf les refus d'avant le limiteur et le 429 », et le commentaire du `catch` dit « session, corps, panne ; pas le 429 ».
- **Le titre et un commentaire du dernier test avec base nomment le 429.**
- **Le 401 restait bourré, mais aucun test ne le prouvait.** J'ai ajouté trois assertions sur la première demande au jeton inconnu : statut 401, taille de la route, type de taille fixe.

## Contrôles

- **tsc ×2 et `controle` :** OK. La sortie est dans `(scratchpad) backend-taille-controle.txt`.
- **Tests sans base, règles et interface :** 450 sur 450.
- **Suite avec base complète :** 1 092 sur 1 092, sur une base neuve, un dossier temporaire, port 54375 vérifié libre. Elle est arrêtée et effacée.
- **Un faux résultat, écarté.** Ma première tentative sur le port 54373 s'est arrêtée au contrôle du port : il était encore occupé après l'arrêt d'une base. Le « 1 092 » affiché alors venait de l'ancien fichier de sortie. J'ai effacé ce fichier, puis relancé sur 54375. Le chiffre ci-dessus vient de cette seconde passe.
- **Mutation :** avec la ligne `suivi.tailleFixe = false` retirée, le test avec base échoue sur « le limiteur : sans espaces ». Le fichier est remis, vérifié par `cmp`.
- Le lien `node_modules` est retiré. Aucun processus détaché.

## Limites

- **Les tests du navigateur n'ont pas été relancés.** Ce tour ne touche ni `public/` ni une réponse servie avec succès.
- **Le plafond du 401 n'est pas vérifié par un test.** Les chiffres (300 par client, 30 000 en tout, par quart d'heure) sont repris de la relecture et de `LIMITES`. Le test vérifie seulement qu'un 401 garde sa taille.
- **Le port 54373 est resté occupé après l'arrêt d'une de mes bases.** Je n'ai pas cherché pourquoi ; aucun processus PostgreSQL à mon nom ne tourne.
