<!-- Rapport de Contenu (trente-cinquième agent), recopié mot pour mot par l'orchestrateur (27 décembre 2026). -->

# Les textes au-delà du jour 31, par la voie 1 : le rapport de Contenu

## En bref
- **Je n'ai écrit aucune fiche.** Aucun candidat ne tient à la fois la tension, le sens et la sorte de vote de sa case, plus les conditions de la voie 1.
- **Le crible de la passe précédente cachait des pistes.** Il prenait « pas de dossier dans l'open data » pour un dossier déjà plein. Une fois l'erreur corrigée :
  - seconde sorte de vote : 431 pistes non lues, et non 91 ;
  - première sorte : 46, et non 4.
- **La voie 1 n'ouvre aucune case** sur les données du 26 décembre :
  - pour les quatre cases de la première sorte, le stock est épuisé, même en abaissant le seuil à 150 signes ;
  - pour la cinquième, il reste surtout des votes pris dans les budgets, qui se lisent sur d'autres tensions.
- **Un candidat qui tenait une case est écarté.** Un document que le porteur a déjà lu décrit ce vote et son issue. Je propose d'exclure son dossier ; c'est à l'orchestrateur de décider. Le détail est dans l'état de travail.
- **Les mots publiés restent exacts.** Aucun écran ni document du produit ne dit que les raisons viennent « des explications de vote » ou « juste avant le vote ».
- **Rien n'a changé dans le lot.** Rien n'y est entré, rien ne l'a quitté. La table, les registres, les confirmations et `source/en-attente/` sont inchangés. Je n'ai rien commité ni poussé.

## 1. Ce qui a été fait

### Les pistes laissées par la passe précédente
- **L'erreur.** Plusieurs textes du lot n'ont pas de dossier dans l'index de l'open data. Le crible comptait donc « sans dossier » comme un dossier qui a déjà deux textes au lot. Résultat : presque tous les votes de 2024-2025, qui eux aussi n'ont pas de dossier dans l'index, étaient écartés.
- **La correction.** J'ai retrouvé le dossier à partir du titre du vote, avec la même méthode que l'outil du dépôt `outils/stock.py`. Cet outil n'a pas l'erreur.
- **Première sorte : 46 pistes.**
  - 15 hors budgets. Je les ai toutes lues par la présentation de l'amendement : aucune n'entre dans une case.
  - 31 dans les budgets. La plupart tombent sur des règles déjà posées : le budget a été rejeté ou remplacé ensuite, ou bien son dossier est exclu (D-073 points 5 et 7). J'ai lu les 7 autres par la présentation : aucun ne convient.
- **Seconde sorte : 431 pistes.**
  - 297 sont hors budgets. Parmi elles, 141 viennent des dossiers de deux textes déjà au lot. C'est permis, mais ces pistes passent après les autres à valeur égale.
  - 134 sont dans les budgets.

### La voie 1
- **Toute la discussion dans la séance.** Mon crible lit les orateurs de toute la discussion de l'article. Il lit aussi la discussion de l'amendement et la discussion commune qui le nomme.
  - Première sorte : 34 votes passent ce crible, dont 10 non lus hors budgets.
  - Seconde sorte : 124 votes, dont 53 non lus hors budgets.
- **Le cas de la discussion commune.** Certains votes ne passent que si l'on compte toute la discussion commune depuis son annonce, au lieu du seul passage qui précède le vote. Après exclusions, il y en a 13 de la première sorte et 171 de la seconde.
- **Le seuil abaissé à 150 signes.**
  - Première sorte : un seul vote de plus, déjà écarté.
  - Seconde sorte : 32 votes de plus.
- **Ce que j'ai lu.**
  - 17 votes de près : le débat entier, ou tous les orateurs.
  - 529 présentations d'amendements de la seconde sorte. Pour 239 d'entre elles, toutes du même dossier, je n'ai fait qu'un filtre par mots.
  - 22 présentations de la première sorte.
- **Pourquoi les 17 votes lus de près sont tombés :**
  - autre tension : 6 ;
  - un seul groupe d'un côté, en son nom propre : 5 ;
  - les orateurs ne parlent pas de ce vote-là (condition « même objet ») : 2 ;
  - C13 impossible : 1 ;
  - sort renversé ensuite (D-073 point 7) : 1 ;
  - vote décrit dans un document que le porteur a lu : 1 ;
  - arguments donnés dans une autre séance : 1.

### Comment j'ai appliqué les conditions de la voie 1
- **Même objet.** Un paragraphe compte s'il vient de la discussion de l'amendement, de la discussion commune qui le nomme, ou de celle de l'article. Je l'ai relu chaque fois pour vérifier qu'il défend ou combat ce vote-là, tel quel.
- **Même séance.** Je n'ai pris que le compte rendu de la séance du vote. Une présentation faite dans une séance antérieure ne compte pas.
- **Nom propre.** J'ai retiré :
  - la présidence ;
  - les ministres, les rapporteurs et les présidents de commission ;
  - les interruptions et les rappels au règlement ;
  - les orateurs qui n'ont voté ni pour ni contre ;
  - les députés qui ont déjà leurs trois raisons dans le lot.
- **Passage large.** Ma visionneuse affiche, pour chaque paragraphe, toutes les décisions prises entre lui et le vote. C'est la matière des notes de fidélité. Je ne l'ai pas utilisée, puisqu'aucune fiche n'est écrite.

## 2. Les mots publiés
J'ai cherché « explications de vote », « juste avant le vote », « avant le vote » et « précède le vote » dans :
- `jeu/textes/FORMAT.md` ;
- les écrans : `jeu/src`, `jeu/web`, `jeu/pages`, `jeu/public` ;
- `docs/produit.md`, `docs/vision.md`, `docs/onboarding.md`.

Je n'ai rien trouvé. Le registre de méthode n'est pas encore écrit (D-171 point 6). Je n'ai rien modifié.

## 3. Les contrôles d'outils (tous verts)
- **`construire.py`**, sortie dans le scratchpad, avec P = 21 et 22 et `--en-ligne 27` :
  - 34 textes, 0 bloquant, 49 constats à confirmer ;
  - le lot, les fiches et les contrôles sont identiques, octet pour octet, à ceux du dépôt.
- **`cas_communs.py`** sur `jeu/tests/socle/c21-cas-communs.json` : 72 cas, tout concorde.
- **`npm run -s controle`** : code 0, relancé après l'ajout de l'entrée dans l'état de travail.

## 4. Les vérifications du modèle de relecture (D-071) à lancer
- **Aucune vérification de fiche**, puisqu'aucune fiche n'est écrite.
- **Dès qu'une fiche existera** dans `source/en-attente/`, il faudra quatre vérifications, chacune dans son propre agent, avec le modèle de D-071 passé en paramètre :
  - la fidélité ;
  - l'annotation à l'aveugle : le paquet A (le texte seul), puis le paquet B (les raisons seules), confié à un autre agent que A ;
  - le relevé du vote ;
  - le recoupement avec les essais.
- **Les briefs à reprendre** sont ceux de la vague 18. On ne change que le paquet et le fichier de sortie :
  - `(scratchpad) contenu-v18-brief-fidelite.md`
  - `(scratchpad) contenu-v18-brief-A.md`
  - `(scratchpad) contenu-v18-brief-B.md`
  - `(scratchpad) contenu-v18-brief-releve.md`
  - `(scratchpad) contenu-v18-brief-recoupement.md`
- **Les paquets** se tirent avec `jeu/textes/a-ne-pas-ouvrir/outils/paquets.py`. Les clés restent hors des paquets.
- **Pour une future fiche de la voie 1**, il faut aussi écrire dans la fiche tout ce qui sépare chaque paragraphe du vote. Le relecteur de fidélité pourra alors répondre à la question « ce paragraphe est-il la raison de ce vote-là ? ».
- **Facultatif.** Si l'orchestrateur veut s'appuyer sur les comptes corrigés, il peut les faire recompter par un agent qui tourne sur le modèle de D-071, à l'aide de `outils/stock.py`.

## 5. Ce qui reste (ce n'est pas à Contenu de choisir)
- **Cinquième case.** Il reste à lire en entier 63 votes pris dans les budgets. Leurs présentations portent surtout sur les recettes. Trois sont à lire d'abord ; ils sont nommés dans `pistes.md`.
- **Les quatre autres cases.** Aucune piste ne reste, à aucun des critères essayés. Pour aller plus loin, il faut les voies 2 ou 3, fermées par le brief.
- **Le candidat écarté.** L'orchestrateur décide s'il faut inscrire son dossier dans `EXCLUS_DOSSIERS` de `outils/stock.py`. Je ne l'ai pas fait : l'outil est hors du brief.

## 6. Fichiers

**Modifié dans le dépôt, non commité :**
- `jeu/textes/a-ne-pas-ouvrir/ETAT.md` : une entrée ajoutée à la fin, « 27 décembre 2026 — trente-cinquième agent Contenu ». Elle donne le détail par numéro de vote ; ne pas l'envoyer au porteur.

**Créés dans le scratchpad.** Le fichier `pistes.md` nomme des sujets et des issues : ne le donner ni à un vérificateur ni au porteur.
- Scripts :
  - `(scratchpad) contenu-35-scripts/crible35.py`
  - `(scratchpad) contenu-35-scripts/crible35b.py`
  - `(scratchpad) contenu-35-scripts/crible35s.py`
  - `(scratchpad) contenu-35-scripts/cles35.py`
  - `(scratchpad) contenu-35-scripts/voir35.py`
  - `(scratchpad) contenu-35-scripts/voir35b.py`
  - `(scratchpad) contenu-35-scripts/objet35.py`
- Pistes et lectures :
  - `(scratchpad) contenu-35/pistes.md`
  - les sorties des cribles : `(scratchpad) contenu-35/crible34-*-cles.txt`, `crible35*-*.txt`
  - les présentations : `(scratchpad) contenu-35/objets-*.txt`, `compact-rejetes.txt`
- Contrôles :
  - `(scratchpad) contenu-35/lot.json`
  - `(scratchpad) contenu-35/fiches.md`
  - `(scratchpad) contenu-35/controles.md`
  - `(scratchpad) contenu-35/construire.txt`
  - `(scratchpad) contenu-35/cas-communs.txt`
  - `(scratchpad) contenu-35/controle.txt`
  - `(scratchpad) contenu-35/controle-final.txt`

**Fichiers qui ne sont pas de moi.** Plusieurs fichiers sous `docs/` sont modifiés ou non suivis, dont `docs/decisions.md`. Je les ai laissés tels quels.

**Décisions antérieures touchées :** aucune.

## Limites
- **Le temps.** J'ai travaillé environ 30 minutes sur les 80 prévues. Je me suis arrêté parce que chaque stock était épuisé à tous les critères essayés. Le reste demande de lire les débats un par un, avec peu de chances de trouver un texte.
- **Le tri par la présentation peut se tromper.** Je n'ai lu que les premiers paragraphes de l'amendement, et 239 présentations n'ont été filtrées que par mots. Un vote mal présenté a pu m'échapper.
- **Le crible a des angles morts.**
  - Un amendement sans intitulé propre dans le compte rendu échappe à la catégorie « discussion de l'amendement ».
  - Le repérage d'une discussion commune dépend de la formule employée par la présidence.
- **Deux jugements de sort renversé viennent de ma mémoire** des suites législatives. Je ne les ai pas vérifiés dans les données.
- **Les données sont celles de l'archive du 26 décembre** ; les derniers votes datent du 18 décembre.
- **Personne d'autre n'a relu** mon crible, mes lectures ni les comptes corrigés.
