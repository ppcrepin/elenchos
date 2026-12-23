<!-- *Recopié par l'orchestrateur.*, recopié mot pour mot par l'orchestrateur (23 décembre 2026). -->

# Lot 2 : corrections de la revue

Les sept corrections demandées sont faites, dans un seul commit par-dessus `f0eebd9`, sans réécrire l'historique. Les deux `tsc`, `controle`, `build` et tout le socle passent (668 sur 668). Les deux variantes N1 et N2 font maintenant échouer des tests, comme les treize autres. **Migration : non.**

## Ce qui est corrigé

1. **L'interblocage (constat 1).**
   - Dans `eveilsDuJour`, les lignes s'écrivent triées : `const aEcrire = manquants.filter(…).sort();`.
   - Tout le module suit un seul ordre, le jour puis le cercle. Le cas qui écrit deux jours, `figerAvantDepart`, écrit le dimanche, plus ancien, avant le jour en cours.
   - L'en-tête d'`eveil.ts` le dit dans un paragraphe « L'ORDRE DES ÉCRITURES ». La partie destinée au lot 3 lui demande de garder cet ordre quand il écrit la ligne du dimanche.
   - Nouveau test : Ugo et Vio partagent deux cercles, rejoints dans l'ordre inverse. Ils lisent Aujourd'hui ensemble à 18h20, 60 fois de suite. Chaque fois, il faut deux réponses 200 et deux lignes écrites. Le test dure environ 4 s.
2. **Le figeage passe à 18h11 (constat 3).** `eveilFigeable` ajoute une minute après la fin du retard (constante `MARGE_APRES_LE_RETARD_MS`).
   - Les commentaires sont mis à jour dans `eveil.ts`, `deviner.ts` et `aujourdhui.ts`.
   - Les tests vérifient qu'aucune ligne n'existe encore à 18:09:59, 18:10:00 et 18:10:59, puis qu'elle apparaît à 18:11.
   - Nouveau test : Ra lit à 18:10:30, le cercle dort et rien n'est écrit. La réponse de Rc arrive ensuite, datée 18:09:59, et elle est acceptée. À 18:11, le cercle est éveillé et la ligne est écrite.
3. **Les deux tests qui manquaient (constat 4).**
   - Une manche ouverte à 18h20 sans aucune lecture d'Aujourd'hui avant : la ligne est écrite, « éveillé ». N1 le fait échouer.
   - Un membre arrivé le jour du premier des sept textes, à la fois en test unitaire et par le serveur. Tom entre le lundi 2 à 17h et ne répond pas : son cercle dort dès le lundi 9. Tim entre le même lundi à 19h : son cercle dort un jour plus tard, le mardi 10. C'est le cas du compte d'essai du porteur. N2 fait échouer les deux tests.
4. **Le dernier dimanche (constat 5).** `figerAvantDepart` fige le dernier dimanche (nouvelle fonction `dernierDimanche`) quel que soit le jour, tant qu'aucune ligne ne le garde. Si ses titres sont déjà figés, la ligne existe déjà, et rien n'est réécrit.
5. **La question 5 : un départ entre 18h00 et 18h11.** Le jugement du jour s'écrit s'il vaut « éveillé ». Le sommeil, lui, ne s'écrit pas encore, puisqu'une réponse en retard peut encore réveiller le cercle.
   - Nouveau test, un mercredi à 18h05. Dans le cercle « Départ », Éli part : l'éveil est écrit, et Dan a encore sa manche à 18h20 avec deux membres. Dans le cercle « Dort », Gus part : rien n'est écrit pour le jour, puis la lecture de 18h20 fige le sommeil. Dans les deux cercles, le dimanche 8 est figé.
6. **Le commentaire de `revelation.ts` (constat 7).** Seules les lignes 48 à 51 changent, et seul le commentaire change. Il dit maintenant que la ligne du dimanche vient d'`eveil.ts`, avec la pause. Sans cette ligne, le calcul de ce fichier reste sans la pause, jusqu'à ce que le lot 3 le remplace par `eveilleLeDimanche`. Le lot 3 devra fusionner ces quatre lignes. Je n'ai pas touché à `cercles.ts`.

Commit : `4892f63` — Lot 2 : corrections de la revue de code. Rien n'est poussé.

## Vérifications

| Vérification | Résultat |
|---|---|
| `tsc` serveur et interface | 0 erreur |
| `npm run -s controle` | OK |
| `npm run -s build` | 179 sur 179 |
| Tout le socle, base jetable sur le port 55102 | 668 sur 668, dont 13 dans `pause.test.ts` (5 nouveaux) |
| Navigateur, ceux qui utilisent le vrai serveur (pas demandé) | 8 sur 8 |

La base est arrêtée et son dossier effacé. Les sorties sont dans `(scratchpad de la session) ` : `lot2-revue-tsc.txt`, `lot2-revue-tsc-interface.txt`, `lot2-revue-controle.txt`, `lot2-revue-build.txt`, `lot2-revue-socle.txt`, `lot2-revue-navigateur.txt`.

## Contre-épreuves

Chaque variante est jouée sur `pause.test.ts`, puis le code est restauré depuis git. Toutes sont détectées.

| Variante | Tests en échec |
|---|---|
| CE1 : les routes comme avant le lot 2 | 9 |
| CE2 : sans le figeage à la lecture d'Aujourd'hui | 8 |
| CE3 : sans les deux lignes de `cercles.ts` | 5 |
| CE4 : sans l'accroche des départs | 2 |
| CE5 : figé dès 18h00 | 6 |
| CE6 : sept jours au lieu de sept textes | 5 |
| CE7 : un bandeau qui trahirait la pause | 1 (le test P-27) |
| CE8 : la ligne figée ne l'emporte plus | 3 |
| **CE9 : sans le tri des écritures** | 1 (le test de l'interblocage) |
| **CE10 : figé à 18h10** | 3 |
| **N1 : sans le figeage à l'ouverture d'une manche** | 1 |
| **N2 : `t > jourArrivee`** | 2 |
| **CE11 : le dimanche figé seulement le lundi** | 1 |
| **CE12 : rien d'écrit au départ avant 18h11** | 1 |
| **CE13 : tout écrit au départ avant 18h11, le sommeil compris** | 1 |

Rapport complet : `(scratchpad de la session) lot2-revue-contre-epreuves.txt`. Script : `lot2-outils/contre-epreuves-2.py`, dans le même dossier.

## Les deux lignes proposées (je n'ai écrit dans aucun de ces fichiers)

- **`CONTRAT.md`, 1.5**, à ajouter après l'exception de `GET /api/etat` :
  « Deux lectures figent aussi un calcul qui ne se fait qu'une fois, dans une transaction qui le dit (`figerUnCalcul`, transaction.ts) : `GET /api/revelation`, les titres du dimanche, à partir de 18h10 ; `GET /api/aujourdhui`, l'éveil du jour de chacun de ses cercles, à partir de 18h11 (règle 5). Rejouées, elles ne changent plus rien. »
- **`DECISIONS-TECHNIQUES.md`** :
  « `journee_cercle` reçoit une ligne par cercle et par jour de jeu lu à partir de 18h11 : l'éveil, écrit par src/serveur/eveil.ts à la première lecture d'Aujourd'hui, à l'ouverture d'une manche ou avant un départ, par `INSERT … ON CONFLICT DO NOTHING`, toujours dans le même ordre (le jour, puis le cercle) ; revelation.ts y pose `titres_calcules`. Durée inchangée : tant que le cercle existe. Aucune migration. »

## Limites et remarques

- **Ce qui reste du départ entre 18h00 et 18h11.** Le cas restant : un cercle qui dort au moment du départ, puis qu'une réponse en retard aurait réveillé. Après le départ, il reste endormi.
- **Le même écart de 18h10 existe sans doute pour les titres** (lu dans le code, pas essayé). Ils se figent à 18h10, alors qu'une réponse au texte du dimanche peut être acceptée à 18:09:59 et compter pour Le Fidèle. Je suggère au lot 3 de figer les titres à 18h11, lui aussi.
- **Test de l'interblocage.** Il prouve l'absence d'erreur sur 60 passes, sans le prouver en théorie. Sans le tri, il échoue (CE9).
- **Lecture à faire valider par Game design** (rappel de la revue) : la règle 5 dit « sept textes », D-010 dit « sept jours ». Les deux coïncident tant qu'il y a un texte chaque soir.
- **Hors de mon lot.** Je n'ai rien fait pour les constats 2 et 6, des consignes de mise en ligne que vous gardez. Je n'ai touché à aucun fichier partagé. Aucun `A_ECRIRE`.
- **Bruit pendant le socle.** Le proxy a refusé deux connexions sortantes vers un site externe. Aucun test n'en a été affecté.
