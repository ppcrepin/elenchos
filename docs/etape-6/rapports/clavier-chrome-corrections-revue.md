<!-- Les corrections de la revue, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le test du clavier dans Chrome : les corrections de la revue

## En bref
- Les deux corrections de la revue sont faites : A (la fin du test) et B (le message d'échec).
- La revue des autres fichiers a trouvé deux autres tests avec la même course, l'un dans Deviner, l'autre dans Entrée. Ils sont corrigés avec le même outil, qui passe pour cela dans le harnais commun des tests.
- `public/` est inchangé : rien n'attend la relecture d'Apple.
- Toutes les passes sont vertes.

## Le commit
`01cb459f`, au-dessus de `cf2985bb`, sur la branche `worktree-agent-a5355deac760a30f3`. Rien n'est poussé ni fusionné. Il touche quatre fichiers de `jeu/tests/navigateur/` :
- **`harnais.ts`** : `arriverSur(page, nom)` y est maintenant, exporté. Il attend que l'écran soit dessiné, puis que son titre (h1 ou h2) ait la main, avec un délai maximal de 5 s. C'est un ajout : aucune fonction existante ne change.
- **`repondre.test.ts`** : l'outil local part, celui du harnais le remplace.
  - **A** : après « Changer », `attendreEcran`, les 150 ms fixes et l'exigence d'un titre sont remplacés par `await arriverSur(o.page, 'avis')`. C'est plus strict qu'avant : il faut le titre de cet écran-là, pas n'importe quel titre.
  - **B** : seul le délai dépassé produit « le titre de « avis » n'a pas pris la main ; elle est sur BODY « … » ». Plus aucun `.catch` : toute autre erreur, une page fermée par exemple, sort telle quelle.
- **`deviner.test.ts`** : un `arriverSur(o.page, 'deviner')` après `allerA(o.page, 3)`, dans « la garde se lève sans redessin : la main reste sur « Valider » ».
- **`entree.test.ts`** : un `arriverSur(o.page, 'entree_avis')` après `versLAvis`, dans « ouverte depuis l'avis, la carte prend la main à son titre une fois chargée, même lente ».

## La revue des autres fichiers : la méthode, et ce que j'ai regardé
**Ce qui crée la course.** Six modules donnent la main à un titre une image après le dessin : `repondre.js`, `deviner.js` (titre, question, « Passée »), `entree.js`, `compte.js`, `reglages.js`, `defi-arrete.js`. Deux autres la donnent tout de suite après le geste, sans attendre d'image : `cercles.js` et `droits-pages.js`. Pour eux, le clic ne rend la main au test qu'une fois la main posée : pas de course.

**Pourquoi seul le clavier est exposé.** Un `click()` de Playwright attend que l'élément tienne la même place pendant deux images avant de toucher. La main donnée « à l'image suivante » est donc déjà posée. `focus()`, `keyboard.press` et `keyboard.type` n'attendent rien.

**La mutation.** Pour élargir la fenêtre, toute main donnée « à l'image suivante » arrivait 80 ms plus tard. Cette modification temporaire d'`app.js` a été défaite, jamais commitée. J'ai fait tourner sous elle les huit fichiers qui agissent au clavier :

| Fichier | Sous la fenêtre élargie | Verdict |
|---|---|---|
| `repondre` | 36 sur 36 | La correction tient même à 80 ms |
| `deviner` | 62 sur 65 | 1 vraie course corrigée (« la garde se lève… »). Les 2 autres tests (« deux touchers rapides… ») font ensuite un `click()`, qui attend deux images : ils ne tombent qu'à 80 ms, pas dans la vraie fenêtre d'une image. Non touchés |
| `entree` | 109 sur 110 | « sonde J » : même cas, un `click()` sur le champ. Non touché. Corrigé par lecture : le test à la ligne 2983, qui enchaîne `focus()` et Espace aussitôt l'avis atteint, sans attente ; sous 80 ms, la main arrive après Espace, où elle ne change rien au résultat |
| `aujourdhui-attente` | 81 sur 81 | Gestes sur le premier écran chargé, où la main va au titre sans attendre d'image |
| `cercles` | 20 sur 20 | Mains données tout de suite après le geste ; le champ est touché après au moins 400 ms |
| `reglages` | 59 sur 59 | Feuilles : main posée sans attendre d'image ; la main donnée une image plus tard ne sert qu'après « Tout effacer », que ces gestes ne suivent pas |
| `droits-pages` | 30 sur 30 | Main posée sans attendre d'image |
| `droits-sans-cercle` | 24 sur 24 | Champ d'un écran chargé, sans main en attente |

Les autres fichiers n'ont aucun geste au clavier ni de `.focus()`.

**Un autre test de `entree.test.ts`** (ligne 2790) attend déjà 200 ms fixes avant son geste au clavier : pas de course, non touché.

## La preuve
- **`repondre.test.ts`, 10 passes complètes** : 36 sur 36 à chaque fois.
- **`deviner.test.ts`, une passe** : 65 sur 65.
- **`entree.test.ts`, une passe** : 110 sur 110.
- **La fin de la course, mesurée** : sous la fenêtre élargie à 80 ms, `repondre.test.ts` passe 36 sur 36.
- **Le message de délai dépassé (B)** : avec une mutation où le titre ne prend jamais la main (défaite aussitôt), les 2 variantes tombent avec « le titre de « avis » n'a pas pris la main ; elle est sur BODY ».

## Les contrôles (sur le code commité)
| Contrôle | Résultat |
|---|---|
| Les deux contrôles de types | code 0, 0 ligne de sortie |
| `npm run -s controle` | code 0, « Contrôle : OK », avant et après le commit |
| Tests sans base, règles et interface | 501 sur 501 |

La base de test n'a pas été touchée.

## Limites
- **La course de `entree.test.ts` (ligne 2983) est établie par lecture, pas reproduite.** La fenêtre qui reste est étroite : entre `focus()` et Espace, juste après une vérification de l'écran qui prend souvent plus d'une image. Je l'ai corrigée parce qu'elle a la même suite de gestes que `repondre`, où cette même fenêtre étroite a fait tomber « Favorable ».
- **`harnais.ts` sert à tous les fichiers du navigateur, mais je n'ai relancé que les trois touchés.** Le contrôle de types couvre tous les fichiers qui l'utilisent, et le changement n'est qu'un ajout.
- **La fenêtre élargie ne voit que les mains données « à l'image suivante ».** Une course d'une autre nature (un redessin venu du réseau, par exemple) ne serait pas trouvée par cette méthode.
- **Chromium seulement.** WebKit n'est pas installé : la passe WebKit n'a pas tourné.
- **La dette notée par la revue reste.** La même fonction qui donne la main au titre est copiée dans plusieurs modules, sans vérifier ni l'écran ni un geste fait entre-temps. Je n'y ai pas touché ; c'est pour après Apple.
- **Le lien symbolique vers `node_modules`** a servi aux passes ; je l'ai retiré : la copie est propre.

Les sorties sont dans `(scratchpad) ` :
- les 10 passes : `frontend-clavier-revue-passe-1.txt` à `-10.txt` ;
- les deux autres fichiers : `frontend-clavier-revue-deviner.txt`, `frontend-clavier-revue-entree.txt` ;
- la fenêtre élargie : `frontend-clavier-fenetre-*.txt` ;
- la mutation du message : `frontend-clavier-mutation-3.txt` ;
- les contrôles : `frontend-clavier-types-2.txt`, `frontend-clavier-controle-2.txt`, `frontend-clavier-controle-2-apres-commit.txt`, `frontend-clavier-sans-base-2.txt`.
