<!-- Vérificateur, le relevé du passage entier, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le relevé du passage entier : le Vérificateur

**VERDICT : OK avec corrections.** La lecture par enveloppe est une lecture permise, et rien n'empêche de lancer après cinq corrections courtes. Une réserve : je n'ai pas pu voir le diff de `critere.ts` (point 2).

**NOTE DE CLARTÉ : 7/10.** Le rapport de Back-end se lit bien, mais son ordre de lecture place G3 après les sommes.

Tous les fichiers cités sont sous `.claude/worktrees/agent-a3a475c18f7932cfa/jeu/tests/socle/`.

## 1. L'enveloppe des quatre méthodes : lecture permise

Ce n'est pas « changer le moteur » au sens de C11. La définition permet « un script de lecture qui ne change ni C ni le moteur ». J'ai lu `installerLeReleve` (`passage-releves.ts`, lignes 94 à 154) contre `Journee` (`journee-du-serveur.ts`, lignes 37 à 188) et `toutesLesIssues` (`tests/regles/delai-au-hasard.ts`, lignes 225 à 247).

- **Ordre d'appel.** Chaque enveloppe appelle l'originale une fois, avec `this` et les mêmes arguments, et rend sa valeur. Les appels internes (`vue`, `finir`, `suivre`) passent par l'enveloppe et reçoivent la même chose.
- **État.** Les enveloppes ne font que lire `places.size`, `maintenant`, `manches` et les vues rendues. Elles n'écrivent que dans deux `WeakMap` du script.
- **Erreurs.** Aucune enveloppe n'attrape quoi que ce soit. Une erreur `Manque` levée par l'originale remonte donc comme avant, et le parcours des issues ne change pas. Je n'ai trouvé aucune erreur propre aux enveloppes.
- **Tirage.** Le hasard est sans mémoire d'ordre : `ordonner` ne dépend que de la clé, et `creerTirage` mémorise par clé (`src/regles/tirage.ts`, lignes 38 à 43). Un appel de plus ne décale rien.
- **Le seul point sensible** est la composition de plus, ligne 136 de `passage-releves.ts`. C'est le seul appel ajouté au code du serveur.
  - Elle répète l'appel que `vueSansEcrire` vient de réussir, avec les mêmes entrées. Elle ne peut donc demander aucune clé nouvelle, si `composer` est déterministe et n'écrit rien.
  - Si cette hypothèse était fausse, elle lèverait `Manque` dans le jeu d'une issue et ajouterait des issues sans le dire.
  - G1 le verrait pour C. Rien ne le verrait pour D-187 sans délai ni pour le code d'avant. D'où la correction 1.

## 2. Le rappel dans `jouerLaFamille`

- **Il ne change pas ce que la fonction rend.** Il est appelé ligne 169, après `couples.push`, et hors du jeu des issues : `toutesLesIssues` a déjà rendu son tableau. Le relevé écrit n'y modifie aucun objet reçu.
- **La référence est calculée pareil.** La ligne 151 écrit la même formule que `calculUnique` (`journee-du-serveur.ts`, ligne 194), sur le même appel à `servirLaJournee`.
- **Les 4 lignes retirées : je ne peux pas le dire.** Je n'ai ni git ni copie de `69cf1759`. Par lecture, les lignes dont la forme actuelle en remplace forcément une ancienne sont : l'import (25), la signature (120), `reference:` (147), `const ref` (151) et `const couple` (160). Cela fait cinq candidates pour quatre lignes.
- **Ce qui couvre l'avant et l'après du commit.** Le premier test compare deux rejeux d'après le commit. Seuls G1 et les familles 72, 59 et 66 comparent au code d'avant le commit.
- **À faire par l'orchestrateur avant de lancer :** `git diff 69cf1759 f12a0ffc -- jeu/tests/socle/critere.ts`, et vérifier que les quatre lignes retirées sont parmi ces cinq.

## 3. G1 : bien codée

- **Les quinze champs** (`QUINZE`, `passage-lanceur.ts`, lignes 45 et 46) sont tout le `Bilan` sans les certitudes. C'est la ligne gardée (`LigneFamille`, `critere-lanceur.ts`, ligne 97).
- **Famille par famille**, dans l'ordre des numéros, avec comparaison profonde et retour au premier écart (lignes 119 à 125).
- **Les deux côtés doivent avoir les 150 familles**, toutes de C sur tous les mondes, sans doublon.
- **Rien n'est lu avant.** Dans `--somme`, l'ordre est : passage complet, puis G1, puis seulement l'affichage (`passage-entier.ts`, lignes 52 à 66). Sans `--gardee`, la somme de C est refusée.
- **Deux réserves, sans correction de code :**
  - si le passage est incomplet, les erreurs affichent des nombres de journées et de situations. Ce sont des contrôles de structure, pas des chiffres du critère ;
  - G1 ne verrouille que la somme de C. Rien dans le code n'empêche de sommer les deux autres constructions après un G1 manqué (correction 4).

## 4. L'ordre de lecture de la somme

- **R20, R23 et R24, puis G2, puis les chiffres : fidèle.** La définition veut ces trois faits « avant tout autre chiffre », et G2 contient lui-même des chiffres. C'est une interprétation raisonnable, je la laisse.
- **G3 n'est pas à sa place.** La définition range G3 parmi les gardes « lues avant tout le reste ». Le rapport la lance après les trois sommes, donc après R16 à R18. Elle ne lit que les fichiers : elle peut passer avant (correction 4).
- **`--g3` ne vérifie pas ses trois groupes.** Le même groupe donné trois fois rendrait « tenue » (correction 2).
- **Un détail d'affichage.** Un dénominateur vide s'affiche « 1 paires » (correction 3).
- **Une lecture à dire, pas à changer.** Un couple sorti par R20 reste dans d, le dénominateur des couples, et empêche « à coup sûr ». C'est la lettre de la définition.

## CORRECTIONS PROPOSÉES

**1. `passage-releves.ts`, ligne 136.** Remplacer

```ts
      for (const v of SANS_BASE.composer(this.j(), this.hasard, piste)) {
```

par

```ts
      let plans: Vues;
      try {
        plans = SANS_BASE.composer(this.j(), this.hasard, piste);
      } catch (e) {
        throw new Error(`relevé : la composition de plus a levé une erreur (${e instanceof Error ? e.message : String(e)}) ; elle ne doit rien demander de nouveau au tirage`);
      }
      for (const v of plans) {
```

Une erreur ordinaire n'est pas un `Manque` : le passage s'arrête au lieu d'ajouter des issues, sous les trois constructions.

**2. `passage-lanceur.ts`, à insérer avant la ligne 230 (`const dit: string[] = [];`).**

```ts
  for (const [nom, l] of [['C', c], ['sans délai', s], ['avant D-187', a]] as const) {
    if (l.length !== FAMILLES_FIGEES.length || l.some((x) => x.construction !== nom || x.univers !== 'tous')) {
      return [`G3 : non lue. Le groupe « ${nom} » n'a pas ses ${FAMILLES_FIGEES.length} lignes de ${nom}, sur tous les mondes (${l.length} lignes).`];
    }
  }
```

**3. `passage-lanceur.ts`, ligne 241.** Remplacer la ligne par

```ts
      else { ecarts += 1; const n = (k: number) => (v[k] ?? '').split(' ').filter((e) => e !== '').length; if (dit.length < 40) dit.push(`famille ${f}, dénominateur ${cle} : C ${n(0)}, sans délai ${n(1)}, avant ${n(2)} paires, différents`); }
```

**4. Rapport de Back-end, partie 4, « Les sommes, dans l'ordre de lecture ».** Remplacer la liste par :

> - G1 d'abord, seule : `node tests/socle/passage-entier.ts --garde1 S/backend-critere-c-tous-*.jsonl -- S/backend-passage-c-*.jsonl`. Si G1 n'est pas tenue, rien d'autre n'est lancé ni lu, pour aucune des trois constructions.
> - G3 ensuite : `--g3 S/backend-passage-c-*.jsonl -- S/backend-passage-sansdelai-*.jsonl -- S/backend-passage-avant-*.jsonl > S/backend-passage-g3.txt`
> - Puis les trois sommes : celle de C (avec `--gardee`), celle de D-187 sans délai, celle du code d'avant.

**5. Rapport de Back-end, partie 4, dernière puce.** Ajouter après la commande :

> Puis sa somme : `--somme sans-delai sans-vol 1 S/backend-passage-sansdelai-sansvol.jsonl`. La ligne « tenue » de G2 s'y lit en premier.

## CE QUI EST CORRECT

- L'enveloppe elle-même, et le fait qu'aucun fichier du moteur n'est touché.
- Le rappel de `jouerLaFamille`, et son appel hors du jeu des issues.
- G1, et le refus d'une somme de C sans `--gardee`.
- La perte : les quatre conditions, R20 et R24 par couple, le dénominateur, « x, z, c sur d », par cas et par version.
- Les cas R16, R17 et R18, lus sur la première ligne de l'écran et sur l'envoi resté sans réponse de H6 bis.
- Les alertes R20, R23 et R24 de `aDireDAbord`, et les 44 familles données à part.
- Les cinq lignes de G0 bis du rapport.

## Décisions antérieures touchées

Aucune. Le critère, C et le moteur restent tels quels.

## Limites

- **Pas lu, pour tenir le temps :** `docs/decisions.md`, `docs/projet.md` et `docs/vision.md`. Mon jugement s'appuie sur la définition figée, le rapport de Back-end et le code.
- **Le diff n'est pas vu.** Je n'ai pas pu comparer `f12a0ffc` à `69cf1759`. Je ne sais donc pas si un autre fichier que les cinq nommés a changé, ni ce que sont les 4 lignes retirées.
- **`composer` n'est pas lu.** Je le tiens pour déterministe et sans écriture, parce que le moteur l'appelle déjà ainsi dans `composerSansEcrire` et `vueSansEcrire`. La correction 1 transforme cette hypothèse en arrêt.
- **Le plan de 18h00:01 est mis en texte à la vue finale**, à partir des objets gardés depuis la lecture. Je n'ai vu aucune écriture qui les modifie ensuite, sans avoir lu `composer`.
- **Rien n'est lancé.** Je n'ai lancé aucun test ni aucune commande, écrit aucun fichier, et lu aucun chiffre de passage. Les `S/backend-ctl-*` ne sont pas ouverts.
- **Sous D-187 sans délai et le code d'avant, aucune garde de la force de G1 n'existe.** La neutralité de l'enveloppe y repose sur l'argument de structure, sur le premier test et sur la correction 1.
- **Second regard, pas regard indépendant :** je partage une partie des angles morts des auteurs.
