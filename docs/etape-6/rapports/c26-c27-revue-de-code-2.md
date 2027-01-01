<!-- Revue de code (autre modèle), 1er janvier 2027 : les corrections de C26 et C27 et la table des groupes, recopié mot pour mot par l'orchestrateur (1er janvier 2027). -->

**Verdict : à fusionner** (trois commits relus : `61296368`, `9170d453` pour mémoire, `3c96a99d`). Les deux bloquants sont levés ; il reste des remarques non bloquantes, dont une petite correction conseillée sur la table d'équivalence.

## Résultats des commandes (sur `3c96a99d`, dans `(scratchpad) wt-c26/jeu`)

| Commande | Résultat |
|---|---|
| `node --test "tests/socle/*-sans-base.test.ts"` | 325 tests, 325 passent, 0 échec |
| `npm run typer` | 0 erreur |
| `npm run typer:interface` | 0 erreur |
| `npm run controle` | OK ; vrai lot : 34 textes, OK |

- Les résultats sont identiques sur `61296368`, avant le commit de Contenu.
- Les comptes du vrai lot n'ont pas bougé depuis `main` : C4 1 note, C16 6 confirmés, C17 4, C18 10, C22 1 note, C24 6 confirmés et 1 note, C27 2 notes.
- Les tests avec base n'ont pas tourné : les lignes 329 et 332 de `textes.test.ts` restent adaptées à l'aveugle.
- Je n'ai pas ouvert le vrai lot : « entièrement en 17 » reste la parole de Back-end. `npm run controle` le confirme en partie, puisqu'une législature hors liste ou un groupe d'une autre législature aurait bloqué.

## Le commit de Contenu (`3c96a99d`)

- Il ne change que la constante : 11 lignes ajoutées dans `jeu/src/serveur/controles-textes.ts`, rien d'autre.
- La forme passe le test : 11 organes de 2022-2024 tous distincts, 10 équivalents distincts, identifiants au bon format, aucun identifiant des deux côtés. Les deux organes socialistes pointent vers le même équivalent.
- Les identifiants concordent avec ce que je sais de mémoire des organes des deux législatures. Je n'ai pas pu les vérifier en ligne.
- Le commentaire au-dessus de la table dit encore « À remplir par Contenu » : à mettre à jour. Le rapport de Back-end qui la dit vide est lui aussi dépassé.

## Les points de ma première revue

| Point | État | Constat |
|---|---|---|
| B1, vote pas encore eu lieu | Traité | `controles-textes.ts`, ligne 1401 (de `61296368`). Un vote du jour de l'import ou d'après est refusé (« vote après l'import »), avec ou sans premier jour, un seul constat par texte. Rejoué en mémoire, et testé avec les deux options ensemble. |
| B2, citation inventée | Traité | Retirée du code et de FORMAT.md, remplacée par « lecture de Back-end, qui précise D-080 point 4 ». Reste à inscrire dans `docs/decisions.md`. |
| R1, législature en liste fermée | Traité | 15 et 18 sont refusés (rejoué). 99 est refusé en ligne par C31 (`textes.ts`, ligne 308), textes et lignes de groupes ; hors ligne, il passe. Le choix est juste : le seul import en ligne du lot inventé est le test adapté ligne 332. |
| R2, auteur d'un groupe homonyme | Traité | Toutes les lignes de ce nom dans la chambre comptent comme employées. Contrepartie acceptable : une ligne 16 inutile passe si un auteur porte ce nom. |
| R3, égalité des groupes | Traité, avec la réserve N1 | C22 compte par identifiant d'organe ; un groupe sans équivalent est refusé, réserve comprise. La table est remplie. |
| R4, test d'E11 | Traité | Il appelle maintenant le contrôle : le vote au délai pile passe ; les votes du jour d'ouverture, du jour de jeu et de trois jours après sont refusés. Ces trois cas sont loin de la borne ; la borne exacte reste tenue par le test voisin. |
| R5, test des bornes | Non traité dans le test | Le commentaire dit maintenant « vérifiées par Contenu sur la copie de l'open data du 26 décembre 2026 ». Suffisant. |
| R6, note d'un sur trois | Traité | Le seuil reste 9 sur un lot court. La fenêtre compte toujours 28 textes et non 28 soirs : assumé par l'auteur. |
| R7, nom de l'organe renommé | Traité | Deux lignes pour un groupe renommé, dans FORMAT.md et dans la table. L'apostrophe courbe n'est tolérée qu'à la comparaison avec la copie (ligne 1040) ; le fichier reste en apostrophe droite. Aucun autre endroit ne compare ces noms. |
| R8, réserve et entrée | Inchangé | Trop strict, jamais dangereux. |
| Sens de « service » | Non tranché | 13 jours avant l'ouverture, 6 si le délai passe à 7. À faire confirmer avant de passer à 7 ; l'auteur le signale. |

## Défauts nouveaux (aucun bloquant)

**N1. Un équivalent inconnu devient un groupe de plus dans le compte.**
- Fichier : `controles-textes.ts`, lignes 1148 à 1158 (de `61296368`).
- Scénario, rejoué : une ligne de la table pointe vers `PO424242`, ou vers un organe de 2022-2024. Cet identifiant entre dans le compte comme un groupe supplémentaire, et C22 bloque avec « égalité des groupes » sur `PO424242`, message trompeur.
- L'import du serveur ne passe pas la copie de l'open data : rien d'autre ne rattrape une faute de frappe.
- Correction : refuser tout équivalent qui n'est pas un groupe de l'Assemblée du lot (la copie si elle est là, sinon la liste connue), avec un motif propre. Ajouter au test de forme que chaque `actuelle` est un organe de la législature 17.
- La table d'aujourd'hui n'est pas touchée : c'est une protection pour ses prochaines modifications.

**N2. Le lot inventé au premier jour par défaut est refusé en local jusqu'au 5 janvier.**
- Fichier : `outils/lot-invente.ts`, ligne 73.
- Scénario, rejoué : `lotInvente()` sans option donne un dernier vote au 5 janvier 2027. Importé aujourd'hui avec l'horloge réelle, 5 textes sont refusés (« vote après l'import »).
- Plus généralement, tout premier jour à plus de 41 jours de l'import casse.
- Les tests ne sont pas touchés : ils fixent l'horloge. Correction possible : le dire dans l'aide de l'outil, ou dater les votes plus loin.

**N3. Un lot entièrement de 2022-2024 n'a toujours aucune mesure d'égalité** (rejoué : une note, aucun blocage). Cas impossible avec le vrai lot, qui porte déjà 34 textes actuels ; à garder en tête.

**N4. La table vit dans le code.** Tout changement d'équivalence demande une mise en ligne du code, et non un simple dépôt de lot. Acceptable à ce stade.

**N5. La fusion touche `textes.ts`** (quatre lignes) : conflit possible avec le travail en cours sur le serveur, comme l'auteur le signale.
