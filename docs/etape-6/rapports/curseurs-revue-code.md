<!-- Recopié par l'orchestrateur depuis le rapport de l'agent (23 décembre 2026) ; l'outil de recopie a échoué. -->

# Revue de code : le dessin des curseurs

## Verdict

**OK avec corrections.** Aucune correction n'est bloquante : le dessin suit l'option A, le serveur n'est pas touché, et les sept vérifications demandées passent. Les cinq constats sont tous de gravité faible : trois portent sur les tests, un sur un commentaire, un est une note pour la Direction artistique.

Je n'ai modifié aucun fichier, rien commité, rien poussé, et rien ouvert sous `a-ne-pas-ouvrir`. Chemins relatifs à `.claude/worktrees/agent-ae24baf920e36f805/` (commits `bec0ea2` et `6811d24`, sur la fusion `6e9176b`).

## Ce que j'ai lancé

Sorties dans le scratchpad de la session (`revue-curseurs/`).

| Vérification | Fichier | Résultat |
|---|---|---|
| `tsc -p tsconfig.json` | `tsc.txt` | code 0 |
| `tsc -p tsconfig.interface.json` | `tsc-interface.txt` | code 0 |
| `npm run -s controle` | `controle.txt` | OK, code 0 |
| Suite sans base (`tests/socle/*-sans-base.test.ts`) | `sans-base.txt` | 179 sur 179 |
| Suite d'interface (`tests/interface/*.test.ts`) | `interface.txt` | 43 sur 43 |
| `tests/navigateur/curseurs.test.ts` | `nav-curseurs.txt` | 16 sur 16 |
| `tests/navigateur/moi.test.ts` | `nav-moi.txt` | 28 sur 28 |

Après les tests, le worktree est propre, hors le lien `jeu/node_modules` non suivi.

## Les sept points

### 1. Le dessin et la spécification : conforme
J'ai comparé `jeu/public/style.css` (l. 204-257) et `jeu/public/composants.js` (l. 265-328) au tableau 1.1 A, et regardé les captures 1x (bilan, premier soir, huit semaines, clair et sombre) ainsi que `vide-clair.png` et `vide-clair-plus.png`.
- Tout le tableau y est : mots à 0,78 rem en étain, piste de 18 px, trait et bornes par-dessus la bande, bande de 8 px centrée, fondu de 6 px coupé contre une borne, net aux bords francs, pointillé et bornes en étain pour le curseur vide, aucune perle, rien d'animé.
- Sur les captures, le trait reste visible à travers la bande, y compris la nette.

Les sept écarts déclarés sont acceptables :
1. **Fonds au lieu de bordures** : même rendu, et raison valable.
2. **Départ à 0,85 le soir** : nécessaire. J'ai recalculé au point le plus clair de la lueur : 3,28:1 à 0,85, contre 2,26:1 avec le 0,55 du sombre. Le plancher reste donc au-dessus de 3:1 quelle que soit la taille d'écran. La révélation est le seul écran en palette du soir qui dessine un curseur.
3. **12 px au bilan** : c'est la mise en page que la spécification demande.
4. **Net rogné aux angles droits** : cohérent avec « arrêt franc contre une borne ». Le cas est réel (constat 3).
5. **Bornes du vide en étain sous « Augmenter le contraste »** : 5,3:1 et 8,1:1, la spécification ne demande pas plus.
6. **Marque du proche inchangée** : voir constat 1.
7. **Rien hors de la demande** : confirmé, ni trace ni tri.

### 2. Le calcul et l'ordre : intacts
- Entre `6e9176b` et `6811d24`, rien ne change sous `jeu/src`, `jeu/ios`, `jeu/textes` ni dans `package.json`. Le seul ajout hors `public/` et `tests/` est `jeu/outils/captures-curseurs.ts`.
- `densite()` (`composants.js` l. 277) ne lit que `largeur`. Le centre et le côté n'y entrent pas. `--densite` vaut 1 si `net`, sinon `densite(largeur)`.
- L'ordre du serveur est gardé : `montres` filtre sans trier (`moi.js` l. 209), et le bilan parcourt `b.curseurs` tel quel.
- Les bornes 950 et 250 sont comparées au moteur dans `tests/interface/curseur.test.ts` (l. 16-19).

### 3. Le Cercle, la marque d'un proche, les autres écrans : pas de régression visible
- Le Cercle (`ecrans/cercles.js` l. 409-418) utilise `.slider`, `.poles` à 0,72 rem et `.track.barre-cercle`, tous inchangés. Il n'appelle pas `curseur()`.
- Les seuls appels de `curseur()` sont le bilan, Moi et la phrase de la semaine (`revelation.js` l. 550). Aucun ne passe `creux` ni `autre` : l'écran d'un proche n'existe pas.
- Les classes nouvelles (`.curseur`, `.piste`, `.bande`, `.net`, `.vide`, `.rogne-*`) n'entrent en collision avec aucune règle existante.
- La révélation est mesurée par le test 3.3e, qui passe.

### 4. La règle de la ligne : la preuve tient
- **C4** (`controles-textes.ts` l. 684) : exactement trois textes d'entrée, bloquant.
- **C19** (l. 744) : leurs tensions toutes différentes, bloquant.
- **C30** (`textes.ts` l. 260-280) : un texte d'entrée est « ouvert » dès qu'il est en base. Il ne peut être ni retiré ni déplacé.
- Un erratum « repondu » peut changer la tension d'un texte d'entrée. `touche` se calcule avec la tension courante (`portrait-du-joueur.ts` l. 40), et le lot corrigé repasse C19 : tout compte garde donc trois tensions d'entrée.
- La création d'un compte exige le défi fini (`connexion.ts` l. 212, 359, 414), et le trio est unique (`trioDEntree`).

**Le compte ouvert sans défi.** `COMPTE_PORTEUR` est le seul chemin, et seulement tant que la base n'a aucun compte (`connexion.ts` l. 60-63, 413). Ce compte n'a aucune réponse :
- à 0 tension touchée, Moi montre les huit curseurs en pointillé, sans la ligne ;
- de 1 à 3 tensions touchées par des textes du jour, la ligne s'affiche alors qu'aucun curseur ne vient de l'entrée ;
- à 4, elle part.

La phrase reste vraie dans ce cas. C'est dit dans le commentaire de `moi.js` (l. 60-68). Rien à corriger.

### 5. L'accessibilité : inchangée et conforme
- `curseurLu` n'est pas dans le diff. `role="img"` et `aria-label` sont posés comme avant (l. 324-325), et `.poles` garde `aria-hidden`. Les tests comparent les phrases lues mot pour mot.
- Contrastes recalculés par moi : 3,25:1 en clair et 3,73:1 en sombre pour la bande la plus large. Les mesures de l'auteur (3,24 et 3,68) concordent.
- `prefers-contrast: more` (`style.css` l. 249-252) : bande opaque, fondu de 2 px, pointillé en encre. La règle l'emporte sur le sombre par l'ordre, et sur le soir parce que le sélecteur du soir y est répété. Capture vue.

### 6. La règle 0 et l'ancienne application
- Aucun fichier serveur ne change, ni l'API ni le contrat. L'ancienne application reçoit donc les mêmes réponses.
- Les tests de la porte sans base passent dans mon lancement de la suite sans base.
- Je n'ai pas recalculé l'empreinte de la porte ni lancé les tests avec base (voir limites).

### 7. Les tests : de vraies vérifications
- `curseurs.test.ts` mesure les styles calculés et les boîtes dans Chromium. Il lit le contraste dans une capture, en trois points, et exige une bande unie.
- **L'apostrophe** : la correction est juste. Le texte servi porte « ’ » (`textes/moi.js` l. 31) et `getByText` ne normalise pas : l'ancienne recherche avec « ' » rendait toujours 0. `D_AUTRES` (`moi.test.ts` l. 93) porte la bonne apostrophe. Le nouveau test « une seule tension touchée » attend 1 avec ce même localisateur, ce qui prouve qu'il trouve la ligne. Le test des trois curseurs (l. 148-150) vérifiait déjà la présence par `contient`, qui normalise : il était valable.

## Constats

| N° | Fichier et ligne | Gravité | Constat | Correction |
|---|---|---|---|---|
| 1 | `jeu/public/composants.js` l. 309-327 ; `jeu/public/style.css` l. 253-257 | Faible, aucun écran touché | Le commentaire dit la marque d'un proche « telle qu'elle était ». Elle est maintenant posée dans `.piste` : le trait et les bornes passent par-dessus (`::after`). Avant, le trait passait dessous (`.track::before`). Le point creux serait donc barré. | Corriger le commentaire (« la marque est gardée, sa piste est la nouvelle ; à régler avec l'écran d'un proche »), ou poser la marque dans une `.track`. |
| 2 | `jeu/tests/interface/curseur.test.ts` l. 32-41 | Faible | Le troisième test vérifie une formule écrite dans le test lui-même, pas la feuille de style. Il ne peut échouer que si `densite` échoue, ce que le test précédent couvre déjà. | Le retirer, ou dire en commentaire que la formule de la feuille de style est vérifiée dans `curseurs.test.ts`. |
| 3 | `jeu/public/style.css` l. 247-248 ; `jeu/tests/navigateur/moi-donnees.ts` | Faible | Le curseur net rogné contre une borne (écart 4) n'a aucune donnée de test, alors que le test sait le vérifier. Le cas arrive dès plus de 12 réponses pondérées toutes du même côté. | Ajouter un curseur à `MOI_HUIT_SEMAINES`, ou un scénario, par exemple W = 16, Σwπ = 0. |
| 4 | `jeu/public/style.css` l. 250 ; `jeu/tests/navigateur/curseurs.test.ts` (bloc « Augmenter le contraste ») | Faible | « Augmenter le contraste » n'est testé qu'en clair et en sombre. La répétition du sélecteur du soir dans la requête n'est donc pas couverte. | Ajouter le cas 3.3e avec `plusDeContraste`, départ attendu 1. |
| 5 | `jeu/public/style.css` l. 232-235 (pour la Direction artistique) | Note | En clair, le trait en encre sur une bande opaque fait 2,59:1 (curseur net, et toutes les bandes sous « Augmenter le contraste »). Le trait reste à 13,6:1 hors de la bande et ne porte aucune information sous elle. La spécification le veut par-dessus. | Aucune dans le code. À signaler à la Direction artistique. |

## Mes limites

- Tout est vu dans Chromium, sur les captures 1x de l'auteur et deux agrandissements : ni WebKit, ni iPhone.
- Je n'ai lancé que les sept commandes demandées. Je n'ai lancé ni la suite navigateur entière, ni `bout-en-bout`, ni les tests de la porte avec base. Les 268 sur 268 et 33 sur 33 de l'auteur ne sont pas revérifiés.
- Je n'ai pas recalculé l'empreinte de la porte. J'ai seulement constaté que rien ne change hors de `public/`, des tests et de l'outil de captures.
- Je n'ai pas fait de test par mutation de la règle de la ligne. Sa solidité repose sur la lecture du code et sur le test positif.
- La preuve des trois tensions vient du code des contrôles, pas du lot, que je n'ai pas ouvert. `controle` l'a lu et le déclare OK.
- Je n'ai pas vérifié la largeur de 320 pt (iPhone SE de 1re génération), où les deux mots les plus longs pourraient passer à la ligne à 0,78 rem.
- Je n'ai pas comparé une à une les 24 captures 2x de `6811d24` : j'ai regardé quatre captures 1x « après » et les deux captures du curseur vide.
- Je n'ai pas relu `jeu/CONTRAT.md` et `jeu/DECISIONS-TECHNIQUES.md` en entier : seulement les passages sur la règle 0, la porte web et `touche`.
