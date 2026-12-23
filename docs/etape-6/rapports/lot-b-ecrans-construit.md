# Lot B : les écrans qui défilaient sans personne

*Recopié par l'orchestrateur, à la main (le script de recopie a échoué), d'après le rapport du constructeur. Les chemins de la machine sont retirés.*

Branche `lot-b-ecrans`, base `593e3cf`, garde-fou `244336d` fusionné sans conflit (`ebac80c`). Rien n'est poussé. **Migration : non.**

Quatre écrans sur cinq tiennent maintenant sur l'iPhone SE, avec la marge de 24 px. Le Compte avec la voie e-mail allumée (12b) dépasse encore : il faut un choix d'UX, voir le point 2.

Lecture des chiffres : c'est le « dépassement » du garde-fou, soit (contenu − hauteur visible) + 24. Une valeur positive veut dire que l'écran dépasse son budget. Une valeur négative est la place qui reste en plus des 24 px. Ordre des tailles : iPhone SE / Chrome 375 / iPhone 15 / Android 360.

## Écran par écran

| Écran | Avant | Après | Commit |
|---|---|---|---|
| 12 Compte invité | 31 / −41 / −138 / −154 | −9 / −79 / −148 / −164 | `8a48e68` |
| 13 Compte créateur | 31 / – / −138 / – | −9 / – / −148 / – | `8a48e68` |
| 12b Compte, voie e-mail | 83 / 11 / −86 / −102 | **41** / −29 / −96 / −112 | `8a48e68`, `1b7ae5d` |
| 65 Thomas devine Marie | 62 / 42 / −58 / −71 | −30 / −50 / −58 / −71 | `96f6e4a` |
| 71 Moi, sept curseurs | 22 / 2 / −54 / −67 | −30 / −50 / −54 / −67 | `f7b66cf` |
| 71b Moi, huit curseurs | −12 / 20 / 16 / 3 | −12 / −32 / −28 / −41 | `f7b66cf` |
| Fiche 5.4, après la révélation | 366 / 346 / 226 / 254 | page 1 : −66 / −86 / −206 / −199 ; avec un erratum : −10 / −30 / −150 / −143 ; page 2 : −65 / −85 / −185 / −177 | `a0e5db9` |

Avant la révélation, la fiche tenait déjà (−189 au pire) ; elle ne change pas.

**Point 1, Compte (12 et 13).** Aucun mot ne change, tout est en CSS limité à `[data-ecran="compte"]`. Sous 700 px de haut, l'écart entre les blocs passe à 6 px, celui entre les boutons des voies aussi. « Effacer mes réponses » garde sa zone de 44 px, qui déborde de 10 px sur la marge vide du bas. Les deux lignes d'avis du corps gardent leur place : une erreur sur deux ou trois lignes ne fait pas bouger l'écran.

**Point 2, Compte avec la voie e-mail (12b) : il dépasse encore.** Resserré au maximum, il reste 41 px de trop, dont 17 px cachés sous le pli. Avec le padding de `.corps` du lot A (de 12 à 8 px), j'estime 35 px. Je n'ai changé aucun mot. Deux options pour l'UX :
- **A, la forme, sans mot nouveau (recommandée)** : le bloc « Pourquoi Elenchos ? » se replie en une ligne « Pourquoi Elenchos ? › », qui ouvre une feuille avec le texte. Il resterait environ 97 px. Cela touche la place du texte fixée par D-049 (« à confirmer à l'étape 6 »). Sous-choix : toujours, ou seulement quand la voie e-mail est allumée.
- **B, des mots (UX, peut-être Juridique)** : gagner deux lignes, par exemple « Connecte-toi avec ton compte personnel, pas celui du travail ou de l'école. » sur une ligne et la phrase d'ouverture sur une ligne, ou l'aide du pseudo retirée. Il ne resterait que 5 à 6 px : c'est fragile, un long pseudo remet la phrase d'ouverture sur deux lignes.
- Ce n'est pas urgent : la voie e-mail reste éteinte (D-110).

**Point 3, Thomas devine Marie (65).** C'est la proposition 3.1 de l'audit, sous 700 px de haut. L'annonce devient la légende de l'écran, en petit et sans carte, comme en 1.12. Le visage passe à 56 px et la question de 1,8 à 1,5 rem. Ces trois remèdes seuls laissaient 6 px ; l'écart de 6 px entre les blocs en apporte 24 de plus. Les écrans 65b et 65c ne changent pas.

**Point 4, les pages gardent 24 px.** Le commit isolé (`f7b66cf`) répond aussi au constat 1 de la revue de l'intégration 2, détaillé plus bas. Il fait passer les 7 écarts de 71 et 71b, sur lesquels le garde-fou fusionné échouait (236 sur 243).

**Point 5, la fiche.** Elle se mesure après son dessin. Si elle ne tient pas, elle se montre en deux pages, avec les gestes de `COMMUN.pages` et aucun mot nouveau :
- page 1 : le texte, ta réponse, le vote et l'erratum ; « Suivant › » seul ;
- page 2 : l'auteur du texte, les quatre raisons avec leurs députés, et le lien vers le scrutin ; « ← Retour » seul, en bas.

Trois choix faits par le constructeur, à faire relire par l'UX :
- **L'auteur passe en page 2, après l'erratum.** Avec l'auteur, la page 1 ne tiendrait pas sur l'iPhone SE quand il y a un erratum. Il rejoint ainsi les autres auteurs, comme à l'étape « auteurs » de la révélation.
- **La page 2 n'a pas le « ← Retour » du haut.** Sinon l'écran porterait deux « ← Retour » identiques pour deux actions différentes (D-115 point 6). On quitte donc la fiche par la page 1.
- **Écart avec le fichier des mots.** `mots-jeu-entier.md` (partie 0) prévoit plutôt un second écran ouvert par la ligne « Les quatre raisons › ». Cette ligne n'existe pas dans les fichiers de textes, donc elle n'est pas construite. D-115 range « la fiche 5.4 sur deux écrans » parmi ce qu'il ne décide pas : il faudra une entrée au journal.

## Le constat 1 de la revue de l'intégration 2

- **L'aide commune** : `manqueDuCorps(corps)` dans `jeu/public/composants.js`, ajoutée juste après `ecran()`, sans rien déplacer. La marge vient de la constante `MARGE_DES_PAGES = 24`. La fonction mesure comme le garde-fou et rend ce qui manque, en px. « Ça tient » s'écrit `manqueDuCorps(corps) <= 1`. Elle rend un nombre et pas un oui/non, parce que `lignesQuiTiennent` a besoin de ce nombre.
- **Qui l'appelle** : `moi.js` (`apresLeDessin`, qui transmet le chiffre à `lignesQuiTiennent`), `cercles.js` (`tenirDansLEcran`) et la fiche (`revelation.js`).
- **Commit à part** : `f7b66cf`. Il ne touche aucune scène du garde-fou, seulement `ECARTS_CONNUS` et `PLAFONDS`.
- **Mesures avec `mesurer-defilement.js`**, avant (à `96f6e4a`) et après, dans les tests existants. Après, aucune des 211 pages mesurées n'a moins de 24 px.

| Écran (taille) | Place libre avant | Place libre après |
|---|---|---|
| Titres passés, pages 2 et 3 (375 × 667) | 0 et 0 | 87 et 87 |
| Titres passés (393 × 852) | 8 et 13 | 94 et 99 |
| Titres passés (393 × 759) | 1 et 6 | 88 et 92 |
| Titres passés (360 × 640) | 14 | 100 |
| Titres passés, fenêtre à 393 × 600 | 15 | 101 |
| Surprises d'un proche (360 × 780) | 2 | 88 |
| Surprises d'un proche (393 × 659) | 13 | 99 |
| Écran d'un proche (375 × 647) | 21, une page | 65, deux pages |
| Écran d'un proche (360 × 640) | 14, une page | 58, deux pages |
| Barres du Cercle (360 × 640) | 23 | 105, trois pages |
| Moi, portrait (393 × 852) | 0, une page | 44, deux pages |
| Moi, portrait (360 × 780) | 17 | 69 |
| Moi, portrait (320 × 568) | 9 | 61 |
| Moi, historique (393 × 852) | 0 | 56 |
| Moi, historique (375 × 667) | 16 | 72 |
| Mes titres (375 × 667) | 1 | 37 |
| Mes titres (360 × 780) | 15 | 71 |
| Mes titres, quatre tempéraments (393 × 852) | 19, une page | 30, deux pages |

Effet de la règle, à dire à l'UX : quelques écrans passent sur une page de plus. Les huit paires de Hugo prennent deux pages à 375 × 647 et 360 × 640. Le portrait de Marie et Mes titres à quatre tempéraments prennent deux pages sur l'iPhone 15. Trois tests qui supposaient des pages remplies au pixel près ont été ajustés (cercle-vu, moi, moi-entier).

**Garde-fou.** Aucune scène ajoutée, comme demandé. `ECARTS_CONNUS` ne fait que baisser : 7 lignes retirées (12, 12b sur Chrome, 13, 65 aux deux tailles, 71b aux deux tailles), et 12b sur l'iPhone SE passe de 83 à 41. `PLAFONDS` passe de 71 lignes et 10 465 px à 64 lignes et 10 116 px.

**Scènes à ajouter à l'intégration**, toutes mesurées tenues aux quatre tailles, sans ligne d'écart :
- les barres : l'écran du Cercle avec ses barres, puis « Où chacun se place », première et dernière page ;
- l'écran d'un proche, première et dernière page ;
- ses surprises, première et dernière page ;
- les titres passés, première et dernière page ;
- Mes titres et l'historique, première et dernière page ;
- les dernières pages du portrait, à sept et à huit curseurs ;
- la fiche : page 1, page 2, page 1 avec un erratum, et la fiche avant la révélation.

Ces 19 scènes sont déjà écrites, avec leurs routes et leurs données, dans une copie du garde-fou rangée dans le scratchpad de la session (`lotB/garde-scenes.ts`). Lancée comme copie, elle passe 319 tests sur 319. La plus juste est la première page des surprises sur l'iPhone SE : 26 px de libre. La ligne d'avis du bas (`.bas .avis-ligne`) garde sa place : le garde-fou le vérifie toujours.

## Vérifications

- `tsc` sur les deux configurations : OK.
- `npm run -s controle` : code de sortie 0.
- `npm run -s build` : code de sortie 0, 179 tests sur 179.
- Garde-fou entier, deux fois : 243 sur 243 chaque fois.
- Suites du navigateur, toutes vertes : compte 16, cercles 15, cercle-vu 19, moi 28, moi-entier 18, curseurs 20, revelation 17 (dont 6 tests neufs sur la fiche, de 360 × 640 à 393 × 852), reglages 20, barre-onglets 2, session-suivante 14.
- Non lancés : `npm test` en entier, les tests avec serveur, le passage WebKit. Aucune base n'a été démarrée.

## Fichiers

- Code : `jeu/public/composants.js`, `jeu/public/ecrans/moi.js`, `jeu/public/ecrans/cercles.js`, `jeu/public/ecrans/revelation.js`, `jeu/public/style.css`.
- Tests : `jeu/tests/navigateur/sans-defilement.test.ts`, `revelation.test.ts`, `moi.test.ts`, `moi-entier.test.ts`, `cercle-vu.test.ts`.
- Captures avant et après, aux quatre tailles, et relevés du constat 1 : dans le scratchpad de la session (`lotB-captures/`, `lotB/constat1/`).
