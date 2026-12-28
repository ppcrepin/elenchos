<!-- Quatrième revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Trois retouches pour après la relecture d'Apple : la quatrième revue de code

**Verdict : prêt à fusionner après la relecture d'Apple ; C1, C2, n1, n2 et n3 sont fermés, aucun constat à corriger, une précision facultative pour D-186.**

Revue en lecture seule : rien lancé, rien modifié. Les résultats rapportés (tsc, 513/513, 12/12, 4/4, 1 480 tests, les mutations, les mesures de Chromium) ne sont pas revérifiés. Lu : le diff `(scratchpad) orch-c33-diff-4.patch`, le rapport de Front-end et D-186 dans `docs/decisions.md` (lignes 4409 à 4428).

## Les constats de la troisième revue

| Constat | État | Ce qui le montre |
|---|---|---|
| C1, paires à cheval sur une coupe | Fermé | `lignesALEcran` mesure la ligne entière par `largeurDuMorceau`. L'espace reçoit ses deux paires, le trait d'union la sienne (« -Z »). |
| C2, test qui refaisait la formule | Fermé | Le crénage compté est lu dans `largeurDuMorceau` : la suite, moins ses signes pris seuls. Les deux mutations que je nommais tombent, à la lecture. |
| n1, tolérance de 0,0006 em | Fermé | Un seul sens, à 1e-6 près, avec `NaN` rangé parmi les fautes. |
| n2, lettres hors des 82 | Fermé | `LETTRES_MESUREES` dans le code, reprise par le test. Toute autre lettre hors de la table prend 0,929 em. |
| n3, signes collés non testés | Fermé | Les 11 signes d'avant et les 3 d'après, liste écrite à la main, identique aux deux règles du code. |

## Les réponses aux questions du brief

- **La mesure de la ligne entière peut-elle compter trop court ?** Non, à la lecture.
  - Elle compte toujours au moins autant que l'ancienne somme : mêmes signes, même espace, plus les paires qui manquaient.
  - Après un trait d'union, le morceau précédent vient toujours d'être posé sur la ligne : la paire lue est la bonne.
  - Une espace double ajoute une espace de trop : plus large, pas plus court.
  - Comme avant, un morceau seul plus large que la ligne compte pour une ligne ; aucune forme réelle n'y mène.
- **Les tests peuvent-ils échouer ?** Oui, refaits à la main.
  - Paires à cheval : la ligne mesurée deux fois par la même fonction donne une égalité exacte. L'ancien code manquait de 0,035 à 0,05 px, donc il rendait 1 ligne à un millième de px près : le test tombait.
  - Signes collés : les 14 cas donnent 3 lignes avec le collage et 2 sans ; les deux témoins avec « x » donnent 2.
  - Les deux cas épinglés à [3, 3] dans le test du navigateur tiennent encore avec la nouvelle mesure (« bbbb cccc » dépasse de 2,68 px pour 5 px de jeu).
- **D-186 dit-il vrai ?** Oui, sur ce commit.
  - Ligne entière, « Saint-Zacharie », sortie prudente à 0,929 em, « ÿ » et « ý », 1 480 tests dont 1 479 réussis et 1 sauté : tout correspond au code et au rapport.
  - La phrase « avant la fusion : leur relecture courte » est cette revue.

## Mineur, facultatif

**p1. « Compte donc large » est mince pour une capitale large.**
- Une lettre hors des 82 prend 0,929 em. Pour « Ŵ », dont la base fait 0,893 em, le surplus n'est que de 0,036 em.
- Le rapport de Front-end le dit dans ses limites, et le commentaire du code aussi. D-186 ne le dit pas.
- Une demi-phrase suffirait : « sauf une capitale très large, où la marge est mince ». Sans objet pour les trois textes actuels, qui n'ont aucun signe hors de la table et des 82.

## Limites

- **Rien n'a tourné.** Les mesures (1 029 paires avec une espace sans crénage positif, écart de −1,8 × 10⁻⁷ em sur les accents) viennent du rapport de l'auteur.
- **Je n'ai lu que le diff**, pas les fichiers entiers de `6f982b20`, ni `docs/decisions.md` hors de D-186.
- **WebKit n'est vu par aucun test** : ni le crénage, ni les coupes, ni la place. La réserve de 4 px reste une estimation, et sa mesure est due avant le prochain texte d'entrée (D-186 point 3).
- **Que le crénage s'additionne** n'est vérifié que sur les quatre suites de « f » et les 3 202 mises en page.
- **À tester sur de vrais appareils**, comme aux revues précédentes : l'écran 1.6 sur un iPhone SE avec un pseudo de 24 signes, et dans Chrome sur un Android de 360 de large, barre d'adresse visible.
