<!-- Rapport du constructeur, recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La ligne datée de 18h : le rapport du constructeur

**Branche** `worktree-agent-a759a0c56ff079214`, **commit** `16983f80`, au-dessus de `f1b766e9`. Rien n'est poussé ni fusionné. Migration : non. `0015-departs.sql` n'a pas bougé.

Les trois demandes sont faites. Un test du navigateur reste en échec, volontairement : en Android 360 × 640, au pire cas, l'écran révélé du défi d'entrée déborde de 1 px (point 4). Sur l'iPhone, rien ne déborde.

## 1. La ligne datée (voie B)

**Le code.** `voteAffiche` (`src/serveur/phrases.ts`) ajoute une phrase fixe après la date, pour tout vote : `LIEU_DU_VOTE`, « à l’Assemblée nationale ». Toutes les formes que le contrôle C9 permet, avant puis après (date d'exemple le 9 octobre 2024, le 3 juin 2025 pour la motion). Une forme rejetée qui donne la même ligne n'est écrite qu'une fois.

| Le vote | Avant | Après |
|---|---|---|
| texte, navette (adopté ou rejeté) | Le 9 octobre 2024. Le Sénat devait encore voter. | Le 9 octobre 2024, à l’Assemblée nationale. Le Sénat devait encore voter. |
| texte, définitif | Le 9 octobre 2024. C’était le vote définitif du Parlement. | Le 9 octobre 2024, à l’Assemblée nationale. C’était le vote définitif du Parlement. |
| texte rejeté, sans étape | Le 9 octobre 2024. | Le 9 octobre 2024, à l’Assemblée nationale. |
| motion | Le 3 juin 2025, avant même l’examen de ses articles. | Le 3 juin 2025, à l’Assemblée nationale, avant même l’examen de ses articles. |
| article, navette | Le 9 octobre 2024. C’était un article d’un texte plus long. Le Sénat devait encore voter ce texte. | Le 9 octobre 2024, à l’Assemblée nationale. C’était un article d’un texte plus long. Le Sénat devait encore voter ce texte. |
| article, navette, retiré | (la même) Le jour même, le texte entier a été retiré. | (la même, avec le lieu) Le jour même, le texte entier a été retiré. |
| article, sans étape | Le 9 octobre 2024. C’était un article d’un texte plus long. | Le 9 octobre 2024, à l’Assemblée nationale. C’était un article d’un texte plus long. |
| article, sans étape, retiré | (la même) Le jour même, le texte entier a été retiré. | (la même, avec le lieu) Le jour même, le texte entier a été retiré. |
| article rejeté, le texte tombe | Le 9 octobre 2024. C’était un article d’un texte plus long. Avec lui, l’Assemblée a rejeté le texte entier. | Le 9 octobre 2024, à l’Assemblée nationale. C’était un article d’un texte plus long. Avec lui, l’Assemblée a rejeté le texte entier. |
| amendement, navette | Le 9 octobre 2024. C’était un amendement, une modification d’un texte en discussion. Le Sénat devait encore voter ce texte. | Le 9 octobre 2024, à l’Assemblée nationale. C’était un amendement, une modification d’un texte en discussion. Le Sénat devait encore voter ce texte. |
| amendement, navette, retiré | (la même) Le jour même, le texte entier a été retiré. | (la même, avec le lieu) Le jour même, le texte entier a été retiré. |
| amendement, sans étape | Le 9 octobre 2024. C’était un amendement, une modification d’un texte en discussion. | Le 9 octobre 2024, à l’Assemblée nationale. C’était un amendement, une modification d’un texte en discussion. |
| amendement, sans étape, le texte tombe | (la même) Avec lui, l’Assemblée a rejeté le texte entier. | (la même, avec le lieu) Avec lui, l’Assemblée a rejeté le texte entier. |
| amendement, sans étape, retiré | (la même) Le jour même, le texte entier a été retiré. | (la même, avec le lieu) Le jour même, le texte entier a été retiré. |
| résolution | Le 9 octobre 2024. C’était une résolution, un texte qui invite le Gouvernement à agir, sans l’y obliger. | Le 9 octobre 2024, à l’Assemblée nationale. C’était une résolution, un texte qui invite le Gouvernement à agir, sans l’y obliger. |

Une seule forme change de ponctuation : la motion, où le lieu se place entre deux virgules. Comme Juridique l'avait noté, l'Assemblée est nommée deux fois quand le texte tombe.

**Le lien avec le contrôle des liens de scrutin (C7).**
- **Le même refus, nommé.** C7 lit maintenant une fonction, `lienDuScrutin` (`controles-textes.ts`). Le lien exigé et le refus sont exactement ceux d'avant ; aucun calcul du jeu ne change.
- **Deux commentaires** disent que la ligne datée en dépend : un dans `lienDuScrutin` et dans C7, un dans `LIEU_DU_VOTE`.
- **C7 refuse bien le lot au chargement.** Un lien de scrutin faux est un constat bloquant. L'import (`importerLot`) rend alors « refusé » avant de toucher la base, qui garde le lot précédent. C'est maintenant testé, pas seulement lu dans le code.
- **Le lot servi en ligne passe C7.** C'est `textes/a-ne-pas-ouvrir/lot-test.json`, contrôlé par `npm run controle`, sans l'ouvrir : « final, 34 textes, OK ».

**Les tests sans base.**
- `phrases-sans-base.test.ts`, attendus changés : les six phrases du vote.
- Deux tests nouveaux, dont le message d'échec dit que la ligne datée doit alors suivre la source du vote :
  - le site exigé par C7 est bien celui de l'Assemblée, et toutes les formes commencent par « Le 9 octobre 2024, à l’Assemblée nationale » ;
  - un lot dont un lien de scrutin vient d'un autre site (senat.fr, exemple.invalid, ou le même lien en http) déclenche un C7 bloquant et un refus de l'import.
- `taille-fixe-sans-base` passe : la ligne plus longue tient dans la taille fixe des réponses.

**Les tests avec base, non lancés** (je n'ai pas démarré PostgreSQL) : `socle/revelation.test.ts`, qui appelle `voteAffiche` lui-même et devrait suivre, `textes.test.ts`, `taille-fixe.test.ts`, `porte-web-eteinte.test.ts`, `attente.test.ts`, `planificateur.test.ts`.

**`texte` peut-il être vide à la fin de la révélation ?** Non, quand un vote a été montré (Juridique, point 5). L'étape du vote et le champ `texte` sont faits sous la même condition (`texte !== null && voteEtAuteurs`, `routes/revelation.ts:718`, `:745`, `:839`). Le lien « Le texte et ses sources » est donc toujours là ce soir-là. `texte` n'est vide que quand aucun vote n'est montré, un dimanche où seuls les titres tombent.

## 2. Les commentaires périmés

- `outils/captures-app-store-textes.ts:6` cite « Une vraie proposition · auteur masqué ».
- `outils/video/scenario.js:81-83` cite la même étiquette, avec « la vidéo date d'avant D-180, où l'étiquette nommait encore l'Assemblée ». Le scénario filme l'application : une vidéo refaite montrerait la nouvelle étiquette.
- Les clés `etLAssemblee` et `lAssemblee` ne sont pas renommées.

## 3. L'accueil

**La phrase.** `accueil.js:17` devient, mot pour mot : « Chaque jour, tu votes sur une vraie proposition politique. Le lendemain, tu devines ce qu’ont répondu tes proches. Puis à 18h, ton cercle découvre qui avait dit quoi. » (166 signes). L'aperçu, la page `/`, le manifeste et la fiche ne changent pas.

**Les mesures** (Chromium, polices chargées : Alegreya 700, Alegreya Sans 400 et 700). Le script est dans `(scratchpad) mesure/construire-assemblee-accueil.ts`, les chiffres dans `(scratchpad) construire-assemblee-mesure-accueil.txt`.

| Phrase | Écran | Hauteur du contenu / hauteur visible | Déborde | Lignes du texte | Dernière ligne | Bas visible |
|---|---|---|---|---|---|---|
| avant D-180 | 375 × 667 | 469 / 469 | 0 | 3 | « proches. À 18h, ton cercle découvre qui avait dit quoi. » | oui |
| D-180 | 375 × 667 | 469 / 469 | 0 | 3 | « proches. À 18h, ton cercle découvre qui avait dit quoi. » | oui |
| finale | 375 × 667 | 469 / 469 | 0 | 4 | **« quoi. »** | oui |
| avant D-180 | 320 × 568 | 350 / 350 | 0 | 4 | « cercle découvre qui avait dit quoi. » | oui |
| D-180 | 320 × 568 | 350 / 350 | 0 | 4 | « avait dit quoi. » | oui |
| finale | 320 × 568 | 350 / 350 | 0 | 4 | « découvre qui avait dit quoi. » | oui |

- **Avec la ligne d'avis remplie** (« Elenchos ne répond pas. Réessaie dans un moment. »), les chiffres sont les mêmes partout : rien ne défile.
- **Un mot seul sur la dernière ligne** : oui, en 375 × 667, et seulement avec la phrase finale. « quoi. » prend une quatrième ligne, que les deux autres phrases n'ont pas. L'écran tient quand même. Je n'ai rien changé : c'est à UX.
- **En 320 × 568**, aucune des trois phrases ne déborde.

**Le test ajouté.** `compte.test.ts`, « N1 tient d’un bloc en 375 × 667 » : le haut ne défile pas et le bas se voit en entier, avis vide puis rempli.

## 4. La ligne datée à l'écran : les mesures

Les données des tests du navigateur suivent la nouvelle ligne : `revelation`, `dimanche-soir`, `entree`, `defi-arrete`, `defi-arrete-lien`, `reseau-place`, `porte-web`. `avis-du-cercle` la fait par la vraie fonction, avec le vote le plus long.

| Fichier | Résultat |
|---|---|
| `revelation` | 12 sur 12 |
| `dimanche-soir` | 51 sur 51 |
| `entree` | 110 sur 110 |
| `avis-du-cercle` | 16 sur 17, 1 sauté (les captures) |
| `compte` | 21 sur 21 |
| `defi-arrete` | 16 sur 16 |
| `defi-arrete-lien` | 51 sur 51 |
| `porte-web` | 70 sur 70 |
| `reseau-place` | **9 sur 10, 1 échec** |

- **`avis-du-cercle` : deux échecs d'abord, corrigés en changeant les données du test, pas l'assertion.** Le soir « mixte » doit avoir un écran avec 112 px libres et un sans. Avec la ligne plus longue, les deux en manquaient (103,1 et 65 px). Je lui ai donné le vote long sans sa suite, qui a la longueur qu'avait le vote long avant : 122,8 et 84,7 px, et la règle se vérifie de nouveau.
  - Ce que ça dit : le dessin de l'avis disparaît plus souvent les soirs serrés.
  - Au pire cas (86, 65, 86 px), rien ne déborde, en 375 × 667 comme en 360 × 640.
- **`reseau-place` : l'échec laissé tel quel.** C'est Android 360 × 640, dans Chrome, au pire cas : nom d'auteur et groupe les plus longs, deux raisons de 110 signes. L'écran révélé du défi d'entrée (1.6) déborde de 1 px, avant même la coupure du réseau. Le même parcours sur l'iPhone SE en 375 × 667 passe. Il faut trancher : gagner quelques pixels sur cet écran (Direction artistique et UX), ou accepter ce pire cas sur Android. Je n'ai pas affaibli le test.

## 5. Les contrôles (sur `16983f80`)

- Types et `npm run controle` : code 0, « Contrôle : OK ». Sortie complète : `(scratchpad) construire-assemblee-controle.txt`.
- Tests sans base, règles et interface : 501 tests, 501 réussis (499 avant, plus les deux nouveaux).
- Navigateur : le tableau du point 4.
- Toujours en échec, comme au premier commit : le test de la légende de la capture 1 (`legendes-app-store.test.ts`). Il compare la légende à la fiche de l'App Store, dans `docs/`, que je ne touche pas.

## Limites

- **WebKit n'est pas disponible ici.** Les retours à la ligne de l'accueil, dont « quoi. » seul, et les marges de 1 px peuvent différer sur un vrai iPhone. Les zones sûres ne sont pas simulées en 375 × 667.
- **Le débordement de 1 px sur Android au pire cas** reste ouvert. La porte web est coupée par défaut, mais cette phrase sort du serveur.
- **Les tests avec base n'ont pas tourné** (liste au point 1).
- **« Exact par construction »** veut dire exact si chaque fiche est fidèle à son scrutin. C7 vérifie le site du lien, pas la date ni l'issue.
- **Je n'ai pas relu le journal des décisions** au-delà de ce que citent les avis d'UX et de Juridique.
