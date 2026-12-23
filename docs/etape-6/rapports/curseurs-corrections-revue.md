<!-- Recopié par l'orchestrateur depuis le rapport de l'agent (23 décembre 2026) ; l'outil de recopie a échoué. -->

# Curseurs : corrections de la revue

Les constats 1 à 4 sont corrigés en un seul commit. À 320 pt, aucun mot ne passe à la ligne : je n'ai rien eu à corriger. Rien n'est poussé.

## Commit
`89bf4dd`, sur la branche `worktree-agent-ae24baf920e36f805`, après `6811d24`.

## Ce qui est corrigé
1. **La marque d'un proche** : le commentaire est réécrit, sans changer le dessin. Il dit maintenant : « la marque est gardée, sa piste est la nouvelle ; à régler avec l'écran d'un proche ». Il ajoute que le trait passe désormais par-dessus le point creux. C'est corrigé à deux endroits : `composants.js` (en-tête de `curseur()` et `marqueDuProche`) et `style.css`.
2. **`tests/interface/curseur.test.ts`** : j'ai retiré le troisième test. Un commentaire renvoie à `curseurs.test.ts`, qui vérifie l'opacité dans la page, sur chaque bande.
3. **Un curseur net rogné contre une borne** : j'ai ajouté le scénario `MOI_NETS_ROGNES` dans `moi-donnees.ts`, avec un curseur rogné de chaque côté :
   - W = 16, Σwπ = 0 : net, centré à 100, rogné contre « Indépendance » ;
   - W = 16, Σwπ = 16 : net, centré à 900, rogné contre « Mérite ».

   Un nouveau test les vérifie en clair et en sombre : classes, rayons (angles droits du côté rogné, 2 px de l'autre), pas de fondu, opacité 1, position, et lecture VoiceOver.
4. **« Augmenter le contraste » dans la palette du soir** (phrase de la semaine) : un test sur iPhone SE et iPhone 15 attend un départ à 1 et un fondu de 2 px.
   - Pour vérifier que le test sert à quelque chose, j'ai retiré à titre d'essai la palette du soir de la règle de contraste : les deux tests échouent (« opacité 0.85, attendue 1 »). Le fichier est restauré.
   - Contraste mesuré avec ce réglage : 4,60:1 sur iPhone SE, 3,96:1 sur iPhone 15.

## Tests
Les sorties sont dans le scratchpad de la session (`frontend-curseurs/revue/`).

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` | code 0 |
| `tsc -p tsconfig.interface.json` | code 0 |
| `controle` | OK |
| Suite d'interface | 42 sur 42 (43 avant, moins le test retiré) |
| `curseurs.test.ts` | 20 sur 20 (16 avant, plus 2 pour les nets rognés et 2 pour le soir) |
| `moi.test.ts` | 28 sur 28 |

## La largeur de 320 pt
Les captures 1x et les mesures sont dans le scratchpad de la session (`frontend-curseurs/320/`).
- Aucun mot ne passe à la ligne, pour aucune des huit tensions, en clair comme en sombre.
- La paire la plus longue est « Solidarité collective » (94 px) et « Responsabilité individuelle » (131 px). Elle tient sur une ligne et laisse 55 px libres, sur 288 px disponibles.
- Les vérifications communes de l'écran ne trouvent aucun défaut.
- Le dessin ne casse donc pas, et je n'ai rien corrigé.

J'ai rendu cette vérification permanente : pour chaque curseur, les deux mots doivent tenir sur une seule ligne. J'ai provoqué un retour à la ligne à titre d'essai (écart entre les mots porté à 120 px) : le test échoue bien, « 36,2 px pour 18,1 ». Le fichier est restauré.

## À savoir
- Le texte de l'application a une taille fixe de 16 px et ne suit pas le réglage de taille du texte d'iOS. Il n'y a donc pas de risque de retour à la ligne de ce côté-là. Si l'application suivait un jour ce réglage, la paire la plus longue passerait à la ligne vers 124 % de la taille actuelle.
- Les tests marqués « iPhone SE » tournent déjà à 320 × 568. C'est la taille que Playwright donne à cet appareil (`devices['iPhone SE']`). Le commentaire de `tests/navigateur/harnais.ts` dit pourtant « 375 × 667 ». Cette erreur existait avant mon travail, et je n'y ai pas touché.
- Les changements dans `public/` ne portent que sur des commentaires. La version de la page web change quand même, comme pour tout fichier servi modifié. Le dessin et les captures ne changent pas.
