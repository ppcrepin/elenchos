<!-- Revue de code, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Le test du clavier dans Chrome : la revue de code

**Verdict : OK avec une correction mineure.** La cause est la bonne, le test n'est pas affaibli, l'option côté jeu n'est pas à faire maintenant ; il reste une petite course du même genre à la fin du test, à fermer avec l'outil qu'il vient d'écrire.

Revue en lecture seule : rien n'a été lancé, les mesures du rapport sont prises telles quelles.

## 1. La cause est-elle la bonne ? Oui

Le code confirme la chaîne décrite, pas à pas.

- `jeu/public/ecrans/repondre.js`, lignes 218, 232, 243, 267 : chaque changement d'écran fait `g.rendre()`, puis `focaliserTitre()`, qui ne donne la main au titre qu'à l'image suivante (lignes 129 à 134).
- `jeu/public/app.js`, `rendre` (lignes 238 à 346) : l'onglet ne change pas, donc `rendre` ne pose pas le titre lui-même. Après Espace, la branche `choix` (lignes 338 à 342) rend bien la main au bouton choisi.
- Si Espace tombe avant l'image, l'image demandée arrive ensuite et donne la main au titre. Rien dans `focaliserTitre` ne regarde ce qui s'est passé entre-temps.
- Avant le correctif, le test n'attendait que le dessin (`attendreEcran`, `jeu/tests/navigateur/harnais.ts`, ligne 318), soit deux allers-retours avec le navigateur. Cela colle aux 10 à 22 ms relevées.

L'échec sur les deux portes et sur les deux écrans va dans le même sens : le chemin de code est le même partout.

## 2. Un vrai joueur peut-il le rencontrer ? Non, en pratique

- **Au clavier.** Après le changement d'écran, le bouton pressé n'existe plus, la main est sur la page. Il faut donc deux touches (Tab, puis Espace) avant l'image suivante, pas une. Le rapport dit « une touche en moins de 16 ms » : c'est encore plus loin que cela.
- **Avec VoiceOver ou TalkBack.** Un balayage puis un double toucher prennent plusieurs centaines de millisecondes.
- **Au doigt, sans lecteur d'écran.** Toucher une position dans la même image donnerait la main au titre, sans rien de visible ni de perdu : le choix est enregistré avant.
- **Image retardée** (page en arrière-plan, économie d'énergie à 30 images par seconde, téléphone lent). Tant que l'image n'arrive pas, le joueur ne peut pas agir non plus, ou la fenêtre passe à 33 ms. Le seul cas théorique est un fil principal bloqué plus de 100 ms juste après le dessin, avec deux touches traitées avant l'image. Je ne le crois pas atteignable sur ces écrans, mais je ne peux pas le mesurer ici.

Conséquence au pire : la main remonte au titre de l'écran. Aucune donnée perdue, aucun choix défait.

## 3. Le test est-il affaibli ? Non, il vérifie plus

- Les assertions d'avant sont intactes : mêmes gestes, mêmes contrôles de la main après chaque Espace, mêmes 150 ms d'observation.
- `arriverSur` ajoute un contrôle : le titre de « avis » et de « raison » prend la main à l'arrivée. Avant, seule l'arrivée par « Changer » le vérifiait.
- Le sélecteur est borné à l'écran nommé (`section.ecran[data-ecran="…"] h1, h2`), donc un titre d'un autre écran ne le satisfait pas.
- Les deux mutations du rapport couvrent les deux sens (le jeu ne rend plus la main au choix ; le titre ne prend plus la main).
- L'explication sur `page.waitForFunction` et la politique `script-src 'self'` est crédible : c'est un comportement connu de Playwright.

## 4. Peut-il encore échouer par moments ? Un reste, mineur

**Constat A (mineur, à corriger) : la fin du test garde la même course, en sens inverse.**
`jeu/tests/navigateur/repondre.test.ts`, après « Changer » (lignes 284 à 287 de la version de `main`) : `attendreEcran('avis')`, attente fixe de 150 ms, puis on exige que la main soit sur un titre. Si l'image met plus de 150 ms à venir sur une machine chargée, le test tombe à tort. C'est rare, mais c'est exactement le type de défaut qu'on vient de traiter. Correction : remplacer ces lignes par `await arriverSur(o.page, 'avis')`, qui vérifie la même chose sans délai fixe et avec un message d'échec parlant.

**Constat B (mineur, facultatif) : le `.catch` de `arriverSur` avale toute erreur.**
Une page fermée ou une erreur de `page.evaluate` sortirait sous le message « le titre n'a pas pris la main ». Le test tombe quand même, seul le diagnostic serait trompeur. Il suffirait de ne requalifier que l'erreur « condition jamais remplie ».

**Pas de course restante sur le chemin corrigé.** Une fois le titre en main, plus aucune image n'est en attente. Un redessin qui arriverait pendant le test (réponse de `POST /api/repondre/ouvrir`) rend la main au titre s'il la tenait (`titreTenu`), ou au choix s'il la tenait (`choixTenu`).

**Les 150 ms après Espace** ne peuvent pas faire tomber le test à tort. Elles peuvent seulement manquer un vol de main plus tardif. Acceptable.

## 5. L'option côté jeu : pas maintenant, d'accord avec l'auteur

Trois écoles :

1. **Ne rien changer (recommandé avant Apple).** Le défaut n'est pas atteignable par une personne, et son pire effet est bénin. Toucher à l'ordre de prise de main change ce que VoiceOver lit, que personne ne peut vérifier sans un iPhone réel.
2. **Que `focaliserTitre` renonce si une touche ou un toucher a eu lieu depuis le dessin.** C'est propre, mais la même fonction est copiée dans sept autres modules (`deviner.js`, `compte.js`, `entree.js`, `reglages.js`, `defi-arrete.js`, `droits-pages.js`, `cercles.js`). Le faire dans un seul créerait une incohérence. Le faire partout est un petit chantier à tester sur iPhone avec VoiceOver.
3. **Donner la main au titre tout de suite après `g.rendre()`, sans attendre l'image.** La course disparaîtrait à la racine. Mais VoiceOver manque parfois une prise de main faite dans la même tâche que le remplacement de l'écran ; l'attente d'une image est le contournement habituel. À ne pas tenter sans essai réel.

Si on y revient après Apple : l'option 2, dans un outil commun aux huit modules, qui vérifie aussi que l'écran affiché est encore celui qui a demandé la main. Aujourd'hui, l'image donne la main au premier titre présent, quel que soit l'écran ; c'est bénin, mais c'est le même défaut de fond. Priorité basse.

## Constats classés

| Rang | Constat | Gravité | Action |
|---|---|---|---|
| A | Après « Changer », 150 ms fixes avant d'exiger le titre | Mineur | Remplacer par `arriverSur(o.page, 'avis')` |
| B | Le `.catch` de `arriverSur` requalifie toute erreur | Mineur | Facultatif |
| C | Le rapport dit « une touche en moins de 16 ms » ; il en faut deux | Précision | Aucune, la conclusion est renforcée |
| D | `focaliserTitre` copiée dans huit modules, sans garde sur l'écran ni sur un geste | Dette | Après Apple, priorité basse |

Aucun constat bloquant.

## Décisions antérieures touchées

Aucune.

## Limites

- **Rien n'a été lancé.** Les chiffres (9 à 14 ms, 8 passes sur 10 en échec, 12 sur 12 après, les deux mutations) sont ceux du rapport, non revérifiés.
- **Douze passes propres ne prouvent pas l'absence d'une seconde cause rare.** Elles excluent une cause à 80 %, pas une à 5 % : une telle cause laisserait encore passer douze fois de suite environ une fois sur deux. Le constat A en est une candidate.
- **Je n'ai pas vérifié que `g.rendre` est bien le `rendre` synchrone d'`app.js`.** L'analyse le suppose ; le relevé d'horloge du rapport va dans ce sens.
- **VoiceOver sur iPhone et WebKit ne sont vérifiés par personne ici.** Le jugement « pas atteignable par un joueur » repose sur des ordres de grandeur de gestes humains, pas sur un essai. Un passage réel avec VoiceOver et un clavier Bluetooth sur ces trois écrans le confirmerait.
- **Les autres fichiers de tests du navigateur** peuvent porter la même course (un changement d'écran suivi d'un geste au clavier). Je ne les ai pas ouverts ; l'auteur n'a regardé que `deviner.test.ts`.
- **Je n'ai pas relu `docs/decisions.md` ni `docs/projet.md`**, vu le périmètre (une revue de code de dix minutes, sans proposition de produit). « Aucune décision touchée » vaut donc pour ce que le code et le rapport montrent.

Fichiers lus :
- `(scratchpad) orch-clavier-diff.patch`
- `docs/etape-6/rapports/clavier-chrome-cause-et-correction.md`
- `jeu/public/ecrans/repondre.js`
- `jeu/public/app.js` (lignes 92 à 111 et 212 à 346)
- `jeu/tests/navigateur/repondre.test.ts`
- `jeu/tests/navigateur/harnais.ts` (`attendreEcran`)
