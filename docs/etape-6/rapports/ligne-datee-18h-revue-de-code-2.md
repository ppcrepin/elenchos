<!-- Revue de code (modèle de relecture), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# La ligne datée et l'accueil, après revue : la revue de code

**Verdict : OK, avec des corrections mineures.** Aucun constat bloquant. Un point reste à décider avant la mise en ligne, hors du code (constat A).

- **Migration : non.** `git diff --stat 16983f80 605f8b33 -- jeu/src/base/migrations` est vide.
- **Calcul du portrait touché : non.** Rien sous `jeu/src/regles/`. Hors tests, le commit change une feuille de style et deux commentaires (`jeu/src/contrat.ts:119`, `jeu/src/serveur/phrases.ts:12`).

Relancé dans la fusion d'essai (`7679f9bc`) :

| Contrôle | Résultat |
|---|---|
| `npx tsc` | code 0 |
| `reseau-place` + `compte` | 32 sur 32 (11 et 21) |

## Les deux règles CSS ne touchent que ce qu'elles disent

- **`padding-bottom: 4px`** (`jeu/public/style.css:552`, dans le bloc `@media (max-height: 660px)` ouvert en `:543`).
  - Le sélecteur ne vise que l'écran `entree_revele`, un nom qu'un seul écran porte (`jeu/public/ecrans/entree.js:1048`).
  - La marge passe de 8 à 4 px (base en `:57`). Aucune autre règle de la feuille ne fixe la marge du bas de cet écran.
- **`entree_revele` dans la liste du bloc `@media (max-height: 700px)`** (`style.css:656`).
  - Seul l'écart de `.corps` de cet écran change, de 8 à 6 px.
  - L'effet réel va de 661 à 700 px de haut. À 660 px et moins, tous les écrans ont déjà 6 px (`:544`).
- **`text-wrap: pretty`** (`style.css:561`, sans media query).
  - Le sélecteur `[data-ecran="accueil"] .corps > .p + .p` ne prend que le texte.
  - Le corps de l'accueil est : titre, promesse, texte, ligne d'avis (`jeu/public/ecrans/socle.js:72`).
  - La promesse est le premier `.p`, donc hors de la règle. La ligne d'avis a la classe `avis-ligne`, pas `p` (`jeu/public/composants.js:181`).
  - Le bas de l'accueil est hors de `.corps`.
  - « Retrouver ton compte », qui prend la place de l'accueil, porte le nom `connexion` (`jeu/public/ecrans/compte.js:659`). Les refus gardés portent `defi_arrete…` et `compte…`. Aucun n'est touché.

## Mes constats 1 à 7

| Constat | État | Preuve |
|---|---|---|
| 1. Le pixel en 360 × 640 | Traité | Le test Android 360 × 640 repasse, sans changement d'assertion. |
| 2. Le pire cas de 1.6 | Traité en 375 × 667, ouvert ailleurs | Voir le constat A. |
| 3. `MOYEN` | Traité | Forme que C9 permet (`avis-du-cercle.test.ts:51`), commentaire chiffré, assertions intactes. Non relancé par moi. |
| 4. Le test de C7 | Traité | `r.controle === 'C7'` et contrôle positif (`phrases-sans-base.test.ts:104` et `:117`). La fausse base échoue dès qu'on la touche : plus stricte que `null`. |
| 5. Les commentaires périmés | Traité | `phrases.ts:12`, `contrat.ts:119`. |
| 6. `basVisible` | Traité | Le test mesure le dernier élément du haut contre le bord utile de `.corps`. |
| 7. « quoi. » seul | Traité sous Chromium | 375 × 667 : « dit quoi. » ; 360 × 640 : « qui avait dit quoi. » ; 320 × 568 : « découvre qui avait dit quoi. » (journal du test, relu). |

## Les tests nouveaux prouvent ce qu'ils disent

- **`reseau-place`, 1.6 en 375 × 667** (`jeu/tests/navigateur/reseau-place.test.ts:464-498`).
  - Les deux lignes viennent de la vraie fonction `voteAffiche`, à la date la plus longue. Les autres champs sont ceux du pire cas existant.
  - Le test vérifie quatre choses : la ligne est à l'écran, rien ne déborde, aucun défaut d'écran, aucune erreur.
  - Il est sensible. J'ai ajouté en mémoire la forme permise la plus longue : il échoue avec « 195 signes : -10 px », le chiffre du constructeur.
- **N1 en trois tailles** (`jeu/tests/navigateur/compte.test.ts:443-473`).
  - Trois écrans, avis vide puis rempli, soit six mesures. Chacune vérifie que le haut ne défile pas et que la ligne d'avis se voit en entier.
- **Aucune assertion affaiblie** dans les tests existants. Le test Android 360 × 640 et celui d'`avis-du-cercle` gardent leurs assertions ; seules les données ou la feuille de style changent.

## Constats

**A. À corriger (décision avant la mise en ligne, pas un défaut de code) : 1.6 déborde encore dans trois cas, et aucun test ne les garde.**
- En 360 × 640, les lignes réelles longues débordent de 17 px, selon le constructeur. Je ne l'ai pas remesuré.
- En 375 × 667, la forme permise la plus longue (amendement adopté, navette, texte retiré) déborde de 10 px. Je l'ai confirmé.
  - Le lot d'aujourd'hui ne la porte pas, d'après Contenu. C9 la permet : un lot futur peut la servir sur un texte d'entrée sans qu'aucun contrôle ne prévienne.
- En 320 × 568, tout déborde. Le bouton reste visible.
- Le commentaire du test le dit honnêtement (`reseau-place.test.ts:461-463`).
- À trancher entre UX, la Direction artistique et le porteur : une coupe, une exception écrite, ou un contrôle au chargement du lot sur les textes d'entrée.

**B. Mineur : aucune assertion ne garde `text-wrap: pretty`.** `compte.test.ts:464`.
- La dernière ligne n'est dite que dans le journal. Si le sélecteur de `style.css:561` cassait, le test resterait vert.
- Le test ne tourne que sous Chromium. Il pourrait exiger au moins deux mots sur la dernière ligne en 375 × 667.

**C. Mineur : « Aucune assertion retirée », dans le rapport du constructeur, n'est pas exact mot pour mot.** `compte.test.ts:453-460`.
- `basVisible` est retiré. C'est voulu, et dit dans le commentaire.
- `texte: true` est retiré aussi. La présence du texte reste gardée, mais de façon implicite : sans le paragraphe, `p.firstChild` lève une erreur dans la page.
  - Le test échouerait donc, avec un message obscur. Une assertion explicite serait plus lisible.
- `p.firstChild` suppose aussi que le texte est un seul nœud. C'est vrai aujourd'hui.

**D. Mineur : `dernierVu` et `defile` basculent ensemble.** `compte.test.ts:458`.
- Dans une colonne sans compression, le dernier élément sort du bord exactement quand le contenu déborde.
- Le titre du test est désormais vrai, mais les deux mesures n'en font qu'une.

**E. Mineur : les 4 px valent aussi là où l'écran défile.** `style.css:552`.
- En 320 × 568, et en 360 × 640 avec une ligne longue, le dernier paragraphe finit à 4 px du bord, au bout du défilement.
- Rien n'est cassé. C'est à montrer à la Direction artistique avec le reste du constat A.

**F. Mineur : le nouveau test de 1.6 ne couvre que l'application.** `reseau-place.test.ts:469`.
- Il ouvre le format `SE` (application, zone sûre de 20 px en haut). La porte web en 375 × 667 n'est pas mesurée avec les lignes longues.

## Limites

- Chromium seulement. Les coupes de l'accueil, l'effet de `text-wrap: pretty` et les pixels de 1.6 restent à voir sous WebKit, sur un vrai iPhone.
- Je n'ai relancé que `tsc`, `reseau-place` et `compte`. Le contrôle, les 501 tests sans base, `avis-du-cercle` et le test des légendes sont repris de votre brief, non revérifiés.
- Aucun test avec base n'a tourné.
- « Les deux lignes réelles les plus longues » repose sur les chiffres de Contenu (154 signes, puis 146 à 150). Je n'ai rien ouvert sous `jeu/textes/`, `docs/essai/` ni `a-ne-pas-ouvrir`, donc je ne l'ai pas vérifié, ni si un des trois textes d'entrée porte une de ces formes.
- Les longueurs de 156 et 151 signes ne sont pas recomptées. Seule celle de 195 l'est, par le message du test.
- La sensibilité du test de 1.6 est établie par une exécution en mémoire, sans écriture de fichier. Je n'ai fait aucune mutation de la feuille de style : l'effet de chaque règle prise seule (4 px, 2 px par écart) est déduit de la lecture, pas mesuré.
- L'avis de la Direction artistique (`ligne-datee-18h-da.md`) n'a pas été relu : je n'ai pas vérifié que les règles sont celles qu'elle a demandées, seulement qu'elles font ce que leurs commentaires disent.
- Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md` pour cette passe, limitée au diff.
