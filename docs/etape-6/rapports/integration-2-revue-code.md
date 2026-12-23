# Revue de code de l'intégration 2

*Recopié par l'orchestrateur, à la main (le script de recopie a échoué), d'après le rapport du relecteur. Les chemins de la machine sont retirés.*

**Verdict : OK avec corrections.** Aucun constat bloquant. Les trois fusions ne perdent rien, et six raccords sur sept font ce que leur message dit. Quatre points sont à corriger avant la sortie : la marge de 24 px, une décision manquante au journal, le contrat en retard sur D-115, un test instable.

Branche relue : `integration-2-jeu-entier`, tête `593e3cf`, dans une copie à part (retirée depuis).

## 1. Les résolutions de conflit : rien à signaler

J'ai rejoué les trois fusions dans un magasin d'objets temporaire, puis comparé le résultat automatique au commit de fusion.

- **Hors des fichiers en conflit, chaque fusion est identique à la fusion automatique.** Aucun fichier de test n'a donc pu tomber.
- **`1ace86d` (lot 4)**, six fichiers. Rien du lot 4 n'est perdu :
  - `routes/proche.ts` est la version entière du lot 4 ;
  - `routes.ts`, `routes/index.ts` et `deviner.test.ts` gardent le module `quitter` du lot 0 ;
  - `serveur-http.test.ts` retire les deux routes du lot 4 de la liste ;
  - `CONTRAT.md` 2.6 garde la structure du lot 0 avec les trois valeurs d'`anciensMembres`.
- **Le lot 4 était parti sans les corrections du lot 2 (`4892f63`).** J'ai vérifié que la fusion garde les versions corrigées : `eveil.ts`, `routes/aujourdhui.ts`, `routes/deviner.ts`, `routes/revelation.ts` et `pause.test.ts` sont identiques avant et après.
- **`cb97e04` (lot 6)**, deux fichiers. La liste ne garde que `POST /api/cercle/quitter`. `CONTRAT.md` 2.11 réunit bien les deux textes.
- **`171edcd` (lot 5)**, trois fichiers. Une seule copie d'`AnciensMembres` et de `COMMUN.pages`. `CONTRAT.md` 2.10 garde le détail des erreurs du lot 0 et les trois précisions du lot 5.

## 2. Constats

### Constat 1. Les pages des lots 5 et 6 ne gardent pas la marge de 24 px (à corriger avant la sortie)

- **Où :**
  - `jeu/public/ecrans/moi.js`, `apresLeDessin` et `lignesQuiTiennent` (vers l. 456 à 485) ;
  - `jeu/public/ecrans/cercles.js`, `tenirDansLEcran` (vers l. 613 à 625).
- **Ce qui arrive.** Les deux lots remplissent une page tant que le corps ne déborde pas, à 1 px près. Aucun ne réserve les 24 px du garde-fou de D-112. J'ai mesuré avec la fonction du garde-fou (`mesurer-defilement.js`, commit `244336d`), aux tailles des tests existants.

  | Écran | Taille | Place libre |
  |---|---|---|
  | Titres passés, page 2 | 375 × 667 | 0 px |
  | Titres passés | 393 × 852 | 8 et 13 px |
  | Titres passés | 393 × 759 | 1 et 6 px |
  | Titres passés | 360 × 640 | 14 px |
  | Surprises d'un proche | 360 × 780 | 2 px |
  | Surprises d'un proche | 393 × 659 | 13 px |
  | Portrait d'un proche, sans pages | 375 × 647 | 21 px |
  | Portrait d'un proche, sans pages | 360 × 640 | 14 px |
  | Barres du Cercle | 360 × 640 | 23 px |
  | Moi, portrait, sans pages | 393 × 852 | 0 px |
  | Moi, portrait | 360 × 780 | 17 px |
  | Moi, portrait | 320 × 568 | 9 px |
  | Moi, historique | 393 × 852 | 0 px |
  | Moi, historique | 375 × 667 | 16 px |
  | Moi, Mes titres | 375 × 667 | 1 px |
  | Moi, Mes titres | 360 × 780 | 15 px |
  | Moi, Mes titres, sans pages | 393 × 852 | 19 px |

- **Rien ne défile aujourd'hui** : 0 px caché sur tous ces écrans. Mais le garde-fou les refusera dès qu'il sera fusionné avec eux. Et une ligne d'avis qui apparaît sur une page pleine n'a pas sa place.
- **Correction proposée.** Une seule aide commune, par exemple dans `composants.js` : « le contenu tient-il dans la hauteur visible moins 24 px ? ». Les deux lots l'appellent à la place de leur propre test. Puis une scène par écran neuf dans le garde-fou : barres, titres passés, proche, surprises, Mes titres, historique.

### Constat 2. Le raccord 7 construit un choix que le journal dit « pas décidé » (à corriger avant la sortie)

- **Où :** commit `593e3cf` ; `jeu/src/contrat.ts` (`LigneHistorique`) ; `jeu/CONTRAT.md` 2.11 et partie 9, point 14.
- **Ce qui arrive.** D-115, dans sa liste « Ne décide pas », nomme « dans l'historique, la phrase du jour sortie de la liste (`docs/produit.md` §5) » et ajoute que ces écarts « auront leur entrée avant d'être dits au porteur ». Le raccord va plus loin que l'écran : il retire le champ du contrat et du serveur. `docs/produit.md` §5 dit pourtant : « La phrase du jour d'un texte sorti des portraits porte une mention ». Le contrat écrit « retirée » sans dire que c'est un écart à ce document validé, ni qu'il n'a pas d'entrée.
- **Le code lui-même est juste** : rien ne lit plus le champ, les tests sont adaptés, et il se remet en une ligne si le porteur renverse le choix.
- **Correction proposée.**
  - Une entrée par délégation dans `docs/decisions.md`, avant que cette branche atteigne `main`. Elle cite `produit.md` §5 et dit ce qu'on perd.
  - Dans `CONTRAT.md` 2.11, ajouter : « écart à `produit.md` §5, décidé par D-nnn ».

### Constat 3. Le contrat est en retard sur D-115 (à corriger avant la sortie, documentation seulement)

Le raccord 6 annonce « le contrat dit l'état réel ». C'est vrai pour les routes. Ce ne l'est pas pour quatre points décidés par D-115.

- **`CONTRAT.md` l. 303 (2.6) et partie 9, point 14** : les barres et `introuvable` sur soi-même sont encore « à confirmer par Game design ». D-115 point 24 les confirme (lectures 1 et 4).
- **`CONTRAT.md` 2.11 (l. 433) et partie 9, point 14** : L'Original et Le Pont d'un cercle quitté sont encore « provisoires jusqu'à la décision du porteur ». D-115 point 11 bis le décide.
- **Partie 9, point 14, « Ce qui reste à servir »** : la liste ne garde que les lots 3 et 7. Il manque la règle de D-115 point 22, qui reste à brancher dans cinq endroits. Un lecteur du contrat croira Le Cercle et Mes titres finis.
- **`CONTRAT.md` l. 304 et `contrat.ts` (commentaire de `Cercle.titresPasses`)** : « Titres des semaines passées → ». D-115 point 6 dit « › ». L'écran, lui, est juste.

Pour mémoire, hors de cette intégration : la marque de Quitter « gardée tant que le compte existe » (2.6) contredit D-115 point 12. C'est au lot 7.

### Constat 4. Le test « le joueur inscrit » échoue deux fois sur trois ici (à corriger avant la revue finale)

- **Où :** `jeu/tests/navigateur/entree.test.ts`, l. 437 ; l'attente de l'écran `rejoindre` expire, l. 469.
- **Ce qui arrive.** Il a échoué dans la suite entière, puis une fois sur deux en le relançant seul. La machine était chargée par les navigateurs d'autres agents. C'est l'instabilité connue ; le correctif `9a93518` existe et n'est pas fusionné. Le rapport de l'intégrateur le dit, mais annonce « 324 réussis ».
- **Correction proposée.** Fusionner `9a93518` avant la revue finale. Sinon la suite du navigateur ne peut pas servir de porte.

### Constat 5. Raccord 3 : Deviner lit maintenant tout le portrait de chaque auteur possible (mineur)

- **Où :** `jeu/src/serveur/routes/deviner.ts`, `lireCurseursVus` (l. 211) ; `jeu/src/serveur/portrait-du-joueur.ts`, `portraitsVus`.
- **Le résultat est le même qu'avant.** J'ai vérifié dans le moteur que chaque tension se calcule seule (`sommesDuPortrait`).
- **Deux effets de bord :**
  - à l'ouverture d'une manche, le serveur ouvre toutes les réponses des auteurs possibles et lit tous leurs textes, au lieu d'une tension sur huit. Ordre de grandeur, d'après le code : dix membres après un an, environ 3 650 réponses et 365 textes, une fois par joueur et par manche, à 18h ;
  - une réponse illisible dans n'importe quelle tension fait maintenant échouer `POST /api/deviner/ouvrir`. Le Cercle échouait déjà dans ce cas.
- **Correction proposée.** Aucune dans le code. Une mesure de charge avec les joueurs inventés suffit, avant la sortie.

### Constat 6. La même borne d'heure des titres est écrite trois fois (mineur, pour le point 22)

- **Où :** `routes/moi.ts` l. 93 (`sesSemaines`) ; `routes/cercles.ts` l. 297 (`sousLesVisages`) et l. 323 (`titresPassesDuCercle`).
- **Aucun raccord ne rend le point 22 plus difficile à brancher.** Les raccords 2 et 3 ne touchent que les tempéraments et les curseurs, que cette règle laisse en place.
- **Mais le test neuf du raccord 2 ne compare Moi et Le Cercle que sur les tempéraments.** Pour les titres, rien ne prouve ensemble que Mes titres ne montre jamais plus que Le Cercle.
- **Correction proposée, au moment de brancher le point 22.** Une seule fonction pour « ce titre est-il montrable à ce joueur ? », appelée aux cinq endroits. Et le test « la même chose au même instant » étendu aux titres.

### Constat 7. Deux commentaires périmés (mineur)

- `jeu/src/serveur/temperaments.ts`, l. 66 : « `sesTemperaments` (routes/moi.ts), que le lot 6 peut remplacer par celle-ci ». Le raccord 2 l'a fait, la fonction n'existe plus.
- `jeu/outils/captures-app-store.ts`, l. 126 : cite `barres: []` dans `routes/cercles.ts`, qui n'y est plus.

## 3. Les sept raccords

| Raccord | Fait ce qu'il dit ? | Remarque |
|---|---|---|
| 1, `c6efb89` | Oui | Rien à signaler. |
| 2, `9234a47` | Oui | Contre-épreuve refaite : sans la garde sur la date, 8 tests échouent, dont le test neuf dans les deux modes. L'adaptation de `moi.test.ts` est légitime. |
| 3, `3015cfd` | Oui | `portraitsVus` est déplacée sans changement. Constat 5. |
| 4, `e1144e4` | Oui | Seul le « De » initial change. Aucun autre gabarit ne porte « De {pôle} ». |
| 5, `6b52cc6` | Oui | Un test, rien d'autre. |
| 6, `eed88ee` | En partie | Juste pour les routes ; constat 3 pour D-115. |
| 7, `593e3cf` | Oui | Constat 2 pour le circuit. Aucune référence au champ ne reste. |

Moi et Le Cercle disent la même chose des tempéraments au même instant : c'est prouvé par le test du raccord 2. Toucher son visage dans Le Cercle ouvre bien Moi sur le portrait.

## 4. Ce que j'ai fait tourner

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` et `tsconfig.interface.json` | 0 et 0 |
| `npm run -s controle` | 0, « Contrôle : OK » |
| Socle entier, deux modes, base jetable sur le port 55005 | 791 réussis, 0 échec |
| `tests/regles` et `tests/interface` | 149 réussis, 0 échec |
| Suite du navigateur entière | 323 réussis, 1 échec (constat 4) |
| `entree.test.ts` relancé seul, deux fois | un échec, puis une réussite |
| Mesure de la marge sur `moi`, `moi-entier`, `cercle-vu`, `cercles` | constat 1 |

Pour la mesure, j'ai modifié le harnais dans ma copie seulement, puis je l'ai remis en l'état.

Nettoyage fait : base arrêtée, son dossier effacé, copie retirée. Rien n'est commité ni poussé. Je n'ai touché ni au dépôt principal ni à la copie de l'intégrateur. Les relevés sont dans le scratchpad de la session (`revue/mesures.jsonl` et `revue/mesures2.jsonl`).

## 5. Ce que je n'ai pas vérifié

- **Le garde-fou lui-même** : il n'est pas sur cette branche. J'ai utilisé sa mesure sur les scènes des tests existants, pas ses propres scènes ni ses textes les plus longs. Les chiffres du constat 1 sont donc un minimum.
- **WebKit, un vrai iPhone, VoiceOver** : tout est mesuré dans Chromium.
- **Le retour de la fiche** ouverte depuis l'historique ou depuis les surprises d'un proche : il attend le lot 3.
- **Les lots eux-mêmes** : je ne les ai pas relus, comme demandé. J'ai lu `temperaments.ts`, `portraitsVus`, les trois lecteurs de titres et le code des pages.
- **La charge** du constat 5 : estimée à la lecture, pas mesurée.
- **Les raccords avec les lots 3, 7, A et B**, qui ne sont pas sur cette branche. Les deux dépassements vus au passage (« Et Marie ? », les Réglages) sont déjà connus de `ecrans-qui-defilent-qui-corrige.md`.
- Je n'ai ouvert aucun dossier `a-ne-pas-ouvrir`.
