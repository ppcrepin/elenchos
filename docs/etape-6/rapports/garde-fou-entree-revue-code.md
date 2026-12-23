<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Revue de code : le garde-fou de D-112 et le test de l'entrée

## Verdicts

- **A, le garde-fou (`c8bfd78`) : OK avec corrections.** Il tourne, il est stable et ses mesures sont reproductibles. Mais un écran qui défile peut passer (constat 1, reproduit), et rien n'empêche `ECARTS_CONNUS` de grossir (constat 2, reproduit).
- **B, le test de l'entrée (`d1ca7ec`, `a951261`) : OK avec corrections, mineures.** La cause est la bonne, la correction du code est juste et ne perd aucun lien utile. Il reste deux écarts du faux serveur et un chemin sans test.

## Ce qui a tourné

Deux copies détachées sous `/tmp`, retirées à la fin. La machine était chargée par d'autres travaux (charge de 10 à 16 sur 4 cœurs).

| Vérification | A (`c8bfd78`) | B (`a951261`) |
|---|---|---|
| `tsc -p tsconfig.json` | OK | OK |
| `tsc -p tsconfig.interface.json` | OK | OK |
| `npm run -s controle` | « Contrôle : OK » | « Contrôle : OK » |
| `npm run -s build` | 179 sur 179 | 179 sur 179 |
| Le garde-fou seul, 2 passages | 212 sur 212 deux fois, en 88 s et 95 s ; 206 mesures identiques | non lancé |
| Toute la suite navigateur, base jetable, port 55003 | 497 sur 498 en 446 s ; le seul échec est le test de l'entrée que B corrige | non lancée |
| `entree.test.ts` | voir la ligne du dessus | 25 sur 25 |
| `compte.test.ts` | passe, dans la suite | 16 sur 16 |
| `porte-web.test.ts` | passe, dans la suite, test neuf compris | 38 sur 38 |
| Le test du joueur inscrit, seul, 10 fois | non lancé | 10 sur 10 |

Contre-épreuves :

| Contre-épreuve | Résultat |
|---|---|
| A, rejouée : la ligne `30-deviner`, iPhone SE, retirée | échoue et nomme l'écran : « dépasse son budget de 237 px et n'est pas dans ECARTS_CONNUS » |
| A, rejouée : la même ligne baissée à 200, plus une ligne en trop pour `26-attente` | échoue deux fois : « ECARTS_CONNUS en permet 200 » et « tient désormais son budget (115 px de reste) : retire sa ligne » |
| A, inventée : la même ligne gonflée de 237 à 900 | **passe** (constat 2) |
| A, inventée : un écran qui défile sans que sa hauteur de mise en page change | **le jugement ne dit rien** (constat 1) |
| A, pour la question 5 : la règle du bloc A (`.avis-ligne:empty` sortie du flux) injectée partout | 8 échecs, dont les deux cas de la marge (29 et 50 px pris pour 24) |
| B : sans `g.oublierLien()` | le test échoue, il attend Aujourd'hui pendant 10 s |
| B : le test et le code de la base `eafe6a2`, 4 fois | 3 échecs sur 4, toujours sur l'écran « rejoindre » |
| B, inventée : un obstacle (trois cercles), puis « Continuer » | avec la correction : lien ouvert 1 fois, Aujourd'hui, la ligne « Défi de Thomas à finir › » est là. Sans : même arrivée, lien ouvert 2 fois |

## Constats

### A

1. **Important. Un écran qui défile peut passer le garde-fou.** Lieu : `jeu/tests/navigateur/sans-defilement.test.ts`, fonctions `juger` et `accordDeLaRegle`.
   - `juger` ne regarde que `contenu`, la hauteur de mise en page. Il ne regarde jamais `cache`, la hauteur qui défile vraiment.
   - `accordDeLaRegle` vérifie que la règle de `verifier-ecran.js` et la mesure disent la même chose, pas qu'elles ne disent rien.
   - Reproduit sur `26-attente`, iPhone SE, avec `position: relative; top: 300px` sur le dernier élément du corps. L'écran défile de 149 px et la règle le dit, mais `juger` rend une liste vide.
   - Même trou pour un élément en position absolue, un `transform`, ou un contenu qui sort d'une boîte à hauteur fixe.
   - Sur les 206 mesures d'aujourd'hui, `cache` et `contenu − visible` sont d'accord partout. Le trou n'est donc pas ouvert aujourd'hui.
   - Correction : dans `juger`, un écran hors liste avec `cache > 1` est un défaut. Pour un écran listé, comparer `max(contenu − visible, cache) + MARGE` à sa ligne.

2. **Important. `ECARTS_CONNUS` peut grossir.** Lieu : même fichier.
   - Une ligne gonflée de 237 à 900 px passe. Une ligne neuve passe de la même façon, d'après le code de `juger` ; je ne l'ai pas rejouée.
   - Un écran qui rétrécit sans tenir garde son ancienne ligne, donc il peut regrossir jusqu'à elle. L'auteur le dit dans ses limites.
   - Correction, en deux parts :
     - un cliquet : échec si la mesure est sous la ligne de plus de 1 px, avec « baisse ta ligne à n » ;
     - deux plafonds écrits dans le test (67 lignes, et la somme des px), à baisser à chaque retrait. Aucun test ne peut interdire un ajout sans lire l'historique ; les plafonds le rendent au moins visible à la relecture.

3. **Moyen. Trois états qui défilent en 375 × 667 sont hors du garde-fou.** Le rapport de l'auteur les cite : Moi à huit curseurs (31 px), Compte « Code envoyé à … » (39 px), un état plus avancé du miroir (18 px). Le garde-fou est vert alors qu'ils défilent. Correction : trois scènes et leurs lignes, comme inventaire de départ.

4. **Mineur. `valideeParLePorteur: false` n'est lu par aucun code.** Une exception non validée dispense déjà ses écrans (`03-defi-droits`, `73-droits`). Correction : au moins un diagnostic du test qui nomme les exceptions non validées.

5. **Mineur. Fichier laissé à la racine de la machine.** `/porte-web-final.txt` (102 octets, 20h52) existe toujours. Je n'y ai pas touché.

6. **Note. La marge de 24 px ne tient qu'à 3 px près.** « Pas encore envoyé », sur deux lignes, prend 21 px. Un message de trois lignes en prendrait 42. Le cas n'est joué que sur l'iPhone SE ; ma variante dans Chrome à 375 passe aussi (0 et 21 px), et le relevé en 360 donne les mêmes chiffres.

### B

7. **Mineur. Le faux serveur s'écarte du vrai sur deux points, sans effet sur le chemin testé.** Lieu : `jeu/tests/navigateur/entree.test.ts`, fonction `serveur`.
   - `etat().defi` vaut toujours `null`. Le vrai serveur rend le défi en cours d'un compte, de sa première réponse jusqu'à Rejoindre.
   - `POST /api/lien` rend le lien ouvert jusqu'à Rejoindre. Le vrai rend `entree_en_cours` dès la première réponse (`src/serveur/routes/entree.ts`, ligne 376).
   - Correction : les deux lignes, que j'ai essayées dans ma contre-épreuve de l'obstacle.

8. **Mineur. Le chemin de l'obstacle n'a pas de test.** « Continuer » sur trois cercles ou cercle complet appelle `finirRejoindre` sans `POST`. Ma contre-épreuve passe ; elle peut devenir un test permanent.

9. **Infime. `g.oublierLien()` oublie le lien présent, quel qu'il soit.** Un second lien arrivé pendant que `POST /api/rejoindre` est en vol serait perdu. La fenêtre est de quelques millisecondes ; le joueur retouche son lien. Rien à corriger maintenant.

## Réponses aux questions

### A

1. **La règle et la mesure disent-elles vrai ?**
   - Elles sont justes et d'accord entre elles sur les 206 mesures.
   - **Un écran qui défile peut-il passer ?** Oui, par le jugement, pas par la mesure (constat 1). Aussi : un état hors des scènes (constat 3) et les deux exceptions.
   - **Un écran qui tient peut-il échouer ?** Oui, à dessein : il lui faut 24 px de reste. Quatre lignes de la liste sont des écrans qui tiennent avec moins (« tient, 13 px de reste »). Elles ne sont pas des entorses à D-112.
   - **Les zones sûres ?** Bien posées : 20 et 0 sur l'iPhone SE, 59 et 34 sur l'iPhone 15. Le test ne vérifie que le haut. Le bas se lit dans les mesures : la barre d'onglets prend 64 px sur le SE et 90 sur le 15.

2. **`ECARTS_CONNUS` ne peut-il que rétrécir ?** Non. Les deux contre-épreuves rejouées échouent comme annoncé, mais la liste accepte une ligne gonflée (constat 2).

3. **`harnais.ts` casse-t-il un autre test ?** Non. La suite entière passe, sauf le test que B corrige. Aucun autre test ne comptait sur le refus de `ecran` ou d'`echelle` dans Chrome.

4. **Assez stable pour chaque fusion ?** Oui d'après quatre passages sans échec parasite, sous forte charge. Il dure 90 s à 3 minutes ici, moins que les 3 à 5 annoncées.

5. **`.bas .avis-ligne` garde sa place : protégé ?** Oui, par les deux cas de la marge, sur un seul écran (`05-defi-pari`, iPhone SE). La règle CSS étant commune, cela suffit pour un changement global. Deux réserves :
   - la même injection fait dire à cinq autres écrans « tient désormais : retire sa ligne ». Le test pousse donc aussi dans le mauvais sens ; seuls les deux cas de la marge retiennent ;
   - une protection directe serait plus sûre : dans chaque scène, une `.bas .avis-ligne` vide garde au moins 21 px.

### B

1. **La cause est-elle la bonne ?** Oui. Sur la base, 3 échecs sur 4, toujours à l'attente de « rejoindre ». Le faux serveur répondait 404 à `GET /api/rejoindre`. Le commit `06552a0` est bien dans `origin/mise-en-ligne`.

2. **Le faux serveur sert-il Rejoindre comme le vrai ?** Oui pour le chemin testé, comparé à `src/serveur/routes/compte.ts` :
   - `GET` rend l'écran tant que le défi est fini et pas rejoint, sinon `etape_incorrecte` ;
   - `POST` rend `{ cercle }`, puis `etape_incorrecte` ;
   - le lien rouvert après l'entrée rend `deja_membre`, comme `cloison_etat_lien`.
   - Écarts : le constat 7 ; pas de `non_connecte` sans session ; le corps du `POST` n'est pas validé par le faux serveur, mais le test l'affirme.

3. **`g.oublierLien()` peut-il perdre un lien à garder ?** Non, dans les cas demandés.
   - **Obstacle** : le serveur garde le défi (`defi_en_cours`). Aujourd'hui montre « Défi de Thomas à finir › ». Vérifié par contre-épreuve.
   - **Défi fini sur un autre appareil** : le joueur est déjà membre. Le lien rouvert ne servait qu'à afficher « Il n'a pas servi », à tort.
   - **Chrome** : le lien est retiré de l'adresse dès sa lecture (`web/natif-web.js`) et ne vit qu'en mémoire, comme sur l'iPhone. Le retour de Google recharge la page et l'a déjà perdu. Lu dans le code, pas joué.
   - Deux cas rares où un lien part : le constat 9, et une session morte au moment de Rejoindre. Dans ce second cas le joueur arrive à l'accueil au lieu de recommencer le défi en inconnu, ce qui est plutôt mieux.

4. **Dix fois de suite ?** 10 sur 10.

## Limites

- Chromium seulement, aucun vrai téléphone, aucun WebKit.
- Le défaut corrigé par B n'a pas été joué contre un vrai serveur. Je l'ai suivi dans le code (`compte.ts`, `entree.ts`, migration 0009), comme l'auteur.
- La machine était chargée : mes durées sont des majorants.
- Tailles non couvertes, vu sans le mesurer : « Chrome 375 × 667 » et « Android 360 × 780 » sont des fenêtres sans barre d'adresse. Un Android de 360 × 800 dans Chrome montre moins de 780 px de haut, et 360 de large sur 667 de haut n'est mesuré nulle part. C'est le choix de l'audit, pas de ce commit.
- Vu dans le code seulement, antérieur à B : passé 7 jours, `GET /api/rejoindre` rend `etape_incorrecte` là où `POST` rend `lien_expire`. Le joueur pourrait garder la ligne du défi sans jamais voir « lien expiré ». À vérifier avant d'en faire un constat.
- Le dépôt n'a rien reçu de moi. Sa tête a bougé pendant la revue (de `fc600c7` à `8989a5e`), par quelqu'un d'autre. La base jetable est arrêtée et son dossier effacé.

Les sorties sont dans `(scratchpad de la session) revue-gf-entree/`. Les fichiers `A-…` et `B-…` portent les passages, `A-ce…` et `B-ce…` les contre-épreuves, et `ce-sources/` les variantes de test que j'ai écrites.
