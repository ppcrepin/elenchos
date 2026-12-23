# Revue de code du lot B

*Recopié par l'orchestrateur, à la main (le script de recopie a échoué), d'après le rapport du relecteur. Les chemins de la machine sont retirés.*

**Verdict : OK avec corrections.**

Tout est vert et rien ne régresse. Mais la fiche en deux pages ne tient que pour des textes courts, et ses tests ne prouvent pas la marge de 24 px.

Relu : `593e3cf..a0e5db9`. Pendant la revue, la branche a avancé de deux commits (`932e186`, `ae0bfb3`), non relus. Le premier ne change que l'ordre erratum / auteur sur la fiche en une page : les constats 1 à 4 restent valables.

## Constats

### 1. Important — la première page de la fiche déborde dès que le texte s'allonge un peu

`jeu/public/ecrans/revelation.js`, `ecranFiche` (lignes 720 à 733) et `mesurerLaFiche` (641 à 657).

La fiche se coupe en deux, puis plus rien n'est mesuré : si une des deux pages ne tient pas, elle défile. Place libre sous le contenu, erratum présent (il faut 24 px ; négatif = ça défile) :

| Contenu | iPhone SE réel (647 px utiles), page 1 / page 2 | 360 × 640, page 1 / page 2 |
|---|---|---|
| Données du test du constructeur | 114 / 214 | 73 / 207 |
| Longueurs de référence du garde-fou (titre 52, lignes 85 à 87, raisons 67 à 72), vrais noms de groupes | 34 / 89 | 27 / 41 |
| Titre 56 signes, raison choisie 80 signes | **0** / 89 | **−30** / 41 |
| Longueurs maximales du contrôle C5 (60, 90, 110, nom 60, groupe 70) | **−23** / **−98** | **−30** / **−186** |

- Aux longueurs de référence, la page 1 n'a que 10 px au-delà de la marge : une ligne de plus la fait sortir de son budget, deux la font défiler.
- Le troisième cas reste loin des plafonds de C5 (`src/serveur/controles-textes.ts`, 451 à 468).
- **Correction proposée** : remesurer chaque page après la coupe. Si la page 1 ne tient pas, faire passer l'erratum, puis le vote, en page 2, ou ouvrir une troisième page. Même règle pour la page 2 (raisons 1-2, puis 3-4). À défaut, baisser les plafonds de C5 : c'est un choix de Contenu, à nommer.
- Ajouter au garde-fou une scène de fiche aux longueurs maximales.

### 2. Important — les tests neufs de la fiche ne tiennent pas la marge

`jeu/tests/navigateur/revelation.test.ts`, 366 à 431 ; données lignes 80 à 89.

- Contre-épreuve A : avec `revelation.js` remis à `f7b66cf`, 5 des 6 tests neufs échouent, plus le test de la surprise. Ils prouvent donc bien la coupe en deux.
- Contre-épreuve B : avec `MARGE_DES_PAGES = 0`, les 17 tests de `revelation`, les 28 de `moi` et les 18 de `moi-entier` passent tous. Les données sont trop courtes pour approcher du seuil : « chacune avec sa marge de 24 px » n'est pas prouvé.
- Seuls `cercle-vu` (2 échecs) et le garde-fou (5 échecs, les scènes 71 et 71b) tiennent la marge.
- Le cas 393 × 852 ne passe jamais par les deux pages : les données y tiennent sur une.
- **Correction proposée** : un jeu de données aux longueurs de référence du garde-fou, et un cas choisi au ras du seuil, qui tient à 24 et échoue à 0.

### 3. Moyen — `moi-entier` est affaibli

`jeu/tests/navigateur/moi-entier.test.ts`, ligne 204.

- `assert.equal(ordre.length, 9)` est devenu `assert.ok(ordre.length >= 6)`. Les lignes suivantes lisent déjà `ordre[5]` : l'assertion ne vérifie plus rien, ni le nombre de curseurs de la première page, ni que les autres existent plus loin.
- **Correction proposée** : le nombre exact à cette taille, puis un parcours des pages qui retrouve les huit curseurs, comme `nomsDeToutesLesPages` dans `moi.test.ts`.
- Les deux autres ajustements sont sains. `moi.test.ts` ligne 431 garde le total de 3 en parcourant les pages. `cercle-vu.test.ts` lignes 163 et 167 change une attente que la contre-épreuve B fait échouer.

### 4. Moyen — VoiceOver perd la main en page 2 dès que l'écran se redessine

`jeu/public/ecrans/revelation.js`, 731 à 733 et `poserLeFocus` (755 à 765) ; `jeu/public/app.js`, 127 à 134.

- La page 2 n'a ni `h1` ni `h2`. `app.js` ne rend la main qu'à un titre.
- Mesuré : en page 2, la main est sur « Proposé par… ». Après un simple redessin (événement `online`), elle tombe sur `BODY`. Même perte après un changement de taille de fenêtre.
- **Correction proposée** : dans `revelation.dessiner`, si l'élément actif porte `data-premiere-ligne`, poser `memoire.focus = 'ligne'` avant de redessiner. Ou donner un titre à la page 2, mais c'est un mot nouveau, donc pour l'UX.

### 5. Mineur — `manqueDuCorps` dit « il manque 24 px » quand le corps n'est pas mesurable

`jeu/public/composants.js`, 115 à 125.

- Avec un corps de hauteur nulle, elle rend 24. L'ancien test (`scrollHeight > clientHeight + 1`) rendait faux.
- Mesuré : une fiche qui tient sur une page à 393 × 852 passe en deux pages, avec 339 px libres, après un `resize` reçu pendant que `#application` est caché. Le cas est fabriqué : aucun chemin réel trouvé qui cache l'écran.
- Même cause dans `cercles.js` ligne 620 (la page tomberait à une ligne) et `moi.js` ligne 465.
- **Correction proposée** : si `corps.clientHeight === 0`, rendre une valeur « non mesuré » (par exemple `-Infinity`) et ne rien décider.

### 6. Mineur — le Compte défile de 9 px avec une vraie erreur de trois lignes

`jeu/public/style.css`, 303 à 307 ; message `connexion.compteOrganisation`, `jeu/public/textes/compte.js` ligne 82 (141 signes).

- Sur l'iPhone SE, une erreur de deux lignes tient (budget dépassé de 12 px, sans défilement). Celle de trois lignes fait défiler de 9 px : « Effacer mes réponses » finit à 674 px pour 667.
- Le rapport dit « une erreur sur deux ou trois lignes ne fait pas bouger l'écran » : c'est faux pour trois.
- **Correction proposée** : corriger la phrase du rapport. Raccourcir le message est un choix d'UX.

### 7. Mineur — la marge négative du Compte est à surveiller à la fusion avec le lot A

`jeu/public/style.css`, ligne 307.

- `margin-bottom: -10px` suppose que le corps garde 12 px de marge intérieure en bas. Le rapport annonce que le lot A la passe à 8 px : la zone de toucher sortirait alors de 2 px quand l'écran est plein.
- La règle n'est pas sous le seuil de 700 px. Elle ne déplace rien à l'écran, mais elle vaut à toutes les tailles.
- **Correction proposée** : la lier à la marge du corps par une variable, ou relancer le garde-fou après la fusion.

### 8. Note pour l'UX — rien à corriger dans le code

- La page 1 de la fiche n'a plus de bouton principal : le lien du scrutin est en page 2, « Suivant › » est seul.
- De la page 2, il faut deux « ← Retour » pour quitter la fiche. C'est le choix annoncé, et il est tenu : un seul « ← Retour » par écran.
- Le retour du système n'est géré nulle part dans le jeu (aucun `popstate` dans `app.js`). Ce n'est pas né du lot B.

## Ce qui est correct

- **`manqueDuCorps` mesure comme le garde-fou** : même lecture, même restauration de `flex` et de `scrollTop`. Elle arrondit vers le haut, donc elle est au plus 1 px plus sévère, jamais plus large.
- **Polices et animations** : aucun écran n'est animé. La fiche et le Cercle se remesurent polices prêtes ; elles sont en `font-display: block`, donc un changement de pages à ce moment ne se voit pas.
- **Fenêtre redimensionnée** : la fiche repasse sur une page à 375 × 900, puis revient en page 2 à 375 × 667. Aucune erreur dans la page.
- **CSS** : `compte` et `miroir` ne désignent chacun qu'un écran, aucune fuite. Toutes les cibles font au moins 44 px : « Effacer mes réponses » 130 × 44, « ← Retour » du bas 52 × 44, lien du scrutin 343 × 48.
- **Mode sombre** : mêmes mesures qu'en clair.
- **`ECARTS_CONNUS` et `PLAFONDS` ne font que baisser** : 7 lignes retirées, 12b de 83 à 41, soit 349 px de moins ; 71 lignes et 10 465 px deviennent 64 et 10 116. Aucune scène n'est touchée.

## Ce qui a tourné (sur `a0e5db9`)

| Commande | Résultat |
|---|---|
| `tsc` sur les deux configurations | 0 et 0 |
| `npm run -s controle` | code 0 |
| `npm run -s build` | code 0, 179 sur 179 |
| Socle, base jetable sur le port 55006 (chaque fichier joue les deux modes) | 791 sur 791 |
| Suite du navigateur entière, 22 fichiers | 572 sur 572, dont le garde-fou 243 sur 243 |

- Contre-épreuves : les deux du constat 2, plus le garde-fou avec la marge à 0 (5 échecs attendus).
- Mesures du relecteur : la fiche avec quatre jeux de données à quatre tailles ; le Compte et le miroir avec de vraies erreurs ; la navigation de la fiche (redessin, fenêtre, clavier, corps caché).
- Ménage : base arrêtée, son dossier effacé, copie de relecture retirée. Rien n'est commité ni poussé ; la copie du constructeur n'a pas été touchée.

## Ce qui n'a pas été vérifié

- Les commits `932e186` et `ae0bfb3`.
- WebKit, un vrai iPhone et VoiceOver réel : tout est mesuré dans Chromium.
- Le texte agrandi : seulement constaté que le défilement de secours reste, ce que le garde-fou vérifie.
- La bande de 701 à 708 px de haut pour « Thomas devine Marie » : par le calcul, le budget y serait dépassé de 8 px au plus, sans défilement. Non mesuré.
- Les 19 scènes rangées dans le scratchpad du constructeur, ses captures, et le chiffre « 211 pages mesurées ».
- Moi quand la fenêtre change de taille : limite déjà écrite dans `moi.js`, antérieure au lot.
