<!-- Avis de Juridique, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite : la trace dans le cercle de démonstration, l'avis de Juridique

## 1. La ligne est-elle due, permise ou à éviter ?

**Elle est à éviter.** Elle n'est pas due, et si on la garde, elle n'a pas de base légale.

- **Elle n'est pas due.** La loi oblige à garder de quoi identifier l'auteur d'un contenu (LCEN, art. 6 ; décret n° 2021-1362 du 20 octobre 2021). Elle vise un contenu stocké pour être montré à d'autres personnes.
  - Dans un cercle de démonstration, aucune autre vraie personne ne lit la phrase. D'après `CONTRAT.md` 2.16 : le cercle est neuf, le relecteur y est seul, aucune invitation n'en part, et un compte existant n'y entre pas.
  - Personne ne peut donc se plaindre de cette phrase, et aucun juge ne demandera qui l'a écrite.
  - C'est la raison de l'exception déjà admise pour la phrase en retard.
  - La posture prudente de D-158 point 1 traite le cercle comme un public. Ici, ce public est vide.
- **Si on la garde, elle n'a pas de base légale.** La ligne survit à « Tout effacer » grâce à une seule exception du RGPD : l'obligation légale (art. 17.3 b ; base légale, art. 6.1 c). Sans cette obligation, l'exception tombe.
  - Exemple : un relecteur d'Apple dont le compte est effacé après la relecture (2.16). Garder sa ligne un an irait contre son droit à l'effacement et contre la règle de garder le moins possible, et le moins longtemps possible (art. 5.1 c et e).
  - Le risque est faible : quelques lignes, sans texte. Mais rien ne le compense.
- **Le défaut trouvé par la première revue reste à corriger.** L'exception était attachée à la personne. Résultat : un compte de relecteur qui écrivait ensuite dans un vrai cercle n'avait pas de ligne. Ce défaut doit rester corrigé.
  - La revue avait bien vu le problème : D-158 exclut le cercle, pas la personne (revue, 1.1). Sa correction est allée plus loin que ce diagnostic.

## 2. Ma recommandation

**(A), avec une précision.** Pas de ligne pour une phrase écrite dans un cercle de démonstration. Une ligne pour toute phrase d'une vraie personne dans un vrai cercle, relecteur compris. Justification : c'est la lettre de D-158 point 2, la seule option qui ait une base légale, et la correction utile de la première revue est gardée.

Comment le construire :
- **Où se pose l'exception.** Elle dépend de la marque du cercle au moment où la phrase est écrite, jamais de la marque du compte. La marque du cercle existe déjà (2.16 : « cercles marqués démonstration »).
- **La règle, en une phrase.** Pas de ligne pour une phrase qu'aucune autre vraie personne ne peut lire : la phrase en retard, et celle écrite dans le cercle de démonstration.
- **Quand l'exception tombe.** La ligne redevient due si une autre vraie personne peut un jour entrer dans ce cercle. Exemples : l'arbitrage B, qui ferait entrer le porteur dans un cercle de démonstration (pas encore ratifié), ou une invitation qui pourrait en sortir.
- **Une hypothèse, que Back-end doit confirmer.** Une même phrase peut peut-être être montrée dans plusieurs cercles de son auteur : un joueur peut être dans deux cercles (`CONTRAT.md`, ligne 30). Si c'est le cas, la ligne est due dès qu'un de ces cercles est un vrai cercle.
- **Deux tests.**
  - Un même compte de relecteur n'a pas de ligne dans son cercle de démonstration, et en a une dans un vrai cercle.
  - `demonstration_ecrire` (les joueurs inventés) reste toujours sans ligne.
- **Le niveau.** À régler avant que la migration quitte le brouillon : une fois en ligne, une migration ne se réécrit plus (D-153 point 1). Le point n'est pas bloquant par sa gravité.

(B) est écarté. Son seul atout est la simplicité : une règle sans exception. Cela ne justifie pas de garder une donnée sans base légale contre un droit à l'effacement.

## 3. Décisions touchées

- **D-158 point 2** : tient, à la lettre. Une précision : l'exception vise le cercle, pas la personne. Cohérence doit la faire dire et la noter au journal (revue 2, A5).
- **D-161 point 1** (« montrée à un cercle ») : tient. Je le lis comme « montrée à une autre vraie personne ». D-161 ne cite pas non plus la phrase en retard, et l'équipe a pourtant gardé cette exception. Le message au porteur ne parlait pas du cercle de démonstration (recherche dans `raison-ecrite-trace-un-an.md` : aucune mention). Il n'y a donc rien à lui redire. Cohérence le confirme.
- **Rapport des corrections, point 1.1** : renversé pour la seule phrase écrite dans un cercle de démonstration. Le reste tient.
- **`CONTRAT.md` 2.16 et notes à Apple** (`docs/etape-6/sortie/juridique.md`, partie 5) : rien ne change avec (A). Avec (B), il faudrait dire aux deux endroits qu'une ligne survit un an à l'effacement du compte du relecteur.
- **D-065 point 3 et D-077 point 8** : tiennent.

## Limites

- Je cite les articles de mémoire, dans l'état que je connais en juin 2026. La numérotation de l'article 6 de la LCEN a changé avec la loi du 21 mai 2024 (loi SREN) : elle est à vérifier.
- Ce n'est pas un avis d'avocat. Le point peut rejoindre les questions de D-158 point 9.
- Je n'ai pas lu le SQL (lignes 323 à 351). Je ne dis donc pas comment la marque du cercle se lit au moment de l'écriture.
- L'hypothèse d'une même phrase montrée dans plusieurs cercles n'est pas vérifiée.
- Rien à tester avec de vraies personnes sur ce point.

Fichiers lus : `docs/decisions.md` (D-155 à D-164), `jeu/CONTRAT.md` (lignes 560 à 589), `docs/etape-6/rapports/raison-ecrite-lot3-revue.md` (1.1), `docs/etape-6/rapports/raison-ecrite-lot3-corrections.md` (1.1), `docs/etape-6/rapports/raison-ecrite-lot3-revue-2.md` (A5), `docs/etape-6/rapports/raison-ecrite-avis-avocats-juridique.md` (ligne 193).
