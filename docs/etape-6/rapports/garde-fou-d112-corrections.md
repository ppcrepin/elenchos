<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Le garde-fou de D-112 : corrections de la revue

**En bref.**
- Les cinq points de la revue sont corrigés, un commit par point, par-dessus `c8bfd78`. Aucun historique n'a été réécrit et rien n'est poussé.
- Le garde-fou passe deux fois de suite, 243 tests sur 243. Les 234 mesures sont identiques d'un passage à l'autre.
- Deux erreurs de mon rapport précédent sont corrigées ici (partie « Ce que je corrige de mon rapport précédent »).

## Les commits

| Commit | Point |
|---|---|
| `d5b9eaf` | 1. Un écran qui défile ne passe jamais |
| `ede1050` | 2. `ECARTS_CONNUS` ne peut pas grossir : le cliquet et les deux plafonds |
| `3a5961d` | 3. Les états hors de l'audit qui défilent y entrent |
| `b82472d` | 4. Chaque passage nomme les exceptions non validées |
| `244336d` | 5. La ligne d'avis vide sous le bouton garde sa place |

Seuls deux fichiers changent : `jeu/tests/navigateur/sans-defilement.test.ts` et `jeu/tests/navigateur/mesurer-defilement.js`.

## Ce qui est fait, point par point

**1. Un écran qui défile ne passe jamais.**
- Le dépassement prend maintenant la pire de deux lectures : la hauteur du contenu, et la hauteur qui défile vraiment (`cache`).
- J'ai dû adapter votre formule sur un point. Appliquée telle quelle, `max(contenu − visible, cache) + MARGE` ferait échouer tout écran qui tient avec de la place : son `cache` vaut 0, donc il « dépasserait » de 24 px. Les quatre lignes « tient, 13 px de reste » casseraient aussi.
  - Le `max` ne s'applique donc qu'à un écran qui défile (`cache` au-dessus de 1 px).
  - Un écran qui ne défile pas garde `contenu − visible + MARGE`.
  - Sur les 234 mesures d'aujourd'hui, les résultats ne changent pas.
- La contre-épreuve de la revue reste en test permanent : sur `26-attente`, iPhone SE, le dernier élément du corps est décalé de 300 px (`position: relative; top: 300px`).
  - Le contenu ne grandit pas, mais l'écran défile de 149 px.
  - Le test échoue et nomme l'écran : « dépasse son budget de 173 px et n'est pas dans ECARTS_CONNUS : cache 149 px… ».

**2. `ECARTS_CONNUS` ne peut pas grossir.**
- **Le cliquet.** Si un écran dépasse moins que sa ligne, de plus de 1 px, le test échoue avec « … ne dépasse plus que de n px, sa ligne d'ECARTS_CONNUS en permet m : baisse ta ligne à n (et PLAFONDS.px de m − n) ».
- **Les deux plafonds**, dans `PLAFONDS` (nombre de lignes, somme des px).
  - Si la liste les dépasse, le test dit « ECARTS_CONNUS grossit ».
  - Si elle passe dessous, il dit « baisse PLAFONDS… à n ». Un retrait oblige donc à baisser les plafonds dans le même commit.
  - Ils valaient 67 lignes et 10 241 px. Le point 3 les a relevés une fois, à 71 lignes et 10 465 px, avec un commentaire qui le dit.
- **En test permanent :**
  - la ligne de `30-deviner`, iPhone SE, gonflée de 237 à 900 px : échec au cliquet (« baisse ta ligne à 237 ») et aux plafonds ;
  - une ligne neuve pour un écran qui tient : refusée par le jugement et par les plafonds ;
  - chacune des 71 lignes retirée une à une : chaque fois, l'écran est nommé et les plafonds doivent suivre.

**3. Les états hors de l'audit.** Sept scènes neuves, mesurées aux quatre tailles :

| Scène | Ce qu'elle montre | Résultat |
|---|---|---|
| `12b-compte-email` | Compte, la voie e-mail allumée | **dépasse** : iPhone SE 83 px (59 cachés) ; Chrome 375 11 px (tient, 13 px de reste) |
| `12c-compte-adresse` | l'écran de l'adresse | tient partout |
| `12d-compte-code` | « Code envoyé à … », avec une adresse inventée de 39 signes | tient partout (187 px de reste sur l'iPhone SE) |
| `16b-retrouver-email` | « Retrouver ton compte », la voie e-mail allumée | tient partout |
| `65b-miroir-revele` | la réponse de Marie, avec la raison la plus longue | tient partout |
| `65c-miroir-bilan` | le bilan du miroir | tient partout |
| `71b-moi-huit` | Moi, les huit tensions touchées, aucune nette | **dépasse** : iPhone SE 75 px (51 cachés) ; Chrome 375 55 px (31 cachés) |

- Les quatre mesures qui dépassent entrent dans `ECARTS_CONNUS`, marquées « revue, constat 3 ». C'est l'inventaire de départ.
- La voie e-mail existe aussi dans Chrome (seul Apple y est exclu), d'où les mesures « Chrome 375 ».

**4. Les exceptions non validées.**
- Le champ `valideeParLePorteur` est maintenant lu.
- À chaque passage, le test des listes affiche : « EXCEPTION PAS ENCORE VALIDÉE PAR LE PORTEUR (D-112 point 3) : 03-defi-droits, 73-droits ; » suivi de la raison. Il le fait aussi pour le texte agrandi.
- Chaque écran exclu le redit à chaque taille, avec ses pixels cachés : 6 042 à 6 914 px.

**5. La ligne d'avis vide sous le bouton.**
- La mesure relève la hauteur de chaque `.bas .avis-ligne` vide. Chaque scène exige au moins 21 px.
- Aujourd'hui, la ligne mesure 20,88 px (1,45 × 14,4 px). La comparaison se fait donc à l'arrondi : avec un seuil strict de 21 px, toutes les scènes échoueraient.
- 15 scènes ont une telle ligne.
- En test permanent : sur `05-defi-pari`, iPhone SE, la règle du bloc A, `.avis-ligne:empty` sortie du flux, fait échouer le test en nommant l'écran (la ligne ne garde plus que 1 px).

## Les vérifications

| Vérification | Résultat |
|---|---|
| `tsc -p tsconfig.json` et `tsc -p tsconfig.interface.json` | OK |
| `npm run -s controle` | « Contrôle : OK » |
| `npm run -s build` | 179 sur 179 |
| Le garde-fou, passage 1 | 243 sur 243, 84 s |
| Le garde-fou, passage 2 | 243 sur 243, 91 s ; 234 mesures identiques au passage 1 ; les 206 mesures d'avant la revue sont inchangées |
| `pages.test.ts`, `porte-web.test.ts`, `barre-onglets.test.ts`, base jetable sur le port 55109 | 52 sur 52 |

La base est arrêtée et son dossier effacé. Je n'ai rien écrit à la racine de la machine.

## Les contre-épreuves

Les sorties sont dans `(scratchpad de la session) garde-fou/`.

1. **Point 1, sans la correction** (l'ancienne formule) : la contre-épreuve échoue. L'ancienne formule voyait 115 px de reste sur un écran qui défile de 149 px (`contre-epreuve-p1-sans-correction.txt`).
2. **Point 2, sans le cliquet** : le test de la ligne gonflée échoue. Le jugement rendait une liste vide pour une ligne à 900 px (`contre-epreuve-p2-sans-cliquet.txt`).
3. **Point 5, la règle du bloc A injectée dans toutes les scènes** (un essai ponctuel, puis tout remis en place) : 84 échecs sur 243 (`contre-epreuve-p5-bloc-a-partout.txt`).
   - La protection se déclenche sur 56 mesures, réparties sur les 15 scènes.
   - Le cliquet demande aussi de baisser des lignes. C'est attendu : la règle injectée touche toutes les lignes d'avis, y compris celles du corps de l'écran.

## Ce que je corrige de mon rapport précédent

Je m'étais trompé sur deux des trois états que l'essai en 375 × 667 avait fait échouer.
- **Le compte.** Les 39 px ne venaient pas de « Code envoyé à … ». Ils venaient de l'écran Compte avec la voie e-mail allumée, qui a trois boutons de connexion. L'essai s'était arrêté là. « Code envoyé à … » tient.
- **Le miroir.** Les 18 px venaient du même écran que `65-miroir` (le texte 1, avant le pari), et non d'un état plus avancé. Il était déjà couvert : 38 px avec les textes longs. Les états plus avancés (la réponse de Marie, le bilan) n'avaient jamais été atteints. Ils sont maintenant mesurés, et tiennent.
- **Moi.** Les 31 px venaient de la variante « tous », qui n'est pas celle du code livré. Le garde-fou mesure la variante livrée, « touches », avec les huit tensions touchées. Elle aussi montre huit curseurs et dépasse.

## Fichiers partagés, contrat, textes

- **`harnais.ts`** : inchangé depuis `c8bfd78`. Les lignes à fusionner sont celles de mon rapport précédent.
- **`CONTRAT.md`** et **`DECISIONS-TECHNIQUES.md`** : aucun changement.
- **Aucun `A_ECRIRE`** : je n'ai mis aucun mot à l'écran. L'adresse inventée se termine par `@exemple.invalid`.

## Limites

- **Un cliquet sensible.** Chaque ligne doit être exacte à 1 px près. Une police, une version de Chromium ou un arrondi qui décale un écran de 2 px fera échouer le test. Il faudra alors réécrire les lignes et les plafonds. Les mesures sont stables d'un passage à l'autre sur cette machine.
- **Les plafonds** rendent un ajout visible à la relecture, sans l'interdire, comme le disait la revue.
- **La place de la ligne vide** n'est vérifiée que là où il y en a une, soit 15 scènes. Les lignes d'avis du corps de l'écran ne sont pas concernées.
- **Mêmes limites qu'avant** : Chromium seulement ; longueurs de l'audit, sous les maximums du format ; pseudo et nom de cercle pas testés au maximum.

## Décisions touchées

- **D-112** est appliquée plus strictement : rien ne défile hors liste, et la liste ne fait que baisser.
- **La place gardée de `.bas .avis-ligne`** est désormais protégée par le test. Vous l'avez décidée par délégation ; elle reste à inscrire dans `docs/decisions.md`.
- **Les exceptions de la partie 3.7 de l'audit** attendent toujours le porteur. Chaque passage le dit.
