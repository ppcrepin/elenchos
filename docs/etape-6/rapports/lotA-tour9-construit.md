# Lot A, neuvième tour : ce qui est construit

*Recopié par l'orchestrateur, d'après le rapport du lot A du 24 décembre 2026. Travaux en cours, non relus.*

Ce tour part de `72e7feb` et ajoute trois commits, un par sujet. Rien n'est poussé, fusionné ni réécrit.

## Les commits

| Commit | Sujet | Point de la revue |
|---|---|---|
| `f213242` | Un test garde la remise à zéro du compte des relectures | constat 1 |
| `4baec79` | Le commentaire du compte des relectures dit quand il ne repart pas | remarque 1 |
| `86fca95` | Deux tests de la borne : une 429 au milieu, et « Réessayer » touché deux fois | remarque 5 |

Les fichiers touchés :
- `ecrans/aujourdhui.js`, pour un commentaire seul : aucun code du jeu ne change ;
- le fichier de test de l'attente d'Aujourd'hui.

Ni `app.js`, ni aucun des cinq fichiers de la liste des fichiers partagés, ni `entree.js`, ni les textes, ni le serveur. Aucun mot nouveau.

## Ce qui a été fait

**Constat 1 : la remise à zéro du compte n'avait pas de test.**
- Deux tests, et non un : le compte repart de zéro à deux endroits de `ranger`, à la réponse normale et à la coupure. Chaque test garde une ligne.
- **Le déroulé.** Aujourd'hui est refusé une fois, puis servi (l'attente) ou coupé (la panne du serveur muet) : deux demandes de chaque. Le réseau revient, et Aujourd'hui est refusé sans fin : exactement trois demandes de plus, puis la panne, la main sur son titre.
- **Le seuil.** Avec deux demandes au lieu de trois, le compte n'est pas reparti de zéro.

**Remarque 1 : le commentaire de `relectures`.** Il dit maintenant que le compte ne repart pas quand l'état relu mène ailleurs : l'accueil après une session échue, un autre onglet, un autre écran. Il repart à la réponse suivante d'Aujourd'hui qui n'est pas un refus. Avec un serveur cohérent, cela ne change rien.

**Remarque 5 : deux tests.**
- **Une 429 au milieu de la boucle.**
  - Un refus, puis une 429 : deux demandes de chaque, et aucune relecture après la 429.
  - L'écran dit « Trop de demandes… », la main sur ce titre.
  - Puis « Réessayer », le serveur refusant sans fin : exactement trois demandes de plus, puis la panne du serveur muet. Le compte est bien reparti de zéro.
- **« Réessayer » touché deux fois dans la même tâche.**
  - Le second toucher arrive avant que l'écran ne grise le bouton.
  - Quatre demandes de plus de chaque : deux lectures, puis les deux relectures d'un seul compte, partagé. Puis la panne.
- Les sept tests de la borne ont passé cinq fois de suite, seuls.

**Le choix confirmé.** Quand la borne est atteinte, la panne remplace la copie de l'écran du jour, et le choix du joueur reste dans la mémoire de Répondre. Rien n'est changé dans le code pour ce point.

## Les contre-épreuves

Six, de c252 à c257. Chacune défait une partie de ce que les tests gardent, une à la fois, puis le fichier est rendu. Toutes sont prises.

| Contre-épreuve | Ce qui est défait | Résultat |
|---|---|---|
| c252 | Les deux remises à zéro de `ranger` (lignes 90 et 94) | les deux tests du constat 1 tombent : 2 demandes de plus au lieu de 3 |
| c253 | La seule remise de la réponse normale (ligne 94) | le test « servi » tombe ; « coupé » passe |
| c254 | La seule remise de la coupure (ligne 90) | le test « coupé » tombe ; « servi » passe |
| c255 | La 429 comptée comme un refus | le test de la 429 tombe : 4 demandes au lieu de 2, puisque l'état est relu après elle |
| c256 | Chaque toucher de « Réessayer » ajoute deux relectures au lieu de remettre le compte à zéro | les deux tests tombent : 9 demandes au lieu de 7, et 7 au lieu de 5 |
| c257 | Ni « Réessayer » ni la 429 ne remettent le compte à zéro | les deux tests tombent : 5 au lieu de 7, et 4 au lieu de 5 |

Une seule remise retirée, celle de « Réessayer » ou celle de la 429, ne fait pas tomber le test de la 429 : l'autre suffit à remettre le compte à zéro. C'est pourquoi c257 retire les deux.

## Les vérifications, après le dernier commit (`86fca95`)

| Vérification | Résultat |
|---|---|
| Types, les deux configurations | code 0, code 0 |
| Contrôle, sortie dans un fichier, code lu | code 0, « Contrôle : OK » |
| Construction | code 0, 179 sur 179 |
| Interface | 42 sur 42 |
| Règles | 105 sur 105 |
| Socle, avec la base | 655 sur 655 (106 s) |
| Navigateur, part 1 (5 fichiers) | 167 sur 167 (258 s) |
| Navigateur, part 2 (8 fichiers) | 157 sur 157 (115 s) |
| Navigateur, part 3 (8 fichiers) | 158 sur 158 (233 s) |

- Total : 1284 tests, soit 1280 et les 4 nouveaux. Aucun n'est sauté ni annulé, et tous passent au premier passage.
- Chaque part a tourné au premier plan, en moins de dix minutes.
- La base d'essai sur le port 55108 a été créée pour ces vérifications. Elle ne contenait que des joueurs inventés. Elle a été arrêtée et effacée.

## La note de fusion, corrigée (remarque 4)

Le rapport du huitième tour disait qu'il fallait garder `abonner`, `abonnerLeNavigateur` et `chargerAujourdhui` du lot A. C'était se tromper de danger : le lot 7 écrans n'a pas touché ces fonctions, et git les prend seul. Elles ne partent que si quelqu'un prend leur fichier entier.

Les vrais pièges ont été trouvés par la revue, en essayant la fusion fichier par fichier, sans rien écrire chez le lot 7 écrans. J'en ai relu les points principaux dans leur copie (à `b2d94b1`), sans y écrire.

**La liste, pour l'intégration :**

1. **`app.js`, trois conflits.**
   - Les deux déclarations côte à côte, `dernierEcran` (lot A) et `titrePose` (lot 7 écrans) : garder les deux.
   - `rendre`, en deux morceaux : la règle des feuilles, des choix et de l'ouvreur du lot A, contre « le titre une fois par écran » du lot 7 écrans. À fusionner à la main.
   - `actualiser` fusionne seul, avec leur garde de l'état plus ancien. À relire quand même : la boucle bornée l'appelle en cascade.
2. **`ecrans/aujourdhui.js`, trois conflits.**
   - L'en-tête et la ligne d'import : prendre l'union (`btn1, ecran, h, repere, titre`).
   - **`ongletAujourdhui`, le piège principal.** Le lot 7 écrans y a déplacé l'appel à `ecranDuDefiOuvert`, avec un troisième argument. Prendre le côté du lot A tel quel supprime cet appel, et le défi ouvert ne s'afficherait plus. L'ordre à écrire :
     - leurs lignes `aJour` et `ecranDuDefiOuvert(vue, g, …)` ;
     - puis la panne du lot A, avec le quatrième argument de `avecLaLigneDuDefi` (`false`) ;
     - puis l'écran vide du lot A (`enChargement`) ;
     - puis le provisoire.
3. **Le faux serveur d'`entree.test.ts`, cinq conflits.** Le lot 7 écrans sert déjà Rejoindre dans le sien, avec deux cas de plus (déjà rejoint, défi arrêté), et attend déjà l'écran chargé. Garder leur route et retirer celle du lot A. Deux `case` du même nom ne font aucune erreur : le premier gagne, sans rien dire.
4. **`prendreAvisDuRetour`** existe chez eux. Le crochet posé par le lot A dans `aujourdhui.js` se met donc à servir à la fusion. Personne n'a joué les deux ensemble.
5. **Leur `direLaPhrase`** appelle `oublierAujourdhui`. Elle efface la panne posée par la borne, mais pas le compte des relectures, qui vit hors de cette mémoire. L'onglet passe à l'écran vide, puis redemande. C'est cohérent, mais non joué.
6. **Leurs tests de l'écran vide** (`defi-arrete-lien.test.ts`) attendent toujours un écran vide qui reste. Il faut les réécrire sur l'écran de panne, et le dire au porteur, puisque la limite qu'on lui a dite change.
7. **Conflits hors de ce tour** : `compte.js` (2), `entree.js` (6), `reglages.test.ts` (2), `style.css` (1).
8. **Deux remarques de la revue du huitième tour, qui vont aussi à UX.**
   - **Remarque 2.** Après « Réessayer », si la panne reste, la main est sur la page. La cause est la même qu'à la remarque 2 du septième tour : tout toucher éteint `titreTenu`. Tous les écrans à « Réessayer » sont dans ce cas.
   - **Remarque 3.** Un état relu pendant le geste du message de 18h fait prendre la main une fois, puis la main tombe sur la page, et l'abonnement part deux fois. Les deux existaient avant le huitième tour. Sur iPhone, la fenêtre d'accord ne déclenche pas cette relecture.

## Migration : non

Ce tour ne touche ni le code du serveur ni aucun fichier de base.

## Non fait, comme demandé

Les remarques 2 et 3 de la revue du huitième tour vont à UX et à la liste de l'intégration (point 8 plus haut).

## Ce qui n'a pas été vérifié

- **Les appareils.** Aucun vrai iPhone, aucun vrai Android, aucune passe WebKit. VoiceOver n'est jamais entendu.
- **Le vrai serveur.** La borne n'est jouée que contre un faux serveur, jamais dans une vraie course, par exemple à 18h.
- **Le double « Réessayer »** est joué par deux clics synthétiques dans la même tâche. Un vrai double toucher au doigt n'est pas joué.
- **La fusion avec le lot 7 écrans** n'est pas faite. La liste plus haut vient de l'essai de la revue ; je n'en ai relu que les points principaux.
