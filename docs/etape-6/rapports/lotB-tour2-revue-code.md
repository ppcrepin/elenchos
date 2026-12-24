<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot B, second tour : la revue de code

Relu : `ae0bfb3..7043d59`, sept commits, branche `lot-b-ecrans`.

## Verdict : OK avec corrections

Le code tient. Aucune régression trouvée, et aucune page de la fiche ne défile, même en dehors des tailles testées. Les corrections demandées portent sur les tests, sur une garde pour la fusion avec le lot A, et sur un écran qui défile encore (le Compte avec l'e-mail), dont la coupe revient à UX.

- Les sept constats de la première revue sont corrigés.
- Quatre tests n'attrapent pas ce qu'ils annoncent : j'ai retiré le code, ils passent encore. Le code retiré fonctionne ; c'est la preuve qui manque.
- Le Compte avec l'e-mail allumé défile toujours de 17 px sur l'iPhone SE, sans aucune erreur.

## Les vérifications, avec leurs chiffres

Tout a tourné sur `7043d59`, dans la copie.

| Vérification | Résultat |
|---|---|
| Types, les deux configurations | 0 et 0 |
| Contrôle | code 0 (« Contrôle : OK ») |
| Fabrication | code 0, 179 sur 179 |
| `revelation` | 24 sur 24 |
| `moi-entier` | 19 sur 19 |
| `cercle-vu` | 20 sur 20 |
| `compte` | 16 sur 16 |
| `moi` | 28 sur 28 |
| Garde-fou `sans-defilement` | 259 sur 259 |

- Aucun test lancé ne demandait de base : aucune n'a été démarrée.
- La suite entière du navigateur (22 fichiers) et le socle n'ont pas été relancés.

**Mes mesures, hors de la suite**

- **La fiche, balayée.** Deux fiches aux plafonds de C5 (avec et sans erratum), 5 largeurs (320 à 430) et 31 hauteurs (900 à 510 px), en changeant la taille de la fenêtre sans rouvrir la page : 944 pages lues, 0 défaut.
  - Chaque bloc apparaît une fois, entier, dans l'ordre.
  - Chaque page de plusieurs blocs garde au moins 23 px (le seuil du garde-fou, à 1 px près).
  - Aucun bloc seul ne défile, même en 320 × 510.
  - Le lien du scrutin n'est que sur la dernière page.
  - « (suite) » est en tête des pages qui commencent par la 2e, la 3e ou la 4e raison, et nulle part ailleurs (275 pages le portent).
  - Après chaque « Suivant › », la main est sur la première ligne.
  - Six pages au plus.
- **L'arrivée des polices.** Une police retardée de 1,2 s, 20 hauteurs en 393 de large : la fiche se recoupe et garde sa marge partout. Sans la remesure, 9 tailles sur 20 passent sous la marge, et 3 défilent.
- **La fiche cachée.** Cachée, passée de 393 × 1500 à 375 × 600, puis remontrée : elle se recoupe (2 blocs, 83 px libres). Sans `quandMesurable`, elle reste entière et défile de 787 px.
- **Le Compte**, sur l'iPhone SE et dans Chrome : voir plus bas. Les chiffres de l'auteur sont exacts.

## Les contre-épreuves

Chaque fois : le code cassé, les suites lancées, le code remis. La copie est revenue à `7043d59`, sans différence.

| Constat | Ce que j'ai cassé | Résultat |
|---|---|---|
| 1 | Le lien du scrutin sur toutes les pages | `revelation` : 10 échecs |
| 1 | Un seul bloc par page | `revelation` : 10 échecs |
| 1 | « (suite) » retiré | `revelation` : 1 échec (la fiche aux plafonds) |
| 2 et 3 | Marge à 0 | `revelation` : 6 échecs ; `moi-entier` : 2 ; garde-fou : 4 (scènes 71 et 71b) ; `cercle-vu` et `moi` : 0 |
| 4 | `garderLaMain` retiré du dessin | `revelation` : 1 échec (le test de la page 2) |
| 5 | `manqueDuCorps` sans le `null` | 1 échec dans chacune des trois suites |
| 6 | Rien à casser (une phrase du rapport) | Mesuré : une erreur de deux lignes dépasse le budget de 12 px sans défiler, invité comme créateur |
| 7 | `--corps-marge` à 8 px | Garde-fou : 65 échecs, tous des écrans qui s'améliorent (63 lignes à baisser, 1 à retirer). La scène 12b passe de 41 à 37 : la marge du Compte suit bien. Aucun test ne peut échouer sur ce constat tant que la marge reste à 12 px. |

**Quatre contre-épreuves n'ont rien fait échouer**

| Ce que j'ai cassé | Résultat |
|---|---|
| La remesure à l'arrivée des polices | `revelation` : 24 sur 24 |
| L'écoute de la fenêtre | Un seul échec, dans le test de l'écran caché, parce qu'il attend un redessin. Les tests qui changent la hauteur passent. |
| `quandMesurable` vidé | `revelation` 24 sur 24, `cercle-vu` 20 sur 20 ; seul `moi-entier` échoue |
| L'ancien message de 141 signes remis (texte et attente du test) | `compte` : 16 sur 16 |

## Les cinq points demandés sur la fiche

- **Aucun bloc coupé, ordre gardé** : oui (balayage, et deux contre-épreuves).
- **Le scrutin sur la dernière page** : oui.
- **La coupe refaite** : oui au changement de taille et à l'arrivée des polices. Le code est juste ; les tests ne le prouvent pas (constat B).
- **« (suite) »** : là où il faut, et seulement là. Le mot et la clé sont ceux d'UX. La règle est au point 1 d de D-117, pas au 1 c.
- **La main de VoiceOver** : sur la première ligne après une page tournée, un redessin ou une fenêtre changée. À l'ouverture de la fiche, elle tombe sur la page entière (constat F, ancien).

## `manqueDuCorps` qui rend `null`

- Il y a trois appelants, et les trois le traitent : la fiche (`ecrans/revelation.js`, 740 à 776), l'écran d'un proche (`ecrans/cercles.js`, 622 et 623), Moi (`ecrans/moi.js`, 465 à 469). Les types passent.
- Pas de boucle possible :
  - `quandMesurable` n'appelle la mesure qu'une fois, et seulement quand le corps a une hauteur ;
  - une mesure ainsi relancée ne peut plus recevoir `null` ;
  - quand deux mesures attendent le même corps (l'écran d'un proche en pose deux), la première redessine et la seconde s'arrête.
- Une fuite mineure existe (constat E).

## Le conflit voulu avec le lot A

- Fusion simulée avec la branche du lot A, sans rien écrire : un seul conflit, sur une ligne, celle de `.corps` dans `style.css`. Tout le reste fusionne seul.
- La consigne de l'auteur est juste : garder `var(--corps-marge)`, poser `--corps-marge: 8px`, prendre l'écart de 8 px.
- Deux façons de se tromper, dont une sans filet (constat D).

## Les constats

### A. Important, pour UX : le Compte avec l'e-mail défile encore sur l'iPhone SE

`jeu/public/ecrans/compte.js`, 456 à 480 ; `jeu/tests/navigateur/sans-defilement.test.ts`, ligne 626 (écart toléré de 41 px).

Ce constat ne vient pas de ce tour, mais D-112 n'y est pas tenu.

| Écran (375 × 667) | Contenu / visible | Défile de | Dépasse le budget de |
|---|---|---|---|
| iPhone SE, e-mail allumé, sans erreur | 664 / 647 | 17 px | 41 px |
| iPhone SE, e-mail allumé, erreur de deux lignes | 685 / 647 | 38 px | 62 px |
| iPhone SE, sans l'e-mail, erreur de deux lignes (invité et créateur) | 635 / 647 | 0 | 12 px |
| Chrome, e-mail allumé, erreur de deux lignes | 635 / 667 | 0 | reste 8 px |

- **D'où il vient** : le troisième bouton, « Recevoir un code par e-mail », ajoute 50 px (44 de bouton, 6 d'écart). Sans lui, l'écran n'avait que 9 px au-delà de sa marge.
- **Ce qu'il faut gagner** :
  - 17 px pour ne plus défiler sans erreur ;
  - 38 px pour ne plus défiler avec une erreur de deux lignes ;
  - 41 px pour tenir le budget ;
  - 62 px pour le tenir avec une erreur de deux lignes.
- **Où sont les pixels** (une ligne de texte fait 23 px) :
  - « Pourquoi Elenchos ? » prend 182 px : un titre, puis deux paragraphes de trois lignes. Une ligne de moins dans chaque paragraphe rend 46 px : cela couvre 17, 38 et 41. Le second paragraphe retiré rend 80 px : cela couvre tout. Le bloc derrière un lien rend davantage.
  - « Connecte-toi avec ton compte personnel, pas celui du travail ou de l'école. » tient sur deux lignes : sur une, 23 px.
  - La phrase d'entrée (« Pour que Thomas sache… ») : deux lignes, même gain.
  - « Tes proches te verront sous ce nom. » : 24 px avec son écart.
- **Hors des mots** : les deux lignes d'avis vides gardent 21 px chacune. Cette place a été décidée à la revue du garde-fou ; je n'y touche pas.
- Le choix des mots revient à UX. Une fois fait, la ligne 626 sort de la liste des écarts.

### B. Moyen : quatre tests ne prouvent pas ce qu'ils annoncent

`jeu/tests/navigateur/revelation.test.ts`, 536 à 543 et 654 à 675 ; `cercle-vu.test.ts`, 337 ; `compte.test.ts`, 179.

- **La fenêtre qui change** (536 à 543). Le test retire 60 px sur la dernière page, qui a plus de 83 px libres : il passe sans recoupe.
  - Correction : changer vers une taille qui impose une autre coupe (par exemple 393 × 852 vers 375 × 600), puis reparcourir les pages avec `verifierLaCoupe`.
- **Les polices.** Aucun test.
  - Correction : une police retardée par une route, la fiche ouverte pendant ce temps, puis la marge vérifiée. Ma sonde le fait avec `document.fonts.add` ; une feuille de style ajoutée dans la page est refusée par la politique de sécurité.
- **La fiche cachée** (667). La fenêtre passe de 852 à 850 px : rien n'a besoin d'être remesuré.
  - Correction : cachée, passer à une taille qui demande des pages ; remontrée, la fiche doit être en pages.
- **L'écran d'un proche caché** (`cercle-vu`, 337). Le test prouve « rien ne se coupe caché », pas « la mesure se refait ».
  - Correction : même forme, vers une hauteur où les huit paires ne tiennent plus.
- **Le refus d'un compte d'organisation** (`compte`, 179). Seul le texte est comparé.
  - Correction : sur l'iPhone SE (375 × 667, barre d'état de 20 px), vérifier que la ligne d'erreur fait deux lignes et que le corps ne défile pas. Ou une scène au garde-fou.

### C. Moyen : plus aucun test ne tient la marge de 24 px sur l'écran d'un proche

`jeu/tests/navigateur/cercle-vu.test.ts` ; `sans-defilement.test.ts` (aucune scène de cet écran).

- Marge à 0 : `cercle-vu` passe 20 sur 20. La première revue y comptait 2 échecs. L'écart date d'`ae0bfb3` (hors de ce tour, jamais relu), qui a changé les tailles et les attentes de ce test.
- Le garde-fou de la branche n'a aucune scène de l'écran d'un proche. Celles de l'auteur (66 à 68, 74 à 76) sont restées hors de la branche.
- Correction : un cas au ras du seuil dans `cercle-vu`, comme celui de la fiche en 375 × 680, ou les scènes de l'auteur versées au garde-fou.
- À côté : les trois scènes 77 de la fiche passent aussi avec une marge de 0, par le hasard des tailles. Ce n'est pas un défaut : `revelation` tient la marge (6 échecs).

### D. Mineur : la fusion avec le lot A a un piège sans filet

`jeu/public/style.css`, lignes 32, 56-57 et 311.

- Si la fusion prend la ligne du lot A telle quelle (`8px` en dur), la variable reste à 12 px. La zone de toucher d'« Effacer mes réponses » sort alors de 2 px du corps : c'est le défaut du constat 7, et aucun test ne le voit.
- Si elle garde `var(--corps-marge)` mais oublie la ligne 32, le resserrage du lot A est perdu. Là, le garde-fou devrait le voir.
- Correction :
  - une assertion au garde-fou : la marge basse calculée du corps égale `--corps-marge`, et le bas du dernier geste du Compte ne dépasse pas le bas du corps ;
  - une ligne de commentaire au-dessus de `.corps`, là où le conflit s'ouvrira.
- À prévoir : à 8 px, mesuré sur cette branche seule, 63 lignes de la liste des écarts baissent (de 8 px presque toutes) et 1 sort. Les plafonds sont à recaler après la fusion.

### E. Mineur : `quandMesurable` ne se défait pas si l'écran est remplacé pendant qu'il est caché

`jeu/public/composants.js`, 133 à 144.

- Un corps détaché ne change plus de taille : l'observateur n'est jamais rappelé, donc jamais défait. Chaque redessin caché en laisse un, avec son écran.
- Aucun chemin réel ne cache l'écran, sauf l'écran de secours (`app.js`, 426), qui ne revient pas.
- Sans `ResizeObserver`, la fonction ne fait rien, sans le dire. Sans objet sur les iPhone visés.
- Correction : garder le dernier observateur par écran et le défaire au dessin suivant. À défaut, l'écrire dans le commentaire.

### F. Mineur, ancien : à l'ouverture de la fiche, la main tombe sur la page entière

`jeu/public/ecrans/revelation.js`, ligne 168.

- Mesuré : `BODY` à l'ouverture. L'auteur le signale. Le souhait « titre » est consommé par l'écran de chargement.
- Correction d'une ligne, possible depuis ce tour : reposer `memoire.focus = 'titre'` dans le `then` de `chargerFiche`, avant `g.rendre()`. `poserLeFocus` attend déjà le dernier dessin de la fiche.

### G. Notes

- `revelation.test.ts`, ligne 618 : `startsWith(…) || includes(…)`. Le premier terme ne sert à rien.
- Le rapport dit « 6 tests sur 22 » avec la marge à 0. C'est 6 sur 24 : cinq tests de la fiche, et « la croix ramène à Aujourd'hui », qui passe par elle.
- D-117, point 1 d : « Avant la révélation, la fiche tient déjà : elle ne change pas. » Le code la mettrait aussi en pages avant 18h si elle ne tenait pas. C'est conforme à D-112 et sans effet aux tailles mesurées. À dire à Cohérence.
- L'étiquette « Les quatre raisons (suite) » est mise en capitales par le style. À écouter sur un vrai iPhone ; l'auteur le dit déjà.
- Si le joueur a déplacé le curseur de VoiceOver sans toucher, un redessin le ramène à la première ligne de la page. Même limite que pour les titres ailleurs dans le jeu.

## Ce qui n'a pas été vérifié

- WebKit, un vrai iPhone, VoiceOver réel : tout est mesuré dans Chromium.
- Le texte agrandi.
- Le vrai retour de Google dans Chrome : j'ai écrit le message dans la ligne d'erreur du corps, comme l'auteur.
- Les 19 scènes que l'auteur garde hors de la branche.
- Une autre suite de tests, qui n'est pas la mienne, tournait sur la machine pendant mes mesures. Je n'y ai pas touché ; mes passes sont toutes vertes malgré elle.

## Ménage

- La copie est à `7043d59`, sans différence. Mes quatre scripts de mesure, posés un temps dans le dossier des tests de la copie, sont effacés.
- Aucun commit, aucune base, aucun processus détaché.
- Aucun dossier `a-ne-pas-ouvrir` ouvert ; aucune recherche sous `jeu/textes/`, sous `docs/essai/`, ni sur `docs/` en entier.

## Migration : non
