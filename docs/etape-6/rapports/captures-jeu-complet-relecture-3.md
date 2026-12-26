<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (26 décembre 2026). -->

# L'outil des captures, troisième passe : la relecture de code

Commits relus : `0f05476` et `cc51cfd`, dans le dépôt. État du dépôt au moment de la relecture : `08a5857`, la nouvelle série déjà rangée dans `docs/etape-6/sortie/captures/`.

## Verdict : OK avec corrections

A, B, C et H sont corrigés. Aucun contournement nouveau n'est ouvert. La nouvelle série n'est sautée par aucun test. L'espace insécable est la même aux deux endroits. Restent une correction simple (constat 5) et trois réserves sans urgence (constats 2, 3 et 6).

## Ce que j'ai lancé

- **Les deux tests, sur le dépôt** : 15 réussis, 0 échec, 0 sauté.
- **Un script d'essais des gardes** (30 cas), sur de faux dossiers dans le scratchpad.
- **Le test du dossier sur six copies** dans le scratchpad, avec `ELENCHOS_CAPTURES`.
- Les empreintes SHA-256 des écrans bruts, anciens (lus dans `cc51cfd`) et nouveaux.
- Rien n'est écrit dans le dépôt : `git status` est vide après mes essais.

## Constats

**1. A est corrigé.** `jeu/outils/captures-app-store-chemins.ts`, lignes 72, 79 à 82 et 99.
- Reconnus comme dossier du dépôt, essayés : le dossier d'un autre arbre, un sous-dossier, un lien vers son parent suivi de `captures`, un lien vers `docs`, un chemin avec « .. », une barre finale.
- Refusés : les textes inventés dans ce dossier, et un dossier d'options dedans, y compris par un lien.
- Non reconnu, à raison : `…/etape-6/sortie/captures` sans `docs` devant.
- Un lien pendant passe la garde, comme à la seconde revue. Sans effet : la création du dossier échoue (`ENOENT`, essayé).

**2. A, une réserve : « ni autour » ne vaut que pour cet arbre.** Ligne 99.
- L'en-tête (ligne 10) dit que le dossier des options n'est « ni dans le dossier du dépôt, ni autour ».
- Pour un autre arbre, seul « dedans » est refusé. Essayé : `<autre arbre>/docs/etape-6/sortie` comme dossier d'options passe, la racine de cet autre arbre aussi.
- Conséquence faible : les options s'écrivent à côté du dossier des captures, pas dedans. L'outil n'efface que ses propres fichiers (lignes 381 et 382 de `captures-app-store.ts`).
- Correction proposée : soit le dire dans l'en-tête, soit refuser un dossier d'options qui contient un `docs/etape-6/sortie/captures`. Sans urgence.

**3. B est corrigé pour les cas cités ; la comparaison des titres reste exacte, donc étroite.** `jeu/outils/captures-app-store-textes.ts`, lignes 128 à 130, 139 et 167 à 170.
- Refusés, essayés : une origine « EN ATTENTE » ou « En attente » ; les trois titres inventés, tels quels, en majuscules, avec espaces autour, avec apostrophe droite.
- Passent, essayés :
  - les lignes et les raisons inventées sous d'autres titres (c'est ce que fait le fichier d'essai du test) ;
  - un titre inventé avec un point final, deux espaces, une espace insécable, des accents décomposés, ou l'apostrophe U+02BC ;
  - une origine « EN ATTENTE » écrite avec une espace insécable ou deux espaces ;
  - l'origine des textes inventés elle-même (« inventés (captures-app-store-textes.ts)… »), recopiée dans un fichier.
- Ce sont des gestes volontaires, pas des accidents : la garde arrête la recopie de l'exemple, pas la fraude. L'en-tête ne promet pas plus. À dire tel quel au porteur : « Inventés : non » veut dire « ni l'exemple recopié, ni un fichier en attente », pas « vérifié vrai ».
- Durcissement possible, sans urgence : comparer aussi la première ligne de chaque texte, et normaliser les espaces (`\s+`, NFC) avant de comparer.

**4. B, un refus à tort possible.** Ligne 139 : `/en attente/i` cherche partout dans l'origine. Essayé : « Contenu : texte adopté, en attente de promulgation ; vu par Juridique » est refusé. Le message dit pourquoi, et l'auteur peut reformuler. À connaître, pas à corriger.

**5. H est corrigé ; le saut est maintenant du code mort, à retirer.** `jeu/tests/socle/legendes-app-store.test.ts`, lignes 28 à 41, 65, 70 et 81.
- Les quatre empreintes du test sont bien celles des écrans bruts du 22 décembre, relues dans `cc51cfd`. Celles de la nouvelle série sont toutes différentes, et elle porte son fichier d'origine (« Inventés : non »). Elle n'est donc pas reconnue comme l'ancienne : 0 sauté sur le dépôt.
- Essayé sur des copies :

| Cas | Résultat |
|---|---|
| Ancienne série, telle quelle | 3 réussis, 2 sautés |
| Ancienne série, un fichier en trop | le test des noms échoue |
| Ancienne série, un écran brut remplacé | 3 échecs, 0 sauté |
| Nouvelle série, origine effacée | 2 échecs, 0 sauté |
| Nouvelle série, origine « Inventés : oui » | 1 échec, 0 sauté |
| Écrans bruts anciens, captures légendées nouvelles | 2 sautés |

- **Le dernier cas est le seul trou** : l'empreinte ne porte que sur les écrans bruts, pas sur les quatre captures légendées, celles qui partent chez Apple. Il faut remettre à la main les quatre anciens écrans bruts et retirer l'origine : improbable.
- **Correction proposée.** L'en-tête du test le dit lui-même (ligne 11) : « Le saut se retire quand la vraie série est rangée. » Elle l'est. Retirer `EMPREINTES_DE_L_ANCIENNE_SERIE`, `ANCIENNE_SERIE`, `SAUT`, les deux `skip` et la branche de la ligne 65 ferme ce trou et allège le test. L'en-tête (lignes 8 à 11) parle encore au présent de captures « à refaire » : à mettre à jour du même geste.

**6. H, un effet de bord de A, sans gravité.** `DU_DEPOT` (ligne 27) est maintenant vrai pour tout dossier dont le chemin passe par `docs/etape-6/sortie/captures`, y compris celui que donne `ELENCHOS_CAPTURES`. C'est voulu et plus strict : un tel dossier ne peut pas dire « Inventés : oui ». Disparaît avec la correction du constat 5 pour ce qui est du saut.

**7. C est corrigé.** « un lien dur ou une copie » est dit dans les trois en-têtes : `captures-app-store-chemins.ts` (lignes 6 à 8), `captures-app-store-textes.ts` (lignes 27 et 28), `captures-app-store.ts` (lignes 27 et 28). Petit défaut d'accord dans le troisième : « un lien dur ou une copie ne se voit pas […] ne l'arrête pas », quand les deux autres sont au pluriel.

**8. L'espace insécable de la légende 2 est la même aux deux endroits.**
- `jeu/outils/legendes-app-store.ts`, ligne 43 : `ton\u00A0cercle`.
- `docs/etape-6/sortie/fiche-app-store-textes.md`, ligne 124 : les octets `C2 A0` entre « ton » et « cercle », sans espace ordinaire à côté.
- Aucun autre caractère de la ligne ne change dans les deux diffs. Le test « les légendes sont celles de la fiche » passe : `typographier` ne touche pas une espace insécable hors ponctuation, donc la comparaison est bien caractère par caractère.
- À savoir : dans la fiche, cette espace est invisible à l'œil. Seul le test la protège d'une « correction » involontaire, et il le fait.

**9. Une ligne trop longue.** `captures-app-store-textes.ts`, ligne 33 : le commentaire ajouté dépasse nettement la largeur des autres lignes de l'en-tête. Cosmétique.

## Mes limites

- **Je n'ai pas relancé l'outil** (Chromium), comme demandé. La coupe de la légende 2 après « cercle, » est celle que dit l'auteur ; je n'ai pas regardé l'image.
- **Je n'ai pas lancé** `tsc`, `npm run controle`, ni le reste de la suite : seulement les deux tests de l'outil.
- **Je n'ai rien ouvert sous `jeu/textes/`.** Je ne peux donc pas dire que le texte des captures rangées est « mot pour mot » celui du jeu, ni que le fichier des vrais textes passe toujours la vérification : je n'ai pas ce fichier, je me fie à l'auteur et à l'origine écrite dans le dossier.
- **Je n'ai pas relu le commit `08a5857`** qui range la série, hors de ce qu'il laisse dans le dossier des captures et dans le test.
- **Les cas de casse sur un disque insensible (macOS)** ne sont pas essayés : la machine est sous Linux.
- **Même famille de modèle que l'auteur possible** : un second regard, pas un regard indépendant.

## Renvois

- Outil : `jeu/outils/captures-app-store-chemins.ts`, `jeu/outils/captures-app-store-textes.ts`, `jeu/outils/captures-app-store.ts`, `jeu/outils/legendes-app-store.ts`.
- Tests : `jeu/tests/socle/legendes-app-store.test.ts`, `jeu/tests/socle/captures-app-store-textes.test.ts`.
- Fiche : `docs/etape-6/sortie/fiche-app-store-textes.md`, ligne 124.
- Série rangée : `docs/etape-6/sortie/captures/`.
- Seconde revue : `docs/etape-6/rapports/captures-jeu-complet-revue-de-code-2.md` ; rapport de l'auteur : `docs/etape-6/rapports/captures-jeu-complet-corrige-2.md`.
- Mes essais : `(scratchpad de la session)/revue3/essai.ts` et les six copies `a` à `f` du même dossier.
