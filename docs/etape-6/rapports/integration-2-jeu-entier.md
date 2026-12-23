# Intégration 2 : le jeu entier, lots 0 à 6

*Recopié par l'orchestrateur.*

Les six lots sont réunis sur une seule branche, avec les sept raccords demandés. Toutes les vérifications passent sur l'état final. Rien n'a été poussé.

## Branche

- **Nom :** `integration-2-jeu-entier`, dans un dossier temporaire.
- **Tête :** `593e3cf`.
- **Point de départ :** la branche de travail à `8e6a58d`. Elle est depuis à `48400ec`, mais n'a changé que `docs/` : la mise à jour sera sans conflit dans `jeu/`.
- Je n'ai touché ni à la branche de travail, ni à `main`, ni à l'intégration 1.

## Fusions (`--no-ff`, dans l'ordre du brief)

| Ordre | Lot | Commit de fusion | Conflits |
|---|---|---|---|
| 1 | Lot 0, socle et contrat | `0468f83` | aucun |
| 2 | Lot 1, tempéraments | `039c5a7` | aucun |
| 3 | Lot 2, pause et sommeil | `4490daf` | aucun |
| 4 | Lot 4, serveur du Cercle | `1ace86d` | oui |
| 5 | Lot 6, Moi | `cb97e04` | oui |
| 6 | Lot 5, écrans du Cercle | `171edcd` | oui |

Les six têtes sont ancêtres de la tête finale.

## Conflits et résolutions

Aucun cas ne mettait deux logiques incompatibles face à face. Je n'ai pas eu à m'arrêter.

**Lot 4.**
- `routes/proche.ts` : la version entière du lot 4, qui remplace la forme minimale du lot 0, comme prévu. La signature est la même.
- `routes.ts`, `routes/index.ts` et `tests/socle/deviner.test.ts` : la version du lot 0. Elle contient déjà tout ce que le lot 4 y ajoute, plus le module `quitter`.
- `serveur-http.test.ts` : la liste unique du lot 0, dont sortent les deux routes du lot 4.
- `CONTRAT.md` 2.6 : la structure du lot 0, avec les trois valeurs du lot 4 (« aucun », « un », « plusieurs »).

**Lot 6.**
- `PAS_ENCORE_SERVIES` ne garde que `POST /api/cercle/quitter` (lot 7).
- `CONTRAT.md` 2.11, Mes titres : le texte du lot 0 relu par Cohérence (lecture provisoire, qui revient au porteur), suivi de la précision du lot 6 sur le mécanisme.

**Lot 5.**
- `src/contrat.ts` : une seule copie de `AnciensMembres`, sinon le code ne compile pas.
- `commun.js` : les deux lots avaient collé le même bloc `pages`, et git n'en a gardé qu'un.
- `CONTRAT.md` 2.10 : la structure du lot 0, avec les trois précisions du lot 5 :
  - aucune ligne quand la personne désignée est partie (D-067, précisé le 23 décembre) ;
  - deux pages, le portrait puis les surprises ;
  - rien ne signale qu'un portrait a bougé.

## Raccords (un commit chacun)

1. **`c6efb89` : une seule copie d'`AnciensMembres`.** Le type a la forme exacte du brief. La ligne 2.6 donnait déjà les trois valeurs depuis la fusion du lot 4. La note d'historique de la partie 8 ne dit plus que « un ancien membre » revient sur l'écran d'un proche.
2. **`9234a47` : Moi passe par la garde sur `depuis`.**
   - `GET /api/moi` et `GET /api/moi/titres` lisent par `temperamentsDeLaPersonne`. `sesTemperaments` est retiré.
   - Nouveau test dans `cercle-vu.test.ts` : Moi, Mes titres et Le Cercle disent la même chose au même instant (Hugo dans deux cercles ; Inès à 17h59:59 et à 18h le 22 novembre). Avec l'ancien `moi.ts`, il échoue.
   - `moi.test.ts` est adapté : le monde inventé date ses tempéraments du dimanche 25 octobre, et le test lisait Moi le mardi 20. Il les attend maintenant absents le mardi et présents ce dimanche à 18h.
3. **`3015cfd` : Deviner lit `portraitsVus` (constat 5 de la revue du lot 4).**
   - `portraitsVus` passe, sans changement, de `routes/cercles.ts` à `src/serveur/portrait-du-joueur.ts`. Sinon Deviner aurait créé un cycle d'imports (cercles → repondre → deviner).
   - `lireCurseursVus` prend la tension du texte dans le portrait vu.
   - Nouveau test dans `deviner.test.ts`, dans les deux modes : Le Cercle montre Paul net au centre 1/6. Deviner sert sa carte, ce qui n'arrive que si la règle de choix des cartes compte avec ce curseur. Le seizième penchant de Paul tombe au jour D − 2.
   - Contre-épreuve faite : curseurs ignorés, le test échoue (Inès est servie à la place de Paul).
4. **`e1144e4` : l'élision dans la lecture d'une barre.**
   - Nouvelle aide `elideDevant(mot)` dans `typo.js` : une voyelle, accentuée ou non, ou un h muet. Une courte liste de h aspirés sert d'exception.
   - Dans `barreLue`, le gabarit `cercle.netsLus` reste tel que `mots-jeu-entier.md` l'écrit ; seul son « De » initial devient « D’ ». On entend maintenant « D’Égalité », « D’Indépendance », « D’État » ; aucun autre mot ne change.
   - Testé sur les seize vrais pôles, plus cinq mots d'essai. Le test du navigateur lit « D’Égalité à Mérite ».
5. **`6b52cc6` : `COMMUN.pages`.** Il n'y avait rien à changer dans le fichier : une seule copie, dernière clé, après `appareil`. Comme deux copies d'une même clé passent inaperçues à l'exécution, j'ai ajouté un test qui lit le source. Contre-épreuve faite.
6. **`eed88ee` : le contrat dit l'état réel.**
   - Les en-têtes de 2.6, 2.10 et 2.11, et la partie 9 point 14 (le tableau ne garde que `POST /api/cercle/quitter`), sont mis à jour.
   - « Ce qui reste à servir » ne garde que le lot 3 et le lot 7.
   - L'en-tête de `PAS_ENCORE_SERVIES` dit l'état. La liste ne contenait déjà plus que la route du lot 7.
   - Relevé : chaque route `/api/` servie est appelée par au moins un test socle. Les quatre routes des lots 4 et 6 y obtiennent un 200 avec des données, dans `cercle-vu.test.ts` et `moi-entier.test.ts`.
7. **`593e3cf` : `phraseDuJour` retirée de l'historique.**
   - Elle disparaît de `LigneHistorique`, de la route et de `CONTRAT.md` 2.11.
   - Raisons : l'écran ne la montre pas (`mots-jeu-entier.md`, partie 4), aucun outil ne la lit, et c'est une donnée tirée d'un avis.
   - C'est une exception à « le contrat ne fait que grandir ». Elle est écrite dans la partie 9 point 14. Elle ne casse rien : la route n'était pas servie avant, donc aucune version installée ne la lit.
   - Les tests du socle et du navigateur sont adaptés.

## Vérifications sur l'état final

Les tests ont tourné sur une base jetable (PostgreSQL 16, port 55112).

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` | 0 |
| `tsc -p tsconfig.interface.json` | 0 |
| `npm run -s controle` (sortie en fichier, code lu) | 0, « Contrôle : OK » |
| `npm run -s build` | 0 (179 tests sans base) |
| Socle entier, modes `roles` et `repli` | 0 ; 791 réussis, 0 échec |
| `tests/regles` et `tests/interface` | 0 ; 149 réussis, 0 échec |
| Suite du navigateur entière | 0 ; 324 réussis, 0 échec |

Le socle entier avait aussi passé juste après les fusions, avant les raccords (787 sur 787).

Le test « le joueur inscrit » a **réussi** dans cette passe. Je ne peux donc pas dire s'il échoue pour la seule raison connue. Le correctif de `9a93518` n'a pas été fusionné.

Nettoyage fait : base arrêtée, dossier de la base supprimé, lien `node_modules` retiré, arbre propre.

## Migration : non

Aucun des six lots n'en apporte, et les raccords non plus.

## Ce qui reste

- Les lots 3 et 7, puis la revue de code finale sur cette branche.
- Le lot 3 doit appeler `figerLesTemperaments` : d'ici là, rien n'écrit la table des tempéraments, en vrai jeu.
- `docs/etape-6/mots-jeu-entier.md`, qui n'est pas à moi :
  - il cite encore `LigneHistorique.phraseDuJour`, qui n'existe plus ;
  - il donne le gabarit `De {pole0}` sans dire la règle d'élision, désormais dans le code.

  À signaler à UX et à Cohérence.

## Mes limites

- Le message du premier commit de fusion (`0468f83`) n'a pas les lignes d'attribution. Je ne l'ai pas corrigé, pour ne pas réécrire l'historique.
- La liste des h aspirés est courte et faite à la main : aucun pôle actuel ne commence par un h.
- Le test du raccord 3 prouve que Deviner et Le Cercle lisent le même curseur. L'ancienne et la nouvelle lecture donnaient déjà le même résultat : c'est un test de non-régression, pas la preuve d'une erreur corrigée.
- Les sorties des vérifications sont dans le scratchpad de la session, sous `integ2/` (`final-*.txt`, `final-*.code`).
