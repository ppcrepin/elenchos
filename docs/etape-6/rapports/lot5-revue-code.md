# Revue de code : lot 5, le cercle vu (écrans)

*Recopié par l'orchestrateur.*

Commit relu : `3e8ff9a`, branche `worktree-agent-a7496dfa85d71fd06`. Rien n'a été modifié, commité ni poussé. La copie détachée et la base jetable sont retirées.

## Verdict

**OK avec corrections.**

- Je n'ai trouvé aucune fuite côté écran. L'écran ne montre que ce que le serveur envoie, et il oublie tout au changement de session.
- Aucune page ne défile, à aucune des six tailles mesurées.
- Trois points sont à corriger avant la fusion : les mots (constat 2), la lecture des barres par VoiceOver (constat 3) et deux défauts de la pagination (constats 4 et 5).
- La mesure du lot en 375 × 667 oublie la barre d'état (constat 1).

## Ce qui a tourné

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` | OK |
| `tsc -p tsconfig.interface.json` | OK |
| `npm run -s controle` | OK |
| `npm run -s build` | OK, 179 tests passent |
| Tests d'interface | 42 passent |
| Tests du lot avec `cercles.test.ts` et `barre-onglets.test.ts` | 27 passent |
| Toute la suite navigateur, avec la base jetable (port 54998) | 296 passent sur 297, 1 échoue (`entree.test.ts`, « le joueur inscrit ») |
| Le test en échec, rejoué seul | Intermittent avec ou sans le lot : 3 échecs sur 4 avec, 2 sur 4 sans |
| Mes mesures de défilement, six tailles, cinq écrans | Défilement 0 partout |
| Contre-épreuves : 3 rejouées, 6 inventées | 3 inventées ne font échouer aucun test (constat 8) |

Les sorties sont dans le scratchpad de la session (`revue-lot5/`) : `mesures.txt`, `bords.txt`, `aria.txt`, `contre-epreuves.txt`, `nav-tout-avec-base.txt`, `planche.png`.

## Les constats

Les lignes citées sont celles de `jeu/public/ecrans/cercles.js`, sauf mention.

**1. Moyenne. La mesure en 375 × 667 oublie la barre d'état.**
- **Vu.** En 375 × 667 plein écran, le portrait d'un proche tient avec 11 px de marge. Sur un vrai iPhone SE, la barre d'état prend 20 points : en 375 × 647, les huit paires passent sur deux pages, 6 puis 2. Même résultat en 360 × 640, une fenêtre de Chrome sur un petit Android.
- **Conséquence.** Rien ne défile, donc la règle tient. Mais « les huit paires tiennent ensemble dès 375 × 667 » est faux sur l'appareil. Le test qui l'affirme (`cercle-vu.test.ts`, lignes 369 à 372) ne passe que parce que Playwright n'a pas de zone sûre.
- **Correction.** Mesurer aussi en 375 × 647. Puis choisir : gagner une dizaine de points sur l'en-tête pour que les huit tiennent, ou assumer les deux pages et le dire à UX.

**2. Moyenne. Les mots divergent de `mots-jeu-entier.md`.** La liste exacte est à la question 3.

**3. Moyenne. `cercle.netsLus` ne se règle pas en changeant le mot seul.**
- **Vu.** `barre()` (ligne 486) lit `t(M.cercle.netsLus)` sans rien remplir. Le mot proposé est un gabarit : « De {pole0} à {pole1} : {groupes}. ».
- **Conséquence.** Si le lot M remplace seulement la valeur, VoiceOver lira le gabarit brut.
- **Correction.** Ajouter les clés `cercle.netsVers` et `cercle.netsEntre`, et remplir le gabarit dans `barre()`, comme le demande la partie 15.2 du fichier des mots. Ajouter un test de l'étiquette lue.

**4. Moyenne. Le bouton de la page d'avant ne ramène pas « exactement » à la page d'avant.**
- **Vu.** Avec six surprises courtes puis huit longues, la page 1 montre six lignes. La page 2 réduit `parPage` à trois. Au retour, la page 1 ne montre plus que les lignes 1 à 3. Les lignes 4 à 6 ne reviennent qu'en retouchant « Suivant ».
- **Cause.** `avant` (ligne 522) garde le début de chaque page, pas sa fin, et `parPage` ne fait que baisser.
- **Correction.** Garder la tranche entière de chaque page passée (début et fin), ou remesurer chaque page à partir de `PAR_PAGE`.
- À l'aller, aucune ligne n'est perdue ni répétée : 14 sur 14.

**5. Moyenne à basse. Une relecture sans surprise, depuis la page 2 des surprises, montre un portrait tronqué.**
- **Vu.** Après un retour au premier plan où le serveur n'envoie plus de surprise, l'écran montre le portrait avec les seules paires 6 à 8, et les deux boutons de pages.
- **Cause.** `dessinerProche` (ligne 671) retombe sur le portrait en gardant le `debut` et le `avant` des surprises.
- **Correction.** Dans ce cas, revenir au portrait avec `debut: 0` et `avant: []`. Le cas est rare, par exemple un texte retiré après coup.

**6. Basse. La page n'est pas remesurée quand la fenêtre change de hauteur.**
- **Vu.** Titres passés en 393 × 852, puis fenêtre réduite à 600 : le corps défile de 223 px. `tenirDansLEcran` ne mesure qu'au dessin et quand les polices sont prêtes.
- **Qui est touché.** L'iPad (rotation, écran partagé) et Chrome sur Android.
- **Correction.** Écouter `resize`, remettre `parPage` à `PAR_PAGE` et redessiner.

**7. Basse. L'écran fait confiance au serveur pour Le Pas de Côté d'un ancien membre.**
- **Vu.** Si le serveur envoie `pas_de_cote` avec `anciensMembres: 1`, l'écran écrit « Pas de Côté : Hugo, un ancien membre » (`ligneDeTitre`, ligne 757). D-066 point 1 l'interdit.
- **Correction.** Ignorer `anciensMembres` pour ce badge côté écran, avec un test. La vraie garde reste au lot 4.

**8. Basse. Trois contre-épreuves inventées ne font échouer aucun test.**
- La page d'avant revient toujours au début : le test ne fait que deux pages de surprises, donc « la page d'avant » est toujours la première.
- Le lien « Ses surprises » s'affiche sans surprise : aucun test ne couvre un proche sans surprise.
- Une réponse tardive n'est plus écartée dans `chargerProche` : aucun test. Le code est juste, je l'ai vérifié à la main.
- **Correction.** Trois tests à ajouter : une liste de trois pages aux lignes inégales, un proche sans surprise, une réponse lente.

**9. Basse. `CONTRAT.md` 2.10 et `contrat.ts` (ligne 609) disent encore « deux, puis Voir tout ».**
- Le lot a retiré « Voir tout ». La reformulation proposée par l'auteur est à porter par le lot 0, avec Cohérence.

**10. Information, hors du lot.**
- `TAILLES.iphoneSE` vaut bien 320 × 568 (vérifié dans Playwright). Le commentaire de `harnais.ts` (ligne 56) est faux.
- Le test « le joueur inscrit » est fragile : son faux serveur ne sert pas `GET /api/rejoindre`. L'écran « rejoindre » n'existe donc que le temps d'une réponse, et le test le rate souvent. L'auteur a raison : ce n'est pas le lot.

## Les six questions

### 1. La règle

Côté écran, oui. Le fond de la règle se joue au serveur (lot 4), que ce commit ne contient pas.

- **Ses surprises.** L'écran affiche la liste du serveur telle quelle, sans rien y ajouter. Le lien n'apparaît que s'il y en a. Aucun chiffre, aucun compte, ni ta réponse à côté de la sienne. Le tri « seulement celles où tu t'es trompé sur lui » est fait par le serveur : je n'ai pas pu le vérifier.
- **Ses curseurs.** La marque du proche suit le seul `net` du serveur : point creux s'il est net, hachures s'il est flou. La lecture de VoiceOver dit la même chose que l'œil. Sur les barres, seuls les nets ont une initiale ; une mutation qui y ajoute les flous fait échouer un test.
- **Un ancien membre.** `tuPensais: null` donne le mot réservé, jamais un pseudo (mutation attrapée). Les titres passés n'ont que les pseudos des présents et un nombre d'anciens. Deux réserves : le constat 7, et le nombre lui-même, que la partie 15 des mots remplace par « plusieurs anciens membres ».
- **La session.** `oublierLeCercle` efface le sous-écran. Une mutation qui l'empêche fait échouer deux tests. Une réponse tardive pour un proche ne touche pas l'écran d'un autre (essai 7 de `bords.txt`).
- **La mesure.** L'écran d'un proche n'envoie pas `cercle_pendant_deviner`. Le Cercle l'envoie déjà, et le serveur compte une fois par manche : rien à corriger.

### 2. Aucune page ne défile

- **Ce que les tests mesurent.** Les trois tests de hauteur du lot passent par l'option `ecran`, à densité 1 : ce sont de vrais 375 × 667, 393 × 852 et 360 × 780. Ils ne se servent pas de `TAILLES.iphoneSE`. Les sept autres tests tournent à la taille par défaut, 393 × 659.
- **Mes mesures.** Défilement du corps et de la page : 0 partout.

| Taille | Portrait (8 paires) | Surprises (9) | Barres (8) | Titres passés (18) |
|---|---|---|---|---|
| 375 × 667 | 8 | 5, 4 | 4, 4 | 5, 5, 5, 3 |
| 393 × 852 | 8 | 7, 2 | 6, 2 | 8, 7, 3 |
| 375 × 647 (barre d'état retirée) | 6, 2 | 5, 4 | 4, 4 | 5, 4, 4, 4, 1 |
| 393 × 759 (zones sûres retirées) | 8 | 6, 3 | 5, 3 | 7, 6, 5 |
| 360 × 640 | 6, 2 | 5, 4 | 4, 4 | 5, 4, 4, 4, 1 |
| 320 × 568 | 5, 3 | 3, 3, 3 | 3, 3, 2 | 3, puis 2 par page |

- **Boucler.** Non. Chaque mesure retire une ligne et s'arrête à une : douze redessins au plus.
- **Sauter une ligne.** À l'aller, non. Au retour, oui (constat 4).
- **Page vide.** Non pour les listes : le début est ramené dans la liste. Deux cas voisins : le portrait tronqué du constat 5, et un écran des titres réduit à son titre si le serveur dit qu'il y en a sans en envoyer.
- **Une ligne très haute** (dix titulaires, 320 de large) : une semaine par page, sans défilement.

### 3. Les mots

`mots-jeu-entier.md` a reçu une partie 15 pendant ma revue (commit `0f6730d`), écrite pour ce lot. Son statut est « proposé, à relire par le Vérificateur », pas « validé ».

**Les corrections.**

| Clé du lot | Aujourd'hui | À mettre |
|---|---|---|
| `cercle.titresPasses` | « Titres des semaines passées → » | « Titres des semaines passées › » |
| `cercle.versOuChacun` | « Où chacun se place → » | « Où chacun se place › » |
| `proche.versSurprises` | « Ses surprises → » | « Ses surprises › » |
| Page suivante, surprises et titres passés | « Suivant » | « Plus anciennes › » (`COMMUN.pages.plusAnciennes`, à créer par le gardien de `commun.js`) |
| Page suivante, barres | « Suivant » | « Suivant › » |
| `pages.precedente` | `A_ECRIRE` | « ← Retour », de préférence par `COMMUN.boutons.retour` |
| Boutons de pages | Deux boutons, l'un grisé | Sur la première page, la suite seule ; sur la dernière, « ← Retour » seul ; deux liens sur une rangée |
| Après une page tournée | VoiceOver sur le titre | VoiceOver sur la première ligne de la page |

**À trancher par UX** (la partie 15.3 les laisse ouverts) :
- `proche.surprise` : la virgule de la maquette, ou « {titre} : {reponse} » avec « · » ;
- « cette semaine » après un badge aussi, ou après un titre seulement ;
- la partie 9.3 garde trois barres sur Le Cercle, puis « … et {n} autres tensions, toujours dans le même ordre › ». Le lot les retire toutes, et la partie 15.3 l'accepte. Les deux parties se contredisent ;
- les pages des paires, sur petit écran : aucun mot ne les prévoit.

Les tests suivront : « Suivant » et « → » y sont écrits en dur.

**Les sept `A_ECRIRE`.** La partie 15 les couvre tous. Avant elle, les parties 2, 5 et 9.1 en couvraient six : il manquait `netsLus`.

| Clé | Mot proposé |
|---|---|
| `cercle.netsLus` | « De {pole0} à {pole1} : {groupes}. », avec deux clés de plus et du code (constat 3) |
| `proche.paireLue` | « {nom} : toi, {toi} ; {pseudo}, {lui}. » ; le code le remplit déjà |
| `proche.tuPensaisAncien` | « Tu pensais à un ancien membre » |
| `titresPasses.courts.sans_faute` | « Sans-Faute » |
| `titresPasses.courts.pas_de_cote` | « Pas de Côté » |
| `titresPasses.anciens` | « plusieurs anciens membres », sans nombre ; remplace « {n} anciens membres » |
| `pages.precedente` | « ← Retour » |

### 4. L'accessibilité

- **L'ordre.** Sensé sur les cinq écrans (`aria.txt`). Le titre prend la main à l'ouverture et à chaque page tournée.
- **Trois réserves.**
  - Sur l'écran d'un proche, « Ses surprises » est placé avant le titre : qui lit vers l'avant depuis le titre ne le rencontre pas. À placer après la tête du proche dans l'ordre de lecture.
  - Le bouton grisé de la page d'avant est lu « estompé » sur la première page (voir la question 3).
  - Les barres et les paires liront `A_ECRIRE` tant que les mots ne sont pas posés.
- **`aria-pressed`.** Le retirer est juste : ici le visage ouvre un écran, il ne se coche pas, et VoiceOver le dirait « non sélectionné ». Retirer `aria-label` l'est aussi : le nom lu devient « Hugo Le Devin », ce qui est écrit. Le retrait se fait après coup sur un composant partagé. Une option dans `composants.js` serait plus sûre, à voir à l'intégration.

### 5. Les erreurs

- **Un proche parti.** Juste. Un départ ne s'annonce pas, et Le Cercle relu ne montre plus son visage. Le focus revient sur le titre.
- **Un serveur qui ne sert pas la route.** Acceptable seulement en transition. Toucher un visage fait un éclair de l'écran, puis un retour muet : un geste mort. C'est l'état du vrai serveur à ce commit (`/api/proche` répond `introuvable`, `barres: []`, `titresPasses: false`). Le lot 5 ne doit donc pas arriver en ligne avant le lot 4, comme le plan le prévoit.
- **Sans réseau.** La phrase « injoignable » s'affiche et l'écran garde ce qu'il montrait.

### 6. Les contre-épreuves

**Rejouées, toutes confirmées.**
- Sans les pages : 4 tests échouent.
- Sans le `z-index` du point creux : 1 échoue.
- Sans les lignes d'initiales : 1 échoue.

**Inventées.**

| Mutation | Résultat |
|---|---|
| Le sous-écran n'est pas oublié au changement de session | Attrapée, 2 tests |
| « un ancien membre » remplacé par un pseudo | Attrapée |
| Les initiales des flous sur la barre | Attrapée |
| La page d'avant revient au début | Aucun test n'échoue |
| « Ses surprises » affiché sans surprise | Aucun test n'échoue |
| Une réponse tardive non écartée | Aucun test n'échoue |

## Mes limites

- **Le serveur.** Ce commit ne sert ni `/api/proche` ni `/api/cercle/titres`. La question 1 n'est vérifiée que côté écran, contre un faux serveur. Les tests « contre le vrai serveur » passent, mais ne traversent aucun écran du lot.
- **Chromium seulement.** Ni WebKit, ni vrai iPhone, ni vrai VoiceOver : l'ordre de lecture vient de l'arbre d'accessibilité de Chromium.
- **La barre d'état** est simulée en retirant 20 points de hauteur, pas par une vraie zone sûre.
- **Les mots** ont changé pendant la revue, et leur fichier n'est pas encore relu par le Vérificateur.
- **Le dessin** (légende, lignes d'initiales, hachures sur bande) n'est pas jugé ici : c'est à la Direction artistique. La planche est dans `planche.png`.
- **Le dossier interdit.** Ma copie de travail pour les contre-épreuves contenait `jeu/textes/a-ne-pas-ouvrir/`, comme toute copie du dépôt. Je ne l'ai pas ouvert, et la copie est effacée. `controle` l'a lu, comme il le fait toujours.
- **Le dépôt a avancé pendant la revue** (`HEAD` est passé à `72f6653`), par d'autres que moi.
