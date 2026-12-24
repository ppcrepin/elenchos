<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot 7 écrans, phase 14 : la revue de code

Copie `(copie du lot 7 écrans)`, branche `lot-7-ecrans`, cinq commits de `bffed8f` à `18cf883`, après `12565df`. Je n'ai rien modifié, commité ni poussé : la copie est propre (seul `jeu/node_modules` reste non suivi), `HEAD` est toujours `18cf883`.

## 1. Verdict

**OK.** Les quatre remarques de la phase 13 sont traitées, sans effet de bord trouvé. Les tests mordent. Aucun constat bloquant. Le texte de la panne est inexact dans le cas de la liste vide, mais il ne bloque pas le joueur : il ne retient pas l'intégration. Il reste deux remarques pour UX, et une à noter pour plus tard.

## 2. Les vérifications

Toutes sur une copie de sonde à `18cf883`, au premier plan. Aucune base n'a été montée : les tests du navigateur que le tour touche n'en lisent pas (aucune variable de base dans `harnais.ts` ni dans les quatre fichiers joués).

| Vérification | Résultat |
|---|---|
| `tsc` du serveur, `tsc` de l'interface | 0 et 0 |
| Le contrôle, sorti dans un fichier, puis lu en entier | 0, « Contrôle : OK » (sans l'historique git : la copie est une archive) |
| `npm run -s build` | 0, 181 sur 181 |
| Interface | 47 sur 47 |
| `reglages.test.ts` (témoin) | 45 sur 45, 30 s |
| `cercles`, `cercle-vu`, `quitter`, `reglages-tiennent` | 127 sur 127 |
| Les quatre tests nouveaux, cinq passages à la suite | 20 sur 20 |
| Le diff : deux fichiers, rien sous `jeu/src` ni dans les migrations | Confirmé |

Les chiffres du constructeur sont exacts : `cercles.js` +23 −7, `reglages.test.ts` +101 −5. Je n'ai rejoué ni le socle, ni les règles, ni le navigateur entier.

### Ce que j'ai vérifié, remarque par remarque

**La liste vide : seule la dernière lecture compte.** Vrai (`jeu/public/ecrans/cercles.js`, l. 407 à 410).
- Une liste vide plus ancienne sort avant tout rangement : ni la liste, ni le cercle choisi, ni l'écran ne changent.
- Les croisements, lus dans le code : la dernière lecture range une liste vide pendant que le cercle d'une lecture ancienne est encore attendu. Si ce cercle réussit, il est jeté (le cercle choisi n'est plus le sien). S'il échoue, il ne note rien. La panne reste dans les deux cas.

**L'ordre « le cercle part, puis la panne se note ».** Vrai (l. 431 et 432). Dans l'autre ordre, deux tests tombent (contre-épreuve B).

**Aucune boucle de relecture.** Vrai.
- Le chargement ne relit jamais l'état dans ce cas. Seul « Réessayer » le fait (`enPanne`, l. 1127).
- Si l'état relu disait encore « jeu », le chargement repartirait une fois, et la panne reviendrait : pas de boucle.
- Le test le prouve : une relecture de l'état ajoutée au chargement le fait tomber (« 3 !== 2 », contre-épreuve D).

**La feuille « Tes cercles » qui tombe.** Vrai (l. 431). Sans cette ligne, le test de la feuille tombe seul (contre-épreuve C).

**La vérification retirée et les deux commentaires.** Conformes. Les deux commentaires disent ce que fait le code. `ecbbcf5` ne change aucun code.

**Le test de la remarque 4.** Il joue bien le chemin demandé : la panne à l'écran, la liste ancienne, puis son cercle qui réussit.

## 3. Les constats bloquants

Aucun.

## 4. Les remarques

**1. Le texte de la panne, liste vide : inexact, mais il ne bloque pas le joueur.** `jeu/public/ecrans/cercles.js`, l. 432 (`noterLaPanne(null)`).
- L'écran dit « Elenchos ne répond pas pour l'instant. Réessaie dans quelques minutes. » C'est faux deux fois : Elenchos a répondu, et attendre ne sert à rien.
- Le joueur n'est pas bloqué. L'écran ne porte qu'un bouton, « Réessayer », et ce bouton mène au bon écran, qui dit « Tu n'es plus dans aucun cercle ». Le joueur qui obéit au texte et attend y arrive aussi : le retour au premier plan relit l'état (`public/app.js`, l. 469).
- Le seul tort : un joueur qui garde l'application ouverte attend quelques minutes pour rien.
- **Cela ne bloque pas l'intégration.** Avant cette phase, le même cas donnait un écran vide, sans bouton. Un texte juste reste à demander à UX ; il se pose à ce seul appel.

**2. Une feuille « Tes cercles » vide peut passer un instant.** Lu dans le code, pas joué.
- Le chemin : la panne de la liste vide est à l'écran, le joueur va dans les Réglages sans toucher « Réessayer », puis touche « Changer ».
- La liste vide est rangée dans la mémoire : la feuille s'ouvre donc sur la panne (`enPanne`, l. 1128), sans aucun cercle, avec « Créer un cercle ». Elle tombe dès que la liste revient vide.
- Rien de faux n'est dit : le joueur n'a vraiment plus de cercle. Même cas étroit que la remarque 1. À noter, pas à corriger maintenant.

**3. Le cas sans test que signale le constructeur.** Une liste vide arrivée pendant que les barres sont ouvertes : la panne remplace les barres (l. 1136, puis l. 1152). Je le lis comme lui. Sans test, sans gravité.

**4. Le test de Famille avec une liste ancienne vide repose sur deux attentes de 300 ms.** `jeu/tests/navigateur/reglages.test.ts`, l. 772 et 774. Le risque va dans un seul sens : sur une machine très lente, il passerait à tort. La preuve sans attente qui suit (« Tes cercles » propose encore Famille et Amis) le couvre. Rien à corriger.

**5. Dans `retenirPendant`, le filtre n'est pas remis quand la borne tombe.** Même fichier, l. 214 à 218. Sans effet : le test tombe, et la page se ferme.

## 5. Les contre-épreuves

Toutes à moi, sur `reglages.test.ts` entier (45 tests). Après les séries, `cmp` dit `cercles.js` et `reglages.test.ts` identiques à ceux de `18cf883`.

| Variante de `cercles.js` | Ce qui tombe |
|---|---|
| A. Une liste ancienne vide se range (la garde de la l. 410 retirée) | 1 : Famille, liste ancienne vide |
| B. La panne notée avant que le cercle parte | 2 : la relecture seule, « Tes cercles » ouverte |
| C. La demande de feuille gardée | 1 : « Tes cercles » ouverte |
| D. L'état relu par le chargement, en plus de la panne | 1 : la relecture seule (« aucune relecture de l'état avant "Réessayer" », 3 au lieu de 2) |
| E. La liste ancienne jetée quand la panne est à l'écran | 3 : Z1, Z1bis et le test de la remarque 4 |
| F. Une liste vide toujours ignorée, même la dernière | 2 : la relecture seule, « Tes cercles » ouverte |
| G. La panne part sans rendre la main au titre | 2 : (b) et le test de la remarque 4 |

A, B, C, E et G confirment le tableau du constructeur. D et F sont nouvelles.

**La borne de dix secondes ne masque pas un échec.** La contre-épreuve E le montre.
- La demande attendue ne part pas : chacun des trois tests tombe en 10,5 secondes, avec « 3 demandes retenues attendues, 2 parties ».
- La série continue : les 45 tests sont comptés, 42 réussis.
- La boucle ne sort que de deux façons : le compte est atteint, ou l'erreur est levée. Aucun chemin ne passe en silence.
- La borne ne fait pas non plus tomber un test à tort : les 45 tests du témoin durent 30 secondes en tout.

## 6. Migration : non

Les cinq commits ne touchent que `jeu/public/ecrans/cercles.js` et `jeu/tests/navigateur/reglages.test.ts`.

## Limites

- Rien sur un vrai téléphone, pas de passe WebKit, VoiceOver non écouté.
- Le socle, les règles et le navigateur entier ne sont pas rejoués : seulement le build, l'interface, et cinq fichiers du navigateur (172 tests).
- Le contrôle a tourné sur une archive : l'historique git n'y est pas lu.
- La stabilité : cinq passages des quatre tests nouveaux, sans charge. Pas de passages joués à plusieurs à la fois.
- La sortie vers « nommer un cercle » est jouée avec un état que le test fabrique. Le vrai serveur ne l'a pas jouée. Je n'ai pas vérifié que deux appareils tiennent le même compte en même temps.
- Les remarques 2 et 3 sont lues dans le code, pas jouées.
- Je n'ai pas rejoué la contre-épreuve du constructeur sur le fichier de la phase 13, ni celle du point 2 sur le fichier de la phase 12.
- Aucune base n'a été montée : `(base jetable de la revue)` n'a jamais existé. `(copie de sonde de la revue)` est effacé. Mes sorties sont dans `(scratchpad de la session) rev60/` (`controle.txt`, `build.txt`, `interface.txt`, `temoin.txt`, `voisins.txt`, `stab-1.txt` à `stab-5.txt`, les sept sorties `A-…` à `G-…`, et `contre.py`).

Renvois : revue de la phase 13, remarques 1 à 4 ; rapport `docs/etape-6/rapports/lot7-ecrans-phase14-construit.md`.
EOF
cd (copie du lot 7 écrans)/jeu && sed -n 1136p public/ecrans/cercles.js | cut -c1-80; sed -n 1152,1153p public/ecrans/cercles.js | cut -c1-80; sed -n 770,775p tests/navigateur/reglages.test.ts | cut -c1-70
