<!-- Avis de Back-end, recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# La raison écrite, lot 1 : la revue de code

## Verdict

**Bon à fusionner dans la branche de construction** (pas dans `main`, comme le plan le prévoit). Aucun défaut bloquant dans le moteur. Quatre défauts mineurs dans les tests et un défaut moyen à fermer au plus tard au lot 4. Rien n'a été exécuté : c'est une lecture.

Dossier lu : `.claude/worktrees/agent-a86c108647dc3c521/jeu/`, comparé à `jeu/src/regles/`.

## Ce que j'ai cherché, et ce que j'ai trouvé

| Question | Réponse |
|---|---|
| Un résultat d'aujourd'hui change sans marque ? | Non, à la lecture. `identiques` rend la même chose quand aucune réponse n'est marquée. `justeSurLaCarte` se réduit à l'ancien `rd !== undefined && identiques(rd, c.reponse)`. Dans `redistribuer`, `k === i \|\|` est redondant sans marque. |
| Une carte marquée peut être échangée ? | Non. Son groupe ne contient qu'elle (`revelation.ts` ligne 153), donc sortie à la ligne 156. Elle n'entre dans le groupe d'aucune autre carte. |
| Une carte marquée peut avoir un jumeau ? | Non. `juste` exige `designe === carte.auteur`, et l'auteur compté reste l'auteur servi, donc `jumeau` est toujours faux. |
| Un auteur de phrase juste sur une autre carte ? | Non. Carte sans marque : `identiques` rend faux dès que sa réponse est marquée. Carte marquée d'un autre : seul cet autre est juste. |
| Le hasard d'une manche ? | Cohérent avec D-154 point 1 : sur une carte marquée, seul l'auteur compte ; un proche marqué ne compte sur aucune autre carte. |
| Le calcul du portrait ? | Inchangé. `portrait.ts` comparé ligne à ligne à l'original : seuls `identiques` et son commentaire diffèrent. `classer` ne lit que la position et la raison. D-126 point 5 e ne s'applique pas. |
| R4 au tirage ? | La boucle termine toujours. Une réponse marquée n'est jamais écartée et peut toujours remplacer. Dans `cartes.ts`, les lignes 116 à 157 comparées ne diffèrent que par des commentaires. |
| Le type | `types.ts` : seule `ReponseMoteur` change. `tsconfig.json` inclut `tests`, donc le `@ts-expect-error` est bien vérifié par `tsc`. |

## Les défauts

**1. Moyen. Le moteur fait confiance à deux sources qui peuvent se contredire, en silence.**
`.claude/worktrees/agent-a86c108647dc3c521/jeu/src/regles/revelation.ts`, lignes 125 à 133.
- Carte marquée, réponse de l'auteur non marquée dans `reponses` : l'auteur est juste.
- Carte non marquée, réponse de l'auteur marquée dans `reponses` : l'auteur posé sur sa propre carte est « faux », et il sort du hasard.
- Inatteignable au lot 1. Atteignable au lot 4 si un lecteur du serveur oublie la marque et pas l'autre.
- Correction, sans effet sans marque (les empreintes ne bougent pas) : dans `revelerManche`, traiter une carte comme marquée si elle ou la réponse de son auteur l'est. Un test doit y lever une erreur sur toute incohérence.
- Limite de cette correction : le serveur appelle aussi `redistribuer` seul, sans la table des réponses, à trois endroits. La vraie fermeture est plus bas.

**2. Mineur. Un test ne teste pas le moteur.**
`.../jeu/tests/regles/raison-ecrite.test.ts`, lignes 181 à 183. Le test lit les clés de l'aide `ecrite()` du fichier de test lui-même. Il passerait quel que soit le moteur. Correction : le supprimer, ou vérifier les clés de `CarteRevelee.reponse` rendue par `revelerManche`.

**3. Mineur. Les semaines au hasard ne jugent pas les cartes sans phrase contre un oracle.**
Même fichier, lignes 329 à 334. Dans un monde mêlé, le test vérifie l'auteur compté, pas le verdict ni le hasard de la carte. Un seul test de scène les couvre (ligne 284). Correction, trois lignes : sur une carte sans marque, `juste` vaut « la réponse du visage posé est sans marque, même position, même raison », et `h` compte les visages dans ce cas.

**4. Mineur. Écart non déclaré : les tempéraments.**
Le plan, partie 3, demande l'identité des tempéraments avec et sans marques. Le test ne les compare pas. L'en-tête de `raison-ecrite-invariance.test.ts` (lignes 20 et 21) le dit, mais pas la liste des écarts du rapport. À la recherche, aucun fichier de `src/regles/` hors `portrait.ts`, `cartes.ts` et `revelation.ts` ne lit la marque. Correction : l'ajouter à la liste des écarts, ou ajouter la comparaison.

**5. Mineur. Le test du type ne prouve rien à l'exécution.**
`raison-ecrite.test.ts`, lignes 388 à 392. Sous `node --test`, il passe même si le type est relâché. Seul `tsc` le tient. Correction : le dire dans le nom du test.

**6. Information. `monde-au-hasard.ts` « passe sur l'ancien moteur » à l'exécution seulement.**
Lignes 72 et 159 : sous l'ancien type, `ecrite: true` est refusé par `tsc`. La recette de l'en-tête du test d'invariance reste juste, car elle n'appelle que `node --test`. À écrire dans le commentaire.

## Les écarts déclarés

- **Pas d'`interchangeables` : juste.** D-154 point 1 fixe une seule définition pour le tirage, l'échange, le jumeau et le hasard. Deux prédicats pourraient diverger.
- **`justeSurLaCarte` : nécessaire et minimale.** Comme `identiques` rend faux pour deux réponses marquées, l'auteur serait « faux » sur sa propre carte sans elle. Elle est exportée par `index.ts` (`export * from './revelation.ts'`).
- **Marque interdite hors « aucune » : bon choix.** Il oblige le serveur à traiter le cas impossible à la compilation.
- **Journées de regles.md : écart fondé**, sous réserve de l'affirmation de l'auteur qu'elles n'ont aucune réponse « aucune » (non vérifiée).

## Fermer le risque des quatre lecteurs

Le compte de l'auteur est exact. `deviner.ts` ligne 144 sert trois lectures (lignes 181, 434, 868) ; `revelation.ts` ligne 265 ; `proche.ts` ligne 51 ; `emporter.ts` ligne 148. `badges.ts` ligne 129 ne sert que le portrait.

Le cas le plus dangereux : `routes/revelation.ts` ligne 676 appelle `redistribuer` avec ses propres réponses, et affiche « C'était … » à partir de ce résultat. Si ce seul lecteur oublie la marque, le verdict écrit est bon et le nom sous la phrase est faux. Aucun test du moteur ne le verra.

Je recommande quatre verrous, dans cet ordre.

1. **Un seul lecteur.** Un module du serveur est le seul à transformer une ligne de `reponse` en `ReponseMoteur`. Sa requête joint toujours la marque. Il lève une erreur si une marque accompagne une autre raison que « aucune », puisque la base ne peut pas le vérifier (plan, 1.2). Il lit la marque quel que soit l'interrupteur, la fabrication, le masque ou le retrait.
2. **Un verrou sur le déchiffrement.** Les quatre lecteurs passent tous par `dechiffrerReponse`. Un contrôle de `npm run controle` tient la liste fermée des fichiers qui l'importent. C'est le style déjà retenu par le plan pour `raison_ecrite_texte` (partie 6).
3. **Un test de base : la marque se lit partout où la réponse se lit.** Avec une jointure, une marque cachée par le cloisonnement ressemble à « pas de marque », et la carte redevient échangeable, sans erreur. À tester dans les deux modes, pour chaque rôle et module : re-jugement de 18h04, écran d'un proche sur un texte ancien, fichier à emporter, après un retrait, après le ménage.
4. **Un test de route de bout en bout.** Inès écrit, Hugo répond « aucune » à la même position, Marie les intervertit. Il vérifie les quatre sorties : verdicts écrits (faux, faux), nom sous la phrase, « ses surprises », comptes de la semaine et fichier. Il vérifie aussi que le re-jugement (`deviner.ts`, lignes 460 à 466) ne réécrit aucune carte, et que tout reste identique interrupteur éteint, fabrication ancienne, phrase masquée ou retirée.

Autre école : rendre `ecrite` obligatoire dans `ReponseMoteur`. Un oubli devient une erreur de compilation. Je ne la recommande pas : elle n'empêche pas d'écrire `ecrite: false` par réflexe, et elle change la forme écrite des réponses, donc les empreintes prises sur l'ancien moteur.

## Décisions antérieures touchées

Aucune au-delà de celles que le code applique : D-154 point 1, D-153 point 1, D-024, règles 8 et 11. D-126 point 5 e ne s'applique pas. D-067 tient.

Restent à écrire avant la fusion finale (écart 5 de l'auteur) : la phrase de la règle 11 dans `produit.md`, « jamais échangée » dans `docs/etape-6/regles.md`, et le commentaire de `jeu/src/contrat.ts` ligne 770.

## Limites

- **Rien n'est exécuté.** Je n'ai ni lancé les tests, ni recalculé les empreintes, ni refait la contre-épreuve. « 437 sur 437 » et « empreintes de `9d62615e` » sont les dires de l'auteur.
- **Je n'ai pas pu vérifier que le dossier est bien le commit `4fd98a2e`.** Je n'ai pas d'outil git. Le dossier contient des fichiers du lot 2 (`src/serveur/raison-ecrite.ts`, `injures.ts`) : il est peut-être plus avancé que ce commit.
- **Comparaison partielle de `cartes.ts`.** Nouveau fichier lu en entier ; ancien lu de la ligne 116 à 160. Le reste est jugé par le décalage constant des lignes (3). `portrait.ts` et `types.ts` sont comparés en entier ; `revelation.ts` jusqu'à `PHRASES_AVIS`.
- **Lecture incomplète des sources.** De `docs/decisions.md`, j'ai lu D-154 seulement. Je n'ai lu ni `projet.md`, ni `vision.md`, ni `produit.md`, ni le rapport de Game design. Ma définition demande de tout lire ; le temps donné ne le permettait pas.
- **Serveur lu par extraits**, autour des lignes citées. Je n'ai pas lu `titres.ts`, `phrases.ts` ni `manche.ts` en entier.
- **Un doute de jeu, hors de ce lot.** Deux cartes qui se lisent « Défavorable · aucune » peuvent maintenant être servies ensemble alors qu'une autre pouvait prendre la place. Un joueur qui connaît la règle peut en déduire qu'une des deux cache une phrase masquée ou retirée. C'est à Game design de dire si cela compte.
- **Rien ouvert** sous un dossier `a-ne-pas-ouvrir`, `jeu/textes/` ni `docs/essai/`. Rien écrit.
- **À voir avec de vraies personnes** : le cas injuste (une phrase retirée servie avec une « aucune » à la même position) est-il aussi rare que prévu dans un cercle de trois ou quatre ?
