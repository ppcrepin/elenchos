<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 3, dixième tour : la revue de code

**Verdict : OK.** Aucun constat bloquant. Les trois commits (`2d74070`, `7c780a8`, `13f48cc`) font ce qu'ils disent.

## Ce qui a été rejoué

Sur une copie de `13f48cc`, avec une base jetable sur le port 55054, fichier `jeu/tests/socle/phrase-semaine.test.ts` seul.

| Épreuve | Résultat |
|---|---|
| Code exact | 20 sur 20 |
| B : `x.jour === dimanche` retiré (`jeu/src/serveur/badges.ts`, l. 293) | 19 sur 20, seul Wil tombe : la relecture donne « Cette semaine, entre sécurité et liberté, tu as le plus souvent choisi la sécurité. » |
| B, recherche prise par la fin (l'autre ordre) | 19 sur 20, seul Wil tombe, Xavier passe encore |
| B bis : le second portrait retire toutes les réponses en retard (l. 300) | 19 sur 20, seul Xavier tombe : plus de phrase à 21h |
| Code exact remis (comparé octet pour octet à `13f48cc`), trois passes de suite | 20 sur 20 à chaque passe |

## Constats (bloquants)

Aucun.

## Les trois points demandés

1. **Les deux tests prouvent ce qu'ils disent** (`jeu/tests/socle/phrase-semaine.test.ts`, l. 530 à 557).
   - Chacun ne tombe que sous sa contre-épreuve, comme le rapport du constructeur le dit.
   - **Pas d'ordre, d'heure ni de hasard** : l'horloge est celle du test, réglée à chaque lecture, et les numéros de cercle 21 et 22 ne servent à personne d'autre. Wil n'a qu'une réponse en retard. Xavier passe sous B dans les deux ordres de la recherche.
   - **`marquerEnRetard` (l. 527-528) ne rend pas le test trompeur.**
     - Elle écrit par la connexion d'administration, comme les `INSERT` de l'aide `joueur` du même fichier.
     - Elle ne touche que `en_retard`, sur une réponse du jour : la contrainte de la table (`0001-tables.sql`, l. 217) est respectée.
     - Le déclencheur de `reponse` ne porte que sur `joueur_id` et `consentement_id` (`0002-cloisonnement.sql`, l. 248) : rien n'est contourné de ce côté.
     - L'état obtenu est celui que le serveur écrit pour une réponse donnée de 18h à 18h10 (`routes/repondre.ts`, l. 309).
     - La réponse en retard du dimanche de Xavier, elle, passe par le vrai serveur.
2. **Commentaires (`7c780a8`)** : les dix lignes retirées et les dix ajoutées sont toutes des lignes de commentaire entières, dans `roles.ts`, `badges.ts`, `emporter.ts` et `reglages.test.ts`.
   - Le texte est identique, hors « migration 0013 » devenu « la migration de la lecture d'avant » et les retours à la ligne.
   - Il ne reste aucun « 0013 » dans `jeu/src`, `jeu/tests` et `jeu/outils`, hors du fichier de migration lui-même.
3. **Lignes coupées (`13f48cc`)** : seules des lignes de commentaire changent. Une fois les retours à la ligne retirés, le texte est identique dans les deux fichiers.

## Remarques (non bloquantes)

1. `jeu/tests/socle/phrase-semaine.test.ts`, l. 528 : `marquerEnRetard` ne vérifie pas qu'une ligne a bien été changée. Avec un rang sans réponse, elle ne ferait rien, sans le dire. Aujourd'hui les deux contre-épreuves prouvent que les deux marques prennent. Une assertion `rowCount === 1` le tiendrait à l'avenir.
2. `jeu/tests/socle/phrase-semaine.test.ts`, l. 549 : le test de Xavier ne distingue pas quelle réponse en retard la recherche prend. C'est voulu et dit dans le rapport : c'est Wil qui tient ce point.
3. Il reste des lignes d'en-tête de plus de 120 signes : `phrase-semaine.test.ts`, l. 1 (126), 13, 33, 39, 58, 59 ; `versions-des-textes.test.ts`, l. 4 et 18. Le rapport le dit : seules les deux lignes nommées par la revue ont été coupées.

## Migration : non

Aucun fichier sous `jeu/src/base/migrations/` ne change entre `958c377` et `13f48cc`. Dans `jeu/src/base`, seul `roles.ts` change, pour un commentaire.

## Limites

- Je n'ai fait tourner que `phrase-semaine.test.ts`. Je n'ai rejoué ni le socle entier (795 annoncés), ni le typage, ni le contrôle, ni la construction.
- Pour les commits 2 et 3, la preuve est une comparaison de texte, pas un test : toute ligne changée commence par `//`, et les textes sont égaux une fois remis à plat.
- La contre-épreuve B bis est ma lecture de « retirer toutes les réponses en retard du second portrait » : `filter((x) => !x.enRetard)` à la place de `filter((x) => x !== retard)`.
- Je n'ai pas refait à la main les calculs de W et de centre (9,5 ; 0,48 ; 6,5 / 14,5) : les contre-épreuves montrent que les joueurs sont bien du côté dit.
- Revue faite sur un autre modèle que celui des auteurs : un second regard, pas un regard indépendant.
- Ménage fait : base arrêtée, `(base jetable de la revue)` et `(copie de sonde de la revue)` effacés, aucun processus détaché. Rien n'est modifié dans `/home/user/elenchos`. Les quatre fichiers modifiés sous `jeu/outils/video/` y étaient avant cette revue et ne viennent pas d'elle.
