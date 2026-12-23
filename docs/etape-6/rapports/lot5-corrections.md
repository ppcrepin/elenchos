<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Lot 5 : corrections de la revue

Toutes les corrections de la revue sont faites, ainsi que les trois compléments envoyés en cours de route. Le tout est dans un commit, `98441f7`, posé sur `3e8ff9a` dans ma copie (`(copie du lot 5)`). Rien n'est poussé, rien n'est fusionné.

## Ce qui est fait, point par point

1. **Les mots.**
   - Il ne reste aucun `A_ECRIRE` : le test le compte et en trouve 0.
   - Les trois liens prennent « › ».
   - La lecture d'une barre est remplie dans `barre()` (`netsLus`, `netsVers`, `netsEntre`). Elle groupe les nets par côté, dans l'ordre de la barre, avec le « et » de `revelation.avis.lu.et` et « ; » entre les groupes.
   - Les titres passés disent « un ancien membre » pour un seul et « plusieurs anciens membres » au-delà, jamais un nombre.
   - Le bloc `pages` est ajouté tel quel dans `commun.js`, comme dernière clé, après `appareil`.
   - Répartition des gestes : surprises et titres passés prennent « Plus anciennes › » ; barres et paires prennent « Suivant › » ; toutes les listes prennent « ← Retour ».
2. **Les pages.**
   - La première page montre la suite seule, la dernière « ← Retour » seul, une page unique rien. Les gestes sont des liens cachés, jamais grisés.
   - Chaque page passée garde sa tranche entière, ce qui fait revenir exactement la page d'avant.
   - Après une page tournée, VoiceOver se pose sur la première ligne de la page.
   - L'écran écoute `resize` (une seule écoute, au plus une fois par image) : il remet `parPage` à `PAR_PAGE`, puis redessine.
   - Une relecture qui ne renvoie plus de surprise ramène au portrait, avec `debut: 0` et `avant: []`.
3. **La barre d'état.**
   - J'ai gagné les points qui manquaient sur l'en-tête de l'écran d'un proche, sans retirer ni changer un mot. « ← Le Cercle » et « Ses surprises › » sont sur une même rangée. Les distinctions tiennent sur une ligne, séparées par « · » comme en 4.2, et la légende passe sous le pseudo.
   - Chaque distinction reste d'un seul bloc : une ligne ne coupe jamais « Le Fidèle cette semaine » en deux.
   - Avec les données du test (un titre, un tempérament), les huit paires tiennent sur une page à toutes les tailles mesurées. Il reste 21 px en 375 × 647 et 14 px en 360 × 640.
   - Avec quatre distinctions en 360 × 640, l'écran passe sur deux pages (6 paires, puis 2) avec « Suivant › ».
   - L'ancien test qui attendait deux pages dit maintenant ce qui est vrai : sur chacune des six tailles, il vérifie que les huit paires tiennent ensemble.
4. **Le Pas de Côté** ignore `anciensMembres` à l'écran, et un test le vérifie.
5. **Les trois tests demandés** sont écrits :
   - une liste de trois pages aux lignes inégales, aller puis retour ;
   - un proche sans surprise : pas de lien « Ses surprises › » ;
   - une réponse lente écartée.
6. **L'ordre de lecture.** « Ses surprises › » vient après la tête du proche dans l'ordre de lecture, et reste dessiné en haut à droite.
7. **Vos trois arbitrages par délégation** sont appliqués et cités en commentaire : la virgule de la maquette, « cette semaine » comme sur la maquette, et plus de barres sur l'écran principal de Le Cercle.
8. **Le contrat 2.10** est porté dans `CONTRAT.md` et dans `contrat.ts`.

**Les trois compléments.**
- **`anciensMembres` en trois valeurs** (`'aucun' | 'un' | 'plusieurs'`) : l'écran, le faux serveur du test et les attentes sont passés à ces trois valeurs. Le type `AnciensMembres` est ajouté dans `contrat.ts`, sous la forme exacte de la revue du lot 4, sinon l'écran ne passait pas `tsc`.
- **Aucune ligne de pari quand `tuPensais` vaut `null`.**
  - La clé `proche.tuPensaisAncien` est retirée ; la surprise reste, avec le texte et la réponse du proche.
  - Vérifié à l'œil : seule dans sa ligne, la surprise aurait pris l'allure grise et alignée à droite de la ligne « Tu pensais à… » (`style.css`). Je lui rends l'allure des autres par un style posé dans l'écran, et c'est testé.
  - Vérifié pour VoiceOver : il lit le texte et la réponse, rien d'autre.
- **Rien ne signale que le portrait d'un proche a bougé.**
  - La règle est écrite dans le contrat 2.10.
  - Le test ouvre l'écran trois soirs de suite, avec des curseurs différents : une fois l'écran rouvert, une fois redessiné sur place au retour au premier plan.
  - Il vérifie qu'aucune animation ni transition CSS ne touche les marques.
  - Il vérifie qu'aucun texte, aucune classe ni aucune étiquette ne dit « nouveau » ou « hier ».
  - Il vérifie que les places d'un soir précédent ne restent ni dans la page ni dans le stockage du navigateur.

## Les commits
- `98441f7` « Lot 5 : corrections de la revue (mots, pages, barre d'état, contrat) », par-dessus `3e8ff9a`, sans réécriture.

## Vérifications

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` et `tsc -p tsconfig.interface.json` | OK |
| `controle` | OK (`lot5-controle-2.txt`) |
| `build` | 179 réussis, 0 échec |
| Tests d'interface | 42 réussis, 0 mot encore à écrire |
| `cercle-vu` + `cercles` + `barre-onglets` | 36 réussis sur 36 (dont 19 pour `cercle-vu`) |
| Suite navigateur entière, sans base | 297 réussis ; 1 échec, l'échec connu d'`entree.test.ts` « le joueur inscrit » (attente de l'écran Rejoindre) ; 8 annulés, faute de base |
| Avec PostgreSQL 16 jetable (port 5455) : `bout-en-bout`, `porte-web-serveur`, `entree` | 32 sur 33, avec le même échec d'`entree`. La base est arrêtée et effacée. |
| Captures, en thème clair et sombre | Aucun défilement du corps, nulle part |

- Les captures sont mesurées à six tailles : 375 × 667, 375 × 647, 393 × 852, 393 × 759, 360 × 780 et 360 × 640.
- Elles sont dans `(scratchpad de la session) lot5-captures-2/`.
- Le script qui les produit : `(scratchpad de la session) lot5-captures-2.ts`.

## Contre-épreuves

Dans chaque cas, j'ai retiré le changement puis relancé le test qui le garde : il échoue chaque fois. Les sorties sont dans `(scratchpad de la session) lot5-contre-2/`.

| Changement retiré | Test qui échoue |
|---|---|
| La tranche entière gardée pour la page d'avant | Trois pages inégales |
| Les deux gardes de relecture, sans surprise | « Relu sans plus aucune surprise » |
| L'écoute de `resize` | « La fenêtre change de hauteur » |
| La garde du Pas de Côté | Titres passés |
| La lecture d'une barre remplie | Barres |
| Le geste caché sur la première page | Barres |
| La main posée sur la première ligne | Barres |
| L'ordre de lecture de « Ses surprises › » | Ouverture de Hugo |
| L'en-tête serré | 375 × 647 et 360 × 640 |
| La garde de la réponse lente | Réponse lente |
| Pas de lien sans surprise | Proche sans surprise |
| Une ligne de pari remise | Ses surprises |
| L'allure de la surprise seule | Ses surprises |
| Une transition ajoutée sur la marque | Deux soirs |
| Une classe « nouveau » ajoutée | Deux soirs |
| Un état gardé dans `sessionStorage` | Deux soirs |

Une nuance : la garde « surprises vides » seule ne fait rien échouer, parce que la seconde garde ramène déjà au début. Le test échoue quand on retire les deux.

## Lignes à fusionner dans les fichiers partagés
- `jeu/public/textes/commun.js`, lignes 119 à 125 : le bloc `pages`, tel que vous l'avez donné.
- `jeu/CONTRAT.md` : lignes 392, 394, 758 et 838 (détail plus bas).
- `jeu/src/contrat.ts` : commentaires de `SurpriseProche.tuPensais` (l. 597) et de `Proche.surprises` (l. 609-610) ; nouveau type `AnciensMembres` ; `LigneTitrePasse.anciensMembres: AnciensMembres` (l. 622). À la fusion avec le lot 4, garder une seule copie de ce type.
- Je n'ai touché ni aux routes, ni à `harnais.ts`, ni à `DECISIONS-TECHNIQUES.md`, ni à `composants.js`, ni à `style.css`.

## Changements de contrat (pour Cohérence)
- **Ligne 392 (2.10)** : « … avec « Tu pensais à {pseudo} », sans aucune ligne à sa place si la personne désignée a quitté le cercle (D-067, précisé par délégation le 23 décembre). L'écran d'un proche a deux pages, le portrait puis ses surprises, une liste par pages (D-112). »
- **Ligne 394 (2.10)** : ajout de « Rien ne signale que son portrait a bougé : ni animation, ni marque « nouveau », ni historique, ni avant et après ; l'écran ne garde pas l'état d'un soir précédent (Juridique, `curseur-proche-juridique.md` 1.2, condition 1 ; testé). »
- **Ligne 758** : la ligne du tableau « Un ancien membre, sur l'écran d'un proche » devient **retiré** (aucune ligne).
- **Ligne 838** : « un ancien membre » reste seulement dans les titres passés.
- Je n'ai pas touché à deux lignes, à voir par Cohérence :
  - la ligne 300 (2.6) dit encore « le nombre d'anciens membres » : elle revient au lot 4 ;
  - la ligne 774 est une note d'historique qui dit encore que « un ancien membre » revient « sur l'écran d'un proche ».

## Les `A_ECRIRE`
Il n'en reste aucun dans le lot 5.

## Limites
- **Un écart dans le texte de la partie 15.2.** Il dit que la lecture d'une barre ne répète pas les pôles, mais le gabarit validé (« De {pole0} à {pole1} : … ») les répète. J'ai appliqué le gabarit tel quel.
- **L'élision manque** : on entend « De Égalité à Mérite », « De État à Privé », « De Indépendance à Ouverture ». C'est à revoir par UX.
- **Ordre visuel et ordre de lecture.** « Ses surprises › » est dessiné en haut à droite par la grille, mais VoiceOver le lit après la tête du proche, comme demandé.
- **Styles posés dans l'écran**, en attendant l'audit du défilement : la grille de l'en-tête, la rangée des gestes de page, la légende et l'allure de la surprise sans pari.
- **Les marges restent faibles** : 14 à 21 px sur les petits écrans. Un texte agrandi, ou trois distinctions et plus, font passer les paires sur deux pages : c'est le comportement prévu.
- **La réponse lente.** Une réponse réussie mais en retard ne touchait déjà que l'ancien écran, détaché, sans effet visible. Le test prend donc une réponse `introuvable` en retard : c'est le seul cas où la garde change ce qu'on voit.
- **« Rien n'est gardé »** est vérifié dans la page et dans le stockage du navigateur, pas dans la mémoire JavaScript. L'écran n'y garde que la réponse du soir.
- **`entree.test.ts` « le joueur inscrit »** échoue dans mes deux passes, comme avant le lot.

## Décisions touchées
- Aucune décision n'est modifiée.
- Appliquées : D-112, D-045 point 2 (sans nombre), D-066 point 1, et D-067 tel que précisé par délégation le 23 décembre.
- Appliquée aussi la condition 1 de Juridique, écrite dans le contrat.
- La partie 15.3 l'emporte sur la partie 9.3 pour les barres ; le lot M l'alignera.
