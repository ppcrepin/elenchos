# L'outil des captures, corrigé après la revue de code : le rapport de Front-end

*Recopié par l'orchestrateur, d'après le second rapport de Front-end du 26 décembre 2026.*

**Commit `c2b0375`** sur `captures-1`, dans `(copie des captures)`. Il n'est pas poussé. Il porte aussi les trois ajouts arrivés pendant la série : les valeurs de la Direction artistique, la petite ligne choisie par UX et les jours demandés par Juridique.

**À savoir d'abord.** Dans mon arbre, le test qui compare les légendes à la fiche échoue, et l'outil refuse de composer les quatre captures. C'est attendu : la fiche de mon arbre a encore l'ancienne petite ligne. La fiche du dépôt principal a déjà « Tu donnes ton avis. » : l'échec disparaîtra à la fusion. Pour regarder les images, je les ai composées avec un script du scratchpad, qui appelle la même fonction sans le contrôle de la fiche. Ce script n'est pas dans le dépôt.

## Les constats de la revue

**1. La garde des textes.** Elle compare maintenant des chemins réels.
- Le chemin est résolu dossier par dossier, depuis la racine.
- La résolution s'arrête au dossier du lot : elle ne regarde jamais un nom qui se trouve dedans.
- Tout chemin réel qui contient un segment `jeu/textes` est refusé, dans n'importe quel arbre et quelle que soit la casse.
- Le fichier lu est le chemin vérifié, et pas un autre.
- L'en-tête le dit : un lien dur ne se voit pas dans le chemin, et la garde ne l'arrête pas.
- Le code est dans un petit module nouveau, `jeu/outils/captures-app-store-chemins.ts`.

**2. La capture 4.** Le répondeur sert le dimanche entier, tel que le serveur le sert à Lucie : les trois cartes du texte du samedi, le vote avec l'avis du cercle, les auteurs, le Sans-Faute de Camille, les trois titres, la surprise, la phrase et la fin. Cela fait douze points.
- L'outil avance avec « Suivant », comme un joueur, jusqu'au titre de Camille.
- Il vérifie qu'il y a douze points et que c'est le septième qui est allumé ; sinon, il s'arrête.
- L'image montre bien douze points, le septième allumé, sur « Le Devin : Camille ».

**3. La garde des options.** Elle est dans une fonction exportée, `verifierLeDossierDesOptions`, et elle est testée.
- Elle compare des chemins réels, dans les deux sens, avec `r === '..' || r.startsWith('..' + sep)`.
- Elle refuse aussi le dossier du dépôt, `docs/etape-6/sortie/captures/`, et tout ce qui est dedans ou autour.
- Les tests couvrent : un dossier voisin nommé `..options` (accepté), le même nom placé dedans (refusé), le même dossier, un dossier dedans, un dossier autour, un lien dans chaque sens, et le dossier du dépôt.

**4. Les textes inventés dans le dossier du dépôt.** Deux protections.
- **L'outil** refuse d'écrire des captures aux textes inventés dans le dossier du dépôt, même par un lien. Essayé : il s'arrête avant le premier écran.
- **Le test du dossier** échoue si l'origine dit « Inventés : oui » dans ce dossier. Essayé en y posant un instant la série inventée, dans mon arbre : le test échoue avec la bonne raison. Le dossier a ensuite été remis en état par git.
- Le fichier d'origine porte maintenant une ligne lisible par une machine : « Inventés : oui » ou « Inventés : non ».
- **Un choix à valider.** Le dossier du dépôt contient encore les captures du 22 décembre. Leurs écrans bruts sont à l'ancien format, et elles n'ont pas de fichier d'origine. Pour cette ancienne série seulement, les deux tests du dossier sont sautés. Le message dit pourquoi : « à refaire avec les vrais textes ». Ils échoueraient sinon dans tous les `npm test`. Toute autre absence de l'origine fait échouer le test. Si vous préférez un échec franc, il suffit de supprimer le saut.

**5. Une série interrompue.** Au départ, l'outil efface ce qu'il va refaire : les écrans bruts, les captures et, s'il y en a, les options. Il écrit ensuite l'origine, avant le premier écran. De plus, le compositeur refuse désormais un écran brut qui n'a pas la taille attendue.

**6. Un fichier en trop.** Le test exige les noms exacts.
- En haut du dossier : les quatre captures et le dossier `ecrans`.
- Dans `ecrans` : les quatre écrans bruts et l'origine.
- Essayé avec une variante copiée là : le test échoue. Sur le dossier des options, il échoue aussi.

**7. Les barres « Où chacun se place ».** Elles sont tirées des portraits, comme sur le serveur.
- Les six portraits sont faits de vrais curseurs du moteur (`curseurDepuis`).
- Les barres passent par `vueDuCercle`, puis `milliemes`.
- Recalculé à part : sur chacune des huit barres, les six membres sont présents, nets ou flous.
- Lucie est nette sur trois tensions, Camille et Hugo sur deux, Inès sur une. Paul et Sacha sont flous partout.
- Aucune des images ne montre l'écran des barres.

**8. Les trois incohérences du répondeur.**
- **La phrase de la semaine** vient de `phraseDimanche`, sur le portrait de Lucie. C'est la forme des tensions nettes, avec son curseur.
- **L'avis du cercle** vient de `avisDuCercle`, sur quatre réponses (les trois cartes et celle de Lucie). Il est servi dans la forme du serveur. Il apparaît sur l'écran du vote, qu'aucune image ne montre.
- **Les dates** sont décrites plus bas, avec l'ajout de Juridique.

**9. Une réponse qui n'est pas un objet.** La vérification la refuse avec une raison, sans planter. C'est testé avec `null`, un nombre, une chaîne et une liste, à chaque place où un objet est attendu.

**10. Les tests de la garde.** Ils couvrent maintenant :
- un faux lot dans un autre arbre ;
- la casse (`JEU/Textes`) ;
- un lien vers un fichier et un lien vers un dossier ;
- un lien vers le vrai lot, avec un nom qui n'y existe pas ;
- deux chemins qui passent par `..` ;
- un dossier voisin, `jeu/textes-anciens`, qui est accepté.

Les faux lots contiennent un fichier valide : s'il était lu, il serait accepté. Le refus prouve donc qu'il n'a pas été lu.

## Les valeurs de la Direction artistique

- **La capture 1** reste sur l'écran du texte. Il n'y a ni portrait ni Le Cercle parmi les quatre. L'option Le Cercle reste dans `--options`.
- **Les écrans bruts** sont pris en 414 × 736 points, en 3×, soit 1242 × 2208 pixels. Cela vaut pour les quatre captures et pour les options.
- **La planche** fait 1290 × 2796. La marge est de 72 px. L'écran fait 1146 × 2037 et commence à 687 px. Sa proportion vient de l'écran brut. Il y a 2,768 pixels de planche par point. La légende est à 160 px. Le rayon, le filet et les ombres restent en points.
- **Un seul format pour la série.** Le format est une seule constante, `FORMAT`. L'ancien format est gardé à côté, sous un autre nom. Revenir en arrière change donc toute la série d'un coup, jamais une seule image.
- **Les débordements.** Un écran qui déborde, de côté ou par le bas, arrête l'outil avec cette consigne. Aucun écran ne déborde en 414 × 736, ni avec les textes inventés, ni avec le fichier des vrais textes : aucun retour en arrière.
- **`LEGENDES`** n'a reçu que la nouvelle petite ligne de la capture 1.

**La part de vide vue sur les images.** Elle est mesurée sur les écrans bruts.
- Une rangée de pixels est vide si aucun texte, filet ni bord n'y fait de contraste.
- Le halo du soir, qui est un dégradé, compte comme vide.
- Seules comptent les bandes vides d'au moins 16 points.

| Capture | Avant : estimé par la DA | Avant : mesuré, avec la même méthode | En 414 × 736 : estimé par la DA | En 414 × 736 : vu, textes inventés | En 414 × 736 : vu, vrai texte |
|---|---|---|---|---|---|
| 1, le texte | 55 % | 57 % | 43 % | 45 % : 154 points au-dessus de la carte, 160 au-dessous | 35 % |
| 2, Deviner | 45 % | 47 % | 30 % | 33 % | 30 % |
| 3, la révélation | 66 % | 70 % | 57 % | 63 % | 63 % |
| 4, les titres du dimanche | 68 % | 79 % | 60 % | 74 % | 74 % |

- **L'hypothèse de la DA est confirmée.** Sur chacune des quatre images, le vide perd exactement 196 points. Le reste de la mise en page ne bouge pas.
- **Les écarts avec ses chiffres** viennent du point de départ, pas du changement. Ma mesure compte comme vide le halo du soir et les petites bandes. C'est surtout visible sur la capture 4.
- **Capture 1** : environ 155 points de chaque côté de la carte, comme la DA l'avait estimé. Avec le vrai texte, la carte est plus haute, et le vide tombe à 35 %.
- **Captures 3 et 4** : le vide reste au-dessus de la moitié. La DA l'avait annoncé et l'accepte.

## L'ajout de Juridique : un seul texte, les jours

- **Le jour de chaque scène dépend du nombre de textes.** Si le texte du jour et celui d'hier sont le même, c'est le cas des vraies captures. On y répond le jeudi 24 décembre (capture 1). On le devine le vendredi 25 (capture 2). Il est révélé le vendredi à 18h (capture 3). La date interne de la révélation est donc le 25 décembre.
- **Avec deux textes différents** (les textes inventés), tout reste le jeudi, comme avant. Ce serait sinon l'image 2 qui contredirait l'image 1.
- **La capture 4** est le dimanche 27.
- **La date de la révélation** ne s'affiche nulle part. L'application la renvoie seulement au serveur.
- **La vérification** refuse un fichier dont le texte du jour et celui d'hier ont le même titre sans être identiques.
- **Le cas d'un seul texte.** La réponse de Lucie au texte révélé est celle qu'elle a donnée le jeudi. Elle compte dans l'avis du cercle, et l'écran des auteurs porte sa raison.

**Ce que montrent les images faites avec le fichier des vrais textes.** Le fichier a été passé par son chemin, sans être copié. Ces images restent dans le scratchpad et ne partent nulle part. Son origine dit encore « EN ATTENTE ».
- **Jeudi, capture 1** : « Aujourd'hui · jeudi ». Dans la frise, Deviner est fait et Répondre est en cours. La carte montre le vrai texte : son titre sur deux lignes, ses trois lignes, la mention de l'IA. Rien ne déborde.
- **Vendredi, capture 2** : « Aujourd'hui · vendredi ». Le bandeau dit « Famille · Hier : » puis le titre du même texte. Deviner est en cours, Répondre est à venir. La première carte porte une vraie raison du texte, avec le visage d'Inès posé. Ensuite viennent Paul, puis la carte à raison cachée.
- **Vendredi à 18h, capture 3** : aucun jour n'est écrit. On voit « Famille · » suivi du titre, la première carte retournée (Inès, « Tu connais ton monde. ») et six points.
- **Dimanche, capture 4** : aucun jour n'est écrit. On voit douze points, le septième allumé, sur « Le Devin : Camille ».
- **Aucun jour visible ne contredit la suite** jeudi, vendredi, vendredi 18h, dimanche.
- **Un point à surveiller**, déjà vu par Juridique. Avec ce fichier, Lucie donne la même réponse que la première carte. Les deux variantes de Répondre en option, sur l'avis et la raison, laisseraient donc croire qu'elle devine sa propre réponse. L'outil l'affiche en avertissement. Les quatre captures ne sont pas touchées : la capture 1 reste sur le texte.

## Les vérifications

- **L'essai à blanc** est dans `(scratchpad de la session)/frontend-captures-essai-2/`.
  - Avec les textes inventés : `captures/` et `options/`.
  - Avec le fichier des vrais textes : `vrai-texte/` et `vrai-texte-options/`.
  - Chaque série prend environ 14 secondes. L'outil s'arrête au contrôle de la fiche (voir plus haut). Les images ont ensuite été composées par le script du scratchpad.
  - Tous les écrans bruts font 1242 × 2208, et toutes les captures 1290 × 2796. Toutes sont en RVB 8 bits, de type 2, sans bloc de transparence.
  - J'ai regardé chaque image : les quatre captures et les options de la série inventée, les quatre captures du vrai texte. Je n'ai pas regardé la variante « texte » en option, faite de la même scène que la capture 1. Je n'ai pas regardé non plus les options du vrai texte.
- **Les tests de l'outil**, sur le dossier du dépôt : 10 réussis, 1 échec (la fiche, attendu), 2 sautés (l'ancienne série). Sur chaque dossier de l'essai, avec `ELENCHOS_CAPTURES` : les tests du dossier passent, et seul celui de la fiche échoue.
- **`npx tsc -p tsconfig.json`** et **`npx tsc -p tsconfig.interface.json`** : sans erreur.
- **`npm run -s controle`**, lancé en entier sans `tail`, avant et après le commit : « Contrôle : OK ».

## Limites

- **Le lien dur** n'est pas arrêté par la garde. L'en-tête le dit.
- **Un fichier dont l'origine dit encore « EN ATTENTE »** passe la vérification. Le fichier d'origine écrit alors « Inventés : non ». Pour l'outil, seul compte le fait que les textes viennent d'un fichier donné. Je n'ai rien ajouté contre ce cas : la consigne était d'essayer ce fichier tel quel.
- **Les écrans de la révélation que l'outil traverse sans les prendre** ne passent pas par le contrôle de l'écran : le vote, les auteurs et le badge du dimanche.
