<!-- Rapport de la revue de code (relecture sur un autre modèle), recopié mot pour mot par l'orchestrateur (24 décembre 2026). -->

# Lot B, troisième tour : la revue de code

Relu : `7043d59..c2412f7`, six commits, branche `lot-b-ecrans`.

## Verdict : OK avec corrections

Le code des six commits tient, et je n'ai trouvé aucune régression. Les constats B, C, E, F et G sont corrigés. D ne l'est qu'à moitié : la garde attrape une des deux erreurs de fusion, pas l'autre. La fusion simulée avec le lot A montre aussi deux écrans qui défilent, même bien faite.

## Les vérifications, avec leurs chiffres

Tout a tourné sur `c2412f7`, dans la copie.

| Vérification | Résultat |
|---|---|
| Types, les deux configurations | 0 et 0 |
| Contrôle | code 0 (« Contrôle : OK ») |
| Fabrication | code 0, 179 sur 179 |
| Garde-fou `sans-defilement` | 260 sur 260 |
| Suite du navigateur entière | 22 fichiers, 605 tests, 0 échec |

- Le détail des 22 fichiers :
  - `sans-defilement` 260, `revelation` 29, `cercle-vu` 21, `compte` 17, `moi-entier` 19, `moi` 28 ;
  - `cercles` 15, `entree` 25, `porte-web` 37, `pages-web` 24, `pages` 13, `curseurs` 20 ;
  - `reglages` 20, `repondre` 20, `ta-journee` 16, `session-suivante` 14, `deviner` 11, `demonstration` 4 ;
  - `barre-onglets` 2, `natif` 2 ;
  - avec la base jetable : `bout-en-bout` 2 et `porte-web-serveur` 6.
- Aucun test instable : `revelation` a tourné une dizaine de fois, et seuls les tests visés ont échoué.

**Mes mesures, hors de la suite** (la fenêtre changée 15 fois, visible, cachée, ou cachée et redessinée deux fois)

| Écran | Étapes | Pages lues | Défauts |
|---|---|---|---|
| La fiche (trois jeux de données) | 45 | 103 | 0 |
| L'écran d'un proche | 15 | 24 | 0 |
| Moi (portrait, titres, historique) | 45 | 45 | 17, tous anciens (constat 4) |

Aucune mesure ne reste en attente après la remontée, sur les trois écrans.

## Les contre-épreuves

Chaque fois : le code cassé, les suites lancées, le fichier remis à l'identique.

| Ce que j'ai cassé | Résultat |
|---|---|
| Marge des pages à 0 | `cercle-vu` 1 échec sur 21 ; `revelation` 8 sur 29 ; `moi-entier` 2 sur 19 |
| `quandMesurable` retiré de la fiche | `revelation` 2 échecs (« remontrée : 1 page ») |
| `quandMesurable` retiré de l'écran d'un proche | `cercle-vu` 1 échec (« 8 paires ») |
| `quandMesurable` retiré de Moi | `moi-entier` 1 échec ; `moi` 0 |
| L'écoute de la fenêtre, sur la fiche | `revelation` 2 échecs (la page montrée à −65 px) |
| La remesure à l'arrivée des polices | `revelation` 2 échecs (−8 px et −16 px) |
| La ligne de F | `revelation` 1 échec ; `cercle-vu` et `moi-entier` 0 |
| Les deux lignes de E | `revelation` 1 échec (8 mesures en attente au lieu d'une) ; les deux autres 0 |
| L'ancienne phrase du compte d'organisation | `compte` 2 échecs |
| L'ancienne phrase, et l'attente du test avec elle | `compte` 1 échec (« 3 lignes au lieu de 2 ») |
| La ligne visée par une contre-épreuve, changée d'une espace | `revelation` 1 échec : la page ne démarre pas |
| La même ligne, écrite deux fois | `revelation` 1 échec, de la même façon |
| Un nom de fichier faux dans le test | `revelation` 2 échecs (« Missing expected exception ») |
| Fusion : 8 px en dur, variable à 12 | garde-fou 257 échecs sur 260, avec le message de D |
| Fusion : la variable oubliée à 12 | garde-fou 98 échecs, contre 100 pour la bonne fusion |

Les chiffres de l'auteur sont exacts : 1 sur 21 et 8 sur 29 avec la marge à 0.

## Les cinq points

**1. Les constats B à G**

- **B : corrigé.** Les cinq tests échouent sur leur propre attente quand le vrai code est cassé.
- **Le mécanisme ne passe pas en silence.**
  - Une ligne introuvable, ou présente deux fois, fait servir une erreur 404 : la page ne démarre pas, et le test échoue.
  - Un nom de fichier faux laisse le code intact : la contre-épreuve n'échoue plus, donc le test échoue.
  - Chaque contre-épreuve attend un défaut précis, sauf celle des polices (remarque 6).
- **C : corrigé.** Le cas au ras du seuil tient la marge.
- **D : à moitié** (constat 1).
- **E : corrigé.** Avec le code d'avant, Moi gardait jusqu'à 14 mesures en attente ; il n'en garde plus.
- **F : corrigé.**
- **G : corrigé.** Le terme inutile est parti, et les 8 sur 29 se confirment.
- **Les deux documents** portent la nouvelle phrase. L'ancienne ne reste que dans le test, pour sa contre-épreuve.

**2. E, la régression cherchée : aucune**

- Les trois appelants refont leur mesure à chaque dessin : celle que le dessin défait n'aurait plus servi.
- L'écran d'un proche pose deux mesures par dessin. La seconde remplace la première, et c'est la même.
- La fiche et l'écran d'un proche se recoupent à chaque taille, cachés ou non.
- Moi ne suit pas la fenêtre, mais c'était déjà vrai avant ce tour (constat 4).

**3. D, la garde de fusion**

- La fusion a été simulée dans la copie, puis annulée : aucune branche créée, rien de commité.
- Il n'y a qu'un conflit, sur une ligne : celle de `.corps` dans `style.css`.
- **Première erreur (8 px en dur) : attrapée**, bruyamment.
- **Seconde erreur (la variable oubliée à 12) : pas attrapée par le garde-fou.** Ce sont les tests du lot A qui la voient : 22 échecs sur 200, contre 2 pour la bonne fusion.
- Le détail est au constat 1.

**4. F, la main sur le titre**

- Elle ne se pose jamais à tort. Quatre cas joués avec une fiche lente de 1,2 s :
  - quittée pendant le chargement ;
  - quittée, puis la main posée sur un bouton ;
  - quittée puis rouverte ;
  - arrivée pendant que l'écran est caché.
- Un défaut voisin existe : le redessin tardif fait perdre la main (constat 3).

**5. Ce que l'auteur n'a pas vu** : les constats 1 à 4.

## Les constats

### Bloquant

Aucun.

### À corriger

**1. La garde de D ne voit pas la seconde erreur, et sa contre-épreuve pousse à la commettre**

`tests/navigateur/sans-defilement.test.ts` (la contre-épreuve de la marge) ; `public/style.css` (le commentaire au-dessus de `.corps`).

- La bonne fusion fait échouer le garde-fou 100 fois sur 260.
  - 41 scènes n'aboutissent plus : leurs gestes n'existent plus sur les écrans refaits par le lot A.
  - Les autres sont des plafonds à baisser ou à retirer.
  - La contre-épreuve de D échoue aussi : elle attend 12 px, écrit en dur.
- La fusion fautive (variable oubliée) en fait échouer 98. La contre-épreuve de D y passe.
- Le garde-fou est donc un peu plus vert avec l'erreur qu'avec la bonne fusion.
- Le commentaire dit « le garde-fou le vérifie » : c'est faux pour cette erreur.
- Le commentaire ne dit rien de l'écart entre les blocs, que le lot A passe de 10 à 8 px sur la même ligne. Suivi à la lettre, il le perd : 4 échecs dans les tests du lot A, contre 2.
- Correction :
  - la contre-épreuve lit la variable au lieu d'attendre 12, et casse avec une autre valeur ;
  - le commentaire dit les trois gestes : garder la variable, poser 8 px dans `:root`, prendre l'écart de 8 px ;
  - il dit aussi que la variable oubliée se voit aux tests du lot A, pas au garde-fou.

**2. La fusion bien faite fait défiler deux écrans du lot A sur l'iPhone SE**

Tests du lot A : `aujourdhui-attente` et `deviner`, en 375 × 667.

- « En attendant 18h » cache 8 px (480 px pour 472 visibles).
- Deviner cache 12 px (474 px pour 462).
- Le lot A seul passe ces deux fichiers : 52 sur 52 et 47 sur 47.
- Mesuré deux fois, avec deux états de la branche du lot A, aux mêmes chiffres.
- Les six commits de ce tour ne touchent à aucune mise en page : la cause est plus ancienne. Je ne l'ai pas cherchée.
- Correction : à la fusion, trouver ce qui ajoute ces pixels avant de recaler les plafonds. Sinon le recalage cacherait le défaut.

**3. Une fiche quittée pendant son chargement fait perdre la main de VoiceOver à l'arrivée de la réponse**

`public/ecrans/revelation.js`, `ouvrirFiche`.

- Depuis l'historique de Moi : la main est sur la ligne touchée, puis tombe sur la page entière.
- Depuis la révélation, la main posée sur un bouton : même chute.
- La main posée sur le titre, elle, est gardée.
- Le défaut est ancien : le redessin tardif existait avant ce tour. Il est dans les lignes que F vient de toucher.
- Correction d'une ligne : si la fiche a été quittée, ne rien redessiner (`if (memoire.fiche !== f) return;` avant les deux lignes).

**4. Ancien, hors de ce tour : Moi ne suit pas la fenêtre**

`public/ecrans/moi.js` : aucune écoute de la taille de la fenêtre.

- 17 défauts sur 45 étapes. Exemple : le portrait passé à 375 × 600 porte 599 px pour 391 visibles.
- Le défaut est le même avec le code d'avant ce tour.
- L'écran se répare au dessin suivant : une page tournée, le réseau qui revient.
- Il touche la rotation et la fenêtre partagée, dans Chrome sur Android et sur l'iPad.
- Correction : la même écoute que sur la fiche et sur l'écran d'un proche. À décider hors de ce tour.

### Remarques

**5.** Une ligne de contre-épreuve introuvable donne « l'écran n'arrive pas, 10 s ». Le message ne nomme pas le remplacement. Le harnais pourrait le dire.

**6.** La contre-épreuve des polices accepte n'importe quelle erreur (`assert.throws` sans motif). Lui donner le motif attendu : « px libres ».

**7.** Lu dans le code seulement : un écran caché, remplacé par un écran d'un autre nom, garde sa mesure jusqu'au dessin d'après. Une seule au plus. Le commentaire de `mesuresRemises` dit un peu mieux que ce que fait le code.

**8.** Le rapport dit que le code d'avant laisse quatre mesures en attente. J'en compte huit, les deux lignes retirées du code. Le test attend « au moins quatre » : il tient.

**9.** Ancien : sur l'écran d'un proche, la fenêtre agrandie en page 2, « ← Retour » remontre l'ancienne page 1. En 430 × 932, quatre paires et 400 px vides. Rien ne défile.

## Ce qui n'a pas été vérifié

- WebKit, un vrai iPhone, VoiceOver réel : tout est mesuré dans Chromium.
- Le texte agrandi.
- La cause des deux écrans qui défilent après la fusion.
- Le garde-fou sur la fusion qui garde l'écart de 10 px : seuls les tests du lot A y ont tourné.
- La branche du lot A a reçu dix commits pendant la revue.
  - Le garde-fou des trois fusions a tourné sur un état intermédiaire.
  - Les tests du lot A sur les fusions fautives aussi.
  - La bonne fusion et le lot A seul ont été rejoués sur son dernier état, `485aa61`.
- Les suites entières sous une fusion : seuls le garde-fou et six fichiers du lot A y ont tourné.

## Ménage

- La copie est sur `c2412f7`, branche `lot-b-ecrans`, sans différence.
- Les fusions simulées ont été annulées. Aucun commit, aucune branche, rien de poussé.
- La base jetable est arrêtée, et son dossier effacé.
- Deux commandes ont dépassé leur délai, et l'outil les a passées en arrière-plan. La première est le démarrage de la base. La seconde est le garde-fou sur les fusions. Les deux sont terminées.
- Un Chromium tourne encore sur la machine : il appartient à la suite du lot A, je n'y ai pas touché.
- Aucun dossier `a-ne-pas-ouvrir` ouvert. Aucune recherche sous `jeu/textes/`, sous `docs/essai/`, sous `.claude/worktrees/`, ni sur `docs/` en entier.

## Migration : non
