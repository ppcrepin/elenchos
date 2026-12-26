# L'outil des captures, troisième passe : le rapport de Front-end

*Recopié par l'orchestrateur, d'après le troisième rapport de Front-end du 26 décembre 2026.*

**Commits `0f05476` (les corrections de la revue) et `cc51cfd` (l'espace insécable de la légende 2)** sur `captures-1`, dans `(copie des captures)`, après la fusion `6591871`. Ils ne sont pas poussés. Je n'ai pas relancé la série.

## Les corrections

**A. La garde du dossier du dépôt vaut dans tout arbre.**
- Est reconnu comme dossier du dépôt celui de cet arbre, et aussi tout chemin réel qui passe par `docs/etape-6/sortie/captures`, quelle qu'en soit la casse.
- Le refus vaut pour les textes inventés et pour le dossier des options.
- Testé avec le dossier d'un autre arbre, le même en majuscules, un lien vers lui et un dossier d'options placé dedans : tous sont refusés.
- Deux voisins sont acceptés : `…/sortie/captures-anciennes` et `…/sortie` seul.

**B. « Inventés : non » veut maintenant dire de vrais textes.** La vérification refuse deux cas.
- Une origine qui contient « EN ATTENTE », quelle qu'en soit la casse.
- Un titre identique à celui d'un texte inventé : le texte du jour, celui d'hier ou la surprise. La comparaison ignore la casse, les espaces autour et la forme de l'apostrophe.
- La ligne « Inventés : oui/non » est gardée. L'en-tête dit que l'exemple, recopié tel quel, est refusé.
- Les tests couvrent les deux refus, sur l'objet et sur un fichier lu. Les textes inventés recopiés donnent trois refus, un par titre.
- Les tests utilisent maintenant un fichier d'essai qui porte d'autres titres.
- **Le fichier des vrais textes du dépôt principal passe toujours.** Je l'ai lu par son chemin, sans le copier : il est accepté, avec un seul texte aux trois places, et son origine ne dit plus « EN ATTENTE ».

**C. L'en-tête** dit « un lien dur ou une copie ». J'ai mis les mêmes mots dans les deux autres en-têtes qui en parlaient.

**H. L'ancienne série du 22 décembre** se reconnaît à l'empreinte SHA-256 de ses quatre écrans bruts, et non plus à leur hauteur. Il faut aussi qu'il n'y ait pas de fichier d'origine.
- Le test des noms de fichiers est maintenant à part, et il n'est jamais sauté. Seuls le format et l'origine sont sautés pour l'ancienne série.
- Essayé dans mon arbre, puis remis en état par git :
  - l'ancienne série avec un fichier en trop : le test des noms échoue ;
  - un écran brut changé d'un seul octet : la série n'est plus reconnue, et les trois tests du dossier échouent.

**D et G** ne changent pas.

## L'ajout de la Direction artistique : la légende 2

- **Ce que j'ai choisi : l'espace insécable**, sans retour à la ligne. Dans « Qui, dans ton cercle, a pensé ça ? », l'espace entre « ton » et « cercle » est devenue une espace insécable (U+00A0). Aucun mot ne change.
- **Les deux endroits.** C'est fait dans `LEGENDES` et dans la ligne de la capture 2 du tableau de la fiche. Le test compare les deux caractère par caractère : sans la fiche, il aurait échoué. Aucune autre ligne de la fiche n'est touchée.
- **La coupe est vérifiée** sur la capture 2, composée seule par le compositeur, à partir de l'écran brut du vrai texte de l'essai 2. Elle tombe après « cercle, » : « Qui, dans ton cercle, / a pensé ça ? ». La ligne forte tient sur deux lignes.

## Les vérifications

- `npx tsc -p tsconfig.json` et `npx tsc -p tsconfig.interface.json` : sans erreur.
- `npm run -s controle`, en entier, sans `tail` : « Contrôle : OK ». Relancé après chacun des deux commits : toujours OK.
- **Les deux tests de l'outil**, sur le dossier du dépôt, après les deux commits : 13 réussis, aucun échec, 2 sautés (le format et l'origine de l'ancienne série). Le test de la fiche passe depuis la fusion.
- Sur les dossiers de l'essai 2, avec `ELENCHOS_CAPTURES` : 5 réussis sur 5, pour les textes inventés comme pour le vrai texte.

## Limite

- Le dossier du dépôt d'un autre arbre n'est reconnu que s'il garde son nom, `docs/etape-6/sortie/captures`. Une copie ailleurs, sous un autre nom, n'est pas vue. C'est la même famille que le lien dur.
