<!-- Corrections de Front-end, troisième tour, recopié mot pour mot par l'orchestrateur (28 décembre 2026). -->

# Trois retouches pour après la relecture d'Apple : les corrections de la troisième revue

Commit `6f982b20` sur `worktree-agent-a4f9dc1447b555a6f`, au-dessus de `30ec93f5`. Rien n'a été poussé ni fusionné, et `main`, `mise-en-ligne` et `gh-pages` n'ont pas été touchés. Trois fichiers changent : `jeu/src/serveur/controles-textes.ts`, `jeu/tests/navigateur/entree-place.test.ts` et `jeu/tests/socle/entree-place-sans-base.test.ts`. La base de test n'a été ni démarrée ni arrêtée.

## C1 : les paires à cheval sur une coupe sont comptées
- **La correction.** `lignesALEcran` ne fait plus la somme des morceaux et des espaces : elle mesure chaque ligne entière par `largeurDuMorceau`. On obtient exactement ce que demandait la revue :
  - à une espace : les deux paires et deux fois `CRENAGE_MINIMAL` ;
  - après un trait d'union où la ligne ne coupe pas : la paire (« -Z » dans « Saint-Zacharie ») et une fois `CRENAGE_MINIMAL`.
  Il n'y a plus qu'un seul chemin de code, celui que le test des paires vérifie.
- **Le commentaire.** « Le calcul n'a pas d'autre marge » est remplacé : chaque paire de la ligne reçoit `CRENAGE_MINIMAL`, dans un mot comme à une espace ou à un trait d'union, et c'est, avec l'arrondi de la table, toute la marge du calcul.
- **Mesuré dans Chromium.** L'espace ordinaire, l'espace insécable et la fine sont dans la table : leurs paires faisaient déjà partie des 29 929.
  - Ce sont 1 029 paires avec une espace, lettre-espace et espace-lettre.
  - Aucune n'a de crénage positif (au plus 0,0000 em).
  - Avec la correction, chacune garde au moins 0,0011 em de marge.
  - Le test les compare à ce que compte `largeurDuMorceau`, sans tolérance.
- **Nouveau test sans base.** Il porte sur « Saint-Zacharie », « mmmm mmmm » et « Marie-Hélène de Saint-Zacharie ».
  - À la largeur exacte, chacun tient sur 1 ligne ; un millième de pixel plus étroit, sur 2.
  - Si l'on remet l'ancienne mesure des lignes, ce test tombe, et lui seul.
- « Saint-Zacharie » rejoint les phrases inventées : 3 202 essais, aucun compté trop court.

## C2 : le test des paires interroge le calcul
- Le crénage compté se lit maintenant dans `largeurDuMorceau` : la suite, moins ses signes pris un par un.
- Les deux mutations font tomber le test des paires (« paires plus larges que le calcul ») :
  - retirer `+ CRENAGE_MINIMAL` de `largeurDuMorceau` ;
  - y retirer l'appel à `crenageDeLaPaire`.

## n2 : la sortie prudente
- La liste des 82 lettres mesurées est maintenant dans le code (`LETTRES_MESUREES`), et le test la reprend au lieu de garder sa propre copie.
- Toute lettre hors de la table et de ces 82 prend `LARGEUR_INCONNUE`, soit 0,929 em. C'est le cas de « ŷ », « ş », « ğ », « ō », « ț ».
- Le repli de `crenageDeLaPaire` sur la lettre de base reste, puisqu'il ne fait qu'ajouter.
- **Ce que ça change aux marges : rien.**
  - Aucun signe des trois vrais textes d'entrée n'est hors de la table et des 82 lettres : 0 par rang (compté sans rien afficher du lot).
  - Les marges épinglées des pires cas restent +1, −25, −19 et −38 px.

## n1 : la version stricte
- Une lettre mesurée hors de la table ne doit pas être plus large que sa lettre de base dans la table, à 10⁻⁶ em près. Avant, on tolérait 0,0006 em dans les deux sens.
- Les 80 lettres concernées passent. L'écart le plus grand (mesure moins table) est de −1,8 × 10⁻⁷ em : aucune n'est plus large.

## n3 : chaque signe collé a son cas
- Un cas par signe, d'une liste écrite à la main :
  - 11 signes collés au mot d'avant : / ) , . … ] } ! ? ; :
  - 3 signes collés au mot d'après : ( [ {
- Chaque cas compte 3 lignes. Les deux témoins, avec la lettre « x » à la place du signe, en comptent 2.
- J'ai retiré chacun des 14 signes de sa règle, un à un : à chaque fois, le test tombe.

## Les marges
**Pires cas épinglés :** +1, −25, −19 et −38 px, inchangés.

**Vrais textes d'entrée, par rang :** inchangés.

| Rang | 375 × 667 | 360 × 640 |
|---|---|---|
| 1 | 44,1 px | 41,1 px |
| 2 | 44,1 px | 41,1 px |
| 3 | 24,4 px | 21,4 px |

Sans la réserve pour WebKit : 48,9, 48,9 et 29,2 px en 375 × 667 ; 45,9, 45,9 et 26,2 px en 360 × 640.

## Vérifications (sur le code commité)
- Contrôle de types : 0 erreur pour les deux configurations.
- `npm run -s controle` : code 0, « Contrôle : OK ». L'exemple (2 textes) et le lot de test (34 textes) passent.
- Tests sans base, règles et interface : 513 sur 513 (511 avant, plus les deux nouveaux tests).
- Le seul test des pires cas de C33 sans base : 12 sur 12.
- Légendes : 5 sur 5.
- `entree-place.test.ts` dans le navigateur : 4 sur 4.
- `IGNORER_HORAIRES=oui npm run -s test:socle` avec la base de test : 1 480 tests, 1 479 passés, 0 échec, 1 sauté (le journal de PostgreSQL, car `JOURNAL_DE_POSTGRES` est absent), en 4 min 28 s.
- Les autres fichiers du navigateur n'ont pas été relancés : rien dans `public/` ne change.
- Aucun navigateur n'est resté ouvert.

## Limites
- **Tout est mesuré dans Chromium.** WebKit n'a été mesuré ni pour le crénage, ni pour les coupes, ni pour la place.
- **Les suites de trois signes ne sont mesurées que pour « ffi », « ffl », « ffb », « ffh ».** Ailleurs, le calcul suppose que le crénage s'additionne paire par paire.
- **Une lettre hors des 82 compte large, sans être mesurée.** Le surplus d'environ 0,4 à 0,6 em couvre le crénage connu de sa lettre de base. Pour une capitale large comme « Ŵ », ce surplus n'est que de 0,036 em. Mais le crénage de la lettre de base s'y ajoute toujours, donc elle n'est pas comptée trop court, à moins que la lettre accentuée ne soit nettement plus large que sa base.
- **La mesure des lignes recalcule chaque ligne à chaque mot ajouté.** Le coût est négligeable sur des phrases de moins de 260 signes, mais il croît avec la longueur au carré.
- **D-186 est à compléter par l'orchestrateur**, selon le sort de C1 et de n2, que ce commit corrige tous les deux. Je n'ai pas touché au journal.
