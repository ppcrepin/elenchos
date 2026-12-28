<!-- La cause et la correction, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le test du clavier dans Chrome : la cause et la correction

## En bref
Le défaut venait du test, pas du jeu. Le test agissait dans un délai d'environ 10 ms qu'aucun joueur ne peut atteindre. J'ai corrigé le test seulement : `public/` est inchangé, aucun mot à l'écran ne bouge, et rien n'attend la relecture d'Apple. Le fichier entier passe maintenant 12 fois sur 12. Avant, 8 passes sur 10 avaient un échec.

## La cause racine
- Quand on passe de l'écran du texte à « Ton avis ? », puis de « Ton avis ? » à la raison, l'écran est dessiné tout de suite. Son titre ne prend la main qu'à l'image suivante (`requestAnimationFrame` dans `focaliserTitre`, `public/ecrans/repondre.js`, ligne 129).
- Mesuré dans la page, ce titre prend la main 9 à 14 ms après le dessin.
- Le test n'attendait que le dessin (`attendreEcran`). Il posait alors la main sur un choix et pressait Espace 10 à 22 ms après, selon la charge de la machine. Quand il passait avant l'image, le titre lui reprenait la main ensuite.
- Exemple relevé dans Chrome :
  - l'image est demandée à 561,7 ms ;
  - le test pose la main sur la raison à 570,3 ms et presse Espace à 571,1 ms ;
  - le jeu rend bien la main au choix à 571,9 ms ;
  - l'image arrive à 574,8 ms et donne la main au titre (« Qu'est-ce qui a le plus pesé ? »).
- L'échec frappe aussi la variante « l'application », pas seulement Chrome, et sur les deux écrans (« Favorable » comme la raison).
- Pourquoi il passait souvent lancé seul : le navigateur, tout juste démarré, est plus lent à exécuter les ordres du test, qui agit alors après l'image. Ce n'est pas garanti : lancé seul, le test d'origine a échoué une fois sur 10 essais d'une variante.
- Ce qu'un joueur voyait : rien. Il faudrait presser une touche dans la même image que le changement d'écran, en moins de 16 ms. Le jeu applique sa règle (« un écran qui change donne la main à son titre ») à tout rythme humain.

## La correction (test seulement)
- Fichier : `.claude/worktrees/agent-a5355deac760a30f3/jeu/tests/navigateur/repondre.test.ts`.
- Un petit outil, `arriverSur(page, nom)`, attend que l'écran soit dessiné, puis que son titre ait la main. C'est une condition relue par le petit outil `attendre` du fichier, avec un délai maximal de 5 s. Après « Donner mon avis » et après « Suivant », il remplace la simple attente du dessin.
- Le test n'est pas affaibli, il vérifie même plus : la règle du titre est maintenant contrôlée à l'arrivée sur les deux écrans, et pas seulement après « Changer ». Rien n'est sauté, et aucune attente fixe n'est ajoutée.
- Un piège évité : `page.waitForFunction` échoue sur cette page, car sa politique de sécurité (`script-src 'self'`) interdit d'évaluer du code dans la page. Un commentaire le dit. Mon premier essai l'utilisait et tombait à tort.
- Deux contrôles par mutation, défaits aussitôt (`git checkout`) :
  - le jeu ne rend plus la main au choix (`app.js`) : le test tombe sur « Favorable », 2 sur 2 ;
  - le titre ne prend plus la main (`repondre.js`) : le test tombe avec « le titre de « avis » n'a pas pris la main », 2 sur 2.

## La preuve
- **Avant** (code de `main`, `68d25a86`), 10 passes du fichier entier :
  - 8 passes sur 10 ont au moins un échec ;
  - la variante Chrome échoue 7 fois sur 10, la variante « l'application » 6 fois sur 10 ;
  - une passe faite avant ces dix a eu aussi les 2 échecs ;
  - lancé seul, 5 fois : 1 échec sur 10 essais d'une variante.
- **Après**, 12 passes du fichier entier : 36 sur 36 à chaque fois, 0 échec.

## Le commit
`cf2985bb` sur la branche `worktree-agent-a5355deac760a30f3` : « Test du clavier de Répondre : attendre que le titre de l'écran ait la main avant le geste suivant ». Il ne touche qu'un fichier, le test. Rien n'est poussé ni fusionné.

## Les contrôles (sur le code commité)
| Contrôle | Résultat |
|---|---|
| Les deux contrôles de types | code 0, 0 ligne de sortie |
| `npm run -s controle` | code 0, « Contrôle : OK », relancé après le commit |
| Tests sans base, règles et interface | 501 sur 501, 0 échec, 0 sauté |
| `repondre.test.ts` dans le navigateur | 12 passes de 36 sur 36 |

Les autres fichiers du navigateur n'ont pas été relancés : la correction ne les touche pas. La base PostgreSQL n'a pas été touchée.

## Décisions antérieures touchées
Aucune.

## Limites
- **D'autres écrans donnent la main à leur titre à l'image suivante** : Deviner, Cercles, Compte, Entrée, Réglages, le défi arrêté, les pages des droits. Un test qui changerait d'écran puis agirait au clavier aussitôt aurait la même course.
  - J'ai regardé les tests au clavier de `deviner.test.ts` : ils agissent sur le premier écran chargé, où la main va au titre sans attendre d'image. Ils ne sont donc pas concernés.
  - Je n'ai pas passé en revue tous les autres fichiers.
- **Les attentes fixes de 150 ms déjà dans ce test restent.** Elles servent à observer que la main ne bouge pas après Espace, et ne sont pas la cause. Je n'y ai pas touché.
- **Une option de solidité côté jeu, non faite** : que `focaliserTitre` renonce si le joueur a agi depuis le dessin, comme le fait déjà `titreTenu` dans `app.js`. Elle ne servirait qu'à un geste plus rapide qu'une image, et elle touche la lecture par VoiceOver sur iPhone, que je ne peux pas vérifier ici. À considérer après Apple, si l'on veut.
- **Chromium seulement.** WebKit n'est pas installé ; l'écart mesuré dans WebKit est inconnu.
- **Pour faire tourner les tests**, j'avais lié par un lien symbolique le `node_modules` du dépôt principal dans `jeu/`. Je l'ai retiré : la copie est propre, à part le commit.

Les sorties sont dans `(scratchpad) ` :
- avant : `frontend-clavier-avant-passe-1.txt` à `-10.txt`, `frontend-clavier-avant-seul-1.txt` à `-5.txt` ;
- après : `frontend-clavier-apres-passe-1.txt` à `-12.txt` ;
- mutations : `frontend-clavier-mutation-1.txt`, `frontend-clavier-mutation-2.txt` ;
- contrôles : `frontend-clavier-types.txt`, `frontend-clavier-controle.txt`, `frontend-clavier-controle-apres-commit.txt`, `frontend-clavier-sans-base.txt` ;
- relevés d'horloge dans la page : `frontend-clavier-diag-seul-1.txt` à `-3.txt`, `frontend-clavier-diag-entier-1.txt`.
