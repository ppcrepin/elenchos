<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Lot 6 : Moi en entier — construit

Branche `worktree-agent-ad0b1a28e96d49bad`. J'ai d'abord fusionné le lot 0 (`worktree-agent-a3f811841834388fb`), puis commité le lot. Rien n'est poussé.

## Ce qui est fait
- **Serveur** (`jeu/src/serveur/routes/moi.ts`) :
  - **`GET /api/moi/titres`** rend les tempéraments en tête, puis les titres semaine par semaine, la plus récente d'abord :
    - dans une semaine, les cercles dans l'ordre d'arrivée, puis Devin, Mystère, Fidèle, Sans-Faute, Pas de Côté ;
    - la même distinction deux fois dans le même cercle la même semaine ne s'écrit qu'une fois (R7) ;
    - la surprise est exclue.
  - **Le filtre « cercles où il est encore »** tient en une ligne (`sesTitres.filter(...)` dans `sesSemaines`), comme vous l'avez demandé. Le retirer ne suffit pas : au départ, `titre.membre_id` passe à null et la cloison des cercles ne lui laisse plus lire le cercle. Montrer les titres d'un cercle quitté demandera d'abord une migration qui garde le lien (lot 7).
  - **`GET /api/moi/historique`** rend une ligne par réponse :
    - les textes du jour par jour de jeu, du plus récent au plus ancien, puis les trois textes d'entrée (3, 2, 1) sous « Pour commencer · {date} » ;
    - la phrase du jour vient de `phraseDe` ;
    - « révélé X à 18h » n'apparaît qu'une fois le texte révélé ;
    - `corrige` est vrai si `retire_des_portraits_le` est posé ;
    - une réponse à un texte sans jour au calendrier (un texte de réserve) est écartée.
  - **Lot 0 :** `premierCercle` est retiré, l'en-tête corrigé, et l'import `ContexteAvecSession` enlevé.
- **Interface** (`jeu/public/ecrans/moi.js`, `jeu/public/textes/moi.js`) :
  - les sous-onglets Portrait, Titres et Historique ; le courant est marqué, la main est posée sur lui, et Moi revient au portrait quand on quitte l'onglet ;
  - la boîte des tempéraments : un seul avec sa ligne, plusieurs en liste, aucun sans boîte ; « Encore flous » avant le premier flou qui suit un net ;
  - Mes titres : une ligne par semaine, une par cercle, sans total ;
  - l'historique : chaque ligne ouvre `ouvrirFiche`, et le retour ramène à la même page, la main sur la ligne touchée ;
  - la variante `touches` est gardée telle quelle (D-104 point 4).

## Aucune page ne défile (D-112)
- **Le principe :** chaque page se dessine avec jusqu'à 12 lignes, se mesure, puis se redessine avec les seules lignes qui tiennent, avant l'affichage.
  - Les gestes de page n'apparaissent que si la liste ne tient pas en une page ; ils sont en bas, au-dessus des onglets.
  - La page se remesure quand sa liste est relue.
  - Les curseurs du portrait se répartissent aussi sur plusieurs pages quand ils ne tiennent pas.
- **Les mesures :** toutes prises en taille explicite (`ecran`) à 375 × 667, 393 × 852 et 360 × 780, avec les zones sûres : 20/0 pour l'iPhone SE, 59/34 pour l'iPhone 15. Pour l'Android, j'ai pris 24/24 par estimation prudente, faute d'appareil mesuré.
- **Le résultat :** sur chaque page de chaque sous-onglet, la hauteur du contenu égale la hauteur visible. L'iPhone SE donne 523/523 ou 583/583 px, l'iPhone 15 643/643 ou 703/703, l'Android 616/616 ou 676/676. Les fichiers PNG font bien 375×667, 393×852 et 360×780.
  - À 375 × 667 : le portrait de Marie tient en 2 pages, Mes titres en 1 (sans gestes de page), l'historique en 3.
  - À 393 × 852 : le portrait et Mes titres tiennent en 1 page, l'historique en 2.
- **Les captures**, en densité 1 : `(scratchpad de la session) lot6-captures/lot6-{se,15,android}-{portrait-thomas,portrait-pN,titres-pN,historique-pN}.png`. Le relevé des hauteurs est dans `(scratchpad de la session) lot6-captures.txt`.
- **Les tailles de 320 × 568 :** aucun chiffre de D-112 n'a été pris à cette taille. Seuls les tests existants `moi.test.ts` et `curseurs.test.ts` tournent à `TAILLES.iphoneSE` (320 × 568). Je les ai adaptés pour lire page par page.

## Commits
- `f384382` : fusion du lot 0.
- `3033ac9` : le lot 6.

## Vérifications
| Vérification | Résultat |
|---|---|
| `tsc` serveur et interface | OK |
| `npm run -s controle` | OK (sortie : `(scratchpad de la session) lot6-controle.txt`) |
| `npm run -s build` | 179/179 |
| Socle complet, PostgreSQL 16 sur le port 55106 | 680/680 (`moi-entier` : 24/24) |
| Navigateur : `moi-entier`, `moi`, `curseurs`, `reglages`, `session-suivante`, `ta-journee`, `revelation`, `barre-onglets`, `pages`, et `tests/interface/*` | 182/182 |
| Navigateur : les 11 autres fichiers | 162/163 |

L'échec restant est dans `entree.test.ts` (« le joueur inscrit… » : l'écran `rejoindre` n'arrive jamais). Il échoue de même avec les fichiers d'interface d'avant le lot 6 : il ne vient pas de ce lot.

## Contre-épreuves
- **Socle :** sans les deux routes dans la table, `moi-entier` passe à 0/24, avec des 404 `introuvable`.
- **Navigateur, sans l'interface du lot 6 :** 1/16 seulement passe, le cas de Thomas qui tient sur une page.
- **Navigateur, mesure des pages coupée :** les trois tests D-112 échouent (un par taille), ainsi que le test de la fiche à la page 2.
- **Zone de toucher des sous-onglets :** sans la largeur de 44 px, 14 des 28 tests de `moi.test.ts` échouaient (« zone de toucher de 30 × 44 px : Titres »).

## Lignes à fusionner (fichiers partagés ou d'autres auteurs)
- `tests/socle/serveur-http.test.ts` : j'ai retiré de `PAS_ENCORE_SERVIES` les deux lignes `'GET /api/moi/titres', // lot 6…` et `'GET /api/moi/historique', // lot 6…`, comme la liste le prévoit.
- `tests/navigateur/curseurs.test.ts` : ajout de `mesurerMoi` et `contrasteSurMoi`, qui lisent les curseurs de Moi page par page. Les trois tests de Moi à huit semaines s'en servent, et la vérification de la perle passe avant la lecture.
- `tests/navigateur/moi.test.ts` : ajout de `nomsDeToutesLesPages`. Quatre attentes « 8 curseurs » et le test VoiceOver lisent désormais toutes les pages.
- `tests/navigateur/moi-donnees.ts` : ajout de Marie (`MOI_DE_MARIE`, `TITRES_DE_MARIE`, `HISTORIQUE_DE_MARIE`, `TEMPERAMENTS_PLUSIEURS`).
- `src/serveur/routes/etat.ts`, ligne 9 : le commentaire dit encore que `premierCercle` vient de `moi.ts (2-14)`. Il vient maintenant de `quitter.ts`. Je n'y ai pas touché.
- `harnais.ts` n'est pas touché.

## Changements de contrat proposés (2.11)
- L'en-tête : les deux routes sont servies par le lot 6, elles ne répondent plus `introuvable`.
- Mes titres : l'ordre dans une semaine (cercles par arrivée, puis Devin, Mystère, Fidèle, Sans-Faute, Pas de Côté), l'écriture unique d'une distinction répétée, et la surprise exclue.
- L'historique :
  - l'ordre : textes du jour décroissants, puis entrée 3, 2, 1 ;
  - les réponses à un texte de réserve sont écartées ;
  - `revelation` est null pour un texte d'entrée.
  - **Ambiguïté :** la maquette 5.3 ne montre « révélé… » que sur la ligne du haut. J'ai suivi le contrat : la mention figure sur toute ligne révélée.
- La mise en pages se fait dans l'application (D-112) ; les routes rendent la liste entière.
- **Mot à trancher :** le contrat cite « Texte corrigé après ta réponse. », mais ce mot n'est ni dans les maquettes ni dans `textes/`. Je l'ai laissé en `A_ECRIRE`, avec ce candidat en commentaire.

## Les 10 `A_ECRIRE` (`public/textes/moi.js`)
Chacun porte en commentaire la source attendue.
1. `temperaments.plusieurs` (candidat : « Tes tempéraments : {temperaments}. »). Tant qu'il n'est pas écrit, la boîte affiche « A_ECRIRE » sans la liste ; un test essaie le candidat.
2. à 4. `temperaments.descriptions` pour `original`, `mesure` et `tranche`, sur le modèle de la ligne du Pont (règle 13).
5. `titres.temperaments`, le pluriel de « Tempérament : ».
6. `titres.aucun` : l'état vide, sans total.
7. `historique.corrige`.
8. `historique.aucune` : un compte sans défi d'entrée (D-068).
9. et 10. `pages.precedente` et `pages.suivante` : une paire pour les trois listes (D-112 point 2).

## Retour de la fiche (pour le lot 3)
- Ça marche déjà sans toucher `revelation.js` : `moi.js` garde le sous-onglet, la page et la ligne touchée.
- Paramètre proposé : `ouvrirFiche(g, texte, { auRetour?: () => void })`. « Retour » l'appellerait au lieu de laisser `memoire.focus = 'titre'` en attente.
- L'écran de la fiche doit lui aussi tenir sans défiler (D-112) : c'est au lot 3.

## Règles CSS proposées pour `style.css`, après l'audit du défilement
Elles sont posées aujourd'hui dans le code de l'écran, sans toucher `style.css`.
- `.subtabs .plain { min-width: 44px; text-align: center; }`
- `.link[aria-disabled="true"] { opacity: .4; cursor: default; }`
- `.listrow > .phrase { flex-basis: 100%; max-width: none; order: 1; }`, et `order: 2` pour la mention de texte corrigé.

## Limites
- La base ne garde que le texte corrigé : le titre et la phrase de l'historique sont ceux de la version corrigée, pas « ce que le joueur a lu » (règle 20).
- Les réponses n'ont pas d'heure en base : une réponse donnée après le retrait porte quand même la mention de texte corrigé.
- Un titre apparaît dans Mes titres dès qu'il est écrit (dimanche 18h10), peut-être avant que le joueur ait vu la révélation. À soumettre à Game design.
- Un écran qui change de taille sans redessin (un iPhone tourné) garde ses pages jusqu'au dessin suivant.
- Avec un texte agrandi pour l'accessibilité, le défilement reste en secours (D-112 point 3). Tout est mesuré à la taille de texte par défaut.
- **Incident :** pendant une contre-épreuve, une commande mal enchaînée a supprimé `jeu/public` dans le worktree. Je l'ai restauré depuis HEAD, plus mes deux fichiers sauvegardés et vérifiés octet par octet, avant de relancer tous les contrôles ci-dessus.
- PostgreSQL est arrêté et `/tmp/pg-lot6` supprimé. Le lien `jeu/node_modules` est retiré ; le worktree est propre.

## Décisions touchées
D-104 point 4, D-106, D-110, D-112, la règle 20, R7, R9, la règle 4 avec D-045 et D-066, E6, et la partie 9 point 14 du contrat (le filtre des cercles quittés).
