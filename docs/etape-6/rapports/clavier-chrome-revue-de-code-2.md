<!-- Seconde revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le test du clavier dans Chrome : la seconde revue de code

**Verdict : OK, sans correction obligatoire.** A et B sont fermés, `arriverSur` est sûr pour les quatre écrans où il est appelé, les deux nouveaux appels n'affaiblissent rien ; il reste trois remarques mineures, toutes facultatives.

Revue en lecture seule : rien n'a été lancé, les passes du rapport sont prises telles quelles.

## 1. A est fermé

`repondre.test.ts`, ligne 285 du commit : après « Changer », il n'y a plus que `await arriverSur(o.page, 'avis')`.

- Les 150 ms fixes ont disparu. L'attente est bornée à 5 s et relue toutes les 50 ms.
- Le contrôle est plus strict : il faut un titre de l'écran « avis », plus n'importe quel `H1` ou `H2`.
- Aucun faux succès possible à cet endroit. Avant « Changer », la main est sur un bouton de raison. Le clic remet `titreTenu` à faux (`app.js`, ligne 106), donc le redessin ne peut pas rendre la main à un ancien titre.
- `assert.deepEqual(o.erreurs, [])` est toujours là.

## 2. B est fermé

`harnais.ts`, lignes 335 à 347 : plus aucun `.catch`.

- Seul le délai dépassé produit « le titre de « … » n'a pas pris la main ».
- Une page fermée, une erreur de `page.evaluate` ou le délai d'`attendreEcran` sortent tels quels.
- Le message dit où est la main (balise et nom, 80 caractères au plus).

## 3. `arriverSur` dans le harnais : sûr pour ses quatre usages, pas pour tout écran

Il est appelé sur quatre écrans seulement : « avis », « raison », « deviner », « entree_avis ». Chacun a un titre qui reçoit la main.

- **« deviner »** : `h1.hd-titre` et `h2.q` portent tous deux `tabindex: -1` (`deviner.js`, lignes 353 et 707). `focaliserQuestion` vise `h2.q`, que le sélecteur accepte.
- **« entree_avis »** : `aller()` appelle `focaliserTitre` (`entree.js`, ligne 272). Les 110 sur 110 du rapport vont dans ce sens.
- **Aucun autre fichier ne l'appelle** (recherche dans `jeu/tests/` du commit). L'ajout ne peut donc casser aucun test existant.

**Constat E (mineur, documentation) : la condition d'emploi n'est pas écrite.**
`arriverSur` ne vaut que pour une arrivée où le jeu donne la main au titre. Sur un écran sans titre, ou une arrivée où la main va ailleurs (les feuilles, `cercles.js`, `droits-pages.js`), il attendrait 5 s puis tomberait avec un message trompeur. Une phrase dans son commentaire suffit : « seulement pour une arrivée qui donne la main au titre ».

**Constat F (mineur, pas de cas réel aujourd'hui) : le sélecteur accepte n'importe quel `h1` ou `h2` de l'écran.**
Sur « deviner », il accepterait `h1` là où le jeu vise la question `h2.q`. J'ai cherché le faux succès : le titre garde-t-il la main depuis le premier dessin, pour que `arriverSur` rende la main trop tôt ? Non. `allerA` fait un clic, qui remet `titreTenu` à faux ; le redessin remplace l'écran, la main tombe sur la page, puis la question la prend. Le raisonnement tient aussi sous WebKit sur macOS, où un clic ne donne pas la main au bouton. Si un jour un appel suit un geste sans clic ni touche, un troisième argument (le sélecteur exact) fermerait la porte.

## 4. Les deux nouveaux appels n'affaiblissent aucun test

**`deviner.test.ts`, ligne 1664.** Les assertions sont intactes et dans le même ordre. « Valider grisé » est toujours vérifié juste avant de poser la main, donc la main est bien posée pendant la garde. Le test gagne un contrôle : la question prend la main après la page tournée.

**`entree.test.ts`, ligne 2985.** L'objet du test (le titre de la carte prend la main, même lente, et la garde une seconde plus tard) est inchangé. Il gagne un contrôle : le titre de l'avis prend la main à l'arrivée.

**Constat G (mineur, à surveiller) : dans Deviner, l'appel consomme un peu de la garde de 0,6 s.**
`GARDE_CARTE_MS` vaut 600 ms à partir de la page tournée. `arriverSur` ajoute au moins trois allers-retours avec le navigateur, plus 50 ms par relecture manquée, avant « Valider grisé ». En pratique : 10 à 60 ms sur 600. Sur une machine très chargée, « Valider grisé » pourrait tomber à tort ; ce risque existait déjà avant le commit, il grandit peu. Je déconseille de déplacer l'assertion avant `arriverSur` : on perdrait la preuve que la main est posée pendant la garde. Si ce test tombe un jour sur « Valider grisé », la cause sera là.

## 5. Défaut nouveau : aucun trouvé

- La boucle sort toujours : succès, délai dépassé, ou erreur de la page.
- Le sélecteur est borné à l'écran nommé, comme dans la première version.
- `public/` n'est pas touché par le diff.
- Le diff correspond au code du commit, relu dans la copie de travail.

## Constats classés

| Rang | Constat | Gravité | Action |
|---|---|---|---|
| A | Les 150 ms fixes après « Changer » | Fermé | Aucune |
| B | Le `.catch` qui requalifiait toute erreur | Fermé | Aucune |
| E | La condition d'emploi d'`arriverSur` n'est pas écrite | Mineur | Une phrase de commentaire, facultatif |
| F | Le sélecteur accepte tout `h1` ou `h2` de l'écran | Mineur | Aucune aujourd'hui ; sélecteur exact en option si un cas se présente |
| G | Dans Deviner, l'appel entame la garde de 0,6 s | Mineur | Aucune ; à connaître si « Valider grisé » tombe |
| D (première revue) | `focaliserTitre` copiée dans plusieurs modules, sans garde | Dette | Inchangé, après Apple |

Aucun constat bloquant.

## Décisions antérieures touchées

Aucune.

## Limites

- **Rien n'a été lancé.** Les passes (10 fois 36 sur 36, 65 sur 65, 110 sur 110, la fenêtre élargie à 80 ms, les contrôles de types) sont celles du rapport, non revérifiées.
- **La course d'`entree.test.ts` n'a jamais été reproduite**, l'auteur le dit. La correction est sans risque, mais rien ne prouve qu'elle était nécessaire.
- **WebKit n'a pas tourné.** Mon raisonnement du constat F sous WebKit vient de la lecture d'`app.js`, pas d'un essai. La passe WebKit sur macOS reste à voir verte avec ce commit.
- **Je n'ai pas vérifié les tests que l'auteur a laissés tels quels** (« deux touchers rapides », « sonde J », la ligne 2790 d'`entree.test.ts`). Son argument (un `click()` attend deux images) est juste en général ; je ne l'ai pas contrôlé test par test.
- **Je n'ai pas vérifié si `attendre` sert encore dans `repondre.test.ts`** après le retrait de l'outil local. Le contrôle de types du rapport sort à 0 ; je m'y fie.
- **Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md`**, vu le périmètre (une revue de code de huit minutes, sans proposition de produit). « Aucune décision touchée » vaut pour ce que le code et les rapports montrent.
- **VoiceOver sur un iPhone réel** n'est vérifié par personne ici ; ce commit ne change rien au jeu, donc rien à ce sujet.

Fichiers lus :
- `(scratchpad) orch-clavier-diff-2.patch`
- `docs/etape-6/rapports/clavier-chrome-revue-de-code.md`
- `docs/etape-6/rapports/clavier-chrome-corrections-revue.md`
- `.claude/worktrees/agent-a5355deac760a30f3/jeu/tests/navigateur/harnais.ts` (lignes 296 à 365)
- `.claude/worktrees/agent-a5355deac760a30f3/jeu/tests/navigateur/repondre.test.ts` (lignes 244 à 291)
- `.claude/worktrees/agent-a5355deac760a30f3/jeu/tests/navigateur/deviner.test.ts` (lignes 122 à 125 et 1636 à 1685)
- `.claude/worktrees/agent-a5355deac760a30f3/jeu/tests/navigateur/entree.test.ts` (lignes 180 à 234 et 2955 à 3004)
- `jeu/public/ecrans/deviner.js`, `jeu/public/ecrans/entree.js`, `jeu/public/app.js`, `jeu/public/composants.js` (par recherche, autour des prises de main et de la garde)
