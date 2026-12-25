<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# L'outil des captures adapté au jeu complet : la revue de code

Commit relu : `b09cb4c`, branche `captures-1`, arbre `(copie des captures)`. Les numéros de ligne sont ceux de ce commit.

## Verdict : OK avec corrections

Le format des images est bon, les deux tests passent et les légendes ne régressent pas. Trois corrections sont à faire avant de se servir de l'outil avec les vrais textes : la garde des textes (constat 1), la capture du dimanche (constat 2) et la garde des options (constat 3).

## Ce que j'ai lancé

- **Les deux tests** : 7 cas sur 7. Le test des légendes passe aussi sur le dossier de l'essai, avec `ELENCHOS_CAPTURES` (3 sur 3).
- **La garde des textes**, sur une copie isolée du module dans le scratchpad, avec un faux lot. Rien n'a été ouvert sous le vrai `jeu/textes/`.
- **Le format**, relu dans les octets des 31 images de l'essai.
- Je n'ai pas relancé l'outil lui-même, ni `tsc`, ni `npm run controle`.

## Constats

### À corriger avant l'usage réel

**1. La garde des textes compare des chemins écrits, pas des chemins réels.** `jeu/outils/captures-app-store-textes.ts`, lignes 99 et 139 à 143. Elle utilise `resolve` et `relative`, jamais `realpathSync`. Résultats sur la copie isolée :

| Chemin donné à `--textes` | Résultat |
|---|---|
| direct sous le lot | refusé |
| avec `..` (`outils/../textes/sous/../lot.json`) | refusé |
| lien symbolique vers un fichier du lot | **lu** |
| lien symbolique vers le dossier du lot | **lu** |
| lien dur | **lu** |
| arbre atteint par un alias (lien vers le dossier parent) | **lu** |
| lot d'un autre arbre de travail | **lu** |
| autre casse (`jeu/Textes/`) | garde passée ; illisible sous Linux, lu sur un disque insensible à la casse (macOS) |

- **Le cas le plus concret est l'autre arbre.** `LOT` vient de `import.meta.dirname` : l'outil lancé depuis `(copie des captures)/jeu` ne protège que `(copie des captures)/jeu/textes`. Il accepte `jeu/textes/…`, le lot du dépôt principal. Or l'auteur travaille justement dans un arbre à part.
- **Correction proposée.** Passer `LOT` et le fichier par `realpathSync` avant de comparer (pour un fichier absent, celui de son dossier). Refuser aussi tout chemin réel qui contient un segment `jeu/textes`, quel que soit l'arbre et sans tenir compte de la casse.
- **Le lien dur ne se bloque pas par le chemin.** Il faut le dire dans l'en-tête plutôt que promettre « ne lit rien ».

**2. La capture 4 montre un dimanche qu'une vraie partie ne montre presque jamais.** `jeu/outils/captures-app-store.ts`, lignes 173 à 183. L'image de l'essai montre six points, le premier allumé, sur « Le Devin : Camille ».
- **Le dimanche servi n'a aucun texte** (`texte: null`), donc ni cartes, ni vote, ni auteurs. Mais Lucie, la joueuse, y reçoit Le Fidèle (ligne 178). Le Fidèle exige d'avoir répondu à tous les textes de la semaine (`src/regles/titres.ts`, ligne 158). Si elle a répondu au texte du samedi, le serveur sert le vote et les auteurs (`src/serveur/routes/revelation.ts`, lignes 713 à 714, 746 à 748). Ce dimanche n'existe donc que si le samedi n'avait pas de texte au calendrier.
- **Il manque l'étape du badge.** Le Cercle du même répondeur écrit « Le Sans-Faute » sous Camille (ligne 155), avec les mêmes titres que ce dimanche. Le serveur annonce ce badge avant les titres (`revelation.ts`, lignes 780 à 788). Le premier écran serait le badge, pas Le Devin.
- **Un dimanche ordinaire de ce cercle** compte trois cartes, le vote, les auteurs, le badge, trois titres, la surprise, la phrase et la fin : douze points, Le Devin au septième.
- **Correction proposée.** Servir ce dimanche entier et avancer jusqu'au titre avec « Suivant ». Sinon, écrire en tête que c'est un dimanche sans texte, retirer Le Sans-Faute du décor, et le faire valider.
- **La capture 3 est juste** : trois cartes, le vote, les auteurs et la fin font bien six points (`public/ecrans/revelation.js`, lignes 252 à 253 et 622).

**3. La garde des options a deux trous et aucun test.** `captures-app-store.ts`, ligne 64 : `!relative(sortie, options).startsWith('..')`.
- **Un dossier dont le nom commence par deux points passe.** `<captures>/..options` donne `..options` : accepté, alors qu'il est dans le dossier envoyé à Apple.
- **Elle ne regarde que dans un sens.** Avec `--options /x` et la sortie `/x/ecrans`, les écrans bruts des options tombent dans le dossier des captures (ligne 246).
- **Les liens symboliques passent**, comme au constat 1.
- **Correction proposée.** Reprendre le test exact de la garde des textes (`r === '..' || r.startsWith('..' + sep)`), sur des chemins réels, dans les deux sens. Sortir la garde dans une fonction exportée et la tester : elle est dans le corps du script, aucun test ne peut l'atteindre aujourd'hui.

### À corriger, moins urgent

**4. Rien n'empêche des captures aux textes inventés de finir dans le dossier du dépôt.** `captures-app-store.ts`, lignes 271 et 294 à 296. La seule marque est une ligne dans la console et `ecrans/origine-des-textes.txt`. Le test du dossier (`jeu/tests/socle/legendes-app-store.test.ts`, lignes 37 à 47) ne lit pas ce fichier. Proposition : le test échoue, ou l'outil refuse, quand l'origine dit « inventés » et que le dossier est `docs/etape-6/sortie/captures/`.

**5. Le fichier d'origine peut mentir après une série interrompue.** Ligne 271 : il n'est écrit qu'après les quatre écrans. Si une série s'arrête à la capture 3 dans un dossier déjà rempli, les écrans 1 et 2 sont neufs et l'origine reste l'ancienne. `legendes-app-store.ts` lancé seul recompose alors le mélange. Proposition : écrire l'origine avant le premier écran, ou vider `ecrans/` au départ.

**6. Le test du dossier ne voit pas un fichier en trop.** `legendes-app-store.test.ts`, lignes 37 à 47 : il vérifie que les quatre images existent, pas qu'elles sont seules. Une variante copiée là par erreur passerait. Les options ne sont vérifiées par aucun test, ce que le rapport de l'auteur dit.

**7. Les barres « Où chacun se place » n'ont pas la forme du serveur.** `captures-app-store.ts`, lignes 162 à 166. Le serveur range chaque membre soit net, soit flou (`src/serveur/routes/cercles.ts`, lignes 276 à 290). Ici Lucie et Camille manquent sur cinq barres sur huit, Hugo sur six. Le type l'accepte, donc `tsc` ne le voit pas. Aucune image ne le montre aujourd'hui ; ce serait visible si la Direction artistique retient cet écran.

**8. Trois incohérences du répondeur, invisibles sur les images.**
- **La phrase de la semaine** dit « ton portrait est encore flou » (ligne 180). Cette forme exige qu'aucun curseur ne soit net (`src/regles/phrases.ts`, ligne 77), et Lucie est nette sur trois barres (ligne 164).
- **Le vote** est servi avec `avis: []` (ligne 137). Le serveur donne un avis dès trois réponses dans le cercle. Cela ne change pas le nombre de points : un seul avis tient sur l'écran du vote.
- **La date** : Aujourd'hui dit « jeudi » (ligne 98), la révélation porte le `2026-12-15`, un mardi (ligne 140). Le `2026-12-13` de la ligne 182 est bien un dimanche.

**9. La vérification du fichier plante au lieu d'expliquer.** `captures-app-store-textes.ts`, ligne 129 : `'raison' in c` lève une `TypeError` quand la troisième réponse vaut `null`, un nombre ou une chaîne. Essayé sur les trois. Ajouter `typeof c === 'object' && c !== null`.

**10. Le test des textes ne couvre ni les liens symboliques ni l'autre arbre.** `jeu/tests/socle/captures-app-store-textes.test.ts`, lignes 47 à 54. Ce qu'il couvre est exact : le refus avant lecture est bien prouvé, car une lecture donnerait « illisible » et non « le lot du jeu ». Le cas `..` n'est pas testé non plus, bien qu'il tienne.

### Sans défaut

**11. Le format.** Les 31 images font 1290 × 2796, 8 bits, type de couleur 2, sans bloc `tRNS` ni autre bloc annexe.

**12. Les légendes.** `jeu/outils/legendes-app-store.ts`, lignes 123 à 132 : la boucle est déplacée telle quelle dans `composer`. `LEGENDES`, la mise en page et le contrôle contre la fiche ne changent pas. Les quatre captures passent toujours par le contrôle de la fiche, et les variantes sont composées après (lignes 292 à 293 de l'outil).

**13. Le cercle.** L'ordre sous les visages suit le serveur : titres, badge, puis tempéraments (`cercles.ts`, lignes 199 et 319). L'image de l'option le montre correctement.

**14. Les écrans de Répondre.** L'ordre des raisons est celui du rang ; je n'ai trouvé aucun mélange dans `public/ecrans/repondre.js`.

## Mes limites

- **Je n'ai pas relancé l'outil.** Je juge les écrans sur le code et sur trois images de l'essai, dont les captures 3 et 4 en écran brut. Je n'ai pas vu la capture 1 ni la 2.
- **Le lien symbolique et l'autre arbre sont prouvés sur une copie du module**, pas sur le vrai lot, que je ne devais pas ouvrir. Le code est le même.
- **Je ne sais pas si le format du lot passerait la vérification du fichier.** S'il ne la passe pas, une lecture par erreur se termine par un refus ; le message d'erreur ne cite que des noms de champs, pas le contenu.
- **Le « samedi sans texte » du constat 2 est une lecture du code.** Je n'ai pas cherché dans les règles écrites si ce cas est prévu au lancement.
- **Je n'ai pas vérifié le contrat champ par champ** : je m'appuie sur le typage (`Etat`, `Aujourdhui`, `Cercle`, `Revelation`) et sur le `tsc` à 0 de l'auteur, que je n'ai pas refait.
- **Le dossier `jeu/node_modules` est non suivi dans `(copie des captures)`.** Il y était avant moi ; je n'ai rien écrit dans cet arbre.

## Renvois

- Outil : `(copie des captures)/jeu/outils/captures-app-store.ts`, `(copie des captures)/jeu/outils/captures-app-store-textes.ts`, `(copie des captures)/jeu/outils/legendes-app-store.ts`.
- Tests : `(copie des captures)/jeu/tests/socle/captures-app-store-textes.test.ts`, `(copie des captures)/jeu/tests/socle/legendes-app-store.test.ts`.
- Serveur et écran : `(copie des captures)/jeu/src/serveur/routes/revelation.ts`, `(copie des captures)/jeu/src/serveur/routes/cercles.ts`, `(copie des captures)/jeu/src/regles/titres.ts`, `(copie des captures)/jeu/src/regles/phrases.ts`, `(copie des captures)/jeu/public/ecrans/revelation.js`, `(copie des captures)/jeu/src/contrat.ts`.
- Essai de la garde : `(scratchpad de la session)/revue-code-captures-garde/essai.mjs`.
- Images lues : `(scratchpad de la session)/frontend-captures-essai/`.
- Rapport de l'auteur : `docs/etape-6/rapports/captures-jeu-complet-construit.md`.
